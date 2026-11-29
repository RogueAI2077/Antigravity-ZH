/**
 * src/host/browser-cdp.mjs
 * Single-connection Browser-level CDP multiplexer using DevToolsActivePort's secret WebSocket endpoint
 * (`Target.setDiscoverTargets` + flat `sessionId` multiplexing — zero HTTP /json/list polling).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CONFIG_ROOT,
  LOCALES_ROOT,
  compileSelfContainedPayload,
  readPreferences
} from '../core/bundle.mjs';
import {
  PID_FILE,
  getActiveWatcherPid,
  locateInstallations,
  maybeEnablePortOnFreshLaunch,
  readBrowserEndpoint
} from './platform.mjs';

const ALLOWED_TARGET_TYPES = new Set(['page', 'iframe', 'webview', 'other']);

function isLocalizerCandidateTarget(info) {
  if (!info || !info.targetId) return false;
  if (!ALLOWED_TARGET_TYPES.has(info.type)) return false;
  const url = String(info.url || '');
  if (
    !url ||
    url.startsWith('devtools://') ||
    url.startsWith('about:') ||
    url.startsWith('data:') ||
    url.startsWith('chrome-error://') ||
    url.startsWith('chrome-extension://')
  ) {
    return false;
  }
  return true;
}

/**
 * Connects to a single Antigravity instance's Browser WebSocket and multiplexes all UI targets via flat sessionIds.
 */
export function openBrowserMultiplexer(endpoint, getBundle) {
  return new Promise((resolveMux) => {
    let settled = false;
    const finish = (mux) => {
      if (!settled) {
        settled = true;
        resolveMux(mux);
      }
    };
    const openTimeout = setTimeout(() => finish(null), 2500);

    try {
      const ws = new WebSocket(endpoint.wsUrl);
      let msgSeq = 1;
      const rpcMap = new Map();
      const attachedSessions = new Map(); // sessionId -> { targetId, scriptId }
      const targetToSession = new Map();
      const attachingTargets = new Set();

      const sendCdp = (method, params = {}, sessionId = undefined) =>
        new Promise((res) => {
          if (ws.readyState !== WebSocket.OPEN) return res(null);
          const id = msgSeq++;
          const timer = setTimeout(() => {
            rpcMap.delete(id);
            res(null);
          }, 2500);
          rpcMap.set(id, (reply) => {
            clearTimeout(timer);
            res(reply);
          });
          const frame = sessionId ? { id, sessionId, method, params } : { id, method, params };
          ws.send(JSON.stringify(frame));
        });

      const injectIntoSession = async (sessionId) => {
        const meta = attachedSessions.get(sessionId);
        if (!meta) return;
        const { script } = getBundle();

        await sendCdp('Page.enable', {}, sessionId);
        await sendCdp('Runtime.enable', {}, sessionId);

        const check = await sendCdp(
          'Runtime.evaluate',
          {
            expression: `Boolean(
              document.querySelector('link[href="/jetbox.css"], link[href="/compiled_tailwind.css"], link[href="/hive.css"], [data-testid="settings-sidebar"], [data-testid="conversation-list-sidebar"]') ||
              location.protocol === 'plugin:' ||
              location.protocol === 'vscode-file:' ||
              location.protocol === 'vscode-webview:'
            )`,
            returnByValue: true
          },
          sessionId
        );
        if (check?.result?.result?.value !== true) return;

        if (meta.scriptId) {
          await sendCdp('Page.removeScriptToEvaluateOnNewDocument', { identifier: meta.scriptId }, sessionId);
          meta.scriptId = '';
        }
        const added = await sendCdp('Page.addScriptToEvaluateOnNewDocument', { source: script }, sessionId);
        if (added?.result?.identifier) meta.scriptId = added.result.identifier;
        await sendCdp('Runtime.evaluate', { expression: script, returnByValue: true }, sessionId);
      };

      const attachCandidate = async (targetInfo) => {
        if (!isLocalizerCandidateTarget(targetInfo)) return;
        const tid = targetInfo.targetId;
        if (targetToSession.has(tid) || attachingTargets.has(tid)) return;
        attachingTargets.add(tid);
        try {
          const attached = await sendCdp('Target.attachToTarget', {
            targetId: tid,
            flatten: true
          });
          const sid = attached?.result?.sessionId;
          if (sid && !attachedSessions.has(sid)) {
            attachedSessions.set(sid, { targetId: tid, scriptId: '' });
            targetToSession.set(tid, sid);
            await injectIntoSession(sid);
          }
        } finally {
          attachingTargets.delete(tid);
        }
      };

      ws.addEventListener('message', (ev) => {
        try {
          const msg = JSON.parse(String(ev.data));
          if (msg.id && rpcMap.has(msg.id)) {
            const cb = rpcMap.get(msg.id);
            rpcMap.delete(msg.id);
            cb(msg);
            return;
          }
          if (msg.method === 'Target.targetCreated' || msg.method === 'Target.targetInfoChanged') {
            attachCandidate(msg.params?.targetInfo).catch(() => {});
          } else if (msg.method === 'Target.detachedFromTarget') {
            const sid = msg.params?.sessionId;
            const info = attachedSessions.get(sid);
            if (info) targetToSession.delete(info.targetId);
            attachedSessions.delete(sid);
          } else if (msg.method === 'Page.frameNavigated' && msg.sessionId && !msg.params?.frame?.parentId) {
            setTimeout(() => injectIntoSession(msg.sessionId).catch(() => {}), 120);
          }
        } catch {}
      });

      const muxApi = {
        wsUrl: endpoint.wsUrl,
        isAlive: () => ws.readyState === WebSocket.OPEN,
        async broadcastReload() {
          for (const sid of attachedSessions.keys()) {
            await injectIntoSession(sid);
          }
        },
        async evaluateAcrossSessions(expression) {
          const results = [];
          for (const sid of attachedSessions.keys()) {
            const r = await sendCdp('Runtime.evaluate', { expression, returnByValue: true }, sid);
            if (r?.result?.result?.value !== undefined) {
              results.push(r.result.result.value);
            }
          }
          return results;
        },
        async unmountAll() {
          for (const [sid, meta] of attachedSessions.entries()) {
            if (meta.scriptId) {
              await sendCdp('Page.removeScriptToEvaluateOnNewDocument', { identifier: meta.scriptId }, sid);
            }
            await sendCdp('Runtime.evaluate', { expression: 'window.__AGZH__?.unmount?.()', returnByValue: true }, sid);
          }
        },
        close() {
          try {
            ws.close();
          } catch {}
        }
      };

      ws.addEventListener('open', async () => {
        clearTimeout(openTimeout);
        await sendCdp('Target.setDiscoverTargets', { discover: true });
        const list = await sendCdp('Target.getTargets');
        const infos = list?.result?.targetInfos || [];
        for (const info of infos) {
          await attachCandidate(info);
        }
        finish(muxApi);
      });

      ws.addEventListener('close', () => {
        clearTimeout(openTimeout);
        for (const [, cb] of rpcMap) cb(null);
        rpcMap.clear();
        attachedSessions.clear();
        targetToSession.clear();
        finish(null);
      });
      ws.addEventListener('error', () => {
        clearTimeout(openTimeout);
        finish(null);
      });
    } catch {
      clearTimeout(openTimeout);
      finish(null);
    }
  });
}

export async function runOneShotCommand(actionFn) {
  let cached = compileSelfContainedPayload();
  const installs = locateInstallations();
  const muxes = [];
  for (const inst of installs) {
    const ep = readBrowserEndpoint(inst.activePortFile);
    if (!ep) continue;
    const mux = await openBrowserMultiplexer(ep, () => cached);
    if (mux) muxes.push(mux);
  }
  try {
    return await actionFn(muxes);
  } finally {
    for (const m of muxes) m.close();
  }
}

export async function runWatcherLoop() {
  const oldPid = getActiveWatcherPid();
  if (oldPid > 0 && oldPid !== process.pid) {
    try {
      process.kill(oldPid, 'SIGTERM');
    } catch {}
  }
  fs.writeFileSync(PID_FILE, String(process.pid), 'utf8');
  const clearPid = () => {
    try {
      if (fs.existsSync(PID_FILE) && fs.readFileSync(PID_FILE, 'utf8').trim() === String(process.pid)) {
        fs.unlinkSync(PID_FILE);
      }
    } catch {}
  };
  process.on('exit', clearPid);
  process.on('SIGINT', () => {
    clearPid();
    process.exit(0);
  });
  process.on('SIGTERM', () => {
    clearPid();
    process.exit(0);
  });

  let currentBundle = compileSelfContainedPayload();
  const muxByEdition = new Map();

  async function reconcileConnections(forcePush = false) {
    const nextBundle = compileSelfContainedPayload();
    const bundleChanged = forcePush || nextBundle.stamp !== currentBundle.stamp;
    currentBundle = nextBundle;

    const installs = locateInstallations();
    for (const inst of installs) {
      const ep = readBrowserEndpoint(inst.activePortFile);
      const existing = muxByEdition.get(inst.key);

      if (!ep) {
        if (existing) {
          existing.close();
          muxByEdition.delete(inst.key);
        }
        continue;
      }

      if (existing && existing.isAlive() && existing.wsUrl === ep.wsUrl) {
        if (bundleChanged) await existing.broadcastReload();
      } else {
        if (existing) existing.close();
        const mux = await openBrowserMultiplexer(ep, () => currentBundle);
        if (mux) muxByEdition.set(inst.key, mux);
      }
    }

    const prefs = readPreferences();
    if (prefs.autoPortBoot) {
      await maybeEnablePortOnFreshLaunch(installs);
    }
  }

  await reconcileConnections(true);

  let reloadTimer = null;
  const scheduleReconcile = () => {
    if (reloadTimer) clearTimeout(reloadTimer);
    reloadTimer = setTimeout(() => {
      reloadTimer = null;
      reconcileConnections(true).catch(() => {});
    }, 80);
  };

  for (const dir of [LOCALES_ROOT, CONFIG_ROOT]) {
    try {
      if (fs.existsSync(dir)) {
        const w = fs.watch(dir, { recursive: true }, scheduleReconcile);
        w.unref?.();
      }
    } catch {}
  }

  setInterval(() => reconcileConnections(false).catch(() => {}), 3500);
}

const isEntry = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isEntry) {
  await runWatcherLoop();
}

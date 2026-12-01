/**
 * test/engine.test.mjs
 * Automated test suite for v2.0 global 21-locale bundling, glossary transformation,
 * lean startup + on-demand CDP locale streaming, RTL layout toggling & cleanup,
 * code-zone isolation, and macOS/Windows platform adapters.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {
  DOMAIN_MODULES,
  LOCALES_ROOT,
  buildClientPack,
  compileSelfContainedPayload,
  loadSingleLocalePack,
  readJson,
  readManifest,
  resolveLocaleTag
} from '../src/core/bundle.mjs';
import {
  encodePowerShellCommand,
  formatUtf16LeVbsBuffer,
  locateInstallations,
  readBrowserEndpoint
} from '../src/host/platform.mjs';

test('All 21 global locales maintain 100% key parity with zh-CN baseline and proper RTL flags', () => {
  const manifest = readManifest();
  assert.equal(manifest.locales.length, 21, 'Manifest must contain all 21 global locales');

  const baseKeysByMod = {};
  for (const mod of DOMAIN_MODULES) {
    const base = readJson(path.join(LOCALES_ROOT, 'zh-CN', mod), null);
    assert.ok(base, `Missing baseline module ${mod}`);
    baseKeysByMod[mod] = Object.keys(base).sort();
  }

  const cjkAllowed = new Set(['zh-CN', 'zh-TW', 'ja']);
  const cjkRe = /[\u4e00-\u9fff]/;

  for (const loc of manifest.locales) {
    for (const mod of DOMAIN_MODULES) {
      const data = readJson(path.join(LOCALES_ROOT, loc.id, mod), null);
      assert.ok(data, `Missing ${loc.id}/${mod}`);
      assert.deepEqual(Object.keys(data).sort(), baseKeysByMod[mod], `Key mismatch in ${loc.id}/${mod}`);
      if (!cjkAllowed.has(loc.id)) {
        for (const [k, v] of Object.entries(data)) {
          assert.ok(!cjkRe.test(v), `Unexpected CJK leak in ${loc.id}/${mod} key "${k}": ${v}`);
        }
      }
    }
    const pack = loadSingleLocalePack(loc.id);
    assert.equal(pack.count, 2653, `Expected 2,653 entries for ${loc.id}`);
    assert.equal(pack.meta.dir, loc.dir, `RTL/LTR dir mismatch in ${loc.id}/meta.json`);
  }

  // Spot-check distinct native terms across regions
  assert.equal(loadSingleLocalePack('zh-CN').entries['Settings'], '设置');
  assert.equal(loadSingleLocalePack('zh-TW').entries['Settings'], '設定');
  assert.equal(loadSingleLocalePack('ja').entries['Settings'], '設定');
  assert.equal(loadSingleLocalePack('ko').entries['Settings'], '설정');
  assert.equal(loadSingleLocalePack('de').entries['Settings'], 'Einstellungen');
  assert.equal(loadSingleLocalePack('ar').entries['Settings'], 'الإعدادات');
  assert.equal(loadSingleLocalePack('tr').entries['Settings'], 'Ayarlar');
  assert.equal(loadSingleLocalePack('fa').meta.dir, 'rtl');
  assert.equal(loadSingleLocalePack('ar').meta.dir, 'rtl');
});

test('Developer glossary keeps technical terms in English across global locales', () => {
  const cnStd = loadSingleLocalePack('zh-CN', { preserveDevTerms: false });
  const cnDev = loadSingleLocalePack('zh-CN', { preserveDevTerms: true });
  assert.equal(cnStd.entries['Subagents'], '子智能体');
  assert.equal(cnDev.entries['Subagents'], undefined);
  assert.equal(cnDev.entries['Stop All Subagents'], '停止所有 Subagent');

  const twDev = loadSingleLocalePack('zh-TW', { preserveDevTerms: true });
  assert.equal(twDev.entries['Work in a New Worktree'], '在新 Worktree 中執行');

  const jaDev = loadSingleLocalePack('ja', { preserveDevTerms: true });
  assert.equal(jaDev.entries['Subagents'], undefined);
  assert.ok(jaDev.entries['Stop All Subagents'].includes('Subagent'));

  const arDev = loadSingleLocalePack('ar', { preserveDevTerms: true });
  assert.equal(arDev.entries['Subagents'], undefined);
  assert.ok(arDev.entries['Stop All Subagents'].includes('Subagents'));
});

test('Locale tag resolver normalizes global variants and lean payload avoids bloat', () => {
  assert.equal(resolveLocaleTag('zh_CN'), 'zh-CN');
  assert.equal(resolveLocaleTag('zh-HK'), 'zh-TW');
  assert.equal(resolveLocaleTag('jp'), 'ja');
  assert.equal(resolveLocaleTag('kr'), 'ko');
  assert.equal(resolveLocaleTag('es-419'), 'es');
  assert.equal(resolveLocaleTag('pt_BR'), 'pt-BR');
  assert.equal(resolveLocaleTag('de-AT'), 'de');
  assert.equal(resolveLocaleTag('ar-SA'), 'ar');
  assert.equal(resolveLocaleTag('farsi'), 'fa');
  assert.equal(resolveLocaleTag('ua'), 'uk');
  assert.equal(resolveLocaleTag('turkish'), 'tr');
  assert.equal(resolveLocaleTag('en-US'), 'en');

  const lean = compileSelfContainedPayload({ prefsOverride: { locale: 'zh-CN' } });
  assert.deepEqual(lean.embeddedLocales, ['zh-CN']);
  assert.ok(Buffer.byteLength(lean.script, 'utf8') < 350_000, 'Lean startup payload should stay under 350 KB');
});

function buildMockDom() {
  class FakeNode {
    constructor(type) {
      this.nodeType = type;
      this.parentNode = null;
      this.childNodes = [];
    }
    get parentElement() {
      return this.parentNode?.nodeType === 1 ? this.parentNode : null;
    }
    get isConnected() {
      return true;
    }
  }
  class FakeText extends FakeNode {
    constructor(val) {
      super(3);
      this.nodeValue = String(val);
    }
  }
  class FakeElement extends FakeNode {
    constructor(tag) {
      super(1);
      this.tagName = tag.toUpperCase();
      this.id = '';
      this.className = '';
      this.value = '';
      this.selected = false;
      this.style = {};
      this.attrs = new Map();
      this.shadowRoot = null;
      this.classList = {
        _s: new Set(),
        add: (...xs) => xs.forEach((x) => this.classList._s.add(x)),
        remove: (...xs) => xs.forEach((x) => this.classList._s.delete(x)),
        toggle: (x, f) => (f ?? !this.classList._s.has(x) ? this.classList._s.add(x) : this.classList._s.delete(x)),
        contains: (x) => this.classList._s.has(x)
      };
    }
    setAttribute(k, v) {
      if (k === 'id') this.id = String(v);
      else if (k === 'class') this.className = String(v);
      this.attrs.set(k, String(v));
    }
    getAttribute(k) {
      if (k === 'id') return this.id || null;
      if (k === 'class') return this.className || null;
      return this.attrs.get(k) ?? null;
    }
    removeAttribute(k) {
      if (k === 'id') this.id = '';
      else if (k === 'class') this.className = '';
      this.attrs.delete(k);
    }
    appendChild(ch) {
      ch.parentNode = this;
      this.childNodes.push(ch);
      return ch;
    }
    remove() {
      if (this.parentNode) {
        this.parentNode.childNodes = this.parentNode.childNodes.filter((c) => c !== this);
        this.parentNode = null;
      }
    }
    set textContent(v) {
      this.childNodes = v ? [new FakeText(v)] : [];
      this.childNodes.forEach((c) => (c.parentNode = this));
    }
    get textContent() {
      return this.childNodes.map((c) => (c.nodeType === 3 ? c.nodeValue : c.textContent)).join('');
    }
    set innerHTML(_) {
      this.childNodes = [];
    }
    attachShadow() {
      this.shadowRoot = new FakeElement('shadow');
      this.shadowRoot.getElementById = () => null;
      return this.shadowRoot;
    }
    addEventListener() {}
    removeEventListener() {}
    matchesOne(sel) {
      const s = sel.trim();
      if (s.includes(' ')) {
        const segs = s.split(/\s+/);
        const leaf = segs.pop();
        if (!this.matchesOne(leaf)) return false;
        let p = this.parentElement;
        while (p) {
          if (p.matchesOne(segs.join(' '))) return true;
          p = p.parentElement;
        }
        return false;
      }
      if (s.startsWith('#')) return this.id === s.slice(1);
      if (s.startsWith('.')) return this.className.split(/\s+/).includes(s.slice(1));
      const m = s.match(/^([a-z0-9_-]*)\[([a-z0-9_-]+)(\^=|=)"([^"]+)"\]$/i);
      if (m) {
        if (m[1] && this.tagName.toLowerCase() !== m[1].toLowerCase()) return false;
        const v = this.getAttribute(m[2]);
        return v !== null && (m[3] === '^=' ? v.startsWith(m[4]) : v === m[4]);
      }
      const bareAttr = s.match(/^([a-z0-9_-]*)\[([a-z0-9_-]+)\]$/i);
      if (bareAttr) {
        if (bareAttr[1] && this.tagName.toLowerCase() !== bareAttr[1].toLowerCase()) return false;
        return this.getAttribute(bareAttr[2]) !== null;
      }
      return this.tagName.toLowerCase() === s.toLowerCase();
    }
    closest(list) {
      const sels = list.split(',');
      let cur = this;
      while (cur?.nodeType === 1) {
        if (sels.some((s) => cur.matchesOne(s))) return cur;
        cur = cur.parentElement;
      }
      return null;
    }
    querySelector(sel) {
      for (const c of this.childNodes) {
        if (c.nodeType === 1) {
          if (c.matchesOne(sel)) return c;
          const hit = c.querySelector(sel);
          if (hit) return hit;
        }
      }
      return null;
    }
  }

  const html = new FakeElement('html');
  const head = new FakeElement('head');
  const body = new FakeElement('body');
  html.appendChild(head);
  html.appendChild(body);

  const document = {
    documentElement: html,
    head,
    body,
    createElement: (t) => new FakeElement(t),
    getElementById: (id) => html.querySelector(`#${id}`),
    querySelector: (sel) => html.querySelector(sel),
    addEventListener() {},
    removeEventListener() {},
    createTreeWalker(root, mask, filter) {
      const out = [];
      const walk = (n, isRoot) => {
        if (!isRoot) {
          const bit = n.nodeType === 1 ? 1 : 4;
          if (mask & bit) {
            const verdict = filter ? filter.acceptNode(n) : 1;
            if (verdict === 2) return;
            if (verdict === 1) out.push(n);
          }
        }
        n.childNodes?.forEach((c) => walk(c, false));
      };
      walk(root, true);
      let i = -1;
      return {
        currentNode: root,
        nextNode() {
          i++;
          if (i < out.length) {
            this.currentNode = out[i];
            return this.currentNode;
          }
          return null;
        }
      };
    }
  };
  return { document, html, head, body };
}

test('Client engine supports on-demand CDP locale streaming (zh-CN -> ja -> de -> ar RTL -> en) and clean RTL teardown', () => {
  const { document, html, body } = buildMockDom();

  const btn = document.createElement('button');
  btn.setAttribute('title', 'Open Settings');
  btn.textContent = 'Stop All Subagents';
  body.appendChild(btn);

  const quota = document.createElement('span');
  quota.textContent = 'Resets in 2h 15m';
  body.appendChild(quota);

  const code = document.createElement('code');
  code.textContent = 'Stop All Subagents';
  body.appendChild(code);

  const theme = document.createElement('div');
  theme.id = 'theme';
  const card = document.createElement('div');
  card.className = 'agy-card';
  theme.appendChild(card);
  body.appendChild(theme);

  const store = new Map();
  const hostCalls = [];
  const ctx = {
    window: null,
    document,
    NodeFilter: { SHOW_ELEMENT: 1, SHOW_TEXT: 4, FILTER_ACCEPT: 1, FILTER_REJECT: 2, FILTER_SKIP: 3 },
    MutationObserver: class { observe() {} disconnect() {} },
    localStorage: {
      getItem: (k) => store.get(k) ?? null,
      setItem: (k, v) => store.set(k, String(v))
    },
    navigator: { clipboard: { writeText: async () => {} } },
    requestAnimationFrame: (fn) => setTimeout(fn, 0),
    cancelAnimationFrame: clearTimeout,
    setTimeout,
    clearTimeout
  };
  ctx.window = ctx;
  ctx.window.self = ctx.window;
  ctx.window.top = ctx.window;
  ctx.window.addEventListener = () => {};
  ctx.window.removeEventListener = () => {};

  // Simulated CDP host bridge (__AGZH_HOST_CALL__) serving packs on-demand
  ctx.window.__AGZH_HOST_CALL__ = (raw) => {
    const req = JSON.parse(raw);
    hostCalls.push(req);
    if (req.type === 'requestLocale') {
      const pack = buildClientPack(req.locale);
      ctx.window.__AGZH__.receiveLocalePack(req.locale, pack, req.prefs);
    }
  };

  // Boot with lean single-locale zh-CN bundle
  const { script } = compileSelfContainedPayload({ prefsOverride: { locale: 'zh-CN' } });
  vm.createContext(ctx);
  vm.runInContext(script, ctx);

  // 1. Initial zh-CN
  assert.equal(btn.textContent, '停止所有子智能体');
  assert.equal(btn.getAttribute('title'), '打开设置');
  assert.equal(quota.textContent, '2小时15分钟后重置');
  assert.equal(code.textContent, 'Stop All Subagents');
  assert.equal(btn.attrs.size, 1); // Zero extra DOM attributes
  assert.equal(html.getAttribute('dir'), null);

  // Verify settings dropdown contains all 22 options (21 localized + English)
  const selectEl = document.querySelector('[data-agzh-select="locale"]');
  assert.ok(selectEl, 'Settings locale dropdown should be mounted');
  assert.equal(selectEl.childNodes.length, 22);

  // 2. On-demand CDP switch to Japanese (ja)
  ctx.window.__AGZH__.applyPrefs({ locale: 'ja' });
  assert.equal(btn.textContent, 'すべてのサブエージェントを停止');
  assert.equal(quota.textContent, '2時間15分後にリセット');
  assert.ok(ctx.window.__AGZH__.getLoadedLocales().includes('ja'));

  // 3. On-demand CDP switch to German (de) — verifies spaced duration formatting
  ctx.window.__AGZH__.applyPrefs({ locale: 'de' });
  assert.equal(btn.textContent, 'Alle Unteragenten stoppen');
  assert.equal(quota.textContent, 'Zurücksetzung in 2 Std. 15 Min.');

  // 4. On-demand CDP switch to Korean (ko) — verifies tight unit + space separator
  ctx.window.__AGZH__.applyPrefs({ locale: 'ko' });
  assert.equal(quota.textContent, '2시간 15분 후 초기화');

  // 5. On-demand CDP switch to Arabic (ar) — verifies RTL dir + isolation stylesheet
  ctx.window.__AGZH__.applyPrefs({ locale: 'ar' });
  assert.equal(btn.textContent, 'إيقاف جميع الوكلاء الفرعيين');
  assert.equal(html.getAttribute('dir'), 'rtl');
  assert.equal(html.getAttribute('data-agzh-dir'), 'rtl');
  assert.ok(document.getElementById('agzh-rtl-style'), 'RTL isolation stylesheet should be injected');
  assert.equal(code.textContent, 'Stop All Subagents');

  // 6. Toggle developer terms in Arabic
  ctx.window.__AGZH__.applyPrefs({ preserveDevTerms: true });
  assert.ok(btn.textContent.includes('Subagents'));

  // 7. Instant switch to English — restores strings AND cleans up RTL attributes/styles
  ctx.window.__AGZH__.applyPrefs({ locale: 'en' });
  assert.equal(btn.textContent, 'Stop All Subagents');
  assert.equal(btn.getAttribute('title'), 'Open Settings');
  assert.equal(quota.textContent, 'Resets in 2h 15m');
  assert.equal(html.getAttribute('dir'), null);
  assert.equal(html.getAttribute('data-agzh-dir'), null);
  assert.equal(document.getElementById('agzh-rtl-style'), null);

  // 8. Switch back to cached zh-CN without triggering another requestLocale host call
  const reqCountBefore = hostCalls.filter((c) => c.type === 'requestLocale').length;
  ctx.window.__AGZH__.applyPrefs({ locale: 'zh-CN', preserveDevTerms: false });
  const reqCountAfter = hostCalls.filter((c) => c.type === 'requestLocale').length;
  assert.equal(reqCountAfter, reqCountBefore, 'Cached locale should switch purely in memory without host request');
  assert.equal(btn.textContent, '停止所有子智能体');

  // 9. Unmount cleanup
  ctx.window.__AGZH__.unmount();
  assert.equal(document.getElementById('agzh-settings-group'), null);
});

test('Sidebar headers, composer placeholder, dynamic subtitles, and 600+ char skill descriptions localize cleanly', () => {
  const { document, body } = buildMockDom();

  const sidebar = document.createElement('div');
  sidebar.setAttribute('data-testid', 'conversation-list-sidebar');
  const projHeader = document.createElement('span');
  projHeader.setAttribute('class', 'truncate');
  projHeader.textContent = 'Projects';
  const emptyHint = document.createElement('span');
  emptyHint.setAttribute('class', 'truncate opacity-30');
  emptyHint.textContent = 'No conversations';
  const userRow = document.createElement('div');
  userRow.setAttribute('data-sidebar-row-id', 'cascade-123');
  const userRowTitle = document.createElement('span');
  userRowTitle.setAttribute('class', 'truncate');
  userRowTitle.textContent = 'Models';
  userRow.appendChild(userRowTitle);
  sidebar.appendChild(projHeader);
  sidebar.appendChild(emptyHint);
  sidebar.appendChild(userRow);
  body.appendChild(sidebar);

  const projDesc = document.createElement('p');
  projDesc.textContent = 'Manage project folders and settings.';
  body.appendChild(projDesc);

  const longPara = document.createElement('p');
  longPara.textContent =
    'The breakdown below shows token usage from customizations like rules, skills, and MCP. If a budget is exceeded, large rules are demoted to path pointers and large customizations are excluded automatically.';
  body.appendChild(longPara);

  const showBd = document.createElement('button');
  showBd.textContent = 'Show 1 breakdown';
  body.appendChild(showBd);

  const badge = document.createElement('span');
  badge.textContent = 'Global';
  body.appendChild(badge);

  const skillDesc = document.createElement('div');
  skillDesc.textContent =
    'Comprehensive guide and reference for the Antigravity Customization System. Use to explain how customizations work, their loading priority, discovery mechanisms, and to guide the creation of skills, rules, plugins, hooks, and MCP servers.';
  body.appendChild(skillDesc);

  const composerPh = document.createElement('p');
  composerPh.setAttribute('data-lexical-placeholder', 'true');
  composerPh.textContent = 'Ask anything, @ to mention, / for actions';
  body.appendChild(composerPh);

  const store = new Map();
  const ctx = {
    window: null,
    document,
    NodeFilter: { SHOW_ELEMENT: 1, SHOW_TEXT: 4, FILTER_ACCEPT: 1, FILTER_REJECT: 2, FILTER_SKIP: 3 },
    MutationObserver: class { observe() {} disconnect() {} },
    localStorage: {
      getItem: (k) => store.get(k) ?? null,
      setItem: (k, v) => store.set(k, String(v))
    },
    navigator: { clipboard: { writeText: async () => {} } },
    requestAnimationFrame: (fn) => setTimeout(fn, 0),
    cancelAnimationFrame: clearTimeout,
    setTimeout,
    clearTimeout
  };
  ctx.window = ctx;
  ctx.window.self = ctx.window;
  ctx.window.top = ctx.window;
  ctx.window.addEventListener = () => {};
  ctx.window.removeEventListener = () => {};

  const { script } = compileSelfContainedPayload({ includeLocales: ['zh-CN', 'zh-TW'], prefsOverride: { locale: 'zh-CN' } });
  vm.createContext(ctx);
  vm.runInContext(script, ctx);

  assert.equal(projHeader.textContent, '项目');
  assert.equal(emptyHint.textContent, '暂无对话');
  assert.equal(userRowTitle.textContent, 'Models');
  assert.equal(projDesc.textContent, '管理项目文件夹与设置。');
  assert.ok(longPara.textContent.startsWith('下方明细展示了规则、技能与 MCP'));
  assert.equal(showBd.textContent, '查看 1 项明细');
  assert.equal(badge.textContent, '全局');
  assert.ok(skillDesc.textContent.startsWith('Antigravity 自定义扩展系统的完整指南'));
  assert.equal(composerPh.textContent, '输入任何问题，@ 引用上下文，/ 呼出快捷指令');

  ctx.window.__AGZH__.applyPrefs({ locale: 'zh-TW' });
  assert.equal(projHeader.textContent, '專案');
  assert.equal(emptyHint.textContent, '尚無對話');
  assert.equal(userRowTitle.textContent, 'Models');
  assert.equal(projDesc.textContent, '管理專案資料夾與設定。');
  assert.equal(showBd.textContent, '檢視 1 項明細');
  assert.equal(badge.textContent, '全域');
  assert.equal(composerPh.textContent, '輸入任何問題，@ 引用上下文，/ 叫出快捷指令');
});

test('Platform discovery, Windows UTF-16LE VBScript, PowerShell Base64, and CRLF DevToolsActivePort work cleanly', () => {
  assert.equal(locateInstallations({ platform: 'darwin' }).length, 3);

  const winInstalls = locateInstallations({ platform: 'win32', homeDir: 'C:\\Users\\王小明' });
  assert.equal(winInstalls.length, 3);
  assert.equal(winInstalls[0].dataDir, 'C:\\Users\\王小明\\AppData\\Roaming\\Antigravity');
  assert.equal(winInstalls[0].activePortFile, 'C:\\Users\\王小明\\AppData\\Roaming\\Antigravity\\DevToolsActivePort');

  const tmpPort = path.join('/tmp', `agzh-port-test-${process.pid}`);
  fs.writeFileSync(tmpPort, '62100\r\n/devtools/browser/1234-abcd\r\n', 'utf8');
  const ep = readBrowserEndpoint(tmpPort);
  fs.unlinkSync(tmpPort);
  assert.deepEqual(ep, {
    port: 62100,
    wsPath: '/devtools/browser/1234-abcd',
    wsUrl: 'ws://127.0.0.1:62100/devtools/browser/1234-abcd'
  });

  const vbsBuf = formatUtf16LeVbsBuffer([
    'Set sh = CreateObject("WScript.Shell")',
    'sh.Run """C:\\Users\\王小明\\Desktop\\Antigravity-ZH\\bin\\agzh.mjs""", 0, False'
  ]);
  assert.equal(vbsBuf[0], 0xff, 'VBScript must start with UTF-16LE BOM 0xFF');
  assert.equal(vbsBuf[1], 0xfe, 'VBScript must start with UTF-16LE BOM 0xFE');
  const decodedVbs = vbsBuf.subarray(2).toString('utf16le');
  assert.ok(decodedVbs.includes('C:\\Users\\王小明\\Desktop\\Antigravity-ZH'));
  assert.ok(decodedVbs.includes('\r\n'));

  const psSrc = `$sh.CreateShortcut('C:\\Users\\王小明\\OneDrive\\桌面\\Antigravity (Localized).lnk')`;
  const b64 = encodePowerShellCommand(psSrc);
  assert.equal(Buffer.from(b64, 'base64').toString('utf16le'), psSrc);

  const ps1 = fs.readFileSync(path.join(LOCALES_ROOT, '..', 'install.ps1'), 'utf8');
  const cmd = fs.readFileSync(path.join(LOCALES_ROOT, '..', 'install.cmd'), 'utf8');
  assert.ok(ps1.includes('[System.Text.Encoding]::UTF8'));
  assert.ok(cmd.includes('chcp 65001'));
  assert.ok(cmd.includes('-ExecutionPolicy Bypass'));
});

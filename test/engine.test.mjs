/**
 * test/engine.test.mjs
 * Automated test suite for dual-pack bundling, glossary transformation,
 * in-memory live locale switching, code-zone isolation, and platform discovery.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {
  DOMAIN_MODULES,
  LOCALES_ROOT,
  compileSelfContainedPayload,
  loadSingleLocalePack,
  readJson,
  resolveLocaleTag
} from '../src/core/bundle.mjs';
import {
  encodePowerShellCommand,
  formatUtf16LeVbsBuffer,
  locateInstallations,
  readBrowserEndpoint
} from '../src/host/platform.mjs';

test('Simplified (zh-CN) and Traditional (zh-TW) packs maintain 100% key parity and distinct regional terms', () => {
  for (const mod of DOMAIN_MODULES) {
    const cn = readJson(path.join(LOCALES_ROOT, 'zh-CN', mod), null);
    const tw = readJson(path.join(LOCALES_ROOT, 'zh-TW', mod), null);
    assert.ok(cn && tw, `Missing module ${mod}`);
    assert.deepEqual(Object.keys(cn).sort(), Object.keys(tw).sort(), `Key mismatch in ${mod}`);
  }

  const cnPack = loadSingleLocalePack('zh-CN');
  const twPack = loadSingleLocalePack('zh-TW');
  assert.equal(cnPack.count, twPack.count);
  assert.ok(cnPack.count >= 800);
  assert.equal(cnPack.entries['Settings'], '设置');
  assert.equal(twPack.entries['Settings'], '設定');
  assert.equal(cnPack.entries['Plugins'], '插件');
  assert.equal(twPack.entries['Plugins'], '外掛程式');
});

test('Developer glossary keeps technical terms in English dynamically', () => {
  const cnStd = loadSingleLocalePack('zh-CN', { preserveDevTerms: false });
  const cnDev = loadSingleLocalePack('zh-CN', { preserveDevTerms: true });
  assert.equal(cnStd.entries['Subagents'], '子智能体');
  assert.equal(cnDev.entries['Subagents'], undefined);
  assert.equal(cnDev.entries['Stop All Subagents'], '停止所有 Subagent');

  const twDev = loadSingleLocalePack('zh-TW', { preserveDevTerms: true });
  assert.equal(twDev.entries['Work in a New Worktree'], '在新 Worktree 中執行');
});

test('Locale tag resolver normalizes common variants', () => {
  assert.equal(resolveLocaleTag('zh_CN'), 'zh-CN');
  assert.equal(resolveLocaleTag('zh-HK'), 'zh-TW');
  assert.equal(resolveLocaleTag('en-US'), 'en');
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

  const body = new FakeElement('body');
  const document = {
    body,
    createElement: (t) => new FakeElement(t),
    getElementById: (id) => body.querySelector(`#${id}`),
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
  return { document, body };
}

test('Self-contained dual-pack client engine switches zh-CN <-> zh-TW <-> DevTerms <-> English purely in memory', () => {
  const { document, body } = buildMockDom();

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

  const { script } = compileSelfContainedPayload();
  vm.createContext(ctx);
  vm.runInContext(script, ctx);

  // Initial zh-CN
  assert.equal(btn.textContent, '停止所有子智能体');
  assert.equal(btn.getAttribute('title'), '打开设置');
  assert.equal(quota.textContent, '2小时15分钟后重置');
  assert.equal(code.textContent, 'Stop All Subagents');
  assert.equal(btn.attrs.size, 1); // Zero extra DOM attributes

  // Instant in-memory switch to zh-TW (no daemon roundtrip!)
  ctx.window.__AGZH__.applyPrefs({ locale: 'zh-TW' });
  assert.equal(btn.textContent, '停止所有子代理');
  assert.equal(btn.getAttribute('title'), '開啟設定');
  assert.equal(quota.textContent, '2小時15分鐘後重置');

  // Instant in-memory toggle of preserveDevTerms
  ctx.window.__AGZH__.applyPrefs({ preserveDevTerms: true });
  assert.equal(btn.textContent, '停止所有 Subagent');

  // Instant switch to English
  ctx.window.__AGZH__.applyPrefs({ locale: 'en' });
  assert.equal(btn.textContent, 'Stop All Subagents');
  assert.equal(btn.getAttribute('title'), 'Open Settings');
  assert.equal(quota.textContent, 'Resets in 2h 15m');

  // Unmount cleanup
  ctx.window.__AGZH__.unmount();
  assert.equal(document.getElementById('agzh-settings-group'), null);
});

test('Sidebar headers, composer placeholder, split token nodes, dynamic subtitles, and 600+ char skill descriptions all localize cleanly', () => {
  const { document, body } = buildMockDom();

  // 1. Virtualized left sidebar: section headers & empty placeholders translate, user conversation rows stay untouched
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
  userRowTitle.textContent = 'Models'; // User named their chat "Models" -> must NOT be translated!
  userRow.appendChild(userRowTitle);
  sidebar.appendChild(projHeader);
  sidebar.appendChild(emptyHint);
  sidebar.appendChild(userRow);
  body.appendChild(sidebar);

  // 2. Project settings dynamic subtitle + long paragraph + split breakdown nodes + Global badge + builtin skill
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

  // 3. Lexical chat composer placeholder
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

  const { script } = compileSelfContainedPayload();
  vm.createContext(ctx);
  vm.runInContext(script, ctx);

  // Verify zh-CN
  assert.equal(projHeader.textContent, '项目');
  assert.equal(emptyHint.textContent, '暂无对话');
  assert.equal(userRowTitle.textContent, 'Models'); // Protected!
  assert.equal(projDesc.textContent, '管理项目文件夹与设置。');
  assert.ok(longPara.textContent.startsWith('下方明细展示了规则、技能与 MCP'));
  assert.equal(showBd.textContent, '查看 1 项明细');
  assert.equal(badge.textContent, '全局');
  assert.ok(skillDesc.textContent.startsWith('Antigravity 自定义扩展系统的完整指南'));
  assert.equal(composerPh.textContent, '输入任何问题，@ 引用上下文，/ 呼出快捷指令');

  // Verify zh-TW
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

  // Verify Windows path.win32 backslash resolution even with Chinese username & OneDrive paths
  const winInstalls = locateInstallations({ platform: 'win32', homeDir: 'C:\\Users\\王小明' });
  assert.equal(winInstalls.length, 3);
  assert.equal(winInstalls[0].dataDir, 'C:\\Users\\王小明\\AppData\\Roaming\\Antigravity');
  assert.equal(winInstalls[0].activePortFile, 'C:\\Users\\王小明\\AppData\\Roaming\\Antigravity\\DevToolsActivePort');

  // Verify Windows DevToolsActivePort with CRLF (\r\n) line endings
  const tmpPort = path.join('/tmp', `agzh-port-test-${process.pid}`);
  fs.writeFileSync(tmpPort, '62100\r\n/devtools/browser/1234-abcd\r\n', 'utf8');
  const ep = readBrowserEndpoint(tmpPort);
  fs.unlinkSync(tmpPort);
  assert.deepEqual(ep, {
    port: 62100,
    wsPath: '/devtools/browser/1234-abcd',
    wsUrl: 'ws://127.0.0.1:62100/devtools/browser/1234-abcd'
  });

  // Verify Windows wscript.exe UTF-16LE BOM (0xFF 0xFE) + CRLF + CJK path preservation
  const vbsBuf = formatUtf16LeVbsBuffer([
    'Set sh = CreateObject("WScript.Shell")',
    'sh.Run """C:\\Users\\王小明\\Desktop\\Antigravity-ZH\\bin\\agzh.mjs""", 0, False'
  ]);
  assert.equal(vbsBuf[0], 0xff, 'VBScript must start with UTF-16LE BOM 0xFF');
  assert.equal(vbsBuf[1], 0xfe, 'VBScript must start with UTF-16LE BOM 0xFE');
  const decodedVbs = vbsBuf.subarray(2).toString('utf16le');
  assert.ok(decodedVbs.includes('C:\\Users\\王小明\\Desktop\\Antigravity-ZH'));
  assert.ok(decodedVbs.includes('\r\n'));

  // Verify Windows PowerShell -EncodedCommand UTF-16LE Base64 round-trip with CJK & parentheses
  const psSrc = `$sh.CreateShortcut('C:\\Users\\王小明\\OneDrive\\桌面\\Antigravity (中文).lnk')`;
  const b64 = encodePowerShellCommand(psSrc);
  assert.equal(Buffer.from(b64, 'base64').toString('utf16le'), psSrc);

  // Verify Windows installer scripts exist and set UTF-8 console encoding
  const ps1 = fs.readFileSync(path.join(LOCALES_ROOT, '..', 'install.ps1'), 'utf8');
  const cmd = fs.readFileSync(path.join(LOCALES_ROOT, '..', 'install.cmd'), 'utf8');
  assert.ok(ps1.includes('[System.Text.Encoding]::UTF8'));
  assert.ok(cmd.includes('chcp 65001'));
  assert.ok(cmd.includes('-ExecutionPolicy Bypass'));
});

#!/usr/bin/env node
/**
 * bin/agzh.mjs
 * CLI controller for Antigravity-ZH.
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  CLIENT_ENGINE_PATH,
  PROJECT_DIR,
  loadSingleLocalePack,
  readManifest,
  readPreferences,
  resolveLocaleTag,
  writePreferences
} from '../src/core/bundle.mjs';
import {
  buildDesktopLaunchers,
  clearDesktopLaunchers,
  getActiveWatcherPid,
  locateInstallations,
  readBrowserEndpoint,
  registerAutostart,
  stopWatcherProcess
} from '../src/host/platform.mjs';
import { runOneShotCommand, runWatcherLoop } from '../src/host/browser-cdp.mjs';

const argv = process.argv.slice(2);
const subcmd = (argv[0] || 'status').toLowerCase();

function optValue(flag) {
  const i = argv.indexOf(flag);
  if (i !== -1 && argv[i + 1] && !argv[i + 1].startsWith('--')) return argv[i + 1];
  const kv = argv.find((a) => a.startsWith(`${flag}=`));
  return kv ? kv.slice(flag.length + 1) : '';
}

async function pushPrefsLive(prefs) {
  const expr = `window.__AGZH__?.applyPrefs?.(${JSON.stringify(prefs)})`;
  await runOneShotCommand(async (muxes) => {
    for (const m of muxes) {
      await m.broadcastReload();
      await m.evaluateAcrossSessions(expr);
    }
  });
}

async function main() {
  if (subcmd === 'install') {
    const lang = resolveLocaleTag(optValue('--lang') || 'zh-CN');
    const devTerms = argv.includes('--dev-terms') ? true : readPreferences().preserveDevTerms;
    const prefs = writePreferences({ locale: lang, preserveDevTerms: devTerms });
    const pack = loadSingleLocalePack(prefs.locale === 'en' ? 'zh-CN' : prefs.locale);

    const serviceTarget = registerAutostart(true);
    const launchers = argv.includes('--no-launcher') ? [] : buildDesktopLaunchers();
    await pushPrefsLive(prefs);

    console.log('=== Antigravity-ZH 安装完成 ===');
    console.log(`✔ 默认显示语言: ${prefs.locale}（内置词条: ${pack.count} 条）`);
    console.log(`✔ 后台自启服务: ${serviceTarget}`);
    if (launchers.length > 0) {
      console.log(`✔ 快捷启动入口: ${launchers.join(', ')}`);
    }
    console.log('✔ 窗口内可随时按 ⌥⇧L (Mac) / Alt+Shift+L (Win) 切换简/繁/英，或点击右下角胶囊操作。');
    return;
  }

  if (subcmd === 'uninstall') {
    console.log('=== 正在卸载 Antigravity-ZH ===');
    stopWatcherProcess();
    registerAutostart(false);
    clearDesktopLaunchers();
    await runOneShotCommand(async (muxes) => {
      for (const m of muxes) await m.unmountAll();
    });
    console.log('✔ 已移除自启服务并恢复 English 界面。');
    return;
  }

  if (subcmd === 'use' || subcmd === 'lang') {
    if (!argv[1]) {
      const cur = readPreferences();
      console.log(`当前语言: ${cur.locale} | 保留英文术语: ${cur.preserveDevTerms ? '开启' : '关闭'}`);
      for (const loc of readManifest().locales) {
        const p = loadSingleLocalePack(loc.id);
        console.log(`  - ${loc.id.padEnd(6)} ${loc.label} (${p.count} 条)`);
      }
      console.log('  - en     English');
      return;
    }
    const prefs = writePreferences({ locale: argv[1] });
    await pushPrefsLive(prefs);
    console.log(`✔ 已切换界面语言为: ${prefs.locale}`);
    return;
  }

  if (subcmd === 'terms') {
    const arg = (argv[1] || '').toLowerCase();
    const cur = readPreferences();
    const next = arg === 'on' ? true : arg === 'off' ? false : !cur.preserveDevTerms;
    const prefs = writePreferences({ preserveDevTerms: next });
    await pushPrefsLive(prefs);
    console.log(`✔ 保留开发者英文术语: ${prefs.preserveDevTerms ? '开启' : '关闭'}`);
    return;
  }

  if (subcmd === 'pill') {
    const arg = (argv[1] || '').toLowerCase();
    const cur = readPreferences();
    const next = arg === 'on' ? true : arg === 'off' ? false : !cur.showCapsule;
    const prefs = writePreferences({ showCapsule: next });
    await pushPrefsLive(prefs);
    console.log(`✔ 右下角悬浮胶囊: ${prefs.showCapsule ? '显示' : '隐藏'}`);
    return;
  }

  if (subcmd === 'scan') {
    const found = new Set();
    await runOneShotCommand(async (muxes) => {
      for (const m of muxes) {
        const lists = await m.evaluateAcrossSessions('window.__AGZH__?.scanUntranslated?.() || []');
        for (const arr of lists) {
          if (Array.isArray(arr)) arr.forEach((s) => found.add(s));
        }
      }
    });
    const out = Array.from(found).sort();
    const saveFile = path.join(PROJECT_DIR, 'config', 'untranslated-scan.json');
    fs.mkdirSync(path.dirname(saveFile), { recursive: true });
    fs.writeFileSync(saveFile, `${JSON.stringify(out, null, 2)}\n`, 'utf8');
    console.log(`✔ 扫描完成：共发现 ${out.length} 条未覆盖词条，已导出至 ${saveFile}`);
    return;
  }

  if (subcmd === 'daemon') {
    await runWatcherLoop();
    return;
  }

  if (subcmd === 'doctor') {
    for (const loc of readManifest().locales) {
      const std = loadSingleLocalePack(loc.id, { preserveDevTerms: false });
      const dev = loadSingleLocalePack(loc.id, { preserveDevTerms: true });
      console.log(`✔ [${loc.id}] ${loc.label}: 标准词条 ${std.count} 条 | 开发者术语模式 ${dev.count} 条`);
      if (std.count < 100) process.exitCode = 1;
    }
    const ok = fs.existsSync(CLIENT_ENGINE_PATH);
    console.log(`✔ 客户端运行时脚本: ${ok ? '正常' : '缺失'}`);
    if (!ok) process.exitCode = 1;
    return;
  }

  const prefs = readPreferences();
  const pid = getActiveWatcherPid();
  console.log('=== Antigravity-ZH 状态 ===');
  console.log(`  显示语言       : ${prefs.locale}`);
  console.log(`  保留英文术语   : ${prefs.preserveDevTerms ? '开启' : '关闭'}`);
  console.log(`  右下角胶囊     : ${prefs.showCapsule ? '显示' : '隐藏'}`);
  console.log(`  守护进程       : ${pid > 0 ? `运行中 (PID ${pid})` : '未启动'}`);
  for (const inst of locateInstallations()) {
    if (!inst.present) continue;
    const ep = readBrowserEndpoint(inst.activePortFile);
    console.log(`  客户端 [${inst.key}] : ${inst.appPath || inst.dataDir} | 调试端口: ${ep ? ep.port : '未开启'}`);
  }
}

main().catch((err) => {
  console.error('✖ 运行出错:', err?.message || err);
  process.exitCode = 1;
});

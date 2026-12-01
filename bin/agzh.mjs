#!/usr/bin/env node
/**
 * bin/agzh.mjs
 * CLI controller for Antigravity-ZH v2.0 Global Localization Suite (21 languages + English).
 * Exposed as both `agzh` and `aglang`.
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  CLIENT_ENGINE_PATH,
  PROJECT_DIR,
  buildClientPack,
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
  const packData = prefs.locale === 'en' ? null : buildClientPack(prefs.locale);
  const expr = `window.__AGZH__?.receiveLocalePack ? window.__AGZH__.receiveLocalePack(${JSON.stringify(prefs.locale)}, ${JSON.stringify(packData)}, ${JSON.stringify(prefs)}) : window.__AGZH__?.applyPrefs?.(${JSON.stringify(prefs)})`;
  await runOneShotCommand(async (muxes) => {
    for (const m of muxes) {
      await m.broadcastReload();
      await m.evaluateAcrossSessions(expr);
    }
  });
}

async function main() {
  if (subcmd === 'install') {
    const lang = resolveLocaleTag(optValue('--lang') || 'auto');
    const devTerms = argv.includes('--dev-terms') ? true : readPreferences().preserveDevTerms;
    const prefs = writePreferences({ locale: lang, preserveDevTerms: devTerms });
    const pack = loadSingleLocalePack(prefs.locale === 'en' ? 'zh-CN' : prefs.locale);
    const totalLocales = readManifest().locales.length;

    const serviceTarget = registerAutostart(true);
    const launchers = argv.includes('--no-launcher') ? [] : buildDesktopLaunchers();
    await pushPrefsLive(prefs);

    console.log('=== Antigravity-i18n v2.0 Global Localization Installed ===');
    console.log(`✔ Active Display Language : ${prefs.locale} (${pack.count} entries | ${totalLocales} global locales bundled)`);
    console.log(`✔ Background Autostart    : ${serviceTarget}`);
    if (launchers.length > 0) {
      console.log(`✔ Quick Launchers         : ${launchers.join(', ')}`);
    }
    console.log('✔ Hotkeys                 : ⌥⇧L / Alt+Shift+L (toggle Localized ⇄ EN) | ⌥⇧B / Alt+Shift+B (capsule)');
    return;
  }

  if (subcmd === 'uninstall') {
    console.log('=== Uninstalling Antigravity-i18n ===');
    stopWatcherProcess();
    registerAutostart(false);
    clearDesktopLaunchers();
    await runOneShotCommand(async (muxes) => {
      for (const m of muxes) await m.unmountAll();
    });
    console.log('✔ Autostart removed and original English UI restored.');
    return;
  }

  if (subcmd === 'use' || subcmd === 'lang' || subcmd === 'list') {
    if (subcmd === 'list' || !argv[1]) {
      const cur = readPreferences();
      console.log(`Active language: ${cur.locale} | Preserve Dev Terms: ${cur.preserveDevTerms ? 'ON' : 'OFF'}`);
      console.log('');
      for (const loc of readManifest().locales) {
        const p = loadSingleLocalePack(loc.id);
        const mark = cur.locale === loc.id ? '*' : ' ';
        const rtlTag = loc.dir === 'rtl' ? ' [RTL]' : '';
        console.log(` ${mark} ${loc.id.padEnd(7)} ${loc.label.padEnd(20)} ${(loc.englishName || '').padEnd(22)} (${p.count} entries)${rtlTag}`);
      }
      const enMark = cur.locale === 'en' ? '*' : ' ';
      console.log(` ${enMark} ${'en'.padEnd(7)} ${'English'.padEnd(20)} ${'Original UI'.padEnd(22)}`);
      return;
    }
    const prefs = writePreferences({ locale: argv[1] });
    await pushPrefsLive(prefs);
    console.log(`✔ Switched display language to: ${prefs.locale}`);
    return;
  }

  if (subcmd === 'terms') {
    const arg = (argv[1] || '').toLowerCase();
    const cur = readPreferences();
    const next = arg === 'on' ? true : arg === 'off' ? false : !cur.preserveDevTerms;
    const prefs = writePreferences({ preserveDevTerms: next });
    await pushPrefsLive(prefs);
    console.log(`✔ Preserve developer English terms: ${prefs.preserveDevTerms ? 'ON' : 'OFF'}`);
    return;
  }

  if (subcmd === 'pill') {
    const arg = (argv[1] || '').toLowerCase();
    const cur = readPreferences();
    const next = arg === 'on' ? true : arg === 'off' ? false : !cur.showCapsule;
    const prefs = writePreferences({ showCapsule: next });
    await pushPrefsLive(prefs);
    console.log(`✔ Floating quick capsule: ${prefs.showCapsule ? 'VISIBLE' : 'HIDDEN'}`);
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
    console.log(`✔ Scan complete: ${out.length} uncovered strings exported to ${saveFile}`);
    return;
  }

  if (subcmd === 'daemon') {
    await runWatcherLoop();
    return;
  }

  if (subcmd === 'doctor') {
    const locales = readManifest().locales;
    let passed = 0;
    for (const loc of locales) {
      const std = loadSingleLocalePack(loc.id, { preserveDevTerms: false });
      const dev = loadSingleLocalePack(loc.id, { preserveDevTerms: true });
      const rtlTag = loc.dir === 'rtl' ? ' [RTL]' : '';
      const ok = std.count >= 2500;
      if (ok) passed++;
      else process.exitCode = 1;
      console.log(`${ok ? '✔' : '✖'} [${loc.id.padEnd(5)}] ${loc.label.padEnd(18)} | standard: ${std.count} | dev-terms: ${dev.count}${rtlTag}`);
    }
    const runtimeOk = fs.existsSync(CLIENT_ENGINE_PATH);
    console.log(`${runtimeOk ? '✔' : '✖'} Client runtime engine: ${runtimeOk ? 'OK' : 'MISSING'} (${passed}/${locales.length} locales verified)`);
    if (!runtimeOk) process.exitCode = 1;
    return;
  }

  const prefs = readPreferences();
  const pid = getActiveWatcherPid();
  const totalLocales = readManifest().locales.length;
  console.log('=== Antigravity-i18n v2.0 Status ===');
  console.log(`  Display Language   : ${prefs.locale} (${totalLocales} languages + English available)`);
  console.log(`  Preserve Dev Terms : ${prefs.preserveDevTerms ? 'ON' : 'OFF'}`);
  console.log(`  Floating Capsule   : ${prefs.showCapsule ? 'VISIBLE' : 'HIDDEN'}`);
  console.log(`  Watcher Daemon     : ${pid > 0 ? `RUNNING (PID ${pid})` : 'STOPPED'}`);
  for (const inst of locateInstallations()) {
    if (!inst.present) continue;
    const ep = readBrowserEndpoint(inst.activePortFile);
    console.log(`  Client [${inst.key.padEnd(8)}] : ${inst.appPath || inst.dataDir} | CDP Port: ${ep ? ep.port : 'not open'}`);
  }
}

main().catch((err) => {
  console.error('✖ Error:', err?.message || err);
  process.exitCode = 1;
});

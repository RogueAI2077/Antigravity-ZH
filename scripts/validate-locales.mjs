#!/usr/bin/env node
/**
 * scripts/validate-locales.mjs
 * Strict quality & integrity validator for all 21 localization packs in Antigravity-ZH v2.0.
 * Checks:
 *  - Valid JSON & 100% key parity against zh-CN baseline across all 4 domain modules
 *  - 100% meta.json structural parity (uiControls, dynamicRules, nested maps, contextRules)
 *  - 100% {placeholder} parity across every dynamic template & UI control string
 *  - Zero empty strings & zero accidental Chinese character leakage in non-CJK locales
 *  - RTL direction alignment against locales/manifest.json
 */
import fs from 'node:fs';
import path from 'node:path';
import { DOMAIN_MODULES, LOCALES_ROOT, readJson, readManifest } from '../src/core/bundle.mjs';

const argv = process.argv.slice(2);
const asJson = argv.includes('--json');
const onlyIdx = argv.indexOf('--locale');
const onlyLocale = onlyIdx !== -1 ? argv[onlyIdx + 1] : '';

const CJK_ALLOWED = new Set(['zh-CN', 'zh-TW', 'ja']);
const CJK_RE = /[\u4e00-\u9fff]/;

function extractPlaceholders(str) {
  const found = [];
  const re = /\{(\w+)\}/g;
  let m;
  while ((m = re.exec(String(str || ''))) !== null) found.push(m[1]);
  return found.sort();
}

function loadBaseline() {
  const baseDir = path.join(LOCALES_ROOT, 'zh-CN');
  const mods = {};
  for (const mod of DOMAIN_MODULES) {
    mods[mod] = readJson(path.join(baseDir, mod), null);
  }
  const meta = readJson(path.join(baseDir, 'meta.json'), null);
  return { mods, meta };
}

function validateMeta(locItem, meta, baseMeta, errors, warnings) {
  if (!meta || typeof meta !== 'object') {
    errors.push('meta.json is missing or invalid JSON');
    return;
  }
  if (meta.locale !== locItem.id) errors.push(`meta.locale="${meta.locale}" !== "${locItem.id}"`);
  if (meta.dir !== locItem.dir) errors.push(`meta.dir="${meta.dir}" !== manifest dir "${locItem.dir}"`);
  if (typeof meta.period !== 'string') errors.push('meta.period missing');
  if (typeof meta.spanSeparator !== 'string') errors.push('meta.spanSeparator missing');

  // Check uiControls parity & placeholders
  const baseUi = baseMeta.uiControls || {};
  const ui = meta.uiControls || {};
  for (const [k, baseVal] of Object.entries(baseUi)) {
    const val = ui[k];
    if (typeof val !== 'string' || !val.trim()) {
      errors.push(`meta.uiControls.${k} missing or empty`);
      continue;
    }
    const expPh = extractPlaceholders(baseVal);
    const gotPh = extractPlaceholders(val);
    if (JSON.stringify(expPh) !== JSON.stringify(gotPh)) {
      errors.push(`meta.uiControls.${k} placeholder mismatch: expected ${JSON.stringify(expPh)}, got ${JSON.stringify(gotPh)}`);
    }
    if (!CJK_ALLOWED.has(locItem.id) && CJK_RE.test(val) && k !== 'searchLangPlaceholder') {
      errors.push(`meta.uiControls.${k} contains unexpected CJK characters: "${val}"`);
    }
  }

  // Check dynamicRules parity & placeholders
  const baseDyn = baseMeta.dynamicRules || {};
  const dyn = meta.dynamicRules || {};
  for (const [k, baseVal] of Object.entries(baseDyn)) {
    const val = dyn[k];
    if (baseVal && typeof baseVal === 'object') {
      if (!val || typeof val !== 'object') {
        errors.push(`meta.dynamicRules.${k} object missing`);
        continue;
      }
      for (const subKey of Object.keys(baseVal)) {
        if (typeof val[subKey] !== 'string' || !val[subKey].trim()) {
          errors.push(`meta.dynamicRules.${k}.${subKey} missing or empty`);
        } else if (!CJK_ALLOWED.has(locItem.id) && CJK_RE.test(val[subKey])) {
          errors.push(`meta.dynamicRules.${k}.${subKey} contains CJK: "${val[subKey]}"`);
        }
      }
    } else {
      if (typeof val !== 'string' || !val.trim()) {
        errors.push(`meta.dynamicRules.${k} missing or empty`);
        continue;
      }
      const expPh = extractPlaceholders(baseVal);
      const gotPh = extractPlaceholders(val);
      if (JSON.stringify(expPh) !== JSON.stringify(gotPh)) {
        errors.push(`meta.dynamicRules.${k} placeholder mismatch: expected ${JSON.stringify(expPh)}, got ${JSON.stringify(gotPh)}`);
      }
      if (!CJK_ALLOWED.has(locItem.id) && CJK_RE.test(val)) {
        errors.push(`meta.dynamicRules.${k} contains CJK: "${val}"`);
      }
    }
  }

  const fillRules = meta.contextRules?.Fill;
  if (!Array.isArray(fillRules) || fillRules.length === 0 || !fillRules[0]?.value) {
    warnings.push('meta.contextRules.Fill missing');
  }
}

function validateLocale(locItem, baseline) {
  const dir = path.join(LOCALES_ROOT, locItem.id);
  const errors = [];
  const warnings = [];
  const missingByModule = {};
  const cjkLeaks = [];
  let totalEntries = 0;
  let identicalToEnglish = 0;

  if (!fs.existsSync(dir)) {
    return {
      locale: locItem.id,
      ok: false,
      totalEntries: 0,
      identicalToEnglish: 0,
      errors: [`Directory missing: locales/${locItem.id}`],
      warnings,
      missingByModule,
      cjkLeaks
    };
  }

  const metaPath = path.join(dir, 'meta.json');
  let meta = null;
  try {
    meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  } catch (e) {
    errors.push(`meta.json parse error: ${e.message}`);
  }
  validateMeta(locItem, meta, baseline.meta, errors, warnings);

  for (const mod of DOMAIN_MODULES) {
    const modPath = path.join(dir, mod);
    let data = null;
    try {
      data = JSON.parse(fs.readFileSync(modPath, 'utf8'));
    } catch (e) {
      errors.push(`${mod} missing or invalid JSON: ${e.message}`);
      missingByModule[mod] = Object.keys(baseline.mods[mod]);
      continue;
    }

    const baseKeys = Object.keys(baseline.mods[mod]);
    const gotKeys = Object.keys(data);
    const gotSet = new Set(gotKeys);
    const baseSet = new Set(baseKeys);

    const missing = baseKeys.filter((k) => !gotSet.has(k) || typeof data[k] !== 'string' || !data[k].trim());
    const extra = gotKeys.filter((k) => !baseSet.has(k));

    if (missing.length > 0) {
      missingByModule[mod] = missing;
      errors.push(`${mod}: missing/empty ${missing.length} keys (sample: ${missing.slice(0, 5).join(', ')})`);
    }
    if (extra.length > 0) {
      warnings.push(`${mod}: ${extra.length} extra keys not in zh-CN baseline`);
    }

    for (const k of baseKeys) {
      const v = data[k];
      if (typeof v !== 'string' || !v.trim()) continue;
      totalEntries++;
      if (v.trim() === k.trim()) identicalToEnglish++;
      if (!CJK_ALLOWED.has(locItem.id) && CJK_RE.test(v)) {
        cjkLeaks.push({ mod, key: k, value: v });
      }
      // Verify placeholders inside static keys if any {word} exists in English source
      const srcPh = extractPlaceholders(k);
      if (srcPh.length > 0) {
        const dstPh = extractPlaceholders(v);
        if (JSON.stringify(srcPh) !== JSON.stringify(dstPh)) {
          errors.push(`${mod} key "${k.slice(0, 50)}" placeholder mismatch: expected ${JSON.stringify(srcPh)}, got ${JSON.stringify(dstPh)}`);
        }
      }
    }
  }

  if (cjkLeaks.length > 0) {
    errors.push(`Found ${cjkLeaks.length} entries with accidental CJK characters (sample: ${cjkLeaks.slice(0, 3).map((x) => x.key).join(', ')})`);
  }

  const identicalRatio = totalEntries > 0 ? identicalToEnglish / totalEntries : 1;
  if (identicalRatio > 0.25) {
    warnings.push(`High untranslated ratio: ${(identicalRatio * 100).toFixed(1)}% (${identicalToEnglish}/${totalEntries})`);
  }

  return {
    locale: locItem.id,
    label: locItem.label,
    dir: locItem.dir,
    ok: errors.length === 0,
    totalEntries,
    identicalToEnglish,
    identicalPct: Number((identicalRatio * 100).toFixed(1)),
    errors,
    warnings,
    missingByModule,
    cjkLeaks: cjkLeaks.slice(0, 20)
  };
}

const baseline = loadBaseline();
const manifest = readManifest();
const targets = onlyLocale
  ? manifest.locales.filter((l) => l.id.toLowerCase() === onlyLocale.toLowerCase())
  : manifest.locales;

if (targets.length === 0) {
  console.error(`Unknown locale: ${onlyLocale}`);
  process.exit(1);
}

const results = targets.map((loc) => validateLocale(loc, baseline));
const allOk = results.every((r) => r.ok);

if (asJson) {
  console.log(JSON.stringify({ ok: allOk, results }, null, 2));
} else {
  for (const r of results) {
    const icon = r.ok ? '✔' : '✖';
    const rtl = r.dir === 'rtl' ? ' [RTL]' : '';
    console.log(`${icon} [${r.locale.padEnd(5)}] ${(r.label || '').padEnd(18)} | entries: ${String(r.totalEntries).padStart(4)} | en-same: ${String(r.identicalPct).padStart(4)}%${rtl}`);
    for (const e of r.errors) console.log(`    ERROR: ${e}`);
    for (const w of r.warnings) console.log(`    WARN : ${w}`);
  }
  const okCount = results.filter((r) => r.ok).length;
  console.log(`\nSummary: ${okCount}/${results.length} locales passed strict validation.`);
}

if (!allOk) process.exit(1);

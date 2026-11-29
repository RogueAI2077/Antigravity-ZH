/**
 * src/core/bundle.mjs
 * Packs both Simplified (zh-CN) and Traditional (zh-TW) modular dictionaries + developer glossary
 * into a single self-contained browser runtime so UI switching happens in <2ms purely in memory.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const PROJECT_DIR = path.resolve(__dirname, '..', '..');
export const LOCALES_ROOT = path.join(PROJECT_DIR, 'locales');
export const CONFIG_ROOT = path.join(PROJECT_DIR, 'config');
export const PREFS_PATH = path.join(CONFIG_ROOT, 'preferences.json');
export const CLIENT_ENGINE_PATH = path.join(PROJECT_DIR, 'src', 'runtime', 'dom-engine.js');

export const DOMAIN_MODULES = Object.freeze([
  'navigation.json',
  'settings.json',
  'chat.json',
  'ecosystems.json'
]);

export const DEFAULT_PREFS = Object.freeze({
  locale: 'zh-CN',
  preserveDevTerms: false,
  showCapsule: true,
  hotkeys: true,
  autoPortBoot: true
});

export function readJson(filePath, fallback = {}) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const text = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '').trim();
    return text ? JSON.parse(text) : fallback;
  } catch {
    return fallback;
  }
}

export function resolveLocaleTag(rawInput) {
  const v = String(rawInput || '').trim().toLowerCase();
  if (!v || v === 'zh' || v === 'zh-cn' || v === 'zh_cn' || v === 'cn' || v === 'hans') return 'zh-CN';
  if (v === 'zh-tw' || v === 'zh_tw' || v === 'zh-hk' || v === 'tw' || v === 'hk' || v === 'hant') return 'zh-TW';
  if (v === 'en' || v === 'en-us' || v === 'english' || v === 'off') return 'en';
  const manifest = readManifest();
  const hit = manifest.locales.find((item) => item.id.toLowerCase() === v);
  return hit ? hit.id : 'zh-CN';
}

export function readManifest() {
  const fallback = {
    defaultLocale: 'zh-CN',
    locales: [
      { id: 'zh-CN', label: '简体中文', shortLabel: '简' },
      { id: 'zh-TW', label: '繁體中文', shortLabel: '繁' }
    ]
  };
  const data = readJson(path.join(LOCALES_ROOT, 'manifest.json'), fallback);
  return Array.isArray(data.locales) && data.locales.length > 0 ? data : fallback;
}

export function readPreferences() {
  const saved = readJson(PREFS_PATH, {});
  return {
    locale: resolveLocaleTag(saved.locale ?? DEFAULT_PREFS.locale),
    preserveDevTerms: saved.preserveDevTerms === true,
    showCapsule: saved.showCapsule !== false,
    hotkeys: saved.hotkeys !== false,
    autoPortBoot: saved.autoPortBoot !== false
  };
}

export function writePreferences(patch = {}) {
  fs.mkdirSync(CONFIG_ROOT, { recursive: true });
  const merged = { ...readPreferences(), ...patch };
  merged.locale = resolveLocaleTag(merged.locale);
  fs.writeFileSync(PREFS_PATH, `${JSON.stringify(merged, null, 2)}\n`, 'utf8');
  return merged;
}

export function transformWithGlossary(baseEntries, glossary, localeId) {
  const result = Object.assign(Object.create(null), baseEntries);
  const keepSet = Array.isArray(glossary?.keepExact) ? glossary.keepExact : [];
  for (const exactWord of keepSet) {
    delete result[exactWord];
  }

  const rules = Array.isArray(glossary?.replacements?.[localeId]) ? glossary.replacements[localeId] : [];
  if (rules.length === 0) return result;

  for (const [srcKey, targetText] of Object.entries(result)) {
    let text = targetText;
    for (const r of rules) {
      if (r?.from && r?.to && text.includes(r.from)) {
        text = text.split(r.from).join(r.to);
      }
    }
    result[srcKey] = text
      .replace(/([\u4e00-\u9fff])([A-Za-z])/g, '$1 $2')
      .replace(/([A-Za-z])([\u4e00-\u9fff])/g, '$1 $2');
  }
  return result;
}

export function loadSingleLocalePack(localeId, { preserveDevTerms = false } = {}) {
  const tag = resolveLocaleTag(localeId);
  if (tag === 'en') {
    return { locale: 'en', meta: {}, entries: Object.create(null), count: 0 };
  }

  const dir = path.join(LOCALES_ROOT, tag);
  const meta = readJson(path.join(dir, 'meta.json'), {});
  const glossary = readJson(path.join(LOCALES_ROOT, 'glossary.json'), {});
  const customAll = readJson(path.join(LOCALES_ROOT, 'custom.user.json'), {});

  let table = Object.create(null);
  for (const modFile of DOMAIN_MODULES) {
    const chunk = readJson(path.join(dir, modFile), {});
    for (const [k, v] of Object.entries(chunk)) {
      if (k && !k.startsWith('_') && typeof v === 'string' && v.trim()) {
        table[k] = v;
      }
    }
  }

  if (preserveDevTerms) {
    table = transformWithGlossary(table, glossary, tag);
  }

  const userTable = customAll[tag] && typeof customAll[tag] === 'object' ? customAll[tag] : {};
  for (const [k, v] of Object.entries(userTable)) {
    if (k && !k.startsWith('_') && typeof v === 'string' && v.trim()) {
      table[k] = v;
    }
  }

  return {
    locale: tag,
    meta,
    entries: table,
    count: Object.keys(table).length
  };
}

export function compileSelfContainedPayload() {
  const manifest = readManifest();
  const glossary = readJson(path.join(LOCALES_ROOT, 'glossary.json'), {});
  const customAll = readJson(path.join(LOCALES_ROOT, 'custom.user.json'), {});
  const prefs = readPreferences();
  const engineJs = fs.readFileSync(CLIENT_ENGINE_PATH, 'utf8');

  const packs = {};
  for (const item of manifest.locales) {
    const rawPack = loadSingleLocalePack(item.id, { preserveDevTerms: false });
    packs[item.id] = {
      meta: rawPack.meta,
      entries: rawPack.entries,
      userOverrides: customAll[item.id] || {}
    };
  }

  const versionDigest = crypto
    .createHash('sha1')
    .update(engineJs)
    .update(JSON.stringify(packs))
    .update(JSON.stringify(glossary))
    .update(JSON.stringify(prefs))
    .digest('hex')
    .slice(0, 10);

  const bootData = {
    stamp: `agzh-${versionDigest}`,
    initialPrefs: prefs,
    locales: [
      ...manifest.locales,
      { id: 'en', label: 'English', shortLabel: 'EN' }
    ],
    glossary: {
      keepExact: glossary.keepExact || [],
      replacements: glossary.replacements || {}
    },
    packs
  };

  return {
    stamp: bootData.stamp,
    prefs,
    script: `${engineJs}\nwindow.__AGZH_BOOT__ && window.__AGZH_BOOT__(${JSON.stringify(bootData)});`
  };
}

/**
 * src/core/bundle.mjs
 * Modular multi-language dictionary compiler & preference store for Antigravity-ZH (v2.0 Global Suite).
 * Supports 21 major world locales + lossless English restoration, developer terminology preservation,
 * OS locale auto-detection, and lightweight on-demand pack streaming over CDP.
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

const LOCALE_ALIASES = Object.freeze({
  zh: 'zh-CN',
  'zh-cn': 'zh-CN',
  zh_cn: 'zh-CN',
  'zh-hans': 'zh-CN',
  'zh-sg': 'zh-CN',
  cn: 'zh-CN',
  hans: 'zh-CN',
  chinese: 'zh-CN',

  'zh-tw': 'zh-TW',
  zh_tw: 'zh-TW',
  'zh-hk': 'zh-TW',
  zh_hk: 'zh-TW',
  'zh-mo': 'zh-TW',
  'zh-hant': 'zh-TW',
  tw: 'zh-TW',
  hk: 'zh-TW',
  hant: 'zh-TW',

  ja: 'ja',
  'ja-jp': 'ja',
  ja_jp: 'ja',
  jp: 'ja',
  japanese: 'ja',

  ko: 'ko',
  'ko-kr': 'ko',
  ko_kr: 'ko',
  kr: 'ko',
  korean: 'ko',

  es: 'es',
  'es-es': 'es',
  'es-mx': 'es',
  'es-419': 'es',
  'es-ar': 'es',
  'es-co': 'es',
  'es-cl': 'es',
  spanish: 'es',

  pt: 'pt-BR',
  'pt-br': 'pt-BR',
  pt_br: 'pt-BR',
  'pt-pt': 'pt-BR',
  pt_pt: 'pt-BR',
  br: 'pt-BR',
  portuguese: 'pt-BR',

  fr: 'fr',
  'fr-fr': 'fr',
  'fr-ca': 'fr',
  'fr-be': 'fr',
  'fr-ch': 'fr',
  french: 'fr',

  de: 'de',
  'de-de': 'de',
  'de-at': 'de',
  'de-ch': 'de',
  german: 'de',

  ru: 'ru',
  'ru-ru': 'ru',
  russian: 'ru',

  it: 'it',
  'it-it': 'it',
  'it-ch': 'it',
  italian: 'it',

  pl: 'pl',
  'pl-pl': 'pl',
  polish: 'pl',

  nl: 'nl',
  'nl-nl': 'nl',
  'nl-be': 'nl',
  dutch: 'nl',

  uk: 'uk',
  'uk-ua': 'uk',
  ua: 'uk',
  ukrainian: 'uk',

  tr: 'tr',
  'tr-tr': 'tr',
  turkish: 'tr',

  ar: 'ar',
  'ar-sa': 'ar',
  'ar-ae': 'ar',
  'ar-eg': 'ar',
  'ar-ma': 'ar',
  arabic: 'ar',

  fa: 'fa',
  'fa-ir': 'fa',
  persian: 'fa',
  farsi: 'fa',

  hi: 'hi',
  'hi-in': 'hi',
  hindi: 'hi',

  id: 'id',
  'id-id': 'id',
  in: 'id',
  indonesian: 'id',

  vi: 'vi',
  'vi-vn': 'vi',
  vietnamese: 'vi',

  th: 'th',
  'th-th': 'th',
  thai: 'th',

  ms: 'ms',
  'ms-my': 'ms',
  'ms-sg': 'ms',
  malay: 'ms',

  en: 'en',
  'en-us': 'en',
  'en-gb': 'en',
  english: 'en',
  off: 'en'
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

export function readManifest() {
  const fallback = {
    schemaVersion: 2,
    defaultLocale: 'zh-CN',
    locales: [
      { id: 'zh-CN', label: '简体中文', englishName: 'Simplified Chinese', shortLabel: '简', dir: 'ltr', region: 'East Asia' },
      { id: 'zh-TW', label: '繁體中文', englishName: 'Traditional Chinese', shortLabel: '繁', dir: 'ltr', region: 'East Asia' }
    ]
  };
  const data = readJson(path.join(LOCALES_ROOT, 'manifest.json'), fallback);
  return Array.isArray(data.locales) && data.locales.length > 0 ? data : fallback;
}

export function detectSystemLocale(fallback = 'zh-CN') {
  const candidates = [
    process.env.LC_ALL,
    process.env.LC_MESSAGES,
    process.env.LANG,
    (() => {
      try {
        return Intl.DateTimeFormat().resolvedOptions().locale;
      } catch {
        return '';
      }
    })()
  ].filter(Boolean);

  const manifestIds = new Set(readManifest().locales.map((l) => l.id));
  for (const raw of candidates) {
    const clean = String(raw).split('.')[0].split('@')[0].replace(/_/g, '-').trim().toLowerCase();
    if (!clean || clean === 'c' || clean === 'posix') continue;
    const direct = LOCALE_ALIASES[clean];
    if (direct && direct !== 'en' && manifestIds.has(direct)) return direct;
    const prefix = clean.split('-')[0];
    const mapped = LOCALE_ALIASES[prefix];
    if (mapped && mapped !== 'en' && manifestIds.has(mapped)) return mapped;
  }
  return fallback;
}

export function resolveLocaleTag(rawInput) {
  const raw = String(rawInput || '').trim();
  if (!raw) return 'zh-CN';
  const v = raw.split('.')[0].split('@')[0].replace(/_/g, '-').toLowerCase();
  if (v === 'auto') return detectSystemLocale('zh-CN');
  if (LOCALE_ALIASES[v]) return LOCALE_ALIASES[v];

  const manifest = readManifest();
  const exact = manifest.locales.find(
    (item) =>
      item.id.toLowerCase() === v ||
      String(item.englishName || '').toLowerCase() === v ||
      String(item.label || '').toLowerCase() === v
  );
  if (exact) return exact.id;

  const prefix = v.split('-')[0];
  if (LOCALE_ALIASES[prefix]) return LOCALE_ALIASES[prefix];
  const byPrefix = manifest.locales.find((item) => item.id.toLowerCase().split('-')[0] === prefix);
  return byPrefix ? byPrefix.id : 'zh-CN';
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

  const isCjk = localeId === 'zh-CN' || localeId === 'zh-TW';
  for (const [srcKey, targetText] of Object.entries(result)) {
    let text = targetText;
    for (const r of rules) {
      if (r?.from && r?.to && text.includes(r.from)) {
        text = text.split(r.from).join(r.to);
      }
    }
    if (isCjk) {
      text = text
        .replace(/([\u4e00-\u9fff])([A-Za-z])/g, '$1 $2')
        .replace(/([A-Za-z])([\u4e00-\u9fff])/g, '$1 $2');
    }
    result[srcKey] = text;
  }
  return result;
}

export function loadSingleLocalePack(localeId, { preserveDevTerms = false } = {}) {
  const tag = resolveLocaleTag(localeId);
  if (tag === 'en') {
    return { locale: 'en', meta: { locale: 'en', name: 'English', dir: 'ltr', period: '.', spanSeparator: ' ' }, entries: Object.create(null), count: 0 };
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

export function buildClientPack(localeId) {
  const tag = resolveLocaleTag(localeId);
  if (tag === 'en') return null;
  const customAll = readJson(path.join(LOCALES_ROOT, 'custom.user.json'), {});
  const rawPack = loadSingleLocalePack(tag, { preserveDevTerms: false });
  return {
    meta: rawPack.meta,
    entries: rawPack.entries,
    userOverrides: customAll[tag] || {}
  };
}

export function compileSelfContainedPayload({ includeLocales = null, includeAll = false, prefsOverride = null } = {}) {
  const manifest = readManifest();
  const glossary = readJson(path.join(LOCALES_ROOT, 'glossary.json'), {});
  const prefs = prefsOverride ? { ...readPreferences(), ...prefsOverride, locale: resolveLocaleTag(prefsOverride.locale ?? readPreferences().locale) } : readPreferences();
  const engineJs = fs.readFileSync(CLIENT_ENGINE_PATH, 'utf8');

  let targetIds;
  if (Array.isArray(includeLocales) && includeLocales.length > 0) {
    targetIds = Array.from(new Set(includeLocales.map((x) => resolveLocaleTag(x)).filter((x) => x !== 'en')));
  } else if (includeAll) {
    targetIds = manifest.locales.map((item) => item.id);
  } else {
    // Lean startup bundle: embed only the active locale (~200 KB); other 20 locales stream on-demand via CDP in ~5ms.
    const active = prefs.locale === 'en' ? manifest.defaultLocale || 'zh-CN' : prefs.locale;
    targetIds = [active];
  }

  const packs = {};
  for (const id of targetIds) {
    const clientPack = buildClientPack(id);
    if (clientPack && Object.keys(clientPack.entries).length > 0) {
      packs[id] = clientPack;
    }
  }

  const versionDigest = crypto
    .createHash('sha1')
    .update(engineJs)
    .update(JSON.stringify(manifest.locales))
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
      { id: 'en', label: 'English', englishName: 'English', shortLabel: 'EN', dir: 'ltr', region: 'Original' }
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
    embeddedLocales: Object.keys(packs),
    script: `${engineJs}\nwindow.__AGZH_BOOT__ && window.__AGZH_BOOT__(${JSON.stringify(bootData)});`
  };
}

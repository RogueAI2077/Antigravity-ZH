# Changelog

All notable changes to **Antigravity-i18n** (formerly `Antigravity-ZH`) are documented here.

## [2.0.1] — 2026-12-01

### Discoverability, Documentation & Community Health
- Renamed repository in-place from `Antigravity-ZH` to **`Antigravity-i18n`** (GitHub automatically redirects legacy URLs; CLI retains both `aglang` and `agzh` commands).
- Promoted English `README.md` as the global entry point with dedicated localized README guides for all **21 supported languages** (`docs/README.<locale>.md`).
- Added real Chrome showcase previews for Japanese + Searchable 22-Language Capsule (`preview-ja-capsule.png`) and Arabic RTL + LTR Code Isolation (`preview-ar-rtl.png`).
- Added cross-platform GitHub Actions CI (`.github/workflows/ci.yml` on macOS, Windows, and Ubuntu), `CONTRIBUTING.md`, structured GitHub Issue Templates, and `llms.txt` for AI search indexing.

## [2.0.0] — 2026-12-01

### Global 21-Language Expansion & RTL Engine
- Expanded from 2 Chinese locales to **21 global languages** (+ instant lossless English restore = 22 display modes), totaling **55,713 validated UI entries** (`2,653` entries + 80+ dynamic templates per language):
  - `zh-CN`, `zh-TW`, `ja`, `ko`, `es`, `pt-BR`, `fr`, `de`, `ru`, `it`, `pl`, `nl`, `uk`, `tr`, `ar` (RTL), `fa` (RTL), `hi`, `id`, `vi`, `th`, `ms`.
- Replaced monolithic full-pack injection with **lean single-locale startup (~268 KB)** + **on-demand CDP pack streaming (`Runtime.addBinding`)** (~5ms live switch + automatic disk preference sync).
- Added native **RTL layout support** for Arabic (`ar`) and Persian (`fa`) with strict `ltr` isolation for `.monaco-editor`, `.xterm`, code blocks, file trees, breadcrumbs, and Git branch pills.
- Upgraded Appearance Settings control to a clean **22-language native `<select>` dropdown + one-click `EN` restore button**.
- Upgraded bottom-right Shadow DOM Floating Capsule with a **real-time searchable 22-language popover**.
- Added OS system locale auto-detection (`--lang auto` default in `install.sh` / `install.ps1`), global 21-locale `glossary.json`, and `scripts/validate-locales.mjs`.

## [1.0.0] — 2026-11-28

### Initial Release (`Antigravity-ZH`)
- Non-invasive runtime DOM localization suite for Google Antigravity `v2.36.0` / `v2.x` on macOS & Windows.
- Simplified Chinese (`zh-CN`) and Traditional Chinese (`zh-TW`) modular dictionaries (2,653 entries each), dual-WeakMap lossless restoration, developer terminology toggle, and single-connection Browser-level CDP multiplexer.

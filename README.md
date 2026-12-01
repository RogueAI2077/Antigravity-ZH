<div align="center">

<img src="./docs/assets/banner.svg" width="100%" alt="Antigravity-i18n Global Localization Pack Banner" />

# Antigravity-i18n

**Non-invasive 21-Language Global UI Localization Pack for Google Antigravity 2.x (macOS & Windows · Arabic & Persian RTL)**

*(Formerly `Antigravity-ZH` — legacy URLs redirect automatically; CLI retains both `aglang` and `agzh` commands)*

<p>
  <img src="https://img.shields.io/badge/Validated-21%2F21%20Locales%20(55%2C713%20Entries)-10b981?style=flat-square" alt="21/21 Locales Validated" />
  <a href="https://github.com/RogueAI2077/Antigravity-i18n/releases/latest"><img src="https://img.shields.io/badge/Version-v2.0.1-2563eb?style=flat-square" alt="Version" /></a>
  <img src="https://img.shields.io/badge/Antigravity-v2.36.0%20%26%20v2.x-0ea5e9?style=flat-square" alt="Supported Antigravity Versions" />
  <img src="https://img.shields.io/badge/Platform-macOS%20%7C%20Windows-0284c7?style=flat-square" alt="Platform" />
  <img src="https://img.shields.io/badge/Locales-21%20Languages%20%2B%20RTL-10b981?style=flat-square" alt="Languages" />
  <img src="https://img.shields.io/badge/Dependencies-Zero%20(Node%2022%2B)-6366f1?style=flat-square" alt="Zero Dependencies" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-Non--Commercial-f59e0b?style=flat-square" alt="License" /></a>
</p>

<p>
  <b>English</b> ·
  <a href="./docs/README.zh-CN.md">简体中文</a> ·
  <a href="./docs/README.zh-TW.md">繁體中文</a> ·
  <a href="./docs/README.ja.md">日本語</a> ·
  <a href="./docs/README.ko.md">한국어</a> ·
  <a href="./docs/README.es.md">Español</a> ·
  <a href="./docs/README.pt-BR.md">Português (BR)</a> ·
  <a href="./docs/README.fr.md">Français</a> ·
  <a href="./docs/README.de.md">Deutsch</a> ·
  <a href="./docs/README.ru.md">Русский</a> ·
  <a href="./docs/README.it.md">Italiano</a> ·
  <a href="./docs/README.pl.md">Polski</a> ·
  <a href="./docs/README.nl.md">Nederlands</a> ·
  <a href="./docs/README.uk.md">Українська</a> ·
  <a href="./docs/README.tr.md">Türkçe</a> ·
  <a href="./docs/README.ar.md">العربية</a> ·
  <a href="./docs/README.fa.md">فارسی</a> ·
  <a href="./docs/README.hi.md">हिन्दी</a> ·
  <a href="./docs/README.id.md">Bahasa Indonesia</a> ·
  <a href="./docs/README.vi.md">Tiếng Việt</a> ·
  <a href="./docs/README.th.md">ไทย</a> ·
  <a href="./docs/README.ms.md">Bahasa Melayu</a>
</p>

</div>

---

> [!NOTE]
> **Unofficial Community Project**: `Antigravity-i18n` is an independent, open-source UI localization utility for Google Antigravity and is not affiliated with, endorsed, or sponsored by Google LLC.  
> **Free for Personal Use**: Free for individual, educational, and non-commercial use. Commercial resale or paid bundling is prohibited (see [LICENSE](./LICENSE)).

## Why Antigravity-i18n?

Google Antigravity 2.0 Desktop ships natively in **English only** with no built-in Display Language setting. Traditional `app.asar` patchers unpack and overwrite signed binaries — breaking **macOS notarization, microphone/screen permissions, and client auto-updates** after every minor release.

**Antigravity-i18n** takes a completely **non-invasive runtime localization** approach over local Chrome DevTools Protocol (`127.0.0.1`): zero files inside `Antigravity.app` or `Antigravity.exe` are ever modified, startup overhead stays lean (~268 KB), and any of **21 global languages (including Arabic & Persian RTL)** streams on demand in `~5ms`.

| Feature | Traditional `app.asar` Patching | **Antigravity-i18n (v2.0)** |
| :--- | :--- | :--- |
| **App Integrity & Signing** | Unpacks & mutates binaries; breaks macOS signature | **100% Zero Binary Changes** — official signature & permissions stay intact |
| **Client Auto-Updates** | Breaks on every official update | **Update-Proof** — seamlessly reattaches across `v2.x` updates |
| **Language Coverage** | Typically 1 language | **21 Global Languages + Lossless English Restore** (55,713 validated entries) |
| **RTL Layout Support** | Rarely supported or breaks code layout | **Native Arabic (`ar`) & Persian (`fa`) RTL** with strict `LTR` code/terminal isolation |
| **Memory & Load Footprint** | Bundles giant monolithic patch | **Lean ~268 KB startup**; other 20 locales stream on-demand via CDP in `~5ms` |
| **Developer Terminology Mode** | Rigidly translates technical terms | **One-click Dev Terms toggle** keeping `Agent` / `MCP` / `Worktree` / `Hook` in English |
| **Supply-Chain Security** | Opaque builds or heavy npm trees | **Zero external npm dependencies** — pure Node.js 22+ standard library, 100% offline |

---

## Live Previews (Real Chromium Captures)

| Japanese (`ja`) · Searchable 22-Language Capsule | Arabic (`ar`) · Native RTL + Strict LTR Code Isolation |
| :---: | :---: |
| <img src="./docs/assets/preview-ja-capsule.png" width="480" alt="Japanese UI with Searchable 22-Language Capsule" /> | <img src="./docs/assets/preview-ar-rtl.png" width="480" alt="Arabic RTL UI with LTR Code Isolation" /> |

| Simplified Chinese (`zh-CN`) · Native Settings Dropdown | Traditional Chinese (`zh-TW`) · Developer Terminology Mode |
| :---: | :---: |
| <img src="./docs/assets/preview-zh-cn.png" width="480" alt="Simplified Chinese UI Preview" /> | <img src="./docs/assets/preview-zh-tw.png" width="480" alt="Traditional Chinese with Developer Terms Preview" /> |

---

## Supported Languages (21 Locales + Original English)

Every single locale passes automated CI checks (`npm run validate`) enforcing **100% key parity (2,653 static UI entries + 80+ dynamic regex templates + 16 built-in skills + 109 Marketplace plugin descriptions)** and **100% placeholder safety**:

| Region | Native Name | Locale Code | Entries | Direction | Native Guide |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **East Asia** | 简体中文 (`Simplified Chinese`) | `zh-CN` | 2,653 | LTR | [简体中文](./docs/README.zh-CN.md) |
| **East Asia** | 繁體中文 (`Traditional Chinese`) | `zh-TW` | 2,653 | LTR | [繁體中文](./docs/README.zh-TW.md) |
| **East Asia** | 日本語 (`Japanese`) | `ja` | 2,653 | LTR | [日本語](./docs/README.ja.md) |
| **East Asia** | 한국어 (`Korean`) | `ko` | 2,653 | LTR | [한국어](./docs/README.ko.md) |
| **Europe & Americas** | Español (`Spanish`) | `es` | 2,653 | LTR | [Español](./docs/README.es.md) |
| **Europe & Americas** | Português (Brasil) (`Portuguese`) | `pt-BR` | 2,653 | LTR | [Português](./docs/README.pt-BR.md) |
| **Europe & Americas** | Français (`French`) | `fr` | 2,653 | LTR | [Français](./docs/README.fr.md) |
| **Europe & Americas** | Deutsch (`German`) | `de` | 2,653 | LTR | [Deutsch](./docs/README.de.md) |
| **Europe & Americas** | Русский (`Russian`) | `ru` | 2,653 | LTR | [Русский](./docs/README.ru.md) |
| **Europe & Americas** | Italiano (`Italian`) | `it` | 2,653 | LTR | [Italiano](./docs/README.it.md) |
| **Europe & Americas** | Polski (`Polish`) | `pl` | 2,653 | LTR | [Polski](./docs/README.pl.md) |
| **Europe & Americas** | Nederlands (`Dutch`) | `nl` | 2,653 | LTR | [Nederlands](./docs/README.nl.md) |
| **Europe & Americas** | Українська (`Ukrainian`) | `uk` | 2,653 | LTR | [Українська](./docs/README.uk.md) |
| **Middle East & Eurasia** | Türkçe (`Turkish`) | `tr` | 2,653 | LTR | [Türkçe](./docs/README.tr.md) |
| **Middle East & Eurasia** | العربية (`Arabic`) | `ar` | 2,653 | **RTL** | [العربية](./docs/README.ar.md) |
| **Middle East & Eurasia** | فارسی (`Persian`) | `fa` | 2,653 | **RTL** | [فارسی](./docs/README.fa.md) |
| **South & Southeast Asia** | हिन्दी (`Hindi`) | `hi` | 2,653 | LTR | [हिन्दी](./docs/README.hi.md) |
| **South & Southeast Asia** | Bahasa Indonesia (`Indonesian`) | `id` | 2,653 | LTR | [Indonesia](./docs/README.id.md) |
| **South & Southeast Asia** | Tiếng Việt (`Vietnamese`) | `vi` | 2,653 | LTR | [Tiếng Việt](./docs/README.vi.md) |
| **South & Southeast Asia** | ไทย (`Thai`) | `th` | 2,653 | LTR | [ไทย](./docs/README.th.md) |
| **South & Southeast Asia** | Bahasa Melayu (`Malay`) | `ms` | 2,653 | LTR | [Melayu](./docs/README.ms.md) |
| **Original** | English (`Lossless Restore`) | `en` | — | LTR | This Page |

---

## 30-Second Quick Start

### Requirements
- **Google Antigravity**: Verified on **`v2.36.0`** and **`v2.x`** (`Antigravity`, `Antigravity - Insiders`, and `Antigravity IDE`)
- **OS**: **macOS 13.0+** (Apple Silicon & Intel) or **Windows 10 & 11** (x64 & ARM64)
- **Node.js**: **`>= 22.0.0`** (automatically downloads an official portable Node 22 binary if missing — zero `npm install` needed!)

### 1. Clone the Repository

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n
```

### 2. Install & Enable

#### macOS

```bash
# Auto-detect your OS language automatically
./install.sh

# Or pick any of the 21 languages explicitly
./install.sh ja         # Japanese
./install.sh ko         # Korean
./install.sh zh-CN      # Simplified Chinese
./install.sh zh-TW      # Traditional Chinese
./install.sh es         # Spanish
./install.sh de         # German
./install.sh ar         # Arabic (RTL)
./install.sh tr         # Turkish

# Optional: keep developer terms (Agent / MCP / Worktree / Hook) in English
./install.sh ja --dev-terms
```

> Registers a lightweight user `LaunchAgent` and creates **`~/Applications/Antigravity (Localized).app`**. If Antigravity was already open without a local debug port, restart Antigravity once and localization attaches automatically.

#### Windows (Double-Click or Terminal)

Double-click **`install.cmd`** in the repository root (auto-detects your Windows language, requires **no Admin/UAC privileges**, creates desktop shortcut + silent background startup), or pass a locale explicitly:

```bat
.\install.cmd
.\install.cmd -Lang ja
.\install.cmd -Lang de -DevTerms
.\install.cmd -Lang ar
```

---

## Shortcuts & CLI Reference

### Global In-App Shortcuts

| Action | macOS | Windows |
| :--- | :---: | :---: |
| Toggle `Active Localized Language ⇄ Original English` | `⌥ Option + ⇧ Shift + L` | `Alt + Shift + L` |
| Show / Hide the Searchable Bottom-Right Capsule | `⌥ Option + ⇧ Shift + B` | `Alt + Shift + B` |

### CLI Commands (`aglang` / `agzh`)

```bash
node ./bin/agzh.mjs status        # Check active language, daemon status, and CDP ports
node ./bin/agzh.mjs list          # List all 21 global locales with entry counts & RTL tags
node ./bin/agzh.mjs use ja        # Live-switch display language (ja / ko / de / ar / zh-CN / en ...)
node ./bin/agzh.mjs terms on      # Preserve English developer terms (off to disable)
node ./bin/agzh.mjs pill off      # Hide bottom-right floating capsule (on to show)
node ./bin/agzh.mjs scan          # Export uncovered English strings from current view to JSON
node ./bin/agzh.mjs doctor        # Verify all 21 packs & runtime integrity
npm run validate                  # Run strict key-parity & placeholder validation
```

### Clean Uninstall

Stops the background watcher, removes startup entries and RTL styles, and restores the live Antigravity window to original English:

```bash
# macOS
./uninstall.sh
```

```bat
:: Windows (or double-click uninstall.cmd)
.\uninstall.cmd
```

---

## Custom Personal Overrides (Hot-Reload)

Edit [locales/custom.user.json](./locales/custom.user.json) under any of the 21 locale codes to override specific translations — changes hot-reload into open windows automatically and survive `git pull`:

```json
{
  "ja": {
    "Artifacts": "成果物"
  },
  "zh-CN": {
    "Artifacts": "交付物"
  }
}
```

---

## Repository Structure

```text
Antigravity-i18n/
├── bin/agzh.mjs                 # CLI controller (`aglang` & `agzh`)
├── locales/
│   ├── manifest.json            # 21-locale metadata registry + RTL flags
│   ├── glossary.json            # Developer terminology preservation rules (all 21 locales)
│   ├── custom.user.json         # User custom overrides (hot-reloaded)
│   └── <locale>/                # 21 modular locale folders (meta, navigation, settings, chat, ecosystems)
├── scripts/validate-locales.mjs # Strict key-parity, placeholder, & leakage validator
├── src/
│   ├── core/bundle.mjs          # Locale resolver, OS auto-detection, & lean pack compiler
│   ├── host/platform.mjs        # macOS & Windows path discovery, launchers, & non-admin autostart
│   ├── host/browser-cdp.mjs     # Single-connection CDP multiplexer + Runtime.addBinding streaming
│   └── runtime/dom-engine.js    # Dual-WeakMap DOM engine, RTL isolation, & searchable 22-language capsule
├── test/engine.test.mjs         # Automated test suite (`node --test`)
├── docs/                        # Native README guides for all 21 languages + preview assets
├── llms.txt                     # Machine-readable project summary for AI search engines
└── install.{sh,ps1,cmd} / uninstall.{sh,ps1,cmd}
```

---

## FAQ

<details>
<summary><b>Q1: Does bundling 21 languages slow down Antigravity or waste RAM?</b></summary>
<p>No. On startup only your active single language (~268 KB) is injected. The other 20 languages stay on disk and stream on demand over local CDP in ~5ms only when you click them.</p>
</details>

<details>
<summary><b>Q2: Will official Antigravity updates break my localization?</b></summary>
<p>No. Because zero files inside the app bundle are touched, official auto-updates install normally and the watcher automatically reattaches.</p>
</details>

<details>
<summary><b>Q3: Does Arabic / Persian RTL break code editors, terminals, or file paths?</b></summary>
<p>No. RTL mode automatically injects strict <code>direction: ltr; unicode-bidi: isolate</code> isolation on <code>.monaco-editor</code>, <code>.xterm</code>, code blocks, file trees, breadcrumbs, Git branch pills, and URL inputs.</p>
</details>

<details>
<summary><b>Q4: Does this tool send any data over the internet?</b></summary>
<p>Never. It runs 100% locally over loopback (<code>127.0.0.1</code>) with zero third-party packages and zero outbound telemetry. See <a href="./SECURITY.md">SECURITY.md</a>.</p>
</details>

---

## Contributing & Community

Found a missing string after an Antigravity update, or want to polish phrasing in your native language? See [CONTRIBUTING.md](./CONTRIBUTING.md) or join [GitHub Discussions](https://github.com/RogueAI2077/Antigravity-i18n/discussions).

If **Antigravity-i18n** made your daily workflow more comfortable, consider giving the repo a **Star** so other developers around the world can find it!

## License

Copyright © 2026 [RogueAI2077](https://github.com/RogueAI2077). Released under the [Personal Non-Commercial Use License](./LICENSE).

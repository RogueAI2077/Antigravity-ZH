<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-ZH v2.0 Global Localization Banner" />

# Antigravity-ZH (v2.0 Global Edition)

**Non-invasive 21-Language Global UI Localization Suite (with Arabic & Persian RTL) for Google Antigravity 2.x on macOS & Windows**

<p>
  <a href="../README.md">简体中文</a> · <a href="./README.zh-TW.md">繁體中文</a> · <b>English</b>
</p>

</div>

---

> [!NOTE]
> **Unofficial Community Project**: Independent community localization suite for Google Antigravity; not affiliated with, endorsed, or sponsored by Google LLC.  
> **Personal Non-Commercial License**: Free for personal, educational, and non-commercial use. Commercial resale or paid bundling is strictly prohibited (see [LICENSE](../LICENSE)).

## Key Highlights (v2.0)

- **21 Global Languages + Lossless English Restore**: Complete, validated UI packs (**2,653 entries + 80+ dynamic templates per language = 55,713 entries total**) covering:
  - **East Asia**: Simplified Chinese (`zh-CN`), Traditional Chinese (`zh-TW`), Japanese (`ja`), Korean (`ko`)
  - **Europe & Americas**: Spanish (`es`), Portuguese - Brazil (`pt-BR`), French (`fr`), German (`de`), Russian (`ru`), Italian (`it`), Polish (`pl`), Dutch (`nl`), Ukrainian (`uk`)
  - **Middle East & Eurasia**: Turkish (`tr`), Arabic (`ar` · **RTL**), Persian (`fa` · **RTL**)
  - **South & Southeast Asia**: Hindi (`hi`), Indonesian (`id`), Vietnamese (`vi`), Thai (`th`), Malay (`ms`)
- **100% Non-Invasive (Zero `app.asar` Patching)**: Never touches official binaries or app bundles. Preserves macOS notarization/code-signing, OS permissions, and seamless auto-updates across `v2.x` releases (verified on **`v2.36.0`**).
- **Lean Startup + On-Demand CDP Streaming**: Injects only the active language (~200 KB) on startup and streams any of the other 20 languages on-demand via Chrome DevTools Protocol (`Runtime.addBinding`) in ~5ms, then caches in memory for `<2ms` switches.
- **Native RTL Layout with Strict Code Isolation**: Automatically switches document direction to `rtl` for Arabic (`ar`) and Persian (`fa`) while strictly isolating `.monaco-editor`, `.xterm`, code blocks, file trees, breadcrumbs, and Git branch names as `ltr`.
- **Developer Terminology Mode (All 21 Locales)**: One-click switch to preserve core technical terms (`Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact`, `Hook`) in English across every language.
- **Searchable 22-Language Floating Capsule + Native Settings Dropdown**: Quickly filter languages by native name, English name, or locale code (`ja`, `ar`, `de`, `zh-TW`), or press `⌥⇧L` / `Alt+Shift+L` to toggle instantaneously between your localized UI and original English.
- **Zero External Dependencies**: Pure Node.js `>= 22.0.0` standard library, 100% offline over loopback `127.0.0.1`.

## Quick Start

```bash
git clone https://github.com/RogueAI2077/Antigravity-ZH.git
cd Antigravity-ZH
```

### macOS

```bash
./install.sh            # Auto-detect OS locale (fallback: zh-CN)
./install.sh ja         # Japanese
./install.sh ko         # Korean
./install.sh de         # German
./install.sh es         # Spanish
./install.sh ar         # Arabic (RTL)
./install.sh tr         # Turkish
./uninstall.sh          # Clean uninstall & restore English
```

### Windows

Double-click `install.cmd` (auto-detects system locale), or specify a language from terminal:

```bat
.\install.cmd -Lang ja
.\install.cmd -Lang de -DevTerms
.\install.cmd -Lang ar
.\uninstall.cmd
```

## Shortcuts & CLI

- `⌥⇧L` / `Alt+Shift+L`: Toggle `Active Localized Language ⇄ Original English`
- `⌥⇧B` / `Alt+Shift+B`: Show / hide the searchable floating language capsule
- `node ./bin/agzh.mjs list`: List all 21 supported locales & entry counts
- `node ./bin/agzh.mjs use <locale>`: Live-switch language (`ja`, `ko`, `de`, `ar`, `en`, etc.)
- `npm run validate`: Run strict key-parity & placeholder validation across all 21 locales

## License

Copyright © 2026 [RogueAI2077](https://github.com/RogueAI2077). Released under the [Non-Commercial Personal Use License](../LICENSE).

<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-ZH Banner" />

# Antigravity-ZH

**Non-invasive Simplified & Traditional Chinese (`zh-CN` / `zh-TW`) UI Localization Suite for Google Antigravity 2.x**

<p>
  <a href="../README.md">简体中文</a> · <a href="./README.zh-TW.md">繁體中文</a> · <b>English</b>
</p>

</div>

---

> [!NOTE]
> **Unofficial Community Project**: This is an independent community localization suite for Google Antigravity and is not affiliated with, endorsed, or sponsored by Google LLC.  
> **Personal Non-Commercial License**: Free for personal, educational, and non-commercial use. Commercial resale or paid bundling is strictly prohibited (see [LICENSE](../LICENSE)).

## Key Highlights

- **100% Non-Invasive (Zero-Patch)**: Never unpacks or modifies `app.asar` or application binaries. Preserves official Apple code signatures, OS permissions, and seamless client auto-updates across `v2.x` releases (verified on **`v2.36.0`**).
- **Sub-2ms In-Memory Switching**: Switch instantaneously between **Simplified Chinese (`zh-CN`)**, **Traditional Chinese (`zh-TW`)**, and **Original English** with zero window reloads.
- **Developer Terminology Mode**: Optional one-click toggle to preserve core technical terms (`Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact`, `Hook`) in English while localizing surrounding UI chrome.
- **Comprehensive Coverage**: 2,650+ curated static entries per locale + 80+ dynamic regex templates covering Settings, Sidebars, Chat, Permissions, Git/Worktrees, Automations, all 16 built-in Skills, and 109 Marketplace plugin descriptions.
- **Strict Code & Dev-Server Isolation**: Automatically skips `.monaco-editor`, `.xterm`, code blocks, Markdown bodies, user conversation titles, and local `localhost` preview servers.
- **Zero External Dependencies**: Built purely on Node.js `>= 22.0.0` standard library modules with zero external network traffic.

## Quick Start

```bash
git clone https://github.com/RogueAI2077/Antigravity-ZH.git
cd Antigravity-ZH
```

### macOS

```bash
./install.sh            # Simplified Chinese (zh-CN)
./install.sh zh-TW      # Traditional Chinese (zh-TW)
./uninstall.sh          # Clean uninstall & restore English
```

### Windows (PowerShell)

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1
powershell -ExecutionPolicy Bypass -File .\uninstall.ps1
```

## Shortcuts

- `⌥⇧L` / `Alt+Shift+L`: Cycle `zh-CN ⇄ zh-TW ⇄ English`
- `⌥⇧B` / `Alt+Shift+B`: Show / hide the bottom-right floating quick capsule

## License

Copyright © 2026 [RogueAI2077](https://github.com/RogueAI2077). Released under the [Non-Commercial Personal Use License](../LICENSE).

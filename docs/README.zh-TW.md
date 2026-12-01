<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-ZH v2.0 全球多語本地化套件" />

# Antigravity-ZH (v2.0 Global Edition)

**Google Antigravity 2.x 零侵入全球 21 語種本地化套件（macOS & Windows · 支援 RTL）**

<p>
  <a href="../README.md">简体中文</a> · <b>繁體中文</b> · <a href="./README.en.md">English</a>
</p>

</div>

---

> [!NOTE]
> **非官方社群專案聲明**：本專案為社群獨立開發的非侵入式介面本地化輔助工具，與 Google LLC 無任何隸屬、合作或官方背書關係。  
> **個人免費使用**：僅供個人學習與研發免費使用，嚴禁任何商業轉售或付費捆綁（詳見 [LICENSE](../LICENSE)）。

## 核心特色（v2.0 全面升級）

- **全球 21 種語言 + 原版 English 即時切換**：內建完整校對的 **21 個語種（每語種 2,653 詞條 + 80+ 動態範本，共 55,713 筆詞條）**：
  - 繁體中文（`zh-TW`，符合台灣/港澳軟體慣用語）、简体中文（`zh-CN`）、日本語（`ja`）、한국어（`ko`）
  - Español（`es`）、Português (Brasil)（`pt-BR`）、Français（`fr`）、Deutsch（`de`）、Русский（`ru`）、Italiano（`it`）、Polski（`pl`）、Nederlands（`nl`）、Українська（`uk`）
  - Türkçe（`tr`）、العربية（`ar` · **RTL**）、فارسی（`fa` · **RTL**）
  - हिन्दी（`hi`）、Bahasa Indonesia（`id`）、Tiếng Việt（`vi`）、ไทย（`th`）、Bahasa Melayu（`ms`）
- **零改包、抗升級、極輕啟動**：不解包、不修改 `app.asar` 與任何官方檔案；啟動僅載入目前語種（約 200 KB），其餘 20 語種於點擊切換時透過本地 CDP 通道在 `~5ms` 內按需下發並快取。
- **完整 RTL 排版與程式碼區隔離**：切換至阿拉伯語（`ar`）或波斯語（`fa`）自動套用 `RTL` 方向，同時嚴格保持程式碼編輯器、終端機與檔案路徑為 `LTR`。
- **全語種開發者英文術語模式**：支援一鍵保留 `Agent`、`Subagent`、`Skill`、`MCP`、`Worktree`、`Artifact`、`Hook` 等專業原詞。
- **四種控制方式**：`設定 → 外觀` 原生 22 語種下拉選單與一鍵 `EN` 按鈕、右下角可搜尋懸浮膠囊、`⌥⇧L` / `Alt+Shift+L` 一鍵切換目前語種與原版英文，以及 `agzh` / `aglang` 命令列工具。

## 快速安裝

```bash
git clone https://github.com/RogueAI2077/Antigravity-ZH.git
cd Antigravity-ZH
```

### macOS

```bash
# 自動偵測系統語言安裝
./install.sh

# 指定繁體中文 (zh-TW) 並開啟開發者英文術語保留
./install.sh zh-TW --dev-terms

# 乾淨解除安裝並還原英文介面
./uninstall.sh
```

### Windows

直接雙擊 `install.cmd` 安裝，或在命令提示字元中執行：

```bat
.\install.cmd -Lang zh-TW -DevTerms
.\uninstall.cmd
```

## 授權條款

本專案採用 **[個人免費使用與非商業授權協議](../LICENSE)**（Copyright © 2026 [RogueAI2077](https://github.com/RogueAI2077)）。

<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-ZH Banner" />

# Antigravity-ZH

**Google Antigravity 2.x 零侵入簡繁中文化套件（macOS & Windows）**

<p>
  <a href="../README.md">简体中文</a> · <b>繁體中文</b> · <a href="./README.en.md">English</a>
</p>

</div>

---

> [!NOTE]
> **非官方社群專案聲明**：本專案為社群獨立開發的非侵入式介面本地化輔助工具，與 Google LLC 無任何隸屬、合作或官方背書關係。  
> **個人免費使用**：僅供個人學習與研發免費使用，嚴禁任何商業轉售或付費捆綁（詳見 [LICENSE](../LICENSE)）。

## 核心特色

- **零改包、抗升級架構**：不解包、不修改 `app.asar` 與任何官方二進位檔案，完整保留 macOS 官方公證簽章與系統權限，客戶端日常自動更新後無需重新安裝。
- **簡 / 繁 / 英毫秒級切換（`<2ms`）**：內建獨立校對的 **繁體中文（`zh-TW`，符合台灣/港澳開發者用語習慣，如「設定」「外掛程式」「專案」「資料夾」「剪貼簿」「儲存庫」）** 與 **简体中文（`zh-CN`）**，純記憶體即時切換免重啟。
- **保留開發者核心英文術語**：支援一鍵保留 `Agent`、`Subagent`、`Skill`、`MCP`、`Worktree`、`Artifact`、`Hook` 等專業原詞不強行翻譯。
- **2,650+ 詞條與動態範本全覆蓋**：完整涵蓋側邊欄、對話框、全部設定頁、Git / Worktree、排程自動化、16 個官方內建技能說明與 109 款擴充市集外掛簡介。
- **四種控制方式**：`設定 → 外觀` 原生卡片、右下角可拖曳懸浮膠囊、`⌥⇧L` / `Alt+Shift+L` 全域快速鍵、以及 `agzh` 命令列工具。

## 支援版本與環境

- **Antigravity 版本**：已實測支援 **`v2.36.0`** 及 **`v2.x` 全系列**（含 `Antigravity - Insiders`）
- **作業系統**：macOS 13.0+（Apple Silicon & Intel） / Windows 10 & 11（x64 & ARM64）
- **執行環境**：Node.js `>= 22.0.0`（零第三方 `npm` 相依套件）

## 快速安裝

```bash
git clone https://github.com/RogueAI2077/Antigravity-ZH.git
cd Antigravity-ZH
```

### macOS

```bash
# 預設安裝並啟用繁體中文 (zh-TW)
./install.sh zh-TW

# 同時開啟「保留開發者英文術語」
./install.sh zh-TW --dev-terms
```

### Windows (PowerShell)

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Lang zh-TW -DevTerms
```

### 解除安裝

```bash
# macOS
./uninstall.sh
```

```powershell
# Windows
powershell -ExecutionPolicy Bypass -File .\uninstall.ps1
```

## 授權條款

本專案採用 **[個人免費使用與非商業授權協議](../LICENSE)**（Copyright © 2026 [RogueAI2077](https://github.com/RogueAI2077)）。

<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n 全球 21 語種本地化套件" />

# Antigravity-i18n（原 Antigravity-ZH）

**Google Antigravity 2.x 零侵入全球 21 語種本地化 / 繁體中文化套件（macOS & Windows · 支援 RTL）**

<p>
  <a href="../README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <b>繁體中文</b> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.pt-BR.md">Português (BR)</a> ·
  <a href="./README.fr.md">Français</a> ·
  <a href="./README.de.md">Deutsch</a> ·
  <a href="./README.ru.md">Русский</a> ·
  <a href="./README.it.md">Italiano</a> ·
  <a href="./README.pl.md">Polski</a> ·
  <a href="./README.nl.md">Nederlands</a> ·
  <a href="./README.uk.md">Українська</a> ·
  <a href="./README.tr.md">Türkçe</a> ·
  <a href="./README.ar.md">العربية</a> ·
  <a href="./README.fa.md">فارسی</a> ·
  <a href="./README.hi.md">हिन्दी</a> ·
  <a href="./README.id.md">Bahasa Indonesia</a> ·
  <a href="./README.vi.md">Tiếng Việt</a> ·
  <a href="./README.th.md">ไทย</a> ·
  <a href="./README.ms.md">Bahasa Melayu</a>
</p>

</div>

---

> [!NOTE]
> **非官方社群專案聲明**：本專案為社群獨立開發的非侵入式介面本地化工具，與 Google LLC 無任何隸屬、合作或官方背書關係。  
> **個人免費使用**：僅供個人學習與研發免費使用，嚴禁任何商業轉售或付費捆綁（詳見 [LICENSE](../LICENSE)）。

## 核心特色

- **零改包、抗升級、極輕啟動**：不解包、不修改 `app.asar` 與任何官方二進位檔案，保留 macOS 公證簽章與自動更新；啟動僅載入目前語種（約 268 KB），其餘 20 語種於點擊切換時透過本機 CDP 通道在 `~5ms` 內按需下發並快取。
- **全球 21 種語言 + 原版 English 即時切換**：內建獨立校對的 **繁體中文（`zh-TW`，符合台灣/港澳軟體慣用語，如「設定」「外掛程式」「專案」「資料夾」「儲存庫」）**、简体中文、日本語、한국어、Español、Português、Français、Deutsch、Русский、Italiano、Polski、Nederlands、Українська、Türkçe、العربية（**RTL**）、فارسی（**RTL**）、हिन्दी、Bahasa Indonesia、Tiếng Việt、ไทย、Bahasa Melayu（每語種 2,653 詞條 + 80+ 動態範本，總計 55,713 筆詞條）。
- **完整 RTL 排版與程式碼區隔離**：切換至阿拉伯語（`ar`）或波斯語（`fa`）時自動啟用 `RTL`，並嚴格保持程式碼編輯器與終端機為 `LTR`。
- **全語種開發者英文術語模式**：一鍵保留 `Agent`、`Subagent`、`Skill`、`MCP`、`Worktree`、`Artifact`、`Hook` 等專業原詞。

## 實機預覽

| 繁體中文 · 開發者術語保留模式 | 日本語 · 右下角可搜尋 22 語種懸浮膠囊 |
| :---: | :---: |
| <img src="./assets/preview-zh-tw.png" width="480" alt="繁體中文預覽" /> | <img src="./assets/preview-ja-capsule.png" width="480" alt="日語懸浮膠囊預覽" /> |

## 快速安裝

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n
```

### macOS

```bash
./install.sh                  # 自動偵測系統語言
./install.sh zh-TW --dev-terms # 指定繁體中文並保留英文開發術語
./uninstall.sh                # 乾淨解除安裝並還原 English
```

### Windows

雙擊 `install.cmd`（或執行 `uninstall.cmd` 移除），亦可於命令列指定語種：

```bat
.\install.cmd -Lang zh-TW -DevTerms
.\uninstall.cmd
```

## 快速鍵與授權條款

- `⌥⇧L` / `Alt+Shift+L`：在目前本地化語言與原版 `English` 間即時切換
- `⌥⇧B` / `Alt+Shift+B`：顯示 / 隱藏右下角可搜尋懸浮膠囊
- 本專案採用 **[個人免費使用與非商業授權協議](../LICENSE)**（Copyright © 2026 [RogueAI2077](https://github.com/RogueAI2077)）。

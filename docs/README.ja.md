<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Google Antigravity 2.x 日本語化・21言語対応パック（非破壊 / app.asar 改変なし）**

<p>
  <img src="https://img.shields.io/badge/Validated-21%2F21%20Locales%20(55%2C713%20Entries)-10b981?style=flat-square" alt="21/21 Locales Validated" />
  <a href="https://github.com/RogueAI2077/Antigravity-i18n/releases/latest"><img src="https://img.shields.io/badge/Version-v2.0.1-2563eb?style=flat-square" alt="Version" /></a>
  <img src="https://img.shields.io/badge/Antigravity-v2.36.0%20%26%20v2.x-0ea5e9?style=flat-square" alt="Supported Version" />
  <img src="https://img.shields.io/badge/Locales-21%20Languages%20%2B%20RTL-10b981?style=flat-square" alt="Languages" />
</p>

<p>
  <a href="../README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <b>日本語</b> ·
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
> **非公式コミュニティプロジェクト**: `Antigravity-i18n` は Google LLC とは無関係の独立したオープンソース UI ローカライズツールです。  
> **個人・非商用利用無料**: 個人・教育・非商用の範囲で無料利用できます。商用再販や有料バンドルは禁止されています（詳細は [LICENSE](../LICENSE) を参照）。

## 主な特徴

- **100% 非破壊（Non-Invasive）**: `app.asar` や署名済みバイナリを一切改変しないため、macOS のコード署名・公証・各種権限や `v2.36.0` / `v2.x` の自動アップデートをそのまま維持します。
- **21言語対応 + 英語即時復元**: 各言語 **2,653 件**の検証済み UI 辞書＋**80種以上の動的正規表現テンプレート**（計 **55,713 エントリ**）を収録し、ワンクリックで無損失の英語原文へ戻せます。
- **軽量起動 & 高速ストリーミング**: 起動時の注入はわずか **約 268 KB**。他言語への切り替えもローカル CDP（`Runtime.addBinding`）経由で **約 5ms** でオンデマンド反映されます。
- **ネイティブ RTL + コード領域 LTR 保護**: アラビア語（`ar`）・ペルシア語（`fa`）の RTL レイアウトに対応しつつ、コードエディタやターミナル等は厳密に `LTR` へ分離します。
- **開発者用語モード（Dev Terms）**: `Agent` / `Subagent` / `Skill` / `MCP` / `Worktree` / `Artifact` / `Hook` などの専門用語を英語のまま保持できます。
- **検索対応フローティングカプセル & 設定連携**: Shadow DOM による 22言語検索カプセルに加え、外観設定（Appearance Settings）のドロップダウンからも切り替え可能です。
- **外部依存ゼロ・完全ローカル動作**: Node.js `>= 22.0.0` 標準ライブラリのみで動作し、`127.0.0.1` 完結で外部通信やテレメトリは一切ありません。

## プレビュー

| 日本語（`ja`）· 22言語検索カプセル | アラビア語（`ar`）· RTL & コード LTR 保護 |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="460" alt="日本語 UI と22言語検索カプセル" /> | <img src="./assets/preview-ar-rtl.png" width="460" alt="アラビア語 RTL UI と LTR コード保護" /> |

## クイックスタート

対応環境: **Google Antigravity `v2.36.0` / `v2.x`** · **macOS 13.0+ / Windows 10・11** · **Node.js `>= 22.0.0`**（未導入時はポータブル版を自動取得、`npm install` 不要）

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n
```

**macOS:**
```bash
./install.sh                  # OS 言語を自動判定して導入
./install.sh ja               # 日本語を指定して導入
./install.sh ja --dev-terms   # 開発者用語（Agent / MCP 等）を英語のまま保持
./uninstall.sh                # 常駐停止・設定削除・英語原文へ復元
```

**Windows（PowerShell / コマンドプロンプト）:**
```bat
.\install.cmd -Lang ja        # 日本語を指定して導入（管理者権限不要）
.\uninstall.cmd               # 常駐停止・設定削除・英語原文へ復元
```

## ショートカット・CLI・カスタム辞書

| 操作 | macOS | Windows | CLI（`node ./bin/agzh.mjs`） |
| :--- | :---: | :---: | :--- |
| 日本語 ⇄ 英語原文の切り替え | `⌥⇧L` | `Alt+Shift+L` | `node ./bin/agzh.mjs use ja` / `status` |
| 右下フローティングカプセルの表示切替 | `⌥⇧B` | `Alt+Shift+B` | `node ./bin/agzh.mjs list` / `terms on` |

- **カスタム翻訳（ホットリロード対応）**: [locales/custom.user.json](../locales/custom.user.json) の `"ja"` セクションを編集すると開いているウィンドウへ即時反映され、`git pull` 後も維持されます。

## コミュニティ & セキュリティ

- 通信仕様とローカル実行の安全性は [SECURITY.md](../SECURITY.md)、訳文の改善や未翻訳箇所の報告は [CONTRIBUTING.md](../CONTRIBUTING.md) をご覧ください（ライセンス: [LICENSE](../LICENSE)）。
- **Antigravity-i18n** が開発体験の向上に役立ちましたら、ぜひリポジトリに **Star** をお寄せください！

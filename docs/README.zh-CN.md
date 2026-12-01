<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n 全球 21 语种本地化套件" />

# Antigravity-i18n（原 Antigravity-ZH）

**Google Antigravity 2.x 零侵入全球 21 语种本地化 / 汉化套件（macOS & Windows · 支持 RTL）**

<p>
  <img src="https://img.shields.io/badge/Validated-21%2F21%20Locales%20(55%2C713%20Entries)-10b981?style=flat-square" alt="21/21 Locales Validated" />
  <a href="https://github.com/RogueAI2077/Antigravity-i18n/releases/latest"><img src="https://img.shields.io/badge/Version-v2.0.1-2563eb?style=flat-square" alt="Version" /></a>
  <img src="https://img.shields.io/badge/Antigravity-v2.36.0%20%26%20v2.x-0ea5e9?style=flat-square" alt="Supported Version" />
  <img src="https://img.shields.io/badge/Locales-21%20Languages%20%2B%20RTL-10b981?style=flat-square" alt="Languages" />
  <img src="https://img.shields.io/badge/Dependencies-Zero%20(Node%2022%2B)-6366f1?style=flat-square" alt="Zero Dependencies" />
</p>

<p>
  <a href="../README.md">English</a> ·
  <b>简体中文</b> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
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
> **非官方社区项目声明**：本项目为社区独立开发的非侵入式界面本地化工具，与 Google LLC 无任何隶属、合作或官方背书关系。  
> **个人免费使用**：仅供个人学习与研发免费使用，严禁在闲鱼、淘宝等任何平台倒卖或用于付费引流（详见 [LICENSE](../LICENSE)）。

## 为什么选择 Antigravity-i18n？

Google Antigravity 2.0 桌面端原生为纯英文界面。传统汉化方案大多解包覆写官方 `app.asar` 核心文件，容易导致 **macOS 签名损坏、麦克风/录屏系统权限丢失、官方每次更新后失效或白屏**。

**Antigravity-i18n** 采用**零改包前端视图实时映射 + CDP 按需流式语言包架构**：不改动客户端安装包内的任何一行文件，启动仅注入当前语种（约 268 KB），点击切换全球 21 种语言毫秒级按需下发并缓存，客户端日常自动升级无缝续接。

---

## 实机效果预览

| 简体中文 · 原生设置 22 语种下拉菜单 | 繁體中文 · 开发者术语保留模式 |
| :---: | :---: |
| <img src="./assets/preview-zh-cn.png" width="480" alt="简体中文预览" /> | <img src="./assets/preview-zh-tw.png" width="480" alt="繁體中文预览" /> |

| 日本語 · 右下角可搜索 22 语种悬浮胶囊 | العربية · 原生 RTL 排版 + 代码/终端 LTR 隔离 |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="480" alt="日语与悬浮球搜索预览" /> | <img src="./assets/preview-ar-rtl.png" width="480" alt="阿拉伯语 RTL 与代码隔离预览" /> |

---

## 全球 21 语种完整覆盖（共 55,713 词条）

每语种均通过 CI 自动化严格校验 **2,653 条静态词条 + 80+ 动态正则模板 + 16 个内置技能 + 109 款插件市场简介**（100% 键名与 `{占位符}` 对齐）：

- **东亚**：简体中文（`zh-CN`）、繁體中文（`zh-TW`）、日本語（`ja`）、한국어（`ko`）
- **欧美 & 拉美**：Español（`es`）、Português (Brasil)（`pt-BR`）、Français（`fr`）、Deutsch（`de`）、Русский（`ru`）、Italiano（`it`）、Polski（`pl`）、Nederlands（`nl`）、Українська（`uk`）
- **中东 & 欧亚**：Türkçe（`tr`）、العربية（`ar` · **RTL**）、فارسی（`fa` · **RTL**）
- **南亚 & 东南亚**：हिन्दी（`hi`）、Bahasa Indonesia（`id`）、Tiếng Việt（`vi`）、ไทย（`th`）、Bahasa Melayu（`ms`）
- **官方原版**：English（`en`，双 WeakMap 账本一键无损还原）

---

## 30 秒快速安装

### 1. 克隆仓库

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n
```

### 2. 一键安装启用

#### macOS

```bash
# 自动识别系统语言安装（中文系统自动启用 zh-CN / zh-TW）
./install.sh

# 显式指定语言安装（支持全部 21 语种代码）
./install.sh zh-CN
./install.sh zh-TW
./install.sh ja
./install.sh ar

# 安装并默认开启「保留开发者核心英文术语」(Agent / MCP / Worktree / Hook)
./install.sh zh-CN --dev-terms
```

#### Windows（双击或命令行）

直接双击根目录下的 **`install.cmd`** 即可自动完成安装（免管理员权限，自动配置桌面快捷方式与无黑框开机自启），或在命令行指定语言：

```bat
.\install.cmd
.\install.cmd -Lang zh-CN -DevTerms
.\install.cmd -Lang zh-TW
```

---

## 快捷键、CLI 与卸载

| 功能 | macOS | Windows |
| :--- | :---: | :---: |
| 一键切换「当前本地化语言 ⇄ 原版 English」 | `⌥ Option + ⇧ Shift + L` | `Alt + Shift + L` |
| 显示 / 隐藏右下角可搜索悬浮胶囊 | `⌥ Option + ⇧ Shift + B` | `Alt + Shift + B` |

```bash
node ./bin/agzh.mjs status        # 查看当前状态、语种与 CDP 端口
node ./bin/agzh.mjs list          # 列出全部 21 语种与词条数
node ./bin/agzh.mjs use zh-TW     # 实时切换任意语言 (zh-CN / zh-TW / ja / ar / en ...)
node ./bin/agzh.mjs terms on      # 开启保留开发者英文术语 (off 关闭)
node ./bin/agzh.mjs scan          # 扫描当前页面未覆盖词条并导出 JSON
npm run validate                  # 全 21 语种严格键名与占位符校验
```

**一键干净卸载**（自动停止服务、移除快捷方式并还原 English 界面）：
- macOS：`./uninstall.sh`
- Windows：双击 `uninstall.cmd` 或执行 `.\uninstall.cmd`

---

## 自定义个人词条与贡献

编辑 [locales/custom.user.json](../locales/custom.user.json) 保存即可热更新生效，不随仓库更新丢失；欢迎查阅 [CONTRIBUTING.md](../CONTRIBUTING.md) 提交翻译修正或新语言 PR！如果本项目对你有帮助，欢迎点亮一颗 **Star** 支持。

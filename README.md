<div align="center">

<img src="./docs/assets/banner.svg" width="100%" alt="Antigravity-ZH v2.0 Global Localization Banner" />

# Antigravity-ZH (v2.0 Global Edition)

**Google Antigravity 2.x 零侵入全球 21 语种本地化套件（macOS & Windows · 支持 RTL）**

<p>
  <img src="https://img.shields.io/badge/Version-v2.0.0-2563eb?style=flat-square" alt="Version" />
  <img src="https://img.shields.io/badge/Antigravity-v2.36.0%20%26%20v2.x-0ea5e9?style=flat-square" alt="Supported Version" />
  <img src="https://img.shields.io/badge/Platform-macOS%20%7C%20Windows-0284c7?style=flat-square" alt="Platform" />
  <img src="https://img.shields.io/badge/Locales-21%20Languages%20%2B%20EN%20%2B%20RTL-10b981?style=flat-square" alt="Languages" />
  <img src="https://img.shields.io/badge/Dependencies-Zero%20(Node%2022%2B)-6366f1?style=flat-square" alt="Zero Dependencies" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-Non--Commercial-f59e0b?style=flat-square" alt="License" /></a>
</p>

<p>
  <b>简体中文</b> · <a href="./docs/README.zh-TW.md">繁體中文</a> · <a href="./docs/README.en.md">English</a>
</p>

</div>

---

> [!NOTE]
> **非官方社区项目声明**：本项目为社区独立开发的非侵入式界面本地化辅助工具，与 Google LLC 无任何隶属、合作或官方背书关系。  
> **个人免费使用**：仅供个人学习与研发免费使用，严禁在闲鱼、淘宝等任何平台倒卖或用于付费引流（详见 [LICENSE](./LICENSE)）。

## 为什么选择 Antigravity-ZH v2.0？

市面上常见的客户端汉化方案大多直接解包并覆写官方 `app.asar` 核心文件，容易导致 **macOS 签名损坏、麦克风/录屏系统权限丢失、客户端每次小版本更新后白屏或失效**。

**Antigravity-ZH v2.0** 采用完全不同的**零改包前端视图实时映射 + CDP 按需流式语言包架构**：不改动客户端任何一行安装包文件，启动仅注入当前语种（约 200 KB），点击切换全球 21 种语言毫秒级按需下发并内存缓存，客户端日常升级自动无缝续接。

| 对比维度 | 传统改包方案 (`app.asar` 替换) | **Antigravity-ZH v2.0（本项目）** |
| :--- | :--- | :--- |
| **安装包完整性** | 需解包改写核心文件，破坏官方签名 | **100% 零文件改动**，保留官方原始签名与公证 |
| **全球语种覆盖** | 仅单一语言 | **21 种全球主流语言 + 原版 English（含阿语/波斯语 RTL）** |
| **内存与加载体积** | 塞入全量资源或硬改主包 | **启动仅 ~200 KB**，其余 20 语种通过 CDP 通道 `~5ms` 按需流式加载 |
| **客户端在线更新** | 官方一更新即失效，甚至需屏蔽自动更新 | **无需屏蔽更新**，日常版本迭代自动无缝续接 |
| **开发者英文术语** | 全局死板替换，专业词汇阅读别扭 | **21 语种全适配术语开关**，一键保留 `Agent` / `MCP` / `Worktree` 原词 |
| **代码与隐私安全** | 难以审计打包产物 | **零第三方 npm 依赖**，纯原生标准库明文源码 |

---

## 全球 21 语种完整覆盖（每语种 2,653 词条 + 80+ 动态模板）

全部 21 种语言均通过自动化脚本（`npm run validate`）严格校验 **100% 键名对齐、100% `{占位符}` 对齐、零空值、零串码泄漏**，总计 **55,713 条**独立校对界面词条：

| 区域 | 语言（本地名） | 语言代码 | 词条数 | 排版方向 |
| :--- | :--- | :---: | :---: | :---: |
| **东亚** | 简体中文 (`Simplified Chinese`) | `zh-CN` | 2,653 | LTR |
| **东亚** | 繁體中文 (`Traditional Chinese`) | `zh-TW` | 2,653 | LTR |
| **东亚** | 日本語 (`Japanese`) | `ja` | 2,653 | LTR |
| **东亚** | 한국어 (`Korean`) | `ko` | 2,653 | LTR |
| **欧美 & 拉美** | Español (`Spanish`) | `es` | 2,653 | LTR |
| **欧美 & 拉美** | Português (Brasil) (`Portuguese`) | `pt-BR` | 2,653 | LTR |
| **欧美 & 拉美** | Français (`French`) | `fr` | 2,653 | LTR |
| **欧美 & 拉美** | Deutsch (`German`) | `de` | 2,653 | LTR |
| **欧美 & 拉美** | Русский (`Russian`) | `ru` | 2,653 | LTR |
| **欧美 & 拉美** | Italiano (`Italian`) | `it` | 2,653 | LTR |
| **欧美 & 拉美** | Polski (`Polish`) | `pl` | 2,653 | LTR |
| **欧美 & 拉美** | Nederlands (`Dutch`) | `nl` | 2,653 | LTR |
| **欧美 & 拉美** | Українська (`Ukrainian`) | `uk` | 2,653 | LTR |
| **中东 & 欧亚** | Türkçe (`Turkish`) | `tr` | 2,653 | LTR |
| **中东 & 欧亚** | العربية (`Arabic`) | `ar` | 2,653 | **RTL** |
| **中东 & 欧亚** | فارسی (`Persian`) | `fa` | 2,653 | **RTL** |
| **南亚 & 东南亚** | हिन्दी (`Hindi`) | `hi` | 2,653 | LTR |
| **南亚 & 东南亚** | Bahasa Indonesia (`Indonesian`) | `id` | 2,653 | LTR |
| **南亚 & 东南亚** | Tiếng Việt (`Vietnamese`) | `vi` | 2,653 | LTR |
| **南亚 & 东南亚** | ไทย (`Thai`) | `th` | 2,653 | LTR |
| **南亚 & 东南亚** | Bahasa Melayu (`Malay`) | `ms` | 2,653 | LTR |
| **官方原版** | English (`Instant Lossless Restore`) | `en` | — | LTR |

---

## 界面实机预览

| 简体中文 · 原生外观设置融合 | 繁體中文 · 术语保留模式 + 右下角悬浮胶囊 |
| :---: | :---: |
| <img src="./docs/assets/preview-zh-cn.png" width="480" alt="简体中文预览" /> | <img src="./docs/assets/preview-zh-tw.png" width="480" alt="繁體中文與懸浮膠囊預覽" /> |

---

## 核心特性

- **21 种全球语言 + 英文原版即时切换**：覆盖东亚、欧美、拉美、中东与南亚/东南亚主流开发者语种；通过 CDP `Runtime.addBinding` 按需流式下发并缓存，首次加载仅 ~200 KB，后续切回 `<2ms`。
- **原生 RTL 从右到左排版适配**：切换至阿拉伯语（`ar`）或波斯语（`fa`）时自动启用 `dir="rtl"`，同时严格通过 `direction: ltr; unicode-bidi: isolate` 隔离 Monaco 代码编辑器、代码块、终端、文件路径与 Git 分支名，切回 LTR/英文时 100% 无痕还原。
- **保留开发者核心英文术语**：在设置页或悬浮胶囊中开启后，自动在全 21 语种中保留 `Agent`、`Subagent`、`Skill`、`MCP`、`Worktree`、`Artifact`、`Hook` 等高频技术原词（规则见 [locales/glossary.json](./locales/glossary.json)）。
- **全场景 2,653 词条 + 80+ 动态模板**：完整覆盖侧边栏、对话输入框、智能体推理步骤、权限审批、Git / Worktree / Diff、PDF 与表格查看器、全部设置面板、定时自动化、蜂群协作，以及 **16 个官方内置技能**与 **109 款插件市场简介**。
- **严格的代码与业务隔离区**：自动跳过代码编辑器、代码块、终端（`.xterm`）、Markdown 正文、用户对话标题及本地 `localhost` 开发预览网页；基于双 `WeakMap` 账本，切回英文时 100% 原样无损恢复。
- **四种交互控制方式并存**：
  1. **原生设置面板下拉框**：融入 `设置 → 外观 (Appearance)` 卡片，提供 22 语种下拉选择 + 一键还原 `EN` 按钮；
  2. **右下角可搜索悬浮胶囊**：Shadow DOM 独立隔离，点击弹出带实时搜索框的 22 语种菜单（支持搜本地名/英文名/语言代码，如 `日本語`、`ar`、`de`），支持拖拽定位；
  3. **全局物理快捷键**：`⌥⇧L` / `Alt+Shift+L` 在「当前本地语言 ⇄ 原版 English」间一键切换，`⌥⇧B` / `Alt+Shift+B` 显隐悬浮胶囊；
  4. **CLI 命令行**：支持 `agzh` 与 `aglang` 双命令管理。

---

## 支持版本与环境要求

| 项目 | 支持范围 |
| :--- | :--- |
| **Antigravity 客户端版本** | 已实测适配 **`v2.36.0`** 及 **`v2.x` 全系列**；同步支持 **`Antigravity - Insiders`** 与 **`Antigravity IDE`** |
| **操作系统** | **macOS 13.0+**（Apple Silicon & Intel） / **Windows 10 & 11**（x64 & ARM64） |
| **Node.js 环境** | **Node.js `>= 22.0.0`**（零第三方 npm 依赖；未安装时脚本自动拉取官方便携版 Node） |

---

## 30 秒快速安装

### 1. 克隆或更新仓库

```bash
git clone https://github.com/RogueAI2077/Antigravity-ZH.git
cd Antigravity-ZH
```

### 2. 一键安装启用（支持自动识别系统语言或指定任意语种）

#### macOS

```bash
# 自动识别系统语言安装（中文系统默认 zh-CN/zh-TW，日文系统默认 ja，依此类推）
./install.sh

# 显式指定任意语言安装（如 zh-CN / zh-TW / ja / ko / es / pt-BR / fr / de / ru / it / ar / tr / pl / nl / uk / fa / hi / id / vi / th / ms）
./install.sh zh-CN
./install.sh zh-TW
./install.sh ja
./install.sh ar

# 安装并默认开启「保留开发者核心英文术语」
./install.sh zh-CN --dev-terms
```

> 安装脚本会自动注册轻量后台守护服务（`LaunchAgent`），并在 `~/Applications/` 生成 **`Antigravity (Localized).app`** 快捷启动器（自动清理旧版 `Antigravity 中文版.app`）。

#### Windows（双击一键安装或命令行）

直接**双击仓库根目录下的 `install.cmd`** 即可自动识别系统语言完成安装（无需管理员权限，自动配置桌面/开始菜单快捷方式与无黑框开机自启）：

```bat
:: 自动识别系统语言安装
.\install.cmd

:: 指定语言并开启开发者英文术语保留
.\install.cmd -Lang zh-TW -DevTerms
.\install.cmd -Lang ja
.\install.cmd -Lang de
```

---

## 快捷键与命令行管理

### 窗口内全局快捷键

| 功能 | macOS | Windows |
| :--- | :---: | :---: |
| 一键切换「当前本地化语言 ⇄ 原版 English」 | `⌥ Option + ⇧ Shift + L` | `Alt + Shift + L` |
| 显示 / 隐藏右下角悬浮胶囊 | `⌥ Option + ⇧ Shift + B` | `Alt + Shift + B` |

### CLI 常用命令

```bash
node ./bin/agzh.mjs status        # 查看当前连接状态、启用语种与守护进程
node ./bin/agzh.mjs list          # 列出全部 21 种全球语言及词条数量
node ./bin/agzh.mjs use ja        # 实时切换至任意语言 (zh-CN / zh-TW / ja / ko / ar / de / en ...)
node ./bin/agzh.mjs terms on      # 开启保留开发者英文术语 (off 关闭)
node ./bin/agzh.mjs pill off      # 隐藏右下角悬浮胶囊 (on 显示)
node ./bin/agzh.mjs scan          # 扫描当前窗口未覆盖的新增英文文案并输出 JSON
node ./bin/agzh.mjs doctor        # 检查全部 21 语种加载状态与运行时完整性
npm run validate                  # 严格校验全部 21 语种键名、占位符与零串码泄漏
```

### 一键干净卸载

卸载会自动停止后台服务、清理启动器与 RTL 样式，并将正在运行的客户端窗口即时恢复为原版 `English` 界面：

```bash
# macOS
./uninstall.sh
```

```bat
:: Windows（直接双击 uninstall.cmd 或在命令行执行）
.\uninstall.cmd
```

---

## 自定义个人词条与热更新

想按个人喜好修改某个词的译法？直接编辑 [locales/custom.user.json](./locales/custom.user.json)（支持全部 21 个语种标签），保存后**后台守护进程会在数秒内自动热推送到已打开的窗口**，且后续拉取更新不会被覆盖：

```json
{
  "zh-CN": {
    "Artifacts": "交付物"
  },
  "ja": {
    "Artifacts": "成果物"
  }
}
```

---

## 目录结构

```text
Antigravity-ZH/
├── bin/
│   └── agzh.mjs                 # CLI 命令行控制器（同时注册 agzh / aglang）
├── locales/
│   ├── manifest.json            # 21 种全球语种清单与 RTL 方向元数据
│   ├── glossary.json            # 全 21 语种开发者英文专业术语保留规则
│   ├── custom.user.json         # 用户个人词条覆盖配置（热加载）
│   └── <locale>/                # 21 个独立语种目录 (zh-CN, zh-TW, ja, ko, es, pt-BR, fr, de, ru, it, pl, nl, uk, tr, ar, fa, hi, id, vi, th, ms)
│       ├── meta.json            # 控件文案、80+ 动态正则模板、语种标点与方向配置
│       ├── navigation.json      # 侧边栏、标题栏与菜单 (597 词条)
│       ├── settings.json        # 设置项、快捷键与权限审批 (820 词条)
│       ├── chat.json            # 对话、推理状态、Git 与终端面板 (580 词条)
│       └── ecosystems.json      # 内置技能、插件市场与 MCP 生态 (656 词条)
├── scripts/
│   └── validate-locales.mjs     # 全 21 语种键名/占位符/串码自动化严格校验脚本
├── src/
│   ├── core/bundle.mjs          # 语种解析、OS 语言自动检测与轻量按需包编译器
│   ├── host/platform.mjs        # macOS & Windows 路径发现、启动器与自启服务适配
│   ├── host/browser-cdp.mjs     # 单连接 Browser 级 CDP 多路复用 + Runtime.addBinding 流式语言分发
│   └── runtime/dom-engine.js    # 前端双 WeakMap 引擎、RTL 排版隔离与可搜索 22 语种悬浮胶囊
├── test/
│   └── engine.test.mjs          # 自动化单元测试套件 (node --test)
├── install.sh / uninstall.sh    # macOS 一键安装与卸载脚本
├── install.cmd / uninstall.cmd  # Windows 双击一键安装与卸载入口
└── install.ps1 / uninstall.ps1  # Windows PowerShell 安装与卸载脚本
```

---

## 常见问题 (FAQ)

<details>
<summary><b>Q1: 一次打包 21 种语言，会不会让 Antigravity 变卡或占用大量内存？</b></summary>
<p>不会。v2.0 采用按需流式加载机制，窗口启动时仅注入当前选中的单一语言包（约 200 KB），其余 20 种语言不占浏览器内存；当你在下拉框或悬浮胶囊中选择新语言时，本地守护进程在 ~5ms 内仅推送该语言包并缓存。</p>
</details>

<details>
<summary><b>Q2: 客户端官方自动升级后，需要重新安装吗？</b></summary>
<p>不需要。本项目不修改客户端安装包内的任何文件，官方日常版本升级后后台服务会自动识别并继续生效。</p>
</details>

<details>
<summary><b>Q3: 阿拉伯语 / 波斯语 RTL 模式会影响代码编辑器或终端排版吗？</b></summary>
<p>不会。RTL 模式下引擎会自动注入专用隔离样式，确保 Monaco 代码编辑器、代码块、终端、文件路径、Git 分支名和 URL/邮箱输入框始终保持标准从左到右（<code>LTR</code>）显示。</p>
</details>

<details>
<summary><b>Q4: 本工具会联网上传数据吗？</b></summary>
<p>完全离线运行于本机回环地址（<code>127.0.0.1</code>），零第三方外部依赖，不发起任何外网请求，详见 <a href="./SECURITY.md">SECURITY.md</a>。</p>
</details>

---

## 授权协议

本项目基于 **[个人免费使用与非商业授权协议](./LICENSE)** 发布（Copyright © 2026 [RogueAI2077](https://github.com/RogueAI2077)）。欢迎个人开发者免费使用、Star 支持或提交词条改进 PR；严禁任何形式的商业售卖与付费捆绑。

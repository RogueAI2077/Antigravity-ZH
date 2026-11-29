<div align="center">

<img src="./docs/assets/banner.svg" width="100%" alt="Antigravity-ZH Banner" />

# Antigravity-ZH

**Google Antigravity 2.x 零侵入简繁中文化套件（macOS & Windows）**

<p>
  <img src="https://img.shields.io/badge/Antigravity-v2.36.0%20%26%20v2.x-2563eb?style=flat-square" alt="Supported Version" />
  <img src="https://img.shields.io/badge/Platform-macOS%20%7C%20Windows-0ea5e9?style=flat-square" alt="Platform" />
  <img src="https://img.shields.io/badge/Languages-简体中文%20%7C%20繁體中文%20%7C%20English-10b981?style=flat-square" alt="Languages" />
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

## 为什么选择 Antigravity-ZH？

市面上常见的客户端汉化方案大多直接解包并覆写官方 `app.asar` 核心文件，容易导致 **macOS 签名损坏、麦克风/录屏系统权限丢失、客户端每次小版本更新后白屏或失效**。

**Antigravity-ZH** 采用完全不同的**零改包前端视图实时映射架构**：不改动客户端任何一行安装包文件，客户端日常升级自动续接生效。

| 对比维度 | 传统改包方案 (`app.asar` 替换) | **Antigravity-ZH（本项目）** |
| :--- | :--- | :--- |
| **安装包完整性** | 需解包篡改核心文件，破坏官方签名 | **100% 零文件改动**，保留官方原始签名与公证 |
| **客户端在线更新** | 官方一更新即失效，甚至需屏蔽自动更新 | **无需屏蔽更新**，日常版本迭代自动无缝续接 |
| **语言切换体验** | 仅单一语言，还原英文需重装或覆盖备份 | **简体 / 繁體 / English 纯内存秒切（`<2ms`）**，免重启 |
| **开发者英文术语** | 全局死板替换，专业词汇阅读别扭 | **独立开关一键保留 `Agent` / `MCP` / `Worktree` 等原词** |
| **代码与隐私安全** | 难以审计打包产物 | **零第三方 npm 依赖**，纯原生标准库明文源码 |

---

## 界面实机预览

| 简体中文 · 原生外观设置融合 | 繁體中文 · 术语保留模式 + 右下角悬浮胶囊 |
| :---: | :---: |
| <img src="./docs/assets/preview-zh-cn.png" width="480" alt="简体中文预览" /> | <img src="./docs/assets/preview-zh-tw.png" width="480" alt="繁體中文與懸浮膠囊預覽" /> |

---

## 核心特性

- **简 / 繁 / 英三语毫秒级切换**：内置独立校对的 **简体中文（`zh-CN`）** 与 **繁體中文（`zh-TW`，符合台湾/港澳软件用语习惯，如「設定」「外掛程式」「專案」「資料夾」「儲存庫」）**，在内存与 `localStorage` 中即时完成切换，无需刷新或重启窗口。
- **保留开发者核心英文术语**：在设置页或悬浮胶囊中开启后，自动保留 `Agent`、`Subagent`、`Skill`、`MCP`、`Worktree`、`Artifact`、`Hook` 等高频技术原词不强翻（配置见 [locales/glossary.json](./locales/glossary.json)）。
- **全场景 2,650+ 词条与动态模板覆盖**：
  - 完整覆盖左侧边栏、对话与输入框、智能体推理与工具步骤、权限审批、Git / Worktree / Diff 视图、PDF 与表格查看器、全部设置面板、定时自动化及蜂群协作界面；
  - 支持 80+ 组动态正则模板（配额重置倒计时、Token 预算明细、相对时间、步骤进度等）；
  - 完整收录 **16 个官方内置技能说明** 与 **109 款官方及合作伙伴插件市场简介**。
- **严格的代码与业务隔离区**：自动跳过 Monaco 代码编辑器、代码块、集成终端（`.xterm`）、Markdown 正文、用户对话标题及本地 `localhost` 开发预览网页，绝不污染代码与业务内容；基于双 `WeakMap` 账本，切回英文时 100% 原样无损恢复。
- **四种交互控制方式并存**：
  1. **原生设置面板**：自动融入 `设置 → 外观 (Appearance)` 卡片，与官方界面无缝一体；
  2. **右下角精简悬浮球**：Shadow DOM 独立样式隔离，平时仅显示 `● 简` / `● 繁` / `● EN` 极窄胶囊不挡视线，点击向上弹出选择菜单，支持按住拖拽位置；
  3. **全局物理按键快捷键**：`⌥⇧L` / `Alt+Shift+L` 循环切换 `简 ⇄ 繁 ⇄ EN`，`⌥⇧B` / `Alt+Shift+B` 显隐悬浮胶囊；
  4. **CLI 命令行**：通过 `agzh` 查看状态或切换配置。

---

## 支持版本与环境要求

| 项目 | 支持范围 |
| :--- | :--- |
| **Antigravity 客户端版本** | 已实测完美适配 **`v2.36.0`**（最新正式版）及 **`v2.x` 全系列**；同步支持 **`Antigravity - Insiders`** 预览版 |
| **操作系统** | **macOS 13.0+**（Apple Silicon & Intel） / **Windows 10 & 11**（x64 & ARM64） |
| **Node.js 环境** | **Node.js `>= 22.0.0`**（仅使用 Node 原生内置模块，无需 `npm install` 安装任何第三方依赖） |

---

## 30 秒快速安装

### 1. 克隆本仓库

```bash
git clone https://github.com/RogueAI2077/Antigravity-ZH.git
cd Antigravity-ZH
```

### 2. 一键安装启用

#### macOS

```bash
# 默认安装并启用简体中文 (zh-CN)
./install.sh

# 若需默认启用繁體中文 (zh-TW)
./install.sh zh-TW

# 安装并默认开启「保留开发者核心英文术语」
./install.sh zh-CN --dev-terms
```

> 安装脚本会自动注册轻量后台守护服务（`LaunchAgent`），并在 `~/Applications/` 生成 **`Antigravity 中文版.app`** 快捷启动器。若当前打开的 Antigravity 首次未开启本地调试端口，退出客户端重开一次即可自动生效。

#### Windows（双击一键安装或 PowerShell）

直接**双击仓库根目录下的 `install.cmd`** 即可自动完成安装（卸载直接双击 `uninstall.cmd`）；或者在 PowerShell 中运行：

```powershell
# 默认安装并启用简体中文（自动配置桌面/开始菜单快捷方式与无黑框开机自启，无需管理员权限）
powershell -ExecutionPolicy Bypass -File .\install.ps1

# 默认启用繁體中文并开启开发者英文术语保留
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Lang zh-TW -DevTerms
```

---

## 快捷键与命令行管理

### 窗口内全局快捷键

| 功能 | macOS | Windows |
| :--- | :---: | :---: |
| 循环切换语言（`简体中文 ⇄ 繁體中文 ⇄ English`） | `⌥ Option + ⇧ Shift + L` | `Alt + Shift + L` |
| 显示 / 隐藏右下角悬浮胶囊 | `⌥ Option + ⇧ Shift + B` | `Alt + Shift + B` |

### CLI 常用命令

```bash
node ./bin/agzh.mjs status        # 查看当前连接状态、启用语种与词条数量
node ./bin/agzh.mjs use zh-TW     # 切换语言 (zh-CN / zh-TW / en)
node ./bin/agzh.mjs terms on      # 开启保留开发者英文术语 (off 关闭)
node ./bin/agzh.mjs pill off      # 隐藏右下角悬浮胶囊 (on 显示)
node ./bin/agzh.mjs scan          # 扫描当前窗口未覆盖的新增英文文案并输出 JSON
node ./bin/agzh.mjs doctor        # 校验简繁词库键名对齐与完整性
```

### 一键干净卸载

卸载会自动停止后台服务、清理启动器，并将正在运行的客户端窗口即时恢复为英文原版界面：

```bash
# macOS
./uninstall.sh
```

```powershell
# Windows (PowerShell)
powershell -ExecutionPolicy Bypass -File .\uninstall.ps1
```

---

## 自定义个人词条与热更新

想按个人喜好修改某个词的译法？直接编辑 [locales/custom.user.json](./locales/custom.user.json) 保存即可，**后台守护进程会在 3 秒内自动热推送到已打开的窗口**，且后续拉取仓库更新不会被覆盖：

```json
{
  "zh-CN": {
    "Artifacts": "交付物"
  },
  "zh-TW": {
    "Artifacts": "產出物"
  }
}
```

---

## 目录结构

```text
Antigravity-ZH/
├── bin/
│   └── agzh.mjs                 # CLI 命令行管理工具
├── locales/
│   ├── manifest.json            # 语种清单配置
│   ├── glossary.json            # 开发者英文专业术语保留规则
│   ├── custom.user.json         # 用户个人词条覆盖配置（热加载）
│   ├── zh-CN/                   # 简体中文模块化词库 (navigation / settings / chat / ecosystems)
│   └── zh-TW/                   # 繁體中文模組化詞庫 (navigation / settings / chat / ecosystems)
├── src/
│   ├── core/bundle.mjs          # 双语词包与术语规则编译器
│   ├── host/platform.mjs        # macOS & Windows 路径发现、启动器与自启服务适配
│   ├── host/browser-cdp.mjs     # 单连接多路复用本地协议同步器 + 文件监听热更新
│   └── runtime/dom-engine.js    # 前端双 WeakMap 内存级秒切引擎与 Shadow DOM 悬浮胶囊
├── test/
│   └── engine.test.mjs          # 自动化单元测试套件 (node --test)
├── install.sh / uninstall.sh    # macOS 一键安装与卸载脚本
└── install.ps1 / uninstall.ps1  # Windows PowerShell 一键安装与卸载脚本
```

---

## 常见问题 (FAQ)

<details>
<summary><b>Q1: 客户端官方自动升级后，需要重新安装汉化吗？</b></summary>
<p>不需要。本项目不修改客户端安装包内的任何文件，官方日常版本升级后后台服务会自动识别并继续生效。</p>
</details>

<details>
<summary><b>Q2: 会不会影响代码编辑器里的英文代码、终端命令或者本地网页开发？</b></summary>
<p>不会。引擎内置严格的区域白名单与跳过规则，Monaco 代码编辑器、代码块、终端输出、用户消息气泡以及你自己的 <code>localhost</code> 开发预览标签页均完全隔离，不做任何文本改动。</p>
</details>

<details>
<summary><b>Q3: 本工具会联网上传数据吗？</b></summary>
<p>完全离线运行于本机回环地址（<code>127.0.0.1</code>），零第三方外部依赖，不发起任何外网请求，详见 <a href="./SECURITY.md">SECURITY.md</a>。</p>
</details>

---

## 授权协议

本项目基于 **[个人免费使用与非商业授权协议](./LICENSE)** 发布（Copyright © 2026 [RogueAI2077](https://github.com/RogueAI2077)）。欢迎个人开发者免费使用、Star 支持或提交词条改进 PR；严禁任何形式的商业售卖与付费捆绑。

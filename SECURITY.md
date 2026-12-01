# Security Policy / 安全策略说明

## Design Principles / 安全设计原则

**Antigravity-i18n** (formerly `Antigravity-ZH`) is engineered to be transparent, auditable, and strictly local:

1. **Zero Third-Party Dependencies**: Built exclusively on Node.js (`>=22.0.0`) standard built-in modules (`node:fs`, `node:path`, `node:http`, `node:crypto`). No external `npm` packages are downloaded or executed, eliminating supply-chain risk.
2. **Non-Invasive Architecture**: Never unpacks, modifies, or re-signs `app.asar` or application binaries. Official code signatures, macOS notarization, and built-in auto-updates remain intact.
3. **Zero External Network Traffic**: Connects solely to the local loopback interface (`127.0.0.1`) via standard Chrome DevTools Protocol to apply DOM text localization in memory. No user prompts, tokens, credentials, or telemetry ever leave your machine.
4. **Code & User Data Isolation**: Editor surfaces (`.monaco-editor`), terminal buffers (`.xterm`), Markdown code blocks, user conversation titles, and local `localhost` development servers are strictly excluded from DOM text replacement and kept strictly LTR even in RTL locales (`ar`, `fa`).

## Reporting an Issue / 问题反馈

If you discover a security or privacy concern, please open an issue at:
https://github.com/RogueAI2077/Antigravity-i18n/issues

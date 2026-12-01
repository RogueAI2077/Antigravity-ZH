# Contributing to Antigravity-i18n

Thank you for helping make Google Antigravity accessible to developers in every language!

## Ways to Contribute

1. **Refine translations in any of the 21 bundled locales** (`locales/<locale>/`)
2. **Add newly introduced Antigravity UI strings** discovered via `node ./bin/agzh.mjs scan`
3. **Add a new language** (e.g., Swedish, Czech, Greek, Bengali, Hebrew, etc.)
4. **Improve developer terminology rules** in `locales/glossary.json`

## Dictionary Structure

Each locale lives under `locales/<locale-id>/` with 5 modular JSON files:

| File | Scope |
| :--- | :--- |
| `meta.json` | Control labels, 80+ dynamic regex templates, punctuation (`period`, `spanSeparator`), and `dir` (`ltr` / `rtl`) |
| `navigation.json` | Sidebar headers, menus, tabs, and navigation labels |
| `settings.json` | Settings pages, preferences, permissions, and keybindings |
| `chat.json` | Chat composer, reasoning states, Git/Worktree, and terminal labels |
| `ecosystems.json` | Built-in skills, Marketplace plugin descriptions, and MCP controls |

## Quality Rules (Enforced by CI)

Before opening a Pull Request, please run our automated checks locally:

```bash
npm run validate
npm test
npm run doctor
```

Every PR must pass:
- **100% key parity** with the baseline modules (`navigation`, `settings`, `chat`, `ecosystems`, and `meta.json`)
- **100% placeholder parity**: keep tokens such as `{n}`, `{span}`, `{name}`, `{a}`, `{b}`, `{q}`, `{target}` intact
- **Preserved product & technical anchors**: keep `Antigravity`, `Google`, `MCP`, `GitHub`, `VS Code`, `SSH`, `WSL`, `JSON` accurate
- **Zero external dependencies**: core runtime and host scripts must stay pure Node.js `>= 22.0.0` standard library

## Adding a New Language

1. Add the locale metadata entry to `locales/manifest.json` (include `id`, `label`, `englishName`, `shortLabel`, `dir`, `region`).
2. Add locale aliases to `LOCALE_ALIASES` in `src/core/bundle.mjs`.
3. Create `locales/<id>/{meta,navigation,settings,chat,ecosystems}.json`.
4. Add terminology mappings (if needed) to `locales/glossary.json`.
5. Run `npm run validate && npm test` and open a PR!

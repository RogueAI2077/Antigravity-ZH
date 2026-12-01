<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Nederlands taalpakket en 21 talen voor Google Antigravity 2.x (zonder app.asar aanpassing)**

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
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.pt-BR.md">Português (BR)</a> ·
  <a href="./README.fr.md">Français</a> ·
  <a href="./README.de.md">Deutsch</a> ·
  <a href="./README.ru.md">Русский</a> ·
  <a href="./README.it.md">Italiano</a> ·
  <a href="./README.pl.md">Polski</a> ·
  <b>Nederlands</b> ·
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
> **Onofficieel communityproject**: `Antigravity-i18n` is een onafhankelijke open-sourcetool voor Google Antigravity en is niet gelieerd aan of gesponsord door Google LLC.  
> **Gratis voor persoonlijk gebruik**: Vrij te gebruiken voor persoonlijke, educatieve en niet-commerciële doeleinden; commerciële verkoop is niet toegestaan (zie [LICENSE](../LICENSE)).

## Belangrijkste kenmerken

- **100% niet-invasief**: Raakt nooit `app.asar` of ondertekende binaries aan; macOS-codeondertekening, systeemrechten en automatische updates voor `v2.36.0` en `v2.x` blijven intact.
- **21 talen + direct herstel naar Engels**: 2.653 gevalideerde UI-strings en 80+ dynamische regex-sjablonen per taal (55.713 items in totaal), plus verliesvrij terugschakelen naar het originele Engels.
- **Lichtgewicht (~268 KB) & razendsnel**: Bij het opstarten wordt alleen de actieve taal geladen; overige talen streamen op aanvraag in `~5ms` via lokale CDP (`Runtime.addBinding`).
- **Native RTL voor Arabisch (`ar`) & Perzisch (`fa`)**: Volledige rechts-naar-links-indeling met strikte `LTR`-isolatie voor code-editors, terminals, bestandspaden en URL's.
- **Ontwikkelaarsterminologie-modus**: Houd kernbegrippen als `Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact` en `Hook` desgewenst in het Engels.
- **Doorzoekbare capsule & native instellingen**: Wissel direct tussen 22 talen via de zwevende Shadow DOM-capsule of het keuzemenu in de Appearance Settings.
- **Geen externe npm-dependencies**: Gebouwd op uitsluitend Node.js `>= 22.0.0`; draait 100% offline en lokaal via `127.0.0.1`.

## Live voorbeelden

| Doorzoekbare 22-talige Shadow DOM-capsule | Native RTL-indeling met strikte LTR-code-isolatie |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="460" alt="Doorzoekbare 22-talige zwevende capsule" /> | <img src="./assets/preview-ar-rtl.png" width="460" alt="Arabische RTL-interface met LTR-code-isolatie" /> |

## Snel aan de slag

Vereist Google Antigravity (`v2.36.0` / `v2.x`), macOS 13.0+ of Windows 10/11 en Node.js `>= 22.0.0` (wordt indien nodig automatisch draagbaar gedownload).

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n

# macOS: automatische systeemtaaldetectie of direct Nederlands instellen
./install.sh
./install.sh nl
./install.sh nl --dev-terms   # Houd Agent / Subagent / Skill / MCP / Worktree / Artifact / Hook in het Engels
./uninstall.sh                # Netjes verwijderen en Engels herstellen
```

```bat
:: Windows (dubbelklik op install.cmd of gebruik de terminal; geen beheerdersrechten vereist)
.\install.cmd -Lang nl
.\uninstall.cmd
```

## Sneltoetsen, CLI & eigen aanpassingen

| Actie | macOS | Windows |
| :--- | :---: | :---: |
| Wissel `Actieve taal ⇄ Origineel Engels` | `⌥⇧L` | `Alt+Shift+L` |
| Toon / verberg de zwevende taalcapsule | `⌥⇧B` | `Alt+Shift+B` |

```bash
node ./bin/agzh.mjs list          # Toon alle 21 ondersteunde talen
node ./bin/agzh.mjs use nl        # Schakel direct naar Nederlands
node ./bin/agzh.mjs terms on      # Schakel ontwikkelaarsterminologie-modus in
node ./bin/agzh.mjs status        # Controleer actieve taal, daemon en CDP-poorten
```

- **Eigen vertalingen (hot-reload)**: Pas specifieke UI-teksten aan onder `"nl"` in [locales/custom.user.json](../locales/custom.user.json) — wijzigingen worden direct in open vensters geladen.
- **Beveiliging, bijdragen & licentie**: Raadpleeg [SECURITY.md](../SECURITY.md), [CONTRIBUTING.md](../CONTRIBUTING.md) en de [Personal Non-Commercial Use License](../LICENSE).

Vind je **Antigravity-i18n** handig? Geef de repository dan een **Star** op GitHub zodat meer ontwikkelaars het project kunnen ontdekken!

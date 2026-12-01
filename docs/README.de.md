<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Deutsches Sprachpaket & 21 Sprachen für Google Antigravity 2.x (ohne app.asar-Modifikation)**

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
  <b>Deutsch</b> ·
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
> **Inoffizielles Community-Projekt**: `Antigravity-i18n` ist ein unabhängiges Open-Source-Lokalisierungstool für Google Antigravity und steht in keiner Verbindung zu Google LLC.  
> **Personal Non-Commercial License**: Kostenlos für die private, schulische und nicht-kommerzielle Nutzung; kommerzieller Weiterverkauf oder gebündelte Bezahlangebote sind untersagt (siehe [LICENSE](../LICENSE)).

## Highlights

- **100 % nicht-invasiv**: Verändert niemals `app.asar` oder signierte Binärdateien — macOS-Code-Signatur, Systemberechtigungen und automatische Updates (`v2.36.0` / `v2.x`) bleiben vollständig erhalten.
- **21 Weltsprachen + verlustfreies Englisch**: 2.653 validierte UI-Einträge + über 80 dynamische Regex-Vorlagen pro Sprache (= **55.713 Einträge gesamt**) sowie sofortige, verlustfreie Rückkehr zum englischen Original.
- **Schlank & reaktionsschnell**: Nur ~268 KB Start-Overhead; weitere Sprachen werden bei Bedarf in `~5ms` per CDP (`Runtime.addBinding`) nachgeladen.
- **Natives RTL-Layout**: Arabisch (`ar`) und Persisch (`fa`) mit strikter `LTR`-Isolation für Code-Editoren, Dateibäume und Terminals.
- **Entwickler-Terminologiemodus**: Behält etablierte Fachbegriffe (`Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact`, `Hook`) wahlweise im englischen Original.
- **Komfortable Sprachwahl**: Durchsuchbare Shadow-DOM-Kapsel für alle 22 Sprachen sowie natives Dropdown direkt in den *Appearance Settings*.
- **Zero Dependencies**: Keine externen npm-Abhängigkeiten — reine Node.js-Standardbibliothek (`>= 22.0.0`), 100 % offline über `127.0.0.1`.

## Live-Vorschau

| Japanisch (`ja`) · Durchsuchbare 22-Sprachen-Kapsel | Arabisch (`ar`) · Natives RTL + strikte LTR-Code-Isolation |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="460" alt="Japanische Oberfläche mit durchsuchbarer 22-Sprachen-Kapsel" /> | <img src="./assets/preview-ar-rtl.png" width="460" alt="Arabische RTL-Oberfläche mit LTR-Code-Isolation" /> |

## Schnellstart (30 Sekunden)

Voraussetzungen: Google Antigravity (`v2.36.0` / `v2.x`), macOS 13+ oder Windows 10/11 sowie Node.js `>= 22.0.0` (wird bei Bedarf automatisch portabel geladen).

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n
```

**macOS:**
```bash
./install.sh                # Systemsprache automatisch erkennen
./install.sh de             # Deutsch direkt aktivieren
./install.sh de --dev-terms # Deutsch + englische Entwicklerbegriffe beibehalten
./uninstall.sh              # Rückstandslos deinstallieren & Englisch wiederherstellen
```

**Windows (CMD / PowerShell, ohne Admin-Rechte):**
```bat
.\install.cmd -Lang de
.\uninstall.cmd
```

## Tastenkürzel, CLI & eigene Anpassungen

- **Tastenkürzel**: `⌥⇧L` / `Alt+Shift+L` wechselt direkt zwischen aktiver Übersetzung und Original-Englisch; `⌥⇧B` / `Alt+Shift+B` blendet die Sprachkapsel ein oder aus.
- **CLI (`aglang` / `agzh`)**:
  ```bash
  node ./bin/agzh.mjs list       # Alle 21 Sprachen samt Eintragszahl & RTL-Status anzeigen
  node ./bin/agzh.mjs use de     # Im laufenden Betrieb auf Deutsch umschalten
  node ./bin/agzh.mjs terms on   # Entwickler-Terminologiemodus aktivieren
  node ./bin/agzh.mjs status     # Aktive Sprache, Daemon & CDP-Ports prüfen
  ```
- **Eigene Übersetzungen (Hot-Reload)**: Lege individuelle Begriffe unter `"de"` in [locales/custom.user.json](../locales/custom.user.json) ab — Änderungen greifen sofort und überstehen jedes `git pull`.

---

Beiträge und Korrekturvorschläge sind in [CONTRIBUTING.md](../CONTRIBUTING.md) willkommen; Details zur lokalen Architektur und Datensicherheit findest du in [SECURITY.md](../SECURITY.md). Wenn dir **Antigravity-i18n** im Alltag hilft, freuen wir uns über einen **Star** auf GitHub!

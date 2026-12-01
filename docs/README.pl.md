<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Polski pakiet językowy (spolszczenie) i 21 języków dla Google Antigravity 2.x**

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
  <b>Polski</b> ·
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
> **Nieoficjalny projekt społecznościowy**: `Antigravity-i18n` to niezależne narzędzie open-source do lokalizacji interfejsu Google Antigravity, niepowiązane z firmą Google LLC ani przez nią niewspierane.  
> **Licencja niekomercyjna**: bezpłatne do użytku osobistego, edukacyjnego i niekomercyjnego ([LICENSE](../LICENSE)).

## Najważniejsze możliwości

- **100% bezinwazyjności**: brak modyfikacji `app.asar` i podpisanych plików binarnych — podpis kodu w macOS, uprawnienia systemowe oraz automatyczne aktualizacje w `v2.36.0` i `v2.x` pozostają nienaruszone.
- **21 języków globalnych + powrót do angielskiego**: `2 653` zweryfikowanych wpisów UI oraz ponad `80` dynamicznych szablonów regex na każdy język (łącznie `55 713` wpisów) z natychmiastowym, bezstratnym przywróceniem wersji angielskiej.
- **Lekki start (~268 KB) i strumieniowanie w `~5ms`**: przy uruchomieniu ładowany jest tylko aktywny pakiet, a pozostałe języki trafiają na żądanie przez lokalne CDP (`Runtime.addBinding`).
- **Natywne RTL (`ar`, `fa`) z izolacją kodu**: ścisła separacja `LTR` dla edytora kodu, terminala, ścieżek i bloków kodu.
- **Tryb terminologii deweloperskiej**: zachowuje oryginalne pojęcia angielskie (`Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact`, `Hook`).
- **Wygodne przełączanie**: pływająca kapsuła Shadow DOM z wyszukiwarką 22 języków oraz natywna lista rozwijana w ustawieniach wyglądu (Appearance Settings).
- **Zero zewnętrznych zależności npm**: czysty Node.js `>= 22.0.0`, działanie w 100% offline po `127.0.0.1` (szczegóły w [SECURITY.md](../SECURITY.md)).

## Podgląd na żywo

| Kapsuła Shadow DOM (22 języki z wyszukiwaniem) | Natywny układ RTL (`ar`) z izolacją kodu `LTR` |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="460" alt="Przełącznik kapsuły 22 języków" /> | <img src="./assets/preview-ar-rtl.png" width="460" alt="Układ RTL z izolacją kodu LTR" /> |

## Szybki start

Wymagania: Google Antigravity (`v2.36.0` / `v2.x`), macOS 13+ lub Windows 10/11 oraz Node.js `>= 22.0.0` (w razie potrzeby instalator sam pobierze przenośne środowisko Node 22).

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n
```

**macOS:**
```bash
./install.sh                # Automatyczne wykrywanie języka systemu
./install.sh pl             # Instalacja języka polskiego
./install.sh pl --dev-terms # Polski + terminologia deweloperska po angielsku
./uninstall.sh              # Czyste odinstalowanie i powrót do angielskiego
```

**Windows:**
```bat
.\install.cmd -Lang pl
.\uninstall.cmd
```

## Skróty klawiszowe, CLI i własne nadpisania

- **Skróty w aplikacji**: `⌥⇧L` / `Alt+Shift+L` (przełączanie `Polski ⇄ English`), `⌥⇧B` / `Alt+Shift+B` (pokaż/ukryj pływającą kapsułę).
- **Polecenia CLI**:
```bash
node ./bin/agzh.mjs list     # Lista 21 języków i statystyki wpisów
node ./bin/agzh.mjs use pl   # Natychmiastowe przełączenie języka na polski
node ./bin/agzh.mjs terms on # Włączenie trybu terminologii deweloperskiej
node ./bin/agzh.mjs status   # Status demona, aktywny język i porty CDP
```
- **Własne tłumaczenia (hot-reload)**: edytuj sekcję `"pl"` w [locales/custom.user.json](../locales/custom.user.json) — zmiany odświeżą się na żywo w otwartym oknie i przetrwają `git pull`.

## Współtworzenie i społeczność

Znalazłeś brakujący ciąg znaków po aktualizacji lub chcesz dopracować polskie tłumaczenie? Zajrzyj do [CONTRIBUTING.md](../CONTRIBUTING.md) i [SECURITY.md](../SECURITY.md).  
Jeśli **Antigravity-i18n** ułatwia Ci codzienną pracę, zostaw repozytorium **Star** na GitHubie — pomoże to dotrzeć do kolejnych programistów!

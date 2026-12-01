<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Українізатор та мовний пакет (21 мова) для Google Antigravity 2.x без зміни app.asar**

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
  <a href="./README.nl.md">Nederlands</a> ·
  <b>Українська</b> ·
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

> [!NOTE]
> **Неофіційний проєкт спільноти**: `Antigravity-i18n` — незалежна утиліта локалізації з відкритим кодом для Google Antigravity, яка не афілійована з Google LLC і не підтримується нею.  
> **Особиста некомерційна ліцензія**: безкоштовно для індивідуального, освітнього та некомерційного використання; комерційний перепродаж або платне розповсюдження заборонені (див. [LICENSE](../LICENSE)).

## Ключові можливості

- **100% без втручання в бінарники**: жодних змін в `app.asar` чи підписаних файлах — цифровий підпис macOS, системні дозволи та автооновлення у `v2.36.0` / `v2.x` працюють без збоїв.
- **21 мова світу + миттєвий відкат**: 2 653 перевірені рядки інтерфейсу та 80+ динамічних regex-шаблонів на мову (усього 55 713 записів) із миттєвим поверненням оригінальної англійської без втрат.
- **Легкий старт і потокове підвантаження**: початковий пакет займає лише ~268 КБ, а решта мов доставляються на вимогу за `~5ms` через локальний CDP (`Runtime.addBinding`).
- **Нативний RTL для арабської (`ar`) та перської (`fa`)**: повноцінна правобічна розмітка зі строгою `LTR`-ізоляцією редактора коду, термінала, шляхів до файлів і URL.
- **Режим термінів розробника**: дозволяє залишати англійською технічні терміни (`Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact`, `Hook`).
- **Зручний інтерфейс вибору мов**: плаваюча Shadow DOM-капсула на 22 варіанти з миттєвим пошуком та вбудований список у налаштуваннях Appearance.
- **Нуль сторонніх npm-залежностей**: чиста стандартна бібліотека Node.js `>= 22.0.0`, 100% офлайн-робота виключно через `127.0.0.1`.

## Попередній перегляд

| Японська (`ja`) · Капсула на 22 мови з пошуком | Арабська (`ar`) · Нативний RTL + LTR-ізоляція коду |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="460" alt="Прев'ю японського інтерфейсу з плаваючою капсулою вибору мов" /> | <img src="./assets/preview-ar-rtl.png" width="460" alt="Прев'ю арабського RTL-інтерфейсу зі строгою LTR-ізоляцією коду" /> |

## Швидкий старт

Потрібен Google Antigravity (`v2.36.0` / `v2.x`) і Node.js `>= 22.0.0` (якщо Node.js відсутній, інсталятор автоматично завантажить офіційну портативну збірку).

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git && cd Antigravity-i18n

# macOS: автовизначення мови ОС або вибір української (+ видалення)
./install.sh                  # автовизначення мови системи
./install.sh uk               # увімкнути український інтерфейс
./install.sh uk --dev-terms   # українська + англійські техтерміни (Agent, MCP, Hook...)
./uninstall.sh                # чисте видалення та повернення англійської
```

```bat
:: Windows (без прав адміністратора; або двічі клацніть install.cmd / uninstall.cmd)
.\install.cmd -Lang uk
.\uninstall.cmd
```

## Гарячі клавіші, CLI та власні правки

- **Гарячі клавіші**: `⌥⇧L` (`Alt+Shift+L` на Windows) — перемикання активної мови ⇄ оригінальної англійської; `⌥⇧B` (`Alt+Shift+B`) — показати або сховати плаваючу капсулу.
- **CLI (`agzh` / `aglang`)**:

```bash
node ./bin/agzh.mjs list       # список усіх 21 мови
node ./bin/agzh.mjs use uk     # перемкнути інтерфейс на українську
node ./bin/agzh.mjs terms on   # зберегти технічні терміни англійською
node ./bin/agzh.mjs status     # перевірити активну мову, фоновий процес і порти CDP
```

- **Локальні правки без втрат**: перевизначайте окремі фрази у [locales/custom.user.json](../locales/custom.user.json) (ключ `"uk"`) — зміни оновлюються гаряче у відкритому вікні й зберігаються після `git pull`.

## Внесок, безпека та підтримка

Помітили неперекладений рядок або хочете відшліфувати формулювання? Зазирніть до [CONTRIBUTING.md](../CONTRIBUTING.md) та [SECURITY.md](../SECURITY.md). Якщо **Antigravity-i18n** зробив вашу щоденну роботу зручнішою — поставте репозиторію **Star** на GitHub, щоб інші розробники теж могли його знайти!

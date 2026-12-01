<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Русификатор и языковой пакет (21 язык) для Google Antigravity 2.x без модификации app.asar**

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
  <b>Русский</b> ·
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
> **Неофициальный проект сообщества**: `Antigravity-i18n` — независимая утилита локализации интерфейса для Google Antigravity с открытым кодом, не связанная с Google LLC и не одобренная ею.  
> **Бесплатно для личного использования**: разрешено для индивидуального, учебного и некоммерческого применения; коммерческое распространение запрещено (см. [LICENSE](../LICENSE)).

## Ключевые возможности

- **100% без вмешательства в бинарные файлы**: не трогает `app.asar` и подписанные исполняемые файлы — сохраняет цифровую подпись macOS, системные разрешения и штатные автообновления в `v2.36.0` и `v2.x`.
- **21 язык + мгновенный откат на английский**: 2 653 проверенных строки интерфейса и 80+ динамических regex-шаблонов на каждую локаль (всего 55 713 записей) с возвратом к оригиналу без потерь.
- **Лёгкий старт (~268 КБ) и быстрая подгрузка**: при запуске загружается только активный язык, остальные 20 потоково передаются по запросу через локальный CDP (`Runtime.addBinding`) за `~5 мс`.
- **Нативный RTL для арабского (`ar`) и персидского (`fa`)**: полноценная правая вёрстка со строгой `LTR`-изоляцией редактора кода, терминала, путей к файлам и веток Git.
- **Режим терминов разработчика**: одним переключателем сохраняет `Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact`, `Hook` на английском.
- **Удобное переключение языков**: плавающая Shadow DOM-капсула на 22 языка с поиском и нативный выпадающий список в настройках оформления (Appearance).
- **Ноль сторонних npm-зависимостей**: только стандартная библиотека Node.js `>= 22.0.0`, работа полностью офлайн поверх `127.0.0.1`.

## Предпросмотр

| Капсула на 22 языка с поиском (`ja`) | Нативный RTL с LTR-изоляцией кода (`ar`) |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="420" alt="Плавающая капсула с поиском по 22 языкам" /> | <img src="./assets/preview-ar-rtl.png" width="420" alt="RTL-интерфейс на арабском со строгой LTR-изоляцией кода" /> |

## Быстрый старт (macOS 13+ и Windows 10/11)

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n

# macOS: автоопределение языка ОС, явный выбор локали, режим терминов и удаление
./install.sh
./install.sh ru
./install.sh ru --dev-terms
./uninstall.sh
```

```bat
:: Windows (без прав администратора; можно запустить install.cmd двойным кликом)
.\install.cmd -Lang ru
.\uninstall.cmd
```

## Горячие клавиши, CLI и свои переводы

- **Горячие клавиши**: `⌥⇧L` / `Alt+Shift+L` — переключение *Активный язык ⇄ English*; `⌥⇧B` / `Alt+Shift+B` — показать или скрыть плавающую капсулу.
- **Свои правки (Hot-Reload)**: задайте переопределения в [locales/custom.user.json](../locales/custom.user.json) в блоке `"ru"` — изменения применяются на лету и сохраняются после `git pull`.

```bash
node ./bin/agzh.mjs list           # Список всех 21 локали со счётчиками и тегами RTL
node ./bin/agzh.mjs use ru         # Переключить язык интерфейса на лету
node ./bin/agzh.mjs terms on       # Оставить ключевые термины разработчика на английском
node ./bin/agzh.mjs status         # Проверить активную локаль, фоновый сервис и порты CDP
```

## Сообщество и вклад

Нашли непереведённую строку после обновления или хотите улучшить формулировки? Загляните в [CONTRIBUTING.md](../CONTRIBUTING.md) и [SECURITY.md](../SECURITY.md). Если **Antigravity-i18n** делает вашу ежедневную работу комфортнее, поставьте репозиторию **Star** — это поможет другим разработчикам найти проект!

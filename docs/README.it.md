<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Pacchetto lingua italiano e 21 lingue per Google Antigravity 2.x (non invasivo)**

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
  <b>Italiano</b> ·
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
> **Progetto non ufficiale della community**: `Antigravity-i18n` è un'utility open source indipendente e non è affiliata, approvata né sponsorizzata da Google LLC.  
> **Uso personale gratuito**: gratuito per uso individuale, didattico e non commerciale; vietata la rivendita o distribuzione a pagamento (vedi [LICENSE](../LICENSE)).

## Perché Antigravity-i18n?

- **100% non invasivo e a prova di aggiornamenti**: non modifica mai `app.asar` né i binari firmati; preserva la firma digitale macOS, i permessi di sistema e gli aggiornamenti automatici di Google Antigravity (`v2.36.0` e `v2.x`).
- **21 lingue + ripristino istantaneo in inglese**: `2.653` voci UI validate + oltre `80` template regex dinamici per lingua (`55.713` stringhe totali), con ritorno immediato e senza perdita all'inglese originale.
- **Avvio leggero e streaming CDP in ~5 ms**: carica solo la lingua attiva all'avvio (`~268 KB`) e trasmette on-demand gli altri pacchetti via `Runtime.addBinding` su CDP locale.
- **Layout RTL nativo con isolamento LTR**: supporto completo per arabo (`ar`) e persiano (`fa`) con isolamento rigoroso `LTR` per editor di codice, terminali, percorsi file, breadcrumb e badge Git.
- **Modalità Terminologia Dev**: mantiene invariati in inglese i termini tecnici chiave (`Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact`, `Hook`).
- **Capsula flottante Shadow DOM + menu nativo**: selettore rapido ricercabile a 22 lingue e menu a tendina integrato nelle impostazioni Aspetto (Appearance).
- **Zero dipendenze npm di terze parti**: solo libreria standard Node.js (`>= 22.0.0`), 100% offline su loopback `127.0.0.1` senza alcuna telemetria (dettagli in [SECURITY.md](../SECURITY.md)).

## Anteprima dal vivo

| Capsula ricercabile a 22 lingue (Shadow DOM) | Layout RTL nativo con codice LTR isolato |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="460" alt="Capsula ricercabile a 22 lingue" /> | <img src="./assets/preview-ar-rtl.png" width="460" alt="Layout RTL arabo con isolamento LTR per il codice" /> |

## Avvio rapido (Node.js `>= 22.0.0`)

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n
```

```bash
# macOS: rilevamento automatico della lingua di sistema oppure italiano esplicito
./install.sh
./install.sh it
./install.sh it --dev-terms   # mantiene in inglese Agent, Subagent, Skill, MCP, Worktree, Artifact, Hook
./uninstall.sh                # rimozione pulita e ripristino dell'inglese originale
```

```bat
:: Windows (nessun privilegio di amministratore richiesto; puoi anche fare doppio clic su install.cmd)
.\install.cmd -Lang it
.\uninstall.cmd
```

## Scorciatoie, CLI e personalizzazione

- **Scorciatoie globali in-app**: `⌥⇧L` / `Alt+Shift+L` alterna `Lingua attiva ⇄ Inglese originale`; `⌥⇧B` / `Alt+Shift+B` mostra o nasconde la capsula flottante.
- **Comandi CLI (`aglang` / `agzh`)**:
  ```bash
  node ./bin/agzh.mjs list      # elenca tutte le 21 lingue con contatori e flag RTL
  node ./bin/agzh.mjs use it    # attiva l'italiano in tempo reale
  node ./bin/agzh.mjs terms on  # attiva la modalità terminologia sviluppatore
  node ./bin/agzh.mjs status    # verifica lingua attiva, demone e porte CDP
  ```
- **Sostituzioni personalizzate (hot-reload)**: modifica [`locales/custom.user.json`](../locales/custom.user.json) per sovrascrivere singole traduzioni sotto la chiave `"it"` senza perdere le modifiche al prossimo `git pull`.

---

Hai trovato una stringa non tradotta o vuoi migliorare una formulazione italiana? Consulta [CONTRIBUTING.md](../CONTRIBUTING.md) e [SECURITY.md](../SECURITY.md). Se **Antigravity-i18n** ti semplifica il lavoro quotidiano, lascia una **Star** su GitHub per aiutare altri sviluppatori a scoprirlo!

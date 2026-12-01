<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Pack de langue français et 21 langues pour Google Antigravity 2.x (non invasif)**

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
  <b>Français</b> ·
  <a href="./README.de.md">Deutsch</a> ·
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
> **Projet communautaire non officiel** : `Antigravity-i18n` est un utilitaire open source indépendant pour Google Antigravity, sans affiliation ni approbation de Google LLC.  
> **Usage personnel gratuit** : gratuit pour un usage individuel, éducatif et non commercial ; toute revente ou intégration payante est interdite (voir [LICENSE](../LICENSE)).

## Points forts

- **100 % non invasif** : ne modifie jamais `app.asar` ni les binaires signés — préserve la signature macOS, les autorisations système et les mises à jour automatiques (`v2.36.0` et `v2.x`).
- **21 langues + retour instantané en anglais** : 2 653 entrées d'interface validées + plus de 80 modèles regex dynamiques par langue (55 713 entrées au total) avec restauration sans perte vers l'anglais d'origine.
- **Démarrage ultra-léger (~268 Ko)** : seule la langue active est injectée au lancement ; les autres langues sont diffusées à la demande via CDP en `~5ms` (`Runtime.addBinding`).
- **RTL natif avec isolation `LTR` stricte** : prise en charge complète de l'arabe (`ar`) et du persan (`fa`) tout en gardant éditeurs de code, terminaux et chemins de fichiers strictement en `LTR`.
- **Mode Terminologie Développeur** : conserve en anglais les termes clés (`Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact`, `Hook`) pour éviter les traductions ambiguës.
- **Sélecteur intégré double accès** : capsule flottante Shadow DOM avec recherche instantanée sur 22 langues + menu déroulant natif dans les paramètres d'apparence.
- **Zéro dépendance npm tierce** : bibliothèque standard Node.js `>= 22.0.0` pure, exécution 100 % locale et hors ligne sur `127.0.0.1` (voir [SECURITY.md](../SECURITY.md)).

## Aperçu en direct

| Capsule 22 langues avec recherche (`ja`) | Interface RTL native avec code isolé en `LTR` (`ar`) |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="460" alt="Capsule flottante 22 langues avec recherche" /> | <img src="./assets/preview-ar-rtl.png" width="460" alt="Interface RTL arabe avec isolation LTR du code" /> |

## Démarrage rapide (30 secondes)

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n
```

**macOS (13.0+ · Apple Silicon & Intel)** :

```bash
./install.sh fr              # Installer en français (ou ./install.sh pour détection auto du système)
./install.sh fr --dev-terms  # Garder les termes développeur (Agent, MCP, Worktree, Hook...) en anglais
./uninstall.sh               # Désinstallation propre et retour immédiat à l'anglais
```

**Windows (10 & 11 · sans droits administrateur)** :

```bat
.\install.cmd -Lang fr       :: Installer en français (ou double-clic sur install.cmd)
.\uninstall.cmd              :: Désinstallation propre et restauration en anglais
```

## Raccourcis et ligne de commande (CLI)

| Action | macOS | Windows |
| :--- | :---: | :---: |
| Basculer `Langue active ⇄ Anglais d'origine` | `⌥⇧L` (`Option+Shift+L`) | `Alt+Shift+L` |
| Afficher / masquer la capsule flottante | `⌥⇧B` (`Option+Shift+B`) | `Alt+Shift+B` |

```bash
node ./bin/agzh.mjs list       # Lister les 21 langues disponibles et les indicateurs RTL
node ./bin/agzh.mjs use fr     # Basculer à chaud vers le français (ou en, ja, ar...)
node ./bin/agzh.mjs terms on   # Conserver les termes développeur en anglais
node ./bin/agzh.mjs status     # Vérifier la langue active, le démon et les ports CDP
```

## Surcharges, contribution et soutien

- **Surcharges personnelles (rechargement à chaud)** : modifiez [locales/custom.user.json](../locales/custom.user.json) sous la clé `"fr"` pour ajuster n'importe quel libellé sans conflit lors des `git pull`.
- **Contribuer et sécurité** : consultez [CONTRIBUTING.md](../CONTRIBUTING.md) pour proposer une amélioration linguistique et [SECURITY.md](../SECURITY.md) pour notre politique de confidentialité locale.

Si **Antigravity-i18n** améliore votre confort de travail au quotidien, pensez à laisser une **Star ⭐** sur le dépôt pour aider d'autres développeurs francophones à le découvrir !

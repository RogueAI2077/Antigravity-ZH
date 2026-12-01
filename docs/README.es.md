<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Paquete de idioma español y 21 idiomas para Google Antigravity 2.x (sin modificar app.asar)**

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
  <b>Español</b> ·
  <a href="./README.pt-BR.md">Português (BR)</a> ·
  <a href="./README.fr.md">Français</a> ·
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
> **Proyecto comunitario no oficial**: `Antigravity-i18n` es una utilidad independiente de código abierto y no está afiliada, respaldada ni patrocinada por Google LLC.
> **Licencia personal no comercial**: Gratuita para uso individual, educativo y no comercial; se prohíbe su reventa o distribución comercial (consulta [LICENSE](../LICENSE)).

## ¿Por qué elegir Antigravity-i18n?

- **100 % no invasivo**: Nunca toca `app.asar` ni binarios firmados; preserva la firma de código en macOS, los permisos del sistema y las actualizaciones automáticas en `v2.36.0` y `v2.x`.
- **21 idiomas globales**: **2,653 entradas de interfaz validadas + más de 80 plantillas regex dinámicas** por idioma (**55,713 entradas** en total) y restauración instantánea al inglés original sin pérdidas.
- **Arranque ligero (~268 KB)**: Solo inyecta el idioma activo al inicio y transmite los demás bajo demanda en `~5ms` por CDP (`Runtime.addBinding`).
- **Diseño RTL nativo**: Soporte nativo de derecha a izquierda para árabe (`ar`) y persa (`fa`) con aislamiento estricto `LTR` para código, rutas y terminales.
- **Modo de términos para desarrolladores**: Mantiene en inglés términos clave (`Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact`, `Hook`) para no perder precisión técnica.
- **Selector cómodo y nativo**: Cápsula flotante con buscador en Shadow DOM para 22 idiomas y menú desplegable nativo en *Appearance Settings*.
- **Cero dependencias npm de terceros**: Escrito con la biblioteca estándar de Node.js `>= 22.0.0` y 100 % sin conexión sobre `127.0.0.1` (ver [SECURITY.md](../SECURITY.md)).

## Vista previa en vivo

| Cápsula flotante con buscador (22 idiomas) | RTL nativo en árabe (`ar`) con aislamiento LTR |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="460" alt="Cápsula flotante buscable de 22 idiomas" /> | <img src="./assets/preview-ar-rtl.png" width="460" alt="Interfaz RTL en árabe con código LTR" /> |

## Inicio rápido (macOS y Windows)

Requisitos: Google Antigravity `v2.36.0` / `v2.x` y Node.js `>= 22.0.0` (si falta en tu equipo, el instalador descarga una versión oficial portátil automáticamente).

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n

# macOS: detección automática del idioma, español directo o con términos técnicos
./install.sh
./install.sh es
./install.sh es --dev-terms
./uninstall.sh
```

```bat
:: Windows (sin permisos de administrador): instalar en español o desinstalar
.\install.cmd -Lang es
.\uninstall.cmd
```

## Atajos, CLI y personalización

- **Atajos globales**: `⌥⇧L` / `Alt+Shift+L` (alternar idioma activo ⇄ inglés original) · `⌥⇧B` / `Alt+Shift+B` (mostrar u ocultar la cápsula flotante).
- **CLI (`aglang` / `agzh`)**:
  ```bash
  node ./bin/agzh.mjs list       # Listar los 21 idiomas disponibles
  node ./bin/agzh.mjs use es     # Cambiar al español en vivo
  node ./bin/agzh.mjs terms on   # Conservar términos técnicos en inglés
  node ./bin/agzh.mjs status     # Ver idioma activo, daemon y puertos CDP
  ```
- **Personalización con recarga en caliente**: Edita [locales/custom.user.json](../locales/custom.user.json) bajo la clave `"es"` para ajustar cualquier texto; se aplica al instante y sobrevive a `git pull`.

## Contribuir y comunidad

¿Detectaste una cadena sin traducir tras actualizar Antigravity o quieres pulir una expresión en español? Consulta [CONTRIBUTING.md](../CONTRIBUTING.md) y [SECURITY.md](../SECURITY.md).

Si **Antigravity-i18n** hace más cómodo tu flujo de trabajo diario, ¡apóyanos con una **Star** en GitHub para que más desarrolladores hispanohablantes lo encuentren!

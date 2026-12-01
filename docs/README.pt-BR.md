<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Pacote de tradução Português (Brasil) e 21 idiomas para Google Antigravity 2.x**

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
  <b>Português (BR)</b> ·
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
> **Projeto Comunitário Não Oficial**: o `Antigravity-i18n` é um utilitário independente e de código aberto, sem vínculo, patrocínio ou endosso da Google LLC.  
> **Uso Pessoal e Não Comercial**: gratuito para uso individual, educacional e não comercial; revenda ou empacotamento pago são proibidos (veja [LICENSE](../LICENSE)).

## Destaques

- **100% Não Invasivo**: nunca modifica o `app.asar` nem binários assinados, preservando a assinatura de código do macOS, permissões do sistema e atualizações automáticas nas versões `v2.36.0` e `v2.x`.
- **21 Idiomas Globais**: 2.653 entradas de interface validadas + mais de 80 templates dinâmicos com regex por idioma (**55.713 entradas no total**), com restauração instantânea e sem perdas para o inglês original.
- **Inicialização Leve (~268 KB)**: injeta apenas o idioma ativo na inicialização e carrega os demais sob demanda via streaming CDP (`Runtime.addBinding`) em `~5ms`.
- **Suporte Nativo a RTL**: layout completo da direita para a esquerda em árabe (`ar`) e persa (`fa`), com isolamento estrito em `LTR` para editores de código, terminais e caminhos de arquivo.
- **Modo de Termos Dev**: mantenha termos técnicos como `Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact` e `Hook` em inglês no meio da interface traduzida.
- **Troca Rápida na Interface**: cápsula flutuante em Shadow DOM com busca para 22 idiomas + seletor integrado diretamente nas configurações de **Appearance**.
- **Zero Dependências de Terceiros**: roda em Node.js `>= 22.0.0` puro (sem `npm install`), 100% offline via loopback local `127.0.0.1`.

## Prévia em Tempo Real

| Cápsula Flutuante com Busca (22 Idiomas) | Layout RTL Nativo + Isolamento `LTR` para Código |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="460" alt="Cápsula flutuante com busca para 22 idiomas" /> | <img src="./assets/preview-ar-rtl.png" width="460" alt="Layout RTL em árabe com código isolado em LTR" /> |

## Início Rápido

Requer **Google Antigravity** (`v2.36.0` / `v2.x`), **macOS 13.0+** ou **Windows 10/11**, e **Node.js `>= 22.0.0`** (baixado automaticamente em versão portátil se ausente).

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n
```

**macOS:**
```bash
./install.sh                    # Detecta o idioma do sistema automaticamente
./install.sh pt-BR              # Instala em Português (Brasil)
./install.sh pt-BR --dev-terms  # Mantém termos técnicos (Agent, MCP, Hook...) em inglês
./uninstall.sh                  # Desinstalação limpa e restauração para inglês
```

**Windows:**
```bat
.\install.cmd -Lang pt-BR       :: Instala em Português (Brasil) sem exigir privilégios de Admin
.\uninstall.cmd                 :: Remove o daemon e restaura a interface original
```

## Atalhos, CLI e Personalização

- **Atalhos globais**: `⌥⇧L` (macOS) / `Alt+Shift+L` (Windows) alterna `Idioma Traduzido ⇄ Inglês Original`; `⌥⇧B` (macOS) / `Alt+Shift+B` (Windows) exibe ou oculta a cápsula flutuante.
- **Comandos CLI (`aglang` / `agzh`)**:
  ```bash
  node ./bin/agzh.mjs list        # Lista os 21 idiomas e tags RTL
  node ./bin/agzh.mjs use pt-BR   # Troca o idioma ao vivo para Português (Brasil)
  node ./bin/agzh.mjs terms on    # Ativa o Modo de Termos Dev em inglês
  node ./bin/agzh.mjs status      # Verifica o idioma ativo, daemon e portas CDP
  ```
- **Sobrescritas personalizadas**: edite [locales/custom.user.json](../locales/custom.user.json) sob a chave `"pt-BR"` para ajustar qualquer texto com hot-reload automático.

## Comunidade, Segurança e Licença

- Encontrou algo sem tradução ou quer sugerir melhorias? Confira [CONTRIBUTING.md](../CONTRIBUTING.md).
- Política de execução local e zero telemetria documentada em [SECURITY.md](../SECURITY.md).
- Distribuído sob a [Licença de Uso Pessoal Não Comercial](../LICENSE). Se o **Antigravity-i18n** deixou seu fluxo de trabalho mais confortável, deixe uma **Star** no repositório para ajudar outros devs brasileiros!

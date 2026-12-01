<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Google Antigravity 2.x 한글패치 / 한국어 UI 언어 팩 (21개 언어 지원 · 비침습)**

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
  <b>한국어</b> ·
  <a href="./README.es.md">Español</a> ·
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
> **비공식 커뮤니티 프로젝트**: `Antigravity-i18n`은 Google Antigravity를 위한 독립 오픈소스 UI 로컬라이제이션 도구이며, Google LLC의 공식 제품이나 제휴·후원 프로젝트가 아닙니다.  
> **개인 비상업적 무료 라이선스**: 개인·학습·비상업적 용도로만 무료 사용이 허용되며, 상업적 재판매 및 유료 번들링은 금지됩니다([LICENSE](../LICENSE) 전문 확인).

## 주요 특징

- **100% 비침습 런타임 적용**: `app.asar`나 서명된 바이너리를 전혀 수정하지 않아 macOS 코드 서명·시스템 권한과 `v2.36.0` / `v2.x` 자동 업데이트가 손상 없이 유지됩니다.
- **21개 글로벌 언어 + 무손실 영어 복원**: 언어당 검증된 UI 항목 2,653개와 동적 정규식 템플릿 80개 이상(총 55,713개 항목)을 제공하며, 클릭 한 번으로 원본 영어로 즉시 복구됩니다.
- **초경량 기동 (`~268 KB`) & 즉시 스트리밍 (`~5ms`)**: 시작 시 활성 언어 1개만 주입하고, 나머지 언어는 필요할 때 로컬 CDP(`Runtime.addBinding`)로 `~5ms` 만에 온디맨드 로드합니다.
- **아랍어(`ar`) · 페르시아어(`fa`) 네이티브 RTL**: 완전한 우측-좌측(RTL) UI와 함께 코드 에디터·터미널·경로·브랜치 태그의 엄격한 `LTR` 격리를 보장합니다.
- **개발자 용어 원문 유지 모드**: `Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact`, `Hook` 등 핵심 개발 용어를 억지 번역 없이 영문 그대로 표시할 수 있습니다.
- **검색형 22개 언어 캡슐 & 네이티브 설정 연동**: Shadow DOM 기반 검색형 플로팅 캡슐과 Antigravity 기본 Appearance 설정 드롭다운을 모두 지원합니다.
- **외부 npm 의존성 제로**: 서드파티 패키지 없이 Node.js `>= 22.0.0` 환경에서 `127.0.0.1` 루프백만으로 100% 오프라인 동작합니다.

## 실시간 미리보기

| 일본어(`ja`) · 검색형 22개 언어 플로팅 캡슐 | 아랍어(`ar`) · 네이티브 RTL + 엄격한 LTR 코드 격리 |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="440" alt="검색형 22개 언어 Shadow DOM 캡슐 미리보기" /> | <img src="./assets/preview-ar-rtl.png" width="440" alt="아랍어 RTL 및 LTR 코드 격리 미리보기" /> |

## 빠른 시작

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n

# macOS (OS 언어 자동 감지 / 한국어 지정 / 개발자 용어 유지 / 제거)
./install.sh
./install.sh ko
./install.sh ko --dev-terms
./uninstall.sh
```

```bat
:: Windows (관리자 권한 불필요 · install.cmd 더블클릭 또는 터미널 실행)
.\install.cmd -Lang ko
.\uninstall.cmd
```

## 단축키 · CLI · 사용자 지정

- **전역 단축키**: `⌥⇧L` (macOS) / `Alt+Shift+L` (Windows)로 `한국어 ⇄ 원본 영어`를 즉시 전환하고, `⌥⇧B` / `Alt+Shift+B`로 우측 하단 22개 언어 캡슐을 표시하거나 숨길 수 있습니다.
- **CLI 제어 (`aglang` / `agzh`)**:

```bash
node ./bin/agzh.mjs list       # 21개 지원 언어 및 항목 수 확인
node ./bin/agzh.mjs use ko     # 한국어로 실시간 전환 (en 입력 시 원본 복원)
node ./bin/agzh.mjs terms on   # 개발자 용어 영문 유지 활성화 (off 로 해제)
node ./bin/agzh.mjs status     # 현재 언어, 백그라운드 데몬, CDP 포트 상태 확인
```

- **사용자 지정 번역 (핫 리로드)**: [locales/custom.user.json](../locales/custom.user.json)의 `"ko"` 항목에 원하는 번역을 추가하면 실행 중인 창에 즉시 반영되며 `git pull` 이후에도 유지됩니다.

## 보안 · 기여 · 스타

- 로컬 루프백(`127.0.0.1`) 보안 구조는 [SECURITY.md](../SECURITY.md)에서 확인할 수 있으며, 한국어 표현 다듬기나 누락 문자열 제보는 [CONTRIBUTING.md](../CONTRIBUTING.md)를 통해 언제든 환영합니다.
- **Antigravity-i18n**이 개발 워크플로에 도움이 되었다면 저장소에 **Star ⭐**를 눌러 더 많은 개발자분들과 공유해 주세요!

<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Pek Bahasa Melayu & 21 Bahasa Global untuk Google Antigravity 2.x (Tanpa Ubah app.asar)**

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
  <a href="./README.uk.md">Українська</a> ·
  <a href="./README.tr.md">Türkçe</a> ·
  <a href="./README.ar.md">العربية</a> ·
  <a href="./README.fa.md">فارسی</a> ·
  <a href="./README.hi.md">हिन्दी</a> ·
  <a href="./README.id.md">Bahasa Indonesia</a> ·
  <a href="./README.vi.md">Tiếng Việt</a> ·
  <a href="./README.th.md">ไทย</a> ·
  <b>Bahasa Melayu</b>
</p>

</div>

---

> [!NOTE]
> **Projek Komuniti Tidak Rasmi**: `Antigravity-i18n` ialah utiliti penyetempatan UI sumber terbuka yang bebas untuk Google Antigravity dan tidak bergabung dengan, disokong oleh, atau ditaja oleh Google LLC.  
> **Percuma untuk Kegunaan Peribadi**: Percuma untuk kegunaan individu, pendidikan, dan bukan komersial. Jualan semula atau penggabungan komersial adalah dilarang (lihat [LICENSE](../LICENSE)).

## Ciri Utama

- **100% Tanpa Gangguan (*Non-Invasive*)**: Tidak pernah mengubah `app.asar` atau binari bertandatangan (`Antigravity.app` / `Antigravity.exe`) — tandatangan kod macOS, kebenaran sistem, dan kemas kini automatik kekal utuh merentas **`v2.36.0`** dan **`v2.x`**.
- **21 Bahasa Global + Pemulihan Inggeris Tanpa Kehilangan**: 2,653 entri UI yang disahkan + 80+ templat regex dinamik bagi setiap bahasa (**55,713 entri keseluruhan**), dengan keupayaan kembali ke bahasa Inggeris asal serta-merta.
- **Ringan & Pantas**: Permulaan sekecil **~268 KB** dengan penstriman atas permintaan melalui Chrome DevTools Protocol (`Runtime.addBinding`) dalam masa **`~5ms`**.
- **Susun Atur RTL Asli**: Sokongan kanan-ke-kiri untuk bahasa Arab (`ar`) dan Parsi (`fa`) berserta pengasingan **`LTR`** yang ketat untuk penyunting kod, terminal, dan laluan fail.
- **Mod Istilah Pembangun (*Developer Terminology Mode*)**: Kekalkan istilah teras seperti `Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact`, dan `Hook` dalam bahasa Inggeris.
- **Kapsul 22 Bahasa & Tetapan Penampilan Asli**: Kapsul terapung Shadow DOM yang boleh dicari serta menu lungsur asli di dalam Tetapan Penampilan.
- **Sifar Kebergantungan npm Pihak Ketiga**: Berjalan sepenuhnya menggunakan **Node.js `>= 22.0.0`** secara 100% luar talian melalui `127.0.0.1` tanpa telemetri keluar.

## Pratonton Langsung

| Kapsul Shadow DOM 22 Bahasa Boleh Cari | Susun Atur RTL Arab (`ar`) + Pengasingan Kod LTR |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="460" alt="Kapsul Shadow DOM 22 Bahasa" /> | <img src="./assets/preview-ar-rtl.png" width="460" alt="Pratonton RTL Arab dengan Pengasingan LTR" /> |

## Mula Pantas

Klon repositori rasmi ini ke mesin anda:

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n
```

**macOS** (13.0+ · Apple Silicon & Intel) & **Windows** (10/11 · tanpa hak pentadbir):

```bash
# macOS: kesan bahasa OS secara automatik atau pilih Bahasa Melayu (ms)
./install.sh
./install.sh ms
./install.sh ms --dev-terms   # Kekalkan istilah pembangun dalam bahasa Inggeris
./uninstall.sh                # Nyahpasang bersih & pulihkan bahasa Inggeris
```

```bat
:: Windows: pasang Bahasa Melayu atau nyahpasang bersih
.\install.cmd -Lang ms
.\uninstall.cmd
```

## Pintasan, CLI & Penyesuaian

- **Pintasan Papan Kekunci**: `⌥⇧L` / `Alt+Shift+L` untuk menukar `Bahasa Aktif ⇄ Bahasa Inggeris Asal`; `⌥⇧B` / `Alt+Shift+B` untuk memaparkan atau menyembunyikan kapsul terapung.
- **Arahan CLI (`aglang` / `agzh`)**:

```bash
node ./bin/agzh.mjs list          # Senaraikan semua 21 bahasa global
node ./bin/agzh.mjs use ms        # Tukar ke Bahasa Melayu secara langsung
node ./bin/agzh.mjs terms on      # Aktifkan Mod Istilah Pembangun
node ./bin/agzh.mjs status        # Semak bahasa aktif, daemon & port CDP
```

- **Penggantian Tersuai (*Hot-Reload*)**: Sunting [locales/custom.user.json](../locales/custom.user.json) di bawah kekunci `"ms"` untuk menyesuaikan sebarang terjemahan secara langsung — perubahan kekal selamat selepas `git pull`.
- **Sumbangan & Keselamatan**: Rujuk [CONTRIBUTING.md](../CONTRIBUTING.md) untuk menyumbang terjemahan atau pelaporan pepijat, serta [SECURITY.md](../SECURITY.md) untuk butiran keselamatan luar talian.

---

Jika **Antigravity-i18n** memudahkan aliran kerja harian anda, pertimbangkan untuk memberi **Star** pada repositori ini agar lebih ramai pembangun dapat menemuinya!

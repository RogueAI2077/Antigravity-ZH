<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Paket Bahasa Indonesia & 21 Bahasa Global untuk Google Antigravity 2.x (Tanpa Patch app.asar)**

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
  <b>Bahasa Indonesia</b> ·
  <a href="./README.vi.md">Tiếng Việt</a> ·
  <a href="./README.th.md">ไทย</a> ·
  <a href="./README.ms.md">Bahasa Melayu</a>
</p>

</div>

---

> [!NOTE]
> **Proyek Komunitas Tidak Resmi**: `Antigravity-i18n` adalah utilitas lokalisasi UI independen untuk Google Antigravity dan tidak berafiliasi dengan atau disponsori oleh Google LLC.  
> **Gratis untuk Penggunaan Pribadi**: Bebas digunakan untuk keperluan pribadi, edukasi, dan non-komersial. Dilarang menjual ulang atau membundel secara komersial (lihat [LICENSE](../LICENSE)).

## Keunggulan Utama

Google Antigravity 2.x secara bawaan hanya tersedia dalam bahasa Inggris. **Antigravity-i18n** menerapkan lokalisasi *runtime* via Chrome DevTools Protocol lokal (`127.0.0.1`) tanpa memodifikasi aplikasi:

- **100% Non-Invasif**: Tidak pernah menyentuh `app.asar` atau biner bertanda tangan — menjaga *code signing* macOS, izin sistem, serta *auto-update* resmi (`v2.36.0` & `v2.x`).
- **21 Bahasa Global + Pemulihan Inggris Instan**: 2.653 entri UI tervalidasi + 80+ template regex dinamis per bahasa (**55.713 entri total**), dapat dikembalikan ke bahasa Inggris asli secara instan tanpa kehilangan data.
- **Ringan & Cepat**: Hanya **~268 KB** saat *startup* untuk bahasa aktif, sementara paket bahasa lain dimuat *on-demand* via CDP (`Runtime.addBinding`) dalam **`~5ms`**.
- **Dukungan RTL Asli (`ar` & `fa`)**: Tata letak kanan-ke-kiri untuk Arab dan Persia dengan isolasi `LTR` ketat pada editor kode, terminal, dan *file tree*.
- **Mode Istilah Developer**: Opsi sekali klik untuk mempertahankan istilah teknis (`Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact`, `Hook`) tetap dalam bahasa Inggris.
- **Kapsul Shadow DOM & Pengaturan Bawaan**: Kapsul melayang 22 bahasa dengan fitur pencarian cepat plus dropdown bahasa langsung di menu Pengaturan Tampilan (*Appearance Settings*).
- **Nol Dependensi npm**: Dibangun dengan pustaka standar Node.js (`>= 22.0.0`), berjalan **100% offline** di `127.0.0.1` tanpa telemetri keluar.

## Pratinjau Langsung

| Kapsul Pencarian 22 Bahasa (`ja`) | Tata Letak RTL Arab & Isolasi Kode LTR (`ar`) |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="460" alt="Pratinjau Kapsul Pencarian 22 Bahasa" /> | <img src="./assets/preview-ar-rtl.png" width="460" alt="Pratinjau RTL Arab dengan Isolasi LTR" /> |

## Mulai Cepat

Clone repositori, lalu jalankan skrip instalasi sesuai sistem operasi Anda (macOS 13.0+ atau Windows 10/11, Node.js `>= 22.0.0`):

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n

# macOS: deteksi otomatis bahasa OS, atau pilih Bahasa Indonesia (id)
./install.sh
./install.sh id
./install.sh id --dev-terms   # Pertahankan istilah developer dalam bahasa Inggris
./uninstall.sh                # Hapus instalasi & pulihkan UI asli
```

```bat
:: Windows (tanpa hak Admin/UAC)
.\install.cmd -Lang id
.\uninstall.cmd
```

## Pintasan, CLI & Kustomisasi

- **Pintasan Global**: `⌥⇧L` / `Alt+Shift+L` (tukar bahasa aktif ⇄ Inggris asli) · `⌥⇧B` / `Alt+Shift+B` (tampilkan/sembunyikan kapsul pencarian).
- **Kustomisasi Terjemahan (*Hot-Reload*)**: Sunting [locales/custom.user.json](../locales/custom.user.json) di bawah kunci `"id"` untuk menimpa terjemahan tertentu secara langsung tanpa tertimpa `git pull`.

```bash
node ./bin/agzh.mjs list      # Lihat daftar 21 bahasa & status RTL
node ./bin/agzh.mjs use id    # Ganti bahasa aktif ke Bahasa Indonesia
node ./bin/agzh.mjs terms on  # Aktifkan Mode Istilah Developer
node ./bin/agzh.mjs status    # Cek bahasa aktif, daemon, dan port CDP
```

## Kontribusi, Keamanan & Dukungan

Menemukan teks yang belum diterjemahkan atau ingin menyempurnakan terjemahan Bahasa Indonesia? Baca panduan di [CONTRIBUTING.md](../CONTRIBUTING.md), tinjau kebijakan keamanan lokal kami di [SECURITY.md](../SECURITY.md), dan lihat lisensi di [LICENSE](../LICENSE).

Jika **Antigravity-i18n** membantu alur kerja harian Anda, jangan lupa berikan **Star** pada repositori ini agar lebih banyak developer dapat menemukannya!

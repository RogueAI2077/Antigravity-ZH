<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Google Antigravity 2.x Türkçe Dil Paketi / Türkçe Yama ve 21 Dil Desteği**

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
  <b>Türkçe</b> ·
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
> **Resmî Olmayan Topluluk Projesi**: `Antigravity-i18n`, Google Antigravity için geliştirilmiş bağımsız ve açık kaynaklı bir arayüz yerelleştirme aracıdır; Google LLC ile herhangi bir bağı, onayı veya sponsorluğu yoktur.  
> **Kişisel Kullanım İçin Ücretsizdir**: Bireysel, eğitim amaçlı ve ticari olmayan kullanım tamamen ücretsizdir. Ticari yeniden satış veya ücretli paketleme yasaktır (bkz. [LICENSE](../LICENSE)).

## Öne Çıkan Özellikler

- **%100 Müdahalesiz Mimari**: `app.asar` dosyasına veya imzalı ikili dosyalara kesinlikle dokunmaz; macOS kod imzalamasını, sistem izinlerini ve `v2.36.0` / `v2.x` sürümlerindeki otomatik güncellemeleri bozmaz.
- **21 Küresel Dil ve Kayıpsız İngilizceye Dönüş**: Dil başına doğrulanmış 2.653 arayüz öğesi + 80'den fazla dinamik regex şablonu (toplam 55.713 kayıt) sunar; tek tuşla anında orijinal İngilizceye döner.
- **Hafif Başlangıç ve Anlık Akış**: Başlangıçta yalnızca etkin dil (~268 KB) yüklenir; diğer diller `Runtime.addBinding` ile yerel CDP üzerinden isteğe bağlı olarak `~5ms` içinde aktarılır.
- **Yerel RTL Desteği (`ar` ve `fa`)**: Arapça (`ar`) ve Farsça (`fa`) için yerel sağdan sola (RTL) düzeni sağlarken kod düzenleyici ve terminal alanlarını katı `LTR` izolasyonu ile korur.
- **Geliştirici Terimleri Modu**: `Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact` ve `Hook` gibi temel geliştirici terimlerini tek tıkla İngilizce bırakır.
- **Aranabilir Kapsül ve Yerel Ayarlar Menüsü**: Shadow DOM yalıtımlı 22 dilli aranabilir yüzen kapsül ve Antigravity Görünüm Ayarları (Appearance Settings) içinde yerel dil açılır menüsü sunar.
- **Sıfır Üçüncü Taraf Bağımlılık**: Yalnızca Node.js `>= 22.0.0` gerektirir; harici npm paketi olmadan `127.0.0.1` üzerinde %100 çevrimdışı çalışır.

## Canlı Önizleme

| Japonca (`ja`) · 22 Dilli Aranabilir Kapsül | Arapça (`ar`) · Yerel RTL + Katı LTR Kod İzolasyonu |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="460" alt="22 Dilli Aranabilir Kapsül Önizlemesi" /> | <img src="./assets/preview-ar-rtl.png" width="460" alt="Arapça RTL ve Katı LTR Kod İzolasyonu Önizlemesi" /> |

## Hızlı Kurulum

**Gereksinimler:** Google Antigravity (`v2.36.0` / `v2.x`), macOS 13.0+ veya Windows 10/11, Node.js `>= 22.0.0` (kurulu değilse taşınabilir resmî Node 22 otomatik indirilir).

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n

# macOS
./install.sh tr               # Türkçe dil paketiyle kurulum
./install.sh                  # Sistem dilini otomatik algılar
./install.sh tr --dev-terms   # Teknik terimleri (Agent, MCP vb.) İngilizce korur
./uninstall.sh                # Arka plan izleyiciyi kaldırır ve İngilizceye döndürür
```

```bat
:: Windows (Yönetici izni gerektirmez)
.\install.cmd -Lang tr
.\uninstall.cmd
```

## Kısayollar, CLI ve Özelleştirme

- **Global Kısayollar**: `⌥⇧L` (macOS) / `Alt+Shift+L` (Windows) ile `Türkçe ⇄ Orijinal İngilizce` geçişi · `⌥⇧B` / `Alt+Shift+B` ile sağ alt dil kapsülünü göster/gizle.
- **Özel Çeviri Geçersiz Kılma (Hot-Reload)**: [locales/custom.user.json](../locales/custom.user.json) dosyasına `"tr"` anahtarı altında kendi karşılıklarınızı ekleyin; değişiklikler açık pencerelere anında uygulanır ve `git pull` sonrasında korunur.

```bash
node ./bin/agzh.mjs list       # 21 dilin tamamını, kayıt sayılarını ve RTL etiketlerini listeler
node ./bin/agzh.mjs use tr     # Etkin pencereyi canlı olarak Türkçe yapar
node ./bin/agzh.mjs terms on   # Geliştirici terimleri modunu açar (kapatmak için: off)
node ./bin/agzh.mjs status     # Etkin dili, servis durumunu ve CDP portlarını kontrol eder
```

## Katkı, Güvenlik ve Topluluk

Eksik bir ifade yakaladınız veya Türkçe çevirileri iyileştirmek mi istiyorsunuz? Katkı rehberi için [CONTRIBUTING.md](../CONTRIBUTING.md), gizlilik ve yerel çalışma modeli için [SECURITY.md](../SECURITY.md) dosyalarına göz atabilirsiniz.

**Antigravity-i18n** günlük geliştirme akışınızı daha konforlu hâle getirdiyse, dünyanın dört bir yanındaki geliştiricilerin projeyi keşfetmesi için depoya bir **Star ⭐** verebilirsiniz!

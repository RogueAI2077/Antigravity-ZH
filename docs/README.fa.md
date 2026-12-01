<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**فارسیساز رابط کاربری Google Antigravity 2.x و بسته ۲۱ زبانه با پشتیبانی کامل از RTL**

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
  <b>فارسی</b> ·
  <a href="./README.hi.md">हिन्दी</a> ·
  <a href="./README.id.md">Bahasa Indonesia</a> ·
  <a href="./README.vi.md">Tiếng Việt</a> ·
  <a href="./README.th.md">ไทย</a> ·
  <a href="./README.ms.md">Bahasa Melayu</a>
</p>

</div>

---

> [!NOTE]
> **پروژه غیررسمی جامعه کاربران**: `Antigravity-i18n` یک ابزار متن‌باز مستقل برای بومی‌سازی رابط کاربری Google Antigravity است و هیچ وابستگی یا تأییدی از سوی Google LLC ندارد.  
> **رایگان برای استفاده شخصی**: استفاده فردی، آموزشی و غیرتجاری کاملاً رایگان است؛ فروش مجدد یا عرضه تجاری ممنوع است (جزئیات در [LICENSE](../LICENSE)).

## ویژگی‌های کلیدی

- **۱۰۰٪ غیرتهاجمی (Non-Invasive)**: هرگز به `app.asar` یا فایل‌های باینری امضاشده دست نمی‌زند؛ امضای کد macOS، مجوزهای سیستم و به‌روزرسانی‌های خودکار در نسخه‌های `v2.36.0` و `v2.x` کاملاً دست‌نخورده می‌مانند.
- **۲۱ زبان جهانی + بازگشت آنی به انگلیسی**: شامل **۲٬۶۵۳** کلید اعتبارسنجی‌شده رابط کاربری و بیش از **۸۰** الگوی Regex پویا برای هر زبان (در مجموع **۵۵٬۷۱۳** ورودی) همراه با بازگشت بی‌درنگ و بدون افت به انگلیسی اصلی.
- **سبک و فوق‌سریع**: سربار شروع تنها **~۲۶۸ کیلوبایت** و بارگذاری درخواستی سایر زبان‌ها از طریق CDP (`Runtime.addBinding`) در حدود **`~5ms`**.
- **چیدمان بومی RTL برای فارسی (`fa`) و عربی (`ar`)**: پشتیبانی کامل از راست‌به‌چپ بومی با ایزوله‌سازی سخت‌گیرانه **`LTR`** برای ویرایشگر کد، ترمینال، مسیر فایل‌ها، بلوک‌های کد و برچسب‌های Git.
- **حالت اصطلاحات برنامه‌نویسی (`Dev Terms`)**: امکان نگه داشتن واژگان تخصصی (`Agent`، `Subagent`، `Skill`، `MCP`، `Worktree`، `Artifact`، `Hook`) به زبان انگلیسی در کنار رابط فارسی.
- **کپسول شناور ۲۲ زبانه (Shadow DOM) + منوی بومی تنظیمات**: کپسول قابل‌جستجو در گوشه صفحه و همگام‌سازی‌شده با منوی انتخاب زبان در تنظیمات ظاهری (Appearance Settings).
- **بدون وابستگی خارجی npm**: مبتنی بر کتابخانه استاندارد **Node.js `>= 22.0.0`** و اجرای **۱۰۰٪ آفلاین** فقط روی `127.0.0.1` بدون هیچ تله‌متری یا ارتباط اینترنتی.

## پیش‌نمایش زنده

| راست‌به‌چپ بومی (`ar` / `fa`) با ایزوله‌سازی `LTR` کد | کپسول شناور ۲۲ زبانه با جستجو (`ja`) |
| :---: | :---: |
| <img src="./assets/preview-ar-rtl.png" width="460" alt="Arabic and Persian Native RTL with LTR Code Isolation" /> | <img src="./assets/preview-ja-capsule.png" width="460" alt="Searchable 22-Language Floating Capsule" /> |

## نصب و راه‌اندازی سریع

پیش‌نیاز: **Node.js `>= 22.0.0`** (در صورت نصب نبودن، اسکریپت نصب به‌صورت خودکار نسخه رسمی پرتابل را دریافت می‌کند).

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n
```

**macOS:**
```bash
./install.sh                  # تشخیص خودکار زبان سیستم‌عامل
./install.sh fa               # نصب و فعال‌سازی زبان فارسی (RTL)
./install.sh fa --dev-terms   # فارسی + حفظ اصطلاحات فنی انگلیسی
./uninstall.sh                # حذف کامل و بازگشت به انگلیسی اصلی
```

**Windows (بدون نیاز به دسترسی Admin):**
```bat
.\install.cmd -Lang fa        :: نصب و فعال‌سازی زبان فارسی (RTL)
.\uninstall.cmd               :: حذف کامل و بازگشت به انگلیسی
```

## میان‌برها، CLI و بازنویسی شخصی

- **تغییر لحظه‌ای `زبان فارسی ⇄ انگلیسی اصلی`**: `⌥⇧L` در macOS و `Alt+Shift+L` در Windows
- **نمایش / مخفی‌سازی کپسول شناور ۲۲ زبانه**: `⌥⇧B` در macOS و `Alt+Shift+B` در Windows

```bash
node ./bin/agzh.mjs list      # فهرست تمام ۲۱ زبان و برچسب‌های RTL
node ./bin/agzh.mjs use fa    # تغییر زنده زبان رابط کاربری به فارسی
node ./bin/agzh.mjs terms on  # فعال‌سازی حالت اصطلاحات برنامه‌نویسی
node ./bin/agzh.mjs status    # بررسی وضعیت سرویس، زبان فعال و پورت‌های CDP
```

برای شخصی‌سازی هر عبارت، فایل [`locales/custom.user.json`](../locales/custom.user.json) را زیر کلید `"fa"` ویرایش کنید تا تغییرات به‌صورت آنی (Hot-Reload) روی پنجره‌های باز اعمال شوند و در `git pull` باقی بمانند.

## مشارکت، امنیت و مجوز

برای گزارش عبارات جاافتاده یا بهبود ترجمه فارسی به [`CONTRIBUTING.md`](../CONTRIBUTING.md) و برای بررسی جزئیات امنیتی و اجرای آفلاین به [`SECURITY.md`](../SECURITY.md) مراجعه کنید. انتشار تحت [`LICENSE`](../LICENSE) (استفاده شخصی غیرتجاری).

اگر **Antigravity-i18n** تجربه کار شما با Antigravity را بهتر کرد، با دادن یک **Star ⭐** به مخزن از پروژه حمایت کنید!

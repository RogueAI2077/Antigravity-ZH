<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**تعريب واجهة Google Antigravity 2.x وحزمة 21 لغة مع دعم أصلي للاتجاه RTL**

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
  <b>العربية</b> ·
  <a href="./README.fa.md">فارسی</a> ·
  <a href="./README.hi.md">हिन्दी</a> ·
  <a href="./README.id.md">Bahasa Indonesia</a> ·
  <a href="./README.vi.md">Tiếng Việt</a> ·
  <a href="./README.th.md">ไทย</a> ·
  <a href="./README.ms.md">Bahasa Melayu</a>
</p>

</div>

<div dir="rtl">

> [!NOTE]
> **مشروع مجتمعي غير رسمي**: أداة `Antigravity-i18n` مشروع مستقل ومفتوح المصدر لتعريب واجهة Google Antigravity، ولا يتبع لشركة Google LLC ولا يحظى برعايتها أو اعتمادها.  
> **رخصة الاستخدام الشخصي غير التجاري**: مجاني للاستخدام الفردي والتعليمي وغير التجاري فقط؛ يُحظر إعادة البيع أو التضمين التجاري (راجع [LICENSE](../LICENSE)).

## أبرز المميزات

- **تدخّل صفري 100% (Non-Invasive)**: لا يعدّل ملف `app.asar` ولا الملفات التنفيذية الموقّعة؛ يحافظ على التوقيع الرقمي في macOS وصلاحيات النظام والتحديثات التلقائية عبر `v2.36.0` و`v2.x`.
- **21 لغة عالمية + استعادة الإنجليزية فورًا**: تضم كل لغة **2,653** عبارة واجهة مُدقّقة وأكثر من **80** قالب تعبير نمطي (Regex) ديناميكي (بإجمالي **55,713** عبارة)، مع استعادة الإنجليزية الأصلية فورًا دون أي أثر.
- **إقلاع خفيف وتبديل لحظي**: يحمّل عند بدء التشغيل اللغة النشطة فقط (~268 KB)، بينما تُبث اللغات الـ 20 الأخرى عند الطلب عبر بروتوكول CDP (`Runtime.addBinding`) خلال `~5ms`.
- **دعم RTL أصلي للعربية (`ar`) والفارسية (`fa`)**: واجهة متكاملة من اليمين إلى اليسار مع عزل صارم باتجاه `LTR` لمحررات الأكواد والطرفية (`.monaco-editor`، `.xterm`، شجرة الملفات، ومسارات النظام).
- **وضع مصطلحات المطورين**: إبقاء المصطلحات التقنية (`Agent`، `Subagent`، `Skill`، `MCP`، `Worktree`، `Artifact`، `Hook`) بالإنجليزية لوضوح القراءة البرمجية.
- **كبسولة لغات عائمة وقائمة إعدادات أصلية**: كبسولة عائمة بتقنية Shadow DOM قابلة للبحث تضم 22 لغة، إضافةً إلى قائمة منسدلة مدمجة في إعدادات المظهر (Appearance).
- **بلا تبعيات npm خارجية**: يعمل على Node.js `>= 22.0.0` (أو ينزّل نسخة محمولة تلقائيًا) محليًا بنسبة 100% عبر `127.0.0.1` دون اتصال خارجي.

## معاينة حية

| العربية (`ar`) · واجهة RTL أصلية مع عزل LTR للأكواد | اليابانية (`ja`) · كبسولة البحث لـ 22 لغة |
| :---: | :---: |
| <img src="./assets/preview-ar-rtl.png" width="460" alt="معاينة الواجهة العربية RTL مع عزل الأكواد LTR" /> | <img src="./assets/preview-ja-capsule.png" width="460" alt="معاينة كبسولة اللغات الـ 22" /> |

## البدء السريع

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n

# macOS: كشف لغة النظام تلقائيًا أو تفعيل العربية (RTL)
./install.sh
./install.sh ar
./install.sh ar --dev-terms   # تفعيل العربية مع إبقاء مصطلحات المطورين بالإنجليزية
./uninstall.sh                # إزالة نظيفة واستعادة الإنجليزية الأصلية
```

```bat
:: Windows (لا يتطلب صلاحيات مسؤول، أو انقر مرتين على install.cmd)
.\install.cmd -Lang ar
.\uninstall.cmd
```

## الاختصارات، سطر الأوامر والتخصيص

- **الاختصارات العامة**: `⌥⇧L` / `Alt+Shift+L` للتبديل السريع بين اللغة النشطة والإنجليزية · `⌥⇧B` / `Alt+Shift+B` لإظهار أو إخفاء الكبسولة العائمة.
- **أوامر CLI (`aglang` / `agzh`)**:

```bash
node ./bin/agzh.mjs list      # عرض اللغات الـ 21 مع عدد العبارات ووسوم RTL
node ./bin/agzh.mjs use ar    # التبديل الفوري إلى العربية (أو en / fa / zh-CN ...)
node ./bin/agzh.mjs terms on  # تفعيل وضع مصطلحات المطورين (off للإيقاف)
node ./bin/agzh.mjs status    # فحص اللغة النشطة والخدمة الخلفية ومنافذ CDP
```

- **تخصيصات المستخدم (Hot-Reload)**: عدّل ملف [locales/custom.user.json](../locales/custom.user.json) لتخصيص أي عبارة تحت المفتاح `"ar"`؛ تُحدَّث النوافذ المفتوحة لحظيًا وتبقى تعديلاتك محفوظة بعد `git pull`.
- **المساهمة والأمان**: نرحب بمساهماتكم عبر [CONTRIBUTING.md](../CONTRIBUTING.md)، ويمكنكم مراجعة تفاصيل العمل المحلي في [SECURITY.md](../SECURITY.md).

إذا وفّر لك **Antigravity-i18n** تجربة برمجة مريحة بلغتك الأم، ادعم المشروع بوضع نجمة (**Star**) على GitHub ليستفيد منه المزيد من المطورين!

</div>

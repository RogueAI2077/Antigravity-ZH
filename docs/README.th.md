<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**ชุดภาษาไทยและ 21 ภาษาสำหรับ Google Antigravity 2.x (ไม่แก้ไฟล์ app.asar)**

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
  <b>ไทย</b> ·
  <a href="./README.ms.md">Bahasa Melayu</a>
</p>

</div>

---

> [!NOTE]
> **โปรเจกต์ชุมชนอย่างไม่เป็นทางการ**: `Antigravity-i18n` เป็นเครื่องมือโอเพนซอร์สอิสระสำหรับแปล UI ของ Google Antigravity และไม่มีส่วนเกี่ยวข้องหรือได้รับการรับรองจาก Google LLC  
> **ใช้งานฟรีสำหรับบุคคลทั่วไป**: เปิดให้ใช้งานฟรีสำหรับบุคคลทั่วไป การศึกษา และวัตถุประสงค์ที่ไม่ใช่เชิงพาณิชย์ ห้ามนำไปจำหน่ายต่อหรือผูกขายเชิงพาณิชย์ (ดูรายละเอียดใน [LICENSE](../LICENSE))

## จุดเด่นหลัก

- **ไม่แก้ไฟล์โปรแกรม 100%**: ทำงานผ่าน Chrome DevTools Protocol (`127.0.0.1`) โดยไม่แตะต้อง `app.asar` หรือไบนารีที่เซ็นรับรองไว้ รักษา macOS Code Signing, สิทธิ์ระบบ และอัปเดตอัตโนมัติใน `v2.36.0` / `v2.x` ได้สมบูรณ์
- **รองรับ 21 ภาษาทั่วโลก + กู้คืนภาษาอังกฤษทันที**: ครอบคลุม 2,653 รายการ UI ที่ผ่านการตรวจสอบ + 80+ เทมเพลต Regex แบบไดนามิกต่อภาษา (รวม 55,713 รายการ) พร้อมสลับกลับภาษาอังกฤษต้นฉบับแบบไม่สูญเสียข้อมูล
- **เบาและเร็วระดับเสี้ยววินาที**: โหลดเริ่มต้นเพียง ~268 KB และสตรีมภาษาอื่นแบบ On-Demand ผ่าน CDP (`Runtime.addBinding`) ใน `~5ms`
- **รองรับ RTL แบบเนทีฟ**: จัดวางเลย์เอาต์ภาษาอาหรับ (`ar`) และเปอร์เซีย (`fa`) อัตโนมัติ พร้อมแยกส่วนโค้ดและเทอร์มินัลเป็น `LTR` อย่างเคร่งครัด
- **โหมดคงศัพท์นักพัฒนา (Developer Terminology Mode)**: เลือกคงศัพท์เทคนิคอย่าง `Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact`, `Hook` เป็นภาษาอังกฤษได้ในคลิกเดียว
- **ตัวเลือกภาษาในตัวที่ค้นหาได้**: มีแคปซูลลอย Shadow DOM สำหรับค้นหาและสลับ 22 ภาษาได้ทันที รวมถึงดรอปดาวน์ในหน้าการตั้งค่า Appearance Settings
- **ไร้ Dependency ภายนอก**: ไม่พึ่งพาแพ็กเกจ npm ใด ๆ (ใช้ Node.js `>= 22.0.0` มาตรฐานล้วน) ทำงานออฟไลน์ 100% ผ่าน `127.0.0.1`

## ตัวอย่างหน้าจอจริง

| แคปซูลลอย 22 ภาษาแบบค้นหาได้ (`ja`) | เลย์เอาต์ RTL เต็มรูปแบบ + แยกโค้ดเป็น LTR (`ar`) |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="460" alt="ตัวอย่างแคปซูลลอย 22 ภาษา" /> | <img src="./assets/preview-ar-rtl.png" width="460" alt="ตัวอย่างภาษาอาหรับ RTL พร้อมแยกโค้ด LTR" /> |

## เริ่มต้นใช้งานด่วน (macOS & Windows)

ต้องมี **Google Antigravity** (`v2.36.0` / `v2.x`) และ **Node.js** `>= 22.0.0` (หากไม่มี สคริปต์จะดาวน์โหลด Node 22 แบบพกพาให้อัตโนมัติ)

```bash
# 1. โคลนรีโพซิทอรี
git clone https://github.com/RogueAI2077/Antigravity-i18n.git && cd Antigravity-i18n

# 2. ติดตั้งบน macOS (ตรวจจับภาษาอัตโนมัติ / เลือกภาษาไทย / เปิดโหมดคงศัพท์นักพัฒนา / ถอนการติดตั้ง)
./install.sh
./install.sh th
./install.sh th --dev-terms
./uninstall.sh
```

```bat
:: ติดตั้งและถอนการติดตั้งบน Windows (ไม่ต้องใช้สิทธิ์ Admin)
.\install.cmd -Lang th
.\uninstall.cmd
```

## คีย์ลัด, CLI และการปรับแต่งคำแปล

- **คีย์ลัดในแอป**: `⌥⇧L` (macOS) / `Alt+Shift+L` (Windows) เพื่อสลับ **ภาษาที่ใช้งาน ⇄ ภาษาอังกฤษต้นฉบับ**, และ `⌥⇧B` / `Alt+Shift+B` เพื่อแสดง/ซ่อนแคปซูลลอยมุมขวาล่าง
- **แก้ไขคำแปลส่วนตัว (Hot-Reload)**: แก้ไขไฟล์ [locales/custom.user.json](../locales/custom.user.json) เพื่อให้มีผลในหน้าต่างที่เปิดอยู่ทันทีและไม่ถูกทับเมื่อ `git pull`

```bash
# คำสั่ง CLI (`aglang` / `agzh`)
node ./bin/agzh.mjs list        # แสดงรายการทั้ง 21 ภาษาและแท็ก RTL
node ./bin/agzh.mjs use th      # สลับเป็นภาษาไทยแบบเรียลไทม์
node ./bin/agzh.mjs terms on    # เปิดโหมดคงศัพท์นักพัฒนาเป็นภาษาอังกฤษ
node ./bin/agzh.mjs status      # ตรวจสอบภาษาที่ใช้งานและพอร์ต CDP
```

## ความปลอดภัย, การมีส่วนร่วม และสนับสนุน

ดูแนวทางด้านความปลอดภัยและการทำงานออฟไลน์ทั้งหมดได้ที่ [SECURITY.md](../SECURITY.md) หากพบข้อความตกหล่นหรือต้องการช่วยขัดเกลาสำนวนไทย สามารถร่วมพัฒนาได้ที่ [CONTRIBUTING.md](../CONTRIBUTING.md)

หาก **Antigravity-i18n** ช่วยให้การทำงานประจำวันของคุณลื่นไหลขึ้น อย่าลืมกด **Star** ⭐ ให้รีโพซิทอรีนี้เพื่อเป็นกำลังใจและช่วยให้ผู้พัฒนาคนอื่นค้นพบด้วยนะ!

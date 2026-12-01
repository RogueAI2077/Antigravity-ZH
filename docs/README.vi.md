<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Antigravity-i18n Banner" />

# Antigravity-i18n

**Gói ngôn ngữ Tiếng Việt (Việt hóa) & 21 ngôn ngữ cho Google Antigravity 2.x**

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
  <b>Tiếng Việt</b> ·
  <a href="./README.th.md">ไทย</a> ·
  <a href="./README.ms.md">Bahasa Melayu</a>
</p>

</div>

---

> [!NOTE]
> **Dự án cộng đồng không chính thức**: `Antigravity-i18n` là tiện ích Việt hóa / đa ngôn ngữ mã nguồn mở độc lập, không liên kết, không được tài trợ hay xác nhận bởi Google LLC.  
> **Miễn phí cho mục đích cá nhân**: Được phép sử dụng miễn phí cho cá nhân, học tập và phi thương mại; nghiêm cấm bán lại hoặc đóng gói thương mại (xem [LICENSE](../LICENSE)).

## Điểm nổi bật

- **100% không xâm lấn (Non-Invasive)**: Tuyệt đối không sửa `app.asar` hay file nhị phân đã ký — giữ nguyên chữ ký số macOS, quyền hệ thống và khả năng tự động cập nhật trên `v2.36.0` / `v2.x`.
- **21 ngôn ngữ toàn cầu + Khôi phục tiếng Anh nguyên bản**: Mỗi ngôn ngữ gồm 2.653 mục giao diện đã kiểm chuẩn + hơn 80 mẫu regex động (tổng cộng 55.713 mục), chuyển về tiếng Anh tức thì không mất dữ liệu.
- **Siêu nhẹ & Tức thời**: Chỉ nạp ~268 KB khi khởi động và truyền trực tuyến ngôn ngữ theo nhu cầu qua CDP (`Runtime.addBinding`) trong `~5ms`.
- **Hỗ trợ RTL bản địa**: Giao diện phải-sang-trái cho tiếng Ả Rập (`ar`) và Ba Tư (`fa`) với vùng cô lập `LTR` nghiêm ngặt cho code, terminal và đường dẫn tệp.
- **Chế độ Thuật ngữ Lập trình viên (Dev Terms)**: Giữ nguyên các thuật ngữ cốt lõi (`Agent`, `Subagent`, `Skill`, `MCP`, `Worktree`, `Artifact`, `Hook`) bằng tiếng Anh để dễ tra cứu kỹ thuật.
- **Viên thuốc nổi Shadow DOM & Menu cài đặt gốc**: Thanh nổi tìm kiếm 22 ngôn ngữ kèm dropdown tích hợp trực tiếp trong **Appearance Settings**.
- **Không phụ thuộc npm bên thứ ba**: Thuần thư viện chuẩn Node.js `>= 22.0.0`, chạy ngoại tuyến 100% qua loopback `127.0.0.1` (tự tải Node portable nếu máy chưa cài).

## Xem trước thực tế

| Tiếng Nhật (`ja`) · Viên thuốc nổi 22 ngôn ngữ | Tiếng Ả Rập (`ar`) · Bố cục RTL & Cô lập code LTR |
| :---: | :---: |
| <img src="./assets/preview-ja-capsule.png" width="460" alt="Japanese UI with Searchable 22-Language Capsule" /> | <img src="./assets/preview-ar-rtl.png" width="460" alt="Arabic RTL UI with LTR Code Isolation" /> |

## Cài đặt nhanh (30 giây)

Yêu cầu **Google Antigravity `v2.36.0` / `v2.x`**, **macOS 13.0+** hoặc **Windows 10/11**, và **Node.js `>= 22.0.0`**.

```bash
git clone https://github.com/RogueAI2077/Antigravity-i18n.git
cd Antigravity-i18n
```

**macOS:**
```bash
./install.sh vi              # Cài đặt Tiếng Việt trực tiếp
./install.sh                 # Tự động nhận diện ngôn ngữ hệ điều hành
./install.sh vi --dev-terms  # Việt hóa nhưng giữ nguyên thuật ngữ Dev tiếng Anh
./uninstall.sh               # Gỡ cài đặt sạch sẽ & khôi phục tiếng Anh gốc
```

**Windows (Nhấp đúp `install.cmd` hoặc chạy Terminal — không cần quyền Admin):**
```bat
.\install.cmd -Lang vi       :: Cài đặt Tiếng Việt
.\uninstall.cmd              :: Gỡ cài đặt sạch sẽ & khôi phục tiếng Anh gốc
```

## Phím tắt & Dòng lệnh (CLI)

| Thao tác | macOS | Windows |
| :--- | :---: | :---: |
| Chuyển nhanh `Ngôn ngữ hiện tại ⇄ Tiếng Anh gốc` | `⌥⇧L` | `Alt+Shift+L` |
| Ẩn / Hiện thanh nổi tìm kiếm góc dưới phải | `⌥⇧B` | `Alt+Shift+B` |

```bash
node ./bin/agzh.mjs list      # Liệt kê đủ 21 ngôn ngữ & trạng thái RTL
node ./bin/agzh.mjs use vi    # Chuyển trực tiếp sang Tiếng Việt
node ./bin/agzh.mjs terms on  # Bật chế độ giữ nguyên thuật ngữ Dev (off để tắt)
node ./bin/agzh.mjs status    # Kiểm tra ngôn ngữ đang dùng, tiến trình nền & cổng CDP
```

## Tùy chỉnh cá nhân & Cộng đồng

- **Ghi đè bản dịch riêng (Hot-Reload)**: Chỉnh sửa [locales/custom.user.json](../locales/custom.user.json) dưới khóa `"vi"` để tùy biến thuật ngữ theo ý thích — thay đổi có hiệu lực ngay và không bị mất khi `git pull`.
- **Đóng góp & Bảo mật**: Xem hướng dẫn đóng góp tại [CONTRIBUTING.md](../CONTRIBUTING.md) và chính sách bảo mật 100% cục bộ tại [SECURITY.md](../SECURITY.md).

Nếu **Antigravity-i18n** giúp trải nghiệm viết code mỗi ngày của bạn thoải mái hơn, hãy tặng repo một **Star** ⭐ để nhiều lập trình viên Việt Nam và thế giới biết đến hơn nhé!

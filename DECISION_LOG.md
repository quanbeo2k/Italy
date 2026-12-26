# DECISION LOG — CIAO ITALIA 🇮🇹

Tài liệu ghi lại toàn bộ các quyết định kỹ thuật, kiến trúc, thiết kế giao diện (UI/UX), tài nguyên hình ảnh, giọng đọc thuyết minh và phương án phát hành (publish) cho dự án **CIAO ITALIA – Khám Phá Nước Ý**, kèm lý do lựa chọn và các phương án thay thế đã cân nhắc.

---

## 1. Kiến trúc ứng dụng: Single-Page Application (React + Vite + TypeScript)

- **Lựa chọn:** React 19 + Vite 6 + TypeScript + Tailwind CSS v4 + Framer Motion.
- **Phương án thay thế đã cân nhắc:** Next.js App Router đa trang (`/history`, `/cuisine`, `/supercars`...).
- **Lý do chọn:**
  1. **Trải nghiệm thuyết trình liền mạch (Zero-reload):** Khi bật **Tour Guide Mode**, giọng đọc thuyết minh (`Web Speech API`) và trạng thái bản đồ Leaflet cần chạy liên tục xuyên suốt 17 điểm dừng. Nếu tách thành nhiều trang Next.js tải lại route, âm thanh sẽ dễ bị ngắt quãng và Leaflet phải bọc client-only phức tạp để tránh lỗi SSR hydration.
  2. **Không cần backend/database:** Toàn bộ nội dung kể chuyện, chỉ mục tìm kiếm, quiz và tọa độ bản đồ là dữ liệu tĩnh cấu trúc rõ ràng trong `src/data/`, đóng gói thành static bundle siêu nhẹ để deploy miễn phí lên GitHub Pages hoặc bất kỳ static host nào.
  3. **Tốc độ phát triển & bảo trì:** TypeScript giúp khóa chặt kiểu dữ liệu cho toàn bộ 8 chuyên mục (A–H), đảm bảo tính nhất quán giữa bản đồ, tìm kiếm và kịch bản Tour Guide.

---

## 2. Bản đồ tương tác: Leaflet + Esri World Street Map + Lớp phủ GeoJSON nội bộ

- **Lựa chọn:** Leaflet 1.9.4 sử dụng lớp nền **Esri World Street Map** kết hợp lớp vector đường biên giới nước Ý (`src/data/italyGeoJson.ts` — 2 KB).
- **Phương án thay thế đã cân nhắc:**
  - *Mapbox GL JS*: Bắt buộc tài khoản và Access Token.
  - *CartoDB Voyager (`basemaps.cartocdn.com`)*: Khi kiểm tra thực tế trả về ô bản đồ `"API KEY REQUIRED"`.
  - *OpenStreetMap (`tile.openstreetmap.org`)*: Khi giải nén gói `.zip` nộp bài và mở trực tiếp `index.html` (`file://`), trình duyệt không gửi header `Referer`, khiến máy chủ OpenStreetMap trả về ảnh lỗi **`403 Access blocked`**.
- **Lý do chọn Esri World Street Map + GeoJSON nội bộ:**
  1. Máy chủ tile Esri World Street Map cho phép tải bình thường ngay cả khi mở `index.html` trực tiếp qua `file://` sau khi giải nén file `.zip`, không cần API key và không bị chặn `403`.
  2. Lớp `ITALY_GEOJSON` nhúng sẵn bên dưới đảm bảo dù người xem mở hoàn toàn offline, bản đồ hình chiếc ủng cùng hai đảo Sicily và Sardinia vẫn hiển thị rõ nét cùng đầy đủ 10 ghim tọa độ tương tác.

---

## 3. Chế độ Hướng dẫn viên (Tour Guide Mode): Giọng Tiếng Việt MP3 đóng gói sẵn + Web Speech API

- **Lựa chọn:**
  1. **Mặc định (`🎙️ Giọng Tiếng Việt (Có sẵn)`):** Tạo sẵn 17 tệp giọng đọc tiếng Việt tự nhiên (`public/audio/voice/stop-*.mp3`) bằng `gTTS` cho toàn bộ 17 chặng hành trình, phát qua HTML5 `<audio>` kèm hỗ trợ điều chỉnh tốc độ (`0.85x–1.25x`) và tự động chuyển chặng.
  2. **Tùy chọn mở rộng:** Giữ nguyên bộ chọn giọng `Web Speech API` (`Microsoft HoaiMy / NamMinh Online`, `Google Tiếng Việt`) nếu máy người thuyết trình có sẵn gói giọng hệ thống.
- **Lý do chọn hướng này:**
  1. Thực tế kiểm tra trên nhiều trình duyệt (Safari, Firefox, trình duyệt nhúng hoặc máy chưa cài gói giọng `vi-VN`) cho thấy `window.speechSynthesis.getVoices()` thường trả về rỗng.
  2. Đóng gói sẵn 17 tệp `.mp3` (~3,1 MB tổng cộng) đảm bảo **100% người xem mở link `https://quanbeo2k.github.io/Italy/` trên máy tính hay điện thoại đều nghe được giọng hướng dẫn viên tiếng Việt ngay lập tức** mà không phải cài thêm gì.

---

## 4. Nguồn hình ảnh: 100% Ảnh chụp thật Wikimedia Commons có trích dẫn nguồn (`public/images/` + `src/data/imageSources.ts`)

- **Lựa chọn:** Thay thế toàn bộ ảnh AI ban đầu bằng **22 ảnh chụp thực tế & tư liệu lịch sử** tải từ **Wikimedia Commons / Wikipedia** (giấy phép mở Creative Commons / Public Domain), lưu cục bộ trong `public/images/` và hiển thị kèm thông tin **Tác giả + Giấy phép + Link gốc Wikimedia Commons** qua component `ImageCredit` và danh mục nguồn ở Footer.
- **Phương án thay thế đã cân nhắc:**
  - *Lấy ảnh từ `durlandphotoart.com` hoặc `istockphoto.com`*: `durlandphotoart.com` ghi rõ bản quyền thương mại *Copyright Sven Durland Photography* (bán ảnh in nghệ thuật), còn `istockphoto.com` là kho ảnh trả phí/có watermark, không được phép sao chép miễn phí.
  - *Giữ ảnh AI tạo sẵn*: Không đạt yêu cầu bài thuyết trình học đường cần ảnh thực tế có nguồn gốc rõ ràng.
- **Lý do chọn Wikimedia Commons:**
  1. Toàn bộ 22 bức ảnh đều là ảnh chụp thật (hoặc tranh chân dung lịch sử Galileo 1636 thuộc Phạm vi Công cộng) có tác giả, giấy phép CC BY / CC BY-SA / Public Domain và link kiểm chứng công khai.
  2. Lưu cục bộ trong `public/images/` kết hợp `assetUrl()` giúp ảnh tải nhanh tức thì dưới subpath `/Italy/` mà vẫn giữ trọn trích dẫn nguồn ở mỗi thẻ ảnh và ở Footer.

---

## 5. Thiết kế giao diện & Trải nghiệm (UI/UX)

- **Bảng màu Ý & Phân tách Showroom Siêu xe:**
  - Các chuyên mục văn hóa, lịch sử, ẩm thực, danh lam dùng nền trắng ngà ấm (`#FAF8F5`) kết hợp xanh lá (`#008C45`), đỏ (`#CD212A`) của quốc kỳ Ý và vàng champagne (`#C9A84C`) tạo cảm giác sang trọng, dễ đọc chữ lâu khi giảng dạy hoặc trình chiếu.
  - Riêng **Chuyên mục E (Showroom Siêu xe & Mô tô Ý)** chuyển sang nền tối Obsidian (`#0B0D10`) với thanh thông số telemetry và ánh sáng spotlight đổi theo màu từng hãng (*Ferrari, Lamborghini, Pagani, Maserati, Alfa Romeo, Ducati*) để tạo điểm nhấn thị giác mạnh như một showroom xe sang thực thụ.
- **Tìm kiếm tiếng Việt không dấu (`src/lib/search.ts`):** Chuẩn hóa chữ `đ`/`Đ` và bỏ dấu Unicode NFD để người dùng gõ `"thap nghieng"` hay `"margherita"` đều ra đúng kết quả tức thì.
- **Hộp thoại chuẩn Modern Web (`<dialog>`):** Cả Search Modal (`Ctrl+K`) và Gallery Lightbox đều dùng phần tử `<dialog>` gốc kết hợp `showModal()`, `closedby="any"` + fallback click ngoài vùng cho trình duyệt cũ, giữ nền không bị cuộn và trả focus đúng nút kích hoạt khi đóng.

---

## 6. Nền tảng Publish để chia sẻ link: GitHub Pages (`https://quanbeo2k.github.io/Italy/`)

- **Lựa chọn:** Tự động hóa build & deploy qua **GitHub Actions -> GitHub Pages** (`.github/workflows/deploy.yml`) kết hợp nhánh `gh-pages` build sẵn.
- **Phương án thay thế đã cân nhắc:**
  - *Cloudflare Tunnel (`cloudflared`)*: Chỉ tạo link tạm khi máy tính cá nhân đang bật và chạy server local; tắt máy là mất link, không phù hợp để gửi bạn bè xem tự do.
  - *Vercel / Netlify CLI*: Máy hiện chưa cài CLI và chưa đăng nhập tài khoản dịch vụ thứ ba.
- **Lý do chọn GitHub Pages:**
  1. Repository đã được host sẵn tại `https://github.com/quanbeo2k/Italy.git`, nên GitHub Pages cung cấp link công khai cố định, miễn phí, HTTPS tự động tại **`https://quanbeo2k.github.io/Italy/`**.
  2. Mỗi lần cập nhật code trên `main`, GitHub Actions tự động chạy toàn bộ unit/component test, typecheck, build với `VITE_BASE_PATH=/Italy/`, rồi đẩy trực tiếp `dist/` sang nhánh `gh-pages` để đồng bộ với cấu hình *Deploy from a branch (`gh-pages`)* của repository (tránh lỗi `actions/deploy-pages` không tương thích khi nguồn Pages đang đặt theo nhánh).

---

## 7. Âm thanh & Nhạc nền Cổ điển Ý (`public/audio/vivaldi-spring.ogg` + Web Audio API)

- **Lựa chọn:**
  1. Nhạc nền **Antonio Vivaldi – *The Four Seasons: Spring (Allegro)*** bản thu tự do trên Wikimedia Commons (lưu cục bộ tại `public/audio/vivaldi-spring.ogg`), điều khiển qua nút **Nhạc Ý** trên thanh điều hướng và tự động bật êm khi nhấn **BẮT ĐẦU HÀNH TRÌNH**.
  2. Hiệu ứng âm thanh chuyển cảnh & phản hồi Quiz (`src/lib/soundEffects.ts`) tổng hợp trực tiếp bằng **Web Audio API** (`AudioContext`), không cần tải thêm tệp rời.
- **Lý do chọn:**
  1. Vivaldi là nhà soạn nhạc Baroque vĩ đại của Venice (Ý), giai điệu *Mùa Xuân* mang không khí tươi sáng, trang trọng đúng tinh thần du lịch – văn hóa Ý và hoàn toàn miễn phí bản quyền mở.
  2. Tích hợp cơ chế **Smart Volume Ducking**: khi giọng thuyết minh Tour Guide đang đọc, nhạc nền tự động hạ nhỏ xuống mức `0.08` để không lấn át lời dẫn tiếng Việt, và nâng trở lại khi tạm dừng.
  3. Lưu tệp nhạc cục bộ thay vì phát từ trang nhạc ngoài giúp tránh lỗi CORS và đứt kết nối giữa buổi thuyết trình.


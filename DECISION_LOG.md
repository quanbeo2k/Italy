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

## 2. Bản đồ tương tác: Leaflet + OpenStreetMap (thay vì Mapbox / CartoDB)

- **Lựa chọn:** Leaflet 1.9.4 sử dụng lớp nền OpenStreetMap (`https://tile.openstreetmap.org/{z}/{x}/{y}.png`).
- **Phương án thay thế đã cân nhắc:**
  - *Mapbox GL JS*: Đẹp nhưng bắt buộc tạo tài khoản và gắn Access Token; dễ phát sinh giới hạn quota hoặc lộ key khi để public repo.
  - *CartoDB Voyager (`basemaps.cartocdn.com`)*: Thử nghiệm ban đầu nhưng khi kiểm tra thực tế trên trình duyệt (`localhost:5173`), CartoDB trả về ô bản đồ thông báo `"API KEY REQUIRED"`, làm hỏng trải nghiệm trực quan.
- **Lý do chọn OpenStreetMap + Leaflet:**
  1. Hoàn toàn miễn phí, không cần API key, phù hợp để gửi link công khai cho bạn bè và trình chiếu lớp học.
  2. Bổ sung thêm thanh nút chọn nhanh các thành phố phía trên bản đồ để hỗ trợ điều hướng bàn phím (accessibility) và xử lý `isolate z-0` để các lớp pane của Leaflet không đè lên thanh điều khiển Tour Guide Mode.

---

## 3. Chế độ Hướng dẫn viên (Tour Guide Mode): Web Speech API ưu tiên giọng Online + Teleprompter

- **Lựa chọn:** `window.speechSynthesis` với bộ lọc tự động ưu tiên giọng **Online / Natural** tiếng Việt (`Microsoft HoaiMy Online`, `Microsoft NamMinh Online` trên Edge; `Google Tiếng Việt` trên Chrome), kết hợp khung kịch bản kiểu teleprompter, nút Phát/Dừng, Tới/Lùi, chỉnh tốc độ và công tắc *Tự chuyển chặng*.
- **Phương án thay thế đã cân nhắc:**
  - *Gọi API TTS bên ngoài (OpenAI / ElevenLabs / Google Cloud TTS)*: Cần API key bí mật và trả phí; không an toàn khi nhúng trực tiếp trong ứng dụng tĩnh phía client.
  - *Dùng endpoint TTS không chính thức*: Dễ bị chặn CORS hoặc rate-limit giữa buổi thuyết trình.
- **Lý do chọn hướng này:**
  1. Trình chiếu online trên trình duyệt hiện đại (đặc biệt Microsoft Edge và Chrome) đã tích hợp sẵn các giọng neural cloud `vi-VN` tự nhiên mà không cần API key.
  2. Khi thiết bị không có giọng `vi-VN` (hoặc chưa kịp tải), cơ chế bảo vệ chống vòng lặp tự nhảy trạm sẽ giữ nguyên màn hình lời dẫn để người thuyết trình tự đọc theo kịch bản mà không bị lỗi hay trôi slide.

---

## 4. Nguồn hình ảnh: Lưu cục bộ trong `public/images/` + `assetUrl()`

- **Lựa chọn:** Lưu 18 ảnh chất lượng cao trực tiếp trong `public/images/` (kết hợp ảnh sinh chuyên đề và ảnh tư liệu chuẩn hóa từ Wikimedia Commons/Wikipedia cho *Venice, Ferrari, Maserati, Alfa Romeo, Ducati*), truy xuất qua hàm `assetUrl()` dựa trên `import.meta.env.BASE_URL`.
- **Phương án thay thế đã cân nhắc:** Gắn link URL ảnh trực tiếp từ Unsplash hoặc blog du lịch ngoài.
- **Lý do chọn:**
  1. Link ảnh ngoài thường bị hotlink protection, đổi URL hoặc chậm khi nhiều người cùng mở link. Lưu trong `public/images/` đảm bảo tỷ lệ tải thành công 100% cùng gói tĩnh.
  2. Sử dụng `assetUrl()` với `VITE_BASE_PATH=/Italy/` giúp ảnh hiển thị chính xác cả ở môi trường cục bộ (`/images/...`) lẫn khi publish dưới subpath GitHub Pages (`/Italy/images/...`).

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
  2. Mỗi lần cập nhật code trên `main`, GitHub Actions tự động chạy toàn bộ unit/component test rồi mới publish bản build mới, đảm bảo link gửi cho bạn bè luôn ổn định.

---

## 7. Âm thanh & Nhạc nền Cổ điển Ý (`public/audio/vivaldi-spring.ogg` + Web Audio API)

- **Lựa chọn:**
  1. Nhạc nền **Antonio Vivaldi – *The Four Seasons: Spring (Allegro)*** bản thu tự do trên Wikimedia Commons (lưu cục bộ tại `public/audio/vivaldi-spring.ogg`), điều khiển qua nút **Nhạc Ý** trên thanh điều hướng và tự động bật êm khi nhấn **BẮT ĐẦU HÀNH TRÌNH**.
  2. Hiệu ứng âm thanh chuyển cảnh & phản hồi Quiz (`src/lib/soundEffects.ts`) tổng hợp trực tiếp bằng **Web Audio API** (`AudioContext`), không cần tải thêm tệp rời.
- **Lý do chọn:**
  1. Vivaldi là nhà soạn nhạc Baroque vĩ đại của Venice (Ý), giai điệu *Mùa Xuân* mang không khí tươi sáng, trang trọng đúng tinh thần du lịch – văn hóa Ý và hoàn toàn miễn phí bản quyền mở.
  2. Tích hợp cơ chế **Smart Volume Ducking**: khi giọng thuyết minh Tour Guide đang đọc, nhạc nền tự động hạ nhỏ xuống mức `0.08` để không lấn át lời dẫn tiếng Việt, và nâng trở lại khi tạm dừng.
  3. Lưu tệp nhạc cục bộ thay vì phát từ trang nhạc ngoài giúp tránh lỗi CORS và đứt kết nối giữa buổi thuyết trình.


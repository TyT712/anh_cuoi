# AGENTS.md — Quy tắc làm việc cho AI

Tài liệu này định nghĩa các quy tắc bắt buộc dành cho mọi AI coding agent khi thiết kế, viết mã, chỉnh sửa hoặc kiểm thử trong repository **Thiệp Mời Đám Cưới Động** (`thiep_moi_dong`).

---

## 1. Bối cảnh & Ranh giới phạm vi (Scope Guardrails)

- **Mục tiêu dự án:** Xây dựng thiệp mời đám cưới điện tử dạng **thiệp giấy phiên bản động siêu tối giản (1–2 màn hình)** dành riêng cho **1 đám cưới duy nhất** gồm **1 Lễ Vu Quy** và **1 Lễ Thành Hôn** (khác thời gian và địa điểm), cá nhân hóa tên khách mời qua tham số URL `?to=`.
- **Luồng trải nghiệm cốt lõi:**
  1. **Màn 1:** Phong bì giấy mỹ thuật hiển thị tên khách mời và con dấu sáp.
  2. **Tương tác mở:** Chạm dấu sáp / phong bì → mở nắp 3D, rút tờ thiệp lên, đồng thời phát nhạc nền (dựa trên user gesture).
  3. **Màn 2:** Nội dung thiệp hiển thị gọn trong 1 khung hình (`100dvh`) gồm lời mời và lịch trình 2 buổi lễ (Lễ Vu Quy & Lễ Thành Hôn) kèm nút bật/tắt nhạc nền. Trên nhánh `feat/vu-quy-thanh-hon` đang cung cấp 3 route demo (`/demo-1/`, `/demo-2/`, `/demo-3/`) để so sánh phương án bố cục trước khi chốt 1 phương án duy nhất.
- **Ranh giới tuyệt đối (Strict Non-Goals):**
  - **KHÔNG** tự ý thêm tính năng ngoài yêu cầu như: RSVP, sổ lưu bút, hộp mừng cưới QR, đồng hồ đếm ngược, album ảnh dài, trang admin/tạo link nội bộ hay OG động phía server.
  - **KHÔNG** biến thiết kế thành trang landing page cuộn dài.
  - Nếu nhận thấy một ý tưởng cải tiến nằm ngoài phạm vi trên, chỉ đề xuất ngắn gọn cho người dùng — **không tự triển khai**.

---

## 2. Tech Stack & Chính sách thư viện (Zero-Runtime-Dependency)

- **Stack cố định:** `Vite` + `TypeScript` (`strict: true`) + `HTML5` + `CSS hiện đại` + `Vitest`.
- **Chính sách không cài thêm thư viện mặc định:**
  - **KHÔNG** cài framework UI (React, Vue, Svelte, Angular...), CSS framework (Tailwind, Bootstrap...) hoặc thư viện animation/tiện ích runtime (GSAP, Framer Motion, Lottie, Three.js, canvas-confetti...).
  - Luôn ưu tiên **CSS hiện đại** (CSS Custom Properties, CSS 3D Transforms, `@keyframes`, `dvh`, `clamp()`) và **Web APIs thuần** (`Web Animations API`, `URLSearchParams`, `HTMLAudioElement`).
  - Chỉ được phép cài thêm package mới sau khi giải thích rõ lý do, đánh giá ảnh hưởng kích thước bundle và **nhận được sự đồng ý rõ ràng của người dùng**.
  - Các `devDependencies` mặc định chỉ giới hạn ở bộ công cụ tối thiểu (`vite`, `typescript`, `vitest`).

---

## 3. Kiến trúc & Bảo vệ dữ liệu đám cưới

- **Tách biệt dữ liệu khỏi mã nguồn hiển thị:**
  - Toàn bộ thông tin đám cưới (tên cô dâu chú rể, tên hai họ, lời mời, ngày giờ dương/âm lịch, địa điểm, link bản đồ, lời chào mặc định, cấu hình audio) PHẢI đặt tập trung trong `src/config/wedding.ts`.
  - **CẤM** hardcode nội dung đám cưới rải rác trong `index.html`, CSS hoặc các module logic.
- **Quy tắc dữ liệu mẫu vs. dữ liệu thật:**
  - Khi chưa có thông tin thật từ người dùng, sử dụng dữ liệu mẫu (placeholder) rõ ràng, lịch sự và có ghi chú nhận biết.
  - Khi người dùng đã điền thông tin thật của cặp đôi hoặc thay thế ảnh OG/nhạc nền, AI **tuyệt đối không tự ý ghi đè, xóa, rút gọn hoặc bịa thêm thông tin cá nhân** nếu không được yêu cầu cụ thể.
- **Tổ chức module rõ ràng:**
  - `src/config/`: dữ liệu & kiểu cấu hình tĩnh.
  - `src/modules/`: các module nhỏ, tách bạch trách nhiệm (`guest.ts`, `envelope.ts`, `audio.ts`).
  - `src/styles/`: tách `tokens.css` (Design Tokens), `base.css`, `envelope.css`, `card.css`.
  - `tests/`: unit test cho các hàm logic thuần.

---

## 4. Quy ước ngôn ngữ & Git

| Hạng mục | Quy ước bắt buộc |
| --- | --- |
| Tên file & thư mục | Tiếng Anh, `kebab-case` (VD: `wedding.ts`, `envelope.css`). |
| Biến, hàm, CSS class, custom property | Tiếng Anh không dấu (`camelCase` cho JS/TS, `PascalCase` cho Type/Interface, `kebab-case` cho CSS). |
| Nội dung hiển thị trên thiệp (UI copy) | **Tiếng Việt** trang trọng, tự nhiên, đúng chính tả và dấu thanh. |
| `README.md` & `AGENTS.md` | **Tiếng Việt** rõ ràng, dễ tra cứu. |
| Comments trong code | Ngắn gọn (tiếng Anh hoặc tiếng Việt), chỉ giải thích *tại sao* (ví dụ: lý do xử lý Zalo WebView/iOS audio), không diễn giải lại dòng code hiển nhiên. |
| Commit messages | **Tiếng Anh** theo chuẩn **Conventional Commits**: `feat:`, `fix:`, `style:`, `refactor:`, `test:`, `docs:`, `chore:`. |

---

## 5. Quy tắc thiết kế & Thẩm mỹ (Editorial Paper)

- **Design Tokens:** Định nghĩa toàn bộ bảng màu (giấy kem ngà, mực chữ trầm, nhấn vàng đồng/đỏ sáp), font family, độ bo góc, đổ bóng giấy và thời lượng animation trong `src/styles/tokens.css`. Không rải màu cứng (magic hex values) tùy tiện trong các file CSS khác.
- **Hỗ trợ dấu tiếng Việt hoàn hảo:**
  - Mọi font chữ sử dụng (serif, script/viết tay, sans-serif) BẮT BUỘC phải hỗ trợ đầy đủ tập ký tự `vietnamese`.
  - Tránh dùng font đẹp ở tiếng Anh nhưng rơi fallback hoặc lệch dấu ở các chữ tiếng Việt như `ư, ơ, đ, ệ, ử, ẫ, ờ`.
- **Giữ bố cục 1–2 màn hình:**
  - Dùng `100dvh` (kèm fallback `100vh`) để tránh bị thanh địa chỉ trên iOS Safari / Zalo WebView che mất nội dung.
  - Đảm bảo không phát sinh thanh cuộn ngang (`overflow-x: hidden` có chủ đích, không che lỗi tràn chữ) và nội dung thiệp đọc thoải mái không cần cuộn dài trên màn hình `375×812`.

---

## 6. Quy tắc Chuyển động, Âm thanh & Tương thích Di động

### Mobile-first & Zalo WebView
- Thiết kế ưu tiên màn hình dọc di động (`375×812` đến `430×932`), kiểm tra kỹ khả năng hiển thị trong in-app browser của Zalo / Messenger / iOS Safari, sau đó căn chỉnh tỷ lệ hài hòa cho desktop.
- Tối ưu kích thước tài nguyên (texture giấy nhẹ bằng SVG/CSS tinh gọn thay vì ảnh PNG nặng; file nhạc nền nén vừa phải, không chặn hiển thị lần đầu).

### Hiệu năng Animation 60fps & Accessibility
- Chỉ animate các thuộc tính GPU-accelerated (`transform`, `opacity`, hạn chế `filter` nặng). **KHÔNG** animate `width`, `height`, `top`, `left`, `margin` hoặc `padding`.
- Tôn trọng `@media (prefers-reduced-motion: reduce)`: thay hiệu ứng 3D/dịch chuyển mạnh bằng chuyển trạng thái mượt/fade ngắn nhưng vẫn đảm bảo mở thiệp và xem đủ 2 mặt bình thường.
- Các điểm tương tác (mở phong bì, lật mặt thiệp, bật/tắt nhạc) PHẢI dùng thẻ `<button type="button">` ngữ nghĩa, có `aria-label` rõ ràng, hỗ trợ điều khiển bàn phím (`Enter`/`Space`) và giữ chỉ báo `focus-visible` tinh tế.

### Nhạc nền (Audio Policy)
- **Không** gọi `audio.play()` khi trang mới tải (sẽ bị iOS Safari và Zalo chặn). Chỉ kích hoạt phát nhạc bên trong trình xử lý thao tác chạm mở phong bì (user gesture).
- Luôn xử lý lỗi Promise trả về từ `audio.play().catch(...)` để ứng dụng không phát sinh lỗi console hay kẹt hiệu ứng nếu file nhạc thiếu hoặc bị chặn.
- Cung cấp nút bật/tắt nhạc dễ thấy (`aria-pressed="true|false"`).
- Lắng nghe sự kiện `visibilitychange`: tự tạm dừng nhạc khi người dùng rời tab/ẩn ứng dụng; chỉ tự phát lại khi quay về nếu trước đó người dùng đang bật nhạc.

---

## 7. Cá nhân hóa URL (`?to=`) & Bảo mật

- Chỉ đọc tham số truy vấn `to` qua `URLSearchParams`.
- **Chống XSS tuyệt đối:**
  - LUÔN hiển thị tên khách bằng `element.textContent`.
  - **CẤM** dùng `innerHTML`, `outerHTML`, `insertAdjacentHTML` hoặc nội suy chuỗi HTML với dữ liệu lấy từ URL.
- **Chuẩn hóa (Sanitization) & Fallback:**
  - Tách logic xử lý thành hàm thuần (pure function) trong `src/modules/guest.ts` để dễ viết unit test.
  - Trim khoảng trắng đầu/cuối, gộp nhiều khoảng trắng liên tiếp thành 1 khoảng trắng, loại bỏ ký tự điều khiển ẩn.
  - Giới hạn độ dài tối đa hợp lý (mặc định `80` ký tự) để tránh phá vỡ bố cục phong bì/thiệp; kết hợp CSS (`clamp()`, `overflow-wrap: break-word`, `text-wrap: balance`) để tên dài (VD: *"Gia đình Anh Nguyễn Văn Minh & Chị Trần Thị Hương"*) vẫn hiển thị gọn đẹp.
  - Nếu thiếu `?to=`, chuỗi rỗng hoặc chỉ gồm khoảng trắng → trả về giá trị mặc định **`"Quý khách"`**.

---

## 8. Open Graph & Triển khai (Cloudflare Pages / Vercel)

- Duy trì bộ thẻ Open Graph tĩnh trong `index.html` (`og:type`, `og:title`, `og:description`, `og:image`, `og:url`).
- Không chuyển `og:image` thành đường dẫn tương đối nếu đã có tên miền production; giữ ghi chú rõ ràng nếu đang ở dạng placeholder trước khi deploy.
- Giữ đường dẫn gốc `/` chuẩn cho Cloudflare Pages và Vercel (không cấu hình `base` lệch trừ khi người dùng đổi sang subfolder hosting).

---

## 9. Quy trình kiểm tra bắt buộc (Verification Checklist)

Trước khi báo hoàn thành bất kỳ thay đổi mã nguồn nào, AI PHẢI thực hiện đầy đủ các bước sau (nếu mã nguồn đã được khởi tạo):

1. **Kiểm tra kiểu dữ liệu:** Chạy `npm run typecheck` (`tsc --noEmit`) — bắt buộc **0 lỗi**. Không dùng `any`, `@ts-ignore` hoặc `@ts-expect-error` để che giấu lỗi.
2. **Chạy Unit Test:** Chạy `npm run test` (`vitest run`) — toàn bộ test phải **PASS**. Bắt buộc bổ sung/cập nhật unit test khi chỉnh sửa logic trong `src/modules/guest.ts` (đặc biệt các ca: không có `?to=`, rỗng, khoảng trắng thừa, tiếng Việt có dấu, ký tự `&`, chuỗi quá dài, payload XSS như `<script>`/`<img onerror=...>`).
3. **Kiểm tra Build Production:** Chạy `npm run build` — build ra `dist/` sạch lỗi, không cảnh báo thiếu asset.
4. **Rà soát trực quan & tương tác (Visual & Functional Check):**
   - Kiểm tra trên viewport **mobile dọc (`375×812`)** và **desktop (`1440×900`)**.
   - Kiểm tra đủ 3 trường hợp URL:
     - `/` (fallback `"Quý khách"`),
     - `/?to=Anh+Minh` (tên ngắn),
     - `/?to=Gia+%C4%91%C3%ACnh+Anh+Nguy%E1%BB%85n+V%C4%83n+Minh+%26+Ch%E1%BB%8B+Tr%E1%BA%A7n+Th%E1%BB%8B+H%C6%B0%C6%A1ng` (tên dài + ký tự `&`).
   - Xác minh: phong bì mở mượt → thiệp hiển thị gọn không vỡ chữ → lật qua lại 2 mặt mượt → nút nhạc bật/tắt đúng trạng thái → `prefers-reduced-motion` hoạt động đúng.
5. **Đồng bộ tài liệu:** Nếu thay đổi cấu trúc thư mục, lệnh `npm` hoặc quy ước cấu hình, phải cập nhật tương ứng vào `README.md` và `AGENTS.md`.

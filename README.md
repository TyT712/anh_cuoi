# Thiệp Mời Đám Cưới Động

Thiệp mời đám cưới điện tử phiên bản **thiệp giấy động siêu tối giản (1–2 màn hình)** dành riêng cho một cặp đôi. Dự án được xây dựng hoàn toàn bằng web tĩnh siêu nhẹ, tập trung tối đa vào cảm giác mở thiệp giấy mỹ thuật chân thực, typography tiếng Việt tinh tế, hiệu ứng chuyển cảnh mượt mà 60fps và nhạc nền êm dịu khi khách mời mở link trên điện thoại (Zalo, Messenger, trình duyệt di động).

> **Trạng thái hiện tại (`feat/vu-quy-thanh-hon`):** Hỗ trợ 2 buổi lễ khác thời gian & địa điểm (**Lễ Vu Quy** và **Lễ Thành Hôn**) trong `src/config/wedding.ts`, kèm **3 đường dẫn demo** (`/demo-1/`, `/demo-2/`, `/demo-3/`) để so sánh trực tiếp 3 phương án bố cục trước khi chốt bản cuối.

---

## Mục tiêu & Trải nghiệm cốt lõi

### Luồng trải nghiệm 1–2 màn hình
1. **Màn 1 — Phong bì giấy mỹ thuật & dấu sáp:**
   - Hiển thị phong bì giấy kem ngà có vân mịn, ghi tên khách mời được cá nhân hóa qua đường dẫn và con dấu sáp niêm phong ở trung tâm.
2. **Hành động mở thiệp (kích hoạt nhạc nền):**
   - Khách chạm vào con dấu sáp / phong bì → nắp phong bì mở 3D, rút tờ thiệp trồi lên mượt mà, đồng thời kích hoạt nhạc nền (tận dụng thao tác chạm của người dùng để hoạt động ổn định trên iOS Safari và Zalo WebView).
3. **Màn 2 — Nội dung thiệp giấy gọn trong khung hình:**
   - Toàn bộ thiệp nằm gọn trong khung màn hình (`100dvh`, không cuộn dài), hỗ trợ **lật 2 mặt 3D** gọn gàng:
     - **Mặt 1 (Lời mời):** Tên khách mời cá nhân hóa, trân trọng kính mời, thông tin hai họ (nhà trai & nhà gái), tên cô dâu & chú rể.
     - **Mặt 2 (Thông tin buổi tiệc):** Ngày giờ tổ chức (dương lịch & âm lịch), tên và địa chỉ địa điểm tổ chức (có thể kèm liên kết mở chỉ đường).
   - Nút **bật / tắt nhạc nền** chủ động, tinh tế ở góc màn hình.

### Tính năng trong phạm vi (In-scope)
- **Một phiên bản chung** cho buổi tiệc (không tách hai phiên bản Nhà Trai / Nhà Gái).
- **Cá nhân hóa tên khách qua tham số URL `?to=`** (tự động hiển thị `"Quý khách"` nếu thiếu hoặc rỗng).
- **Hiệu ứng mở phong bì, rút thiệp & lật 2 mặt 3D** mượt mà, hỗ trợ `prefers-reduced-motion`.
- **Nhạc nền có kiểm soát** (phát khi mở thiệp, bật/tắt chủ động, tự tạm dừng khi ẩn tab).
- **Open Graph (OG) tĩnh dùng chung** để hiển thị ảnh bìa và tiêu đề trang trọng khi gửi link qua Zalo / Messenger.

### Ngoài phạm vi (Non-goals)
Để giữ trọn tinh thần tối giản, nhanh hoàn thiện và tải tức thì, dự án **không** bao gồm:
- Backend, cơ sở dữ liệu hoặc hệ thống quản trị (Admin).
- Form xác nhận tham dự (RSVP), sổ lưu bút / lời chúc, hộp mừng cưới QR, đồng hồ đếm ngược hay album ảnh cuộn dài.
- Ảnh xem trước (OG) sinh động theo tên từng khách mời.

---

## Định hướng thẩm mỹ (Editorial Paper)

- **Phong cách chủ đạo:** Giấy mỹ thuật tối giản & sang trọng (*Editorial Paper*), gợi cảm giác như đang cầm một tấm thiệp giấy cao cấp.
- **Chất liệu & Bảng màu:** Nền giấy kem ngà có vân mịn nhẹ, mực chữ than trầm/nâu ấm, điểm nhấn vàng đồng (*antique gold*) hoặc đỏ trầm của con dấu sáp (*burgundy wax seal*). Toàn bộ màu sắc, font và nhịp chuyển động được quản lý qua CSS Custom Properties (Design Tokens).
- **Typography:** Kết hợp chữ **serif** thanh lịch cho tiêu đề/nội dung chính với nét **script/viết tay** tinh tế cho tên cô dâu chú rể — bắt buộc hỗ trợ đầy đủ dấu tiếng Việt.
- **Ưu tiên thiết bị:** Thiết kế **Mobile-first** (tối ưu cho màn hình dọc `375×812` – `430×932` và Zalo/Messenger WebView), đồng thời cân đối sang trọng trên máy tính.

---

## Công nghệ sử dụng (Tech Stack)

| Thành phần | Lựa chọn | Lý do |
| --- | --- | --- |
| Build tool | **Vite** | Khởi chạy nhanh, build ra web tĩnh `dist/` gọn nhẹ. |
| Ngôn ngữ | **TypeScript (`strict`)** | Kiểm soát kiểu dữ liệu chặt cho cấu hình thiệp và logic xử lý URL/trạng thái. |
| Giao diện & Hiệu ứng | **HTML5 + CSS hiện đại + Web APIs** | Không dùng framework UI nặng; tận dụng CSS 3D, Custom Properties, Web Animations API và HTML5 Audio để tải tức thì và chạy 60fps. |
| Kiểm thử | **Vitest** | Unit test gọn nhẹ cho logic parse/sanitize `?to=` chống XSS, xử lý fallback và trạng thái thiệp. |
| Triển khai | **Cloudflare Pages / Vercel** | Hosting tĩnh miễn phí, CDN nhanh tại Việt Nam, đường dẫn gốc `/` sạch sẽ. |

> Dự án theo nguyên tắc **Zero-runtime-dependency mặc định** — không cài thêm thư viện runtime khi trình duyệt đã hỗ trợ sẵn.

---

### 3 đường dẫn Demo so sánh bố cục (Lễ Vu Quy & Lễ Thành Hôn)
- **`/demo-1/` (và `/` mặc định) — Phương án 1:** Lật 2 mặt 3D + thanh **Tab `Lễ Vu Quy | Lễ Thành Hôn`** ở Mặt 2 (hỗ trợ thêm tham số tùy chọn `?tab=vu-quy` hoặc `?tab=thanh-hon`).
- **`/demo-2/` — Phương án 2:** Bộ **3 tờ thiệp rời xếp chồng** (*Lời mời* → *Lễ Vu Quy* → *Lễ Thành Hôn*), chuyển tờ bằng nút hoặc vuốt ngang.
- **`/demo-3/` — Phương án 3:** Lật 2 mặt 3D, hiển thị **song song cả 2 buổi lễ** ngay trên Mặt 2 trong cùng 1 ánh nhìn.

### Cấu trúc thư mục

```text
thiep_moi_dong/
├── index.html                  # Bản mặc định (Phương án 1)
├── demo-1/index.html           # Demo Phương án 1: 2 mặt + Tab 2 lễ
├── demo-2/index.html           # Demo Phương án 2: Bộ 3 tờ thiệp xếp chồng
├── demo-3/index.html           # Demo Phương án 3: 2 mặt + 2 lễ song song
├── public/
│   ├── favicon.svg             # Biểu tượng dấu sáp trên tab trình duyệt
│   ├── og-image.jpg            # Ảnh bìa 1200×630 hiển thị khi gửi Zalo/Messenger
│   └── audio/
│       └── bgm.mp3             # Nhạc nền nhẹ (nén tối ưu cho di động)
├── src/
│   ├── config/
│   │   └── wedding.ts          # Toàn bộ thông tin cặp đôi, hai họ, Lễ Vu Quy & Lễ Thành Hôn
│   ├── modules/
│   │   ├── guest.ts            # Đọc, làm sạch (sanitize) ?to= & ?tab=
│   │   ├── envelope.ts         # Trạng thái phong bì, lật 2 mặt, tab 2 lễ & bộ 3 tờ xếp chồng
│   │   └── audio.ts            # Quản lý phát/tắt nhạc nền & vòng đời tab
│   ├── styles/
│   │   ├── tokens.css          # Design tokens (màu giấy, chữ, font, timing)
│   │   ├── base.css            # Reset, layout 100dvh, typography & reduced-motion
│   │   ├── envelope.css        # Phong bì giấy, con dấu sáp & hiệu ứng mở nắp 3D
│   │   └── card.css            # Bố cục thẻ cho cả 3 phương án (Tab, 3 tờ, Song song)
│   └── main.ts                 # Điểm khởi chạy chung cho mọi route
├── tests/
│   ├── guest.test.ts           # Unit test cho parse/sanitize ?to= & ?tab=
│   └── envelope.test.ts        # Unit test cho trạng thái phong bì, lật mặt & bộ 3 tờ
├── tsconfig.json
├── vite.config.ts
├── package.json
├── README.md
└── AGENTS.md                   # Quy tắc làm việc cho AI Agent
```

---

## Cấu hình nội dung đám cưới

Toàn bộ nội dung hiển thị được tập trung tại **`src/config/wedding.ts`** (tách biệt khỏi giao diện và logic):
- Tên cô dâu, chú rể và lời mở đầu trang trọng.
- Thông tin hai họ (gia đình nhà trai & nhà gái).
- Ngày giờ tổ chức (dương lịch, âm lịch), tên sảnh/nhà hàng, địa chỉ và liên kết bản đồ (tùy chọn).
- Lời chào mặc định khi URL không có tên khách (`"Quý khách"`).
- Đường dẫn file nhạc nền (`public/audio/bgm.mp3`).

Ngoài ra, cần cập nhật các thẻ `<meta property="og:*">` trong `index.html` và thay ảnh bìa tại `public/og-image.jpg` (khuyến nghị `1200×630px`, dung lượng `< 300KB`) trước khi gửi thiệp chính thức.

---

## Cá nhân hóa & Tạo link mời hàng loạt

### Quy ước đường dẫn
- Link mặc định (không có tên khách → hiển thị **"Quý khách"**):
  ```text
  https://ten-mien-cua-ban.com/
  ```
- Link cá nhân hóa theo tên khách mời (dùng tham số `?to=`):
  ```text
  https://ten-mien-cua-ban.com/?to=Anh%20Minh
  https://ten-mien-cua-ban.com/?to=Gia%20%C4%91%C3%ACnh%20Anh%20Minh%20%26%20Ch%E1%BB%8B%20Lan
  ```

### Tạo link hàng loạt bằng Google Sheets / Excel
Vì trang web giữ thuần 1 trang sạch sẽ (không làm trang quản trị nội bộ), bạn có thể quản lý danh sách khách mời trên bảng tính và tạo link tự động:

Giả sử:
- Ô **`B1`** chứa đường dẫn gốc của thiệp: `https://ten-mien-cua-ban.com/`
- Cột **`A`** (từ `A2` trở đi) chứa tên khách mời (VD: `Anh Minh`, `Gia đình Chị Hương`).

**1. Công thức tạo link mời (đặt tại cột `B`, từ ô `B2`):**
- Trên **Google Sheets** hoặc **Excel (Microsoft 365 / Excel 2013+):**
  ```excel
  =$B$1 & "?to=" & ENCODEURL(TRIM(A2))
  ```

**2. Công thức tạo sẵn tin nhắn gửi Zalo (đặt tại cột `C`, từ ô `C2`):**
```excel
="Trân trọng kính mời " & TRIM(A2) & " đến chung vui cùng gia đình chúng mình. Mời " & TRIM(A2) & " xem thiệp tại đây: " & B2
```

> **Mẹo kiểm tra trước khi gửi:** Hãy dán thử 1 link vào Zalo (nhóm "Cloud của tôi") để kiểm tra ảnh preview OG, tốc độ mở phong bì, độ mượt của chữ tiếng Việt và nhạc nền trên điện thoại thật.

---

## Chạy dự án & Kiểm thử (Local Development)

Yêu cầu môi trường: **Node.js LTS (>= 20)** và **npm**.

```bash
# 1. Cài đặt dependencies
npm install

# 2. Chạy server phát triển (hot reload)
npm run dev

# 3. Kiểm tra kiểu TypeScript (strict)
npm run typecheck

# 4. Chạy unit test (Vitest)
npm run test

# 5. Build bản production (thư mục dist/)
npm run build

# 6. Xem trước bản production tại máy
npm run preview
```

---

## Triển khai (Deployment)

Dự án build ra các tệp tĩnh trong thư mục `dist/` với đường dẫn gốc `/`, tối ưu để deploy miễn phí lên **Cloudflare Pages** hoặc **Vercel**:

### Cloudflare Pages
1. Kết nối repository Git trong Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages**.
2. Cấu hình build:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Gắn tên miền riêng (nếu có) và bật HTTPS mặc định.

### Vercel
1. Nhập repository vào Vercel Dashboard (Vercel tự nhận diện Vite).
2. Xác nhận cấu hình:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

### Lưu ý quan trọng cho Open Graph (Zalo / Messenger)
- Thẻ `<meta property="og:image">` và `<meta property="og:url">` trong `index.html` **bắt buộc dùng URL đầy đủ có `https://`** (ví dụ `https://ten-mien-cua-ban.com/og-image.jpg`), không dùng đường dẫn tương đối.
- Nếu đổi ảnh `og-image.jpg` sau khi đã gửi thử, hãy thêm tham số phiên bản (VD: `og-image.jpg?v=2`) để Zalo và Facebook tải lại ảnh mới thay vì dùng bản cũ trong bộ nhớ đệm.

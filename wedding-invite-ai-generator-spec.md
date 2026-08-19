# SPEC: AI Wedding Invitation Generator

> Tài liệu kỹ thuật cho việc xây dựng tool sinh thiệp cưới online tự động từ yêu cầu văn bản.
> Nguồn tham khảo cấu trúc: ewedinvite.site, JMII Wedding, MeWedding, MeHappy, Cinelove — chỉ tham khảo bố cục/tính năng, không copy nội dung/code/asset gốc.

---

## 1. Bối cảnh & Mục tiêu

Xây dựng 1 hệ thống nhận yêu cầu tự nhiên từ khách hàng (VD: "thiệp cưới tông xanh navy, có đếm ngược, phong cách tối giản") và tự động sinh ra trang thiệp cưới online hoàn chỉnh, dựa trên:
- Bộ **component chuẩn** dùng chung nhiều mẫu (không code tay từng thiệp)
- Bộ **theme token** để biến đổi màu sắc/font/hiệu ứng mà không cần sửa layout
- **AI orchestrator** (Claude Haiku) chuyển yêu cầu tự nhiên → JSON spec đúng schema
- **Render engine** đọc JSON spec và dựng trang

Kiến trúc: AI **không** viết code/layout trực tiếp — chỉ điền dữ liệu vào schema đã định nghĩa sẵn. Điều này giữ độ ổn định của sản phẩm thương mại (tránh AI generate code tự do gây vỡ layout).

---

## 2. Cấu trúc section chuẩn (tổng hợp từ các mẫu tham khảo)

Tất cả các nền tảng thiệp cưới online tham khảo đều dùng chung 1 bộ khung gồm các section theo thứ tự sau (một số optional tùy gói/mẫu):

| # | Section | Mô tả | Bắt buộc |
|---|---------|-------|----------|
| 1 | **Hero / Cover** | Tên cô dâu chú rể, câu mở đầu (quote/lời dẫn), ảnh nền hoặc video cover, nút nhạc nền | Có |
| 2 | **Lời mời (Invitation Text)** | Câu văn mời trân trọng, có thể cá nhân hóa theo tên khách mời | Có |
| 3 | **Thông tin gia đình** | Nhà trai / nhà gái: tên cô dâu, chú rể, tên phụ huynh, địa chỉ | Có |
| 4 | **Thời gian & đếm ngược** | Ngày giờ tổ chức (âm + dương lịch), countdown timer | Có |
| 5 | **Địa điểm** | Tên địa điểm, địa chỉ, Google Map embed, nút "Xem trên Google Map" | Có |
| 6 | **Album / Gallery ảnh** | Grid ảnh cưới, có thể dạng timeline/film-strip hoặc carousel | Tùy chọn |
| 7 | **RSVP Form** | Tên khách, lời nhắn, dropdown "Sẽ tham dự / Không thể tham dự", nút gửi | Có |
| 8 | **Mừng cưới (Gift)** | Thông tin chuyển khoản (ngân hàng, số TK, chủ TK), QR code | Tùy chọn |
| 9 | **Thank You / Footer** | Lời cảm ơn, thông tin liên hệ đơn vị thiết kế, nhạc nền tiếp tục phát | Có |

Ghi chú: mẫu tốt nghiệp (từ video cậu gửi trước đó) dùng lại đúng khung này, chỉ đổi section 3 (bỏ 2 gia đình, dùng ảnh cá nhân) và thêm section "Hành trình trưởng thành" (timeline dạng film-strip) — xác nhận bộ khung này đủ tổng quát cho nhiều loại thiệp, không chỉ đám cưới.

---

## 3. Theme Token (biến thể giao diện không cần code lại)

Thay vì code cứng từng theme, tách thành các token độc lập:

```
theme_token = {
  "palette": {
    "primary": "#1B2A4A",      // màu chủ đạo (chữ tiêu đề, nút)
    "secondary": "#C9A96E",    // màu nhấn (viền, chi tiết)
    "background": "#FDFBF7",   // nền trang
    "text": "#333333"
  },
  "font": {
    "heading": "Playfair Display", // font tên cô dâu chú rể
    "body": "Inter"
  },
  "background_motif": "silk_wave" | "paper_tear" | "watercolor" | "plain" | "floral_frame",
  "corner_radius": "sharp" | "soft" | "rounded",
  "photo_frame_style": "square" | "polaroid" | "film_strip" | "arch"
}
```

Mỗi mẫu tham khảo (VD: "Mẫu Đỏ Vàng", "Mẫu Trắng Voan", "Mẫu Xanh Dương" bên ewedinvite) thực chất chỉ là 1 bộ token khác nhau áp lên cùng 1 bộ component.

---

## 4. JSON Spec Schema (giao diện trung gian giữa AI và trang web)

```json
{
  "invite_id": "string",
  "type": "wedding | graduation | birthday | event",
  "theme_token": { "...": "xem mục 3" },
  "music_url": "string | null",
  "sections": [
    {
      "type": "hero",
      "groom_name": "string",
      "bride_name": "string",
      "cover_quote": "string",
      "cover_image_url": "string"
    },
    {
      "type": "invitation_text",
      "body": "string"
    },
    {
      "type": "family_info",
      "groom_family": { "father": "string", "mother": "string", "address": "string" },
      "bride_family": { "father": "string", "mother": "string", "address": "string" }
    },
    {
      "type": "datetime",
      "event_datetime_iso": "2026-08-08T09:00:00+07:00",
      "lunar_date_text": "string",
      "show_countdown": true
    },
    {
      "type": "location",
      "venue_name": "string",
      "address": "string",
      "map_embed_url": "string",
      "map_link": "string"
    },
    {
      "type": "gallery",
      "layout": "grid | filmstrip | carousel",
      "images": ["url1", "url2"]
    },
    {
      "type": "rsvp_form",
      "guest_name_placeholder": "string",
      "message_placeholder": "string",
      "options": ["Sẽ tham dự", "Không thể tham dự"]
    },
    {
      "type": "gift",
      "bank_accounts": [
        { "owner": "string", "bank": "string", "account_number": "string" }
      ]
    },
    {
      "type": "thank_you",
      "message": "string",
      "contact_info": "string"
    }
  ]
}
```

Quy tắc validate (áp dụng khi build):
- `sections[].type` phải nằm trong whitelist cố định — AI không được tự tạo type mới.
- Field thiếu → dùng default template text, không để trống/null gây vỡ layout.
- `event_datetime_iso` bắt buộc đúng định dạng ISO 8601, validate bằng Pydantic trước khi render.

### 4.1 Ví dụ JSON hoàn chỉnh (dùng làm test fixture)

Agent dùng file JSON này làm dữ liệu mẫu đầu tiên để build và tự kiểm tra render engine — nếu trang render đúng từ file này thì coi như pipeline cơ bản đã chạy được.

```json
{
  "invite_id": "demo-001",
  "type": "wedding",
  "theme_token": {
    "palette": {
      "primary": "#1B2A4A",
      "secondary": "#C9A96E",
      "background": "#FDFBF7",
      "text": "#333333"
    },
    "font": { "heading": "Playfair Display", "body": "Inter" },
    "background_motif": "silk_wave",
    "corner_radius": "soft",
    "photo_frame_style": "polaroid"
  },
  "music_url": "/assets/music/demo-track.mp3",
  "sections": [
    {
      "type": "hero",
      "groom_name": "Minh Khang",
      "bride_name": "Thanh Trúc",
      "cover_quote": "Hôn nhân là chuyện cả đời, yêu người vừa ý, cưới người mình thương.",
      "cover_image_url": "/assets/demo/cover.jpg"
    },
    {
      "type": "invitation_text",
      "body": "Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi trong ngày trọng đại."
    },
    {
      "type": "family_info",
      "groom_family": { "father": "Nguyễn Văn A", "mother": "Trần Thị B", "address": "12 Lê Lợi, Q.1, TP.HCM" },
      "bride_family": { "father": "Phạm Văn C", "mother": "Lê Thị D", "address": "45 Nguyễn Huệ, Q.1, TP.HCM" }
    },
    {
      "type": "datetime",
      "event_datetime_iso": "2026-12-20T09:00:00+07:00",
      "lunar_date_text": "Tức ngày 12 tháng 11 năm Bính Ngọ",
      "show_countdown": true
    },
    {
      "type": "location",
      "venue_name": "The Adora Center",
      "address": "431 Hoàng Văn Thụ, Q. Tân Bình, TP.HCM",
      "map_embed_url": "https://www.google.com/maps/embed?pb=!1m14...",
      "map_link": "https://maps.app.goo.gl/example"
    },
    {
      "type": "gallery",
      "layout": "grid",
      "images": ["/assets/demo/g1.jpg", "/assets/demo/g2.jpg", "/assets/demo/g3.jpg"]
    },
    {
      "type": "rsvp_form",
      "guest_name_placeholder": "Tên của bạn",
      "message_placeholder": "Lời nhắn gửi",
      "options": ["Sẽ tham dự", "Không thể tham dự"]
    },
    {
      "type": "gift",
      "bank_accounts": [
        { "owner": "Nguyễn Minh Khang", "bank": "MBBank", "account_number": "8838683860" }
      ]
    },
    {
      "type": "thank_you",
      "message": "Sự hiện diện của quý khách là niềm hạnh phúc lớn nhất của chúng tôi.",
      "contact_info": "Liên hệ: 0900 000 000"
    }
  ]
}
```

---

## 5. AI Orchestrator — System Prompt (khung sườn)

Vai trò: nhận yêu cầu tự nhiên bằng tiếng Việt, trả về **duy nhất** JSON theo schema mục 4, không kèm giải thích, không markdown code fence.

Input mẫu: *"Thiệp cưới tông xanh navy, phong cách tối giản, có đếm ngược và bản đồ, không cần phần mừng cưới"*

Output: JSON spec với `theme_token.palette.primary = navy`, `background_motif = plain`, `sections` gồm đủ hero/invitation/family/datetime(show_countdown=true)/location(có map)/rsvp/thank_you, **bỏ** section `gift`.

Cần few-shot examples (3-5 cặp input/output mẫu) trong system prompt để AI bám schema chính xác — sẽ chuẩn bị riêng khi vào giai đoạn code.

---

## 6. Render Engine

- Input: JSON spec hợp lệ.
- Loop qua `sections[]`, với mỗi `type` gọi đúng component tương ứng (Hero, InvitationText, FamilyInfo, DateTime, Location, Gallery, RSVPForm, Gift, ThankYou).
- Component nhận `theme_token` qua context/props để tự áp màu/font/motif — không hard-code giá trị theme trong component.
- Nếu 1 section type không có trong dữ liệu → bỏ qua, không render rỗng.

### 6.1 Stack bắt buộc

Dùng lại đúng stack đang có trong `WEB_THIEP` (github.com/vnl04/WEB_THIEP) để agent không cần quyết định lại từ đầu:
- Frontend: HTML/CSS/vanilla JS thuần (không dùng framework build phức tạp như React/Vue trừ khi được yêu cầu riêng) — 1 file JS "engine" đọc JSON và render DOM.
- Backend: Flask (Python), giống `AI_THIEP` (github.com/vnl04/AI_THIEP).
- AI call: Claude Haiku qua Anthropic API, theo đúng pattern đã dùng trong Zalo OA bot của AI_THIEP.

### 6.2 Cấu trúc thư mục đề xuất

```
/project-root
  /components         # 1 file JS/CSS riêng cho mỗi loại section
    hero.js / hero.css
    invitation_text.js
    family_info.js
    datetime.js
    location.js
    gallery.js
    rsvp_form.js
    gift.js
    thank_you.js
  /engine
    render.js          # đọc JSON spec, loop sections[], gọi đúng component
    theme_loader.js     # đọc theme_token, set CSS variables lên :root
  /schema
    invite_schema.py    # Pydantic model đúng mục 4
  /server
    app.py              # Flask app
    routes_ai.py         # endpoint nhận text -> gọi Claude -> validate -> trả JSON
    prompts/
      orchestrator_system_prompt.md   # system prompt + few-shot, xem mục 5
  /fixtures
    demo-001.json        # chính là JSON ở mục 4.1, dùng để test render engine trước
  /public
    preview.html         # trang test: load 1 JSON fixture -> render thử
```

### 6.3 CSS variables bắt buộc (do theme_loader.js set lên `:root`)

```css
:root {
  --color-primary: ...;      /* theme_token.palette.primary */
  --color-secondary: ...;    /* theme_token.palette.secondary */
  --color-background: ...;   /* theme_token.palette.background */
  --color-text: ...;         /* theme_token.palette.text */
  --font-heading: ...;       /* theme_token.font.heading */
  --font-body: ...;          /* theme_token.font.body */
  --radius: ...;             /* map corner_radius: sharp=0px, soft=8px, rounded=20px */
}
```
Mỗi file CSS component chỉ được dùng các biến này để tô màu/font — không hard-code mã màu/font trong component, để đổi `theme_token` là đổi được cả giao diện.

### 6.4 Prop contract từng component (tên field khớp 100% với JSON schema mục 4)

| Component | Nhận props | Không được tự thêm field ngoài danh sách này |
|---|---|---|
| `hero.js` | `groom_name, bride_name, cover_quote, cover_image_url` | ✔ |
| `invitation_text.js` | `body` | ✔ |
| `family_info.js` | `groom_family {father, mother, address}, bride_family {father, mother, address}` | ✔ |
| `datetime.js` | `event_datetime_iso, lunar_date_text, show_countdown` | ✔ |
| `location.js` | `venue_name, address, map_embed_url, map_link` | ✔ |
| `gallery.js` | `layout, images[]` | ✔ |
| `rsvp_form.js` | `guest_name_placeholder, message_placeholder, options[]` | ✔ |
| `gift.js` | `bank_accounts[] {owner, bank, account_number}` | ✔ |
| `thank_you.js` | `message, contact_info` | ✔ |

### 6.5 Tiêu chí hoàn thành (Definition of Done) cho agent tự kiểm tra

- [ ] `public/preview.html` load `fixtures/demo-001.json` và render đủ 9 section đúng thứ tự, không lỗi console.
- [ ] Đổi `theme_token.palette.primary` trong fixture → màu chủ đạo trên trang đổi theo, không cần sửa code component.
- [ ] Xóa 1 section (VD: `gift`) khỏi fixture → trang render thiếu đúng section đó, không lỗi, không để trống khoảng trắng bất thường.
- [ ] Trang hiển thị đúng và dễ dùng ở cả 3 mốc màn hình 360px/390px/430px (xem chi tiết mục 6.6) — đây là kênh chính khách xem thiệp.
- [ ] `routes_ai.py`: gửi 1 câu yêu cầu text mẫu → nhận JSON hợp lệ theo schema, validate pass bằng Pydantic.
- [ ] Nếu Claude trả JSON thiếu field hoặc field lạ → hệ thống tự fallback về default, không crash.

### 6.6 Yêu cầu Mobile-first (BẮT BUỘC — ưu tiên cao nhất)

Hơn 90% khách xem thiệp qua link gửi trên Zalo/Facebook Messenger bằng điện thoại, và người tạo thiệp (khách hàng đặt) cũng thao tác chủ yếu trên điện thoại. Mọi component PHẢI đạt các tiêu chí sau trước khi coi là xong — không phải "responsive thêm sau":

**Viewport & layout**
- `<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">` bắt buộc trong mọi trang render.
- Thiết kế gốc theo chiều dọc 375px width (iPhone SE/mini — màn nhỏ phổ biến nhất), KHÔNG thiết kế desktop-first rồi co lại.
- Không dùng layout cột ngang (side-by-side) cho nội dung chính — mọi section xếp dọc, full-width trong khung an toàn (padding 16-24px 2 bên).
- Test bắt buộc ở 3 mốc: 360px (Android phổ thông), 390px (iPhone 12-15), 430px (iPhone Pro Max). Không cần test tablet/desktop ở giai đoạn MVP.

**Touch & tương tác**
- Mọi vùng bấm (nút, dropdown, nút nhạc) tối thiểu 44x44px — đủ để bấm bằng ngón tay, không dựa vào hover (điện thoại không có hover).
- `rsvp_form.js`: input/textarea phải có `font-size >= 16px` — nếu nhỏ hơn, Safari iOS tự động zoom vào khi focus, gây trải nghiệm giật lag.
- Dropdown "Sẽ tham dự / Không thể tham dự" dùng `<select>` native của trình duyệt, không tự custom dropdown phức tạp — native select tự tối ưu cho bàn phím mobile.
- Nút gửi RSVP đặt cách đáy màn hình đủ xa để không bị bàn phím ảo che khi đang nhập liệu.

**Hiệu năng & dữ liệu di động**
- Ảnh trong `gallery.js` và `cover_image_url` bắt buộc lazy-load (`loading="lazy"`) — khách xem qua 4G/3G, không tải hết ảnh ngay khi mở trang.
- Ảnh nén/resize trước khi đưa vào fixture, khuyến nghị định dạng WebP, không quá ~200KB/ảnh cho ảnh trong gallery.
- Nhạc nền (`music_url`) không tự động phát khi trang load (trình duyệt mobile chặn autoplay có âm thanh) — phải có nút bấm để khách chủ động bật, đúng như pattern nút play/pause đã thấy ở các mẫu tham khảo.
- Tổng thời gian trang render xong (từ khi mở link đến khi thấy hero) nên dưới 2 giây trên mạng 4G trung bình — ưu tiên critical CSS/JS nhỏ gọn, không load thư viện nặng không cần thiết.

**Chia sẻ & mở link**
- Trang phải có Open Graph tags (`og:title`, `og:description`, `og:image`) để khi khách dán link vào Zalo/Messenger/Facebook, hiện preview đẹp thay vì link trần.
- URL trang thiệp phải ngắn gọn, không chứa ký tự đặc biệt cần encode — dễ copy dán qua tin nhắn.

Tiêu chí này áp dụng cho MỌI bước ở mục 7 bên dưới — agent không được coi "xong" 1 component nếu chưa test qua ít nhất 1 trong 3 mốc màn hình ở trên bằng browser subagent (Antigravity) hoặc mô tả rõ đã test bằng cách nào (Devin).

---

## 7. Phân công nhiệm vụ: Antigravity vs Devin

Lý do phân chia: phần 1-6 cần xem trực quan liên tục (đổi CSS, xem lại trên nhiều kích thước màn hình) — hợp với browser subagent của Antigravity. Phần 7-9 là backend có input/output rõ ràng, không cần xem giao diện — giao được cho Devin chạy nền, mở PR riêng.

### 7A. Giao cho ANTIGRAVITY (agent cần trình duyệt để tự kiểm tra UI)

Thực hiện tuần tự, mỗi bước xong test ngay bằng browser subagent ở cả 3 mốc màn hình mục 6.6 trước khi qua bước kế:

1. Tạo cấu trúc thư mục đúng mục 6.2.
2. Tạo `fixtures/demo-001.json` = nguyên văn JSON ở mục 4.1.
3. Build `engine/theme_loader.js` — đọc `theme_token`, set CSS variables theo mục 6.3.
4. Build lần lượt 9 component theo bảng mục 6.4, mỗi component xong thì render thử ngay với `demo-001.json` qua `public/preview.html`, tự chụp screenshot ở 360px/390px/430px để kiểm tra.
5. Build `engine/render.js` — ghép toàn bộ 9 component lại theo `sections[]`.
6. Áp dụng đầy đủ yêu cầu mục 6.6 (viewport, touch target, lazy-load ảnh, chặn autoplay nhạc, OG tags) vào từng component đã build.
7. Kiểm tra đủ 6 tiêu chí Definition of Done ở mục 6.5, báo cáo lại bằng screenshot cho từng tiêu chí.
8. Từ `demo-001.json`, tạo thêm 4 file fixture khác chỉ đổi `theme_token` (palette/font/motif khác nhau) để có 5 mẫu demo trực quan khác nhau — render và chụp lại cả 5 ở màn hình 390px.

### 7B. Giao cho DEVIN (việc backend gọn, chạy nền, không cần xem UI)

Chỉ bắt đầu SAU KHI 7A xong (vì schema/component đã ổn định, tránh Devin code theo schema có thể còn đổi):

1. Build `schema/invite_schema.py` (Pydantic model đúng mục 4), bao gồm validate `event_datetime_iso` đúng ISO 8601 và whitelist `sections[].type`.
2. Build `server/app.py` + `server/routes_ai.py`: endpoint POST nhận text tiếng Việt → gọi Claude Haiku với system prompt mục 5 → validate bằng schema bước 1 → trả JSON, có fallback default khi field thiếu.
3. Viết 15-20 test case là câu yêu cầu tiếng Việt khác nhau (đa dạng: đổi màu, bỏ section, đổi phong cách), chạy qua endpoint, log lại case nào JSON sai schema để tinh chỉnh system prompt.
4. Mở PR riêng cho phần backend này, không đụng vào code component/engine của 7A.

---

## 8. Lưu ý bản quyền

Tài liệu này chỉ mô tả **cấu trúc/bố cục chức năng** (loại section, thứ tự, loại dữ liệu cần) rút ra từ việc quan sát nhiều nền tảng cùng ngành — đây là pattern phổ biến của cả thị trường thiệp cưới online, không phải thiết kế độc quyền của 1 trang cụ thể. Khi code, cần tự thiết kế: màu sắc cụ thể, font, ảnh minh họa, copy text, hiệu ứng chuyển động — không copy nguyên file CSS/ảnh/text gốc từ bất kỳ trang tham khảo nào.

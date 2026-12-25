# Xiangqi Asset System — Phase 2

Hệ thống đồ họa cờ tướng (Xiangqi) theo chuẩn **Neo-Oriental Minimal (Style B)**, SVG vector + CSS, chuyển đổi ngôn ngữ Chữ Hán / Tiếng Việt ở runtime.

## Danh sách file
- `xiangqi-tokens.css` — Design tokens màu sắc, kích thước, font.
- `xiangqi-pieces.svg` — Master geometry `#xq-piece-base` + 14 glyph symbols (Hán/Việt).
- `xiangqi-assets.css` — Styling bàn cờ, 4 trạng thái quân cờ và 5 overlay layers.
- `xiangqi-system.js` — Module ES tạo bàn cờ (90 giao điểm, 14 star markers), overlay, 32 quân khai cuộc.
- `demo.html` — Trang demo tương tác độc lập.

## Cách chạy `demo.html`
Vì `demo.html` dùng `<script type="module">` import `./xiangqi-system.js`, hãy chạy qua local server (tránh CORS khi mở bằng `file://`):

```bash
python3 -m http.server 8080
# Mở http://localhost:8080/demo.html
```

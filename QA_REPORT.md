# QA Report — Xiangqi Asset System Phase 2

## 1. Trạng thái kiểm thử theo môi trường
- **Đã kiểm tra cú pháp tĩnh (Python/XML):** Chưa chạy DOM/browser test vì môi trường hiện tại không có trình duyệt headless.
- **NOT TESTED:** Render thực tế trên trình duyệt di động `390 × 844 dp`, font fallback Hán/Việt trên iOS/Android WebView, hiệu năng animation `60fps`.

## 2. Checklist kỹ thuật (Static Verification)
- 14 SVG glyph definitions (`<symbol>`): Đủ 7 quân Đỏ + 7 quân Đen (Hán & Việt).
- 14 star markers: 4 vị trí Pháo (`(1,2),(7,2),(1,7),(7,7)`) + 10 vị trí Tốt.
- 90 giao điểm: `viewBox="0 0 366 406.5"`, `x = 21 + col * 40.5`, `y = 21 + row * 40.5`.
- 32 quân khai cuộc: Định nghĩa đầy đủ trong `XQ_INITIAL_SETUP`.
- Độc lập border: Tách `.xq-board-frame` ra ngoài `.xq-board-wrap` để border không làm lệch tọa độ quân.


## Patch note — Safari piece-size fix

- Updated `.xq-piece` width from a CSS `calc()` expression that relies on multiplication/division to a fixed proportional width of `10.2459%`.
- Calculation: `37.5 / 366 × 100 = 10.2459%`.
- This preserves the locked 37.5dp piece-to-board ratio while avoiding unsupported CSS math syntax in browsers.
- Scope: CSS sizing declaration only; no SVG geometry, coordinates, colors, game logic, or module structure changed.
- Browser re-test on iPhone Safari: NOT TESTED. This patch is a source-level correction and still requires visual verification.

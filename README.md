# Bói toán đéo vui

Web bốc bài tarot 1–9 lá có câu hỏi và giải nghĩa, kèm một tab bốc **tất cả** trường hợp cùng lúc để thấy lá bài không hề biết bạn hỏi gì.

**Xem trang:** https://pdk05.github.io/boi-toan-deo-vui/

## Hai tab

- **Bốc bài:** nhập câu hỏi, chọn số lá, tự chọn lá úp (hoặc bấm "Bốc hộ tôi"), đọc lời giải theo từng vị trí.
- **Chứng minh ngẫu nhiên:** giữ nguyên câu hỏi, bày mọi kết quả có thể ra.
  - 1 lá: đủ 156 mặt bài (78 lá × xuôi/ngược).
  - 2 lá: ma trận 24.024 ô, mỗi ô là một trường hợp.
  - 3–9 lá: đếm chính xác mọi trường hợp bằng quy hoạch động (9 lá có 33.882.356.645.609.472.000 cách bốc), gom theo tổng điểm.

Điểm thuận/nghịch của từng lá (−2 đến +2) do người làm trang chấm theo cách đọc phổ biến, sửa được trong `cards.js`.

## Chạy tại máy

Trang tĩnh, không cần cài gì: `python -m http.server` rồi mở http://localhost:8000.

## Nguồn

- Giao diện: [exoplanet-hunting](https://github.com/PDK05/exoplanet-hunting).
- Tranh bài: Rider–Waite–Smith (1909), Pamela Colman Smith vẽ; bản quét từ [metabismuth/tarot-json](https://github.com/metabismuth/tarot-json) (MIT).
- Lưng bài: tự vẽ theo hoa văn tarotée truyền thống.

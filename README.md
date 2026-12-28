# Bói toán đéo vui

Web bốc bài tarot 1–9 lá có câu hỏi và giải nghĩa, kèm một tab bốc **tất cả** trường hợp cùng lúc để thấy lá bài không hề biết bạn hỏi gì.

**Xem trang:** https://pdk05.github.io/boi-toan-deo-vui/

## Hai tab

- **Bốc bài:** nhập câu hỏi, chọn số lá, tự chọn lá úp (hoặc bấm "Bốc hộ tôi"), đọc lời giải theo từng vị trí. Cũng có thể tự chọn lại đúng những lá người khác vừa bốc để xem cùng một bộ bài được giải theo hai hướng trái nhau.
- **Chứng minh ngẫu nhiên:** giữ nguyên câu hỏi, bày mọi kết quả có thể ra.
  - 1 lá: đủ 156 mặt bài (78 lá × xuôi/ngược).
  - 2 lá: ma trận 24.024 ô, mỗi ô là một trường hợp.
  - 3–9 lá: đếm chính xác mọi trường hợp bằng quy hoạch động (9 lá có 33.882.356.645.609.472.000 cách bốc), gom theo tổng điểm.

## Nghĩa và điểm của từng lá

Nghĩa theo *The Pictorial Key to the Tarot* của A. E. Waite (1911); mỗi lá có kèm nguyên văn. Sách không cho điểm, người làm trang tự quy ra (sửa được trong `cards.js`):

- **±2:** mọi nghĩa đều về một phía.
- **±1:** nghiêng về một phía, có lẫn nghĩa trung tính hoặc trái chiều.
- **0:** trung tính, hoặc hai phía ngang nhau.

## Chạy tại máy

Trang tĩnh, không cần cài gì: `python -m http.server` rồi mở http://localhost:8000.

## Nguồn

- Giao diện: [exoplanet-hunting](https://github.com/PDK05/exoplanet-hunting).
- Chữ của Waite: bản chép trong [tarot-api](https://github.com/ekelen/tarot-api), đối chiếu với [Project Gutenberg #43548](https://www.gutenberg.org/ebooks/43548).
- Tranh bài: Rider–Waite–Smith, Pamela Colman Smith vẽ (1909); bản quét có vẻ từ bản in 1971 của U.S. Games, lấy từ [metabismuth/tarot-json](https://github.com/metabismuth/tarot-json) (MIT).
- Lưng bài: tự vẽ theo hoa văn tarotée truyền thống.

# Lesson 11: thêm lỗi thường gặp khi dùng AI và ảnh ví dụ (Implementation Plan)

> **For agentic workers:** dùng superpowers:executing-plans nếu có. Các bước dùng checkbox (`- [ ]`).

**Goal:** Học viên Lesson 11 nhận ra thêm các lỗi khi dùng AI để audit, kiểm accessibility và phân tích test, qua ảnh thật.

**Research:** `docs/research/reference/2026-12-23-ai-audit-test-mistakes.md` (số lỗi "#" bên dưới là theo file này).

## Global Constraints

- Chỉ sửa file được duyệt ở từng task. Không tự đồng bộ outline, lesson, deck.
- Số liệu nào chưa mở bài gốc thì chưa lên slide.
- Chữ tiếng Việt qua `vi-edit`, chạy `lint_vi.py`, sửa hết ERROR. Xưng "chúng ta" và "bạn".
- Không ghi thời lượng trên slide, không nêu tên công cụ AI trong lời bài (trừ tên nguồn trích).
- Buổi học 90 phút: thêm tối đa hai slide trong luồng dạy, còn lại để Appendix.
- Không commit nếu chưa được yêu cầu.

## Task 1: Kiểm trước khi viết

- [ ] Winnie xác nhận prototype Urban Farm do ai dựng, finding do ai tìm, và được dùng trong lớp.
- [ ] Mở bài gốc S1, S3, S6 và đối chiếu từng số. Số không khớp thì sửa hoặc bỏ.
- [ ] Tìm lại nguồn cho ý severity (#6).

## Task 2: Lesson

File: `lessons/11-test-with-real-users/materials/test-with-real-users-lesson.md`, mục "Common mistakes".

- [ ] Thêm các dòng sau vào bảng (cột: Sai lầm, Biểu hiện, Cách sửa):

| Sai lầm | Biểu hiện | Cách sửa |
|---|---|---|
| Đếm dòng thay vì đếm vấn đề (#3) | Report dài vì một lỗi được ghi nhiều lần | Gộp finding trùng trước khi chấm severity |
| Kết luận về tương tác từ ảnh tĩnh (#4) | Finding về hover, loading, lỗi nhập liệu mà ảnh không cho thấy | Ghi unknown, rồi tự bấm thử |
| Audit từng màn riêng lẻ | Ngày hoặc giá khác nhau giữa hai màn mà không ai thấy | Đưa cả flow và yêu cầu đối chiếu dữ liệu giữa các màn |
| Prototype chạy được nên coi là accessible (#7, #8) | Flow chạy đúng nhưng chữ mờ, nút không có tên | Vẫn chạy đủ ba lượt, kể cả khi prompt đã yêu cầu accessibility |
| Tin kết quả pass của công cụ (#9) | `alt="image"` qua kiểm tự động | Đọc nội dung alt và nhãn |
| Chép lời trích của AI (#11) | Câu trích không có trong transcript | Tìm nguyên văn từng câu trước khi đưa vào report |

- [ ] Chạy lint, báo kết quả.

## Task 3: Deck (slug theo link `slides` trong lesson)

- [ ] Đọc deck đang chạy trước khi sửa.
- [ ] Thêm slide "Lỗi nào bạn thấy được?": `urban-farm-checkout.png` cạnh `urban-farm-order-placed.png`. Để lớp tự tìm, đáp án (19 và 20 July) nằm ở notes.
- [ ] Thêm slide "Common mistakes with AI" sau "What AI audit gets right and wrong", chữ trên slide bằng tiếng Anh: một ý cho mỗi lỗi #3, #4, #7, #11.
- [ ] `urban-farm-product.png` và `urban-farm-cart.png` để Appendix.
- [ ] Chụp kiểm tra từng slide mới.
- [ ] Nhắc Winnie: outline đang lệch với deck.

## Review Focus

- Ảnh Urban Farm không bị gọi là "lỗi của AI" khi chưa xác nhận.
- Số của S1 phải ghi rõ: một hệ thống, 20 ảnh, một model.
- Đáp án của slide tìm lỗi thấy được trên ảnh, không dựa vào tên file.

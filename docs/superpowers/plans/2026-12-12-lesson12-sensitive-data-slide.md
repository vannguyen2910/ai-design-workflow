# Slide "Sensitive data" cho Lesson 1.2

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Thêm một slide cho học viên biết dữ liệu nhạy cảm gồm những loại nào và trông ra sao.

**Architecture:** Một slide bốn card trong deck `c6601d93-f8d2-4ab0-adda-accae4f05b47`, đặt sau `ds-almost-pasted`, trước `ds-io-map`. Outline và lesson sửa cùng lượt.

**Tech Stack:** Artifact Slides, khuôn `lesson-patterns/cards-3-lineart` mở thành bốn card.

**Spec:** yêu cầu trong chat và mục 8 của `design-process-with-ai-lesson.md`.

## Global Constraints

- Chữ trên slide tiếng Anh, notes tiếng Việt, chữ nhỏ nhất 24px, card nền trắng, hiện theo click.
- Notes đi đúng thứ tự card, câu cuối là "Chuyển slide: …".
- Khớp với bảng ba màu: key, mật khẩu, dữ liệu khách, hợp đồng, lương, sức khoẻ là Red.
- Không thêm khẳng định pháp lý mới. Luật chỉ dẫn lại theo mục 8 của lesson.

## Review Focus

- Học viên tưởng danh sách là đầy đủ: notes nói rõ đây là ví dụ, chưa chắc thì coi là Red.
- Học viên tưởng xoá tên là an toàn: dòng cuối slide nói ghép chi tiết vẫn đoán được người.
- Ví dụ dùng dữ liệu thật: chỉ dùng ví dụ bịa về Delivery App.
- Trùng với slide ba màu: slide này nói "là gì", slide ba màu nói "đưa vào đâu".

## Nội dung slide

Kicker: `What counts` · Title: `Sensitive *data*`

| # | Card | Ví dụ trên slide | Dòng giải thích |
|---|---|---|---|
| 01 | Access | Passwords, API keys, OTP codes | Opens a door |
| 02 | Personal | Names with phone or email, ID numbers, recordings | Points to a person |
| 03 | Private life | Health, salary, bank details, location | Harm if exposed |
| 04 | Company | Contracts, source code, unreleased figures | Not yours to share |

Dòng cuối: `Removing the name is often not enough.`

Notes:

- Dữ liệu nhạy cảm là thứ lộ ra thì có người hoặc công ty chịu thiệt. Đây là các ví dụ hay gặp, chưa phải danh sách đầy đủ.
1. Access
- Mật khẩu, API key, mã OTP. Ai có nó thì vào được hệ thống.
2. Personal
- Tên đi kèm số điện thoại hoặc email, số giấy tờ, bản ghi âm phỏng vấn. Ví dụ: danh sách khách Delivery App có số điện thoại.
3. Private life
- Sức khoẻ, lương, tài khoản ngân hàng, vị trí. Lộ ra thì người đó khó lấy lại.
4. Company
- Hợp đồng, code, số liệu chưa công bố. Đây là thứ của công ty, bạn không tự quyết chia sẻ được.
- Removing the name is often not enough: xoá tên mà còn chức vụ, ngày và khu vực thì vẫn có thể đoán ra người.
- (tùy chọn) Chưa chắc thì coi là Red và hỏi người phụ trách.
- Chuyển slide: Giờ xem những dữ liệu này đi đâu sau khi bạn bấm gửi.

## Task 1: Slide và deck

**Files:** Create `project/slides/ds-sensitive-data.html`; Modify `project/deck.json`, `project/slides/ds-almost-pasted.html`.

- [ ] Đọc lại `deck.json` và `ds-almost-pasted` bản mới nhất.
- [ ] Dựng slide theo mục "Nội dung slide".
- [ ] Đổi câu chuyển của `ds-almost-pasted` thành "Chuyển slide: Trước khi đi tiếp, xem thế nào là dữ liệu nhạy cảm."
- [ ] Chèn `ds-sensitive-data` vào `order` ngay sau `ds-almost-pasted`.
- [ ] Chạy `check_deck.py` và `lint_vi.py`, mong đợi 0 ERROR. Xem bản render local.
- [ ] Đăng với `base_version` là bản đang live.

## Task 2: Outline và lesson

**Files:** Modify `lessons/01-design-process-with-ai/materials/design-process-with-ai-session-2-slide-outline.md`, `design-process-with-ai-lesson.md`.

- [ ] Thêm block slide sau `DISCUSSION · Almost pasted it?`, đổi `slide_count` từ 52 thành 53.
- [ ] Thêm bảng bốn loại vào đầu mục 8.3 của lesson.
- [ ] Chạy `lint_vi.py` trên hai file, mong đợi 0 ERROR. Chỉ commit khi Winnie yêu cầu.

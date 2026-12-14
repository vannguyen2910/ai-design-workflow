# Plan thêm hình và diagram cho deck Lesson 2

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Học viên nhìn vào là hình dung được ý chính, thay vì đọc nhiều chữ.

**Architecture:** Chỗ nào ý là quan hệ, luồng hoặc so sánh thì tự vẽ diagram bằng HTML và SVG ngay trong slide. Chỗ nào cần thấy cảnh thật thì dùng ảnh Wikimedia Commons có giấy phép rõ.

**Tech Stack:** Artifact Slides (mỗi slide một file HTML), Chrome headless để chụp thử, `sips` để thu nhỏ ảnh.

**Spec:** yêu cầu của Winnie ngày 2026-12-11: "cào thêm data hình ảnh để chèn hình minh hoạ vào các slide để học viên dễ hình dung, hoặc diagram thay vì plain text".

**Deck:** https://claude.ai/artifact/5imC8V6rhuh6XrztMw32F6

## Global Constraints

- Chữ trên slide bằng tiếng Anh, speaker notes bằng tiếng Việt. Giữ nguyên nội dung và notes, chỉ đổi cách trình bày.
- Diagram dùng nét ink `#1a1325`, nhấn purple `#6b3fee`, nền trắng. Không card nào tô nổi hơn card khác.
- Không dùng `<text>` trong SVG. Nhãn là thẻ `<p>` đặt theo toạ độ. Chỉ dùng px, nội dung nằm trong 1920×1080, hiện theo click.
- Không lấy ảnh lộ mặt rõ, tên hay email người thật, trừ khi giấy phép và bối cảnh cho phép rõ ràng. Không dùng logo công ty.
- Repo để public: ảnh nào thêm vào cũng ghi tác giả và giấy phép trong `SOURCES.md`.
- Tải ảnh nào cũng hỏi trước, kèm tên file, nguồn và dung lượng.
- Người khác cũng sửa deck: đọc lại slide ngay trước khi sửa. Không commit khi Winnie chưa yêu cầu.

## Review Focus

- Chữ trong diagram nhỏ hơn 24px thì ngồi cuối lớp không đọc được.
- Đổi bảng thành diagram mà rơi mất một dòng hay đổi nghĩa so với notes.
- Notes nhắc "bảng", "dòng", "bên trái" nhưng slide không còn bố cục đó.
- Ảnh stock chung chung, không giúp hiểu thêm gì.
- Font thật làm chữ xuống dòng khác với ảnh chụp thử.

## Slide chọn làm

| Số | Slide | Hiện giờ | Đổi thành |
|---|---|---|---|
| 28 | Match the question to a source (`rp-sources`) | Bảng 6 dòng, 3 cột | Bản đồ 2 trục |
| 42 | Rules for user data (`s60`) | 3 card chữ | Luồng dữ liệu |
| 54 | Principles first (`s16`) | 2 card gạch đầu dòng | Hai lần chạy AI, lệch và khớp |
| 5 | Why this is the first step (`feed-why`) | 3 dòng đánh số | 3 dòng kèm hình nhỏ |
| 11 | Where to start (`feed-scratch`) | 3 cột chữ | 3 cột kèm hình nhỏ |
| 22 | Assumption map (`s46`) | Ma trận | Thêm 1 ảnh workshop sticky note |
| 35 | Planning with AI (`s58`) | Card chữ | Thêm 1 ảnh buổi phỏng vấn |

Số slide lấy theo slide outline. Mở deck đối chiếu ID trước khi sửa, nhất là `s46` và `s58`.

Các slide còn lại đã có hình, ảnh, sơ đồ, hoặc là bảng ví dụ cần đọc từng chữ, nên giữ nguyên.

## Cách kiểm mỗi task

Chụp slide bằng Chrome headless 1920×1080 từ file HTML trên máy, mở ảnh ra xem. Đạt khi không có chữ tràn hay đè nhau, đủ mọi ý so với bản cũ, và chữ nhỏ nhất từ 24px trở lên. Đạt rồi mới đưa lên deck bằng `publish_files`.

---

### Task 1: Bản đồ nguồn câu trả lời (slide 28)

**Files:** `project/slides/rp-sources.html` trên deck.

- [ ] Vẽ hai trục theo cách chia của NN/g mà notes đang nhắc: ngang là "What people say" và "What people do", dọc là "Why" và "How many". Bốn ô: Interview, Observation, Survey, Analytics and logs.
- [ ] Ba nguồn không nằm trên hai trục (Context library, Desk research, Stakeholders) xếp thành một hàng riêng "Check first or ask".
- [ ] Giữ ý "It won’t tell you" thành một dòng ngắn trong mỗi ô.
- [ ] Sửa câu "Chúng ta đọc từng dòng" trong notes thành "đọc từng ô".
- [ ] Chụp kiểm rồi đưa lên deck.

### Task 2: Luồng dữ liệu và hai lần chạy (slide 42, 54)

**Files:** `project/slides/s60.html`, `project/slides/s16.html`.

- [ ] `s60`: luồng "Original with real names (outside the project folder)" → "Anonymise on your machine (P1, P2)" → "AI". Trước ô đầu có cổng "Did the participant agree?". Giữ câu Rule ở dưới. Slide đang nền tối, chuyển sang nền trắng.
- [ ] `s16`: trái là cùng một màn hình đưa vào AI hai lần, ra hai bộ findings khác nhau. Phải là cùng đầu vào cộng `principles.md`, ra hai bộ gần giống nhau. Giữ sáu ý chữ, rút thành nhãn ngắn.
- [ ] Chụp kiểm rồi đưa lên deck.

### Task 3: Hình nhỏ line-art (slide 5, 11)

**Files:** `project/slides/feed-why.html`, `project/slides/feed-scratch.html`.

- [ ] Mỗi ý một hình SVG theo nội dung. Slide 5: dấu hỏi trong khung chat, chồng tài liệu, mũi tên vòng lại. Slide 11: tờ giấy có nhãn, kính lúp, hai bong bóng thoại.
- [ ] Chụp kiểm rồi đưa lên deck.

### Task 4: Hai ảnh thật (slide 22, 35)

**Files:**
- Create: `lessons/02-discover-the-problem/assets/slide-photos/` gồm 2 ảnh và `SOURCES.md`
- Modify: `project/slides/s46.html`, `project/slides/s58.html`

- [ ] Tìm trên Wikimedia Commons, mỗi chỗ 2 ảnh để chọn: workshop dán sticky note lên ma trận, và buổi phỏng vấn một người dùng.
- [ ] Gửi Winnie tên file, link, giấy phép, dung lượng. Chờ đồng ý rồi mới tải.
- [ ] Tải, bỏ metadata, thu về tối đa 1400px, ghi `SOURCES.md`, upload làm asset của deck.
- [ ] Đặt ảnh vào slide mà không đè lên chữ. Không tìm được ảnh nào thật sự giúp hiểu thì bỏ và nói rõ.
- [ ] Chụp kiểm rồi đưa lên deck.

### Task 5: Đồng bộ slide outline

**Files:** `lessons/02-discover-the-problem/materials/discover-the-problem-slide-outline.md`

- [ ] Sửa `Visual hint` và `On-slide` của các slide đã đổi.
- [ ] Chạy `scripts/lint_vi.py` của skill `vi-edit`. Số ERROR không tăng so với trước khi sửa (hiện có 17 ERROR cũ).

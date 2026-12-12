# Lesson 2: slide "nhiều format context"

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Một slide chỉ có hình, cho lớp thấy context có rất nhiều format.

**Vị trí:** giữa `feed-know` (slide 6) và `feed-library` (slide 7), id `feed-formats`.

**Spec:** yêu cầu của Winnie ngày 2026-12-10: PRD, support ticket, dashboard, meeting board, ảnh lấy từ mạng, không cần chữ.

## Global Constraints

- Chỉ dùng ảnh có giấy phép cho phép dùng lại, lấy từ Wikimedia Commons.
- Slide, slide outline đồng bộ. Speaker notes tiếng Việt. Không commit.
- Ảnh dùng chỉ ở buổi này nằm trong `lessons/02-discover-the-problem/assets/context-formats/`.

## Ảnh

Chưa tải, nên chưa xem nội dung. Link: `https://commons.wikimedia.org/wiki/File:<tên file>`.

| Loại | Tên file | Giấy phép | Cỡ |
|---|---|---|---|
| PRD | `Product Requirements Document.jpg` | CC BY-SA 4.0 | 1,5 MB |
| Support ticket | `Ticket zoom with text module.png` | AGPL | 430 KB |
| Dashboard | `Matomo-v5-3-1-screenshot.png` | GPL | 308 KB |
| Dashboard | `Reading metrics dashboard in Superset.png` | CC BY-SA 4.0 | 564 KB |
| Meeting board | `Media Viewer Launch Retrospective Whiteboard - April 11 2014 01.jpg` | CC BY-SA 3.0 | 413 KB |
| Affinity wall | `Wikipedia-Affinity.jpg` | CC BY-SA 3.0 | 2,9 MB |
| Issue tracker | `Gitlab--issue-screen.png` | MIT | 219 KB |

## Tasks

### Task 1: Tải và kiểm ảnh

- [ ] Tải bảy file vào folder assets. Mở từng ảnh xem đúng loại, không lộ tên hay email của người thật. Ảnh sai thì bỏ, không tự tải ảnh khác ngoài danh sách.

### Task 2: Slide

- [ ] Collage trên nền trắng, mỗi ảnh một khung viền mảnh, xếp lệch nhẹ, hiện lần lượt theo click. Không tiêu đề, không nhãn.
- [ ] Một dòng credit cỡ nhỏ ở đáy slide (tác giả và giấy phép), vì giấy phép CC và GPL yêu cầu ghi nguồn. Notes ghi đủ link từng ảnh.
- [ ] Notes: context không chỉ là tài liệu viết; ảnh chụp bảng họp và dashboard cũng đưa cho AI được, sau khi ẩn danh.
- [ ] Đưa ảnh và slide lên deck, chèn vào `order` giữa `feed-know` và `feed-library`.
- [ ] Thêm khối "IMAGE · Context comes in many formats" vào slide outline, tăng `slide_count`.
- [ ] Kiểm: chụp thử slide, không ảnh nào méo hay tràn; đọc lại `deck.json`.

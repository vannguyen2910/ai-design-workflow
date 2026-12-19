# Kế hoạch cải thiện mạch dạy Lesson 9

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lesson 9 dạy vừa 90 phút, học viên luôn biết mình đang ở bước nào của quy trình.

**Architecture:** Giữ thứ tự năm phần. Bớt giờ bằng cách ẩn slide và giảm câu hỏi, không xoá slide. Mỗi section divider chỉ lại đúng ô trên slide "Whole process".

**Tech Stack:** Artifact Slides `f829ee96-ae9d-4ca4-b7d1-97125373507d` (deck của tổ chức khác, lưu bằng `publish_files`), file lesson và outline trong `lessons/09-ai-prototyping/materials/`.

**Spec:** Bản review mạch dạy ngày 2026-12-19 và hai quyết định của Winnie bên dưới.

## Đã xong và đã quyết

- Đã thêm slide `whole-process` (slide 21) để thấy trọn quy trình.
- Phần Design system (slide 22–31) giữ nhiều đường vì lớp có cả designer và PO. **Không ẩn, không gộp.**
- Không thêm bài tự làm trên lớp. Đã có buổi practice sau đó.

## Global Constraints

- Đọc bản mới nhất của slide ngay trước khi lưu, chỉ gửi file đã đổi. Người khác cũng sửa deck này.
- Chữ trên slide bằng tiếng Anh, speaker notes bằng tiếng Việt. Xưng "chúng ta" cho cả nhóm, "bạn" với học viên.
- Ẩn slide bằng thuộc tính `hidden` trên `<section>`, không xoá.
- Sửa chữ tiếng Việt qua `vi-edit`, chạy `lint_vi.py` trên file đã đổi, 0 ERROR mới (trừ chữ tiếng Anh trích nguyên từ slide).
- Không commit nếu Winnie chưa bảo.

## Review Focus

- Ẩn slide làm một slide còn hiện nhắc tới thứ chưa được dạy (pattern trong recap và skill).
- Người khác sửa deck giữa lúc đọc và lúc lưu.
- Thứ tự click không còn khớp notes sau khi rút notes.
- Câu hỏi trên slide recap vẫn còn nhưng notes đã bỏ câu hỏi.
- Lesson và outline lệch deck sau khi ẩn.

Số slide dưới đây theo deck sau khi thêm `whole-process` (55 slide). Tên trong ngoặc là id.

---

### Task 1: Nối các phần vào quy trình

**Files:** Modify notes của `divider-setup` (22), `divider-03` (32), `divider-04` (45), `ov-breakdown` (48)

- [ ] Mỗi divider thêm một dòng đầu notes: đang ở ô nào của "Whole process", vừa xong gì, sắp ra được gì.
- [ ] `ov-breakdown`: thêm một dòng nói danh sách token và component lúc này để kiểm còn thiếu gì, không build lại.
- [ ] Kiểm: đọc bốn notes liền nhau, người nghe biết thứ tự design system → rules → break down → build.

### Task 2: Cắt cho vừa giờ

**Files:** Modify `pattern-what` (39), `rules-as-decisions` (40), `uf-pattern` (41), `build-process` (46), `recap-rules` (44), `divider-03` (32)

- [ ] Ẩn 39, 40, 41 (pattern, bài practice ghi là tuỳ chọn) và 46 ("Two builds", trùng với "Whole process").
- [ ] `recap-rules`: đổi thẻ 2 về pattern thành một thẻ về rules file và folder. Chữ trên slide: "One folder per job, and a short index file tells AI what to read."
- [ ] `divider-03`: dòng phụ giữ "Scope, folder, rules and skills".
- [ ] Ý "Second View dựng ở Lesson 10" của slide 46 chuyển thành một dòng trong notes `divider-04`.
- [ ] Kiểm: tìm "pattern" trong chữ và notes các slide còn hiện, mỗi chỗ còn lại phải tự hiểu được.

### Task 3: Giữ 12 câu hỏi cho lớp

**Files:** Modify notes mọi slide có "Câu hỏi cho lớp"

- [ ] Giữ ở: `activity-looked-fine`, `recap-aim`, `four-layers`, `recap-one-view`, `ds-pipeline-roles`, `recap-setup`, `discuss-keep-drop`, `which-rules`, `recap-rules`, `ov-parts`, `recap-build`, `qa`.
- [ ] Bỏ dòng "Câu hỏi cho lớp" ở mọi slide còn lại.
- [ ] Kiểm: đếm "Câu hỏi cho lớp" trên slide đang hiện ra đúng 12.

### Task 4: Vá các chỗ hổng

**Files:** Modify `the-aim` (6), `prototype-limits` (7), `component-what` (13), `ds-flow` (26), `ov-concepts` (47), `qa` (53)

- [ ] `the-aim`: bỏ ô 06 "Share your prototype with your team" và ý 6 trong notes, đổi "Sáu việc" thành "Năm việc", xếp lại năm ô.
- [ ] `prototype-limits`: lần đầu nhắc "rules file" thì giải thích: file ghi những điều AI phải theo.
- [ ] `component-what`: lần đầu nhắc "component inventory" thì giải thích: danh sách mọi component đang có.
- [ ] `ds-flow`: định nghĩa "journey" ở lần đầu dùng: đường chính từ lúc bắt đầu đến lúc đạt mục tiêu (slide 33 giải thích đã ẩn).
- [ ] `ov-concepts`: "thường năm đến mười màn" thành "bài tập làm tối đa năm màn", khớp slide practice.
- [ ] `qa`: thêm ý đầu notes, mở lại bảng lỗi ghi ở slide 3 và hỏi lỗi nào đã có cách chặn.

### Task 5: Rút chữ cho dễ giảng

**Files:** Modify `uf-rules` (37); notes của `template-what`, `page-what`, `ds-prompt`, `ds-pipeline`, `which-skills`, `ov-concepts`, `ov-parts`

- [ ] `uf-rules`: khung trái giữ rule 1 và 2, khung phải giữ Do và Check.
- [ ] Bảy notes: mỗi slide tối đa 130 tiếng, giữ số liệu, tên file, `[to confirm]` và thứ tự click.
- [ ] Kiểm: đếm tiếng từng notes, và số mục đánh số vẫn khớp số lần click.

### Task 6: Đồng bộ lesson và outline

**Files:** Modify `ai-prototyping-lesson.md`, `ai-prototyping-slide-outline.md`

- [ ] Outline: thêm `whole-process`, ghi "Ẩn trên deck" cho 39, 40, 41, 46, cập nhật chữ và notes đã đổi, `last_synced`.
- [ ] Lesson: thêm mục "Trọn quy trình" trước phần 3, bỏ mục tiêu 6, sửa số màn ở 5.1. Phần pattern giữ lại làm đọc thêm.
- [ ] Kiểm: tiêu đề và notes outline khớp deck; lint hai file.

---

## Ngoài kế hoạch này

- Đường cho học viên dùng gói free: Winnie đã để sau.
- Đổi thứ tự phần Rules và Build: chưa được chọn.
- Tập dạy thử để đo giờ thật. Nên làm sau Task 3; vẫn dư thì ẩn thêm `ds-ant-find` và `ds-ant-theme` chỉ khi Winnie đồng ý.

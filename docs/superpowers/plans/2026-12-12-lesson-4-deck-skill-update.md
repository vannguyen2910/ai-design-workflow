# Lesson 4 deck: cập nhật toàn bộ theo skill `teaching-slide-deck` (v1.7.0)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (hoặc subagent-driven-development). Steps dùng checkbox `- [ ]`.

**Goal:** Mọi slide của deck Lesson 4 (`1fd8c363-0686-41df-ad0d-c057e3a16807`) đúng khuôn, màu nền, click reveal, notes và quy tắc của skill `teaching-slide-deck` v1.7.0; deck, outline và lesson khớp nhau.

**Architecture:** Kiểm máy trước (tải deck về, chạy `check_deck.py`), rồi làm theo nhóm slide. Với mỗi khuôn mới (recap, How to) build một slide mẫu cho Winnie duyệt rồi mới áp cả nhóm, đúng quy trình của skill.

**Tech Stack:** Artifact Slides (`read_shared_artifact`, `publish_files`, `edit_version`), `check_deck.py`, `fix_cards.py`, `lint_vi.py`.

**Spec:** `~/.claude/plugins/cache/skills/teaching/1.7.0/skills/teaching-slide-deck/SKILL.md` và `references/` (đặc biệt `recap.md`, `layouts.md`, `visual-rules.md`, `slides-format.md`, `quick-check.md`), cùng `docs/superpowers/plans/2026-12-12-lesson-4-resequence-visual-ideation.md` và `2026-12-12-lesson-4-inputs-howto-prompts.md`.

## Hiện trạng (đã biết, chưa kiểm máy)

Deck có 62 slide (`deck.json` order). Phần tôi dựng hôm nay chưa đối chiếu với skill v1.7.0, và có ba chỗ lệch rõ:

| Nhóm | Slide | Lệch so với skill |
|---|---|---|
| Recap (4) | `recap-solutions`, `recap-flow`, `recap-sketch`, `recap-visual` | `recap.md` yêu cầu kicker `Recap · <mục>`, ba hàng khung viền có icon line-art (không số), khung tím nhạt "Your turn · type it in chat" kèm câu hỏi, không có "Questions so far?". Tôi làm danh sách số có đánh số. Notes phải mở bằng "Chúng ta dừng ở đây một chút trước khi sang phần …" |
| How to (7) | `add-process`, `table-to-diagram`, `sketch-how`, `moodboard-build`, `ai-extend`, `visual-direction-howto`, `key-screens` | Tôi dựng theo slide của Lesson 5 (bốn bước trái, khung Prompt phải). Bảng layout của skill dùng `templates/steps-with-example.html` (3 đến 4 card line-art có mũi tên, khung ví dụ viền 2px ink bên phải, mỗi card một click). Chưa có khuôn "How to" riêng trong skill |
| Slide Sunday tôi dựng bằng script (8) | `divider-06`, `sketch-to-screens`, `moodboard-what`, `moodboard-sources`, `moodboard-examples`, `pick-first`, `visual-direction`, `two-ways`, `practice-1`, `practice` | Phải khớp `templates/divider.html` (Syne 255px, `#4a24c4` dòng hai), `method-what-why-when`, `compare-2`, `cards-3-lineart`, milestone. Chưa đối chiếu |

Còn lại cần kiểm: Vietnamese còn trên slide (deck phải English, notes Vietnamese), "mình" chỉ cả nhóm trong notes cũ, thời lượng ghi trên slide, tên công cụ AI, ba slide cũ chưa dọn (`draw-or-table`, `processmap-what`, `flow-shapes`, `processmap-read`, `processmap-input`, `ai-develop`, `ai-reads-map`), hai slide nền đậm liền nhau, click reveal.

## Quyết định cần Winnie

1. **Khuôn How to.** Đề xuất: đổi cả 7 slide sang `steps-with-example` của skill (card line-art bên trái, khung Prompt viền ink bên phải), vì đó là khuôn "Cách làm" có trong skill. Đổi lại: mất khuôn Lesson 5, nên có hai kiểu How to giữa hai deck. Nếu Winnie muốn giữ kiểu Lesson 5, ghi nó vào skill như một khuôn mới và giữ nguyên 7 slide.
2. **Quiz buổi Chủ nhật.** Deck hiện có hai câu quiz giữa buổi Thứ 4 và quiz cuối nằm ở phụ lục (sau Q&A). Skill yêu cầu quiz cuối đặt trước Q&A. Đề xuất: chuyển `quiz-opener-end` lên trước `qa` và soạn một câu về buổi Chủ nhật (ví dụ: bộ input của key screens gồm những gì), gửi Winnie duyệt trước khi dựng.
3. **Recap trước slide đậm.** `recap-sketch` đứng trước `practice-1` (milestone, nền đậm): giữ nền trắng theo `recap.md`.

## Global Constraints

- Tiếng Việt qua `vietnamese-writing:vi-edit`; chạy `lint_vi.py`, hết ERROR, báo kết quả. "chúng ta" cho nhóm, "bạn" cho một người.
- Chữ trên slide English, notes tiếng Việt. Không ghi thời lượng trên slide (trừ milestone activity). Không tên công cụ AI. Chữ tối thiểu 24px.
- Slide mới bắt đầu từ khuôn có sẵn; không thêm layout, font hay cỡ chữ.
- Nền vàng chỉ cho divider; hai slide đậm không liền nhau; card trong một hàng cùng cấp, nền trắng.
- Slide từ hai khối trở lên hiện theo click; notes đúng thứ tự click.
- Đọc lại từng slide ngay trước khi lưu; chỉ gửi file đã đổi; giữ chỉnh sửa của Winnie; `edit_version` và `publish_files` với `base_version` mới nhất, `shared_live: "already_open_to_outside_guests"`.
- Giữ số liệu, nguồn, ID, `[to confirm]`. Không commit/push nếu Winnie chưa nói. Không đụng Lesson 5.

## Review Focus

- Slide mới lưu xong nhưng `<div` và `</div>` lệch số (slide bị khoá chỉ đọc).
- Recap chen vào làm hai slide đậm liền nhau (ví dụ sau `activity-add`, trước `practice-1`).
- Khung Prompt hoặc ví dụ dài tràn khung (`top + height > 952`).
- Slide cũ Winnie đã sửa tay bị tôi ghi đè.
- Notes không khớp thứ tự click sau khi đổi khuôn.
- Prompt trên slide lệch chữ so với lesson và outline.

---

### Task 1: Tải deck về và kiểm máy

**Files:** scratchpad `/private/tmp/claude-503/s/508456628046/scratchpad/deck4/project/` (deck.json, slides/)

- [ ] **Step 1: Tải toàn bộ** `deck.json` và 61 file slide bằng `read_shared_artifact`, chia lô dưới 300 KB mỗi lần (khoảng 4 lô; mỗi lô người dùng được hỏi). Lưu nguyên văn từng file.
- [ ] **Step 2: Chạy** `python3 <skill>/scripts/check_deck.py <deck4/project>` và `python3 <skill>/scripts/fix_cards.py <deck4/project/slides>` (không `--apply`). Expected: danh sách lỗi, ghi vào `docs/superpowers/plans/` phần "Kết quả kiểm" ở cuối file này.
- [ ] **Step 3: Lập bảng 62 slide**: id, loại trong outline, khuôn của skill, trạng thái (đúng, lệch, cần xem).

### Task 2: Recap theo `recap.md`

**Files:** `recap-solutions`, `recap-flow`, `recap-sketch`, `recap-visual` (thay), outline khối `### NUMBERED · Recap` đổi tên thành `### RECAP · <mục>`.

**Interfaces:** Produces: ba câu và một câu hỏi "Your turn" cho mỗi recap (dùng lại ba ý đã viết trong outline).

- [ ] **Step 1: Build `recap-solutions` làm mẫu**: kicker `Recap · Solutions`, tiêu đề tối đa 5 từ một cụm tím, ba hàng khung viền ink nền trắng, mỗi hàng icon line-art vẽ theo ý (`viewBox 0 0 200 140`, nét 1.4), không số, `rise 1` đến `rise 3`; khung tím nhạt `Your turn · type it in chat` kèm câu hỏi `rise 4`. Notes theo `recap.md`.
- [ ] **Step 2: Gửi Winnie xem mẫu** (link) và chờ duyệt.
- [ ] **Step 3: Áp** cho ba recap còn lại; kiểm nền trắng khi đứng trước slide đậm.
- [ ] **Step 4: Sửa outline** (khối `### RECAP · …`, câu "Your turn" trong On-slide) và đoạn "Recap cuối mục" của lesson cho khớp. Chạy lint.

### Task 3: How to theo khuôn đã chọn (phụ thuộc quyết định 1)

**Files:** 7 slide How to, outline (Visual hint), không đổi prompt.

**Interfaces:** Consumes: bốn bước và prompt đã chốt trong lesson (không đổi chữ prompt).

- [ ] **Step 1: Build `key-screens` làm mẫu** trên `steps-with-example.html`: bốn card bước (hình 120x84, tên 30px, mũi tên 28px), khung Prompt bên phải `left 924, width 900`, hiện cùng card 03 (hoặc 04 với `sketch-how`). Bước nào dài thì rút chữ, không giảm cỡ.
- [ ] **Step 2: Duyệt mẫu**, rồi áp cho sáu slide còn lại. Fallback (đường dự phòng) là câu chú dưới khung Prompt.
- [ ] **Step 3: Đối chiếu từng chữ prompt** với `explore-ideas-lesson.md`. Expected: không lệch.
- [ ] **Step 4: Cập nhật Visual hint** trong outline cho bảy slide.

### Task 4: Slide Sunday dựng bằng script

**Files:** `divider-06`, `sketch-to-screens`, `moodboard-what`, `moodboard-sources`, `moodboard-examples`, `pick-first`, `visual-direction`, `two-ways`, `practice-1`, `practice`.

- [ ] **Step 1: Đọc từng slide**, đối chiếu khuôn: divider với `templates/divider.html`, What/Why/When với `lesson-patterns/method-what-why-when`, hai cột với `compare-2`, ba card với `cards-3-lineart`, practice với milestone.
- [ ] **Step 2: Sửa chỗ lệch** (chỉ đổi phần cần đổi). Kiểm nền, click reveal, notes.

### Task 5: Slide cũ cần dọn

**Files:** `draw-or-table`, `processmap-what`, `flow-shapes`, `processmap-read`, `processmap-input`, `ai-develop`, `ai-reads-map`, `appendix-divider`, `quiz-opener-end`, và mọi slide Task 1 đánh dấu "lệch".

- [ ] **Step 1: Đọc và dọn**: notes còn "sau concept", "skill", "package", "mình" chỉ cả nhóm; chữ Vietnamese trên slide; thời lượng.
- [ ] **Step 2: Hai slide nền đậm liền nhau**: kiểm lại toàn `order` bằng `check_deck.py` sau mọi thay đổi.

### Task 6: Quiz buổi Chủ nhật (phụ thuộc quyết định 2)

- [ ] **Step 1: Soạn một câu** theo `quick-check.md` (5 đáp án, không đáp án gộp, chỉ hỏi điều đã dạy trước slide), gửi Winnie duyệt.
- [ ] **Step 2: Dựng** `quiz-opener-end` và `quiz-3` từ `templates/quick-check-*.html`, đặt trước `qa`; cập nhật notes `qa`.

### Task 7: Đồng bộ, kiểm và giao

- [ ] **Step 1: Đồng bộ** outline, lesson, practice `.md` (nhãn Homework/In class), `lesson-structure.html` nếu số slide đổi; `slide_count`.
- [ ] **Step 2: Chạy lại** `check_deck.py` trên bản deck mới nhất tải về. Expected: 0 ERROR.
- [ ] **Step 3: Chạy** `lint_vi.py` trên file đã đổi và `cd site && node scripts/lesson-overviews.mjs && node --test scripts/*.test.mjs` (42 test pass).
- [ ] **Step 4: Báo Winnie**: link deck, slide nào đã xem ở Present và slide nào chưa (trình duyệt chưa đăng nhập claude.ai, nên có thể chưa xem được), việc còn mở (practice deck `2zoZFXBkwpb1DKTnGJvWnU` không đọc được, nguồn ảnh Tubik).

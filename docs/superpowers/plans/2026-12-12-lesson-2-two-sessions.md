# Lesson 2 hai buổi Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lesson 2 dạy được trong hai buổi (thứ 5 17/12 và Chủ nhật 20/12) với hai deck, và outline, lesson, practice khớp với deck.

**Architecture:** Deck hiện tại (`2639488e-7454-4772-b2e1-84b5ed72dcc5`) giữ làm deck thứ 5. Deck Chủ nhật là artifact mới, nhận phần Understand our users và Principles. Repo theo đúng mẫu hai buổi của Lesson 1.

**Tech Stack:** Artifact Slides, Markdown, `site/scripts/lessons.mjs`.

**Spec:** `docs/superpowers/specs/2026-12-12-lesson-2-two-sessions-design.md`

## Global Constraints
- Không xoá nội dung. Slide chỉ chuyển deck.
- Tiếng Việt đi qua `vietnamese-writing:vi-edit`; chạy `lint_vi.py`, không thêm ERROR mới.
- Slide tiếng Anh, speaker notes tiếng Việt; "chúng ta" cho cả nhóm. Chữ trên slide tối thiểu 24px. Không ghi thời lượng trên slide, trừ slide milestone của activity.
- Practice: mỗi mục ghi "(Homework)" hoặc "(In class)" đúng như deck.
- Đọc bản mới nhất của slide ngay trước khi lưu. Winnie sửa thẳng trên deck.
- Chỉ commit hoặc push khi Winnie yêu cầu.

## Review Focus
- Notes mở đầu bằng "Slide trước…" trỏ tới slide đã sang deck khác: phải viết lại câu chuyển ý.
- Ingest giờ dạy trước phỏng vấn: chữ nào giả định học viên đã có transcript phải thêm đường dùng transcript mẫu.
- Ảnh `/_blob/…` không tự đi theo sang deck mới: mọi ảnh phải hiện.
- Trang lesson trên site: cả hai nút slide đều mở đúng deck.
- Dữ liệu thật (ảnh transcript, tên người): không đưa thêm vào repo public khi chưa có consent.

---

### Task 1: Đưa repo về bản mới nhất

Checkout hiện ở `lesson-1-split`, sau `origin/main`, và có thay đổi chưa commit ở Lesson 2.

**Files:**
- Modify: `lessons/02-discover-the-problem/materials/discover-the-problem-slide-outline.md`
- Modify: `lessons/02-discover-the-problem/assets/SOURCES.md`
- Create: `lessons/02-discover-the-problem/assets/example-assumption-test-methods.png`

- [ ] Tạo worktree mới từ `origin/main`, nhánh `lesson-2-two-sessions`.
- [ ] Chuyển sang đó hai block `IMAGE · Assumption test methods` và `TABLE · Assumption test methods, zoomed in` (đặt sau block `PROCESS · Cách dùng AI 3: mine assumptions`), dòng nguồn trong `SOURCES.md` và ảnh. Chỉ chép các phần này, không chép đè cả file.
- [ ] Kiểm: `grep -c "Assumption test methods" <outline>` ra `2`.

### Task 2: Tạo deck Chủ nhật

**Interfaces:**
- Produces: URL deck Chủ nhật, dùng ở Task 5 và 6.

- [ ] Tạo deck Slides mới, tiêu đề "Lesson 2.2 - Understand Users and Principles", cùng Design System với deck cũ. Đổi tiêu đề deck cũ thành "Lesson 2.1 - Break the Brief".
- [ ] Copy slide và ảnh theo đúng thứ tự: `s34 s58 s36 plan-example script-example ai-validate discuss-transcript rec-transcript rec-example s60 recap-users discuss-decide s08 ai-responsibility s16 s10 s09 principles-design-big principles-business-big principles-box principles-airbnb principles-files recap-principles quiz-principles`.
- [ ] Thêm cover (theo `s01`) và agenda (theo `s02`): 01 Understand our users, 02 Principles for AI, 03 Practice, 04 Review.
- [ ] Thêm slide `methods-four` trước `s34` đúng như mục "Slide so sánh method" trong spec.
- [ ] Thêm slide milestone `practice-pairs` (nền `--sienna`): "Interview in pairs", 30 phút; việc: sửa nháp câu hỏi, phỏng vấn, đổi vai; xin phép ghi âm, giữ raw transcript, ghi rõ đây là buổi tập.
- [ ] Thêm slide `review-homework` (milestone, 20 phút): xem bài nộp, góp ý chéo.
- [ ] Thêm slide `homework-2-2` (theo slide giao bài của deck cũ): chuẩn bị Product principles và Design principles của project, nộp trước 20:00 thứ 5 24/12.
- [ ] Thêm slide END.
- [ ] Kiểm: tải deck về thư mục rồi chạy `python3 <teaching-slide-deck>/scripts/check_deck.py <thư mục>`, không lỗi; mở từng slide có ảnh, ảnh hiện.

### Task 3: Sắp lại deck thứ 5

- [ ] Bỏ khỏi `order` các slide đã chuyển ở Task 2 (chỉ làm sau khi Task 2 kiểm xong). Ingest (`ingest-divider` đến `recap-ingest`) đứng ngay sau `recap-plan`. Cập nhật `sections`.
- [ ] Đọc `s02`, `quiz-opener-end`, `ingest-merge`, `s40`, `s41`, `s42`, sửa agenda và phần giao homework theo spec (hạn 20:00 thứ 7; principles không còn nằm trong homework này).
- [ ] Viết lại câu chuyển ý trong notes ở mọi chỗ hai slide đứng cạnh nhau đã đổi (ít nhất `ingest-divider`, `quiz-opener-end`, `quiz-discover`).
- [ ] Trong notes của `ingest-steps` thêm: chưa có transcript thì tập trên transcript mẫu của khoá.
- [ ] Kiểm: `check_deck.py` không lỗi; mỗi slide id nằm trong đúng một deck.

### Task 4: Outline và lesson

**Files:**
- Modify: `lessons/02-discover-the-problem/materials/discover-the-problem-slide-outline.md`
- Create: `lessons/02-discover-the-problem/materials/discover-the-problem-session-2-slide-outline.md`
- Modify: `lessons/02-discover-the-problem/materials/discover-the-problem-lesson.md`

- [ ] Outline session 2 có frontmatter như `design-process-with-ai-session-2-slide-outline.md` (`built_deck` = URL Task 2), nhận các block `## 5` và `## 6` chuyển nguyên từ outline cũ, cộng block mới của Task 2.
- [ ] Outline cũ: đưa `Ingest data` lên sau `Research plan`; cập nhật `slide_count`, `duration`, Session metadata, Timing note.
- [ ] Lesson: mục "Nội dung buổi học" chia Buổi 1 và Buổi 2; đánh số lại mục theo thứ tự dạy; thêm đoạn so sánh bốn method vào mục `Methods: interview và survey`.
- [ ] Kiểm: số block `###` của mỗi outline khớp số slide trong `order` của deck tương ứng (trừ slide đang ẩn, ghi rõ); lint không thêm ERROR.

### Task 5: Practice

**Files:**
- Modify: `lessons/02-discover-the-problem/materials/discover-the-problem-practice.md`
- Modify: deck practice ghi trong `slides:` của file đó

- [ ] Bảng phân chia: Break the brief (Homework), Research plan và nháp câu hỏi (Homework), Ingest data (Homework), User interview (In class), Review và tự kiểm (In class), Product và Design principles (Homework). Đổi thứ tự mục "Việc cần làm" cho khớp.
- [ ] Ghi hai hạn nộp: ba phần đầu trước 20:00 thứ 7 19/12; principles trước 20:00 thứ 5 24/12.
- [ ] Bỏ dòng "Viết principles nháp" khỏi Break the brief. Thêm mục principles: Product principles và Design principles, mỗi principle đủ rõ để AI kiểm được.
- [ ] Mục Ingest data: đưa tài liệu project vào folders, làm sạch transcript (của bạn hoặc transcript mẫu), không cần đưa lên live hub.
- [ ] Mục User interview: phỏng vấn theo cặp; transcript làm sạch sau buổi, không bắt buộc đưa lên hub.
- [ ] Sửa deck practice theo cùng cách chia.
- [ ] Kiểm: nhãn Homework/In class trong file giống hệt trên deck; lint không thêm ERROR.

### Task 6: Site và lịch

**Files:**
- Modify: `lessons/02-discover-the-problem/materials/discover-the-problem-lesson.md` (frontmatter `slides-session-2`)
- Create: `site/public/decks/discover-the-problem-session-2/` theo tên mà `site/scripts/lessons.mjs:55` tìm
- Modify: `course/preparation.md`

- [ ] Thêm `slides-session-2` với URL Task 2, và bản deck copy giống cách Lesson 1 đang làm.
- [ ] `preparation.md`, dưới dòng "Riêng tuần 1…": "Riêng tuần 2, Chủ nhật 20/12 có 40 phút lý thuyết, 30 phút practice phỏng vấn theo cặp và 20 phút sửa bài. Bài principles sau buổi này nộp trước 20:00 thứ 5 24/12."
- [ ] Kiểm: `node --test site/scripts/*.test.mjs` pass; trang Lesson 2 hiện hai deck.

## Cần Winnie xác nhận khi duyệt
- Ngày Lesson 2 là 17/12 và 20/12.
- Sáu slide nền tảng phỏng vấn đang ở Appendix: giữ ở deck thứ 5 (mặc định của plan) hay đưa về deck Chủ nhật.

# Chuyển “Understand our users” sang Lesson 2.1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Phần “Understand our users” và homework của nó (phỏng vấn thử một người) chuyển từ buổi 2.2 sang buổi 2.1. Buổi 2.2 còn review bài, ingest data, principles.

**Architecture:** Chuyển nguyên section từ deck 2.2 sang deck 2.1 (copy ảnh, thêm slide, rồi mới gỡ khỏi 2.2). Sau đó đồng bộ agenda, homework, practice, outline, lesson.

**Tech Stack:** Artifact Slides (`project/deck.json`, `project/slides/<id>.html`, `copy_asset`, `publish_files`, `edit_version`), Markdown, `lint_vi.py`.

**Spec:** Yêu cầu của Winnie ngày 2026-12-13: “bring cái Understand our users qua Lesson 2.1 và cả home work của nó luôn”. Đã chốt: phỏng vấn thử là Homework, hạn 20:00 thứ 7 19/12.

## Global Constraints

- Deck 2.1 = `2639488e-7454-4772-b2e1-84b5ed72dcc5`; deck 2.2 = `504de39d-1515-40dc-9040-d6e1a7c67e27`; deck Practice = `8d5db59d-c431-42b4-b41e-5c7fc867f540`.
- Worktree `.claude/worktrees/lesson-2-two-sessions`; materials ở `lessons/02-discover-the-problem/materials/`.
- Chữ trên slide tiếng Anh, speaker notes tiếng Việt, “chúng ta” cho cả nhóm, “bạn” cho học viên. Không thời lượng trên slide.
- Deck, outline, lesson khớp nhau; deck Practice và `discover-the-problem-practice.md` khớp nhau, mỗi việc ghi “(Homework)” hoặc “(In class)”.
- Đọc lại bản live ngay trước mỗi lần lưu, giữ chỉnh sửa của Winnie.
- Không commit, không push.
- Mọi notes và `.md` đã sửa chạy `lint_vi.py`; không thêm ERROR mới (outline 2.1 đang có sẵn 12).

## Review Focus

1. Ảnh `/_blob/…` của 2.2 không có trong 2.1: phải `copy_asset`, và mọi ảnh trên slide đã chuyển phải hiện.
2. Phần research plan bị lặp (`rp-*` với `trad-plan`, `s36`, `plan-example`): không xoá gì, báo Winnie cặp nào trùng.
3. Câu chữ cũ còn sót (“buổi Chủ nhật sẽ học interview”, “hôm nay”, “buổi trước”, “Part five”): grep cả hai deck và bốn file.
4. 2.2 vẫn phải đứng được một mình: agenda, divider, quiz, Q&A, takeaway không còn nhắc phần đã chuyển như nội dung mới.
5. Học viên không kịp phỏng vấn trước 19/12: ingest dùng transcript mẫu, homework và practice phải nói rõ.

## Ripple cần Winnie biết

- 2.1 dài thêm khoảng 13 slide chính, chưa tính appendix. Thời lượng mới chưa đo `[to confirm]`.
- Homework 2.1 thành bốn việc, hạn chỉ hai ngày sau buổi học.
- Chủ nhật mất phần lý thuyết user và phần phỏng vấn theo cặp, nên còn trống thời gian `[to confirm]` cách dùng.

---

### Task 1: Chuyển section users sang deck 2.1

**Files:** deck 2.1 và 2.2.

**Interfaces:**
- Consumes: section `users` của 2.2: `s34, methods-four, s58, trad-plan, s36, plan-example, script-example, ai-validate, discuss-transcript, rec-transcript, rec-example, s60, recap-users`, và các slide appendix về interview.
- Produces: các slide cùng id trong deck 2.1 (id trùng thì thêm hậu tố `-users`), section `users` bắt đầu ở `s34`.

- [ ] **Step 1:** Đọc `deck.json` hai deck và 13 slide nguồn. Ghi lại mọi `/_blob/<id>` và `project/ds/…` mà chúng dùng. Đọc appendix 2.2 và chọn các slide ứng với block outline `User interview`, `Research plan`, `A one-page research plan`, `Interview fundamentals`, `Avoid and probe`, `Pilot with a colleague`, `From assumption to interview guide`; `What AI does with principles` ở lại 2.2.
- [ ] **Step 2:** `copy_asset` từng ảnh sang 2.1, sửa url trong slide; file `project/ds/…` nào 2.1 chưa có thì `copy_file`.
- [ ] **Step 3:** Publish các slide vào 2.1. Thứ tự: sau `recap-plan`, trước `quiz-opener-end`, giữ thứ tự nguồn, riêng `trad-plan` đặt ngay sau `trad-timeline`. Appendix interview đặt cuối appendix 2.1. Thêm section `users`; divider dùng số 04 và kicker theo quy ước của `rp-divider`.
- [ ] **Step 4:** Sweep notes các slide vừa chuyển theo Review Focus 3.
- [ ] **Step 5:** Kiểm: `deck.json` 2.1 có đủ id, mỗi id có file, mỗi ảnh render được. Render thử các slide có ảnh.
- [ ] **Step 6:** Chỉ khi Step 5 đạt mới gỡ các slide đó khỏi 2.2 (`remove` và `order`), xoá section `users`, đánh lại số divider còn lại.

### Task 2: Agenda, recap, quiz, Q&A, takeaway của hai deck

**Files:** deck 2.1 (slide cover, agenda, `s40`, `s42`, takeaway), deck 2.2 (cover, `s02`, `quiz-principles`, `qa`, takeaway).

**Interfaces:** Consumes: section `users` đã nằm ở 2.1 (Task 1).

- [ ] **Step 1:** Agenda 2.1 thêm `04 · Understand our users`; notes bỏ câu “phỏng vấn user là nội dung buổi Chủ nhật”.
- [ ] **Step 2:** Agenda 2.2: `01 · Review your interviews`, `02 · Ingest data`, `03 · Principles for AI`, `04 · Practice`. Cover 2.2 và title deck: đổi thành “Ingest and Principles” nếu Winnie đồng ý ở bước duyệt plan; chưa đồng ý thì giữ.
- [ ] **Step 3:** Q&A: chuyển gợi ý “User interviews” sang `s40` của 2.1, bỏ ở `qa` của 2.2.
- [ ] **Step 4:** Grep notes hai deck với `Chủ nhật|phỏng vấn|interview|Part ` và sửa câu còn chỉ sai buổi.

### Task 3: Homework và practice

**Files:** deck 2.1 `s41`; deck 2.2 `practice-class`, `practice-home`; deck Practice; `discover-the-problem-practice.md`; `course/preparation.md:34`.

**Interfaces:** Produces: tên việc mới `User interview (Homework)`, hạn `20:00 thứ 7 19/12`; các file ở Task 4 dùng đúng tên này.

- [ ] **Step 1:** `s41`: thêm card thứ tư (bốn card rộng 414, cách 24, từ left 96) tiêu đề `User interview`, hai dòng `Interview one person with your draft questions` và `Ask to record, and keep the raw transcript`. Dòng cuối đổi thành `Sunday, in class: review your interviews and ingest the transcript`. Notes: bốn việc; chưa hẹn được người thì phỏng vấn một bạn cùng lớp và ghi là buổi tập, insight là assumption.
- [ ] **Step 2:** `practice-class`: tiêu đề `Review, then improve`, ba dòng `01 · Look at interviews and drafts`, `02 · Comment on another draft`, `03 · Note what you will change`. Notes bỏ phần phỏng vấn theo cặp.
- [ ] **Step 3:** `practice-home` 2.2: thêm vào card Ingest rằng transcript là của buổi phỏng vấn đã làm trước Chủ nhật, chưa có thì dùng transcript mẫu.
- [ ] **Step 4:** `practice.md`: bảng dòng 4 thành `Homework | 20:00 thứ 7 19/12`; mục `### 4. User interview (Homework)` thay “breakout room” bằng “phỏng vấn một người”; sửa dòng 57 (“Học xong phần interview ở buổi Chủ nhật”) thành sửa nháp ngay sau buổi thứ 5.
- [ ] **Step 5:** Đọc `do-3, do-1, do-prep, do-2, review, self-check, submit` của deck Practice, sửa chỗ nào còn ghi phỏng vấn là việc trên lớp.
- [ ] **Step 6:** `course/preparation.md:34`: bỏ “30 phút practice phỏng vấn theo cặp”, đặt `[to confirm]` cho cách chia thời gian Chủ nhật.

### Task 4: Outline, lesson và kiểm cuối

**Files:** `discover-the-problem-slide-outline.md`, `discover-the-problem-session-2-slide-outline.md`, `discover-the-problem-lesson.md`.

**Interfaces:** Consumes: thứ tự slide cuối của Task 1 đến 3.

- [ ] **Step 1:** Chuyển các block tương ứng từ outline 2.2 sang outline 2.1, đúng thứ tự deck; sửa header “Timing note” của cả hai.
- [ ] **Step 2:** `lesson.md`: mục 4 chuyển lên dưới “Buổi 1”, sửa “Nội dung buổi học” và tên Buổi 2 theo Task 2 Step 2.
- [ ] **Step 3:** Run `grep -n '^### ' <hai outline>` và so với hai `deck.json`. Expected: cùng số block chính và cùng thứ tự.
- [ ] **Step 4:** Run `lint_vi.py` trên ba file và practice.md. Expected: không có ERROR mới so với trước khi sửa.
- [ ] **Step 5:** Báo Winnie: slide trùng (Review Focus 2), chỗ `[to confirm]`, phần chưa xem trên deck thật.

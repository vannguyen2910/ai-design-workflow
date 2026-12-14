# Lesson 2: practice khớp với bài giảng Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Practice của buổi 2.1 và 2.2 chỉ giao việc đã dạy, và deck 2.2 dùng đúng khuôn practice như Lesson 1.2.

**Architecture:** Sửa bốn nơi theo thứ tự: deck 2.1, deck 2.2, deck practice, rồi file markdown. Slide trên web là bản gốc, file trong repo chép theo.

**Tech Stack:** Artifact Slides, Markdown, `lint_vi.py`, `check_deck.py`.

**Spec:** `docs/superpowers/specs/2026-12-12-lesson-2-two-sessions-design.md` (plan này sửa một dòng của spec, xem Task 4).

## Hiện đang lệch ở đâu

| Chỗ | Lệch |
|---|---|
| Deck 2.1, `s41`; deck practice, `do-3` | Giao "Ingest data" trước Chủ nhật, trong khi Ingest dạy ở buổi 2.2 |
| Deck 2.1, `s41` | Thẻ "Prepare for interviews": phỏng vấn dạy ở 2.2; 2.1 dạy research plan |
| Deck 2.1, `s41`; deck practice, `do-1` | Thiếu bước đối chiếu assumption với evidence và chọn ba cái đầu |
| Deck 2.2 | `practice-overview`, `practice-pairs`, `homework-2-2` không theo khuôn `practice` và `ds-practice` của Lesson 1.2 |
| Deck 2.2 | Thiếu Q&A; `ingest-merge` nằm chen giữa homework và Takeaway |
| Deck practice, `review` và `self-check` | Không kiểm research plan |

## Global Constraints

- Deck: slug 2.1 `2639488e-7454-4772-b2e1-84b5ed72dcc5`, 2.2 `504de39d-1515-40dc-9040-d6e1a7c67e27`, practice `8d5db59d-c431-42b4-b41e-5c7fc867f540`. Lesson 1.2 (mẫu) `RVnNdxjpRYLFYYQn8RS6qk`.
- Đọc bản mới nhất của slide ngay trước khi lưu. Winnie đang sửa thẳng trên web.
- Chữ trên slide lesson bằng tiếng Anh, deck practice và notes bằng tiếng Việt, dùng "chúng ta".
- Nhãn "(Homework)" và "(In class)" giống nhau ở deck và file practice.
- Không ghi thời lượng trên slide, trừ slide milestone.
- Hạn: homework 2.1 nộp 20:00 thứ 7 19/12; homework 2.2 nộp 20:00 thứ 5 24/12.
- Chỉ commit khi Winnie yêu cầu.

## Review Focus

- Slide bị sửa trên web giữa lúc đọc và lúc lưu: đọc lại, không ghi đè.
- Notes còn câu "Chủ nhật bạn đưa dữ liệu vào folders" sau khi đã dời Ingest.
- Số việc trong `output`, `agenda` và notes không khớp số slide sau khi đổi.
- `deck.json` bỏ slide nhưng section `start` vẫn trỏ vào slide đó (`close` của deck 2.2).
- Học viên chưa có transcript: homework 2.2 phải chỉ sang transcript mẫu.

---

### Task 1: Deck 2.1, slide homework

**Files:**
- Modify: deck 2.1 `project/slides/s41.html`
- Modify: `lessons/02-discover-the-problem/materials/discover-the-problem-slide-outline.md` (block `### PRACTICE · Get ready for Sunday`)

**Produces:** ba tên việc `Context library`, `Break the brief`, `Research plan`. Task 3 và 4 dùng đúng ba tên này.

- [ ] Đổi bốn thẻ thành ba thẻ ngang bằng nhau (`width:552px`, `left` 96, 684, 1272), đúng ba phần đã dạy, nhãn đều là Homework:

| Thẻ | Dòng trên slide |
|---|---|
| Context library | Add your project documents, one file per source · Anonymise first and note each source |
| Break the brief | Write the business question and scope · Check your assumptions and pick the top 3 · Turn them into research questions |
| Research plan | Match each question to a source · Draft interview questions to fix on Sunday · Want a real user? Book now |

- [ ] Thêm một dòng dưới ba thẻ: "Sunday, in class: interview in pairs and review your drafts". Kicker và tiêu đề giữ nguyên.
- [ ] Viết lại notes theo ba thẻ, bỏ mục Ingest data, giữ câu hỏi cho lớp.
- [ ] Sửa block outline cho giống slide. Kiểm: `grep -c "Ingest data (Homework)"` trong outline ra 0.

### Task 2: Deck 2.2, khuôn practice của Lesson 1.2

**Files:**
- Create: deck 2.2 `project/slides/practice-class.html` (chép khuôn `practice` của deck 1.2)
- Create: deck 2.2 `project/slides/practice-home.html` (chép khuôn `ds-practice`)
- Create: deck 2.2 `project/slides/qa.html` (chép khuôn slide Q&A `s40` của deck 2.1, hai thẻ đổi thành "User interviews" và "Principles", notes viết lại)
- Modify: deck 2.2 `project/deck.json`, `project/slides/s02.html`
- Modify: `lessons/02-discover-the-problem/materials/discover-the-problem-session-2-slide-outline.md`

**Consumes:** không. **Produces:** hai tên homework `Principles`, `Ingest data` cho Task 3 và 4.

- [ ] `practice-class`: bên trái là kicker "Practice · In class", tiêu đề "Interview, then review", khung "Where we work: breakout rooms in pairs, then your project folder". Bên phải năm dòng đánh số: Fix your draft questions; Interview, then swap roles; Ask to record, and keep the raw transcript; Comment on another draft; Note what you will change.
- [ ] `practice-home`: kicker "Practice", tiêu đề "Take it home", hai thẻ nhãn Homework. "Principles": Write your product and design principles · Save them as a file AI can read. "Ingest data": Anonymise, then clean up your transcript · Check it, then put it into your folders · No transcript yet? Use the course sample. Dòng cuối: "Due Thursday 24/12, 20:00".
- [ ] Notes hai slide: gộp nội dung notes của `practice-overview`, `practice-pairs`, `homework-2-2`; giữ câu "bạn cùng lớp chưa chắc là user thật".
- [ ] `deck.json`: thay ba slide cũ bằng `practice-class`, `practice-home`, `qa`, rồi `s42`. Chuyển `ingest-merge` vào ngay trước `recap-ingest`. Xoá file ba slide cũ.
- [ ] `s02` (agenda): gộp "04 Practice" và "05 Review homework" thành "04 Practice"; notes còn bốn phần.
- [ ] Sửa outline: thay ba block practice và block Review bằng hai block mới, thêm block Q&A, cập nhật `slide_count`.
- [ ] Kiểm: tải deck về rồi chạy `check_deck.py`, không lỗi mới.

### Task 3: Deck practice

**Files:**
- Modify: deck practice `project/slides/{output,do-3,do-1,do-prep,review,self-check,submit}.html`, `project/deck.json`

**Consumes:** tên việc từ Task 1 và 2.

- [ ] Thứ tự homework: `do-3`, `do-1`, `do-prep`, rồi mới tới `divider-01`.
- [ ] `do-3` thành "Context library": Đưa tài liệu project vào library; Ẩn danh và ghi nguồn.
- [ ] `do-1`: Quyết định business question và scope; Đối chiếu assumption với evidence, chọn ba cái đầu; Viết research question cho từng cái.
- [ ] `do-prep` thành "Research plan": Chọn nguồn cho từng research question; Viết nháp câu hỏi phỏng vấn; Hẹn user thật nếu được.
- [ ] `output`, ba thẻ: Context library; Break the brief; Research plan và interview (plan, nháp câu hỏi, raw transcript).
- [ ] `review`, thẻ thứ ba thành "Plan khớp nguồn": mỗi research question có một cách trả lời, không phải câu nào cũng phỏng vấn.
- [ ] `self-check`: gộp hai dòng về library làm một, thêm "Research plan có ít nhất một câu trả lời được mà không cần phỏng vấn".
- [ ] `submit`, dòng 02: "Principles và ingest data".
- [ ] Sửa notes của từng slide theo chữ mới.

### Task 4: File practice, spec và kiểm cuối

**Files:**
- Modify: `lessons/02-discover-the-problem/materials/discover-the-problem-practice.md`
- Modify: `docs/superpowers/specs/2026-12-12-lesson-2-two-sessions-design.md`

**Consumes:** chữ trên ba deck.

- [ ] Bảng và "Việc cần làm" theo thứ tự: 1 Context library (Homework), 2 Break the brief (Homework), 3 Research plan (Homework), 4 User interview (In class), Review (In class), 5 Principles (Homework), 6 Ingest data (Homework).
- [ ] Spec, dòng "Homework sau thứ 5": bỏ "và ingest data vào folders", chuyển sang dòng "Homework sau Chủ nhật".
- [ ] Chạy `lint_vi.py` trên ba file đã sửa trong `materials/`; không thêm ERROR so với trước.
- [ ] Chạy `node --test site/scripts/*.test.mjs`. Expected: `pass 31`, `fail 0`.

## Cần Winnie xác nhận khi duyệt

1. **Ingest data dời sang sau Chủ nhật.** Trước thứ 7 chỉ còn đưa tài liệu vào context library (đã dạy ở 2.1).
2. **Khuôn mẫu cho 2.2** là hai slide `practice` và `ds-practice` của Lesson 1.2.
3. **Bỏ thẻ "User interview"** khỏi slide homework 2.1, thay bằng một dòng dưới ba thẻ.
4. `ingest-merge` chuyển về phần Ingest. Nếu bạn cố ý để nó ở cuối để ẩn, cho tôi biết.

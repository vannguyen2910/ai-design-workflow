# Lesson 5 Real Examples Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lesson 5 teaches students to pick the kind of prototype before building it, backed by real examples.

**Architecture:** Two new slides and small edits to existing ones. Lesson, deck and outline change together in each task.

**Tech Stack:** Markdown, Artifact Slides deck `f829ee96-ae9d-4ca4-b7d1-97125373507d` (https://claude.ai/artifact/XeNWGZiasHHRgF1Sai5bak), `vi-edit` skill.

**Spec:** `docs/research/reference/2026-12-08-ai-prototyping-lesson-review.md`

## Global Constraints

- Slides and outline slide content in English (Australian spelling); speaker notes and lesson in Vietnamese, via `vietnamese-writing:vi-edit`; `lint_vi.py` 0 ERROR on Vietnamese text.
- Re-read the live deck right before saving; Winnie edits it.
- Start new slides from an existing template (`teaching:teaching-slide-deck`); text at least 24px.
- No AI tool names in the lesson except in source names. No durations on slides.
- Keep each number with its limit, as written in the spec.
- Commit only when Winnie asks.

## Review Focus

- Class time: 47 slides becomes 49 in 90 minutes. Notes for `package-optional` and `proto-hub` say they may be skipped.
- A student reads "rough first" as "no design system": the slide names both kinds as valid.
- RedAccess or arXiv figures retold as facts about static HTML prototypes: notes state they are not.
- Practice 5 still asks only for the systematic build: Task 4 adds the question there.

---

### Task 1: Start with the question

**Files:** Modify lesson (new section 1.5), outline, deck (new slide `prototype-question` after `big-products`).

- [ ] **Step 1:** Add the slide, layout Compare (`lesson-patterns/compare-2`).
  - Kicker `Before you build`; title `What question does it answer?`
  - Left `Which idea?`: `Rough, several versions` / `No design system needed yet` / `People react to the idea`
  - Right `How does it behave?`: `One version, real states` / `Built from One View` / `People complete a task`
- [ ] **Step 2:** Add lesson section `### 1.5 Prototype trả lời câu hỏi nào`: before building, write one line "câu hỏi, ai xem, họ sẽ làm gì"; chọn ý tưởng thì dựng thô nhiều bản, kiểm hành vi thì dựng từ One View. Phần còn lại của buổi dạy loại thứ hai.
- [ ] **Step 3:** Update slide notes and outline block; `slide_count` 48.
- [ ] **Step 4:** Run lint on the lesson and outline. Expected: no new ERROR.

### Task 2: Two real examples

**Files:** Same three; new slide `two-teams` directly after `prototype-question`.

- [ ] **Step 1:** Add the slide, layout Compare.
  - Kicker `Real examples`; title `Two teams, two kinds of prototype`
  - Left `WRI · which idea`: `Dozens of rough concepts, five tested` / `46 practitioners ranked them`
  - Right `Adobe Firefly · how it behaves`: `Two features in the real codebase` / `8 business days, merged after engineering review`
- [ ] **Step 2:** Notes and lesson 1.5 get what Adobe found (timing, state, accessibility issues that static mocks missed), both source links and the limits from the spec.
- [ ] **Step 3:** Outline block, `slide_count` 49, "(49 slide)", lint.

### Task 3: Better inputs, sharper review

**Files:** Same three; slides `feed-build`, `build-process`; lesson 1.0 quote block, 3.3.

- [ ] **Step 1:** `feed-build`: add one line `Plus a reference screen and realistic sample data`.
- [ ] **Step 2:** Lesson 3.3 step 3 gets: ảnh hoặc frame tham chiếu và dữ liệu mẫu giống thật. Step 5 gets: xem phân cấp, độ tương phản, khoảng cách (NN/g link).
- [ ] **Step 3:** Replace in the lesson's opening quote "nhiều hơn là cách viết một prompt" with "và một prompt cụ thể vẫn cần"; adjust the matching line in 1.4 ("hơn là cách viết một prompt") the same way.
- [ ] **Step 4:** `build-process` notes name the three review points; outline; lint.

### Task 4: Sharing safely, sources, practice

**Files:** Lesson 1.4, 5.4; slides `live-site`, `discuss-send-link`, `big-products`, `package-optional`, `proto-hub` (notes only, except `live-site`); `ai-prototyping-practice.md`; practice deck if it opens (it returned "not found" on 2026-12-08: then say so); `2026-12-08-ai-prototyping-company-evidence.md`.

- [ ] **Step 1:** `live-site`: change the data line to `No real data or secret keys; check who can open it`.
- [ ] **Step 2:** Lesson 5.4 and `discuss-send-link` notes: RedAccess and arXiv figures with their limits, and the sentence that neither measured static HTML prototypes.
- [ ] **Step 3:** Lesson 1.4: add the Uber link and say Uber's example is writing specs, not building prototypes. Same sentence in `big-products` notes.
- [ ] **Step 4:** Add "bạn có thể lướt qua slide này nếu thiếu giờ" to the `package-optional` and `proto-hub` notes.
- [ ] **Step 5:** Practice file: first homework item becomes "Viết một dòng: prototype trả lời câu hỏi nào, ai xem (Homework)".
- [ ] **Step 6:** Evidence file: BILL "Token tổng giảm 45%" becomes "Token đầu vào giảm 45%".
- [ ] **Step 7:** Lint all edited Vietnamese files; run `check_deck.py` on the downloaded deck. Expected: 0 new ERROR.

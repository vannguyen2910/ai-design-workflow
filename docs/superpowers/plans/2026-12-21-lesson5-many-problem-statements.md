# Lesson 5: Many Problem Statements, Choose One Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the Lesson 5 lesson file say that a product never has just one problem statement: the team writes several, then picks which one is worth solving first, and that one becomes the root of the opportunity map.

**Architecture:** Edit one file only, `research-you-can-trust-lesson.md`, in three places inside section 4 (the 4.0 When row, one new paragraph, and the Step 1 "Chọn gốc" wording). Deck notes for `problem-to-opp` already say this (done 2026-12-21); outline and practice are not touched.

**Tech Stack:** Markdown, `grep`, `python3 lint_vi.py`.

**Spec:** Winnie's request in chat (2026-12-21): "một product không có khi nào mà chỉ có 1 problem statement, nó sẽ có rất nhiều problem statement, chúng ta sẽ chọn cái problem statement nào xứng đáng để giải quyết để làm Opportunity. Trong lesson nên thể hiện điều đó". Deck reference: slide `problem-to-opp` notes (already updated).

## Global Constraints

- File: `lessons/05-research-you-can-trust/materials/research-you-can-trust-lesson.md`. Touch no other file.
- Section 4.0 table keeps the What / Why / When shape. The When cell describes a situation, not a pipeline position.
- Vietnamese goes through `vi-edit`; run `scripts/lint_vi.py` and fix every ERROR. "chúng ta" for the group, "bạn" for a learner.
- Keep terms and method names in English (problem statement, opportunity map, root, evidence, insight ID).
- No claim without a source. Do not invent a way to score problem statements. The lesson has no sourced criteria for choosing between problem statements, so the new text says the team chooses and does not name criteria (see Open Question).
- No sync (CLAUDE.md): the slide outline and practice file are not edited. Say in the final message that they now differ from the lesson.
- No commit or push unless Winnie asks.

## Review Focus

- Order of ideas: 4.0 must stay consistent with section 4 order (problem statement comes before the opportunity map). Expected: no sentence says the opportunity map comes first.
- "Đã có outcome rõ thì outcome làm gốc" must survive, so a learner does not think a problem statement is mandatory.
- Step 1 "Chọn gốc" in the opportunity map must say the root is the chosen problem statement, not any problem statement.
- A learner reads one example, not an invented ranking: the Travel Buddy example only lists what each insight points to, with IDs.

## Open Question (Winnie decides, does not block the plan)

How should the team choose between problem statements? The lesson already scores opportunities with four factors (sizing, importance, company fit, market position, step 4 of the map). Options: (a) leave the choice open and ask it as a class question (this plan's default), (b) reuse the same four factors for problem statements, (c) a rule of your own. Tell me and I add it as one sentence after Task 1.

---

### Task 1: Add the "many problem statements" idea to section 4

**Files:**
- Modify: `lessons/05-research-you-can-trust/materials/research-you-can-trust-lesson.md` (4.0 table When row at about line 359, the paragraph "Từ problem đến opportunity" at about line 372, and Step 1 of the map at about line 409)

**Interfaces:**
- Consumes: existing 4.0 table, existing paragraph "**Từ problem đến opportunity.**", existing numbered list in "Opportunity map".
- Produces: new paragraph "**Nhiều problem statement, chọn một.**" placed directly before "**Từ problem đến opportunity.**".

- [ ] **Step 1: Check the facts the example uses**

Run: `grep -n "I1\|I2\|I5" /Users/winnie.nguyen/Developer/ai-design-workflow-class/workspace-template/project/travel-app/insights/I1.md /Users/winnie.nguyen/Developer/ai-design-workflow-class/workspace-template/project/travel-app/insights/I2.md /Users/winnie.nguyen/Developer/ai-design-workflow-class/workspace-template/project/travel-app/insights/I5.md | head -20`
Expected: I1 is about planning in one place (8 to 10 tools per trip), I2 about tips travellers can trust, I5 about barriers before trying (price, privacy, friends). If any differs, use what the file says in Step 3.

- [ ] **Step 2: Replace the When cell of the 4.0 table**

Old: `Sau journey map, trước opportunity map. Nó mở Phần 3 và có thể làm gốc của cây opportunity; đã có outcome rõ thì dùng outcome làm gốc`
New: `Khi insight chỉ ra nhiều vấn đề, hoặc mỗi người trong team mô tả vấn đề một kiểu. Team chọn một câu đáng giải quyết trước, câu đó làm gốc của cây opportunity; đã có outcome rõ thì dùng outcome làm gốc`

- [ ] **Step 3: Insert the new paragraph before "Từ problem đến opportunity"**

Exact copy to insert (Vietnamese, run `vi-edit` over it first, keep numbers and IDs):

```
**Nhiều problem statement, chọn một.** Một product không chỉ có một problem statement. Insight chỉ ra nhiều vấn đề khác nhau, nên team viết nhiều câu rồi chọn câu nào đáng giải quyết trước. Chỉ câu được chọn làm gốc của một opportunity map. Các câu còn lại giữ lại, ghi lý do chưa chọn, để xem lại khi evidence đổi. Ví dụ Travel Buddy: I1 chỉ ra việc phải dùng 8 đến 10 tool mỗi chuyến, I2 chỉ ra tip địa phương khó tin, I5 chỉ ra những rào cản trước khi thử. Ba vấn đề này đều có evidence, nhưng không làm cùng lúc được. Câu hỏi cho lớp: nếu project của bạn có ba problem statement, bạn chọn câu nào làm trước, và dựa vào đâu?
```

If Step 1 shows different content for I1, I2 or I5, change only that clause.

- [ ] **Step 4: Change Step 1 "Chọn gốc" of the map**

Old fragment: `hoặc problem statement khi chưa có outcome rõ, ví dụ`
New fragment: `hoặc problem statement đã chọn khi chưa có outcome rõ, ví dụ`

- [ ] **Step 5: Check the result**

Run: `grep -n "Nhiều problem statement, chọn một\|problem statement đã chọn\|Khi insight chỉ ra nhiều vấn đề" lessons/05-research-you-can-trust/materials/research-you-can-trust-lesson.md`
Expected: three matching lines.
Run: `python3 /Users/winnie.nguyen/Developer/skills/plugins/vietnamese-writing/skills/vi-edit/scripts/lint_vi.py lessons/05-research-you-can-trust/materials/research-you-can-trust-lesson.md | tail -3`
Expected: `0 lỗi (ERROR)`. Report the WARN count as it is.

- [ ] **Step 6: Report**

Say which file changed, the lint result, and that the slide outline and practice still differ from the lesson. Do not commit.

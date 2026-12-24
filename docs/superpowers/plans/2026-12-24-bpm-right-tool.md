# BPM Talk: The Right Tool Slide Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add two slides that help listeners match a tool to a task (NN/g), start from tools they already know, and stay ready when the allowed tools change.

**Architecture:** Two new slides right after `t8-automate`: `t8-tools` (the table) and `t8-ready` (one big message), so the talk goes: six skills, pick the task, pick the tool, expect it to change, check. Winnie asked for the split on 2026-12-24. `t8-tools` uses the same light table as `t8-one-task` and `t1-process`. One linking sentence changes in the notes of `t8-judge`.

**Tech Stack:** Slides artifact `b71f0c2a-8175-420b-8faf-b17373522e87` (`project/slides/<id>.html`, `project/deck.json`).

**Spec:** Winnie's request on 2026-12-24, plus proficiency 2 "Choose the right tool" in `docs/research/reference/2026-12-24-nng-ai-ux-getting-started.md`.

## Global Constraints

- Slide in English, notes in Vietnamese through `vietnamese-writing:vi-edit`; `lint_vi.py` returns 0 errors. "chúng ta" for the group, "bạn" for one listener.
- Tool names on this slide only, because Winnie asked for them: Figma Make, Figma agent (the spelling on Figma's own site), GitHub. Every other tool stays generic ("AI chat tool", "AI coding tool").
- White background, no purple text, line-art only as one small icon on `t8-ready`, text at least 24px, pinned blocks end at or above y=952.
- NN/g is the source for the three kinds of tool only. The tool examples and the "stay ready" point are Winnie's, and the slide and notes must not credit them to NN/g.
- Read the live version just before saving and keep Winnie's edits. She changed `t8-automate` after it was built: do not touch it.
- No commit, and no outline or brief sync, unless Winnie asks.

## Review Focus

- GitHub is not an AI tool: the slide shows it beside an AI coding tool, as the place where the files live.
- "Adapt to what we are given" can sound like "use a personal account when the company blocks a tool": the notes say to ask first and to keep company data out of personal tools.
- A listener uses none of the named tools: the first column names the kind of tool, so the row still makes sense.
- The slide repeats `t8-setup`, which also names GitHub: here it is one example of where to work, there it is how to set up.
- The product name "Figma Agent" may differ from the official one: check it on Figma's own site before saving; if it differs, ask Winnie.

---

### Task 1: The right tool slide

**Files:**
- Create: artifact `project/slides/t8-tools.html`, `project/slides/t8-ready.html`
- Modify: artifact `project/deck.json` (insert `t8-tools`, `t8-ready` after `t8-automate`)
- Modify: artifact `project/slides/t8-judge.html` (first sentence of the notes)

- [x] **Step 1: Check the names** "Figma Make" and "Figma Agent" on figma.com. Expected: both match the official names, or a question to Winnie.

- [x] **Step 2: Build the slide.** Kicker `Choose tools`, title `The right tool for the job`. Column labels `Where AI works`, `For example`, `Good for`. One click per row:

| Where AI works | For example | Good for |
|---|---|---|
| Its own app | An AI chat tool | Thinking and first drafts |
| Inside an app you know | Figma Make, Figma agent | Screens and prototypes |
| Next to your files | An AI coding tool, with GitHub | Changes you accept or reject |

Second slide, `t8-ready`, two lines at 112px, second line on click: `Use what you are allowed.` / `Expect it to change.`
Source line at top 900: `Three kinds of tool: Nielsen Norman Group, 2026 · examples are ours`

- [x] **Step 3: Write the notes** in this order (points 1 to 3 on `t8-tools`, 4 and 5 on `t8-ready`):
  1. Link from the matrix: the task is picked, now where to do it. No tool fits every task.
  2. One short point per row, with one everyday example for a BA, a PO or a Designer.
  3. Start with a tool the team already uses, so there is less to learn at once.
  4. Some companies allow a tool, some block it, and the list changes. Learn the way of working (describe the task, give context, check the result), because it moves with you to the next tool.
  5. If a tool is not allowed, ask the person in charge. Do not move company data to a personal account.

- [x] **Step 4: Change the link in `t8-judge`** from `Chọn được việc rồi thì tới kiểm tra,` to `Chọn được việc và công cụ rồi thì tới kiểm tra,`.

- [x] **Step 5: Verify.** `lint_vi.py` on the changed files: 0 errors. `check_deck.py` on a full copy: `0 ERROR, 0 WARN`. Look at the slide in a local preview: no text overlaps, every row fits on two lines or fewer.

- [x] **Step 6: Save** the four files with the live version as `base_version`. Expected: the deck has 60 slides, `t8-tools` is number 47 and `t8-ready` is number 48.

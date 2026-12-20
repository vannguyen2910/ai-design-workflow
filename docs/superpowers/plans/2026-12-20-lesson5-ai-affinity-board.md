# Lesson 5 AI Affinity Board Example Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give Lesson 5 one picture of what "AI helps theming for affinity mapping" looks like: a board of sticky notes the AI grouped from the Delivery App transcripts, shown right after the "How to group themes" slide.

**Architecture:** One self-contained HTML board (sticky notes in five columns: four AI themes plus "Not in any theme yet"), built from the real Delivery App data already in the course case, rendered to a PNG, then referenced by a new IMAGE slide in the slide outline. Quotes are checked against the raw transcripts before rendering.

**Tech Stack:** Static HTML/CSS (same tokens as `three-steps-with-ai.html`), headless Chrome for the PNG, `python3` for the quote check and `lint_vi.py`.

**Spec:** Winnie's request in chat (2026-12-20, while viewing the Lesson 5 deck slide "How to group themes"): she has no illustrative example of AI helping with theming for affinity mapping. Data source: `assets/starter-files/course-case/synthesis-example.md` section 4.1 (step 1a) and its "Appendix · Chỉ mục quote".

## Global Constraints

- Data: only the Delivery App case, two interviews (`assets/starter-files/course-case/raw/I01.txt`, `I02.txt`), quote codes `I-01` to `I-15`, people `P1`, `P2`. No real names, no AI tool names (say "AI").
- Theme names and the grouping are exactly step 1a of `synthesis-example.md`: Khung giờ giao (I-02, I-07, I-10, I-14), Huỷ hoặc đổi đơn (I-03, I-04, I-11), Thời gian chờ (I-05, I-13), Giá và phí giao (I-08, I-15, second half of I-13), Not in any theme yet (I-01, I-09, I-06, I-12). Do not show the validate step on this picture.
- Every quote is word for word from the transcripts. A long quote may be cut to a continuous piece and marked with "…". Never reword.
- Style: white background, ink text `#2d3142`, Geist sans for text, Geist Mono for codes; purple only on the title accent (memory: slide-less-purple). Text on the PNG no smaller than 24px at 1920x1080 (Slides limit).
- Terms and method names in the slide notes stay in English (Winnie's request of 2026-12-20); sentences stay Vietnamese. No "nối". No duration on slides.
- Slide-outline only. Do not edit the deck Artifact `4AFDgey1QNAkFuXdiRGvvu` or `research-you-can-trust-lesson.md` (sync only on request); say they now differ.
- No commit or push unless Winnie asks.

## Review Focus

- A quote on the board that is not in the transcripts (AI-style paraphrase): checked in Task 1.
- I-13 belongs to two themes (second half is price): shown once under Thời gian chờ and as a marked duplicate half under Giá và phí giao, not silently placed in one.
- The "Not in any theme yet" column must be on the picture, with its four notes; without it the picture hides what AI skipped.
- Text too small to read when projected: check on the rendered PNG at full size.
- The picture must not imply the grouping is final: caption says "first pass, not edited yet".

---

### Task 1: Quote data and verbatim check

**Files:**
- Create: `lessons/05-research-you-can-trust/assets/ai-affinity-board.data.json`
- Test: `$SCRATCH/check_board_quotes.py` (scratch, not committed)

**Interfaces:**
- Produces: `ai-affinity-board.data.json` with `{"columns":[{"theme": str, "notes":[{"code": "I-02", "who": "P1", "quote": str, "duplicate": bool}]}]}`. Task 2 reads it.

- [ ] **Step 1: Fill the data file.** Take each quote's text from the "Appendix · Chỉ mục quote" of `synthesis-example.md` and the column assignment from step 1a (Global Constraints). Five columns in that order. I-13 appears in Thời gian chờ in full and in Giá và phí giao as `"duplicate": true` with only its second half.
- [ ] **Step 2: Write the failing check.** `check_board_quotes.py` loads the JSON, normalises both sides with the same quote-folding and whitespace rules as `docs/research/tooling/hub_quote_check/check_quotes.py` (`_norm`), and asserts every `quote` (with "…" splitting it into pieces, each piece checked) is a substring of `raw/I01.txt` or `raw/I02.txt` text. Also asserts: five columns, 15 distinct codes `I-01` to `I-15`, and exactly one `duplicate`.
- [ ] **Step 3: Run it.** `python3 $SCRATCH/check_board_quotes.py`. Expected first run: FAIL on any quote not word for word. Fix the data (never the check) until it prints `OK 15 codes, 0 mismatches`.

### Task 2: Build the board HTML and render the PNG

**Files:**
- Create: `lessons/05-research-you-can-trust/assets/ai-affinity-board.html`
- Create: `lessons/05-research-you-can-trust/assets/ai-affinity-board.png`

**Interfaces:**
- Consumes: `ai-affinity-board.data.json` (Task 1). The HTML inlines the data (no fetch, so it opens from disk).
- Produces: a 1920x1080 PNG used by Task 3.

- [ ] **Step 1: Write the HTML.** Header row: kicker "Example · AI's first pass", title "AI groups *the quotes*" (accent on the italic), caption line "First pass from two clean transcripts. Not edited yet." Below: five columns, each a theme heading plus sticky notes (quote text, then `I-02 · P1` in mono). The last column is styled quieter (dashed outline) and titled "Not in any theme yet". The duplicate note carries a small "half of I-13" tag. Layout fits 1920x1080 with no scroll; notes use 24px or larger.
- [ ] **Step 2: Render.** `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --hide-scrollbars --window-size=1920,1080 --virtual-time-budget=8000 --screenshot=lessons/05-research-you-can-trust/assets/ai-affinity-board.png file://$PWD/lessons/05-research-you-can-trust/assets/ai-affinity-board.html`
- [ ] **Step 3: Look at the PNG** with the Read tool. Expected: all 15 notes plus the duplicate visible, nothing cut off, smallest text readable, fonts loaded (not a fallback serif). Fix the HTML and re-render until true.

### Task 3: Add the slide to the outline

**Files:**
- Modify: `lessons/05-research-you-can-trust/materials/research-you-can-trust-slide-outline.md` (insert after the `### STEPS · How to group themes` block, before `### DIAGRAM · Insight statement`).

**Interfaces:**
- Consumes: `ai-affinity-board.png` (Task 2).

- [ ] **Step 1: Insert one slide block** in the outline's existing field order:
  - `### IMAGE · AI's first pass`, Kicker `Example · AI's first pass`, Title `AI groups *the quotes*`.
  - On-slide: one line "Delivery App, two interviews, 15 quotes. AI's first pass, not edited yet." and the image reference.
  - `Ví dụ: Có (Delivery App, dữ liệu thật của khoá).` `Câu hỏi hay gặp: None.`
  - Speaker notes (Vietnamese sentences, English terms): link back to the manual affinity map slide; point to the four themes and the "Not in any theme yet" column; say I-13 is split across two themes and that AI shows what it skipped; say the next step is validate (a pattern or just a topic label, who is missing), pointing to the appendix table. One class question, about which note the team would move.
  - Visual hint line in the same style as the neighbouring IMAGE slide.
- [ ] **Step 2: Fix the earlier slide's hand-off line.** In the notes of `How to group themes`, no change unless its last line says the next slide is Insight; if so, change it to say the next slide shows the result.
- [ ] **Step 3: Lint.** `python3 /Users/winnie.nguyen/Developer/skills/plugins/vietnamese-writing/skills/vi-edit/scripts/lint_vi.py lessons/05-research-you-can-trust/materials/research-you-can-trust-slide-outline.md`. Expected: 0 ERROR; fix any WARN the new block adds.
- [ ] **Step 4: Report.** List the new files, the lint result, and one line: the deck Artifact and the lesson file do not have this slide yet, and the outline slide count is now 131. No commit.

## Option notes (for Winnie, not tasks)

- **Real chat screenshot** (prompt plus AI answer): most honest, but needs one real run and cropping out the tool's name. Can replace the board later.
- **Short screen recording** of AI grouping: more effort, belongs in `demo/` (Zoom, then cut).

# 12-Lesson Restructure (Folders, Site, Weeks 1 and 2) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The site shows 6 weeks with numbered lessons, and Lessons 1 to 4 each have their own lesson, practice, outline and deck.

**Architecture:** One folder per lesson, `lessons/<NN>-<slug>/`. URLs come from the slug, so odd lessons keep their slug and old links keep working. Week = `Math.ceil(num / 2)`.

**Tech Stack:** Astro Starlight site in `site/`, `node --test`, Markdown, Artifact Slides decks.

**Spec:** `docs/superpowers/specs/2026-12-13-course-12-lessons-design.md`

Weeks 3 to 6 get their own plans. Lesson 3 is taught Thu 17/12 (Tasks 1, 2, 3, 5, 6 first). Lesson 4 is taught Sun 20/12.

## Global Constraints

- Move and split existing text. Write new text only for transitions between lessons and the items the spec lists.
- No theory appears in two lessons.
- All Vietnamese goes through the `vi-edit` skill; run `lint_vi.py` on changed files and fix every ERROR.
- In decks and notes: "chúng ta" for the class, "bạn" to a learner. No durations on slides except activity milestone slides. No names of specific AI products.
- Lesson, outline, practice and deck of one lesson must match.
- Practice tasks are tagged `(Homework)`, `(In class)` or `(Homework, sau buổi)`. Even-lesson homework uses `(Homework, sau buổi)`.
- Do not commit or push unless Winnie asks.

## Review Focus

- Lessons 5, 7, 9, 11 are not split yet: their card must still show both sessions (test in Task 1).
- "mục N" and "Lesson N" references pointing at the old numbering (grep in Tasks 3, 5, 7).
- Images and relative links broken after text moves to a new folder (Task 9 build and link test).
- Speaker notes still saying "buổi 2" or the old lesson number (Tasks 4, 6, 8).
- Public deck copy in `site/public/decks/` still showing removed slides (Tasks 4, 6).

---

### Task 1: Site groups lessons by week

**Files:**
- Modify: `site/scripts/lessons.mjs`, `site/scripts/lesson-pages.mjs` (`renderOverview`), `site/src/components/WeekCard.astro`, `site/src/components/Sidebar.astro`
- Test: `site/scripts/lessons.test.mjs`, `site/scripts/lesson-pages.test.mjs`

**Interfaces:**
- Produces: `WEEK_TITLES: string[]` = `['AI Foundation', 'Discover the Problem', 'Turn Research into Insights You Can Trust', 'Explore Ideas', 'AI Prototyping', 'Test with Real Users']`; `weekOf(num: number): number`; `weekGroups(num: number, tasks)` (first argument was `slug`); `<WeekCard lesson={slug} num={num} tasks={...} />`.

- [ ] **Step 1: Replace the two `weekGroups` tests**

```js
test('weekOf: two lessons per week', () => {
	assert.deepEqual([1, 2, 3, 4, 11, 12].map(weekOf), [1, 1, 2, 2, 6, 6]);
	assert.equal(WEEK_TITLES.length, 6);
});

const titles = (groups) => groups.map((g) => [g.title, g.tasks]);

test('weekGroups: a split odd lesson is theory then homework', () => {
	assert.deepEqual(titles(weekGroups(3, [{ title: 'A', kind: 'homework' }])), [['Trên lớp', ['Học lý thuyết']], ['Homework', ['A']]]);
});

test('weekGroups: an even lesson opens with the homework review', () => {
	const g = weekGroups(4, [{ title: 'B', kind: 'inclass' }, { title: 'C', kind: 'after' }]);
	assert.deepEqual(titles(g), [['Trên lớp', ['Review homework', 'Học lý thuyết', 'B']], ['Homework', ['C']]]);
	assert.equal(g[1].when, '');
});

test('weekGroups: an odd lesson not yet split still shows both sessions', () => {
	const g = weekGroups(5, [{ title: 'A', kind: 'homework' }, { title: 'B', kind: 'inclass' }]);
	assert.deepEqual(titles(g), [['Buổi 1', ['Học lý thuyết']], ['Homework', ['A']], ['Buổi 2', ['B']]]);
});
```

In `lesson-pages.test.mjs`, the first test also asserts `assert.match(out, /num=\{3\}/);`.

- [ ] **Step 2: Run, expect FAIL**: `node --test "site/scripts/*.test.mjs"`
- [ ] **Step 3: Implement.** `weekGroups`: even is `num % 2 === 0`; group order stays theory, homework, inclass, after, other; empty groups dropped. Untagged tasks keep the `Practice` group. Homework keeps `Deadline: ${HOMEWORK_DUE}`.
- [ ] **Step 4: Sidebar.** Under "Lessons", one `.group` label `Tuần N: <title>` per week, then `Lesson <num>` items (today they read `Week <num>`). Keep the expanded sub-pages and due tag.
- [ ] **Step 5: Run, expect PASS**, same command.

### Task 2: Renumber folders

**Files:** folder moves; `lessons/README.md`, `assets/SOURCES.md` and any live file naming an old folder (leave `docs/`).

- [ ] **Step 1:** `git mv lessons/06-test-with-real-users lessons/11-test-with-real-users`, `05-ai-prototyping` to `09-`, `04-explore-ideas` to `07-`, `03-research-you-can-trust` to `05-`, `02-discover-the-problem` to `03-`.
- [ ] **Step 2:** `grep -rnE '0[2-6]-(discover|research-you|explore|ai-proto|test-with)' README.md lessons course assets .claude site/scripts site/src` and fix every hit.
- [ ] **Step 3:** `cd site && npm run build && node --test "scripts/*.test.mjs"`, expect PASS; `sh .claude/skills/publish-hub/check-layout.sh` prints nothing.

### Task 3: Split Week 1

**Files:**
- Create: `lessons/02-ai-agent/materials/ai-agent-{lesson,practice}.md`; `lessons/02-ai-agent/assets/` for images only §7 and §8 use
- Move: `…/design-process-with-ai-session-2-slide-outline.md` to `lessons/02-ai-agent/materials/ai-agent-slide-outline.md`
- Modify: `lessons/01-design-process-with-ai/materials/*`, `site/scripts/{lessons,lesson-pages}.mjs` and their tests

- [ ] **Step 1: Lesson docs.** Lesson 1 keeps §1 to §6 plus practice section, appendix and limits. §7 and §8 become §1 and §2 of Lesson 2. Titles: `Set Up Your AI Workspace`, `AI Agent`. Rewrite intro, content list and outcomes so each lesson lists only its own. Lesson 2 `slides:` is the current `slides-session-2` URL; remove `slides-session-2` from Lesson 1.
- [ ] **Step 2: Practice.** Lesson 1 keeps tasks 1 and 2 `(Homework)`, title `Set Up Your Project Folder`. Lesson 2 gets old tasks 3 to 7 `(In class)` and 8 to 10 `(Homework, sau buổi)`, renumbered 1 to 8, title `Skill, Agent and Hub`. Move each example, check item and troubleshooting row with its task.
- [ ] **Step 3: Reference file** stays in Lesson 1; move only entries that are about agents or data safety.
- [ ] **Step 4: Remove the second-deck code** (`deckCopy2`, `slides-session-2` in `renderSlidesPage`) and its test `a lesson with two session decks…`.
- [ ] **Step 5:** `grep -rnE 'mục [0-9]|Lesson 1|buổi 2|session-2' lessons/0[12]*/materials` and fix every stale hit.
- [ ] **Step 6:** Tests and build as in Task 2 Step 3, expect PASS.

### Task 4: Week 1 decks

**Decks:** Lesson 1 `Dmc6zgaZrHQYunwHCeCVXa`, Lesson 2 `RVnNdxjpRYLFYYQn8RS6qk`. Use the `teaching:teaching-slide-deck` skill.

- [ ] **Step 1:** Cover, kickers, title and notes say `Lesson 1` / `Lesson 2`; no "buổi 2 của Lesson 1". Match both outlines.
- [ ] **Step 2:** Lesson 2 deck opens with a short review-homework slide after the agenda, unless it already has one. Mirror in the outline.
- [ ] **Step 3:** Re-import the Lesson 1 public copy: `node site/scripts/import-deck.mjs <download> design-process-with-ai`; open it and check the cover.

### Task 5: Split Week 2 text

**Files:**
- Create: `lessons/04-ingest-data/materials/ingest-data-{lesson,practice,slide-outline}.md`, `lessons/04-ingest-data/assets/`
- Modify: `lessons/03-discover-the-problem/materials/*`

- [ ] **Step 1: Lesson docs.** `Break the Brief` keeps §1 to §4 and the three appendices. `Ingest Data & AI Principles` takes §5 and §6 as §1 and §2. §7 (hub) and §8 (worked example) are split by the section each item supports. Move the images each text uses.
- [ ] **Step 2: Lesson 3 practice**, all `(Homework)`: 1 Break the brief (without the principles bullet), 2 Research plan and interview prep, 3 User interview. Task 3 includes: "Chưa hẹn được user thật thì hai bạn cùng lớp phỏng vấn lẫn nhau trước Chủ nhật, và ghi rõ đó là buổi tập." Keep the consent and raw-transcript bullets.
- [ ] **Step 3: Lesson 4 practice:** 1 Ingest data `(In class)`; 2 "Viết principles nháp cho project" `(Homework, sau buổi)`; 3 "Đóng gói cách ingest thành skill" `(Homework, sau buổi)`; 4 "Đưa kết quả lên hub" `(Homework, sau buổi)`.
- [ ] **Step 4: Outlines.** Lesson 4 outline gets the slides listed in Task 7; Lesson 3 outline drops them.
- [ ] **Step 5:** `grep -rnE 'Lesson [0-9]|mục [0-9]' lessons/0[34]*/materials` and fix (old "Lesson 3" is now Lesson 5).
- [ ] **Step 6:** Tests and build, expect PASS.

### Task 6: Lesson 3 deck (before 17/12)

**Deck:** `5imC8V6rhuh6XrztMw32F6`, matched to the Lesson 3 outline.

- [ ] **Step 1:** Remove the slides from `SECTION DIVIDER · Ingest data` to `RECAP · Ingest data`, all of section 6 Principles, and `Quick check principles`. Keep their HTML for Task 7.
- [ ] **Step 2:** Update cover, agenda, kickers to `Lesson 3`, the next-lesson statement to Lesson 4, and the PRACTICE slide to the Task 5 Step 2 homework.
- [ ] **Step 3:** Re-import `discover-the-problem`; check the public copy has no removed slide and no speaker notes.

### Task 7: Lesson 4 deck (before 20/12)

**Deck:** new artifact titled `Lesson 4 · Ingest Data & AI Principles`, built from the slides removed in Task 6. Leave the old practice deck `JTUcHD6X2rccouLmAYjZ1Z` as it is.

- [ ] **Step 1:** Order: cover, agenda, review homework, ingest data slides, principles slides, quick check, activity opener (purple, line art, title plus one sentence), PRACTICE ingest data (reuse the practice deck's ingest slides), take-home homework, Q&A, takeaway.
- [ ] **Step 2:** Put the deck URL in `slides:` of the Lesson 4 lesson file; remove `practice_slides` from Lesson 3 and `slides:` from both practice files.
- [ ] **Step 3:** Outline matches the deck slide by slide; `grep -nE 'Lesson [0-9]|buổi'` on it and check each hit.

### Task 8: Lesson numbers everywhere else

**Files:** `course/introduction.md`, `course/preparation.md`, `course/project/{brief,context}.md`, `README.md`, `lessons/README.md`, `lessons/00-program-intro/materials/*` and its deck, `.claude/skills/{new-batch,homework-check,session-playback}/SKILL.md`, lesson, practice and reference files of Lessons 5, 7, 9, 11.

- [ ] **Step 1:** Map old to new: Lesson 1.2→2; 2→3 (ingest, principles→4); 3→5 (insight hub→6); 4→7 (visual direction→8); 5→9 (second view, share, build→10); 6→11 (report, handoff, live test→12). Replace "Practice N" with the matching lesson number. Edit hit by hit, no blind replace.
- [ ] **Step 2:** Rewrite the roadmap table and "Cách học" in `introduction.md`, the practice flow and week table in `brief.md`, and the schedule bullets in `preparation.md` to the odd/even structure.
- [ ] **Step 3:** `grep -rnE '\bPractice [1-6]\b|theory rồi practice|Buổi theory' course lessons README.md` and check each hit.
- [ ] **Step 4:** Program-intro deck: change only slides that describe the old structure, with its outline; re-import `program-intro`.

`course/landing/` is left for a separate request; report its old wording to Winnie.

### Task 9: Final check

- [ ] `node --test "site/scripts/*.test.mjs"` PASS; `cd site && npm run build` with no broken-link warnings.
- [ ] `check-layout.sh` prints nothing; `lint_vi.py` on every changed `.md` shows 0 ERROR.
- [ ] In the preview: sidebar shows Tuần 1 to 6; Lessons 1 to 4 open every tab; old URLs `lessons/design-process-with-ai/overview/` and `lessons/discover-the-problem/overview/` open; screenshot for Winnie.
- [ ] Report changed files and ask Winnie whether to commit and push.

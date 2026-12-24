# BPM Talk: Six AI Skills Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fold NN/g's six AI proficiencies into the existing skills cluster and send each role home with one task to try this week.

**Architecture:** No new section. `t8-skills-map` becomes a six-card overview that leads into the existing Judge, Set up and Protect slides. One new slide, `t8-one-task`, closes the cluster.

**Tech Stack:** Slides artifact `b71f0c2a-8175-420b-8faf-b17373522e87` (`project/slides/<id>.html`, `project/deck.json`).

**Spec:** `docs/research/reference/2026-12-24-nng-ai-ux-getting-started.md` plus Winnie's answers on 2026-12-24: merge into the skills cluster, takeaway is one task this week, examples per role.

## Global Constraints

- Slides in English, speaker notes in Vietnamese through `vietnamese-writing:vi-edit`, then `lint_vi.py` with 0 errors. "chúng ta" for the group, "bạn" for one listener.
- Role examples are labelled as examples. No invented story about Winnie, ACB or a learner. No AI tool names. No activities, no durations.
- Source on slide: `Nielsen Norman Group, Tanner Kohler, 2026`. Paraphrase only.
- Cards: white, `2px solid #1a1325`, radius 22px, line-art SVG `viewBox="0 0 200 140"` stroke 1.4, no numbers, no highlighted card. Text at least 24px; pinned blocks end at or above y=952.
- Read each file and the live version just before writing; Winnie edits the deck while we work.
- No commit, no outline or brief sync unless Winnie asks.

## Review Focus

- A listener meets "Judge / Set up / Protect" with no introduction: each matching card on the overview carries that tag.
- Data safety looks like it comes from NN/g: it does not. Protect is named only in the bottom line, outside the sourced cards.
- `t7-habit` already asks "What changes next week?": `t8-one-task` asks for a task to hand to AI, `t7-habit` for a habit. The notes of `t8-one-task` say this in one sentence.
- The cluster grows past the 120 minutes: net change is +1 slide.
- Winnie edited `t8-skills-map` since this plan was written: keep her wording and ask before replacing it.

---

### Task 1: Six-skill overview

**Files:**
- Modify: artifact `project/slides/t8-skills-map.html`

**Interfaces:**
- Produces: the tags `Set up` and `Judge`, which `t8-judge` and `t8-setup` already use as titles.

- [ ] **Step 1: Rewrite the slide** on white. Kicker `What to build`, title `Six AI skills`. Cards in 3 columns × 2 rows (left 96 / 684 / 1272, width 552, height 290, top 260 and 570), one click per row.

| Card title | Line | Tag | Line-art |
|---|---|---|---|
| Pick tasks | Frequent work that need not be perfect | none | stacked cards, one ticked |
| Choose tools | Match the tool to the task | none | three different tools |
| Give context | Say what AI needs to know, no more | Set up | folder with two files |
| Delegate | Describe the finished result | Set up | arrow to a flag |
| Set up agents | Only the access it needs | Set up | key and checklist |
| Check output | You are accountable for it | Judge | magnifier on a document |

Bottom line (third click, top 872): `Next: Judge, Set up, and Protect your data.` Source line at top 912.

- [ ] **Step 2: Write the notes:** the question the slide answers; one sentence per card; NN/g lists six skills and does not cover data safety, which is why Protect is added. Drop the old `[to confirm]` about Anthropic's framework, since this grouping no longer uses it.

- [ ] **Step 3: Verify.** Run `lint_vi.py` (0 errors) and `check_deck.py` on a downloaded copy (no error for this slide).

### Task 2: One task this week

**Files:**
- Create: artifact `project/slides/t8-one-task.html`
- Modify: artifact `project/deck.json` (insert `t8-one-task` after `t8-data-numbers`)

**Interfaces:**
- Consumes: the "Pick tasks" rule from Task 1.

- [ ] **Step 1: Build the slide** on white. Kicker `This week`, title `Hand over one task`. Three equal line-art cards:

| Card | Example |
|---|---|
| BA | Turn meeting notes into a list of action items |
| PO | Group this week's feedback into themes |
| Product Designer | Write five versions of an error message |

Bottom line: `Frequent, easy to check, low risk if wrong.` Source line: `Examples by role · selection rule adapted from Nielsen Norman Group, 2026`.

- [ ] **Step 2: Write the notes:** these are examples, pick your own; remove personal and company data before pasting anything; this is a task for AI, the habit slide later is about how you work. One question for the audience.

- [ ] **Step 3: Verify** as in Task 1, then re-read `deck.json` and confirm the order `t8-data-numbers, t8-one-task, divider-06`.

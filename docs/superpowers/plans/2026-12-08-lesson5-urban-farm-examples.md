# Lesson 5 Urban Farm Examples Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show the Lesson 5 concepts on Winnie's real Urban Farm work.

**Architecture:** Four "Real project" slides, each placed right after the concept it shows. The Delivery App stays the teaching example; no existing slide is replaced.

**Tech Stack:** Artifact Slides deck `f829ee96-ae9d-4ca4-b7d1-97125373507d`, images uploaded as deck assets.

**Spec:** this file plus the screenshots in `lessons/05-ai-prototyping/assets/urban-farm/` (taken 2026-12-08 from the prototype folder and Figma file `l3ljRyLrj9ZwnzqeLGrfzZ`).

## Global Constraints

- Slides and outline slide content in English; notes and lesson in Vietnamese; `lint_vi.py` 0 ERROR on Vietnamese.
- Re-read the live deck before saving. Text at least 24px. No emoji. No AI tool names.
- The deck is open to outside guests: Winnie confirms Urban Farm may be shown before Task 1.
- Do not edit the Urban Farm prototype or Figma file.
- Say "found while checking the prototype". Do not say "user testing" unless Winnie confirms real sessions.
- Commit only when Winnie asks.

## Review Focus

- A screenshot unreadable at slide size: crop to the part the slide talks about.
- Prototype fixed before class: screenshots stay dated 2026-12-08 in the notes.
- Class time: 50 slides becomes 54; notes of `share-html`, `package-optional`, `proto-hub` say they can be skipped.

## Slides

| New id | After | Title | Images | On slide |
|---|---|---|---|---|
| `uf-layers` | `template-what` | `Urban Farm: three layers` | `figma-buttons.png` (crop left third), `proto-cart.png`, `proto-checkout.png` | `Token: colours from tokens.css` / `Component: one button for every screen` / `Template: Cart and Check out share one layout` |
| `uf-wrong` | `prototype-limits` | `Looked fine, was wrong` | `issue-extra-price.png`, `issue-cart-total.png` (crop to the phone) | `The button says €10 extra is included` / `The cart charges €20` |
| `uf-button` | `fix-layer` | `Figma is green, the build is dark` | `figma-cart.png` (crop to the button), `proto-cart.png` | `Every screen has the dark button` / `Where do you fix it?` then reveal `Component: the wrapper never asks for the primary colour` |
| `uf-pattern` | `rules-as-decisions` | `A real pattern file` | none (text card from `patterns/delivery-choice.md`) | `When: the person opens Delivery type from Check out` / `Use: radio list, then stall or address, then date and time` / `Because: pick up and delivery need different information` / `Not for: subscription schedule changes` |

| `uf-folder` | `one-view-what` | `A real project folder` | `file-folder.png` | `One folder per job: rules, design system, templates, patterns` |
| `uf-rules` | `rules-what` | `A real rules file` | `file-agents.png`, `file-rule-tokens.png` | `AGENTS.md is a short index` / `Each rule file has Do, Don't and a Check` |

`uf-pattern` uses `file-pattern-delivery.png` instead of a text card. Slide text must stay at 24px or more, so crop each file image to the few lines being discussed before placing it (pattern: When/Use/Because/Not for; AGENTS.md: the four "Always" rules). `file-known-gaps.png` goes in the notes of `prototype-limits` only. With these two the deck goes from 50 to 56 slides; build them in Task 2 and set `slide_count: 56`.

---

### Task 1: Layers and the wrong screen

- [ ] **Step 1:** Upload the five images for `uf-layers` and `uf-wrong` as deck assets; build both slides.
- [ ] **Step 2:** `uf-wrong` notes: ask the class to find the problem before the second click; also point at the photo (potatoes page shows no potatoes).
- [ ] **Step 3:** Headless screenshot of both. Expected: all text readable, nothing past the 96px margin.

### Task 2: Button colour and pattern file

- [ ] **Step 1:** Build `uf-button` and `uf-pattern`; answer on `uf-button` appears after one click.
- [ ] **Step 2:** `uf-button` notes: `design-system/components/actions.js`, `Btn` passes `variant: 'contained'` and no colour, so the library's dark default is used. Also the token example: `tokens.css` darkens Figma's green for WCAG AA in one place.
- [ ] **Step 3:** Headless screenshot. Expected: as Task 1.

### Task 3: Publish and sync

- [ ] **Step 1:** Publish the four slides and `deck.json`.
- [ ] **Step 2:** Add four outline blocks (`slide_count: 54`) and a lesson section `Ví dụ thật: Urban Farm` with the same four points.
- [ ] **Step 3:** Lint lesson and outline. Expected: no new ERROR.

## Examples still missing

| Slide | What would make it real | Who |
|---|---|---|
| `two-prompts` | One Urban Farm screen built twice: vague prompt, then with `AGENTS.md` | I can build it |
| `req-element` | Requirements with IDs (R1, R2) for Check out | Winnie writes or approves |
| `prototype-question`, `two-teams` | The question Urban Farm's prototype answers, and who saw it | Winnie |
| `live-site` | A published link (the prototype is not published) | Winnie decides |
| Test results | What real users did, if there were sessions | Winnie |

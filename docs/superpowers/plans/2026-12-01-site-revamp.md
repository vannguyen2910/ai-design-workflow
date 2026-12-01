# Course site revamp (D2 app shell + week navigation) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the learner site to the approved D2 look and make every lesson a week hub (sidebar sub-pages, segmented tabs, week checklist, class video page).

**Architecture:** Stay on Starlight 0.42 and override its shell components (`Sidebar`, `Header`, `PageFrame`, `PageTitle`, `ThemeSelect`). All styling goes through three token layers (brand → roles → Starlight). Lesson data (week tasks, videos, current lesson) is derived in `site/scripts/lessons.mjs` and written into generated `.mdx` pages by `site/scripts/lesson-overviews.mjs`, as today.

**Tech Stack:** Astro 7, @astrojs/starlight 0.42, plain CSS custom properties, `node:test` for unit tests. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-01-site-revamp-design.md` (read it first; the visual reference is option D2 in `.superpowers/brainstorm/30977-1796125177/content/app-shell.html`).

## Global Constraints

- Work on a branch (`site-revamp`). Commit only if Winnie has said to commit in this session (repo CLAUDE.md); otherwise leave changes staged-free and report.
- No new npm dependencies. Icons are inline SVG, line style, stroke 1.6.
- Components and `custom.css` use **role tokens only**: no raw hex, no font names outside `site/src/styles/tokens/`.
- Brand values (verbatim): paper `#FFFFFF`, ink `#14123A`, indigo `#4A3FEF`, chartreuse `#DDF247`, pink `#FF5CB8`, soft `#ECEAFF`, indigo-light `#A59FF7`, muted `#5B5880`. Font Manrope 500/600/700/800.
- Light theme only; no theme toggle.
- Status colours: In class = indigo dot, Homework = pink dot, "Mới" = chartreuse pill with ink text. Chartreuse never as text on white.
- Accessibility: text contrast ≥ 4.5:1, visible keyboard focus (3px ink outline, 3px offset), tap targets ≥ 44px tall on phones, no motion without `prefers-reduced-motion` guard, ≥16px side gutters, no horizontal page scroll at 375px.
- Existing URLs keep working: `/lessons/<slug>/{overview,lesson,practice,reference}/`, `/classes/<batch>/…`, redirect `/project/topic-primer`. All internal links include the base `/ai-design-workflow` (use `import.meta.env.BASE_URL`).
- Vietnamese UI copy is exactly: "Bắt đầu", "Lessons", "Project", "Classes", "Tổng quan", "Lý thuyết", "Thực hành", "Video lớp", "Tài liệu", "Tuần này bạn cần", "Đọc Lý thuyết", "Trước buổi học", "In class", "Homework", "Mới", "Mở slide", "Chưa có video", "Tìm kiếm". Any new Vietnamese sentence goes through the `vi-edit` skill and `lint_vi.py`.
- Unit tests: `node --test site/scripts` from the repo root. Build: `npm run build` in `site/`.

## Review Focus

1. **Lesson with no practice or reference file** → those tabs and sidebar items are hidden; week card shows only the "Đọc Lý thuyết" row. Test in Task 2 (`parseWeekTasks` on empty text) and Task 3 (generator with `practice: null`).
2. **Practice titles containing `{`, `<`, `&` or quotes** → rendered literally, build doesn't break (MDX). Test in Task 3.
3. **`localStorage` throws or is empty** (private window) → checklist renders unticked and still works for the session. Test in Task 6.
4. **Phone width 375px** → no horizontal scroll; the five tabs scroll inside their own row, sidebar opens from the existing mobile menu. Checked in Task 7.
5. **Links under the `/ai-design-workflow` base** → tab, sidebar, breadcrumb and video links all resolve on the deployed site, not only on `localhost`. Checked in Task 7 by crawling `dist/` for broken internal links.

---

### Task 1: Token layers, font, light-only theme

**Files:**
- Create: `site/src/styles/tokens/brand.css`, `site/src/styles/tokens/roles.css`, `site/src/styles/tokens/starlight.css`
- Modify: `site/public/brand/tokens.css` (add ink-derived greys), `site/src/styles/custom.css` (rewrite), `site/astro.config.mjs` (`customCss`, `components.ThemeSelect`)
- Create: `site/src/components/ThemeSelect.astro` (renders nothing)
- Test: `site/scripts/tokens.test.mjs`

**Interfaces:**
- Produces role tokens every later task uses: `--canvas`, `--surface`, `--surface-hover`, `--text`, `--text-muted`, `--text-faint`, `--line`, `--accent`, `--status-inclass`, `--status-homework`, `--badge-new-bg`, `--badge-new-text`, `--primary-bg`, `--primary-text`, `--radius-panel` (14px), `--radius-card` (12px), `--radius-control` (9px), `--shadow-panel`, `--font-sans`, `--w-body` 500, `--w-medium` 600, `--w-strong` 700, `--w-head` 800, `--focus-ring`.

- [ ] **Step 1: Write the failing test** `tokens.test.mjs`:
  - `test('no raw colours or font names outside tokens')`: walk `site/src/components/**/*.astro` and `site/src/styles/custom.css`; assert no match for `/#[0-9a-fA-F]{3,8}\b/`, `/rgba?\(/`, `/Manrope|Public Sans/`.
  - `test('roles only reference brand tokens')`: every `var(--x)` in `roles.css` names a property declared in `brand.css`.
  - `test('brand values')`: `brand.css` declares `--indigo: #4A3FEF`, `--chartreuse: #DDF247`, `--pink: #FF5CB8`, `--ink: #14123A`.
- [ ] **Step 2: Run** `node --test site/scripts/tokens.test.mjs` → FAIL (files missing, custom.css has hex).
- [ ] **Step 3: Implement.** `site/public/brand/tokens.css` stays the single source of brand values (landing-v2..v6 link it); add the ink-derived greys there (`--ink-60`, `--ink-45`, `--ink-12`, `--ink-07`, `--canvas-grey: #F3F3F6`). `tokens/brand.css` is only the Manrope Google Fonts `@import` (500;600;700;800) plus `@import '../../../public/brand/tokens.css';`. The `brand values` test reads `public/brand/tokens.css`. `roles.css` maps roles to brand vars. `starlight.css` sets `--sl-font: var(--font-sans)` and the light `--sl-color-*` scale from roles for `:root` and `:root[data-theme='light']`. Rewrite `custom.css` with role tokens only, dropping the Minimal theme, the dark block and the `.lesson-card*` styles (Task 3 replaces them); keep the TOC, workspace and lp-preview rules, converted to roles. `customCss` order: brand, roles, starlight, custom.
- [ ] **Step 4: Force light.** `ThemeSelect.astro` renders only `<script is:inline>` that sets `document.documentElement.dataset.theme = 'light'` and writes `starlight-theme` = `light` to `localStorage` inside try/catch. (Task 5 moves this script into `Header.astro`.)
- [ ] **Step 5: Run** `node --test site/scripts` → PASS; `npm run build` in `site/` → succeeds.
- [ ] **Step 6: Commit** (if allowed): `git add site/src/styles site/public/brand/tokens.css site/astro.config.mjs site/src/components/ThemeSelect.astro site/scripts/tokens.test.mjs && git commit -m "Site: three-layer tokens, Manrope, light only"`

### Task 2: Lesson data helpers

**Files:**
- Modify: `site/scripts/lessons.mjs`
- Test: `site/scripts/lessons.test.mjs`

**Interfaces:**
- Produces:
  - `parseWeekTasks(text: string): { title: string, kind: 'homework' | 'inclass' | null }[]` — headings `### <N>. <Title> (<Tag>)` from `## Việc cần làm` until the next `## `; tag match case-insensitive on `Homework` / `In class`; untagged → `kind: null` and a `console.warn` naming the heading.
  - `lessonVideos(slug: string, batches = listBatches()): { batch: string, label: string, video: string, embed: string | null, slides: string, href: string }[]` — one entry per batch that has a playback for `slug`, newest batch first; `href` is `classes/<batch>/playback/<slug>/` (no base, no leading slash).
  - `currentLessonSlug(batches = listBatches()): string | null` — slug of the highest-numbered playback in the newest batch.
  - `listLessons()` entries gain `practiceText: string | null` (raw practice file text).

- [ ] **Step 1: Write failing tests** in `lessons.test.mjs`:
  - `parseWeekTasks` on `"## Việc cần làm\n\n### 1. Synthesis (Homework)\n### 2. Persona, journey map (In class)\n### 3. Untagged\n## Troubleshooting\n### 9. Out (Homework)"` → `[{title:'Synthesis',kind:'homework'},{title:'Persona, journey map',kind:'inclass'},{title:'Untagged',kind:null}]`.
  - `parseWeekTasks('')` → `[]`.
  - `currentLessonSlug([{ slug:'batch-2', playbacks:[{num:1,slug:'a'},{num:3,slug:'c'}] },{ slug:'batch-1', playbacks:[{num:6,slug:'f'}] }])` → `'c'`; with `[]` → `null`.
  - `lessonVideos('a', batches)` with two batches having `a` → two entries, first is the first batch in the array, `embed` null for `video: ''`.
- [ ] **Step 2: Run** `node --test site/scripts/lessons.test.mjs` → FAIL (not exported).
- [ ] **Step 3: Implement** the four changes in `lessons.mjs` (reuse `youtubeEmbed`, `frontmatter`).
- [ ] **Step 4: Run** → PASS. Also run it against the real files: `node -e "import('./site/scripts/lessons.mjs').then(m=>m.listLessons().forEach(l=>console.log(l.num, m.parseWeekTasks(l.practiceText||''))))"` → each of the 6 lessons prints 2–4 tagged tasks, no warnings.
- [ ] **Step 5: Commit** (if allowed): `git commit -am "Site: week tasks, lesson videos and current lesson helpers"`

### Task 3: Generated overview and video pages

**Files:**
- Modify: `site/scripts/lesson-overviews.mjs`, `site/src/content.config.ts`, `.gitignore` (add `lessons/*/materials/*-video.mdx`, `.superpowers/`)
- Create: `site/src/components/WeekCard.astro`, `site/src/components/VideoCard.astro`
- Test: `site/scripts/lesson-overviews.test.mjs`

**Interfaces:**
- Consumes: Task 2 helpers.
- Produces: `/lessons/<slug>/video/` for every lesson (route id `lessons/<slug>/video`); overview `.mdx` imports `WeekCard` and `VideoCard`.
  - `WeekCard.astro` props: `{ lesson: string, tasks: { title: string, kind: 'homework'|'inclass'|null }[] }`; renders the "Tuần này bạn cần" card; first row is always "Đọc Lý thuyết" with chip "Trước buổi học" (grey dot).
  - `VideoCard.astro` props: `{ video: { label: string, embed: string|null, video: string } | null, href: string }`; empty state "Chưa có video".
- Refactor: export `renderOverview(lesson, batches): string` and `renderVideoPage(lesson, batches): string` from `lesson-overviews.mjs`; the script's top-level loop only writes files when run directly (`import.meta.url === pathToFileURL(process.argv[1]).href`).

- [ ] **Step 1: Write failing tests** in `lesson-overviews.test.mjs`:
  - `renderOverview` for a lesson with `practiceText` containing `### 1. A {x} <b> & "q" (Homework)` → output contains `WeekCard`, the title escaped (`&#123;x&#125;`, `&lt;b&gt;`, `&amp;`), and `kind: "homework"` (Review Focus 2).
  - `renderOverview` with `practice: null, practiceText: null` → tasks array `[]` (Review Focus 1).
  - `renderVideoPage` with no playbacks → contains "Chưa có video"; with two batches → batch labels appear newest first.
- [ ] **Step 2: Run** `node --test site/scripts` → FAIL.
- [ ] **Step 3: Implement** the two renderers and the write loop for `-video.mdx` (same stale-file cleanup as overviews). Overview body: `<WeekCard …/>` and `<VideoCard …/>` in a two-column grid (`.hub-grid`, one column under 720px); drop the old `.lesson-cards` block and the `lesson-playback` line. Video page: one section per batch (`## Batch N`): iframe when `embed`, else link, else "Chưa có video"; slides link "Slides của buổi này ↗" when set.
- [ ] **Step 4: Content config.** Add `'lessons/*/materials/*-video.mdx'` to the glob and `video` to the id regex alternation (`lesson|practice|reference|overview|video`).
- [ ] **Step 5: Run** tests → PASS; `npm run build` → succeeds and `dist/lessons/research-you-can-trust/video/index.html` exists.
- [ ] **Step 6: Commit** (if allowed).

### Task 4: Sidebar

**Files:**
- Create: `site/src/components/Sidebar.astro`, `site/src/components/icons.ts` (exports SVG path strings: `home`, `lesson`, `doc`, `users`, `help`)
- Modify: `site/astro.config.mjs` (`components.Sidebar`; `sidebar` config stays as the data source), `site/src/routeData.ts` (`markCurrent` also for `video`; set `route.entry.data.title` for `video` to `Video lớp · Lesson N`)

**Interfaces:**
- Consumes: `listLessons()`, `listBatches()`, `currentLessonSlug()`, `Astro.locals.starlightRoute` (`id`, `sidebar`).
- Produces: `.sb` markup; mobile menu reuses it automatically (Starlight renders `Sidebar` in the mobile drawer).

- [ ] **Step 1: Implement** `Sidebar.astro`: brand block (indigo tile with white staircase path from `public/brand/logo/mark-app.svg`, chartreuse dot; "UX Level Up" / "AI Design Workflow"), item "Bắt đầu" → `index`, group label "Lessons" then one item per lesson ("Lesson N", "Mới" pill if `currentLessonSlug()` matches); the lesson whose slug is in the current route id expands to sub-items Tổng quan, Lý thuyết, Thực hành (if `practice`), Video lớp, Tài liệu (if `reference`), current one `aria-current="page"`. Groups "Project" (brief, context) and "Classes" (one per batch, current when route id starts with `classes/<batch>`). Styles per spec D2 using role tokens; items min-height 44px under 800px width.
- [ ] **Step 2: Verify** `npm run build` → succeeds; in the dev preview (`preview_start` with a `site` dev config at port 4321) open `/ai-design-workflow/lessons/research-you-can-trust/practice/` and confirm via `read_page`: Lesson 3 expanded, "Thực hành" has `aria-current="page"`, other lessons collapsed; open `/ai-design-workflow/classes/batch-1/` → "Batch 1" current.
- [ ] **Step 3: Commit** (if allowed).

### Task 5: Panel shell, top bar, tabs, title

**Files:**
- Create: `site/src/components/Header.astro`, `site/src/components/PageFrame.astro`, `site/src/components/LessonTabs.astro`
- Modify: `site/src/components/PageTitle.astro` (drop crumbs, add lead + tabs), `site/astro.config.mjs` (`components.Header`, `components.PageFrame`)

**Interfaces:**
- Consumes: route id pattern `^lessons/([^/]+)/(overview|lesson|practice|video|reference)$`, `listLessons()` (`slides`, `practice`, `reference`), role tokens.
- Produces: `LessonTabs.astro` props `{ slug: string, current: 'overview'|'lesson'|'practice'|'video'|'reference', hasPractice: boolean, hasReference: boolean }`.

- [ ] **Step 1: Implement** `PageFrame.astro` by copying Starlight 0.42's `PageFrame.astro` and changing only layout: canvas background, sidebar on canvas, main content inside a white panel (`--radius-panel`, `--shadow-panel`, 10px outer gap); keep its slots, skip link and mobile toggle untouched. Under 800px the panel is full-bleed with no radius.
- [ ] **Step 2: Implement** `Header.astro`: back arrow (history back, falls back to parent link), breadcrumb (Lessons › Lesson N, or Classes › Batch N, or page title), Starlight `<Search />` styled as the ⌘K field, primary button "Mở slide" (opens `lesson.slides` in a new tab) on every lesson page when `slides` is set. Includes the light-theme inline script from Task 1 (and remove it from `ThemeSelect.astro`).
- [ ] **Step 3: Implement** `LessonTabs.astro` as a `<nav aria-label="Lesson">` of links styled as a segmented control; current link `aria-current="page"`; row scrolls horizontally inside itself (`overflow-x:auto`) on narrow screens. `PageTitle.astro`: title (24px/800, `--w-head`), lead from `entry.data.description`, then `LessonTabs` on lesson pages; keep the playback video block for class playback pages.
- [ ] **Step 4: Verify** build passes; in the preview, on each of the five tabs of Lesson 3 confirm the tab row, breadcrumb and "Mở slide" render and every tab link returns 200 (`read_network_requests` or `curl` against the dev server).
- [ ] **Step 5: Commit** (if allowed).

### Task 6: Week checklist persistence

**Files:**
- Modify: `site/src/components/WeekCard.astro` (inline `<script>`)
- Test: `site/scripts/week-storage.test.mjs`, logic in `site/src/scripts/week-storage.mjs`

**Interfaces:**
- Produces: `storageKey(lesson: string, title: string): string` → `` `week:${lesson}:${title}` ``; `readTick(storage, key): boolean` and `writeTick(storage, key, on: boolean): void`, both swallowing any exception from `storage`.

- [ ] **Step 1: Write failing tests:** `storageKey('research-you-can-trust','Synthesis')` → `'week:research-you-can-trust:Synthesis'`; `readTick` with a storage whose `getItem` throws → `false`; `writeTick` with a throwing `setItem` → no throw (Review Focus 3).
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement** `week-storage.mjs`; `WeekCard.astro` renders real `<input type="checkbox">` with labels, script wires them through `readTick`/`writeTick` on `window.localStorage` (accessed inside try).
- [ ] **Step 4: Run** → PASS; in the preview tick a row, reload, still ticked.
- [ ] **Step 5: Commit** (if allowed).

### Task 7: Guideline section and full verification

**Files:**
- Modify: `site/public/brand/guideline.md` (new section "9. Site học (giao diện app)", and a note in section 8 that the soft-shadow ban applies to marketing pages)
- Create: `site/scripts/links.test.mjs` (runs only if `site/dist` exists)

- [ ] **Step 1: Write the guideline section** (Vietnamese): D2 rules from the spec in 6–10 bullets. Run the `vi-edit` skill on it, then `lint_vi.py` on `guideline.md`; fix every ERROR.
- [ ] **Step 2: Write** `links.test.mjs`: parse every `dist/**/*.html`, collect `href` starting with `/ai-design-workflow/`, assert each maps to an existing `dist` file or directory `index.html` (Review Focus 5). Also assert `dist/lessons/*/video/index.html` exists for all 6 lessons and the old four routes still exist.
- [ ] **Step 3: Run** `npm run build && node --test site/scripts` → PASS.
- [ ] **Step 4: Visual check** in the preview at desktop and `resize_window` preset mobile: no horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`), keyboard Tab shows focus ring on sidebar, tabs and button, search opens with ⌘K. Take screenshots of Lesson 3 overview at both widths for Winnie (Review Focus 4).
- [ ] **Step 5: Report** to Winnie with screenshots; deploying means merging to `main` (the existing workflow deploys), which needs her go-ahead.

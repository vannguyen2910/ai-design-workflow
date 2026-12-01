# Course site revamp: D2 app shell + week-based navigation

Date: 2026-12-01 · Owner: Winnie · Status: draft, awaiting approval

## Why

The course site (`site/`, Astro + Starlight 0.42, published to GitHub Pages at `/ai-design-workflow/`) is what learners use during the 6-week course. Two problems:

1. **It doesn't look like the brand.** `site/src/styles/custom.css` still carries an old "Minimal" theme (green accent, Public Sans, soft SaaS cards). The brand (UX Level Up, `site/public/brand/`) uses indigo / chartreuse / pink, Manrope, and a staircase logo. None of it reaches the site.
2. **It's hard to navigate.** Each lesson shows as a single "Lesson N" sidebar link to an overview page. Lý thuyết, Thực hành and Tài liệu pages are only reachable through cards on that overview. Class videos live in a separate branch (Classes → batch → playback), so a learner has to connect "Lesson 3" and "Batch 1 playback 3" themselves.

Winnie also wants the styling **structured so a future concept change is cheap**: change the brand values in one place, not across components.

## Who it's for

Learners. No complaints have come in yet; this is Winnie's own judgement from using the site.

## Goals

- Week-based navigation: every lesson is a hub that holds everything for that week (overview, theory, practice, class video, references).
- The look chosen in brainstorming, **D2** (mockup: `.superpowers/brainstorm/30977-1796125177/content/app-shell.html`, option D2):
  - very light grey canvas (`#F3F3F6`-ish), page content on a floating white panel with a hairline border and very faint shadow;
  - left sidebar on the canvas: thin line icons, small grey group labels ("Lessons", "Project", "Classes"), current item is a white pill; the open lesson expands its sub-pages under a thin vertical guide line; the current sub-page is bold on a faint tint;
  - top bar inside the panel: back arrow + breadcrumb, search field with ⌘K hint, one black primary button ("Mở slide" when the lesson has a deck);
  - page title 24px/800, one-line lead from the page `description`;
  - lesson tabs as a segmented control (Tổng quan · Lý thuyết · Thực hành · Video lớp · Tài liệu), same on every page of a lesson;
  - otherwise monochrome (ink `#14123A`, greys from the ink, white). **Brand colour only in small status marks:** logo tile indigo with chartreuse dot, In class dot indigo, Homework dot pink, a chartreuse "Mới" pill, the current sidebar icon indigo, links indigo.
  - Manrope 500/600/700/800 throughout.
- Three-layer tokens so the concept can change later (see Design).
- A lesson's "Tổng quan" tab shows a **"Tuần này bạn cần"** card and a **"Video lớp"** card (see Design).

## Non-goals

- Landing pages (`site/public/landing-v2..v6`, `landing-page/`, `brand-explorations/`) are untouched. They are explorations and the sales page, not where learners study.
- No change to lesson, practice or outline content.
- No accounts, progress sync or backend.

## Anti-goals (would be a failure even if it works)

- Decorative brand colour on large areas (bento blocks, tilted cards, coloured nav bars). That was explicitly rejected (options A/B).
- Components that hard-code hex values or font names, so a concept change means editing many files again.
- Breaking things the current site does: Pagefind search, mobile menu, keyboard focus, the right-hand TOC on long pages, the `/project/topic-primer` redirect, mentee workspace pages, existing URLs.
- Content drifting: the week checklist must not be a second hand-typed copy of the practice file.

## Constraints

- Stay on Starlight; override its components (`components:` in `astro.config.mjs`), as the repo already does for `PageTitle`. Keep `routeMiddleware` (`src/routeData.ts`).
- Content comes from the repo via the glob loader in `src/content.config.ts`; nothing is copied.
- Existing URLs keep working (`/lessons/<slug>/overview|lesson|practice|reference/`, `/classes/<batch>/…`).
- Brand guideline accessibility rules apply: 4.5:1 text contrast, visible keyboard focus, ≥44px tap targets on phones, `prefers-reduced-motion`, ≥16px side gutters, no horizontal scroll. Chartreuse never as text on white.
- No new npm dependencies unless one replaces a lot of code. Icons are inline SVG.
- Deploy is the existing `.github/workflows/deploy.yml` (Pages source must stay "GitHub Actions").

## Approaches considered

1. **Keep Starlight, replace the shell (chosen).** Override Sidebar, Header, PageFrame/TwoColumnContent, PageTitle; tokens in three layers mapped onto Starlight's `--sl-*` variables. Keeps search, mobile nav, TOC, a11y, markdown pipeline. Cost: working around Starlight's DOM in places; overrides may need touch-ups on Starlight upgrades.
2. Drop Starlight, custom Astro layout. Full control, but rebuilds search, mobile nav, TOC and a11y for roughly the same visual result. Rejected as much more code for little gain.
3. CSS-only reskin. Cheapest, but can't produce segmented tabs, expanding sidebar or the week card, so it can't reach D2. Rejected.

Winnie picked 1.

## Design

### Tokens (three layers)

New folder `site/src/styles/tokens/`:

1. `brand.css` — raw brand values only. Source of truth is `site/public/brand/tokens.css`; either import it or move it here and have the public file re-export it. One place.
2. `roles.css` — semantic roles used by components: canvas, surface, surface-hover, text, text-muted, text-faint, line, accent (links, current icon), status-inclass, status-homework, badge-new, radius-panel/card/control, shadow-panel, font-sans, weights. Roles reference brand tokens only.
3. `starlight.css` — maps roles onto `--sl-color-*`, `--sl-font`, etc., light theme.

Rule: components and `custom.css` use role tokens only, never brand tokens or raw hex. A concept change = edit `brand.css` (and maybe `roles.css`).

`custom.css` is rewritten on top of roles; the old Minimal block is removed.

### Shell

- Sidebar override: groups "Bắt đầu" (intro page), "Lessons", "Project", "Classes". Each lesson item expands, when it or any of its pages is current, to its sub-pages: Tổng quan, Lý thuyết, Thực hành (if a practice file exists), Video lớp, Tài liệu (if a reference file exists). Collapsed otherwise. Built from `listLessons()` / `listBatches()` as today.
- Brand block at the top of the sidebar: indigo tile with the white staircase + chartreuse dot (`mark-app.svg` style), "UX Level Up" / "AI Design Workflow".
- Header/top bar inside the white panel: back arrow, breadcrumb (replaces the current crumbs in `PageTitle.astro`), Starlight's search (Pagefind) styled as the ⌘K field, primary button "Mở slide" linking to the lesson's deck when one exists.
- Mobile: Starlight's existing menu toggle opens the same sidebar; canvas/panel collapse to a single full-width surface.

### Lesson hub

- Segmented tabs on every lesson page, linking the five sub-pages; current one selected. Tabs for missing pages are hidden.
- **Video lớp** is a new per-lesson page (e.g. `/lessons/<slug>/video/`) listing each batch's playback for that lesson, newest batch first: embed or link via the existing `youtubeEmbed()`, slides link, "Chưa có video" when empty. Source: `classes/*/playback/NN-<slug>.md`. The batch playback pages stay where they are.
- **Tổng quan** (overview) replaces the current link cards with:
  - **"Tuần này bạn cần"** card, generated from the lesson's practice file: each `### N. <Title> (Homework|In class)` under `## Việc cần làm` becomes a row with a status dot (In class = indigo, Homework = pink), plus a first row "Đọc Lý thuyết · Trước buổi học". Checkboxes are a per-learner convenience stored in `localStorage` (wrapped in try/catch; page works without it).
  - **"Video lớp"** card showing the newest batch's video for the lesson, linking to the Video lớp tab.
  - The overview generator (`site/scripts/lesson-overviews.mjs`) is updated rather than hand-editing the generated `.mdx`.
- "Mới" badge: on the lesson whose number matches the newest batch's latest playback (i.e. the current week). If that's ambiguous, the builder may drop the badge.

### Brand guideline

Add a section to `site/public/brand/guideline.md`: "Site học (giao diện app)" describing the D2 rules above, and note that the soft-shadow ban applies to marketing pages, not the learning site. Vietnamese text goes through the `vi-edit` skill and `lint_vi.py` per the repo's CLAUDE.md. Daphne co-owns the guideline; Winnie will tell her.

## Details settled after the builder check (Claude's calls unless marked)

- **"Mở slide" URL:** the `slides` field in the lesson file's frontmatter (`<slug>-lesson.md`), as `lesson-overviews.mjs` already reads. Every lesson file has one today. Shown on every tab of that lesson. Per-batch playback `slides` links appear only on the Video lớp page.
- **Video lớp tab:** always shown. Empty state "Chưa có video" when no batch has a video for that lesson. The overview's video card shows the same empty state.
- **"Mới" badge:** on the lesson matching the newest batch's highest-numbered playback file, whether or not it has a video yet (a playback file means the class happened).
- **Video page route:** generated by `lesson-overviews.mjs` as `lessons/<NN-slug>/materials/<slug>-video.mdx`, same pattern as the overview, and added to the glob and id mapping in `content.config.ts` → `/lessons/<slug>/video/`. Included in search.
- **Week card parser:** reads only `### N. <Title> (Homework|In class)` headings under `## Việc cần làm`; tables are ignored. All six practice files follow this format today. A heading without a tag renders with no dot and logs a build warning (no build failure). The "Đọc Lý thuyết · Trước buổi học" row is always first (every lesson has a theory file).
- **Checkbox storage key:** `lesson slug + task title`, so reordering doesn't shift ticks.
- **Tab labels → existing routes:** Tổng quan = `overview`, Lý thuyết = `lesson`, Thực hành = `practice`, Video lớp = `video` (new), Tài liệu = `reference`. No route renames.
- **Theme (Winnie decided):** light only. Remove Starlight's theme toggle and force the light theme; no dark palette.
- **Classes group:** same as today, one link per batch, newest first; playback and mentee pages stay sections of the batch page and light up their batch in the sidebar (existing `routeData.ts` behaviour). The `/project/topic-primer` redirect stays.

## Left to the builder

- Exact Starlight component split (which of Header/PageFrame/TwoColumnContent/Sidebar to override) and how to read the current route inside them.
- Exact grey values derived from ink, shadow values, spacing scale.
- Icon set (inline SVG, line style, 1.6px stroke).
- `.superpowers/` added to `.gitignore`.

## Done when

- Every lesson page shows the expanded sidebar, the tabs, and reaches all its sub-pages in one click.
- Overview shows the week card generated from the practice file and the video card.
- No component contains raw hex or font names; changing `--indigo` in `brand.css` changes every indigo on the site.
- `npm run build` passes, old URLs resolve, search works, phone width has no horizontal scroll, keyboard focus is visible.
- Deployed via the existing workflow.

## Changes after review (Winnie, 2026-12-01)

- Week card: the first row is "Học lý thuyết" with an "In class" chip (replaces "Đọc Lý thuyết · Trước buổi học").
- New "Slides" tab beside "Lý thuyết". Winnie decided: each lesson tab only opens its live claude.ai deck (framing is blocked and a copy would go stale).
- New page "Hướng dẫn chuẩn bị" (`preparation.md`), listed under "Bắt đầu" in the sidebar. It names AI tools because Winnie asked for that.
- Deck viewer: claude.ai decks are copied into `site/public/decks/<name>/` by `site/scripts/import-deck.mjs` (speaker notes and hidden slides removed; re-run after a deck changes). Spike: the program intro deck, shown on the home page with a full-screen button. Later Winnie asked for every lesson Slides tab to show its deck too, so all decks are copied.
- The "Mới" badge in the sidebar is removed (Winnie).
- Lesson 1 theory now shows the lesson; program-intro-lesson.md has its own page /program-intro/ (first item under Lessons).
- Winnie: no class video on lessons (it belongs to a batch). Each class playback is a hub like a lesson, with tabs Tổng quan, Video, Slides, Ghi chú sau buổi học; the playback file's body is the notes tab. Student count is written in `about.md`, no longer counted from mentees.
- The program intro is **Lesson 0** (`/lessons/program-intro/…`) with tabs Lý thuyết and Slides. Its Slides tab shows the deck copy and a button to the live deck.

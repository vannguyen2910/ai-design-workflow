# Lesson 5: sắp lại thứ tự bài Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mỗi khái niệm được dạy trước khi được dùng, và mỗi phần dẫn thẳng sang phần sau.

**Architecture:** Chủ yếu đổi `project/deck.json` (thứ tự và section). Sửa chữ chỉ ở agenda, divider, slide process và những câu notes nhắc "slide trước", "slide sau". Outline và lesson đi theo cùng thứ tự.

**Tech Stack:** Artifact Slides, Markdown, `lint_vi.py`.

**Spec:** yêu cầu của Winnie ngày 2026-12-11: "review lại sequence thứ tự của lesson để make sure nó make sense và deliver bài học smooth hơn".

## Global Constraints

- Đọc `deck.json` mới nhất ngay trước khi publish; giữ slide Winnie đã thêm hoặc bỏ. `shared_live: already_open_to_outside_guests`.
- Slide tiếng Anh; notes, outline, lesson tiếng Việt, qua `vietnamese-writing:vi-edit`. Lớp chủ yếu non-technical.
- Không ghi thời lượng. Hai slide nền đậm không đứng liền nhau. Không commit khi chưa được yêu cầu.

## Chỗ đang gãy

| # | Hiện tại | Đổi |
|---|---|---|
| 1 | `skills-example` đứng sau Practice, notes lại nói "ở slide trước" | Đặt sau `which-skills` |
| 2 | Dạy Shell ("root template") trước khi học Template | `template-what` trước `shell-what` |
| 3 | Hai đường lấy design system bị tách: open kit ở phần One View, Figma ở phần Set up | Gom thành một phần mới |
| 4 | Phần Set up quá dài, trộn dựng design system với rules, pattern, skill | Tách làm hai phần |
| 5 | Rules: xem file thật trước, biết cần rule gì sau | `which-rules` trước `uf-rules` |
| 6 | "Two prompts" đòi journey rồi sau đó mới nói đưa flow, PRD | `start-build` sau `feed-requirement` |
| 7 | Slide process ghi Shell trước Flow, còn prompt thì xin Screen plan từ flow trước | Đổi thành Rules, Flow, Shell, Build, review |
| 8 | "What a prototype is, and isn't" đến sau khi đã dựng xong | Đưa lên phần The Aim |

## Thứ tự mới

| Phần | Slide (id) |
|---|---|
| Mở đầu | cover, agenda, activity-looked-fine |
| 01 The Aim | divider-01, four-problems, the-aim, **prototype-limits** |
| 02 One View | divider-02, one-view-what, four-layers, token-what, component-what, **template-what, shell-what**, page-what, uf-layers, quiz-opener, quiz-1 |
| 03 Design system into code | **divider mới**, ds-pipeline-roles, ds-prompt, ds-pipeline, ds-flow, ds-starter, ds-ant-find, ds-ant-theme, ds-shared |
| 04 Rules for AI | divider-03, scope, uf-folder, discuss-keep-drop, **which-rules, uf-rules**, rewrite-rules, pattern-what, rules-as-decisions, uf-pattern, which-skills, **skills-example** |
| 05 Build and check | divider-04, build-process, feed-build, feed-requirement, **start-build**, two-prompts, fix-layer, uf-button, second-view, discuss-who-checks, hook-what, system-map, quiz-opener-end, quiz-2 |
| 06 Share | divider-05, code-vs-figma, three-ways, share-html, live-site, discuss-send-link, proto-hub, qa, practice |

## Review Focus

- Notes còn nhắc "slide trước", "slide sau", "lúc nãy", "đầu buổi" mà slide được nhắc đã dời chỗ.
- Agenda, số trên divider (01–06) và `sections` lệch nhau.
- Slide đánh dấu skip bị bỏ qua làm câu chuyển bị hụt.
- Người không có Figma lạc ở phần 03: cần câu rẽ nhánh rõ giữa Figma và open kit.
- Hai nền đậm đứng liền sau khi dời `prototype-limits` hoặc `build-process`.

---

### Task 1: Đổi thứ tự và chia section

**Files:** artifact `project/deck.json`; Create `project/slides/divider-setup.html`; modify `agenda.html`, `divider-03.html`, `divider-04.html`, `divider-05.html`.

- [ ] `order` theo bảng trên; thêm section bắt đầu ở `divider-setup`.
- [ ] `divider-setup`: chép khuôn `divider-03`, số `03`, title `Design system`, dòng `Get it from Figma or an open kit into code`. `divider-03`: số `04`, title `Rules`, dòng `Scope, folder, rules and skills`. Divider sau đánh `05`, `06`. Agenda liệt kê sáu phần.
- [ ] Verify: `order` không trùng id, đủ mọi id của bản trước cộng một. Mở deck, xem số divider khớp agenda.

### Task 2: Câu chuyển và slide process

**Files:** artifact `build-process.html`, `ds-pipeline.html`, `ds-flow.html`, và slide nào có notes bị lệch.

- [ ] `build-process`: title `Rules, flow, shell, build, review`; đổi chỗ card 02 và 03 cùng notes của hai bước.
- [ ] `ds-pipeline`: kicker `Or step by step · no coding needed`. `ds-flow`: kicker `No Figma file? Start from an open kit`.
- [ ] Grep notes mọi slide đã dời và slide đứng sau nó với `slide trước|slide sau|lúc nãy|đầu buổi|ở trên`; sửa từng câu.

### Task 3: Outline và lesson

**Files:** `lessons/05-ai-prototyping/materials/ai-prototyping-slide-outline.md`, `ai-prototyping-lesson.md`.

- [ ] Outline: sắp block theo thứ tự mới, đánh số lại, thêm divider và `skills-example`, bỏ block "How big products do it" (đã bỏ trên deck), cập nhật `slide_count`.
- [ ] Lesson: chuyển 2.5 và 3.0 thành phần 3 "Đưa design system vào code"; phần Rules thành 4, Build 5, Share 6; 3.5 lên trước 3.3; 4.9 lên phần 1; mục "Nội dung buổi học" đi theo.
- [ ] `lint_vi.py` trên hai file: không ERROR mới.

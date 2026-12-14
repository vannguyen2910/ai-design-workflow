# Lesson 5: dựng One View từ concept page, rồi dựng Second View

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Phần Build and check dạy hai lượt dựng rõ ràng: One View từ concept page (shell, template, page), rồi Second View từ One View, flow và requirement.

**Architecture:** Phần 03 chỉ còn đưa token và component vào code. Phần 05 chia hai: 05A Build One View (slide mới), 05B Build Second View (slide cũ, sửa câu nối). Ví dụ xuyên suốt 05A là 11 màn concept của Urban Farm.

**Tech Stack:** Artifact Slides, Markdown, `lint_vi.py`.

**Spec:** yêu cầu của Winnie ngày 2026-12-11 và ảnh `lessons/05-ai-prototyping/assets/urban-farm/concept-pages.webp`.

## Research: cách dựng này đúng ở đâu

| Ý | Kết luận | Nguồn |
|---|---|---|
| Thiết kế page trước, rồi tách ra template, shell | Đúng. Frost: atomic design không phải năm bước tuyến tính, page và template làm song song | [Atomic Design, ch.2](https://atomicdesign.bradfrost.com/chapter-2/) |
| Đưa ảnh concept cho AI | Được. Nhưng nên đưa frame nhỏ hoặc ảnh từng màn; có Figma thì dùng variables và component | [Figma: structure your file](https://developers.figma.com/docs/figma-mcp-server/structure-figma-file/), [Figma MCP guide](https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server) |
| Xin AI dựng hết một lượt | Nên sửa: xin bản phân rã trước, người duyệt, rồi mới dựng | [Claude Code best practices](https://code.claude.com/docs/en/best-practices) (plan trước khi code) |
| Kiểm | Đặt ảnh chụp trang cạnh concept | như trên |
| Thứ tự token → component → shell → template → page | **Không nguồn chính thức nào quy định.** Đây là phương pháp của khoá | |

Chốt: **phân tích từ trên xuống** (nhìn page, tách ra), **dựng từ dưới lên** (token trước, page sau).

## Global Constraints

- Đọc `deck.json` và slide mới nhất ngay trước mỗi lần publish; Winnie đang sửa song song, giữ chỗ đã đổi. `shared_live: already_open_to_outside_guests`.
- Slide tiếng Anh, chữ thường dùng cho người không code; notes, outline, lesson tiếng Việt qua `vietnamese-writing:vi-edit`.
- Khuôn có sẵn: How to (`ds-prompt`), card line-art. Chữ nhỏ nhất 24px. Hai nền đậm không đứng liền.
- Không sửa folder prototype và file Figma Urban Farm. Không commit khi chưa được yêu cầu.

## Slide mới và slide sửa

Phần 05 sau khi đổi (**M** mới, **S** sửa, còn lại giữ):

| # | id | Title | Trên slide |
|---|---|---|---|
| S | `build-process` | Build twice: One View, then Second View | Hai hàng. **One View**, from concept pages: Break down → Build the parts → Check pages. **Second View**, from One View + flow: Plan screens → Build the journey → Check and fix |
| M | `ov-concepts` | Start from concept pages | Ảnh 11 màn. "From Figma or screenshots. 5 to 10 pages are enough to start" |
| M | `ov-breakdown` | Ask AI to break them down | Layout How to. 01 Attach the pages · 02 Ask for a breakdown, no code · 03 You correct it · 04 Then build. Hộp prompt bên dưới |
| M | `ov-parts` | 11 pages, one shell, a few templates | Ảnh crop theo nhóm. Shell: header + bottom area. Browse: Main, Explore, Activities. Summary: Cart, Check out, Success. Form: Delivery type, Payment. "Account? Detail? You decide" |
| M | `ov-build` | Build from the bottom up | Bốn bước có điểm dừng: Tokens and components (from section 03) → Shell → Templates → Pages. "After each stop, put the page next to the concept" |
| M | `ov-done` | One View is ready when… | Mọi concept page dựng lại từ cùng bộ phận; dùng nội dung thật; có empty, loading, error (concept thường thiếu); một trang xem được tất cả |
| giữ | `second-view` | The Second View | thêm ô "Shell" vào cột One View |
| giữ | `feed-build`, `feed-requirement` | | notes mở đầu: "One View xong rồi" |
| S | `start-build` | | Prompt 1 thêm "Use the existing shell and templates". Prompt 2: "2. Then screen by screen" thay vì dựng shell |
| giữ | `two-prompts` → `quiz-2` | | |

Prompt trên `ov-breakdown`:

```text
Here are the concept pages of our app. I don't code.
Don't build yet. Break them down for me:
1. Colours, text styles and spacing
2. Components that repeat
3. The shell: what stays on every screen
4. Templates: group pages with the same layout
Tell me what looks inconsistent or missing, and ask me.
```

Prompt thứ hai (notes của `ov-build`):

```text
Build in this order: tokens, components, shell, templates, pages.
Stop after each one. Show me the page next to my concept and wait.
```

Phần 03: `ds-prompt` bỏ phần "3. The frame every screen shares"; `ds-pipeline` card 04 thành "Later: templates from your pages".

Số liệu thật cho `ov-parts`, lấy từ prototype Urban Farm (đã đọc, không sửa): một shell (`templates/page.js`, header và vùng dưới tuỳ chọn), ba template Browse, Summary, Form. Browse được ghi là bản nháp, chưa màn nào dùng. Slide không nói Browse đã chạy ở Main hay Explore; nhóm theo concept là đề xuất.

## Review Focus

- Chưa có design system, chỉ có ảnh: notes nói AI đoán màu và khoảng cách, phải đánh dấu giá trị đoán.
- Ảnh quá dài hoặc nhiều màn trong một ảnh: AI bỏ sót; notes dặn đưa từng màn.
- AI tạo mỗi page một template: bước 03 của `ov-breakdown` phải bắt được (hai đến bốn template).
- Page dựng ra giống ảnh nhưng không dùng component: tiêu chí đầu của `ov-done`.
- Slide ở phần khác còn nói shell dựng từ design system (`four-layers`, `shell-what`, quiz, `which-skills`, `system-map`).

---

### Task 1: Slide 05A

**Files:** artifact: Create `ov-concepts`, `ov-breakdown`, `ov-parts`, `ov-build`, `ov-done`; modify `build-process`, `deck.json`. Upload `concept-pages.webp`.

- [ ] Upload ảnh, dựng 5 slide theo bảng; crop bằng khung `overflow:hidden`. Mỗi slide có notes theo thứ tự click và một "Câu hỏi cho lớp".
- [ ] Chèn sau `build-process`, trước `second-view`; chuyển `second-view` lên đầu 05B.
- [ ] Render local bằng Chrome headless, xem từng slide: không tràn khung, chữ ≥ 24px.

### Task 2: Câu nối ở slide cũ

**Files:** `start-build`, `second-view`, `feed-build`, `ds-prompt`, `ds-pipeline`, `divider-04`.

- [ ] Sửa theo bảng; grep notes toàn deck với `shell` và sửa câu lệch.
- [ ] Xem `quiz-2` và `system-map` còn đúng thứ tự mới không.

### Task 3: Outline và lesson

**Files:** `materials/ai-prototyping-slide-outline.md`, `ai-prototyping-lesson.md`.

- [ ] Outline: thêm 5 block, đánh số lại, cập nhật `slide_count`.
- [ ] Lesson: mục 5.1 thành "5.1 Dựng One View" (gồm hai prompt, bảng nhóm page, tiêu chí xong) và "5.2 Dựng The Second View"; đánh số lại các mục sau và tham chiếu "mục X.Y"; thêm nguồn ở bảng research.
- [ ] `lint_vi.py` hai file: không ERROR mới.

Không nằm trong plan: deck và file practice Practice 5. Làm sau nếu Winnie muốn, vì thứ tự dựng ở đó cũng sẽ đổi.

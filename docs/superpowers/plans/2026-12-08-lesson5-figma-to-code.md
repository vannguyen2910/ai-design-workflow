# Lesson 5: từ Figma sang code theo chuẩn design system engineering, Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dạy cách các team design system engineering đưa token, component, template từ Figma sang code.

**Architecture:** Ba slide ở đầu phần Set up (sau `divider-03`, trước `scope`) và mục 3.0 trong lesson. Nội dung dựa trên đặc tả DTCG, tài liệu Figma và bộ công cụ phổ biến trong ngành, không dựa trên cách xếp folder của khoá.

**Tech Stack:** Design Tokens Format 2025.10, Style Dictionary, Storybook, Changesets, Artifact Slides.

**Spec:** Winnie, 2026-12-08: token, component, template đã có trên Figma thì build lên code thế nào; "lấy chuẩn Design System Engineering, đừng lấy chuẩn của khoá".

## Global Constraints

- Slide tiếng Anh; notes và lesson tiếng Việt, "chúng ta" và "bạn".
- Không tên công cụ AI. Tên chuẩn và công cụ kỹ thuật (DTCG, Style Dictionary, Storybook, Changesets, Figma) được dùng.
- Ghi đúng mức chắc chắn: đặc tả DTCG là báo cáo của W3C Community Group, **không phải W3C Standard**; ba tầng token, Storybook, Changesets là thực hành phổ biến, không phải chuẩn chính thức.
- Folder Urban Farm chỉ đọc. Không commit nếu Winnie chưa yêu cầu.

## Review Focus

- Người học tưởng phải tự viết `tokens.css` bằng tay: nói rõ CSS là file sinh ra, không sửa tay.
- Không có gói Figma cao: có đường export JSON từng mode, không cần REST API.
- Connector chỉ đọc biến đang dùng trong vùng chọn: không dùng nó làm cách lấy toàn bộ token.
- Designer, PM thấy pipeline quá sức: ghi rõ engineer dựng pipeline, designer giữ tên và giá trị token.
- Team chỉ cần một prototype: nói rõ mức tối thiểu (bước 1 đến 3), phần phát hành và CI để sau.

---

## Nội dung (quyết định của plan)

| Bước | Chuẩn làm trong ngành | Ra | Cổng kiểm |
|---|---|---|---|
| 1. Cấu trúc token trong Figma | Ba tầng: primitive → semantic → component; theme là mode | Variable collections | Component không trỏ thẳng vào primitive |
| 2. Export token | Export mode của Figma ra JSON theo DTCG, commit vào Git | `tokens/*.tokens.json` | Diff đọc được trong pull request |
| 3. Build token | Style Dictionary sinh CSS và các nền tảng khác | `build/css/…` (không sửa tay) | Build chạy lại ra cùng kết quả |
| 4. Component | Code component theo token semantic; một story cho mỗi variant và state | Storybook | Kiểm accessibility (axe) và visual regression |
| 5. Gắn Figma với code | Code Connect trỏ component Figma tới component code | mapping | Dev Mode hiện đúng code (cần seat Full hoặc Dev, `[to confirm]`) |
| 6. Phát hành | Semantic version, changelog bằng Changesets, CI chạy build và test | package | Team khác cài theo phiên bản (mục 2.5) |

Template không phải một chuẩn riêng: đó là các composition của component, viết thành story cấp trang.

Điều đã có nguồn:
- DTCG 2025.10 là bản ổn định đầu tiên (2025-10-28): https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/
- Figma export và import variable modes dạng JSON theo DTCG: https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables
- `get_variable_defs` trả biến và style **đang dùng trong vùng chọn**: https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/
- Style Dictionary đọc định dạng DTCG: https://github.com/amzn/style-dictionary

Urban Farm so với chuẩn này (nói thật trên lớp, là "trước" chứ không phải mẫu): token trích bằng Plugin API ra thẳng CSS viết một lần, không có JSON nguồn, không có bước build, kiểm bằng script riêng, chưa có Storybook.

Prompt mẫu:

```text
Trong repo có tokens/*.tokens.json export từ Figma (định dạng DTCG).
Cấu hình Style Dictionary để sinh CSS custom properties, mỗi mode một theme.
Không sửa file JSON và không sửa tay file sinh ra. Báo token nào
không build được hoặc trỏ tới alias không tồn tại.
```

```text
Tạo component [tên] theo frame Figma [link]. Chỉ dùng token semantic.
Viết story cho từng variant và state. Chạy kiểm accessibility và báo lỗi.
Làm xong một component thì dừng.
```

---

### Task 1: Kiểm nguồn còn lại

**Files:** Modify: file plan này.

- [ ] **Step 1:** Đọc trang Modes for variables, tài liệu Style Dictionary (phiên bản chính hiện hành, cấu hình DTCG) và trang Code Connect.
- [ ] **Step 2:** Xác nhận: export mode cần gói nào; export có gồm text và effect styles không; Code Connect cần seat nào. Không có nguồn thì giữ `[to confirm]`.

### Task 2: Ba slide và outline

**Files:**
- Create (trên deck): `project/slides/ds-pipeline.html`, `ds-pipeline-prompts.html`, `ds-pipeline-minimum.html`
- Modify: `project/deck.json`; `materials/ai-prototyping-slide-outline.md` (`slide_count: 66`)

- [ ] **Step 1:** `ds-pipeline`: "From Figma to code: *one pipeline*", sơ đồ Figma variables → DTCG JSON → Style Dictionary → components + Storybook → package, hiện theo click.
- [ ] **Step 2:** `ds-pipeline-prompts`: hai card prompt, khuôn của `start-build`.
- [ ] **Step 3:** `ds-pipeline-minimum`: "How far do you need to go?": prototype = bước 1 đến 3 và vài component; sản phẩm thật = thêm 4 đến 6, do engineer dựng.
- [ ] **Step 4:** Render Chrome headless và `check_deck.py`; đọc deck live; publish slide rồi `edit_version` `deck.json`.

### Task 3: Lesson

**Files:** Modify: `materials/ai-prototyping-lesson.md` (mục `### 3.0` trước 3.1)

- [ ] **Step 1:** Viết bảng sáu bước, hai prompt, câu về Urban Farm, danh sách nguồn.
- [ ] **Step 2:** `lint_vi.py` lesson và outline: không ERROR mới (mức hiện tại 6 ERROR, 4 WARN).

Practice không đổi trong plan này.

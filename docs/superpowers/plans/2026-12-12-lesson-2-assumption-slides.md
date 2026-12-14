# Lesson 2.1: slide Assumption Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Lớp biết assumption là gì, có những loại nào và Assumption Map trông ra sao trước khi làm "Check the assumption".

**Architecture:** Thêm 2 slide vào phần Break the brief của deck 2.1 và kéo ví dụ 2x2 thật từ appendix lên. Hình tự vẽ bằng HTML/SVG trong slide, không tải ảnh ngoài.

**Tech Stack:** artifact Slides `2639488e-7454-4772-b2e1-84b5ed72dcc5`, file outline và lesson trong `lessons/02-discover-the-problem/materials/`.

**Spec:** yêu cầu của Winnie ngày 2026-12-12 (chat): thiếu slide "Assumption là gì, các loại assumption (trong appendix)" trước slide 18, và hình minh hoạ Assumption, Assumption Map.

## Global Constraints

- Chữ trên slide tiếng Anh, speaker notes tiếng Việt qua `vi-edit`, xưng "chúng ta".
- Chữ nhỏ nhất 24px; card viền 2px `#1a1325`, bo 22px; không ghi thời lượng.
- Đọc bản đang chạy của từng file ngay trước khi sửa. Deck có khách ngoài tổ chức, lần gửi đầu có thể bị từ chối một lần.
- Không commit nếu Winnie chưa bảo.

## Thứ tự sau khi sửa

`move-challenge` (slide 18) → **`assumption-def`** → **`assumption-map`** → **`s29`** (2x2 thật của học viên) → `mine-examples`

`move-challenge` vẫn nói về scope, còn `mine-examples` là slide đầu tiên chấm assumption, nên hai slide định nghĩa nằm giữa. Nếu Winnie muốn đứng trước `move-challenge`, chỉ đổi vị trí trong `order`.

## Review Focus

- Bốn loại User, Problem, Solution, Business không phải phân loại của David J. Bland hay Teresa Torres (họ dùng desirability, viability, feasibility, Torres thêm usability và ethical). Slide và notes không gán bốn loại này cho họ.
- Vị trí bốn assumption trên map là minh hoạ: slide ghi "illustrative placement", notes nói mức quan trọng do team chấm.
- Tên bốn ô (Test first, Keep an eye on it, Park it, Leave it) là tên đặt cho lớp, không trích từ sách.
- Thêm 3 slide làm buổi thứ 5 dài hơn.

### Task 1: Hai slide mới và thứ tự deck

**Files:** Create `project/slides/assumption-def.html`, `project/slides/assumption-map.html`; Modify `project/deck.json`, `project/slides/s43.html` (xoá).

- [ ] `assumption-def`: kicker "Definition", tiêu đề "What is an assumption?", tảng băng bên trái (brief nói gì, chúng ta ngầm tin gì), bên phải định nghĩa "Something we believe is true, without evidence yet." và 4 hàng User, Problem, Solution, Business, hiện theo click. Bản nháp: `scratchpad/asm/draw.py`. Notes: gộp phần WHAT của `s27` và notes của `s43`.
- [ ] `assumption-map`: kicker "Assumption map", tiêu đề "Test what matters and is least proven", 2x2 Important × Evidence (strong trái, weak phải), 4 assumption lấy từ `mine-examples`, dòng nguồn "Delivery App, illustrative placement · Method after David J. Bland, Testing Business Ideas". Notes: cách đọc trục, vì sao góc trên phải làm trước, AI đề xuất còn chúng ta chấm.
- [ ] `order`: chèn `assumption-def`, `assumption-map`, `s29` sau `move-challenge`; gỡ `s29` và `s43` khỏi appendix. `s27` (What/Why/When) ở lại appendix.
- [ ] Kiểm: render ảnh 2 slide, đọc lại `deck.json` thấy đúng thứ tự, 53 slide (52 + 2 mới - `s43`).

### Task 2: Đồng bộ outline và lesson

**Files:** Modify `discover-the-problem-slide-outline.md`, `discover-the-problem-lesson.md` (mục 2.3).

- [ ] Outline: thêm 2 block trước `PROCESS · Cách dùng AI 3: mine assumptions`, chuyển block "Assumptions on a 2x2" lên cùng chỗ, xoá block "Four assumption types"; `slide_count: 53`.
- [ ] Lesson 2.3: tách câu "theo framework Assumption Map của Strategyzer và Product Talk" để framework chỉ gắn với map, không gắn với bốn loại; thêm định nghĩa assumption.
- [ ] Kiểm: `lint_vi.py` trên 2 file, `node --test site/scripts/*.test.mjs` 0 fail.

## Nguồn tham khảo (chưa tải ảnh nào)

- David J. Bland, [sách Testing Business Ideas](https://www.precoil.com/book): ba bước extract, map, test.
- Strategyzer, [trang sách](https://www.strategyzer.com/library/testing-business-ideas-book).
- Teresa Torres, [Five types of assumptions](https://www.producttalk.org/five-types-of-assumptions/) và [Assumption testing](https://producttalk.org/assumption-testing).

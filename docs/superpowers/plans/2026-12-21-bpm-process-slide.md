# BPM Process Slide Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thêm một slide vào deck BPM nói rằng quy trình làm sản phẩm gần như không đổi, còn thứ đổi là mindset, cách làm việc và đầu ra.

**Architecture:** Một slide mới `t1-process` đặt trong Theme 01 sau `t1-numbers`, dựng bằng `gen6.py` theo mẫu so sánh Before và Now cho ba vai (Designer, PO và BA, Research). Cột Now là phần chính, cột Before là phần phụ.

**Tech Stack:** Artifact Slides (`project/slides/<id>.html`, `deck.json`), `gen6.py` trong scratchpad, `lint_vi.py`, `check_deck.py`.

**Spec:** Tin nhắn của Winnie ngày 2026-12-21 (ba ví dụ về quy trình không đổi), `lessons/01-design-process-with-ai/materials/design-process-with-ai-lesson.md` mục 2.1, `lessons/12-report-handoff/materials/report-handoff-lesson.md` mục 2.1.

## Global Constraints

- Slide tiếng Anh, notes tiếng Việt. Xưng hô "chúng ta" cho cả nhóm, "bạn" khi nói trực tiếp.
- Không ghi thời lượng trên slide. Không dùng tên công cụ AI cụ thể.
- Chữ nhỏ nhất 24px. Chỉ dùng cỡ đã có: kicker 24, title 72, item 40 đến 44, body 28.
- Tiêu đề 2 đến 3 chữ. Prompt và câu hỏi giữ role-neutral, vì phòng có BA, PO và Designer.
- Hai slide nền đậm không đứng liền nhau. Nền vàng chỉ cho divider.
- Giữ `[to confirm]`. Chỉ đồng bộ outline hoặc lesson khi Winnie yêu cầu. Không commit.

## Tư liệu trong khoá cho ba ví dụ

| Ví dụ của Winnie | Tư liệu trong repo | Ghi chú |
|---|---|---|
| Designer: từ file Figma sang handoff bằng HTML | Lesson 1 mục 2.1: markdown cho AI đọc, HTML cho người xem, một file là chia sẻ được. Lesson 12 mục 2.1: handoff không còn là bàn giao màn hình, điều cần bàn giao là UX foundation. | Khoá đã dạy cả hai ý. Slide nên nói đầu ra đổi, và thứ được bàn giao cũng đổi |
| PO và BA: từ Notion hoặc Confluence sang file markdown | Lesson 1 mục 2.1, use case "markdown là nguồn, HTML là kết quả": viết PRD bằng markdown, nhờ AI dựng thành trang HTML cho stakeholder. Lesson 10: PRD chuyển sang markdown với acceptance criteria Given, when, then. | Có sẵn ví dụ PRD |
| Research: từ synthesis thủ công bằng sticky sang AI, phần thủ công chỉ còn đọc transcript | Lesson 3 và Lesson 5: AI đọc transcript trực tiếp, không còn lớp ghi chú trung gian. Lesson 5 có ví dụ làm tay bằng sticky để so sánh. | Phần người làm là kiểm tra với transcript, khớp Theme 04 |

Đây là quan sát nghề nghiệp của Winnie và nội dung khoá, không phải khảo sát. Notes nói rõ "nhiều đội" và "nhiều khi", không nói "mọi đội".

## Review Focus

- Người nghe đọc slide như "AI thay thế công cụ cũ": notes nói công cụ cũ vẫn dùng được, thứ đổi là đầu ra và cách làm.
- Người nghe ở đội chưa đổi gì cảm thấy mình lạc hậu: có câu nói đây là xu hướng, không phải chuẩn bắt buộc.
- "Markdown thay Notion" bị hiểu là nên bỏ Notion: slide ghi file markdown là nguồn để AI đọc, trang Notion vẫn dùng được để chia sẻ.
- Cột Now lấn át cột Before hoặc ngược lại: một thứ nổi nhất mỗi slide.
- Slide trùng ý với `t6-map` (bản đồ vai trò) ở cuối buổi: slide này nói đầu ra, bản đồ nói việc nào của ai.

## Nội dung đề xuất

### Slide `t1-process` (nền trắng)

- Kicker: `Theme 01 · What changes`
- Title: `New outputs`
- Ba hàng, mỗi hàng: tên vai (40px), cột Before (28px xám), mũi tên line-art, cột Now (40px đậm, ink):

| Role | Before | Now |
|---|---|---|
| Designer | Figma file | HTML handoff |
| PO and BA | Notion or Confluence page | Markdown file |
| Research | Sticky notes in FigJam | AI groups, you check the transcript |

- Dòng chốt 28px: `The steps stay the same. The mindset, the way we work and the output change.`
- Nguồn 24px: `Winnie’s observation · Lessons 1, 3, 5, 12 of the course`
- Click: hàng 1, hàng 2, hàng 3, rồi dòng chốt.

Notes (tiếng Việt):

> Có một điều ít người để ý khi nhìn lại: quy trình làm sản phẩm gần như không đổi. Chúng ta vẫn khám phá vấn đề, định nghĩa, thử ý tưởng, dựng và test. Cái đổi là đầu ra của từng bước.
>
> 1. Designer
> - Trước đây bàn giao bằng file Figma. Bây giờ nhiều đội bàn giao bằng một trang HTML bấm được. Thứ bàn giao cũng đổi theo: không chỉ màn hình, mà cả lý do đằng sau, để người làm sau không chồng tính năng lên mà không biết nền UX đang giữ điều gì.
>
> 2. PO và BA
> - Trước đây viết requirement trên Notion hoặc Confluence. Bây giờ nhiều khi viết thẳng bằng file markdown, vì người và AI cùng đọc được. Trang Notion vẫn dùng để chia sẻ. File markdown là nguồn, AI dựng thành HTML cho stakeholder đọc.
>
> 3. Research
> - Trước đây synthesis insight bằng tay: dán sticky lên FigJam, gom nhóm. Bây giờ AI đọc transcript và gom giúp. Phần việc còn lại của bạn là phần quan trọng nhất: mở transcript và kiểm tra xem AI gom có đúng không.
>
> 4. Dòng chốt
> - Công cụ cũ không sai. Điều chúng ta cần đổi là cách nghĩ về việc của mình: mindset, cách làm, và đầu ra mà chúng ta giao cho người khác. [to confirm: đây là quan sát của Winnie, nói "nhiều đội", không nói mọi đội]
>
> Câu hỏi cho lớp: trong tuần qua, việc nào của bạn vẫn giữ quy trình cũ nhưng đầu ra đã khác?

Phương án vị trí: (a) sau `t1-numbers` trong Theme 01 (khuyến nghị: số liệu "ai cũng dùng AI" rồi đến "vậy cái gì đổi"), hoặc (b) ngay trước `divider-06` để dẫn vào bản đồ vai trò.

## Tasks

### Task 1: Dựng slide trong `gen6.py`

**Files:**
- Modify: `/private/tmp/claude-503/s/432928399991/scratchpad/deck2/gen6.py`
- Create: `p6/slides/t1-process.html`

**Interfaces:**
- Consumes: `P(l,t,w,h,inner,n,extra)`, `kick`, `h2`, `sec`, `foot`, `NB`, hằng `H`, `INTER`, `MONO`
- Produces: file slide id `t1-process`

- [ ] **Step 1: Thêm `t1-process`**: ba hàng pinned `top 300/460/620`, cao 160, `left 96`, `width 1728`, `data-build-in="rise 1..3"`. Mỗi hàng flex ngang: vai 40px (rộng 360), Before 28px `#7c7488` (rộng 520), mũi tên SVG line-art 80px nét `#1a1325`, Now 40px đậm `#1a1325`.
- [ ] **Step 2: Thêm dòng chốt** pinned `top 800`, `rise 4`, 28px `#3d3552`, và `foot(...)` ở `top 900`.
- [ ] **Step 3: Chạy** `python3 gen6.py`. Expected: có `p6/slides/t1-process.html`, không lỗi.

### Task 2: Notes, lint, kiểm tra bố cục

**Files:**
- Modify: `p6/slides/t1-process.html` (phần `<aside>`)

- [ ] **Step 1: Viết notes** theo phần "Nội dung đề xuất", qua chuỗi `vi-edit`.
- [ ] **Step 2: Lint.** Run: `python3 /Users/winnie.nguyen/.claude/plugins/cache/skills/vietnamese-writing/1.4.1/skills/vi-edit/scripts/lint_vi.py p6/slides/t1-process.html` Expected: `0 lỗi (ERROR)`.
- [ ] **Step 3: Xem bố cục** bằng `view.py` và `http.server` cục bộ. Expected: cột Now nổi hơn cột Before, `top+height <= 952`.
- [ ] **Step 4: Kiểm tra deck.** Run: `python3 /Users/winnie.nguyen/.claude/plugins/cache/skills/teaching/1.7.5/skills/teaching-slide-deck/scripts/check_deck.py chk2` Expected: `0 ERROR`.

### Task 3: Đưa lên artifact

**Files:**
- Modify: `project/deck.json` (artifact `b71f0c2a-8175-420b-8faf-b17373522e87`)

- [ ] **Step 1: Đọc lại `deck.json` live** và `get_artifact` lấy version mới nhất, vì Winnie sửa trực tiếp.
- [ ] **Step 2: Gửi file** bằng `publish_files` mode `patch`, không truyền `shared_live`.
- [ ] **Step 3: Chèn `t1-process` vào `order`** sau `t1-numbers` bằng `edit_version` với đoạn khớp chính xác.
- [ ] **Step 4: Kiểm tra** `t1-numbers` nền tím, `t1-process` và `t1-story` nền trắng, không có hai slide nền đậm liền nhau.

## Câu hỏi cần Winnie quyết

1. Vị trí: sau `t1-numbers` (khuyến nghị) hay trước `divider-06`?
2. Cột Research: "AI groups, you check the transcript" đúng ý bạn chưa, hay muốn nhấn "you read the transcript"?
3. Ví dụ Designer: bạn muốn nhấn đầu ra (HTML) hay thứ được bàn giao (UX foundation, không chỉ màn hình)? Tôi đang nói cả hai trong notes.

# Lesson 5: sửa thuật ngữ và thêm prompt dựng design system Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lesson 5 dùng thuật ngữ đúng với nguồn ngành, phân biệt được template với pattern, và có một prompt mẫu để dựng design system từ file Figma.

**Architecture:** Ba việc trên deck Artifact (đổi tên slide 10, làm lại slide 33, thêm slide `ds-prompt` sau slide 25), mỗi việc sửa slide outline và lesson trong cùng lượt. Chỉ sửa chữ ở chỗ sai hoặc nói quá.

**Tech Stack:** Artifact Slides (HTML), Markdown, `lint_vi.py`, Chrome headless.

**Spec:** yêu cầu của Winnie ngày 2026-12-11 và bốn câu trả lời: đổi tên "Design Pattern"; làm rõ slide 33; prompt dùng MCP, JSON dự phòng; một prompt có chỗ dừng.

## Global Constraints

- Lớp chủ yếu là non-technical: chữ trên slide và prompt dùng lời thường, thuật ngữ nào buộc phải có thì kèm giải thích ngắn; học viên không phải mở terminal hay đọc code.
- Chữ trên slide tiếng Anh; notes và lesson tiếng Việt ("chúng ta", "bạn"), qua `vietnamese-writing:vi-edit`.
- Không tên công cụ AI trong slide và lesson (dùng "AI tool" trên slide tiếng Anh, "công cụ AI" trong tiếng Việt). Figma và MCP được nêu.
- Chữ nhỏ nhất 24px, không ghi thời lượng.
- Đọc bản deck mới nhất ngay trước khi publish; `shared_live: already_open_to_outside_guests`; không sửa file Figma, không commit khi chưa được yêu cầu.

## Nguồn đã đối chiếu

- Template, page: https://atomicdesign.bradfrost.com/chapter-2/
- Pattern: https://design-system.service.gov.uk/patterns/ ("best practice design solutions for specific user-focused tasks and page types"), https://carbondesignsystem.com/patterns/overview/
- Token: https://www.designtokens.org/tr/2025.10/
- Shell: https://carbondesignsystem.com/components/UI-shell-header/usage/
- MCP: https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/ (`get_variable_defs`, `get_design_context`)
- Export: https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables ("Export modes" ra JSON; gói cho riêng bước export: [to confirm])

## Review Focus

- Tên "Design Pattern" còn sót ở slide, quiz, notes hoặc lesson.
- Notes slide 10 nói design system "chưa có template": đụng với tên mới, phải đổi thành "thường bắt đầu với token và component".
- Học viên không có kết nối MCP: slide prompt phải có đường JSON.
- AI tự bịa component hoặc màu khi file Figma thiếu: prompt phải bắt AI liệt kê và hỏi.
- Practice, skills (`Write a pattern`), folder `patterns/` vẫn đúng nghĩa pattern sau khi sửa slide 33.

---

### Task 1: Bỏ tên "Design Pattern" cho ba layer

**Files:** artifact `project/slides/four-layers.html` và slide nào khác còn tên cũ; `ai-prototyping-slide-outline.md`; `ai-prototyping-lesson.md` (dòng 17, 134).

- Title: `Three layers of a *design system*`; bullet 1: `A design system has three layers you reuse: tokens, components, templates`; ô tối trong diagram: `Design system`.
- Câu thay trong lesson: "Ba layer token, component, template là phần của design system mà chúng ta dùng lại." Giữ câu về experience pattern, bỏ vế so với Design Pattern.
- Cùng lượt, hai chỗ nói quá: bullet component thành `Built from tokens, with the states it needs, such as disabled, loading or error`; bullet page thành `Here it is not a fourth layer: it is where the three layers are tested`, notes thêm "Brad Frost tính page là một tầng riêng; khoá này gộp lại thành chỗ để thử."

- [ ] Tải mọi slide của deck, grep "Design Pattern". Sửa từng chỗ.
- [ ] Sửa outline và lesson. Expected: `grep -c "Design Pattern"` trên hai file và các slide đều ra 0.

### Task 2: Slide 33 "Template or pattern?"

**Files:** artifact `project/slides/pattern-what.html`; outline, lesson (dòng 294).

- Title: `Template or *pattern*?`; subtitle: `Same screen, two different questions`.
- Card trái `Template`: khung khối xám (header, danh sách lựa chọn, tổng tiền, nút). Dòng: `Where does each thing go?`
- Card phải `Pattern: choose a time`: ảnh Grab `/_blob/c728bb5fe120070c603d2250e1102a9a`. Dòng: `How does the user pick a slot, and what if none fits?`
- Footer: `A template is a layout. A pattern solves a user task, on one screen or several.`
- Notes: template trả lời "đặt ở đâu", pattern trả lời "làm sao xong việc" (khi nào dùng, mặc định, khi hết khung giờ); một pattern dùng được trên nhiều template; nguồn GOV.UK.
- Đoạn lesson: "**Design pattern** là cách giải đã dùng được cho một việc của người dùng, ví dụ chọn khung giờ giao. Template cho biết mỗi thứ đặt ở đâu; pattern cho biết người dùng làm việc đó ra sao, kể cả khi không còn khung giờ nào hợp. Một pattern có thể trải qua nhiều màn."

- [ ] Viết slide, render, xem hai card thẳng hàng. Sửa outline, lesson.

### Task 3: Slide `ds-prompt` sau slide 25

**Files:** Create artifact `project/slides/ds-prompt.html`; modify `project/deck.json` (chèn sau `ds-pipeline`); outline (`slide_count: 62`, đánh lại số); lesson (mục dựng design system).

- Kicker `Setup · no coding needed`; title `Build it *in one go*`.
- Cột trái, ba bước:
  1. `Connect your AI tool to Figma, once (called Figma MCP)`
  2. `In Figma, right-click your design system frame and copy its link`
  3. `Paste the prompt. Check each part before saying "next"`
- Cột phải, khung chat (khuôn `start-build`), chữ nguyên văn:

```text
I am a designer and I don't code. Here is our design system in Figma:
[paste the link]
Build it as web pages I can open in my browser, in three parts:
1. Colours, text styles and spacing
2. Buttons, inputs and cards
3. The frame every screen shares: header and menu
After each part, show me the page, tell me what to compare with Figma, and wait.
Use only what is in my file. If something is missing, ask me.
```

- Dòng dưới: `Can't connect Figma? Attach screenshots of the frames instead, and check colours more carefully.`
- Notes: token, component, shell là tên của ba phần trong prompt; học viên chỉ so bằng mắt (màu, chữ, khoảng cách, nút ở các trạng thái); thấy sai thì nói bằng lời thường, ví dụ "nút này bo góc nhiều hơn Figma"; kết nối MCP làm một lần, kẹt thì hỏi công cụ AI từng bước; ảnh chụp thì AI phải đoán mã màu, export Variables ra JSON chính xác hơn. Không hứa "một lần là đúng".
- Rà slide 25 và 26 (`ds-pipeline`, `ds-pipeline-roles`): "Export modes", "CSS", "configures" thêm giải thích thường hoặc đổi lời trên slide.

- [ ] Viết slide, render, publish cùng `deck.json`. Expected: deck 61 slide.
- [ ] Sửa outline và lesson, chạy `lint_vi.py`. Expected: không ERROR mới so với 3 ERROR trong outline và 1 trong lesson.

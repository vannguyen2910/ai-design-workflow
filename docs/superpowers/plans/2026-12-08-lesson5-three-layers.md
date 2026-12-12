# Lesson 5: ba layer Token, Component, Template. Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lesson 5 dạy ba layer Token, Component, Template; shell là template gốc, không còn là layer riêng.

**Architecture:** Sửa lesson trước để chốt câu chữ, rồi đưa sang slide outline và practice, cuối cùng sửa hai deck. Không đổi số slide. Task 4 cập nhật bằng chứng ở mục 1.4.

**Tech Stack:** Markdown, deck Artifact Slides, `lint_vi.py`.

**Spec:** Quyết định chốt trong phiên làm việc 2026-12-08, ghi ở Global Constraints. Bản thử đối chiếu: folder Urban Farm Prototype (`templates/page.js`, `form.js`, `summary.js`).

## Global Constraints

- Ba layer, từ dưới lên: **Token, Component, Template**. Cả bộ vẫn gọi là **Design Pattern**.
- Template có hai loại: **template gốc (shell)**, khung bao mọi màn, dựng một lần; **template theo loại màn**, nằm trong shell.
- Từ "shell" được giữ, chỉ không đếm là layer.
- Câu định nghĩa dùng chung: "Template là bố cục dùng lại được. Template gốc, còn gọi là shell, là khung bao mọi màn hình; các template theo loại màn nằm bên trong nó."
- Rule 3 giữ nguyên ý: màn hình kế thừa template và nằm trong shell.
- Chữ tiếng Việt đi qua `vietnamese-writing:vi-edit`; lint không còn ERROR.
- Xưng hô trong deck và notes: "chúng ta" cho cả nhóm, "bạn" cho học viên. Không dùng "mình" cho cả nhóm.
- Không ghi thời lượng trên slide. Không nêu tên công cụ AI. Giữ nguyên số liệu, nguồn, `[to confirm]`, mức chắc chắn của evidence.
- Lesson, outline và deck khớp nhau trong cùng lượt. Nhãn "(Homework)" và "(In class)" của practice giữ đúng như deck.
- Không commit khi Winnie chưa yêu cầu. Không đụng `.obsidian/`.

## Review Focus

- Còn sót "bốn layer" hoặc "four layer" ở bất kỳ file hay slide nào, kể cả speaker notes và hình SVG.
- Sơ đồ (mermaid, SVG) vẫn vẽ Shell thành một ô riêng trong khi chữ nói ba layer.
- Quiz còn đưa "Shell" thành lựa chọn ngang hàng với một layer, làm đáp án mơ hồ.
- Ghi chú "design system chỉ có token và component; shell và template thuộc từng product" bị mất ý khi gộp.
- Lời nhận đã đo hiệu quả bị mạnh lên: việc gộp shell là quyết định của chương trình, chưa có nghiên cứu.

---

### Task 1: Lesson

**Files:** Modify `lessons/05-ai-prototyping/materials/ai-prototyping-lesson.md`

**Interfaces:** Produces câu chữ và thứ tự layer mà Task 2 và 3 chép theo.

- [ ] **Step 1:** Dòng 17 và mục "Sau buổi học" số 2: "bốn layer" thành "ba layer"; mục tiêu 2 thành "Phân biệt token, component và template (trong đó shell là template gốc), gọi tên cả bộ là Design Pattern, và chỉ ra layer nào còn thiếu".
- [ ] **Step 2:** Mục 2.1: đổi "bốn layer" và danh sách trong One View theo ba layer.
- [ ] **Step 3:** Mục 2.2: đổi tiêu đề thành "Ba layer"; bảng còn ba dòng Token, Component, Template; thêm câu định nghĩa dùng chung ngay dưới bảng; mermaid `T --> C --> TP`, nhãn ô Template là `Template<br/>(shell + loại màn)`. Giữ đoạn "design system chỉ có token và component; template thuộc về từng product".
- [ ] **Step 4:** Mục 2.3: giữ bảng tên gọi, câu mở đầu nói rõ cột shell là template gốc của khoá. Mục 2.4, 2.5, 3.2, 3.3: giữ "shell", bỏ chỗ nào liệt kê nó như một layer ("component, shell và template" thành "component và template").
- [ ] **Step 5:** Mục 3.4, layer ladder còn bốn bậc: Token (mọi màn), Component (mọi chỗ dùng), Template (shell: mọi màn; loại màn: các màn cùng loại), Màn hình (chỉ màn đó).
- [ ] **Step 6:** Chạy `grep -niE "bốn layer|four layer|component, shell" lessons/05-ai-prototyping/materials/ai-prototyping-lesson.md`. Kỳ vọng: không có dòng nào.
- [ ] **Step 7:** Chạy `python3 /Users/winnie.nguyen/Developer/skills/plugins/vietnamese-writing/skills/vi-edit/scripts/lint_vi.py lessons/05-ai-prototyping/materials/ai-prototyping-lesson.md`. Kỳ vọng: không có ERROR.

### Task 2: Slide outline và practice

**Files:** Modify `ai-prototyping-slide-outline.md`, `ai-prototyping-practice.md` (cùng folder)

**Interfaces:** Consumes câu chữ Task 1. Produces nội dung on-slide và notes cho Task 3.

- [ ] **Step 1:** Slide 08, 09, 10: đổi sang ba layer. Slide 10 có title `Ba layer của\n*Design Pattern*`, hình ba bậc Token, Component, Template; notes bỏ shell khỏi chuỗi layer nhưng giữ ví dụ delivery app: "Thanh trên cùng và menu dưới là shell, template gốc."
- [ ] **Step 2:** Giữ thứ tự slide 13, 14. Slide 13 đổi title thành `Template gốc: *shell*`, giữ năm quyết định. Slide 14 mở bằng "template theo loại màn nằm trong shell".
- [ ] **Step 3:** Slide 15, 18, 20, 33: bỏ chỗ đếm shell thành layer, giữ "một shell và một journey".
- [ ] **Step 4:** Slide 21: ladder bốn bậc như Task 1 Step 5. Bỏ ghi chú về việc xếp shell thành một bậc riêng, thay bằng một câu: gộp shell vào Template là cách xếp của chương trình.
- [ ] **Step 5:** Slide 25: lựa chọn C thành "C · Template gốc (shell)", D thành "D · Template theo loại màn". Đáp án B giữ nguyên.
- [ ] **Step 6:** Slide 29 và 45: "bốn layer" thành "ba layer"; "Dựng shell và template" giữ nguyên.
- [ ] **Step 7:** Practice: dòng "Shell chỉ dựng một lần" thành "Template gốc (shell) chỉ dựng một lần"; "sửa ở token, component, shell hoặc template" thành "sửa ở token, component hoặc template". Không đổi nhãn Homework, In class.
- [ ] **Step 8:** Cập nhật `last_synced` của outline. Chạy lại grep của Task 1 Step 6 và lint trên hai file. Kỳ vọng: không còn dòng nào, không có ERROR.

### Task 3: Deck lesson và deck practice

**Files:** Deck https://claude.ai/artifact/XeNWGZiasHHRgF1Sai5bak, deck https://claude.ai/artifact/WXz6yTMvjSHV3pT8jx3WLW

**Interfaces:** Consumes outline của Task 2.

- [ ] **Step 1:** Mở cả hai deck. Khi lập plan, `list_files` không đọc được: deck lesson cần Winnie cho phép đọc, deck practice báo "not found". Chưa mở được thì dừng task này và báo, không dựng deck mới.
- [ ] **Step 2:** Sửa slide 08, 09, 10, 13, 14, 15, 18, 20, 21, 25, 29, 33, 45 và notes theo outline, gồm cả hình SVG ở slide 10, 18, 21. Publish từng slide (`file_path` là slide đó, không phải `deck.json`).
- [ ] **Step 3:** Deck practice: sửa đúng các chỗ tương ứng Task 2 Step 7.
- [ ] **Step 4:** Đọc lại mọi slide đã sửa. Kỳ vọng: không còn "bốn layer", không còn ô Shell đứng riêng trong hình.

---

### Task 4: Bằng chứng ở mục 1.4 và ba mức chắc chắn

Làm sau Task 1 đến 3, cũng theo thứ tự lesson, outline, deck.

**Files:** Modify `ai-prototyping-lesson.md` (mục 1.4, 2.5), `ai-prototyping-slide-outline.md` (slide 07), deck lesson (slide 07)

**Interfaces:** Consumes `docs/research/reference/2026-12-08-ai-prototyping-company-evidence.md` (link, ngày, số, giới hạn).

- [ ] **Step 1:** Mở lại bốn bài gốc (Atlassian templates, Atlassian DESIGN.md, BILL, Vercel) và đối chiếu từng số trước khi chép. Số nào không khớp thì bỏ số, giữ mô tả.
- [ ] **Step 2:** Bảng mục 1.4: bỏ dòng Stripe; thêm BILL; Vercel đổi sang bài design.md; Atlassian thêm bài templates (đã gồm navigation). Giữ dòng Uber và mức nguồn hiện có. Mỗi dòng ghi giới hạn của số, ví dụ "Vercel: 39 lỗi so với 91, chỉ trên sáu trang".
- [ ] **Step 3:** Dưới bảng, thêm ba mức:
  - **Các công ty đang làm:** đưa design system và guideline cho AI trước khi dựng.
  - **Khoá đề xuất:** ba layer, shell là template gốc, cách xếp folder.
  - **Chưa ai đo:** thứ tự rules, shell, flow, build.
- [ ] **Step 4:** Thêm một câu: một file markdown không phải lúc nào cũng tốt nhất; Atlassian thử DESIGN.md thấy kém hơn cách cho AI tra cứu theo nhu cầu, và tác giả nói chưa kết luận được.
- [ ] **Step 5:** Sửa đoạn "Giới hạn của bằng chứng" và mục 2.5 cho khớp ba mức. Không đưa Indeed vào lesson vì chỉ có nguồn thứ cấp.
- [ ] **Step 6:** Slide 07 trong outline và deck: cùng các công ty, cùng mức chắc chắn. Tên công cụ AI chỉ xuất hiện trong tên nguồn.
- [ ] **Step 7:** Lint lesson và outline. Kỳ vọng: không có ERROR. `grep -n Stripe` trên hai file: không còn dòng nào.

---

## Chưa nằm trong plan này

- Dạy interaction pattern bằng markdown (dữ liệu và hành vi qua nhiều màn).
- Yêu cầu component phải bấm và gõ được.
- Cách setup folder cho prototype.
- Toolkit `workspace-template/skills/prototype/` (repo khác, còn nói shell và template riêng).

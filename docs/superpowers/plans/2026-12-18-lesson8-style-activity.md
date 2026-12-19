# Lesson 8 Style Activity Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lesson 8 có bước thử 2 đến 3 style trên cùng một màn trước khi chốt visual direction, kèm lý thuyết, activity 35 phút và ảnh case thật trên deck.

**Architecture:** Sửa lesson trước (nguồn chuẩn cho nội dung và prompt), rồi slide outline, rồi deck.

**Tech Stack:** Markdown, Artifact Slides, `lint_vi.py`.

**Spec:** `docs/superpowers/specs/2026-12-18-lesson8-style-activity-design.md`. Research: `docs/research/reference/2026-12-18-moodboard-to-style-with-ai.md`.

## Global Constraints

- Đường dẫn gốc của buổi: `lessons/08-visual-direction/`. Không đổi Lesson 7, không sửa practice.
- Chữ tiếng Việt đi qua skill `vietnamese-writing:vi-edit`; chạy `lint_vi.py` và sửa hết ERROR.
- Chữ trên slide và prompt bằng tiếng Anh; speaker notes bằng tiếng Việt. Xưng "chúng ta" và "bạn".
- Không ghi thời lượng trên slide, trừ slide milestone của activity. Không nêu tên công cụ AI, trừ khi là nguồn trích.
- Ba prompt dưới đây chép nguyên văn vào lesson, outline và deck.
- Không commit, trừ khi Winnie yêu cầu. Không động vào các file Winnie đang sửa dở.
- Claim chưa đọc nguồn giữ `[to confirm]`.

## Nội dung dùng chung

**Prompt mô tả style**

```
Here is my moodboard [attach] and my mood words [paste].
Group the words into 2 or 3 directions. Give each direction a name, and describe its colour with roles, type (heading, body), shape (corner radius, shadow) and density.
Say which images on my board each direction comes from. The directions must look clearly different to a non-designer.
Do not build any screen yet. I will edit the descriptions first.
```

**Prompt dựng màn**

```
Here is my concept sketch with labels [attach] and my edited style descriptions [paste].
Build the same one screen once per direction, as web pages I can open side by side.
Keep the content and the layout identical. Change only colour, type, shape and density.
Do not add features that are not on my sketch.
```

**Câu hỏi 5 giây:** "What is the first word that comes to mind?"

**Demo Urban Farming:** màn chọn gói theo mùa của The Seasonal Pack; ba hướng "Chợ sáng" (tươi, địa phương), "Bếp nhà" (ấm, êm), "Vườn thoáng" (tươi, êm). Ba màn này là bản mô tả, chưa dựng.

**Activity (35 phút, một mình, người bên cạnh làm người xem):**

| Bước | Phút | Output |
|---|---|---|
| 1. Board: 4 đến 5 từ mood, mỗi hình một dòng lý do | 10 | Board |
| 2. Prompt mô tả style, rồi sửa | 6 | 2 đến 3 mô tả |
| 3. Prompt dựng màn | 10 | 2 đến 3 màn |
| 4. Người bên cạnh xem mỗi màn 5 giây | 4 | Từ đầu tiên, so với từ mood |
| 5. Chọn một bản, ghi lý do, bắt đầu visual direction | 5 | Bản được chọn |

Dự phòng: nếu AI không dựng được, hãy làm style tile trong Figma hoặc FigJam từ mô tả ở bước 2.

**Chia giờ cả buổi `[to confirm]`:** chữa bài 15, lý thuyết 20, activity 35, key screens 10, Q&A và giao bài 10.

## Review Focus

- Ảnh trên board của học viên không đính được vào AI: mỗi prompt phải có đường dán mô tả thay ảnh.
- AI đổi cả layout hoặc nội dung khi dựng ba màn: học viên biết kiểm và yêu cầu dựng lại.
- Ba bản na ná nhau: người không làm design không phân biệt được thì quay lại sửa mô tả.
- Học viên chưa mang concept sketch: dùng màn của Urban Farming.
- Số và chữ mẫu trên ảnh case (ví dụ "-30%") bị hiểu là số liệu thật: notes nói rõ là chữ mẫu.

---

### Task 1: Lesson

**Files:** Modify `lessons/08-visual-direction/materials/visual-direction-lesson.md`

**Interfaces:**
- Produces: thứ tự mục 1.1 Moodboard, 1.2 AI mở rộng, 1.3 Đọc board thành style, 1.4 Thử style trên một màn, 1.5 Visual direction, 1.6 Key screens, 1.7 Activity. Task 2 bám thứ tự này.

- [ ] **Step 1: Mở đầu và mục tiêu.** `summary`, đoạn mở, "Nội dung buổi học" và "Sau buổi học" thêm việc thử 2 đến 3 style. Bảng bước ở mục 1 chèn "Thử style" (vào: board, sketch; ra: 2 đến 3 màn, một bản được chọn) trước "Visual direction".
- [ ] **Step 2: Thêm 1.3.** Bảng so moodboard, style tile, mockup (style tile dẫn S1); bốn thành phần màu, chữ, hình khối, mật độ, mỗi thành phần một câu hỏi để đọc board. Chèn ảnh `../assets/brand-style-directions.png`.
- [ ] **Step 3: Thêm 1.4.** Bảng What/Why/When/How with AI/AI không làm; hai prompt; quy tắc giữ nội dung và layout; xem 5 giây (S4); cảnh báo trộn nhiều bản (S2); đường dự phòng và dán mô tả thay ảnh. Chèn `brand-style-layouts.png` và `brand-style-colors.png`, ghi rõ là brand của khoá, chữ số là chữ mẫu. Nói rõ chuỗi này là suy luận của chương trình.
- [ ] **Step 4: Đổi số mục** visual direction thành 1.5 (input: bản style được chọn cộng board; phần chưa xong sau buổi học làm ở nhà), key screens thành 1.6.
- [ ] **Step 5: Thêm 1.7 Activity** theo bảng ở "Nội dung dùng chung"; cập nhật đoạn bài tập về nhà, recap, "Common mistakes" (thêm: ba bản na ná; đổi cả layout khi so style) và "Giới hạn" (activity chưa dạy thử; S7, S8 không đưa vào lesson).
- [ ] **Step 6: Kiểm.**

Run: `grep -nE "^### 1\.[1-7]" lessons/08-visual-direction/materials/visual-direction-lesson.md` và `lint_vi.py` trên file đó.
Expected: đủ 1.1 đến 1.7 theo đúng thứ tự; 0 ERROR.

### Task 2: Slide outline

**Files:** Modify `lessons/08-visual-direction/materials/visual-direction-slide-outline.md`

**Interfaces:**
- Consumes: thứ tự mục và prompt từ Task 1.
- Produces: 27 slide theo thứ tự dưới đây; Task 3 dựng theo.

Thứ tự: Cover, Recap, Homework review, Agenda, Section, Process, What is a moodboard, **Moodboard, style tile, mockup**, **Read a board in four parts**, Where to look, Traditional boards, Pick first, **Activity opener**, **Activity milestones**, Build a moodboard, Extend your board, **Describe the styles**, **Build one screen, three ways**, **Change only the style**, What is a visual direction, Write the direction, Build key screens, Two ways to build, Recap, Q&A, Practice, End.

- [ ] **Step 1: Sửa phần đầu.** `slide_count: 27`; "Chia giờ" theo số mới; "Running example" là Urban Farming (dự án demo).
- [ ] **Step 2: Thêm bảy slide** (in đậm ở trên), đủ các trường như slide hiện có:
  - Moodboard, style tile, mockup: ba cột; ảnh `brand-style-directions.png`.
  - Read a board in four parts: Colour, Type, Shape, Density.
  - Activity opener: nền tím, icon line-art, title và một câu.
  - Activity milestones: năm bước, có phút.
  - Describe the styles và Build one screen: khuôn How to (bốn bước, khung Prompt, dòng dự phòng); slide dựng màn có `brand-style-layouts.png` trong notes hoặc làm hình phụ.
  - Change only the style: ảnh `brand-style-colors.png`.
- [ ] **Step 3: Sửa slide cũ.** Process: 01 sketch và flow ra board; 02 board ra 2 đến 3 style; 03 chọn một, ra visual direction; 04 một bộ input ra 5 đến 7 màn. Agenda, Recap (thêm dòng "Same screen, two or three styles, pick by your words") và Practice (card In class có thử style; visual direction "finish at home").
- [ ] **Step 4: Kiểm.**

Run: `grep -c "^### " <outline>` và `lint_vi.py`.
Expected: 27 (nếu lệch, đếm lại heading ngoài mục Slides); 0 ERROR.

### Task 3: Deck

**Files:** Artifact `https://claude.ai/artifact/3yLf33Fx85mnMJTitfndDd`; ảnh trong `lessons/08-visual-direction/assets/`.

**Interfaces:** Consumes: outline từ Task 2.

- [ ] **Step 1: Kiểm quyền sửa.** Deck thuộc tài khoản khác của Winnie. Đọc deck bằng công cụ artifact; không sửa được thì dừng task này và báo Winnie, không tạo bản sao.
- [ ] **Step 2: So deck đang chạy với outline cũ** (bản trong git). Chỗ Winnie đã sửa trên deck thì giữ, và đưa vào outline.
- [ ] **Step 3: Dùng skill `teaching:teaching-slide-deck`** để thêm bảy slide và sửa slide cũ, mỗi lần publish một file slide.
- [ ] **Step 4: Kiểm.** Đủ 27 slide đúng thứ tự, ba ảnh hiện ra, chữ không tràn, ba prompt khớp lesson từng chữ, không có phút ngoài slide milestones.

### Task 4: Báo lại

- [ ] **Step 1:** Báo kết quả lint, việc chưa làm, và một dòng: `visual-direction-practice.md` đang lệch so với lesson.

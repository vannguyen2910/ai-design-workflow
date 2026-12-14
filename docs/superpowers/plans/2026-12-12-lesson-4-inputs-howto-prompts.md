# Lesson 4: Input và output nối chuỗi, slide How to có prompt, cầu nối sang Lesson 5

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mỗi bước của Lesson 4 nhận output của bước trước làm input (gom thành một "bộ input" cho AI, không bước nào chạy solo), mỗi slide How to có prompt mẫu đúng khuôn How to, và output cuối buổi Chủ nhật đủ làm điểm bắt đầu cho Lesson 5.

**Architecture:** Làm tiếp trên kết quả của plan [2026-12-12-lesson-4-resequence-visual-ideation.md](2026-12-12-lesson-4-resequence-visual-ideation.md) (Tasks 1 đến 5 xong, deck đã đổi thứ tự). Bước 1 đặt tên và gom input. Bước 2 viết prompt một lần trong lesson, rồi outline và deck lấy từ đó. Bước 3 sửa các slide How to cho đúng khuôn (khuôn lấy từ slide 21 của Lesson 5). Bước 4 thêm cầu nối sang Lesson 5.

**Tech Stack:** Markdown, Artifact Slides (`edit_version`, `publish_files`), `lint_vi.py` của skill `vi-edit`.

**Spec:** [docs/research/reference/2026-12-12-visual-concept-ideation-with-ai.md](../../research/reference/2026-12-12-visual-concept-ideation-with-ai.md) và các tin nhắn của Winnie ngày 2026-12-12 (đã tóm tắt trong plan trước). Khuôn How to: [lessons/05-ai-prototyping/materials/ai-prototyping-slide-outline.md](../../../lessons/05-ai-prototyping/materials/ai-prototyping-slide-outline.md), slide 21 "Build it in one go".

## Câu trả lời cho câu hỏi "visual concept có phải điểm bắt đầu tốt cho Lesson 5 không?"

Kết luận: **có, nhưng chỉ là một nửa, và phải ghi rõ nửa còn thiếu.**

| Lesson 5 cần (theo file lesson 5) | Lesson 4 cho ra | Đủ chưa |
|---|---|---|
| Concept page: "năm đến mười màn" để dựng One View (mục 5.1) | 5 đến 7 key screens | Đủ, đúng số lượng |
| Design system là đầu vào của prototype, gồm token, component, template (mục 1.2, 2) | Visual direction: màu, chữ, bo góc, đổ bóng, mật độ | Chỉ là hạt giống của token; chưa có component và trạng thái, chưa có template |
| Design system lấy từ Figma hoặc open kit (mục 3.1, 3.2) | Chưa có | Thiếu: key screens chưa phải design system, mới là các màn đơn lẻ |
| Rules file và shell (mục 4) | Chưa có | Để Lesson 5 làm |

Vì vậy: không bắt Lesson 4 dựng design system (làm vậy là giẫm sang Lesson 5). Thay vào đó thêm **một khối "mang sang Lesson 5"** vào trang visual direction: (1) token hạt giống (màu theo vai trò, kiểu chữ, bo góc, mật độ), (2) danh sách thành phần lặp lại thấy trên các key screens (nút, thẻ, ô nhập), (3) một open kit gần nhất nếu chưa có Figma design system. Khối này lấp khe giữa hai buổi mà không tốn thêm giờ trên lớp.

## Global Constraints

- Mọi chữ tiếng Việt đi qua skill `vietnamese-writing:vi-edit`, chạy `lint_vi.py` trên file đã đổi, hết ERROR.
- Chữ trên slide bằng tiếng Anh, speaker notes bằng tiếng Việt; "chúng ta" cho cả nhóm, "bạn" khi nói với học viên.
- Không dùng tên công cụ AI cụ thể trong lesson (kể cả trong prompt): viết "công cụ AI" hoặc "your AI tool". Tên nguồn trích thì giữ.
- Prompt giữ role-neutral (designer và product đều dùng được), có [ngoặc vuông] cho chỗ bạn điền, có dòng "nếu thiếu thì hỏi tôi" và một đường dự phòng.
- Không ghi thời lượng trên slide. Giữ nguyên số liệu, nguồn, `[to confirm]`.
- Lesson, outline, deck (và practice) của cùng một buổi phải khớp nhau. Mỗi mục practice ghi "(Homework)" hoặc "(In class)" đúng như deck.
- Deck Lesson 4 thuộc tổ chức khác và có người sửa song song: đọc lại từng slide ngay trước khi sửa, gửi `edit_version` với `base_version` mới nhất, `shared_live: "already_open_to_outside_guests"`. Không đụng Lesson 5 (file của Winnie đang sửa dở, chưa commit); chỉ ghi đề xuất cho Winnie.
- Không commit hay push nếu Winnie chưa yêu cầu.

## Review Focus

- Một prompt trong lesson không có chỗ dùng trong deck (hoặc ngược lại): lesson, outline, deck phải có cùng bốn prompt.
- Slide How to không đúng khuôn: trái bốn bước đánh số, phải khung Prompt viền đậm hiện cùng bước 03, dưới trái đường dự phòng (Lesson 5, slide 21 là mẫu).
- Một bước nhận input mà bước trước không tạo ra (ví dụ prompt key screens cần "visual direction" nhưng bước trước không viết ra file đó).
- Prompt đưa AI quyền chọn visual direction hoặc concept thay học viên (phá nguyên tắc "bạn chọn trước, AI mở rộng sau").
- Trang visual direction có token hạt giống, nhưng slide, lesson hay practice nói nó đã là design system.

---

## Chuỗi input và output (dùng ở mọi task)

| # | Bước | Học viên đưa vào (input) | Học viên có sau bước (output) |
|---|---|---|---|
| 1 | Solution | Map của Lesson 3 | Map có solution |
| 2 | User flow, process map | Map có solution, flow narrative đã kiểm | **Flow** |
| 3 | Concept sketch | Một khoảnh khắc trong flow | **Sketch có nhãn** (ảnh) |
| 4 | Moodboard | Sketch, flow, 4 đến 5 từ mood | **Board kèm lý do** |
| 5 | Visual direction | Board kèm lý do | **Trang visual direction** (kèm khối "mang sang Lesson 5") |
| 6 | Key screens | **Bộ input**: sketch có nhãn, đoạn flow tương ứng, trang visual direction | 5 đến 7 màn hình tĩnh |

"Bộ input" ở bước 6 là điểm Winnie muốn nhấn: không bước nào chạy solo; ba thứ trên gom thành một lần đưa cho AI hoặc cho Figma.

---

### Task 1: Gom input, thêm khối "mang sang Lesson 5"

**Files:**
- Modify: `lessons/04-explore-ideas/materials/explore-ideas-lesson.md` (mục 4, bảng chuỗi và 4.3, 4.4)
- Modify: `lessons/04-explore-ideas/materials/explore-ideas-practice.md` (mục 2 và 3, "Tự kiểm")

**Interfaces:**
- Produces: tên ba thứ trong "bộ input" (`sketch có nhãn`, `flow`, `trang visual direction`) và khối `Carry to Lesson 5` (token hạt giống, thành phần lặp lại, open kit gợi ý), mà Task 2 đến 4 dùng đúng tên này.

- [ ] **Step 1: Thay bảng chuỗi ở đầu mục 4** bằng bảng "Chuỗi input và output" ở trên (sáu dòng), giữ câu "Output của buổi này là input của Lesson 5".
- [ ] **Step 2: Sửa 4.3 Visual direction**: thêm khối "Mang sang Lesson 5" gồm ba dòng: token hạt giống (màu theo vai trò primary, background, text, accent; hai kiểu chữ; bo góc; mật độ), thành phần lặp lại trên key screens (ít nhất nút, thẻ, ô nhập), open kit gần nhất nếu chưa có Figma design system. Ghi rõ một câu: đây là hạt giống, chưa phải design system (design system dựng ở Lesson 5).
- [ ] **Step 3: Sửa 4.4 Key screens**: đổi "Input giống nhau cho cả hai cách" thành "bộ input" gồm ba thứ trên; thêm một câu nói bước này không chạy solo, thiếu một trong ba thứ thì dừng lại làm bước trước.
- [ ] **Step 4: Sửa practice**: mục 2 yêu cầu có khối "Mang sang Lesson 5"; mục 3 ghi rõ đưa cả ba thứ vào bộ input; thêm một dòng "Tự kiểm": visual direction có khối mang sang Lesson 5.
- [ ] **Step 5: Chạy lint**: `python3 /Users/winnie.nguyen/Developer/skills/plugins/vietnamese-writing/skills/vi-edit/scripts/lint_vi.py lessons/04-explore-ideas/materials/explore-ideas-lesson.md lessons/04-explore-ideas/materials/explore-ideas-practice.md`. Expected: `0 lỗi (ERROR)`.

### Task 2: Viết bốn prompt mẫu vào lesson (nguồn duy nhất)

**Files:**
- Modify: `lessons/04-explore-ideas/materials/explore-ideas-lesson.md` (4.1, 4.2, 4.3, 4.4: mỗi mục một khối "Prompt mẫu")

**Interfaces:**
- Produces: bốn prompt tên `prompt-mood-words`, `prompt-extend-board`, `prompt-visual-direction`, `prompt-key-screens` (chỉ là nhãn trong lesson); Task 3 và 4 chép nguyên văn.
- Consumes: tên input ở Task 1.

- [ ] **Step 1: 4.1 `prompt-mood-words`** (đặt sau bước chọn từ mood). Nội dung quyết định: "I am designing [product, one line] for [who]. My concept sketch shows [one line]. Here are my mood words: [4 to 5 words]. Do not suggest images yet. For each word, tell me what it looks like in colour, shape and type, and tell me if any two words pull in different directions. Ask me up to 3 questions before you continue."
- [ ] **Step 2: 4.2 `prompt-extend-board`** (ba cách nhờ AI). Nội dung quyết định: "Here is my moodboard [attach images] and my one-line reason for each [paste]. 1. Variants: describe three variants of image [n] that keep the same mood. 2. Opposite: describe a board for the opposite of my words, so I can see what I am leaving out. 3. Patterns: what do my images share (colour, layout, rhythm), and which image does not fit my words? Do not add images to my board. I decide what to keep."
- [ ] **Step 3: 4.3 `prompt-visual-direction`**. Nội dung quyết định: "Here is my moodboard [attach], my mood words [paste] and my reasons [paste]. Write a one-page visual direction: mood words, colour palette with roles (primary, background, text, accent), two type styles (heading, body), shape (corner radius, shadow, density), and one line of why for each choice. Use only what you can see on my board. If something is missing, ask me. End with a list of the parts that repeat (buttons, cards, inputs) and the closest open design kit, so I can carry them to the next lesson."
- [ ] **Step 4: 4.4 `prompt-key-screens`**. Nội dung quyết định: "Here is my concept sketch with labels [attach], the flow rows for these steps [paste] and my visual direction [paste]. Before you build, ask me what is unclear. Then build [5 to 7] static screens as web pages I can open, one per key moment in the flow. For each screen, say which step of the flow it comes from and which part of the direction it uses. Do not add features that are not on my sketch." Đường dự phòng: dựng trong Figma từ cùng bộ input.
- [ ] **Step 5: Mỗi khối prompt** kèm hai dòng: bạn kiểm gì sau khi AI trả lời, và đường dự phòng khi công cụ AI không đọc được ảnh (dán mô tả thay ảnh).
- [ ] **Step 6: Chạy lint** như Task 1. Expected: `0 lỗi (ERROR)`; không có tên công cụ AI ngoài tên nguồn trích.

### Task 3: Đưa bốn slide Sunday về khuôn How to và thêm slide How to còn thiếu (outline)

**Files:**
- Modify: `lessons/04-explore-ideas/materials/explore-ideas-slide-outline.md`

**Interfaces:**
- Consumes: bốn prompt ở Task 2 và khuôn How to (trái bốn bước, phải khung Prompt hiện cùng bước 03, dưới trái đường dự phòng).
- Produces: bốn slide How to với id: `moodboard-build`, `ai-extend`, `visual-direction-howto` (mới), `key-screens`; Task 4 dựng đúng các id này.

- [ ] **Step 1: Đọc khuôn** ở slide 21 của Lesson 5 (outline dòng 503 đến 535) và Lesson 1; chép đúng các dòng `Kicker: How to`, `On-slide` (bốn bước cộng `Prompt:`), `Visual hint: Khuôn How to của Lesson 1…`.
- [ ] **Step 2: Viết lại `PROCESS · Build a moodboard`, `PROCESS · Three ways to ask AI` và `PROCESS · Key screens from your sketch`** theo khuôn: Kicker `How to`, bốn bước đánh số, một `Prompt:` lấy nguyên văn từ Task 2, một dòng đường dự phòng. Bỏ layout bốn card ngang hiện có.
- [ ] **Step 3: Thêm `DIAGRAM · Write the visual direction`** (How to) sau `NUMBERED · What is a visual direction`, với `prompt-visual-direction`.
- [ ] **Step 4: Sửa slide Visual direction (What/Why/When)**: thêm dòng "Carry to Lesson 5" vào notes (token hạt giống, thành phần lặp lại, open kit).
- [ ] **Step 5: Rà các slide How to của Thứ 4** (`PROCESS · How to add solutions`, `PROCESS · Four steps, one moment`, `PROCESS · From table to diagram`): mỗi slide có AI tham gia thì thêm dòng `Prompt:` theo khuôn; nếu đã có prompt trong lesson thì chép, nếu chưa có thì ghi `[to confirm]` và hỏi Winnie trước khi tự viết.
- [ ] **Step 6: Cập nhật `slide_count`**, rồi chạy lint. Expected: `0 lỗi (ERROR)`.

### Task 4: Dựng lại các slide How to trong deck theo khuôn

**Files:**
- Modify (Artifact `1fd8c363-0686-41df-ad0d-c057e3a16807`): `project/slides/moodboard-build.html`, `ai-extend.html`, `key-screens.html`; Create: `project/slides/visual-direction-howto.html`; Modify: `project/deck.json` (thêm id mới sau `visual-direction`)

**Interfaces:**
- Consumes: id và nội dung Task 3.
- Produces: slide How to đúng khuôn, mỗi slide có khung Prompt.

- [ ] **Step 1: Đọc mẫu thật**: `read_shared_artifact` slide How to của deck Lesson 5 (`XeNWGZiasHHRgF1Sai5bak`, slide "Build it in one go") nếu đọc được, nếu không thì deck Lesson 1; lấy HTML của khung Prompt (viền đậm, hiện cùng bước 03 bằng `data-build-in`).
- [ ] **Step 2: Dựng bốn slide** từ mẫu đó, thay nội dung bằng Task 3, đặt bằng `publish_files` (file mới hoặc thay) với `base_version` mới nhất.
- [ ] **Step 3: Sửa `deck.json`**: thêm `visual-direction-howto` sau `visual-direction`; kiểm JSON parse.
- [ ] **Step 4: Đọc lại bốn slide qua `read_shared_artifact`** và đối chiếu từng prompt với lesson (từng chữ). Expected: không lệch chữ.
- [ ] **Step 5: Xem giao diện thật** nếu mở được claude.ai trong trình duyệt tích hợp, nếu không thì nói với Winnie là chưa xem.

### Task 5: Đồng bộ, lint, báo cho Winnie

**Files:**
- Modify: `lessons/04-explore-ideas/assets/lesson-structure.html` nếu số slide hoặc khối đổi
- Verify: lesson, outline, practice, deck

- [ ] **Step 1: Đối chiếu bốn prompt** giữa lesson, outline, deck (cùng chữ), và các nhãn Homework giữa practice `.md` và slide Practice.
- [ ] **Step 2: Chạy** `python3 <vi-edit>/scripts/lint_vi.py` trên các file đã đổi và `cd site && node scripts/lesson-overviews.mjs && node --test scripts/*.test.mjs`. Expected: `0 lỗi (ERROR)`; 42 test pass.
- [ ] **Step 3: Báo cho Winnie** (không sửa Lesson 5): đề xuất một câu cho đầu mục 5.1 hoặc 3.2 của Lesson 5 ("nếu bạn chưa có design system, dùng khối Carry to Lesson 5 từ Lesson 4 để chọn open kit và nạp token hạt giống"), và nêu việc chưa kiểm: practice deck `2zoZFXBkwpb1DKTnGJvWnU` chưa đọc được, giao diện slide mới chưa xem.

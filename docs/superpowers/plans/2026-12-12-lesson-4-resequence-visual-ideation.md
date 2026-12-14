# Lesson 4 Resequence and Visual Ideation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Đổi thứ tự Lesson 4 thành solution, user flow và process map, concept sketch trên giấy, rồi thêm phần moodboard với AI và dựng key screens từ concept sketch (có research), chia thành buổi lý thuyết (Thứ 4 30/12) và buổi Chủ nhật (03/01/2027, chỉ dạy lý thuyết về moodboard và key screens, phần dựng key screens là homework).

**Architecture:** Lesson `.md` là nguồn. Outline và deck (Artifact Slides `4w6AdUVyfeuq8A3RJeMV18`) sửa theo trong cùng lượt. Practice `.md` và practice deck (`2zoZFXBkwpb1DKTnGJvWnU`) khớp nhãn Homework hoặc In class. Phần visual ideation đi sau một file research có nguồn, không viết trước khi có research.

**Tech Stack:** Markdown, MDX tự sinh (`site/scripts/lesson-overviews.mjs`), Artifact Slides, `lint_vi.py` của skill `vi-edit`.

**Spec:** Lời nhắn của Winnie ngày 2026-12-12 (chưa có file spec). Quyết định chốt ở Task 2 được ghi vào đầu file research và vào lesson.

## Chuỗi đầu ra thành đầu vào (nguyên tắc của lớp)

Mỗi bước dùng output của bước trước làm input. Buổi Chủ nhật phải nối đúng chuỗi này, và mỗi mục trong lesson, outline, deck, practice ghi rõ input và output:

| Bước | Input | Output |
|---|---|---|
| Solution (Thứ 4) | Opportunity map Lesson 3 | Map có solution |
| User flow và process map (Thứ 4) | Solution đã chọn | Flow narrative đã kiểm, diagram |
| Concept sketch trên giấy (Thứ 4, homework) | Một khoảnh khắc trong flow | Hai concept sketch |
| Moodboard với AI (Chủ nhật) | Concept sketch, flow, insight về người dùng | Moodboard và visual direction (màu, chữ, phong cách, từ khoá), ghi lý do |
| Key screens (Chủ nhật) | Concept sketch cộng visual direction | 5 đến 7 màn hình tĩnh cho các khoảnh khắc chính |
| Prototype (Lesson 5) | Key screens cộng visual direction | Design system và prototype |

Ranh giới với Lesson 5: Chủ nhật dừng ở màn hình tĩnh và visual direction, không dựng prototype bấm được và không dựng design system.

## Global Constraints

- Mọi chữ tiếng Việt đi qua skill `vietnamese-writing:vi-edit`, chạy `lint_vi.py` trên file đã đổi, hết ERROR.
- Deck và outline Lesson 4: chữ trên slide là tiếng Anh tự nhiên (Anh/Úc), speaker notes tiếng Việt, xưng hô "chúng ta" cho cả nhóm và "bạn" cho một người. Lesson và practice `.md` giữ tiếng Việt.
- Không ghi thời lượng trên slide (trừ slide milestone của activity). Không dùng tên công cụ AI cụ thể trong lesson, trừ tên nguồn trích. Dùng "công cụ AI". Tên site tham khảo (Pinterest, Mobbin...) là tên nguồn nên được dùng.
- Thứ tự trong buổi Chủ nhật: bạn tự chọn reference và viết visual direction trước, AI mở rộng sau; AI dựng màn hình từ concept sketch của bạn, không tự nghĩ concept (khớp bằng chứng CHI 2024 và khảo sát fidelity-flexibility đã có trong lesson).
- Giữ số liệu, nguồn, ID, tên file, `[to confirm]` và mức chắc chắn của evidence.
- Không dùng chữ "nối".
- Lesson, outline, deck cùng buổi phải khớp. Practice `.md` và practice deck phải khớp nhãn Homework hoặc In class.
- Không tạo `_archive/` hay bản sao. Không tạo folder mới ở root. Chỉ commit khi Winnie yêu cầu.
- Publish deck: đọc slide ngay trước khi sửa, `file_path` là chính slide đã đổi, không dùng `deck.json` trừ khi đổi `order` hoặc `sections` (xem memory `reference-slides-artifact-publish`).
- Lịch: Thứ 4 30/12 theory 19:30 đến 21:00, Chủ nhật 03/01/2027 practice 14:00 đến 15:30.

## Review Focus

- Còn chỗ nào trong lesson, outline, deck nói "sau khi chọn concept, dựng user flow" (thứ tự cũ): `grep` phải ra 0 chỗ sót.
- Thứ tự mới làm lệch bài tập về nhà: Homework phải gồm map có solution, user flow hoặc process map, concept sketch trên giấy; phần visual ideation chỉ ở buổi Chủ nhật.
- "Triple" trong lời nhắn là Dribbble (Winnie xác nhận 2026-12-12, lời nhắn dùng giọng nói nên nghe nhầm): dùng "Dribbble" ở mọi nơi.
- Nội dung research về AI cho visual brainstorming dễ thành nhận định không có nguồn: mỗi claim cần nguồn và mức chắc chắn, claim không có nguồn thì ghi suy luận của chương trình.
- Package skill và agent đã bỏ khỏi Lesson 4 (Winnie: đó là một thói quen, không cần slide): không còn sót trong lesson, outline, deck (kể cả Q&A, practice, agenda, cover notes) và practice.
- Deck đang chuyển sang tiếng Anh dở dang (27 trên 48 slide): không để slide nửa Việt nửa Anh sau khi sắp lại.

---

### Task 1: Research visual concept ideation với AI

**Files:**
- Create: `docs/research/reference/2026-12-12-visual-concept-ideation-with-ai.md`

**Interfaces:**
- Produces: danh sách phương pháp có nguồn, mỗi mục có `claim`, `nguồn (URL, ngày truy cập)`, `mức chắc chắn (nghiên cứu / bài tự thuật / suy luận)`. Task 3 đến 5 chỉ được dùng claim trong file này.

- [x] **Step 1: Dùng skill `teaching:topic-research` cho desk research**, các câu hỏi: (a) designer tìm visual reference ở đâu (Pinterest, Dribbble, Mobbin, Savee, Are.na, Behance, Page Flows) và dùng để làm gì; (b) moodboard truyền thống trên board (Miro, FigJam, Milanote) khác gì khi có AI; (c) AI tạo ảnh, AI tìm reference, AI gom pattern từ nhiều reference dùng ở bước nào của visual ideation; (d) rủi ro: bám vào hình đầu tiên, giống nhau, bản quyền, sao chép (đã có CHI 2024 ở lesson, chỉ dẫn lại).
- [x] **Step 2: Dùng skill `anthropic-skills:deep-research` cho các câu còn thiếu nguồn sau Step 1**, tập trung vào quy trình có AI cho visual brainstorming và nghiên cứu về moodboard.
- [x] **Step 3: "Triple" là Dribbble** (Winnie xác nhận), một trang lấy ý tưởng về design. Ghi vào đầu file research.
- [x] **Step 4: Kết file bằng mục "Đề xuất cho bài học"**: tối đa ba phương pháp để dạy trong 25 đến 30 phút, mỗi phương pháp có đầu vào, đầu ra, chỗ bạn nghĩ trước và chỗ AI mở rộng.
- [x] **Step 5: Kiểm tra** `grep -c "nguồn" docs/research/reference/2026-12-12-visual-concept-ideation-with-ai.md` lớn hơn 0 và mọi claim có dòng nguồn. Báo kết quả cho Winnie rồi dừng chờ duyệt (cổng duyệt của Task 2).

### Task 2: Chốt cách chia hai buổi (cần Winnie duyệt)

**Files:**
- Modify: `docs/superpowers/plans/2026-12-12-lesson-4-resequence-visual-ideation.md` (mục này, ghi quyết định)

**Interfaces:**
- Produces: bảng thời lượng hai buổi mà Task 3 đến 6 dùng.

- [ ] **Step 1: Đề xuất cho Winnie duyệt** (số phút là ước tính `[to confirm]`):

| Buổi | Nội dung | Phút |
|---|---|---|
| Thứ 4 30/12 (theory) | Ice breaker, mở lại map, solution, activity thêm solution | 35 |
| | User flow và process map (flow narrative trước, diagram sau) | 25 |
| | Concept sketching trên giấy, vẽ từ flow | 20 |
| | Quick check, Q&A, giao homework | 10 |
| Homework 1 | Map có solution, user flow hoặc process map, hai concept sketch trên giấy | |
| Chủ nhật 03/01 | Review nhanh homework 1 (flow, concept sketch) | 20 |
| | Lý thuyết: moodboard với AI, tìm reference (Pinterest, Dribbble), viết visual direction | 30 |
| | Lý thuyết: từ concept sketch cộng visual direction ra key screens (Figma hoặc đưa vào AI), demo một ví dụ | 30 |
| | Q&A, giao homework 2 | 10 |
| Homework 2 | Moodboard, visual direction và 5 đến 7 key screens cho project (designer có thể dựng trong Figma, hoặc đưa moodboard và concept sketch vào AI) | |

- [x] **Step 2: Winnie đã quyết (2026-12-12)**: bỏ package skill và agent khỏi Lesson 4; Chủ nhật chỉ dạy lý thuyết, dựng key screens là homework. Winnie chốt tiếp: activity thêm solution giữ 10 phút; bỏ "đưa outcome lên hub" cùng package; Chủ nhật giữ review nhanh homework 1 (20 phút). Lesson 4 vẫn một lesson hai buổi, folder `lessons/04-explore-ideas/` giữ nguyên.
- [ ] **Step 3: Ghi quyết định vào mục này** rồi mới làm Task 3.

### Task 3: Viết lại lesson `.md`

**Files:**
- Modify: `lessons/04-explore-ideas/materials/explore-ideas-lesson.md`
- Modify: `lessons/04-explore-ideas/assets/lesson-structure.html`

**Interfaces:**
- Consumes: bảng thời lượng Task 2, mục "Đề xuất" Task 1.
- Produces: thứ tự mục `1 Solution`, `2 User flow and process map`, `3 Concept sketching`, `4 Visual concept ideation`, (không còn mục Package), dùng làm khung cho Task 4 và 5.

- [x] **Step 1: Đổi thứ tự mục**: chuyển mục 3 (user flow và process map) lên trước concept sketching. Sửa câu mở đầu "When" của user flow thành "sau khi chọn solution, trước concept sketch", và "When" của concept sketching thành "sau khi có flow của solution, trước visual ideation và prototype". Sửa mục 1.2 (friction) để dùng flow hiện tại làm nguồn.
- [x] **Step 2: Sửa concept sketching**: mỗi sketch vẽ một khoảnh khắc lấy từ một bước trong flow, ghi bước đó vào nhãn. Giữ nguyên các claim và nguồn hiện có.
- [x] **Step 3: Thêm mục "Visual concept ideation"** (moodboard với AI, rồi key screens từ concept sketch), có bảng chuỗi input và output ở đầu mục, theo bảng What, Why, When, How with AI, AI không làm, chỉ dùng claim trong file research Task 1, mỗi claim kèm nguồn và mức chắc chắn. Có một ví dụ Delivery App.
- [x] **Step 3b: Xoá mục "4. Package into a skill and agent"**, mục tương ứng trong "Nội dung buổi học", ý số 6 trong "Sau buổi học, bạn có thể", và gỡ chữ "skill", `agents`, `ai-workflow` khỏi `summary`, `subtitle`, `tags` nếu chỉ phục vụ package. Đánh lại số mục.
- [x] **Step 4: Cập nhật frontmatter và đầu bài**: `summary`, `subtitle`, `duration` (hai buổi), `tags`, "Nội dung buổi học", "Sau buổi học, bạn có thể" (thêm một mục về visual reference và moodboard, bỏ ý "sau concept"), và mục "Giới hạn của bài học" (thêm: phần visual ideation dựa trên research ngày 2026-12-12, chưa dạy thử).
- [x] **Step 5: Sửa `lesson-structure.html`** theo bảng Task 2.
- [x] **Step 6: Chạy skill `vi-edit`, rồi lint**: `python3 <đường dẫn skill vi-edit>/scripts/lint_vi.py lessons/04-explore-ideas/materials/explore-ideas-lesson.md`. Expected: 0 ERROR. Báo kết quả.
- [x] **Step 7: Kiểm tra thứ tự cũ không còn**: `grep -n "Sau khi chọn concept\|sau khi chọn concept" lessons/04-explore-ideas/materials/explore-ideas-lesson.md`. Expected: không có dòng nào.

### Task 4: Đồng bộ slide outline

**Files:**
- Modify: `lessons/04-explore-ideas/materials/explore-ideas-slide-outline.md`

**Interfaces:**
- Consumes: khung mục và nội dung Task 3.
- Produces: danh sách slide theo thứ tự mới (dùng cho Task 6): Cover, Agenda, Ice breaker, Section 1 (solution, activity, quiz), Section 2 (user flow, process map), Section 3 (concept sketching), Q&A, Practice. Slide của Section 4 (visual ideation) tách thành khối riêng đánh dấu "Chủ nhật".

- [x] **Step 1: Sắp lại các khối slide** theo thứ tự mới, giữ nội dung từng slide, chỉ sửa slide nối giữa các phần (divider, friction-statement, userflow-what "When", sketch-what "When", `concept-layer`, `sketch-examples-2` chuyển tiếp, `divider-04`, Practice, Agenda, Cover notes, phần chia giờ).
- [x] **Step 2: Thêm slide cho phần visual ideation** đúng theo format hiện có: kicker, title, On-slide, Ví dụ, Câu hỏi hay gặp, Speaker notes tiếng Việt, Visual hint. Tối đa 8 slide, một slide là một ý. Chữ trên slide là tiếng Anh.
- [x] **Step 3: Xoá các slide package** (`SECTION DIVIDER · Package into a skill and agent`, `PROCESS · From workflow to skill`, và slide appendix nếu chỉ nói về package), sửa Agenda còn ba phần cộng Chủ nhật, và sửa Cover notes, Q&A, Closing line cho khớp.
- [x] **Step 3b: Cập nhật slide Practice** theo Task 5: các card đúng nhãn Homework (và In class cho review nhanh nếu giữ).
- [x] **Step 4: Chạy `vi-edit` cho phần speaker notes, rồi lint** file outline. Expected: 0 ERROR.
- [x] **Step 5: Kiểm tra đồng bộ**: số slide trong outline bằng số slide trong deck sau Task 6 (đếm bằng `grep -c "^### " ...` và `order` trong `deck.json`).

### Task 5: Practice `.md`, reference và trang tổng quan

**Files:**
- Modify: `lessons/04-explore-ideas/materials/explore-ideas-practice.md`
- Modify: `lessons/04-explore-ideas/materials/explore-ideas-reference.md`
- Regenerate: `lessons/04-explore-ideas/materials/explore-ideas-overview.mdx` (không sửa tay)
- Create (nếu Task 1 đề xuất): `assets/method-cards/03-develop/01-brainstorm/visual-reference-board.md`

**Interfaces:**
- Consumes: bảng Task 2.
- Produces: nhãn Homework hoặc In class mà deck practice dùng ở Task 6.

- [x] **Step 1: Sửa practice theo bảng Task 2**: mục 1 (Homework): map có solution, user flow hoặc process map, hai concept sketch trên giấy; mục 2 (Homework): moodboard với AI và visual direction cho project; mục 3 (Homework): key screens từ concept sketch cộng visual direction (Figma cho bạn muốn dựng tay, hoặc đưa moodboard và concept sketch vào AI), nêu input và output từng bước; bỏ mục đóng gói skill. Nhãn: mục 1 Homework (làm trước Chủ nhật), mục 2 và 3 Homework (làm sau Chủ nhật). Bỏ mọi dòng về hub (mục đưa outcome lên hub, dòng tự kiểm outcome nằm trong hub). Sửa bảng "Làm ở đâu", "Bạn sẽ có gì", "Tự kiểm", "Troubleshooting". Giữ đúng quy tắc practice sheet: góc nhìn học viên, ngắn, không bắt thư mục, không tên topic. Dữ liệu role-neutral (lớp có cả designer và product).
- [x] **Step 2: Thêm vào reference** link method card và nguồn đọc thêm từ Task 1.
- [x] **Step 3: Sinh lại overview**: `cd site && node scripts/lesson-overviews.mjs` (hoặc lệnh build đang dùng của repo; kiểm `site/package.json` trước). Expected: `explore-ideas-overview.mdx` có ba task đúng nhãn mới.
- [x] **Step 4: Lint** practice và reference. Expected: 0 ERROR.

### Task 6: Cập nhật deck và practice deck

**Files:**
- Modify (Artifact, `1fd8c363-0686-41df-ad0d-c057e3a16807`): `project/deck.json` (order, sections; bỏ `divider-05`, `workflow-to-skill` và slide appendix chỉ nói về package), các slide đổi chỗ hoặc đổi lời chuyển, slide mới cho visual ideation
- Modify (Artifact, `2zoZFXBkwpb1DKTnGJvWnU`): practice deck, nếu Winnie đã chia sẻ (lần trước trả "not found" cho deck practice khác)

**Interfaces:**
- Consumes: danh sách slide Task 4, nhãn Task 5.

- [ ] **Step 1: Hoàn tất chuyển tiếng Anh cho 21 slide chưa làm** (từ `userflow-what` đến `quiz-opener-end` theo `order`, trừ các slide đã xong: `agenda` đến `concept-layer`, `divider-04`). Lấy danh sách còn lại bằng cách đọc từng slide và kiểm tra còn chữ Việt trên slide. Làm trước khi sắp lại để không lẫn.
- [ ] **Step 2: Đọc `deck.json` ngay trước khi sửa** (`read_shared_artifact`, path `project/deck.json`), đổi `order` và `sections` theo thứ tự mới của Task 4, thêm các slide visual ideation và một section "Visual concept ideation (Sunday)". Mô tả section bằng tiếng Anh.
- [ ] **Step 3: Sửa slide lời chuyển và nội dung bị lệch** theo Task 4 (bằng `edit_version` với `path` từng slide, `base_version` là version live gần nhất, `shared_live` là `already_open_to_outside_guests`). Speaker notes tiếng Việt khớp wording tiếng Anh trên slide.
- [ ] **Step 4: Tạo slide mới** (`publish_files` hoặc `edit_version` trên slide mới theo công cụ cho phép; slide giữ style hiện có: kicker mono, title Be Vietnam Pro, nền trắng, không hai slide tối liền nhau, divider vàng chỉ cho section, một slide activity màu tím có line-art).
- [ ] **Step 5: Sửa practice deck** nếu truy cập được: card Homework và In class giống `explore-ideas-practice.md`. Nếu không truy cập được, ghi lại cho Winnie.
- [ ] **Step 6: Kiểm tra**: đọc lại `deck.json`, mọi id trong `order` có file slide; không slide nào còn chữ Việt trên slide (trừ notes). Mở deck trong trình duyệt nếu Winnie đã đăng nhập, không thì ghi rõ chưa xem trực quan.

### Task 7: Rà đồng bộ cuối và báo cáo

**Files:**
- Read: tất cả file đã đổi ở Task 3 đến 6; `course/classes/batch-1/` nếu có trang lịch nhắc nội dung buổi 4.

- [ ] **Step 1: Rà thứ tự cũ**: `grep -rn "sau khi chọn concept\|Sau khi chọn concept\|sketch rồi.*user flow" lessons/04-explore-ideas docs/superpowers/plans/2026-12-12-*` (loại plan này). Expected: không còn dòng nào mô tả thứ tự cũ.
- [ ] **Step 2: Rà nhãn Homework hoặc In class** trong practice `.md`, outline slide Practice, deck. Expected: khớp từng mục.
- [ ] **Step 3: Lint toàn bộ file đã đổi**, báo số ERROR.
- [ ] **Step 4: Báo cho Winnie**: file đã đổi, mục `[to confirm]` còn lại (số phút), và việc chưa kiểm được (xem deck bằng mắt, practice deck). Hỏi có commit không.

---

## Self-review

- **Spec coverage:** đổi thứ tự (Task 3, 4, 6), thêm bước visual ideation có research (Task 1, 3, 4), chia hai buổi và homework (Task 2, 5), Pinterest và Dribbble (Task 1 Step 1), research về brainstorm visual với AI so với board truyền thống (Task 1 Step 1 câu b và c).
- **Type consistency:** tên file, ID artifact, nhãn Homework hoặc In class dùng thống nhất.
- **Proportion:** plan nhỏ hơn nhiều lần khối nội dung lesson cần viết; không có code vì đây là thay đổi nội dung, kiểm bằng lint và grep.

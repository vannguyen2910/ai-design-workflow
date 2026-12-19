# Lesson 5: activity kể chuyện, slide Break time, title ngắn hơn

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deck Lesson 5 có thêm ba activity để học viên kể chuyện của mình, một slide Break time ở giữa buổi như Lesson 3, và title của agenda, divider ngắn hơn.

**Architecture:** Thêm bốn file slide HTML mới (`break-time`, `story-persona`, `story-opp`, `story-next`) bằng `publish_files`, rồi chèn id vào `order` trong `project/deck.json` và sửa chữ ở bốn slide cũ bằng `edit_version`. Không đụng slide nội dung khác.

**Tech Stack:** Slides artifact `1995df5b-379e-4d5b-a027-1dd0bcd19d22` (thuộc tổ chức khác, Winnie là Editor), `read_shared_artifact`, `edit_version`, `publish_files`; mẫu break: slide `break-time` của Lesson 3 (`2639488e-7454-4772-b2e1-84b5ed72dcc5`); mẫu activity: slide `ice-breaker` của Lesson 5.

**Spec:** Yêu cầu của Winnie ngày 2026-12-17: (1) thêm activity khuyến khích học viên kể câu chuyện của mình hoặc hỏi mục tiếp theo, vì học viên đều có từ 5 năm kinh nghiệm; (2) slide Break time 5 phút ở giữa 90 phút như Lesson 3; (3) title của mỗi mục ngắn hơn. Không có file spec riêng.

## Giả định cần Winnie xác nhận khi review plan

- "Hình mục gì tiếp theo" được hiểu là: ngoài kể chuyện, có một activity hỏi "bạn sẽ thử bước nào trước trên project của mình" (`story-next`, đặt trước Q&A). Nếu ý khác thì sửa Task 2.
- "Title của mỗi mục" được hiểu là title của bốn slide mở mục: `agenda` (ba dòng), `divider-01`, `divider-03`, `map`. `divider-syn` đã ngắn nên giữ. Title các slide nội dung khác (ví dụ `quiz-2`, `syn-flat`) chưa đổi; nếu muốn đổi cả deck thì nói, sẽ thành plan riêng.
- Break đặt giữa `quiz-2` và `divider-01`, nghĩa là sau Part 1, trước Part 2. Mình chưa đo được phút thực tế của từng phần, Winnie kiểm lại có đúng giữa 90 phút không.

## Global Constraints

- Winnie sửa deck trực tiếp: đọc lại file ngay trước khi sửa, dùng `base_version` mới nhất từ `get_artifact`, gặp conflict thì đọc lại rồi sửa lại. Mọi call cần `shared_live: "already_open_to_outside_guests"` và `artifact_title: "Lesson 5 - Insights, Persona & Opportunity"`.
- Slide trên deck bằng tiếng Anh, speaker notes bằng tiếng Việt; notes là một `<aside>`, văn bản thuần, tối đa 4.000 ký tự, xuống dòng bằng `<br><br>`.
- Xưng hô trong notes: "chúng ta" cho cả nhóm, "bạn" cho học viên. Câu hỏi cho lớp role-neutral (lớp có designer, PO, PM).
- Không ghi thời lượng trên slide, trừ slide Break time ("Break 5 min", đúng như Lesson 3). Thời lượng chỉ nằm trong notes.
- Không dùng tên công cụ AI cụ thể; dùng "công cụ AI" hoặc "AI".
- Màu theo deck: tím `#4a24c4`, vàng `#f5d028`, mực `#1a1325`, chữ phụ `#3d3552`. Nền vàng chỉ cho trang mục và break; hai slide nền tối không nằm cạnh nhau.
- Chữ tiếng Việt đi qua `vietnamese-writing:vi-edit`, rồi chạy `python3 /Users/winnie.nguyen/Developer/skills/plugins/vietnamese-writing/skills/vi-edit/scripts/lint_vi.py <file>` trên file notes đã soạn; hết ERROR mới publish.
- Không đồng bộ slide outline, lesson hay practice. Không commit. Cuối cùng nhắc một dòng: `research-you-can-trust-slide-outline.md` và `research-you-can-trust-lesson.md` đang lệch deck.

## Review Focus

- Thời lượng: ba activity (khoảng 3 phút mỗi cái) và break 5 phút thêm khoảng 14 phút vào buổi 90 phút. Notes mỗi activity phải ghi cách rút ngắn (gọi hai hoặc ba người xung phong, không đi vòng cả lớp) và Winnie phải biết tổng đã vượt bao nhiêu.
- Hai slide vàng cạnh nhau: `break-time` (vàng) nằm sát `divider-01` (vàng). Lesson 3 có cùng kiểu, nhưng báo Winnie.
- Hai slide tím cạnh nhau: `story-persona` (tím) ngay sau `divider-01` (vàng) thì ổn; kiểm `story-next` (tím) với `ai-summary` và `qa` ở hai bên.
- Học viên chưa có chuyện để kể (như câu hỏi dự phòng ở `ice-breaker`): mỗi activity có một câu hỏi phụ thay thế trong notes.
- `order` sau khi sửa mất, trùng hoặc sai chỗ id; `sections.s1p.start` (`divider-01`) và `sections.s3.start` (`divider-03`) vẫn trỏ đúng slide đầu phần.
- Agenda và notes của agenda lệch nhau sau khi rút title (notes còn "Understand what users said and did").

---

### Task 1: Slide `break-time` và vị trí của nó

**Files:**
- Create: slide artifact `project/slides/break-time.html`
- Modify: artifact `project/deck.json` (mảng `order`)

**Interfaces:**
- Produces: id `break-time` trong `order`, nằm giữa `quiz-2` và `divider-01`. Task 2 và 3 không phụ thuộc vào nó.

- [ ] **Step 1: Đọc mẫu Lesson 3.** `read_shared_artifact` slug `2639488e-7454-4772-b2e1-84b5ed72dcc5`, `path: project/slides/break-time.html`, `artifact_title: Lesson 3 - Break the Brief`.
- [ ] **Step 2: Soạn file local** `<scratchpad>/break-time.html`: copy nguyên `<section id="break-time">` của Lesson 3 (nền `#f5d028`, đồng hồ line-art, h2 `Break <span>5 min</span>`, dòng phụ `Grab some water, see you soon`). Chỉ viết lại `<aside>` bằng tiếng Việt: nhắc lớp nghỉ đúng 5 phút, đặt hẹn giờ, quay lại đúng giờ, và một câu nói mở lại phần Understand khi quay lại.
- [ ] **Step 3: Lint** file notes đó bằng `lint_vi.py`; kỳ vọng 0 ERROR.
- [ ] **Step 4: Thêm file.** `get_artifact` lấy `version`, rồi `publish_files` với `files: [{as: "project/slides/break-time.html", path: <đường dẫn tuyệt đối>}]`, `base_version`, `shared_live`, `artifact_title`.
- [ ] **Step 5: Chèn id vào `order`.** Đọc lại `project/deck.json` (version mới sau Step 4), rồi `edit_version` đổi `"quiz-2",\n    "divider-01",` thành `"quiz-2",\n    "break-time",\n    "divider-01",`.
- [ ] **Step 6: Kiểm.** Đọc lại `project/deck.json`: `break-time` xuất hiện đúng một lần, ở giữa `quiz-2` và `divider-01`; số phần tử của `order` tăng đúng 1.

### Task 2: Ba activity kể chuyện

**Files:**
- Create: `project/slides/story-persona.html`, `project/slides/story-opp.html`, `project/slides/story-next.html`
- Modify: `project/deck.json` (`order`)

**Interfaces:**
- Consumes: `order` sau Task 1.
- Produces: ba id mới trong `order`: `story-persona` ngay sau `divider-01`; `story-opp` ngay sau `divider-03`; `story-next` ngay sau `ai-summary` (trước `qa`).

Cả ba slide theo đúng khung của `ice-breaker`: `<section>` flex cột căn giữa, `padding:96px`, nền `#4a24c4`; SVG line-art trắng (`stroke:#ffffff`, `stroke-width:1.4`, nét phụ `#d9ccff`, `viewBox="0 0 200 140"`, hiển thị 440×308, có `role="img"` và `aria-label`); `<h2>` Be Vietnam Pro 119px trắng; một `<p>` Inter 34px trắng rộng 1300px; `<aside>` notes.

| id | Title (h2) | Câu một dòng | Line-art |
|---|---|---|---|
| `story-persona` | `Your user` | `Tell us about a user you knew well.`<br>`What did they do that surprised you?` | một người, bong bóng thoại chứa dấu hỏi |
| `story-opp` | `Your call` | `Tell us about a time your team had to pick which problem to solve.`<br>`How did you decide?` | một đường chia hai nhánh, một nhánh có dấu chọn |
| `story-next` | `What's next` | `Which one step from today will you try first on your own project?`<br>`Why that one?` | một mũi tên đi lên qua ba bậc |

Notes mỗi slide (tiếng Việt, đi qua `vi-edit`): (a) cách làm: gọi hai hoặc ba người xung phong, mỗi người khoảng một phút, tổng khoảng ba phút; (b) cái cần ghi lại để dùng ở phần ngay sau (`story-persona` → persona, `story-opp` → bước chấm điểm và chọn, `story-next` → practice); (c) một câu hỏi phụ cho bạn chưa có chuyện: `story-persona`: "Điều bạn muốn biết nhất về người dùng của mình là gì?"; `story-opp`: "Quyết định chọn vấn đề ở team bạn thường dựa vào đâu?"; `story-next`: "Bước nào hôm nay bạn thấy khó áp dụng nhất?"

- [ ] **Step 1: Đọc `ice-breaker.html`** (`path: project/slides/ice-breaker.html`) và `ai-summary.html`, `qa.html` để biết nền của hai slide kề `story-next`.
- [ ] **Step 2: Soạn ba file local** theo bảng trên; mỗi file một `<section id="<id>">`, không thêm script hay build.
- [ ] **Step 3: Lint** notes của ba slide bằng `lint_vi.py`; kỳ vọng 0 ERROR.
- [ ] **Step 4: Thêm ba file** bằng một lần `publish_files` (base_version mới nhất).
- [ ] **Step 5: Chèn id vào `order`** bằng `edit_version` trên `project/deck.json`: `"divider-01",` → `"divider-01",\n    "story-persona",`; `"divider-03",` → `"divider-03",\n    "story-opp",`; `"ai-summary",` → `"ai-summary",\n    "story-next",`. Mỗi `old_text` kèm dòng kế để duy nhất (ví dụ `"divider-01",\n    "persona-what",`).
- [ ] **Step 6: Kiểm nền kề nhau.** Với `story-next`: nếu `ai-summary` hoặc `qa` cũng nền tối, bỏ `story-next` đi vị trí khác (ngay sau `ai-summary` là mặc định) và báo Winnie, không tự đổi màu.
- [ ] **Step 7: Kiểm `order`.** Đọc lại `deck.json`: ba id mỗi id đúng một lần, đúng chỗ; `sections.s1p.start` vẫn là `divider-01` và `sections.s3.start` vẫn là `divider-03`.

### Task 3: Rút ngắn title ở agenda, divider và map

**Files:**
- Modify: `project/slides/agenda.html`, `project/slides/divider-01.html`, `project/slides/divider-03.html`, `project/slides/map.html`

**Interfaces:** Consumes: file hiện có (đã đọc ngày 2026-12-17). Không đổi id slide hay `order`.

Title mới (chỉ đổi những chuỗi này; giữ nguyên style, số lớn `02`/`03`, dòng phụ monospace):

| Slide | Cũ | Mới |
|---|---|---|
| `agenda`, dòng 02 | `Understand what users said and did` | `Understand` |
| `agenda`, dòng 03 | `Choose what is worth solving` | `Choose` |
| `agenda`, mô tả 01 | `AI drafts insights from the transcripts, then you check each one` | `Draft insights with AI, check each one` |
| `agenda`, mô tả 02 | `Personas and journey maps built from insights` | `Personas and journey maps` |
| `agenda`, mô tả 03 | `Opportunity, design challenge and problem brief` | giữ nguyên |
| `divider-01` h2 | `Converge insights<br><span>into a picture of the user</span>` | `Understand<br><span>the user</span>` |
| `divider-03` h2 | `Choose the problem<br><span>worth solving</span>` | `Choose<br><span>the problem</span>` |
| `map` title | `From a clean transcript to the design challenge` | `From transcript<br><span>to design challenge</span>` |

Dòng phụ monospace của `divider-01` và `divider-03` giữ nguyên.

- [ ] **Step 1: Đọc `map.html`** (`path: project/slides/map.html`) để lấy đúng chuỗi title và kiểm các nhãn bên trong sơ đồ có lặp title cũ không; nếu có, đổi cùng.
- [ ] **Step 2: Sửa `agenda.html`** bằng `edit_version` (`path: project/slides/agenda.html`): sáu thay thế trong bảng, cộng sửa `<aside>`: `2. Understand what users said and did` → `2. Understand` và `3. Chọn việc đáng giải` → `3. Choose` để notes khớp slide.
- [ ] **Step 3: Sửa `divider-01.html`, `divider-03.html`, `map.html`** mỗi file một `edit_version` theo bảng. Notes của hai divider không đổi.
- [ ] **Step 4: Kiểm tràn chữ.** Mở thử title mới nhìn bằng text (`read_shared_artifact`), xác nhận mỗi h2 còn ≤ 2 dòng và `<span>` tím còn nguyên.
- [ ] **Step 5: Lint** notes của `agenda` (file local hoặc đoạn chữ vừa sửa) bằng `lint_vi.py`; kỳ vọng 0 ERROR.

### Task 4: Kiểm lần cuối và báo cáo

**Files:** chỉ đọc.

- [ ] **Step 1:** `read_shared_artifact` `project/deck.json`; in ra `order` từ `quiz-2` đến `persona-what`, quanh `divider-03` và quanh `ai-summary`; kỳ vọng thấy `quiz-2, break-time, divider-01, story-persona, persona-what`, `divider-03, story-opp, opp-what`... và `ai-summary, story-next, qa`.
- [ ] **Step 2:** Tính lại thời lượng: cộng thời lượng mới (ba activity khoảng 3 phút mỗi cái, break 5 phút) vào tổng; báo Winnie con số và hỏi muốn cắt hay ẩn chỗ nào (không tự cắt).
- [ ] **Step 3:** Báo kết quả lint từng file, ba chỗ Winnie cần quyết (giả định ở đầu plan, hai slide vàng cạnh nhau, tổng thời lượng), và một dòng: slide outline và lesson Lesson 5 đang lệch deck; không đồng bộ khi chưa được yêu cầu.

# Lesson 5 Deck Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sửa thứ tự và các chỗ lệch nhau trong deck Lesson 5, thêm cụm Problem Statement, đưa ví dụ cách làm truyền thống vào mạch chính và thêm một activity.

**Architecture:** Deck là artifact Slides: mỗi slide một file `project/slides/<id>.html`, thứ tự nằm ở `project/deck.json`. Sửa chữ bằng `edit_version` (có `path`), slide mới và ảnh bằng `publish_files`. Mỗi task publish riêng nên dừng ở đâu deck vẫn chạy được.

**Tech Stack:** Slides artifact `1995df5b-379e-4d5b-a027-1dd0bcd19d22` ("Lesson 5 - Insights, Persona & Opportunity"), skill `teaching:teaching-slide-deck`, skill `vietnamese-writing:vi-edit`.

**Spec:** Review ngày 2026-12-14 (mục "Lỗi cần sửa" bên dưới). Dữ liệu gốc: `assets/starter-files/course-case/insight-set.md`, `problem-brief-example.md`, `quotes-plain.txt`.

## Global Constraints

- Chữ trên slide là tiếng Anh (Anh/Úc), speaker notes là tiếng Việt, xưng "chúng ta" cho cả lớp và "bạn" khi nói với học viên.
- Chỉ sửa deck. Không đồng bộ outline, lesson hay practice.
- Winnie sửa thẳng trên deck: đọc lại từng file ngay trước khi sửa, không dựng lại file từ bản đọc cũ.
- Chỉ thêm, không cắt slide (Winnie tự cắt).
- Mã nguồn dùng `I-nn` (transcript) và `IN-nn` (insight) như `insight-set.md`. Không dùng `RET-xx`.
- Không ghi thời lượng trên slide, không nêu tên công cụ AI.
- Slide nhiều khối thì hiện từng khối theo click (`data-build-in="rise N"`), khối nằm trong `top + height <= 952`.
- Nền vàng chỉ cho trang section; hai slide nền tối không đứng cạnh nhau. Các card cùng slide ngang cấp nhau.
- Commit chỉ khi Winnie yêu cầu.

## Chạy plan

Subagent-driven: mỗi task một subagent với `model` ghi ở đầu task. `haiku` cho tra cứu và đọc file, `sonnet` cho viết, sửa slide và review. Không dùng `opus` hay `fable`. Không đổi model của session chính.

- Chạy lần lượt từ Task 1 đến Task 8, không chạy song song vì nhiều task cùng sửa `deck.json`.
- Task 6 chờ đường dẫn folder; chưa có thì chạy tiếp Task 7.
- Chỗ nào ghi "hỏi Winnie" thì subagent trả câu hỏi về session chính, không tự quyết.

## Lỗi cần sửa

1. Bảng chấm loại "khung giờ giao", nhưng slide Bridge và problem brief vẫn dùng nó làm O1 (Task 2).
2. Trang ví dụ synthesis đứng trước slide "six parts"; Reframe đứng trước Score (Task 1, 3).
3. Còn `RET-xx` ở `journey-what`, `journey-evidence`, `m5`, `score-choose`, `need-or-solution` (Task 4).
4. Quiz nói hai câu nhưng chỉ có một; slide ý kiến trái chiều nằm ở appendix (Task 1, 7).
5. Notes hứa "slide sau" sai chỗ (Task 4).
6. "Problem statement" được nhắc mà không định nghĩa (Task 5).

## Review Focus

- Winnie vừa sửa slide trong lúc agent đang làm: phải đọc lại trước khi ghi, giữ nguyên chữ mới.
- Ảnh ví dụ lấy từ dự án công ty hoặc khách hàng: hỏi Winnie trước khi đưa lên, vì deck đang mở cho khách ngoài tổ chức.
- Học viên lẫn insight statement với problem statement vì cùng một format: slide Task 5 phải nói rõ khác nhau ở đâu.
- Notes nào vẫn trỏ "slide trước / slide sau" sau khi đổi thứ tự.
- Chữ mới tràn khỏi khung trên slide 1920×1080.

---

### Cách publish (dùng cho mọi task)

1. `read_shared_artifact` với `files: [...]` đúng những file sắp sửa (máy sẽ hỏi Winnie cho phép).
2. `get_artifact` lấy `version` (làm `base_version`) và `read` (làm `shared_live`).
3. Sửa chữ: `edit_version` với `path`, `artifact_title`. File mới hoặc ảnh: viết vào scratchpad rồi `publish_files`.
4. Viết các `<aside>` đã đổi ra một file `.md` trong scratchpad và chạy:
   `python3 /Users/winnie.nguyen/Developer/skills/plugins/vietnamese-writing/skills/vi-edit/scripts/lint_vi.py <file>` → hết ERROR.

Kiểm thứ tự sau mỗi lần sửa `deck.json` (lưu bản vừa đọc thành `deck.json` trong scratchpad, `files.txt` là danh sách tên file slide):

```bash
python3 -c 'import json;o=json.load(open("deck.json"))["order"];f={l.strip().split("/")[-1][:-5] for l in open("files.txt")};assert len(o)==len(set(o)),"trùng id";assert not set(o)-f,set(o)-f;print(len(o),"ok")'
```

---

### Task 1: Đổi thứ tự slide

**Model:** `sonnet`.

**Files:** Modify `project/deck.json`

- [ ] **Step 1:** Trong `order`, chuyển:
  - `syn-output` lên ngay sau `syn-report` (trước `syn-example`).
  - `syn-flat` từ appendix vào ngay sau `syn-challenge-example`.
  - `persona-example` vào ngay sau `persona-what`.
  - `journey-example` vào ngay sau `journey-structure`.
  - `reframing` vào giữa `score-choose` và `score-example`.
- [ ] **Step 2:** Chạy lệnh kiểm thứ tự. Kết quả mong đợi: `<số slide> ok`.
- [ ] **Step 3:** Đọc `syn-flat`. Nếu còn chữ "Appendix" hoặc câu trỏ sang slide khác trong appendix thì sửa câu đó.

### Task 2: Cho bảng chấm, Bridge và brief khớp nhau

**Model:** `sonnet`.

`problem-brief-example.md` là bản chuẩn: chọn O1 (khung giờ, IN-01) và O2 (hạn huỷ, IN-02), để lại O3 (thời gian chờ, IN-03).

**Files:** Modify `score-example.html`, `dc-output.html`, `opp-to-dc.html`

- [ ] **Step 1:** `score-example`: tiêu đề thành "Score three opportunities, **pick two**". Dòng "slot is final": Sizing `Medium`, Decision `Pick`, kiểu chữ giống dòng cancel. Xoá dòng "Dropped the delivery slot…". Notes mục khung giờ: "Được chọn, vì đơn có thể đến lúc khách vắng nhà (IN-01). Đi cùng nhánh hạn huỷ vì cả hai đều là chuyện khách không biết điều gì đã chốt."
- [ ] **Step 2:** `dc-output`: thêm ", to lift second orders within 30 days?" vào cuối DC-1, đúng như `dc-example`.
- [ ] **Step 3:** `opp-to-dc`: nhãn `section 3` thành `part 2`.
- [ ] **Step 4:** Mở `dc-example`, `dc-output`, `opp-to-dc` và đối chiếu: cùng hai nhu cầu, cùng ràng buộc giá, cùng measure.

### Task 3: Score trước, Reframe sau

**Model:** `sonnet`.

**Files:** Modify `opp-steps.html`, `score-choose.html`, `reframing.html`

- [ ] **Step 1:** `opp-steps`: `04` = "Score" / "Rank the branches, and note why others are dropped"; `05` = "Reframe and choose" / "Look at the top branch differently, then decide". Notes mục 4 và 5 đổi theo.
- [ ] **Step 2:** `score-choose`: kicker "Opportunity map · Step 4", tiêu đề "Score **the branches**". Notes: xoá câu "Khi trình bày trong phòng thì dùng ngôn ngữ impact và effort." và "Slide sau là một bảng chấm mẫu."
- [ ] **Step 3:** `reframing`: kicker "Opportunity map · Step 5". Câu cuối notes: "Tiếp theo là bảng chấm và quyết định."

### Task 4: Mã nguồn và các câu trỏ sai

**Model:** `haiku` cho Step 1 (tra mã `I-nn` theo câu quote, trả về bảng đối chiếu), `sonnet` cho các step còn lại.

**Files:** Modify `journey-what.html`, `journey-evidence.html`, `m5.html`, `score-choose.html`, `need-or-solution.html`, `m3.html`, `m2.html`, `persona-process.html`, `journey-example.html`, `define-halves.html`

- [ ] **Step 1:** Với mỗi `RET-xx`, tìm câu quote tương ứng trong `quotes-plain.txt` và thay bằng `I-nn`. Không tìm thấy quote trùng thì giữ lại và báo Winnie, không đoán mã. `m3`: "10 note" thành "10 lượt trích".
- [ ] **Step 2:** `grep -c "RET-" <các file đã tải>` → `0`.
- [ ] **Step 3:** Sửa các câu:
  - `persona-process`: "Tiếp theo chúng ta so sánh…" → "Tiếp theo là cách nhờ AI làm persona."
  - `journey-example`: "Tiếp theo chúng ta xem cùng loại bản đồ đó khi AI dựng." → "Tiếp theo là cùng cấu trúc đó, có insight ID ở từng bước."
  - `m2`: bỏ "giống blind synthesis ở phần synthesis".
- [ ] **Step 4:** `define-halves`: thẻ 1 = "Synthesise what we collected" / "Transcripts to insights you can check, then a research report"; thẻ 2 đoạn mô tả = "What users said and did: persona and journey map". Notes mục 1 và 2 đổi theo.

### Task 5: Cụm Problem Statement đầu Phần 3

**Model:** `sonnet`.

**Files:** Create `problem-what.html`, `problem-example.html`; Modify `opp-levels.html`, `deck.json`

Thứ tự sau `divider-03`: `problem-what`, `problem-example`, `opp-levels`, `opp-what`.

- [ ] **Step 1:** `problem-what`: chép khung `opp-what` (What/Why/When), tiêu đề "What is a **problem statement?**", icon line-art người đứng trước ô chặn đường.
  - WHAT: "Who is stuck, what they need and why it matters, in one sentence"
  - WHY: "The team agrees on the problem before listing ways in"
  - WHEN: "After persona and journey map, before the opportunity map"
  - Notes: NN/g gọi user need statement cũng là problem statement hoặc point-of-view statement ([NN/g](https://www.nngroup.com/articles/user-need-statements/)). Trong khoá, hai câu cùng format nhưng khác vai: insight statement viết từ một theme ở Phần 1; problem statement là câu team chọn và đồng ý để mở Phần 3, có thể gộp nhiều insight.
- [ ] **Step 2:** `problem-example`: bốn khối hiện theo click.
  - "Increase order frequency by 15%" → "Only a metric"
  - "Improve the delivery experience" → "Can't be checked"
  - "Add a popup reminding people of the slot" → "A solution"
  - "New customers need to know what they can still change after paying, so they don't pay for an order they can't use." → "Problem statement · IN-01, IN-02"
  - Notes giải thích từng dòng và kết bằng: `Câu hỏi cho lớp: Problem statement của team bạn thiếu người, nhu cầu hay lý do?`
- [ ] **Step 3:** `opp-levels`: bốn cột, thêm "Problem statement" ("What we agree is wrong: customers pay without knowing what is locked.") giữa Insight và Opportunity. Tiêu đề "Insight, problem, opportunity, **challenge**". Notes thêm mục Problem statement và đổi "ba lớp" thành "bốn lớp". Chỉ cột Opportunity đang nền vàng: đổi về trắng.
- [ ] **Step 4:** `opp-root` đang có ba thẻ, thẻ giữa là problem statement: thay câu ví dụ bằng câu ở Step 2.
- [ ] **Step 5:** Chèn hai id mới vào `order`, chạy lệnh kiểm, chạy lint.

### Task 6: Ví dụ cách làm truyền thống

**Model:** `haiku` cho Step 1 (đọc folder, lập bảng), `sonnet` cho các step còn lại.

**Đầu vào:** đường dẫn folder Winnie gửi. Chưa có thì bỏ qua task này, các task khác vẫn chạy được.

**Files:** Create tối đa `trad-affinity.html`, `trad-opportunity.html`, `trad-problem.html`; Modify `deck.json`

- [ ] **Step 1:** Chỉ đọc folder đó. Lập bảng: file, loại (affinity map, persona, journey, opportunity map, problem statement), có tên công ty, khách hàng hoặc người thật không.
- [ ] **Step 2:** Đưa bảng cho Winnie chọn mỗi loại một ảnh. Không upload ảnh nào trước khi Winnie đồng ý. Hỏi luôn ảnh journey map Go1 (đã có trong deck) có được hiện trong mạch chính không.
- [ ] **Step 3:** Mỗi ảnh một slide theo khung `journey-example` (chữ bên trái, ảnh bên phải), kicker "Example · The traditional way". Vị trí: affinity trước `syn-steps`; problem statement sau `problem-example`; opportunity trước `opp-steps`.
- [ ] **Step 4:** Loại nào folder không có thì tìm ảnh có giấy phép cho dùng lại (ghi tác giả, link, giấy phép trong notes), và đưa Winnie xem trước khi thêm.

### Task 7: Activity "Insight hay quote?" và quiz thứ hai

**Model:** `sonnet`.

**Files:** Create `activity-insight.html`, `quiz-3.html`; Modify `deck.json`

- [ ] **Step 1:** `activity-insight`: chép khung `m6` (kicker "Activity · Insight", tiêu đề "Quote, insight or **neither?**", dải "Your turn · type it in chat"), năm dòng, đáp án hiện từng dòng theo click.

  | ID | Line | Đáp án |
  | --- | --- | --- |
  | A | "…could not find it. Eventually I messaged support." | quote |
  | B | "I would rather the app told me the deadline before it charges me." | quote |
  | C | Cancelling or changing an order is hard to find, and the cut-off is not shown where customers cancel | insight · IN-02 |
  | D | Add a cancel button | neither · a solution |
  | E | Price is the main reason customers leave | neither · assumption, IN-07 |

  Notes: cả lớp gõ trước, rồi mở từng dòng; vì sao C có nhiều người nói làm căn cứ còn E thì chưa.
- [ ] **Step 2:** `quiz-3`: chép khung `quiz-2`, nội dung lấy từ mục "Quick check 2" cuối phần Opportunity trong `research-you-can-trust-slide-outline.md`.
- [ ] **Step 3:** `order`: `activity-insight` ngay sau `divider-syn`; `quiz-opener-end`, `quiz-3` ngay sau `dc-output`.
- [ ] **Step 4:** Sửa notes `quiz-opener` ("hai câu hỏi kế tiếp" → "câu hỏi kế tiếp"). Đọc `quiz-opener-end` và sửa tương tự nếu lệch.
- [ ] **Step 5:** Chạy lệnh kiểm thứ tự và lint.

### Task 8: Kiểm cuối

**Model:** `sonnet`, subagent mới, chưa làm task nào ở trên.

- [ ] **Step 1:** Đọc lại `deck.json` và các file đã đổi, rà mọi cụm "slide trước", "slide sau", "Tiếp theo" xem có đúng với thứ tự mới.
- [ ] **Step 2:** Mở deck ở Present mode trong browser, xem từng slide mới hoặc đã đổi: không tràn khung, click hiện đúng thứ tự. Không mở được thì nói rõ là chưa preview.
- [ ] **Step 3:** Báo Winnie một dòng: outline `lessons/05-research-you-can-trust` đang lệch deck.

# Lesson 2: thêm bước Research plan, Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lesson 2 dạy cách đi từ business outcome và brief đến một research plan cho cả giai đoạn Discover, làm cùng AI. Interview chỉ còn là một trong các method trong plan.

**Architecture:** Thêm mục "Research plan" sau Break the brief. Understand our users thu lại thành phần chạy interview. Break the brief được rút gọn để bù thời lượng. Lesson, slide outline, deck, practice và deck practice được sửa khớp nhau.

**Tech Stack:** Markdown trong `lessons/02-discover-the-problem/`, Artifact Slides, `lint_vi.py`, `site/scripts/lesson-overviews.mjs`.

**Spec:** Yêu cầu của Winnie, 2026-12-10, ghi ngay dưới đây.

## Spec

1. Lesson đang thiếu bước lập research plan sau khi nhận business outcome và brief: liệt kê cần research gì, bằng cách nào (user interview, survey và các method khác).
2. Research plan hiện có nằm trong phần user interview, nên phạm vi quá hẹp.
3. Học viên đã có kiến thức nền, nên hạn chế nội dung cơ bản.
4. Trọng tâm là cách làm với AI và những việc cốt lõi.

## Quyết định thiết kế (cần Winnie duyệt)

### Mạch mới

| Hiện tại | Sau khi sửa |
|---|---|
| 3. Break the brief: scope → assumption → research question | 3. Giữ nguyên, trừ phần timeline chuyển sang mục 4 |
| 4. Understand our users: interview/survey, bốn thói quen, plan, script | **4. Research plan** (mới) |
| | 5. Run the interview: question, script, chạy thử, consent, data rules |
| 5. Ingest data | 6. Ingest data |

### Mục 4. Research plan

Một câu chính: **mỗi research question chọn cách trả lời riêng; interview không phải mặc định.**

Bảng chọn nguồn. Đây là phần tổng hợp của khoá, dựa trên hai trục "nói và làm", "vì sao và bao nhiêu" của [NN/g](https://www.nngroup.com/articles/which-ux-research-methods/):

| Cần biết | Xem trước ở | Không trả lời được |
|---|---|---|
| Team đã biết gì chưa | Context library: research cũ, ticket, review | Điều chưa ai ghi lại |
| Ngành và đối thủ làm gì | Desk research, competitor analysis | User của sản phẩm này |
| User đang làm gì, ở mức nào | Analytics, log, ticket | Vì sao |
| Vì sao, trong bối cảnh nào | Interview, observation | Bao nhiêu người |
| Bao nhiêu người gặp hoặc nghĩ vậy | Survey, khi đã biết cần hỏi gì | Điều chưa biết để hỏi |
| Giới hạn và ai quyết | Stakeholder | Hành vi của user |

Bảng research plan, một dòng cho một research question. Tên cột dùng đúng như sau ở mọi file:

`Research question | Assumption | Decision | Already have | Method | Who or data | Changes the decision if | Effort and date | Status`

`Status` nhận `planned`, `running`, `answered`, `dropped`.

Ba điều người làm phải tự quyết: chọn method, cắt dòng, thống nhất plan với stakeholder.

Quy tắc kiểm plan:

- Mỗi dòng dẫn về một assumption và một decision.
- Kết quả nào cũng dẫn tới cùng một quyết định thì bỏ dòng đó.
- Điều người ta làm là evidence mạnh hơn điều người ta nói ([Strategyzer](https://www.strategyzer.com/library/how-strong-is-your-innovation-evidence), bài thực hành, không kèm số liệu).
- Làm trước dòng rẻ và rủi ro cao.

### Ba cách dùng AI

Prompt đưa từng research question vào, không nhờ "viết research plan". NN/g ghi nhận prompt chung chung cho ra bản theo khuôn, và AI hay gợi ý interview cả khi câu hỏi cần dữ liệu hành vi ([Planning research with generative AI](https://www.nngroup.com/articles/plan-research-ai/), 2024, kinh nghiệm của tác giả, không phải nghiên cứu đo lường).

**1. Đã có gì rồi**

```text
Đọc context library. Với từng research question dưới đây, liệt kê điều đã trả lời được,
kèm ID nguồn và quote nguyên văn. Phần chưa có nguồn thì ghi "chưa có nguồn".
Không bổ sung bằng kiến thức chung.
```

**2. Chọn method cho từng câu hỏi**

```text
Với research question này, đề xuất hai method khác loại. Với mỗi method: nó trả lời phần nào,
không trả lời được phần nào, cần ai hoặc dữ liệu gì, và công sức tương đối.
Ít nhất một method không phải phỏng vấn. Đừng đề xuất chạy cả hai.
```

**3. Phản biện plan**

```text
Đây là research plan nháp. Với từng dòng, nêu quyết định nào đổi theo kết quả. Chỉ ra dòng mà
kết quả nào cũng dẫn tới cùng một quyết định, method không khớp câu hỏi, và thứ tự nên đổi.
Không tự thêm số liệu hay nguồn.
```

### Ví dụ Delivery App

| Research question | Already have | Method | Changes the decision if |
|---|---|---|---|
| Khách làm gì khi cần dời khung giờ giao? | R01, F02; I01 turn 06; I02 turn 06 | Ticket support và event đổi, huỷ đơn; rồi interview | Phần lớn lần huỷ không liên quan khung giờ |
| Giá nằm ở đâu trong lý do không đặt đơn thứ hai? | F07; I01 turn 16; I02 turn 10 và 14, đi ngược nhau | Interview khách đã dừng; survey khi đã có danh sách lý do | Giá đứng sau thời gian chờ |
| Khách đặt lại vào lúc nào sau đơn đầu? | Chưa có nguồn | Analytics về thời điểm đặt đơn thứ hai | Ngày thứ 7 không phải thời điểm khách quay lại |

Ví dụ không có số analytics: dữ liệu mẫu không có, và không bịa.

### Rút gọn Break the brief, bù thời lượng

Winnie quyết ngày 2026-12-10: chỉ cắt trong Break the brief, các phần khác giữ nguyên (gồm principles của công ty lớn, recording và transcript, interview với survey, bốn thói quen phỏng vấn).

Chuyển xuống Appendix, không xoá:

| Slide (theo tên block trong outline) | Vì sao |
|---|---|
| Three tasks before accepting a brief | Trùng ý với sơ đồ ba cách dùng AI ngay sau nó |
| Three access levels | Đang skip trên deck |
| A scope example as a file | Cùng nội dung với bản scope trong hub |
| Challenge assumptions | Định nghĩa What/Why/When, học viên đã biết |
| Assumptions on a 2x2 | Ví dụ thứ hai của assumption map |
| From assumption to interview guide | Thuộc phần chạy interview, đã có slide tách câu hỏi ở đó |
| Research question (định nghĩa) | Định nghĩa What/Why/When; công thức và slide "chưa tốt và viết lại" đủ dùng |

Giữ lại: Scope in the brief, vì Winnie từng ghi nhận học viên chưa biết scope là gì.

Trong lesson, mục 3 rút theo đúng danh sách trên: bỏ bảng ba mức access và bảng What/Why/When của 3.3 và 3.4 khỏi thân bài, chuyển xuống Appendix.

Thời lượng: ước chừng thêm 10 phút cho Research plan, bớt 8 phút ở Break the brief. Ghi chú Timing trong outline đã báo buổi này đang dài, nên cần chạy thử một lần.

## Global Constraints

- Chữ trên slide bằng tiếng Anh; speaker notes, lesson và practice bằng tiếng Việt.
- "Chúng ta" cho cả nhóm, "bạn" khi nói trực tiếp. Lớp có designer, PO và PM, nên câu hỏi cho lớp không gắn riêng một vai.
- Không tên công cụ AI. Không ghi thời lượng trên slide.
- Chỗ chưa kiểm được ghi `[to confirm]`.
- Mỗi what/why/when theo layout Method; mỗi block hiện theo click.
- Không commit hoặc push khi Winnie chưa yêu cầu. Branch đang có sửa dở của Winnie thì chỉ đụng file của Lesson 2.
- Lint: `python3 /Users/winnie.nguyen/Developer/skills/plugins/vietnamese-writing/skills/vi-edit/scripts/lint_vi.py <files>`, không còn ERROR mới. ERROR cũ ở dòng tiếng Anh trong transcript mẫu được giữ.

## Review Focus

- AI đề xuất interview cho mọi dòng: plan phải có ít nhất một dòng trả lời bằng dữ liệu có sẵn hoặc analytics.
- Học viên không có analytics hay không gặp được business: dòng đó ghi method thay thế và nhãn `assumed`, không để trống.
- AI bịa số liệu hoặc ID nguồn trong cột Already have: mọi ID mở ra được trong course case.
- Một dòng mà kết quả nào cũng không đổi quyết định: ví dụ và self-check yêu cầu bỏ dòng.
- Người không phải designer đọc bảng: tên cột và câu hỏi hiểu được mà không cần thuật ngữ research.

---

### Task 1: Ví dụ và prompt trong course case

**Files:**
- Create: `assets/starter-files/course-case/research-plan-moves.md`
- Create: `assets/method-cards/01-discover/research-plan.md`
- Modify: `assets/starter-files/course-case/README.md`

**Interfaces:**
- Produces: bảng 9 cột, ba prompt và ba dòng ví dụ đúng như phần Quyết định thiết kế. Task 2 đến 5 chép từ đây.

- [ ] **Step 1:** Viết `research-plan-moves.md` theo cấu trúc của `break-the-brief-moves.md`: dữ liệu đầu vào, ba prompt, kết quả đã lưu, điều cần tự lọc.
- [ ] **Step 2:** Chạy ba prompt một lần trên `brief-notes-plain.txt`, `source-notes-plain.txt` và hai transcript trong `raw/` (subagent, model `sonnet`). Ghi kết quả rút gọn và ghi rõ chạy bằng gì. Chỗ AI sai thì giữ lại làm ví dụ kiểm tra.
- [ ] **Step 3:** Mở từng ID trong kết quả. Expected: mọi ID và quote tìm thấy trong file nguồn.
- [ ] **Step 4:** Viết method card theo mẫu của `questionnaire.md`, thêm một dòng vào README của course case.
- [ ] **Step 5:** Chạy lint trên ba file. Expected: 0 ERROR.

### Task 2: Lesson

**Files:**
- Modify: `lessons/02-discover-the-problem/materials/discover-the-problem-lesson.md`
- Modify: `lessons/02-discover-the-problem/materials/discover-the-problem-reference.md`

**Interfaces:**
- Consumes: bảng, prompt, ví dụ của Task 1.
- Produces: heading `## 4. Research plan`, `## 5. Run the interview`, `## 6. Ingest data`.

- [ ] **Step 1:** Thêm mục 4 gồm: bảng chọn nguồn, bảng research plan, quy tắc kiểm, ba cách dùng AI, ví dụ Delivery App. Chuyển đoạn "Dựng khung timeline" và ảnh timeline từ 3.2 sang đây; timeline lấy từ cột `Effort and date`.
- [ ] **Step 2:** Mục 5 giữ nguyên nội dung 4.1 đến 4.3 hiện tại, chỉ bỏ đoạn research plan đã chuyển lên mục 4. Rút mục 3 theo bảng "Rút gọn Break the brief".
- [ ] **Step 3:** Thay các mã `RET-xx` và "evidence note" còn lại bằng mã transcript và số lượt, vì Lesson 3 đã bỏ lớp evidence note. Chỗ nào ngoài mục 3 và 4 cần đổi nghĩa thì liệt kê cho Winnie, không tự đổi.
- [ ] **Step 4:** Cập nhật frontmatter (`summary`, `subtitle`, `tags`), "Nội dung buổi học", thêm mục tiêu học "lập research plan cho một brief và nói được dòng nào không cần phỏng vấn", mục "What goes into the hub" (thêm Research plan), và thêm method card vào reference.
- [ ] **Step 5:** Kiểm: `grep -n 'RET-\|evidence note' <lesson>` không còn dòng nào ngoài chỗ nói về Lesson 3 đã được Winnie giữ; lint không có ERROR mới.

### Task 3: Slide outline

**Files:**
- Modify: `lessons/02-discover-the-problem/materials/discover-the-problem-slide-outline.md`

**Interfaces:**
- Consumes: mục 4 của lesson.
- Produces: block slide cho Task 4, theo thứ tự dưới đây.

- [ ] **Step 1:** Đọc deck bản mới nhất bằng `read_shared_artifact` và ghi lại chỗ deck khác outline. Winnie đã sửa deck trên web, nên deck là bản đúng.
- [ ] **Step 2:** Thêm sáu block ở mục `## 5. Research plan`: `SECTION DIVIDER · Research plan`; `STATEMENT · Every open question gets its own method`; `TABLE · Match the question to a source`; `PROCESS · Three ways to use AI on the plan`; `SPLIT · Prompt to pick a method`; `TABLE · Delivery App research plan`. Chuyển `IMAGE · A project timeline example` xuống sau block cuối.
- [ ] **Step 3:** Câu hỏi cho lớp ở notes slide ví dụ: "Trong plan của chúng ta, câu nào trả lời được mà không cần phỏng vấn ai?"
- [ ] **Step 4:** Chuyển bảy slide trong bảng "Rút gọn Break the brief" xuống Appendix, sửa Agenda và ghi chú Timing, cập nhật `slide_count` và `last_synced`.
- [ ] **Step 5:** Lint. Expected: 0 ERROR mới.

### Task 4: Deck Lesson 2

**Files:**
- Modify: deck `https://claude.ai/artifact/5imC8V6rhuh6XrztMw32F6` (`project/slides/*.html`, `project/deck.json`)

**Interfaces:**
- Consumes: block outline của Task 3.

- [ ] **Step 1:** Gọi `get_artifact` lấy version, đọc file bằng `read_shared_artifact`. Winnie là editor, nên lưu bằng `edit_version` hoặc `publish_files` với `base_version` mới nhất.
- [ ] **Step 2:** Tạo sáu slide theo design system đang dùng; không dùng `<text>` trong SVG, không dùng `white-space:pre`.
- [ ] **Step 3:** Chuyển slide trong `deck.json` đúng như outline, sửa slide agenda.
- [ ] **Step 4:** Mở deck trong trình duyệt, xem từng slide mới và Present một lượt phần Research plan. Expected: chữ không đè, không tràn, block hiện đúng thứ tự.
- [ ] **Step 5:** Mục nào không lưu được từ công cụ thì liệt kê để Winnie làm tay.

### Task 5: Practice, deck practice, trang web

**Files:**
- Modify: `lessons/02-discover-the-problem/materials/discover-the-problem-practice.md`
- Modify: deck `https://claude.ai/artifact/JTUcHD6X2rccouLmAYjZ1Z`
- Modify (sinh tự động): `lessons/02-discover-the-problem/materials/discover-the-problem-overview.mdx`

**Interfaces:**
- Consumes: bảng và prompt của Task 1.

- [ ] **Step 1:** Đổi mục 2 thành `### 2. Research plan và chuẩn bị interview (Homework)`: lập plan cho project theo bảng 9 cột, chạy ba cách dùng AI, rồi soạn script cho dòng cần interview.
- [ ] **Step 2:** Thêm vào Output "Research plan"; thêm self-check "Plan có ít nhất một dòng không cần phỏng vấn, và mỗi dòng có một quyết định"; thêm link mẫu `research-plan-moves.md` vào bảng "Ví dụ tham khảo".
- [ ] **Step 3:** Sửa deck practice cho khớp tên mục và Homework / In class.
- [ ] **Step 4:** Chạy `node site/scripts/lesson-overviews.mjs`. Expected: `discover-the-problem-overview.mdx` có tên mục mới.
- [ ] **Step 5:** Lint. Expected: 0 ERROR mới.

## Ngoài phạm vi

- Không dạy lại cách viết câu hỏi survey hay chạy từng method. Method card đã có.
- Không sửa Lesson 3, dù đầu vào của Lesson 3 có thể giờ nhiều hơn transcript. Việc đó cần một plan riêng.

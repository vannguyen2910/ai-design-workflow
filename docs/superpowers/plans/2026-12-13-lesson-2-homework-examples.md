# Lesson 2.1 Homework Example Slides Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thêm bảy slide Example ngay sau `s41` (“Get ready for Sunday”), theo thứ tự ba card homework, chỉ gồm hình là kết quả làm với AI.

**Architecture:** Mỗi slide là kicker, tiêu đề và một ảnh chụp lớn, không có bullet. Ảnh lấy từ `lessons/02-discover-the-problem/assets/`. Slide outline 2.1 thêm bảy block tương ứng.

**Tech Stack:** Artifact Slides `2639488e-7454-4772-b2e1-84b5ed72dcc5` (`project/deck.json`, `project/slides/*.html`).

**Spec:** yêu cầu trong chat ngày 2026-12-13: “Cho tôi thêm các slide sau đó để chèn các hình Example cho homework”, và bổ sung cùng ngày: “Tôi còn nhiều hình về Research question, research plan lắm, hãy chắc chắn là nó được include vào hết, tìm trong máy”.

## Global Constraints

- Thứ tự mới: `s41`, bảy slide theo đúng thứ tự bảng ở Task 1, rồi `s42`.
- Không dùng hình Go1 (`01_Work/Go1/…Research Plan.jpg` có email người tham gia thật và mật khẩu test portal; `Research plan.png` của bài user testing là user test flow).
- Chữ trên slide bằng tiếng Anh, notes tiếng Việt, “chúng ta” cho cả nhóm, “bạn” cho học viên.
- Chữ nhỏ nhất 24px, nền trắng, không ghi thời lượng, không tên công cụ AI.
- Đọc bản live ngay trước khi lưu. Deck có khách ngoài tổ chức: lần gửi đầu có thể bị từ chối, gửi lại đúng lệnh đó.
- Không commit.

## Review Focus

- Chữ trong ảnh chụp đọc được trên máy chiếu; ảnh không bị méo (`object-fit:contain`).
- Ảnh không lộ tên người thật hay ghi chú nội bộ ngoài những gì đã có trên deck.
- Đường dẫn ảnh tồn tại trong deck, không có ô ảnh vỡ.

---

### Task 1: Bảy slide Example trong deck 2.1

**Files:**
- Create: `project/slides/<id>.html` cho bảy id trong bảng
- Modify: `project/deck.json` (`order`, chèn sau `"s41"`)

**Interfaces:**
- Produces: bảy slide id trên; Task 2 dùng đúng tiêu đề và notes này.

Chỉ lấy hình là kết quả làm với AI (yêu cầu ngày 2026-12-13: “lấy những cái mà làm với AI thôi”). Hai hình làm tay, sticky notes research question và board “UX Research Plan”, không đưa vào.

| ID | KICKER | TITLE · ACCENT | Ảnh trong `assets/` | ALT |
|---|---|---|---|---|
| `ex-context-library` | Example · Context library | One file · per source | `example-context-library.webp` (`/_blob/b6ec595b858c49e47280afe9b542422a`) | A research file and the folder tree of a context library |
| `ex-assumption-map` | Example · Break the brief | An assumption map · with evidence | `example-assumptions.png` | A table of assumptions with type, importance, evidence score and source of evidence |
| `ex-assumption-list` | Example · Break the brief | Thirteen assumptions · each with a test | `example-assumption-test-methods.png` | An assumption list with group, importance, evidence, source of score and test method |
| `ex-interview-plan` | Example · Research plan | Who to interview · and why | `research-plan-example.png` | An interview plan with target participants linked to research questions |
| `ex-timeline` | Example · Research plan | Methods, dates · and status | `project-timeline-example.png` | A project timeline with methods, planned dates, start dates and status |
| `ex-timeline-evaluate` | Example · Research plan | A smaller plan · evaluate only | `project-timeline-evaluate-example.png` | A submission timeline with phases, start, end and status |
| `ex-interview-script` | Example · Interview prep | A script · before the call | `interview-script-example.png` | An interview script with opening, consent and grouped questions |

NOTES (mỗi đoạn cách nhau bằng `<br><br>`):

- `ex-context-library`: `Đây là ví dụ cho card Context library. Mỗi nguồn là một file, đặt tên để mở đúng file khi cần.<br><br>Trong file có ngày, phạm vi và mã nguồn, nên người khác kiểm lại được.<br><br>Câu hỏi cho lớp: tài liệu đầu tiên bạn sẽ đưa vào library là gì?`
- `ex-assumption-map`: `Ví dụ cho card Break the brief, lấy từ project mẫu Travel Buddy.<br><br>Mỗi dòng là một điều team đang tin, kèm mức quan trọng, mức evidence và nguồn.<br><br>Câu hỏi cho lớp: trong bảng này, bạn sẽ chọn dòng nào để hỏi trước?`
- `ex-assumption-list`: `Một ví dụ dài hơn, từ project nền tảng mentoring.<br><br>Cột cuối ghi cách test từng assumption, nên bảng này đi thẳng sang research plan.<br><br>Câu hỏi cho lớp: dòng nào quan trọng cao mà evidence đang thấp nhất?`
- `ex-interview-plan`: `Kế hoạch phỏng vấn mentor: cần gặp ai, bao nhiêu người, và mỗi tiêu chí phục vụ research question nào.<br><br>Tài liệu này đang là Draft, và nó ghi rõ điều đó ngay đầu trang.<br><br>Câu hỏi cho lớp: bạn sẽ không mời ai phỏng vấn, và vì sao?`
- `ex-timeline`: `Mỗi dòng là một method, có ngày dự kiến, ngày bắt đầu, ngày xong và status.<br><br>Bài của bạn nhỏ hơn thế này cũng được, miễn mỗi research question có method và quyết định đi kèm.<br><br>Câu hỏi cho lớp: method nào trong plan của bạn làm được mà không cần hẹn ai?`
- `ex-timeline-evaluate`: `Ví dụ nhỏ hơn, cho project chỉ đánh giá trải nghiệm đang có.<br><br>Chỉ cần phase, ngày bắt đầu, ngày kết thúc và status.<br><br>Câu hỏi cho lớp: project của bạn gần với ví dụ nào hơn?`
- `ex-interview-script`: `Script phỏng vấn mở đầu bằng consent, rồi đến các nhóm câu hỏi.<br><br>Ở nhà bạn chỉ cần viết nháp, Chủ nhật chúng ta cùng sửa.<br><br>Câu hỏi cho lớp: câu nào trong nháp của bạn đang gợi sẵn câu trả lời?`

- [ ] **Step 1:** Đọc slide đang dùng từng ảnh trong deck để lấy đường dẫn có sẵn; ảnh nào chưa có trên deck thì `upload_asset` và dùng `/_blob/<id>` trả về.
- [ ] **Step 2:** Viết bảy file vào scratchpad, render bằng `render.py` và xem ảnh. Expected: ảnh nằm trọn trong khung, chữ bảyh đọc được. Ảnh nào chữ quá nhỏ thì cắt lấy phần trên rồi upload bản cắt.
- [ ] **Step 3:** Đọc lại `project/deck.json`, chèn bảy id sau `"s41"`, `publish_files` cả tám file với `base_version` là version vừa đọc.
- [ ] **Step 4:** Đọc lại `deck.json`. Expected: `order` có đúng chuỗi ở Global Constraints, 63 slide.

### Task 2: Đồng bộ slide outline 2.1

**Files:**
- Modify: `lessons/02-discover-the-problem/materials/discover-the-problem-slide-outline.md` (bảy block `### IMAGE · …` đặt ngay trước `### END · Takeaway`)

- [ ] **Step 1:** Mỗi block có Kicker, Title, `On-slide: Hình: <ALT>`, Speaker notes (đúng bảy NOTES ở Task 1) và `Ảnh: assets/<file>` trong Visual hint.
- [ ] **Step 2:** Chạy `lint_vi.py` trên file outline. Expected: số ERROR không tăng so với 11 trước khi sửa (các lỗi cũ là chữ “anonymise” và “draft”).

# Lesson 5: đổi thứ tự khối Synthesis (Insight statement) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sắp lại khối Part 1 (Synthesis) của deck Lesson 5 theo đúng trình tự design process, để Insight statement được dạy sau khi học viên đã có theme.

**Architecture:** Chỉ đổi thứ tự slide trong `project/deck.json` (3 lần dời) và sửa vài câu chuyển trong speaker notes. Không đổi nội dung trên slide, không tạo slide mới.

**Tech Stack:** Artifact Slides (`edit_version` cho `project/deck.json` và `project/slides/<id>.html`), `lint_vi.py` cho notes tiếng Việt.

**Spec:** Mục "Review" ngay bên dưới (không có spec riêng). Deck: https://claude.ai/artifact/4AFDgey1QNAkFuXdiRGvvu, slug `1995df5b-379e-4d5b-a027-1dd0bcd19d22`.

## Review: thứ tự hiện tại so với design process

Design process cho synthesis đi theo một chiều: transcript → quote → **theme** (affinity) → **insight statement** → kiểm insight → research report. Mỗi bước dùng đầu ra của bước trước.

Thứ tự hiện tại (số slide theo deck hiện tại):

| # | Slide | Vấn đề |
|---|---|---|
| 8 | `syn-statement` (What is an insight statement?) | Đứng trước theme. Chính ô WHEN của nó ghi "After themes, before persona", và notes nói "vài slide nữa chúng ta học cách làm". Học viên chưa có theme mà đã phải học đầu ra của bước sau. Đây là chỗ bạn thấy không tự nhiên. |
| 9 | `trad-affinity` (Affinity map làm tay) | Đứng trước `syn-steps`, nên học viên thấy affinity map khi chưa biết quy trình có hai bước. Notes còn phải nói "tiếp theo là cách đi từ transcript đến theme và insight" để bù. |
| 10 | `syn-steps` (From transcript to insight) | Đây là bản đồ quy trình, phải đứng đầu khối để định hướng. |
| 11 | `synthesis-howto` (How to group themes) | Đúng chỗ: cách làm bước Theme. |
| 12 | `syn-insight` (AI writes the insight statement) | Đúng chỗ: bước Insight, nhưng đang đứng sau slide định nghĩa quá xa. |
| 13 | `syn-check-example` (bảng thông tin một insight đã xếp hạng, Travel Buddy) | Chen giữa "AI viết" và "AI tự phản biện". Slide này cho xem một insight đã kiểm, có Confidence, Strength, Evidence, nên chỉ có nghĩa sau khi học năm câu Challenge. |
| 14, 15 | `syn-challenge`, `syn-challenge-example` (ẩn) | Đúng chỗ, ngay sau khi viết. |
| 16 | `syn-flat` (AI làm phẳng ý kiến thiểu số, nền tối) | Giữ nguyên chỗ. Nó là cảnh báo cho cả Theme và Insight, và recap cuối khối liệt kê đúng thứ tự này. |
| 17-19 | `syn-report`, `syn-output`, `syn-example` | Đúng chỗ: bước cuối, đóng gói thành report. |

Thứ tự đề xuất, 3 lần dời:

```
divider-syn
syn-steps              (dời lên: bản đồ quy trình trước)
trad-affinity          (dời xuống: minh hoạ bước Theme sau khi đã có bản đồ)
synthesis-howto
syn-statement          (dời xuống: định nghĩa ngay trước bước Insight)
syn-insight
syn-challenge
syn-challenge-example  (giữ hidden)
syn-check-example      (dời xuống: xem insight đã kiểm sau khi học cách kiểm)
syn-flat
syn-report
syn-output
syn-example
recap-synthesis
```

Luồng dạy mới: định hướng (quy trình) → Theme (làm tay, làm với AI) → Insight (định nghĩa, AI viết, AI phản biện, ví dụ insight đã kiểm) → cảnh báo ý kiến thiểu số → Report.

Hai điểm cần bạn quyết, plan này chưa đụng:
- `syn-statement` và slide Problem statement ở Part 3 dùng gần như cùng một công thức "[user] needs [need] so that [goal]". Học viên dễ hỏi hai câu này khác gì. Gợi ý thêm một dòng vào notes của `problem-what` nói insight statement là phát hiện từ research, còn problem statement là vấn đề team chọn để giải. Bạn muốn thêm không?
- Notes của `syn-challenge` và `syn-challenge-example` vẫn dùng ví dụ Delivery App, trái với yêu cầu thay bằng ví dụ chung. Plan này không sửa; bạn muốn gộp vào đợt sau không?

## Global Constraints

- Slide tiếng Anh, notes tiếng Việt. Xưng hô "chúng ta" cho cả nhóm, "bạn" khi nói với học viên.
- Mọi chữ tiếng Việt đã sửa phải chạy `lint_vi.py`, 0 ERROR (script: `/Users/winnie.nguyen/Developer/skills/plugins/vietnamese-writing/skills/vi-edit/scripts/lint_vi.py`).
- Không đổi nội dung trên slide. Không ghi thời lượng. Không dùng tên công cụ AI cụ thể.
- Chỉ sửa deck. Slide outline và lesson sẽ lệch, chỉ nhắc, không đồng bộ khi Winnie chưa yêu cầu.
- Mỗi lần gọi `edit_version` cần `shared_live: "already_open_to_outside_guests"`, `artifact_title: "Lesson 5 - Insights, Persona & Opportunity"` và `base_version` mới nhất (Winnie cũng sửa deck, nên đọc lại trước khi sửa).
- Không commit, không push.

## Review Focus

- `syn-challenge-example` phải giữ thuộc tính `hidden`; chỉ dời vị trí trong `order`, không sửa file.
- Mục `sections` của `deck.json` (`syn` bắt đầu ở `divider-syn`) không đổi và `divider-syn` vẫn đứng đầu khối.
- Không mất và không trùng slide: khối Part 1 vẫn đúng 14 id, như danh sách ở trên.
- Nền hai slide liền nhau không cùng tối: `syn-flat` (tối) phải còn nằm giữa hai slide sáng.
- Câu chuyển trong notes khớp thứ tự mới, không còn câu "slide trước" hay "tiếp theo" trỏ sai.

---

### Task 1: Dời 3 slide trong `deck.json`

**Files:**
- Modify: `project/deck.json` (mảng `order`, đoạn từ `divider-syn` đến `recap-synthesis`)

**Interfaces:**
- Consumes: thứ tự hiện tại `divider-syn, syn-statement, trad-affinity, syn-steps, synthesis-howto, syn-insight, syn-check-example, syn-challenge, syn-challenge-example, syn-flat, syn-report, syn-output, syn-example, recap-synthesis`.
- Produces: thứ tự mới trong khối "Thứ tự đề xuất" ở trên. Task 2 dựa vào thứ tự này để viết câu chuyển.

- [ ] **Step 1: Đọc lại `project/deck.json` bằng `read_shared_artifact`** và lấy `version` mới nhất. Expected: đoạn `order` từ `divider-syn` đến `recap-synthesis` đúng như "Thứ tự hiện tại". Nếu khác, dừng và báo Winnie.
- [ ] **Step 2: Gọi `edit_version` một lần cho `project/deck.json`**, thay đoạn từ `"divider-syn",` đến `"syn-flat",` bằng đúng thứ tự mới: `divider-syn, syn-steps, trad-affinity, synthesis-howto, syn-statement, syn-insight, syn-challenge, syn-challenge-example, syn-check-example, syn-flat`.
- [ ] **Step 3: Đọc lại `project/deck.json` để kiểm.** Expected: 14 id của khối đúng thứ tự mới, `syn-report` ngay sau `syn-flat`, không id nào mất hoặc lặp, `sections.syn.start` vẫn là `divider-syn`.

### Task 2: Sửa câu chuyển trong notes (5 slide)

**Files:**
- Modify: `project/slides/trad-affinity.html`, `project/slides/syn-steps.html`, `project/slides/synthesis-howto.html`, `project/slides/syn-statement.html`, `project/slides/syn-check-example.html` (chỉ phần `<aside>`)

**Interfaces:**
- Consumes: thứ tự mới từ Task 1.
- Produces: notes không còn câu trỏ sai slide trước hoặc slide sau.

- [ ] **Step 1: Chuẩn bị 5 thay thế** (mỗi `old_text` phải xuất hiện đúng một lần trong file):
  - `syn-steps`: trước `Câu hỏi cho lớp: Team của chúng ta hiện bắt đầu synthesis` thêm `- Chúng ta đi theo thứ tự này. Bước Theme trước: xem cách làm tay, rồi cách làm với AI.<br><br>`.
  - `trad-affinity`: đổi `Tiếp theo là cách chúng ta đi từ transcript đến theme và insight.` thành `Tiếp theo, chúng ta xem AI gom theme từ transcript như thế nào.`
  - `synthesis-howto`: đổi `Slide trước cho thấy hai bước Theme và Insight. Slide này là cách chạy bước Theme.` thành `Chúng ta vừa xem affinity map làm tay. Slide này là cách chạy bước Theme với AI.`; trước `Câu hỏi cho lớp: Theme nào của bạn` thêm `- Có bảng theme rồi, chúng ta qua bước Insight, bắt đầu từ định nghĩa insight statement.<br><br>`.
  - `syn-statement`: đổi `Format chỉ giúp diễn đạt, nên viết xong chúng ta vẫn phải kiểm. Vài slide nữa chúng ta học cách làm.<br><br>- Tiếp theo, chúng ta xem cách gom theme kiểu truyền thống.` thành `Format chỉ giúp diễn đạt, nên viết xong chúng ta vẫn phải kiểm.<br><br>- Chúng ta vừa có bảng theme. Tiếp theo, AI viết insight statement từ một theme.`
  - `syn-check-example`: đổi `Trước khi tin câu insight, chúng ta đọc bảng thông tin đi kèm.` thành `Sau năm câu Challenge, chúng ta đọc bảng thông tin đi kèm một insight đã kiểm.`
- [ ] **Step 2: Với mỗi slide, `read_shared_artifact` lại rồi `edit_version` với `base_version` mới nhất.** Expected: mỗi lần trả về version mới; nếu lỗi "old_text không khớp" thì đọc lại và sửa `old_text` cho khớp bản Winnie vừa sửa.
- [ ] **Step 3: Lint.** Chép nội dung `<aside>` của 5 slide vào một file trong scratchpad rồi chạy `python3 .../lint_vi.py <file>`. Expected: `0 lỗi (ERROR)` và 0 cảnh báo ở các câu mới.

### Task 3: Kiểm lần cuối và báo lại

**Files:** không sửa file.

- [ ] **Step 1: Đọc lại `project/deck.json`** và đối chiếu từng mục trong Review Focus. Expected: cả 5 mục đều đạt.
- [ ] **Step 2: Báo Winnie bằng một câu**: đã dời mấy slide, kết quả lint, và nhắc slide outline và lesson (`research-you-can-trust-slide-outline.md`, `research-you-can-trust-lesson.md`) đang lệch thứ tự mới, không đồng bộ khi chưa được yêu cầu.

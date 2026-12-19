# Lesson 5: gọn deck cho vừa 90 phút

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Phần chính của deck Lesson 5 giảm từ 77 còn khoảng 60 slide, giữ mọi slide định nghĩa; 17 slide chuyển xuống Appendix, không xoá slide nào.

**Architecture:** Chỉ đổi thứ tự trong `project/deck.json`, rồi sửa những câu speaker notes còn nhắc tới slide đã chuyển. Không sửa chữ trên slide.

**Tech Stack:** Slides artifact `1995df5b-379e-4d5b-a027-1dd0bcd19d22` (tổ chức khác, Winnie là Editor), `read_shared_artifact`, `edit_version` hoặc `publish_files`.

**Spec:** Yêu cầu của Winnie ngày 2026-12-18: chỉ có 90 phút; review và chuyển slide được sang Appendix; học viên đều senior nhưng không bỏ định nghĩa nào. Câu trả lời thêm: trong 90 phút có break 5 phút và Q&A; giữ ice breaker và ba slide kể chuyện; mỗi khái niệm một ví dụ; cân đều ba phần. Sau khi xem bản 48 slide, Winnie chốt khoảng 60 slide.

## Global Constraints

- Đọc lại `project/deck.json` ngay trước khi sửa, dùng version mới nhất (lúc viết plan: `1797570408-930a`). Mọi lệnh ghi cần `shared_live: "already_open_to_outside_guests"` và `artifact_title: "Lesson 5 - Insights, Persona & Opportunity"`.
- Không xoá slide, không đổi chữ trên slide.
- Speaker notes bằng tiếng Việt, qua `vi-edit` rồi lint hết ERROR. Ví dụ Delivery App để nguyên.
- Không đồng bộ outline, lesson, practice. Không commit.

## Review Focus

- Winnie vừa thêm hoặc đổi slide trên deck: id lạ giữ nguyên chỗ, báo lại, không tự chuyển.
- Notes của slide giữ lại nhắc tới slide đã chuyển ("slide trước", "ảnh vừa rồi", "bảng theme vừa có"): phải sửa.
- Sau khi chuyển, hai slide nền tối hoặc hai slide nền vàng nằm cạnh nhau: báo lại.
- Practice yêu cầu việc mà phần chính không còn dạy (chấm điểm, design challenge): bước chấm vẫn còn ở `score-choose` và `score-example`.

## Slide chuyển xuống Appendix (17)

| Phần | id | Lý do |
|---|---|---|
| Mở đầu (1) | `define-halves` | Trùng ý với `map` |
| Synthesis (7) | `trad-affinity` | Còn `trad-synthesis` làm ví dụ làm tay |
| | `syn-check-example`, `syn-example` | Ví dụ thứ hai |
| | `recap-synthesis` | Recap |
| | `quiz-opener`, `quiz-2`, `quiz-3` | Quiz không nằm trong activity cần giữ |
| Persona, journey (4) | `persona-ai-example`, `journey-ai-example`, `journey-example` | Ví dụ thứ hai |
| | `recap-understand` | Recap |
| Chọn vấn đề (5) | `trad-problem-board`, `opp-map-example`, `dc-example` | Ví dụ thứ hai |
| | `dc-output`, `ai-summary` | Tổng kết |

Phần chính còn 60 slide, Appendix thành 31. Mọi slide định nghĩa, How to, các bước chi tiết và hai slide "Cách dùng AI" đều ở lại.

Ước lượng (chưa tập dượt): break 5 phút, Q&A và giao practice 10 phút, bốn activity khoảng 16 phút, còn khoảng 59 phút cho khoảng 52 slide nội dung, tức hơn 1 phút một slide. Nếu thiếu giờ, chuyển tiếp theo thứ tự: `score-example`, `reframing`, `opp-root`, `opp-sticky`.

### Task 1: Đổi thứ tự deck

**Files:**
- Modify: `project/deck.json` (trên artifact): `order`, `sections.appendix.description`

- [ ] **Step 1:** Đọc `project/deck.json`, lưu bản gốc vào scratchpad.
- [ ] **Step 2:** Bằng script, gỡ 17 id khỏi phần chính và chèn ngay sau `divider-app`, theo thứ tự trong bảng, trước các slide Appendix cũ. Thêm vào cuối `sections.appendix.description`: `; extra examples, quiz and recaps`.
- [ ] **Step 3:** Script kiểm: `sorted(new) == sorted(old)`, `new.index("divider-app") == 60`, mọi `sections.*.start` vẫn nằm đúng phần. Kết quả mong đợi: không assert nào lỗi.
- [ ] **Step 4:** Ghi lên artifact. Gặp conflict thì quay lại Step 1.
- [ ] **Step 5:** Đọc lại `deck.json` trên artifact, chạy lại Step 3 trên bản đó.

### Task 2: Sửa notes còn trỏ tới slide đã chuyển

**Files:**
- Modify: `project/slides/<id>.html` (chỉ `<aside>`) của các slide trong phần chính

- [ ] **Step 1:** Đọc 60 slide phần chính, tìm trong notes: `slide trước`, `vừa`, `tiếp theo`, `Cách dùng AI`, `quiz`, `recap`. Đã biết một chỗ: `syn-check-quote` kết bằng "bước đọc bảng thông tin của insight", tức `syn-check-example` đã chuyển.
- [ ] **Step 2:** Sửa từng câu cho khớp slide liền trước và liền sau mới, không đổi phần còn lại của notes.
- [ ] **Step 3:** Chạy `python3 /Users/winnie.nguyen/Developer/skills/plugins/vietnamese-writing/skills/vi-edit/scripts/lint_vi.py <file>` trên các file đã sửa. Kết quả mong đợi: 0 ERROR ở câu mới viết.
- [ ] **Step 4:** Ghi lên artifact, đọc lại đúng các file đã sửa.
- [ ] **Step 5:** Báo Winnie: danh sách slide đã sửa notes, chỗ hai slide nền tối hoặc vàng nằm cạnh nhau (nếu có), và `research-you-can-trust-slide-outline.md`, `research-you-can-trust-lesson.md` đang lệch deck.

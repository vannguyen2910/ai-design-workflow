# Bổ sung speaker notes cho deck Lesson 1.2: kế hoạch

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Notes của phần chính deck Lesson 1.2 đủ để đứng lớp: có lời dẫn, ví dụ cụ thể và câu chuyển sang slide sau.

**Architecture:** Chỉ sửa phần `<aside>` của từng slide trên artifact `c6601d93-f8d2-4ab0-adda-accae4f05b47`, rồi chép sang slide outline. Làm theo ba nhóm, từ mỏng nhất đến đã khá đầy.

**Tech Stack:** Deck Slides (artifact), Python để thay `<aside>`, `lint_vi.py`, `check_deck.py`.

**Spec:** Yêu cầu trong chat ngày 2026-12-12: "enrich nội dung của notes cho tôi".

## Global Constraints

- Phạm vi: 33 slide chính (từ `cover` đến `takeaway`). Không đụng Appendix và bốn slide `recap-*`.
- Chữ trên slide giữ nguyên từng ký tự. Chỉ `<aside>` thay đổi.
- Chữ tiếng Việt đi qua skill `vi-edit`; "chúng ta" cho cả nhóm, "bạn" khi nói với học viên.
- Ví dụ lấy từ Delivery App (app giao đồ ăn). Không thêm số liệu hay nguồn mới; giữ nguyên nguồn và `[to confirm]` đang có.
- Ý Winnie tự gõ thì giữ đủ, chỉ sửa câu và lỗi gõ.
- Không ghi thời lượng mới. Không tên công cụ AI, trừ tên nguồn trích.
- Mỗi `<aside>` tối đa 4000 ký tự; đoạn cách nhau bằng `<br><br>`.
- Không commit hay push.

## Review Focus

- Winnie sửa deck trên trang trong lúc đang viết: đọc lại ngay trước khi đăng, sửa trên bản mới, không ghi đè.
- Ví dụ nghe như chuyện thật dù là ví dụ minh hoạ: ghi rõ "ví dụ".
- Notes dài đến mức không liếc được khi đang nói: phần thêm đặt sau ý chính, ý phụ gắn "(tùy chọn)".
- "Câu hỏi cho lớp" mới trùng câu đã hỏi ở slide trước hoặc ở recap.
- Notes nhắc một phần buổi học đã bị đổi (notes bìa hiện vẫn tả buổi không có Data Safety).

---

### Task 1: Tám slide mỏng hoặc trống

**Slide:** `cover`, `divider-02`, `agent-activity`, `ds-divider-01`, `ds-divider-03`, `ds-divider-04`, `ds-you-sent-it-ask`, `takeaway`

**Files:** `project/slides/<id>.html` (chỉ `<aside>`)

- [ ] **Step 1:** Divider: ba đoạn gồm một tình huống quen, phần này trả lời câu gì, xem xong bạn làm được gì.
- [ ] **Step 2:** Slide activity (`agent-activity`, `ds-you-sent-it-ask`): cách chạy, một câu trả lời ví dụ, và làm gì khi lớp im.
- [ ] **Step 3:** `cover`: viết lại theo đúng bốn phần trên agenda. `takeaway`: nhắc lại ba việc bài mang về rồi mời câu hỏi cuối.
- [ ] **Step 4:** Theo mẫu dưới đây.

Mẫu `divider-02` (đang trống):

> - Phần đầu là agent. Bạn nghĩ tới một việc tuần nào cũng làm lại, ví dụ đọc review của người dùng Delivery App rồi gom thành từng nhóm vấn đề.
> - Mỗi lần làm, bạn lại mở cuộc chat mới và dặn từ đầu. Với agent, lời dặn đó nằm sẵn trong một file để lần sau gọi lại.
> - Hết phần này, bạn chọn được một việc để giao và biết mình cần duyệt ở đâu.

Mẫu `agent-activity`:

> - Chúng ta vừa xem quy trình có agent ở từng bước. Giờ bạn chưa cần dựng cả đội, chỉ chọn một bước.
> - Ví dụ với Delivery App: gom review công khai theo chủ đề là việc làm tay được, và mở lại review là kiểm được. Còn vấn đề nào làm trước thì team quyết.
> - Mỗi người ghi một bước, kèm cách bạn kiểm kết quả của bước đó.
> - Bạn nào chưa nghĩ ra thì nhớ lại tuần vừa rồi: việc nào bạn phải làm hơn một lần?
> - Câu hỏi cho lớp: Bước nào trong công việc của bạn đã đủ ổn định để thử giao cho một agent?

### Task 2: Phần agent

**Slide:** `agenda`, `workflow-agents`, `agent-skills-tools`, `skill-or-agent`, `first-agent`, `agent-example`, `agent-call-example`, `agent-approval-example`, `fix-workflow`, `ai-team`, `practice`

- [ ] **Step 1:** Mỗi slide thêm một câu dẫn từ slide trước và một câu chuyển sang slide sau.
- [ ] **Step 2:** Slide khái niệm chưa có ví dụ cụ thể thì thêm một ví dụ Delivery App ngay dưới ý đó.
- [ ] **Step 3:** Sửa các câu đang viết dở ("Again, là nó...", "Agent từ Interview...", "đang discus", "full qui trình"), giữ đủ ý.
- [ ] **Step 4:** `first-agent` đang có tên một công cụ trong ý "(tùy chọn)": đổi thành "công cụ AI".

### Task 3: Phần Data Safety và kết buổi

**Slide:** `ds-almost-pasted`, `ds-io-map`, `ds-common-mistakes`, `ds-incidents-data`, `ds-traffic-light`, `ds-three-dangerous`, `ds-install-skill`, `ds-you-sent-it`, `ds-practice`, `qa`

- [ ] **Step 1:** Thêm câu dẫn và câu chuyển như Task 2.
- [ ] **Step 2:** `ds-incidents-data`, `ds-you-sent-it`: thêm ví dụ đời thường cho từng ý, không thêm chi tiết mới về vụ thật.

### Task 4: Kiểm, đăng, đồng bộ

**Files:** các slide ở Task 1 đến 3; `lessons/01-design-process-with-ai/materials/design-process-with-ai-session-2-slide-outline.md`

- [ ] **Step 1:** Đọc lại deck. Kiểm bằng script: phần ngoài `<aside>` trùng khớp bản vừa đọc, mỗi `<aside>` không quá 4000 ký tự. Expected: không slide nào sai.
- [ ] **Step 2:** `lint_vi.py` và `check_deck.py`. Expected: 0 ERROR.
- [ ] **Step 3:** Đăng bằng `publish_files` với `base_version` mới nhất.
- [ ] **Step 4:** Chép notes mới vào "Speaker notes" của các block tương ứng trong outline. Expected: số block vẫn là 52.

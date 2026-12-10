# Gộp slide Data Safety vào deck Lesson 1, buổi 2 (Implementation Plan)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Copy các slide Data Safety (Lesson 7) vào deck "Build Your First Agent" (Lesson 1, buổi 2) để buổi 2 của Week 1 chỉ còn một deck.

**Architecture:** Slide của Artifact Slides là các file HTML riêng trong `project/slides/`, thứ tự nằm ở `project/deck.json` (`order`, `sections`). Ta đọc từng slide từ deck nguồn, ghi sang deck đích với id có tiền tố `ds-` để không trùng id, rồi sửa `deck.json` của deck đích. Slide outline của buổi 2 và deck phải khớp nhau (CLAUDE.md, mục Đồng bộ), nên outline được sửa trong cùng lượt.

**Tech Stack:** Artifact Slides (deck.json + slides/*.html), markdown outline, `scripts/lint_vi.py` của skill `vi-edit`.

**Spec:** Yêu cầu của Winnie ngày 2026-12-09: "combine hai cái slide đó lại thành một; copy tất cả slide liên quan Data Safety sang Lesson 1.2". Không có file spec riêng.

## Nguồn và đích

| | Deck nguồn (Data Safety) | Deck đích (Lesson 1, buổi 2) |
|---|---|---|
| Artifact | slug `36c77741-fefa-4ab1-93de-91901efad1d8`, `https://claude.ai/artifact/7mLKiRNNo9fBZVQe5LWb5q`, Winnie là owner | slug `c6601d93-f8d2-4ab0-adda-accae4f05b47`, `https://claude.ai/artifact/RVnNdxjpRYLFYYQn8RS6qk`, thuộc org khác, Winnie là Editor |
| Đọc | `read_file` với `path` | `read_shared_artifact` (app hỏi Winnie trước) |
| Ghi | không ghi | `publish_files` (`mode: "patch"`) hoặc `edit_version`, kèm `base_version`, `shared_live`, `artifact_title` lấy từ `get_artifact` |
| Outline | `lessons/07-ai-data-safety/materials/ai-data-safety-slide-outline.md` (34 slide) | `lessons/01-design-process-with-ai/materials/design-process-with-ai-session-2-slide-outline.md` (14 slide) |

## Global Constraints

- Chữ trên slide bằng tiếng Anh, speaker notes bằng tiếng Việt. Xưng hô trong notes: "chúng ta" cho cả nhóm, "bạn" khi nói với học viên. Không dùng "mình" cho cả nhóm.
- Mọi chữ tiếng Việt đã đổi phải qua skill `vietnamese-writing:vi-edit`, rồi chạy `scripts/lint_vi.py` và sửa hết ERROR.
- Không ghi thời lượng trên slide (trừ slide milestone của activity). Không dùng tên công cụ AI cụ thể trong lesson.
- Giữ nguyên số liệu, nguồn, ID, tên file. Chỉ đổi id slide (thêm `ds-`) và số thứ tự divider.
- Speaker notes tối đa 4.000 ký tự mỗi slide, một `<aside>` chữ thường.
- Không đụng deck Data Safety nguồn. Không xoá folder `lessons/07-ai-data-safety/` trong plan này.
- Chỉ commit khi Winnie yêu cầu.

## Quyết định mặc định (Winnie đổi được trước khi chạy)

1. **Copy gì:** toàn bộ 34 slide trừ năm slide trùng chức năng với deck đích: `cover`, `agenda`, `qa`, `end`, `divider-appendix`. Còn 30 slide: phần chính 12 slide, `practice` 1 slide và phần Appendix 17 slide. Slide Practice `ds-practice` giữ làm bài làm sau buổi 2.
2. **Đặt ở đâu trong buổi 2:** sau slide `ai-team` ("What the team needs") và trước slide `activity-team` (Activity "Build our AI team"). Lý do: nửa lý thuyết của buổi 2 chạy xong (agent, skill, đội AI) thì chuyển sang an toàn dữ liệu, rồi mới vào nửa practice. Phần Appendix của Data Safety nối vào sau Appendix hiện có của deck đích.
3. **Q&A và End:** dùng slide của deck đích. Ba câu hỏi của Data Safety (còn lo gì, thử gì trước, team cần quyết gì) thêm vào speaker notes của Q&A.
4. **Divider:** divider đầu của deck đích giữ số 01. Ba divider chính của Data Safety đánh số lại 02, 03, 04. Hai divider của phần Appendix không có số.

## Cảnh báo thời lượng (cần Winnie biết)

Buổi 2 là 90 phút và đã đủ nội dung: chữa bài, nửa lý thuyết agent, nửa practice dựng đội AI. Outline Data Safety ghi 30 phút cho phần chính. Thêm vào là buổi 2 có khả năng quá giờ. Plan này copy đúng yêu cầu, nhưng chưa cắt gì. Sau khi gộp, Winnie cần chọn: bỏ Activity "Build our AI team", rút phần Data Safety còn vài slide, hoặc chuyển một phần sang Appendix.

## Review Focus

- Id slide trùng giữa hai deck (`practice`, `divider-01`..`divider-05`, `qc1`, `qc2`) làm đè slide cũ: mọi slide copy phải có `ds-`.
- Slide HTML copy sang dùng font hoặc style mà `deck.json` của deck đích chưa khai báo (`be-vietnam-pro`, `inter`, `jetbrains-mono`, `syne`): chữ hiển thị sai font.
- Slide trong Appendix tham chiếu ngược slide chính bằng id cũ (vd link nhảy slide): link gãy sau khi đổi id.
- Outline và deck lệch nhau về số slide hoặc thứ tự: `slide_count` trong frontmatter outline phải khớp `order` của deck.
- Nhãn "(Homework)" và "(In class)" của file practice Lesson 1 không còn khớp deck sau khi `ds-practice` được thêm.

## File Structure

- Deck đích `project/slides/ds-*.html`: 30 file mới, bản sao của slide nguồn đã đổi id.
- Deck đích `project/deck.json`: sửa `order`, `sections`.
- Sửa `lessons/01-design-process-with-ai/materials/design-process-with-ai-session-2-slide-outline.md`: thêm mục Data Safety giữa "What the team needs" và Activity, thêm phần Appendix, sửa `slide_count`, `last_synced`.
- Có thể sửa `lessons/01-design-process-with-ai/materials/design-process-with-ai-practice.md` (Task 4).

---

### Task 1: Đọc hai deck và chốt danh sách slide

**Files:**
- Read: hai deck ở bảng trên, hai outline.
- Create: `/private/tmp/claude-503/s/575039303132/scratchpad/ds-merge/slides/` (bản đọc về, thư mục tạm).

**Interfaces:**
- Produces: bảng ánh xạ `idNguồn -> idĐích` (vd `almost-pasted -> ds-almost-pasted`) và bản `deck.json` đích đã đọc.

- [ ] **Step 1: Đọc deck đích.** `read_shared_artifact` cho slug đích để lấy `project/deck.json` và danh sách file. Ghi lại `order`, `sections`, `faces` và `version` hiện tại.
- [ ] **Step 2: Kiểm tra đụng id.** So `order` của hai deck. Expected: danh sách id trùng, dùng để xác nhận quyết định tiền tố `ds-`.
- [ ] **Step 3: Đọc 30 slide nguồn** bằng `read_file` với `path: project/slides/<id>.html` và `path` đích là thư mục scratchpad ở trên. Expected: 30 file HTML trên đĩa.
- [ ] **Step 4: Dừng và hỏi Winnie** nếu deck đích có `faces` thiếu font mà slide nguồn dùng, hoặc nếu `read_shared_artifact` bị từ chối.

### Task 2: Đổi id và số divider trong bản copy

**Files:**
- Modify: 30 file trong scratchpad `ds-merge/slides/`, đổi tên thành `ds-<id>.html`.

**Interfaces:**
- Consumes: bảng ánh xạ id từ Task 1.
- Produces: 30 file `ds-*.html` sẵn sàng đẩy lên, không còn tham chiếu id cũ.

- [ ] **Step 1: Đổi tên file và mọi tham chiếu id** trong nội dung (thuộc tính `id`, `href="#..."`, `data-*` trỏ sang slide khác) theo bảng ánh xạ. Expected: `grep -rn` từng id cũ trong thư mục không ra kết quả.
- [ ] **Step 2: Đánh số lại divider.** `ds-divider-01` -> 02, `ds-divider-03` -> 03, `ds-divider-04` -> 04 (xem quyết định 4).
- [ ] **Step 3: Kiểm tra giới hạn notes.** Mỗi `<aside>` tối đa 4.000 ký tự. Expected: không file nào vượt.

### Task 3: Đẩy slide và cập nhật `deck.json` của deck đích

**Files:**
- Create (trong deck đích): `project/slides/ds-*.html` x 30.
- Modify (trong deck đích): `project/deck.json`.

**Interfaces:**
- Consumes: 30 file từ Task 2, `version` và `title` của deck đích.
- Produces: deck đích mới có 47 slide (17 + 30) và một phần mới trong `sections`.

- [ ] **Step 1: Sửa `deck.json` bản sao.** Chèn 12 id phần chính (đã bỏ `cover`, `agenda`, `qa`, `end`) vào `order` sau `ai-team` và trước `activity-team`. Nối 17 id Appendix vào cuối `order`. Thêm section `Data Safety` bắt đầu ở `ds-divider-01` và section `Practice` bắt đầu ở `activity-team` (để section 1 cũ không nuốt cả khối Data Safety); Appendix cũ giữ nguyên, Appendix Data Safety nối thẳng sau `folder-company-parts` cùng section Appendix. `faces` của deck đích đã có đủ bốn font (`syne` dùng file `project/ds/...`), không cần thêm. `ds-practice` nằm cuối phần chính, trước slide Activity.
- [ ] **Step 2: Hỏi Winnie xác nhận** trước khi ghi vào deck thuộc org khác. Nêu rõ: sẽ thêm 30 file và sửa `deck.json`, không xoá slide nào.
- [ ] **Step 3: Đẩy bằng `publish_files`** với `mode: "patch"`, `base_version` là version vừa đọc, `shared_live` và `artifact_title` theo `get_artifact`. Gửi 30 file `ds-*.html` và `project/deck.json` trong cùng một lần. Nếu bị từ chối do "You haven't viewed the latest version": đọc lại `deck.json`, sửa lại, đọc `read_shared_artifact` bản không có `path`, rồi gửi ngay.
- [ ] **Step 4: Kiểm tra.** `read_shared_artifact` lại, đếm `order`. Expected: 47 id, không id trùng, `sections` có section Data Safety, mỗi id trong `order` có file tương ứng.

### Task 4: Đồng bộ outline và file practice

**Files:**
- Modify: `lessons/01-design-process-with-ai/materials/design-process-with-ai-session-2-slide-outline.md`
- Modify (nếu cần): `lessons/01-design-process-with-ai/materials/design-process-with-ai-practice.md`

**Interfaces:**
- Consumes: bản `order` đã đẩy ở Task 3.

- [ ] **Step 1: Thêm vào outline** mục `## 2. Data Safety` giữa "What the team needs" và Activity, và các slide Appendix vào cuối. Dùng đúng khối nội dung của outline Data Safety, chỉ đổi tên slide (thêm `ds-`) và số divider. Cập nhật `slide_count: 47` và `last_synced: 2026-12-09`, sửa `duration` nếu Winnie đã chọn cách cắt giờ.
- [ ] **Step 2: Gộp ba câu Q&A** của Data Safety vào speaker notes slide Q&A của outline và của deck.
- [ ] **Step 3: Thêm vào practice Lesson 1** mục "Rà tài khoản và một automation" với nhãn "(Homework)", đúng như slide `ds-practice` trong deck. Nếu Winnie muốn làm trên lớp thì dùng "(In class)". Dừng và hỏi nếu chưa rõ.
- [ ] **Step 4: Chạy lint.** `python3 <skill vi-edit>/scripts/lint_vi.py` trên các file `.md` đã đổi. Expected: không còn ERROR. Báo kết quả lint trong câu trả lời.

### Task 5: Chốt thời lượng và hậu quả với Lesson 7

**Files:** không sửa file; ghi quyết định.

- [ ] **Step 1: Hỏi Winnie** chọn một trong ba cách cho thời lượng (xem "Cảnh báo thời lượng").
- [ ] **Step 2: Hỏi Winnie** Lesson 7 sau khi gộp: đổi thành Lesson 1.3 (đổi `number` trong frontmatter lesson thành `"1.3"`, bỏ khỏi sidebar), giữ trang riêng, hay đưa phần lý thuyết vào trang Lesson 1. Plan này chưa làm bước đó, vì nó đổi lesson file, practice file và deck Data Safety cũ (đang là deck riêng cho Lesson 7).

## Self-Review

- Độ phủ yêu cầu: copy slide Data Safety sang deck buổi 2 (Task 1 đến 3), giữ outline và practice khớp deck (Task 4), thời lượng và số phận Lesson 7 là câu hỏi mở (Task 5).
- Tên nhất quán: tiền tố `ds-`, 30 slide copy, deck đích 47 slide, section `Data Safety`.
- Chưa kiểm chứng: số slide HTML thật của Data Safety (outline ghi 34, `deck.json` liệt kê 35 id, trong đó có `place-data` mà mình chưa đối chiếu với outline), font của deck đích, và deck đích có cho ghi hay không. Task 1 và Task 3 kiểm tra.

## Cập nhật sau khi đọc deck đích (2026-12-09)

Deck đích thật (version `1796736021-5f96`, tên "Lesson 1.2 - AI Agent") có 17 slide, không phải 14 như outline, và id khác outline: `cover, divider-02, workflow-agents, agent-skills-tools, skill-or-agent, first-agent, agent-example, agent-call-example, agent-approval-example, fix-workflow, ai-team, activity-team, practice, qa, takeaway` + Appendix `folder-company, folder-company-parts`. Id đụng nhau với nguồn: `cover`, `divider-02`, `practice`, `qa`. Deck đích dùng design system `winnie-s-teaching-deck-system` (`lists: "css"`), deck nguồn không có design system: Task 1 phải so style của slide nguồn với đích. Outline buổi 2 đang lệch deck thật (14 so với 17 slide); Task 4 sửa phần Data Safety và `slide_count`, rồi báo Winnie phần lệch cũ.

# Practice 6 Board Feedback Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Đặt feedback của từng học viên (ảnh chụp màn hình và sticky note) lên FigJam board "Practice 6 homework", cạnh bài của học viên đó.

**Architecture:** Đọc phần học viên đọc (trên vạch ngang) của report trong `course/classes/<batch>/private/homework/<NN>-<tên>.md`. Mỗi mục feedback thành một sticky ngắn, ảnh của mục đó nằm ngay cạnh. Tất cả nằm trong một section theo tên học viên, đặt cạnh frame bài nộp của bạn đó.

**Tech Stack:** Figma MCP (`get_figjam`, `get_screenshot`, `use_figma`, `upload_assets`), skill `figma:figma-use-figjam`, `curl` để POST ảnh.

**Spec:** Yêu cầu của Winnie trong chat (board: `figma.com/board/Mm9vghSGlC2a7a8OJmoeOV`, node `507:878`). Không có file spec riêng.

## Global Constraints

- Mọi lời gọi `use_figma` truyền `skillNames: "figma-use-figjam"`.
- Chữ trên sticky lấy từ report, không viết thêm ý mới. Không xưng hô, thuật ngữ business, product, design giữ tiếng Anh.
- Không ghi insight ID, quote code, participant code trên sticky. Ảnh dùng bản đã che mã trong `screens/`.
- Không ghi điểm Đạt, Chưa đạt hay kết quả x/y lên board. Chỉ đưa What went well và What needs to improve.
- Mỗi sticky tối đa khoảng 200 ký tự: tiêu đề mục và hai ý quan trọng nhất.
- Chỉ làm cho học viên mà report có `reviewed_by` do mentor điền hoặc mentor nói rõ cứ đặt.
- Chỉ ghi lên board, không sửa hay xoá node có sẵn của học viên.

## Review Focus

- Board đang có nhiều học viên: sticky đặt nhầm cạnh bài của bạn khác. Mong đợi: tên section khớp tên frame của bạn đó.
- Board chung cả lớp thấy: feedback riêng của một bạn hiện cho các bạn khác. Mong đợi: mentor xác nhận trước (mục Task 1).
- Ảnh upload không đặt đúng vị trí hoặc đè lên frame của học viên. Mong đợi: ảnh nằm trong section feedback, không chạm frame bài nộp.
- Chữ tiếng Việt trên sticky bị cắt vì sticky quá nhỏ. Mong đợi: đọc được hết chữ trong ảnh chụp lại.
- Lỗi mạng giữa chừng làm chạy lại bị tạo trùng sticky. Mong đợi: kiểm section đã có trước khi tạo.

---

### Task 1: Đọc board và chốt chỗ đặt

**Files:**
- Read: board qua `get_figjam` và `get_screenshot`

**Interfaces:**
- Produces: `studentFrameId: string` (node ID frame bài nộp của học viên) và `anchor: {x: number, y: number}` (toạ độ trống ngay cạnh frame đó, không đè node nào).

- [ ] **Step 1: Gọi `create_session`** với `fileKey: "Mm9vghSGlC2a7a8OJmoeOV"` và mô tả việc cần làm. Lần chạy đầu tiên bị `net::ERR_QUIC_PROTOCOL_ERROR`; thử lại, nếu vẫn lỗi thì dừng và báo mentor.
- [ ] **Step 2: Gọi `get_figjam`** với `nodeId: "507:878"`, `includeImagesOfNodes: false`. Tìm frame hoặc section có tên học viên. Ghi lại ID của nó và các node nằm cạnh để chọn `anchor` trống.
- [ ] **Step 3: Gọi `get_screenshot`** của node đó để xem bố cục. Chạy: kết quả là ảnh thấy được frame học viên và khoảng trống bên cạnh.
- [ ] **Step 4: Hỏi mentor** nếu học viên chưa có frame trên board, hoặc nếu board là board chung cả lớp thấy: feedback này có để công khai không.

### Task 2: Chuẩn bị nội dung sticky và ảnh

**Files:**
- Read: `course/classes/<batch>/private/homework/<NN>-<tên>.md` (phần trên vạch ngang)
- Read: ảnh trong `course/classes/<batch>/private/homework/screens/` mà report dẫn tới

**Interfaces:**
- Consumes: `studentFrameId`, `anchor` từ Task 1.
- Produces: danh sách `items: {kind: "well" | "improve", title: string, text: string, imagePath: string}[]`, theo đúng thứ tự trong report.

- [ ] **Step 1:** Với mỗi mục `###` trong What went well và What needs to improve, lập một phần tử `items`. `title` là tên mục. `text` là hai ý quan trọng nhất, rút gọn từ bullet gốc, không đổi nghĩa.
- [ ] **Step 2:** `imagePath` là ảnh đầu tiên trong mục đó. Mục nào không có ảnh thì bỏ trường này.
- [ ] **Step 3: Chạy lint** `python3 <skills>/vi-edit/scripts/lint_vi.py` trên file tạm chứa toàn bộ `title` và `text`. Kết quả mong đợi: `0 lỗi (ERROR)`.
- [ ] **Step 4:** Mở từng ảnh bằng Read, xác nhận không còn mã insight, quote hay participant.

### Task 3: Tạo section, sticky và ảnh

**Files:**
- Modify: board `Mm9vghSGlC2a7a8OJmoeOV` (chỉ thêm node mới)

**Interfaces:**
- Consumes: `items`, `anchor`.
- Produces: `sectionId: string` của section `Feedback · <tên học viên>`.

- [ ] **Step 1: Kiểm trùng.** Gọi `use_figma` trả về tên mọi section trên trang. Nếu đã có `Feedback · <tên>` thì dừng và hỏi mentor, không tạo thêm.
- [ ] **Step 2: Tạo section** `Feedback · <tên>` tại `anchor`, rộng đủ hai cột (sticky bên trái, ảnh bên phải), cao đủ cho `items.length` hàng. Làm theo `create-section.md` và `position-figjam-nodes.md` của skill. Trả về `sectionId`.
- [ ] **Step 3: Tạo sticky** trong section, mỗi `item` một sticky, một hàng một mục, theo thứ tự report. Màu theo `figjam-colors.md`: xanh lá cho `well`, hồng hoặc cam cho `improve`. Nạp font từ `node.text.fontName` trước khi ghi chữ.
- [ ] **Step 4: Upload ảnh.** Gọi `upload_assets` với `count` bằng số ảnh, rồi `curl -X POST --data-binary @<imagePath> -H "Content-Type: image/png" <uploadUrl>` cho từng URL. Dùng `nodeIds` nếu cần gắn vào node có sẵn, nếu không thì đưa từng ảnh vào section bằng `use_figma`, đặt cạnh sticky của nó.

### Task 4: Kiểm lại trên board

**Interfaces:**
- Consumes: `sectionId`, `studentFrameId`.

- [ ] **Step 1: Gọi `get_screenshot`** của `sectionId` với `maxDimension: 2048`. Mong đợi: số sticky bằng `items.length`, mỗi ảnh cạnh đúng sticky, chữ không bị cắt.
- [ ] **Step 2: Gọi `get_screenshot`** của `studentFrameId`. Mong đợi: frame bài nộp không bị đè hay dời.
- [ ] **Step 3: Báo mentor** link tới section và nói rõ điều chưa kiểm được. Không commit gì (ảnh và report nằm trong thư mục `private/` bị gitignore).

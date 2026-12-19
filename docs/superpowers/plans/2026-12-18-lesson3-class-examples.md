# Lesson 3: Ví dụ từ buổi học vào lesson và outline Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thêm bốn ví dụ lấy từ buổi học Lesson 3 vào lesson và speaker notes của outline, để học viên đọc lại hiểu rõ hơn.

**Architecture:** Mỗi ví dụ là một đoạn ngắn gắn vào đúng mục đã có khái niệm đó, ghi rõ là "ví dụ từ lớp", ẩn danh người nói. Không thêm khái niệm hay slide mới. Hai file sửa: lesson và outline. Deck, practice không đụng.

**Tech Stack:** Markdown, `lint_vi.py` của skill `vi-edit`.

**Spec:** Chat ngày 2026-12-17 (`/Users/winnie.nguyen/Downloads/GMT20261217-121620_RecordingnewChat.txt`) và ba câu trả lời của Winnie ngày 2026-12-18: sửa cả lesson và outline; ẩn danh người nói; bốn ví dụ (context library, ba loại context, Trigger và assumption, đừng hỏi thẳng research question và AI đóng vai user).

## Global Constraints

- Tiếng Việt qua chuỗi `vi-edit`; "chúng ta" cho nhóm, "bạn" cho học viên; không dùng "nối"; không tên công cụ AI cụ thể.
- Ẩn danh: không ghi tên người, tên công ty, tên tool nội bộ trong chat. Viết "một học viên", "người dẫn buổi".
- Giữ nguyên ý người nói; không thêm số liệu, nguồn hay kết luận chat không có. Ví dụ chưa kiểm chứng thì nói là ý kiến trong buổi học.
- Mỗi ví dụ đứng sau khái niệm đã có, đánh dấu "Ví dụ từ lớp".
- Chỉ sửa lesson và outline Lesson 3. Nhắc một dòng deck và practice đang lệch. Không commit khi chưa được yêu cầu.

## Review Focus

- Ví dụ lấy lời người nói nhưng gán sai ý (ví dụ biến "AI đóng vai user để pilot thì hợp lý" thành "nên dùng AI thay phỏng vấn"): đọc lại câu gốc, giữ cả vế phản biện.
- Lộ danh tính qua chi tiết (tên công ty cũ, "tool nội bộ", số năm làm agency): bỏ chi tiết đó.
- Ví dụ lặp lại ý đã có và làm lesson dài ra: mỗi ví dụ tối đa 3 đến 4 câu.
- Lesson và outline lệch nhau về chữ: outline chép từ lesson, cùng thuật ngữ.
- Chat có chỗ đùa, than phiền, link form: không đưa vào.

---

### Task 1: Thêm bốn ví dụ vào lesson

**Files:**
- Modify: `lessons/03-discover-the-problem/materials/discover-the-problem-lesson.md`

**Interfaces:**
- Produces: bốn đoạn "Ví dụ từ lớp" mà Task 2 chép sang outline.

- [ ] **Step 1: Context library (mục 1.3, quanh dòng 69-84).** Sau đoạn định nghĩa context library, thêm ví dụ: mở chat mới mỗi lần giống làm việc với một freelancer mới mỗi ngày, có context library thì AI giống một nhân viên có trí nhớ về doanh nghiệp để tiếp tục ra quyết định; setup context library giống chuẩn bị onboarding cho nhân viên mới. Thêm ví dụ nguồn context học viên kể: wiki mô tả tính năng trong Google Drive, biên bản họp, số liệu và event log do PO nhập. Nêu một ý bổ sung: context library cũng giúp bàn giao việc khi đổi người.
- [ ] **Step 2: Ba loại context (mục tài liệu có sẵn, trước 1.3).** Thêm ví dụ một học viên trả lời "mở project mới thì cần context gì": (1) target, goal, brief từ cấp trên; (2) product audit: tính năng mới hay cải tiến tính năng cũ, event log, metrics và xu hướng thay đổi; (3) competitor analysis, nhập tay hoặc brainstorm với team. Ghi rõ đây là câu trả lời của một học viên, không phải danh sách chuẩn.
- [ ] **Step 3: Trigger và assumption (đoạn "Assumption đến từ đâu", dòng 146).** Thêm ví dụ: một công ty gọi điểm bắt đầu của brief là Trigger, có thể là quan sát, mẫu thông tin, niềm tin, mong muốn hay vấn đề; từ Trigger mới làm rõ đâu là assumption. Ví dụ Trigger hay gặp trong lớp: câu hỏi bất ngờ của cấp trên hoặc câu "đang ở đâu trên roadmap". Không ghi tên công ty.
- [ ] **Step 4: Research question và AI đóng vai user (mục 2.4 và đoạn "AI không đóng vai user", dòng 130 và 349).** Thêm hai ví dụ ngắn: (a) không hỏi thẳng research question, vì người dùng khó trả lời câu đã đúc kết cao và có thể giấu điều nhạy cảm; hỏi sự kiện và hành vi trong quá khứ rồi chúng ta tự đúc kết, kiểu hỏi "ngày đó bạn đã làm gì" thay vì "bạn có làm điều đó không"; (b) trong lớp có người hỏi phỏng vấn AI thay người thật được không; ý kiến của người dẫn buổi là cách này cho insight "trung bình", trong khi giá trị thường nằm ở insight riêng; một học viên đề xuất dùng AI để ước lượng thời gian phỏng vấn (pilot) thì hợp lý hơn. Giữ cả hai vế.
- [ ] **Step 5: Kiểm.** Chạy `grep -n -i "Ví dụ từ lớp" discover-the-problem-lesson.md`. Expected: ít nhất bốn dòng. Chạy `grep -n -i "tracey\|giang\|quoc huy\|chu \|dương\|đáp-ni" discover-the-problem-lesson.md`. Expected: không có dòng nào thuộc phần mới.

### Task 2: Chép sang speaker notes của outline

**Files:**
- Modify: `lessons/03-discover-the-problem/materials/discover-the-problem-slide-outline.md` (entry `What is the context library for` ~dòng 207, `Build the context library` ~229, `Where assumptions come from` ~708, `What is a research question` ~990 và `AI prepares, people answer` ~552)

**Interfaces:**
- Consumes: bốn đoạn của Task 1.

- [ ] **Step 1:** Trong Speaker notes của từng entry trên, thêm một bullet "Ví dụ từ lớp: ..." viết thành lời nói (câu đủ chủ vị, "chúng ta"), cùng ý và cùng thuật ngữ với lesson. Ví dụ ba loại context thuộc entry `Context comes in many formats` (~184).
- [ ] **Step 2:** Không đổi On-slide, Title, `slide_count`, `last_synced`. Đây chỉ là notes, deck chưa có.
- [ ] **Step 3: Kiểm.** `grep -n "Ví dụ từ lớp" discover-the-problem-slide-outline.md` Expected: năm dòng, mỗi dòng trong entry đúng như danh sách ở Files.

### Task 3: Lint và báo cáo

- [ ] **Step 1:** Chạy chuỗi `vi-edit` trên các đoạn mới, rồi:

```bash
python3 /Users/winnie.nguyen/Developer/skills/plugins/vietnamese-writing/skills/vi-edit/scripts/lint_vi.py lessons/03-discover-the-problem/materials/discover-the-problem-lesson.md lessons/03-discover-the-problem/materials/discover-the-problem-slide-outline.md
```

Expected: không ERROR mới trong các đoạn thêm (ERROR cũ ghi rõ là có từ trước).

- [ ] **Step 2:** Báo cáo cho Winnie: ví dụ nào đã thêm vào mục nào, chỗ chưa chắc về ý người nói, và deck, practice Lesson 3 chưa có các ví dụ này.

# Lesson 4: Principles khi công ty chưa có Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lesson 4 trả lời được câu "công ty chưa có principles thì định nghĩa principles cho product thế nào, và có nên rút từ những gì đã biết không", bằng một mục mới trong 2.2 có nguồn.

**Architecture:** Research trước (ghi vào `docs/research/reference/`), rồi mở rộng mục 2.2 của lesson với một đường đi theo ba nguồn (evidence đã có, business, phương pháp có sẵn) và hai nhánh theo tình huống (công ty đã có principles thì dùng; chưa có thì viết bản nháp gắn mức chắc chắn). Chỉ sửa lesson. Deck, outline và practice chưa đụng.

**Tech Stack:** Markdown, `scripts/lint_vi.py` của skill `vi-edit`.

**Spec:** Câu hỏi của Winnie ngày 2026-12-17 và ba câu trả lời: (1) mở rộng mục 2.2 trong lesson; (2) nguồn gồm evidence đã có, business (mission, brand value, PRD), phương pháp có sẵn; (3) rủi ro evidence sớm xử lý "cả hai, tuỳ project".

## Global Constraints

- Tiếng Việt qua chuỗi `vi-edit`; xưng hô "chúng ta" cho nhóm, "bạn" cho học viên; không dùng "nối".
- Không tên công cụ AI cụ thể (dùng "công cụ AI"), trừ tên nguồn trích.
- Giữ nguyên số liệu, nguồn, ID, tên file, `[to confirm]`; mọi nguồn mới ghi mức chắc chắn (có nghiên cứu đo / practitioner / chưa có cơ sở).
- Lớp có designer và product: ví dụ trung lập vai. Ví dụ chạy xuyên khoá là Delivery App (app giao đồ ăn).
- Không đồng bộ outline, deck, practice; cuối task nhắc một dòng file nào đang lệch.
- Không commit khi chưa được yêu cầu.

## Review Focus

- Principle rút từ một hoặc hai phỏng vấn bị coi là chắc: lesson phải nói rõ mức "draft, assumed" và khi nào sửa.
- Công ty đã có principles nhưng mâu thuẫn với evidence: lesson nói giữ cả hai, ghi chỗ lệch, không tự thay.
- Principle viết thành khẩu hiệu ("đơn giản, dễ dùng"): phải qua bốn tiêu chí của 2.2 (đảo ngược được một quyết định, có thứ tự ưu tiên, kiểm chứng được).
- Bảng theme ở 2.1 bị chép lại nguyên: lesson phải nhắc "dùng để học cách viết, không chép".
- Nguồn đọc qua kết quả tìm kiếm chưa mở bản gốc: phải ghi như vậy trong "Giới hạn".

---

### Task 1: Research ba nguồn viết principles

**Files:**
- Create: `docs/research/reference/principles-from-scratch.md`

**Interfaces:**
- Produces: bảng "nguồn → cách rút principle → ví dụ → mức chắc chắn → link" mà Task 2 trích.

- [ ] **Step 1:** Tìm và đọc bản gốc (không chỉ kết quả tìm kiếm) cho ba nhóm: (a) rút principle từ research và quyết định đã có (ví dụ hướng dẫn của 18F, GOV.UK design principles, bài practitioner về design principles workshop); (b) rút từ business (mission, brand value, PRD) và cách ghi `assumed`; (c) phương pháp có sẵn (design principles workshop, từ pain point hoặc quyết định đã đưa ra). Mỗi nguồn ghi: URL, tác giả, loại (nghiên cứu / hướng dẫn tổ chức / practitioner), ngày truy cập.
- [ ] **Step 2:** Viết file research, mỗi mục một bảng nguồn và hai đến ba câu kết luận cho Winnie. Mục cuối "Chưa có cơ sở": liệt kê chỗ không tìm thấy nguồn đo (ví dụ chất lượng principle do AI soạn từ evidence).
- [ ] **Step 3:** Mở từng link trong bảng, xác nhận trang tồn tại và nội dung khớp điều ghi. Link nào không mở được thì xoá khỏi bảng.

### Task 2: Mở rộng mục 2.2 của lesson

**Files:**
- Modify: `lessons/04-ingest-data/materials/ingest-data-lesson.md` (mục 2.2, quanh dòng 127-145; mục "Giới hạn của bài học")

**Interfaces:**
- Consumes: bảng nguồn của Task 1.

- [ ] **Step 1:** Sau đoạn bốn tiêu chí của 2.2, thêm mục con "Công ty chưa có principles thì bắt đầu từ đâu" gồm: (1) hỏi trước, công ty đã có principles hoặc brand value nào chưa, có thì dùng làm đầu vào; (2) chưa có thì rút bản nháp từ ba nguồn (evidence đã có, business, phương pháp có sẵn), mỗi nguồn một đến hai câu kèm ví dụ Delivery App; (3) gắn mức chắc chắn cho từng principle (`draft, assumed` hoặc có evidence) và hẹn sửa lại sau synthesis.
- [ ] **Step 2:** Thêm bảng ngắn "nguồn → rút được gì → rủi ro" (ba dòng), mỗi dòng có link nguồn từ Task 1 và mức cơ sở theo kiểu đang dùng trong lesson.
- [ ] **Step 3:** Thêm vào "Giới hạn của bài học" một dòng: cách rút principle từ evidence là cách làm của khoá, chưa thử với lớp thật, kèm nguồn nào mới đọc qua kết quả tìm kiếm.

### Task 3: Lint và báo cáo

- [ ] **Step 1:** Chạy chuỗi `vi-edit` trên các đoạn mới, rồi:

```bash
python3 /Users/winnie.nguyen/Developer/skills/plugins/vietnamese-writing/skills/vi-edit/scripts/lint_vi.py lessons/04-ingest-data/materials/ingest-data-lesson.md
```

Expected: 0 ERROR mới (ERROR cũ nếu có thì ghi rõ là có từ trước).

- [ ] **Step 2:** Báo cáo cho Winnie: nguồn dùng, chỗ chưa chắc, và `ingest-data-slide-outline.md`, `ingest-data-slides.mdx`, practice đang lệch với lesson.

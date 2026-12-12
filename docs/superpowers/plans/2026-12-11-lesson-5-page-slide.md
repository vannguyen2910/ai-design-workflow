# Lesson 5: slide "What is a page?" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thêm bậc "page" ngay sau template, để học viên thấy đường đi trọn vẹn: token → component → template → page.

**Architecture:** Một slide mới `page-what` dùng cùng khuôn với `template-what` (chữ bên trái, hai màn bên phải: khung trống và trang thật). Slide outline và lesson sửa theo trong cùng lượt. Page **không** phải layer thứ tư của design system: nó là template đã có nội dung thật.

**Tech Stack:** Artifact Slides (HTML), Markdown, `lint_vi.py`, Chrome headless để xem render.

**Spec:** yêu cầu của Winnie ngày 2026-12-11: "Sau template bạn cho tôi thêm nội dung về page được không, tôi thấy nó chưa được hoàn thiện".

## Global Constraints

- Chữ trên slide tiếng Anh; speaker notes và lesson tiếng Việt, xưng "chúng ta" và "bạn", qua `vietnamese-writing:vi-edit`.
- "Design Pattern gồm ba layer" giữ nguyên ở mọi chỗ.
- Chữ nhỏ nhất 24px, nền trắng, không ghi thời lượng, không tên công cụ AI.
- Deck, outline, lesson khớp nhau. Không commit khi Winnie chưa yêu cầu.
- Đọc bản deck mới nhất ngay trước khi publish; `shared_live: already_open_to_outside_guests`.

## Review Focus

- Học viên tưởng page là layer thứ tư: chữ trên slide và notes phải nói rõ là không.
- Khung trống không khớp vị trí với trang thật: các khối xám phải thẳng hàng với khối tương ứng trong ảnh.
- Notes của `template-what` đã có câu "trang là template đã có nội dung thật": rút câu đó khỏi template, chuyển sang page, không nói hai lần.
- Chữ trong ảnh quá nhỏ khi chiếu: bullet phải tự đủ nghĩa, không cần đọc chữ trong ảnh.
- Số slide trong outline lệch sau khi chèn.

---

### Task 1: Slide `page-what`

**Files:**
- Create: artifact `project/slides/page-what.html`
- Modify: artifact `project/deck.json` (chèn `"page-what"` ngay sau `"template-what"`), `project/slides/template-what.html` (notes)

**Interfaces:**
- Consumes: khuôn lưới của `template-what`; ảnh `/_blob/b8fa0a0aa5036a32d63f4ca4a099e4aa` (`assets/grab/06-search-results.jpg`, 323x700).
- Produces: id `page-what` và đoạn chữ dưới đây, Task 2 chép nguyên văn.

Nội dung:

- Kicker: `Definition`
- Title: `What is a *page*?`
- Bullets:
  1. `A template filled with real content`
  2. `Not a fourth layer: it is where the three layers are tested`
  3. `Real content breaks things: long names, missing photos, no results`
  4. `When a page breaks, fix the layer below, then the page`
- Bên phải: hai khung 323x700. Trái nhãn `Template`: khối xám đúng vị trí thanh tìm, hàng bộ lọc, ảnh quán, ba ô món. Phải nhãn `Page`: ảnh 06.
- Chú thích: `Same layout, now with real names and prices`
- Notes:
  - Bên trái là template: ô tìm, bộ lọc, khối quán, tất cả còn trống. Bên phải là page: cùng bố cục đó, nhưng có tên quán, giá và ưu đãi thật.
  - Page không phải layer thứ tư. Chúng ta không dựng thêm gì mới, page là chỗ để thử ba layer với nội dung thật.
  - Nội dung thật hay làm vỡ giao diện: tên quán dài quá bị cắt, quán chưa có ảnh, tìm không ra kết quả nào. Ở màn bên phải, tên quán đã bị cắt bằng dấu ba chấm.
  - Page vỡ thì sửa ở layer bên dưới, rồi mới dựng lại page. Sửa riêng một page thì page khác vẫn lỗi.
  - Câu hỏi cho lớp: Nội dung thật nào trong product của bạn hay làm vỡ layout?

- [ ] Đọc deck bản mới nhất, viết `page-what.html`, bỏ câu "trang là template đã có nội dung thật" trong notes `template-what`.
- [ ] Render bằng Chrome headless. Expected: hai khung thẳng hàng, khối xám khớp ảnh, không tràn.
- [ ] Publish ba file. Expected: có version mới, order 61 slide.

### Task 2: Outline và lesson

**Files:**
- Modify: `lessons/05-ai-prototyping/materials/ai-prototyping-slide-outline.md`
- Modify: `lessons/05-ai-prototyping/materials/ai-prototyping-lesson.md` (mục 2.2, ngay sau đoạn định nghĩa template và shell)

**Interfaces:**
- Consumes: chữ của Task 1.

Đoạn thêm vào lesson:

> **Page** là template đã có nội dung thật. Nó không phải layer thứ tư, mà là chỗ thử ba layer: tên dài, thiếu ảnh hay không có kết quả sẽ cho thấy layer nào chưa chịu được. Khi page vỡ, bạn sửa ở layer bên dưới rồi dựng lại page.

- [ ] Chèn block `DIAGRAM · What is a page?` sau block template, đánh lại số các slide phía sau, `slide_count: 61`, sửa notes template như Task 1.
- [ ] Thêm đoạn trên vào lesson; grep "slide [0-9]" trong hai file và sửa tham chiếu bị lệch.
- [ ] Chạy `lint_vi.py` trên hai file. Expected: không quá 4 ERROR có sẵn, không ERROR mới.

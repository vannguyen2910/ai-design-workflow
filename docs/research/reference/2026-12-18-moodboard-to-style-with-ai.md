---
status: private working notes
date: 2026-12-18
topic: Từ moodboard đến 2 đến 3 bản style của một màn concept, làm với AI
used_by: lessons/08-visual-direction
extends: docs/research/reference/2026-12-12-visual-concept-ideation-with-ai.md
---

## Yêu cầu đã chốt với Winnie

- Làm kỹ hơn ở Lesson 8, không chuyển moodboard sang Lesson 7.
- Còn thiếu: apply style lên concept, workflow AI cụ thể, lý thuyết về style, case thật.
- Trên lớp: mỗi học viên ra 2 đến 3 bản style của một màn, AI dựng màn HTML.
- Thứ tự: board, thử style, rồi mới chốt và viết visual direction.
- 5 đến 7 key screens giữ làm homework. Ví dụ demo: Urban Farming.

## Claim mới

| # | Claim | Nguồn | Tier | Status |
|---|---|---|---|---|
| S1 | Style tile gồm font, màu và mẫu style UI; chi tiết hơn mood board, ít hơn mockup | [Samantha Warren, A List Apart, 2012](https://alistapart.com/article/style-tiles-and-how-they-work/) | secondary | đã xác minh |
| S2 | Ví dụ Washington Examiner: 3 tile, stakeholder trộn yếu tố của cả ba, tile thứ 4 được duyệt. Tác giả cảnh báo đưa nhiều comp đầy đủ dễ ra "Frankencomp" | như trên (một dự án, không phải nghiên cứu) | secondary | đã xác minh |
| S3 | So 2 đến 3 biến thể: khác biệt phải rõ với người không làm thiết kế, mỗi biến thể đổi ít yếu tố, đảo thứ tự khi cho xem | [Megan Chan, NN/g, Testing Visual Design, 2024](https://www.nngroup.com/articles/testing-visual-design/) | primary | đã xác minh |
| S4 | Test 5 giây đủ để có ấn tượng về style, không đủ để đọc chữ; phản ứng có thể thu bằng hỏi mở, chọn từ hoặc chấm 3 đến 5 nét thương hiệu | như trên | primary | đã xác minh |
| S5 | Mẫu prompt: "tạo N biến thể của [thành phần], giữ đúng brand, dựng trên một trang preview để so". Case có 14 biến thể, bản đơn giản thắng; 4 trong 5 bản đầu lỗi crop ảnh | [DesignKey, Claude Code for designers, phần 2, 2026](https://www.designkey.studio/guides/claude-code-for-designers/part-2-generating-variations) | lead (vendor) | đã xác minh |
| S6 | Cho model nêu 3 phương án theme rồi mới chọn để sinh code làm kết quả đa dạng hơn (similarity của screenshot giảm 0,68 xuống 0,54, 168 prompt, giám khảo là LLM) | [Vibe design agents, arXiv 2609.15078](https://arxiv.org/abs/2609.15078) | primary, preprint | đã xác minh |
| S7 | Làm nhiều bản song song trước khi nhận feedback cho kết quả tốt hơn làm tuần tự (thí nghiệm quảng cáo web) | [Dow và cộng sự, 2010](https://hci.stanford.edu/publications/2010/parallel-prototyping/ParallelPrototyping2010-submitted.pdf) | primary | chưa xác minh (PDF không đọc được, chỉ có tóm tắt từ tìm kiếm) `[to confirm]` |
| S8 | UI do LLM dựng mà không ràng buộc hay rơi về một kiểu mặc định giống nhau | nhiều blog 2026 | lead | chưa xác minh `[to confirm]` |

## Suy luận cho bài học (chưa có nghiên cứu đo)

1. Giữ cố định màn hình, nội dung và layout; chỉ đổi style. Nhờ vậy người xem so style, không so ý tưởng (từ S3).
2. Mỗi bản style gắn với một nhóm từ mood trên board, không để AI tự chọn (từ S6, S8).
3. Chọn bằng từ mood: cho người khác xem 5 giây, hỏi từ nào đến đầu tiên, so với từ mood đã viết (từ S4).
4. Chốt một bản; muốn lấy yếu tố của bản khác thì ghi lý do, tránh trộn hết (từ S2).

## Chưa tìm được

- Chưa có case nào đúng chuỗi moodboard đến nhiều bản style của một màn.
- Element collage của Dan Mall: link đã hỏng (404), chưa đưa vào bài.

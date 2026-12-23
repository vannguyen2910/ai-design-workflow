---
status: private working notes
date: 2026-12-23
topic: Lỗi hay gặp khi dùng AI để audit, kiểm accessibility và test (Lesson 11)
---

# Lỗi hay gặp khi dùng AI ở Lesson 11

## Độ tin cậy của file này

Mạng của session chặn arxiv.org, nngroup.com, dl.acm.org và journals.plos.org. Mọi nguồn mới dưới đây **mới đọc qua tóm tắt của công cụ tìm kiếm, chưa mở bài gốc**. Kiểm bài gốc trước khi đưa số lên slide.

Chữ tiếng Việt trong file chưa qua `vi-edit` và chưa chạy `lint_vi.py` vì plugin `vietnamese-writing` không có trong session.

## Lỗi và bằng chứng

Cột "Lesson" cho biết Lesson 11 đã nói tới chưa.

| # | Lỗi | Bằng chứng | Độ chắc | Lesson | Nguồn |
|---|---|---|---|---|---|
| 1 | Tin mọi finding của AI | GPT-4o: 27 trong 68 finding (sau khi bỏ trùng) bài báo tính là false positive, họ ghi 24,3% `[to confirm]` phép chia | Một hệ thống, 20 ảnh | Đã có (mục 2.7, Common mistakes) | S1 |
| 2 | Tưởng AI đã thấy hết | Cùng bài: chỉ trùng 14 trong 66 vấn đề của ba chuyên gia (21,2%) | Như trên | Mục 2.7, chưa có trong Common mistakes | S1 |
| 3 | Đếm số dòng rồi tưởng là nhiều vấn đề | Cùng bài: 43 trong 111 finding bị trùng | Như trên | **Chưa có** | S1 |
| 4 | Kết luận về tương tác từ ảnh tĩnh | Cùng bài: một nhóm false positive là "đoán" điều không thấy được từ screenshot | Như trên | Mới nói "ghi unknown", **chưa nêu thành lỗi** | S1 |
| 5 | Nhận finding chung chung, không kiểm được | Cùng bài: nhóm false positive "quá chung" | Như trên | Đã có | S1 |
| 6 | Lấy severity của AI làm điểm cuối | Một nghiên cứu GenderMag: agent chấm cao hơn người. Chạy thử của chương trình: chấm lệch ở ba vấn đề, trong đó một vấn đề bị chấm thấp | Hai tín hiệu ngược chiều nhau, chỉ nói được là "lệch" | Mục 2.4, chưa có trong Common mistakes | S2 |
| 7 | Prototype chạy đúng nên coi là accessible | 90 website do coding agent dựng: không site nào hết lỗi; 80 site đạt điểm chức năng tối đa; tương phản (1.4.3) fail ở cả 90 site baseline | Preprint | **Chưa có** | S3 |
| 8 | Thêm câu "làm cho accessible" là xong | Cùng bài: thêm Skill accessibility cải thiện điểm nhưng không site nào hết lỗi | Preprint | **Chưa có** | S3 |
| 9 | Công cụ tự động pass nên nội dung đúng | 300 UI, 541 lỗi ngữ nghĩa; ví dụ `alt="image"` qua được kiểm tự động | Chỉ đọc tóm tắt | **Chưa có** | S4 |
| 10 | Để AI đóng vai người dùng | NN/g: người dùng giả khen mọi concept, câu trả lời nông | Bài thực nghiệm của NN/g | Đã có (mục 4.5) | S5 |
| 11 | Chép lời trích của AI vào report mà không mở transcript | Copilot: hơn nửa số trích dẫn bị sửa hoặc bịa. Một nghiên cứu khác: model bịa trích dẫn kèm số trang, số dòng | Dữ liệu phỏng vấn, không phải usability test | Một phần (transcript rules, bước 4) | S6, S7 |
| 12 | Dùng nguyên task AI viết | Task do LLM viết dùng được để brainstorm, chưa dùng được cho test cuối; có task mơ hồ, giống kể tình huống hơn là việc cần làm | Nghiên cứu nhỏ, thăm dò | Một phần (mục 4.4, câu dẫn dắt) | S8, S9 |
| 13 | Phân tích buổi test chỉ từ transcript | NN/g 2023 | Mốc thời điểm | Đã có (mục 4.6) | S10 |

## Ảnh ví dụ

Ảnh trong `lessons/11-test-with-real-users/assets/ai-mistakes/`, lấy từ Google Drive (folder `learning`, riêng ảnh audit tool là `ux-audit.png`).

**Chưa biết** prototype Urban Farm có phải do AI dựng không, và các finding trong tên file do ai tìm ra. Chưa xác nhận thì không gọi đây là "lỗi của AI".

| Ảnh | Thấy được trên ảnh | Gợi ý dùng cho |
|---|---|---|
| `urban-farm-product.png` | Tên là Golden Potatoes nhưng ảnh không thấy khoai tây; nút ghi "+ €10,00 extra" mà màn không giải thích | Lỗi nội dung; câu hỏi cho audit |
| `urban-farm-cart.png` | Giỏ ghi €20,00, không nhắc khoản extra | Kiểm nhất quán giữa hai màn |
| `urban-farm-checkout.png` và `urban-farm-order-placed.png` | Ngày lấy hàng là 19 July ở màn checkout, 20 July ở màn đặt xong | Lỗi 4: audit từng màn riêng sẽ không thấy (suy luận) |
| `urban-farm-home.png` | Màn chọn gói; nút "Start weekly bag" bị thanh tab che một phần | Lỗi layout |
| `travel-buddy-audit-tool-onboarding.png` | Audit tool, màn onboarding | Ví dụ công cụ audit |

Hai tên file gốc nói điều ảnh không cho thấy: `finding1_empty_signup_succeeds` (ảnh không có form đăng ký) và `finding2_4_..._blank_card` (không thấy card trống).

## Nguồn

Tìm ngày 2026-12-23.

| ID | URL |
|---|---|
| S1 | https://arxiv.org/abs/2506.16345 |
| S2 | https://doi.org/10.1145/3801978 (chưa chắc đúng bài cho ý severity, `[to confirm]`) |
| S3 | https://arxiv.org/abs/2611.29822 |
| S4 | https://dl.acm.org/doi/10.1145/3772363.3799364 |
| S5 | https://www.nngroup.com/articles/synthetic-users/ |
| S6 | https://journals.plos.org/plosone/article/file?type=printable&id=10.1371%2Fjournal.pone.0330217 |
| S7 | https://journals.sagepub.com/doi/10.1177/10497323251365211 |
| S8 | https://dl.acm.org/doi/10.1145/3708557.3716341 |
| S9 | https://doi.org/10.1080/10447318.2026.2714305 |
| S10 | https://www.nngroup.com/articles/ai-powered-tools-limitations/ |

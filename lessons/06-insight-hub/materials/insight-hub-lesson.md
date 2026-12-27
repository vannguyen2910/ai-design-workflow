---
title: "Insight Hub"
summary: "Đưa insight đã kiểm tra vào một hub cho cả team, rồi biết khi nào dùng và khi nào không dùng AI cho research."
subtitle: "Put checked insights into a hub the whole team can search, then decide when to use AI in research and when to leave it out"
type: lesson
program: ai-design-workflow
tags: [define, insight-hub, evidence, ai-workflow]
level: intermediate
duration: "90 min"
date: 2026-12-13
draft: true
previous-session: "Insights, Persona & Opportunity"
next-session: "Explore Ideas"
---
Buổi này đầu giờ chữa bài về nhà của [Lesson 5](../../05-research-you-can-trust/materials/research-you-can-trust-lesson.md). Sau đó bạn dựng persona, journey map và opportunity map trên lớp từ chính insight của mình ([bài practice](insight-hub-practice.md)), rồi học cách lưu insight vào insight hub (mục 1). Mục 2 là bốn câu hỏi về giới hạn của AI trong research, để bạn đọc thêm. Bạn dựng hub của mình ở nhà.

## Nội dung buổi học

1. Insight hub
2. Bốn câu hỏi về giới hạn của AI trong research

## Sau buổi học, bạn có thể

1. Dựng persona, journey map và opportunity map từ insight của mình, mỗi dòng dẫn về insight ID
2. Dựng một insight hub cho cả team từ các insight đã kiểm tra và opportunity trong map, có tìm và lọc, và tìm trong hub trước khi hỏi lại
3. Quyết định khi nào dùng và khi nào bỏ AI cho một bộ dữ liệu

---

## 1. Insight hub

Insight hub là một phần của One shared brain của project (thư mục `insights/`), không phải một công cụ riêng. Tuỳ công ty, nó còn có tên là Research repository hay research hub.

| | |
|---|---|
| **What** | Nơi lưu các insight đã kiểm tra, mỗi insight có ID, evidence, ngày và tag |
| **Why** | Tránh làm lại research cho cùng một câu hỏi, giữ insight khi người thay đổi, và nối insight với các quyết định về sau |
| **When** | Đóng góp sau khi insight đã qua kiểm tra; tìm trong hub trước khi lên kế hoạch research mới |
| **How with AI** | AI giúp tìm entry liên quan, gợi ý tag, và thêm hoặc gộp card theo rule bạn viết. Chỉ được trích entry có ID |
| **AI không làm** | Đưa insight chưa qua Challenge vào hub, hoặc tự quyết khi insight mâu thuẫn |

**Ví dụ trên lớp.** Có bốn ảnh. Bạn không cần hiểu project trong ảnh, chỉ cần nhìn cách sắp xếp.

1. **Research hub trên Dovetail** (credit: Winnie @ Go1, Research Hub in Dovetail): mỗi card là một câu khách nói nguyên văn, kèm người nói và ngày. Mỗi cột là một điều khách muốn làm. Cột nhiều card nhất cho biết khách nhắc tới chuyện gì nhiều nhất, chưa nói được vấn đề nặng đến đâu.
2. **Bảng Insights trong mẫu UX Research Hub của Notion:** mỗi insight là một dòng có confidence, ngày, impact, severity và study nguồn. Mọi ô đều do người nhập tay, không có gì kiểm tra insight có quote đỡ phía sau.
3. **Trang Insights của một hub mẫu:** mỗi insight là một file, tìm được theo ID hoặc tên, xem theo Cards, Tree hoặc Matrix, và lọc theo severity.
4. **Một card khi mở ra:** bảng thông tin để lọc và xếp hạng, phần Insight ghi cả điều chưa biết, và bảng Sources có mã nguồn, loại nguồn, câu trích nguyên văn và điều câu đó chứng minh.

**Nhiều đợt research, một hub.** Một project thường có nhiều đợt research. Mỗi đợt có folder và mã riêng (R1, R2, R3, R4), dữ liệu gốc nằm yên trong folder của đợt đó. Mã đợt đứng trước mã quote, ví dụ `R3-I02#11` là đợt 3, người thứ hai, lượt nói 11. Đợt nào cũng chạy cùng một bộ rule ở dưới, nên một card có thể có nguồn từ hai đợt interview và một survey. Xong một đợt thì chạy rule trên folder của đợt đó, insight vào hub rồi mới coi là xong. Việc luôn chạy sau một việc khác như vậy gọi là **hook**.

**Phát hiện.** Atomic research được đề xuất năm 2018 sau khi một team làm lại nghiên cứu vì không tìm được câu trả lời cũ. NN/g ghi nhận chỉ một tỷ lệ nhỏ tổ chức có vai trò riêng quản lý repository. Nguồn về atomic research chủ yếu là blog của agency và vendor.

**Dựng hub theo rule.** Bạn viết bộ rule một lần, rồi đưa cho AI cùng một folder các insight đã qua Challenge, mỗi insight là một file card có ID:

1. **Giống một card cũ:** gộp nguồn mới vào card đó. Gộp là gộp nguồn, không gộp lời và không xoá ý kiến trái chiều.
2. **Insight mới:** thêm một card mới.
3. **Mâu thuẫn hoặc không chắc:** dừng và báo bạn. Ví dụ một card ghi giá không phải lý do chính khách rời đi, còn insight mới nói ngược lại. Decision và thứ hạng do bạn quyết, AI không tự đặt decision thành accepted.

Sau đó script dựng một trang từ các card để cả team lọc theo loại, tag và mức mạnh. Trước mỗi lần chạy, lưu một checkpoint (commit hoặc copy folder) và cho AI ghi log card nào được thêm hay gộp, để hoàn tác được. Workflow `add-insights` của workspace duyệt từng dòng trước khi tạo card. Dùng rule như trên thì ít duyệt hơn, nên hãy thử trên một folder nhỏ trước.

**Thói quen** (xem [insight-hub-loop.html](../assets/insight-hub-loop.html)):

- Đóng góp mỗi insight đã kiểm tra thành một entry gồm insight ID, mã quote dẫn về, ngày, độ mạnh evidence, tag và người phụ trách.
- Tìm trước khi hỏi.
- Cập nhật khi có evidence mới thay vì thêm bản trùng.
- Có người chăm sóc hub (với người làm một mình, chính là bạn).

**Insight hub ở practice.** Ở nhà bạn dựng một hub cho cả team theo hai bước:

1. **Make insights ready to use:** mỗi insight đã qua Challenge thành một card có ID, nguồn kèm mã quote, mức mạnh và tag. Lưu một checkpoint trước khi AI chạy.
2. **Build Insight Hub:** AI chạy theo bộ rule và ghi log, dòng nào AI dừng lại thì bạn quyết. Trang hub có ô tìm theo ID và từ khoá, bộ lọc theo loại card, tag, mức mạnh evidence, và liên kết giữa các card. Thêm opportunity từ map làm trên lớp và gắn với insight của nó (thêm persona và journey map nếu muốn), rồi tự kiểm bằng cách tìm một insight theo ID, theo từ khoá và theo bộ lọc.

Dựng xong, bạn nhờ một người khác tìm một insight mà không hướng dẫn họ.

Công cụ nào cũng được (Notion, Obsidian, Figma, thư mục md), miễn là mỗi insight một card có ID, có rule rõ cho gộp, thêm mới và dừng, và có một trang cả team lọc được. Đây là cách làm của khoá, chưa có nguồn ngoài so sánh với cách khác.

---

## 2. Four questions about AI in research

Bốn câu hỏi còn lại nảy ra khi dùng AI cho research. Năm câu đầu của danh sách chín câu (được đưa dữ liệu vào AI không, làm sao biết không bịa nguồn, còn phải đọc research không, insight còn của người làm không, AI có làm phẳng khách hàng không) đã được trả lời ở Lesson 5.

| # | Câu hỏi | Trả lời ngắn |
|---|---|---|
| 1 | Đưa gì cho lead? | Một trang: quyết định, insight, evidence (bao nhiêu người, bao nhiêu mã quote), điều dữ liệu không nói, ý kiến trái chiều giữ lại, việc đã kiểm tra |
| 2 | Tiết kiệm bao nhiêu thời gian? | Bước phân tích theme giảm rất mạnh trong một nghiên cứu (khoảng 20 phút so với 567 phút) nhưng trên 40 tin nhắn SMS, mô hình đời 2024; cả quy trình gồm kiểm tra chưa ai đo |
| 3 | Khi nào không dùng AI? | Dữ liệu chưa được phép đưa vào; mẫu nhỏ đọc hết được; nhóm dễ tổn thương; theme trừu tượng; quyết định lớn chỉ có bản AI chưa kiểm tra |
| 4 | Dùng công cụ nào? | Không có so sánh độc lập về độ chính xác; chọn theo tiêu chí: dữ liệu, truy được nguồn, nói được unknown, công ty cho phép, xuất được dữ liệu |

### 2.1 What goes in front of the lead

Một trang gồm:

1. Quyết định mà insight phục vụ.
2. Insight, do bạn viết.
3. Evidence: bao nhiêu người, bao nhiêu lượt transcript, các insight ID và mã quote.
4. Điều dữ liệu không cho biết.
5. Ý kiến trái chiều đã giữ lại.
6. AI đã làm gì, bạn đã kiểm tra gì, và số lỗi đã đếm.
7. Việc tiếp theo đề xuất.

Hướng dẫn thực hành khuyên nêu method và cỡ mẫu từ đầu, tập trung 3 đến 5 insight và không ngụ ý chắc chắn thống kê. Danh sách này là đề xuất của chương trình, chưa có nguồn cho thấy lead muốn đọc nó.

### 2.2 How much time does it save

Một nghiên cứu năm 2024 (JMIR AI, 40 tin nhắn SMS) đo phân tích theme mất khoảng 20 phút với AI so với khoảng 567 phút của người. Theme của AI khớp 71% (5 trên 7) theme của người ở cách quy nạp, 50 đến 58% ở cách diễn dịch, còn đồng thuận khi gắn code chỉ 36 đến 47%. Dữ liệu ngắn và mô hình đời 2024, nên đừng suy sang bộ phỏng vấn dài. Trong bảng task của chương trình, việc loại soạn nháp và kiểm tra tiết kiệm khoảng 25 đến 55% khi đã tính bước kiểm tra.

Chưa có nguồn đo cả quy trình này (suy luận), nên bạn tự bấm giờ từng bước và so với cách làm tay.

### 2.3 When to leave AI out

Danh sách dưới đây là suy luận từ các nguồn, không có nguồn đo riêng.

| Không nên dùng khi | Vì sao |
|---|---|
| Chưa chắc được phép đưa dữ liệu vào | Quyền của participant đi trước lợi ích tốc độ |
| Mẫu nhỏ, tự đọc hết được trong cùng thời gian | Lợi ích thời gian nhỏ, rủi ro lệch vẫn còn |
| Nhóm dễ tổn thương hoặc chủ đề nhạy cảm | Bất đồng giữa người và AI rõ nhất ở trải nghiệm sống |
| Mục tiêu là hiểu cảm xúc, bối cảnh, theme trừu tượng | AI yếu ở theme diễn giải |
| Mới bắt đầu, chưa tự đọc dữ liệu | Mất cơ hội hình thành cảm nhận ban đầu |
| Quyết định lớn mà chỉ có bản AI chưa kiểm tra | Output trơn tru khiến lỗi khó thấy |
| Cần kết luận về tỷ lệ hoặc mức độ phổ biến | Mẫu định tính không cho phép, AI không sửa được |

### 2.4 Which tool

Chưa có đánh giá độc lập so sánh độ chính xác giữa các công cụ phân tích định tính. Vì vậy khoá chọn "AI chat tool đã được công ty cho phép" theo năm tiêu chí:

1. **Dữ liệu:** có huấn luyện trên dữ liệu không, tắt được không; lưu bao lâu; xoá có tới bản sao lưu; có hợp đồng xử lý dữ liệu; có chế độ chạy trên máy.
2. **Truy được nguồn:** mỗi output dẫn về insight ID, mã quote hoặc mốc thời gian, để kiểm tra từng dòng.
3. **Nói được unknown:** từ chối khi dữ liệu thiếu.
4. **Được công ty cho phép** và có người chịu trách nhiệm.
5. **Xuất được dữ liệu**, để insight không bị khoá trong công cụ và nối được với insight hub.

---

## Giới hạn của bài học

- Evidence về AI gắn code và tổng hợp đến từ nghiên cứu nhỏ ở các lĩnh vực khác (tin nhắn SMS, sức khoẻ, sinh viên khuyết tật, review sản phẩm). Áp vào phỏng vấn UX bằng tiếng Việt là suy luận, và chưa có số đo cho tiếng Việt (giọng vùng miền, từ tiếng Anh chen vào).
- Một số nguồn mới được đọc qua kết quả tìm kiếm, chưa mở bản gốc.

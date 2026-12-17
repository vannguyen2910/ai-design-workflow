---
title: "Q&A · Lesson 3"
description: "Các câu hỏi trong buổi Lesson 3 và câu trả lời."
---

## Context library và hub

<details>
<summary>Có nên đưa hết context library lên hub không?</summary>

Không cần. Nếu stakeholder quan tâm tới research cốt lõi thì có thể đưa lên, nhưng đa số stakeholder không cần đọc hết.

Hub chỉ cần cho biết sản phẩm là gì, user là ai, và những gì giúp team ra decision. Context library dùng để làm việc với AI, nên mentor giữ library ở chế độ không public.

</details>

<details>
<summary>Đã ẩn danh rồi, sao file vẫn ghi tên người xác nhận quyết định?</summary>

Tên người trong công ty thì giữ được. Ví dụ "quyết định đã chốt với…" ghi tên một người internal là bình thường.

Phải ẩn là thông tin của customer và client, ví dụ tên và số điện thoại trong support ticket. Bạn cũng nên ẩn danh cả client và vendor.

</details>

<details>
<summary>Có nên ghi lại ai đã xác nhận một quyết định không?</summary>

Nên. Nếu có decision log, bạn ghi lại decision nào do ai nói, để sau này biết ai đã xác nhận điều đó.

</details>

## Skill và agent

<details>
<summary>Phần nhờ AI liệt kê assumption có làm thành skill được không?</summary>

Được. Việc này lặp đi lặp lại, nên trong lúc làm, bạn hãy hỏi AI xem có pattern nào biến thành skill được không.

Thứ tự nên là làm hết quy trình trước theo cách của bạn, rồi mới đóng gói thành skill. Đừng build skill trước. Làm research xong, hỏi AI xem những bước vừa làm có đóng gói lại được không, đừng làm một lần rồi bỏ.

</details>

<details>
<summary>Agent có năm skill, làm sao để agent chỉ dùng vài skill khi cần?</summary>

Bạn phải nói rõ với AI, giống như đưa cho agent một bản hướng dẫn sử dụng: khi nào dùng skill này, khi nào dùng skill kia. Bạn cũng có thể chọn riêng những skill cần dùng.

</details>

<details>
<summary>Một agent lớn có chứa agent nhỏ bên trong được không?</summary>

Được, agent nhỏ đó gọi là subagent. Nhưng hãy build subagent cho kỹ trước rồi mới build agent lớn. Agent lớn ôm nhiều việc chỉ hợp với tổ chức đã nắm vững quy trình.

Ví dụ discovery khá lớn, bạn có thể build một agent chỉ cho interview (soạn script, chuẩn bị interview plan…) và một agent chỉ cho analytics. Agent bự quá thì lúc chạy bạn không biết sai ở chỗ nào. Agent nhỏ thì biết ngay vấn đề nằm ở đâu.

</details>

<details>
<summary>Cho skill này tự gọi skill kia, hoặc chạy từng skill rồi để một agent tổng hợp, có hợp lý không?</summary>

Bạn cứ thử. Mentor cũng từng để một skill gọi chồng lên skill khác khi phần đó nhỏ.

</details>

<details>
<summary>AI có đọc hết mọi file markdown không, có tốn token không?</summary>

Với skill, AI luôn đọc name và description trước. Khi thấy khớp với việc bạn nhờ, AI mới đọc toàn bộ nội dung. Đây là cách AI vận hành, bạn không cần đặt rule. Vì vậy mentor luôn nhắc thêm metadata cho file.

Câu hỏi về file output không có name và description (ví dụ báo cáo tổng hợp từ desk research) chưa được trả lời trong buổi. Mentor sẽ trả lời trên board của lớp.

</details>

## Research và user interview

<details>
<summary>Có nên dùng AI đóng vai user để phỏng vấn thay cho user thật không?</summary>

Không nên. Có ba lý do được nói trong buổi:

- Giá trị của phỏng vấn là tìm ra insight riêng mà đối thủ bỏ qua. Insight từ việc phỏng vấn AI thì ai cũng phỏng vấn ra được, nên AI chỉ cho ra thông tin trung bình.
- AI chỉ học từ research đã có, nên không tìm ra niche hay market gap. Muốn tìm thì phải phỏng vấn user hoặc chuyên gia.
- Mentor đã thử cho AI đóng vai user. Insight AI đưa ra thiên về phương Tây, không dùng được cho project và còn làm lệch phần assumption, research.

</details>

<details>
<summary>Ghi âm buổi gặp khách hàng rồi dùng skill để AI phân tích có được không?</summary>

Bạn cứ thử, rồi chia sẻ cách làm cho cả lớp. Recording và transcript là nguyên liệu quan trọng cho mọi bước sau, từ user interview, user testing đến meeting với team và stakeholder.

Mentor cũng đang tính cho AI tham gia meeting để tự ghi âm, tự làm transcript và tự phân tích, nhưng chưa thử.

</details>

<details>
<summary>Kéo review từ Trustpilot hay App Store về thì bị chặn, có cách nào không?</summary>

Bản chất việc này là kéo dữ liệu từ website. Nếu website đã giới hạn thì cách nào cũng khó. Các skill trên marketplace cũng chỉ là script kéo dữ liệu.

Một cách là chụp màn hình thủ công. Hoặc bạn bảo AI dùng công cụ automation testing như Selenium hay Playwright để tự mở browser và tự chụp màn hình thay bạn. Cách này là cho AI quyền điều khiển máy, và rất tốn token.

</details>

<details>
<summary>Chưa tìm được user để phỏng vấn, bạn nên làm gì?</summary>

Bắt cặp với một bạn cùng lớp để phỏng vấn nhau.

</details>

## Homework và lịch học

<details>
<summary>Homework nộp ở đâu?</summary>

Gửi link là được. Mentor review và gửi feedback online, xong thì sẽ nhắn cho bạn.

</details>

<details>
<summary>Tuần cuối năm có giữ lịch học không?</summary>

Có, nhưng hai buổi thứ Năm dời sang thứ Tư vì trùng ngày lễ: thứ Tư 23/12 thay cho thứ Năm 24/12, thứ Tư 30/12 thay cho thứ Năm 31/12. Chủ nhật 3/1 vẫn học. Nếu nghỉ buổi nào thì bạn xem lại recording.

</details>

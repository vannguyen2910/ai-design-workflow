---
title: "Playback · Lesson 6"
description: "Video, slides và ghi chú sau buổi Lesson 6, Batch 1."
video: "https://youtu.be/8FuRnw-Qj_s"
slides: "https://claude.ai/artifact/1Wy4E1oBRUytK8DYL7b1h9"
---

## Ghi chú sau buổi học

Câu hỏi trong buổi học nằm ở tab **Q&A**.

### Buổi này học gì

**Xem lại bài Lesson 5**

- Không report nào trong lớp giống nhau. Mỗi bạn có cách gom theme và trình bày riêng, miễn là insight dẫn được về quote.
- Khi có người hỏi evidence ở đâu, bạn mở đúng đoạn phỏng vấn đứng sau insight đó.
- Report do AI soạn vẫn cần ghi tên người review cuối cùng, để rõ ai chịu trách nhiệm về nội dung.
- Vẽ mỗi người nhắc tới insight thành một chấm thì nhìn vào là biết insight nào đã mạnh, insight nào mới là hypothesis và cần thêm evidence.
- Stakeholder thường không vào được repo, nên report và insight cần có trang HTML riêng để họ đọc.
- Phần đề xuất trong report nên dừng ở mức opportunity, chưa đi vào giải pháp.
- Đi từng bước từ theme, insight rồi mới tới report. Nhảy thẳng vào report thì AI dễ bỏ sót insight, và bạn mất nhiều thời gian kiểm tra lại hơn.

**Persona, journey map và opportunity map**

- Cả ba map làm theo cùng một cách: soạn file markdown, kiểm tra nội dung, rồi mới dựng trang HTML.
- File markdown quan trọng hơn trang HTML. Nội dung đúng rồi thì dựng trang rất nhanh.
- Đặt rule để hai file luôn khớp nhau: sửa file này thì file kia cập nhật theo. Nhờ vậy người không biết HTML vẫn sửa được nội dung.
- Muốn trang đẹp hơn, bạn tìm một template trên mạng, chụp màn hình rồi đưa cho AI làm mẫu.
- Map sau dùng lại map trước: journey map dựa trên persona, còn opportunity map lấy những đoạn tệ nhất trong journey map.
- Chỉ đưa cho AI những file cần dùng (insight, persona, mục tiêu). Nếu chỉ nói "làm cho tôi một journey map", AI sẽ đọc cả repo, vừa chậm vừa tốn token.

**Insight hub**

- Mười insight thì để trong folder vẫn ổn. Khi sản phẩm lớn lên, nhiều người cùng làm research, sáu tháng sau sẽ không ai nhớ insight nào nằm ở đâu.
- Insight hub (còn gọi là research repository) là nơi lưu các insight đã kiểm tra, có ô tìm và bộ lọc. Hub nên nằm ngoài folder công việc hằng ngày để ai cũng thấy.
- Team ít research thì chưa cần hub.
- Bạn có thể group insight theo mức nghiêm trọng, theo opportunity hoặc theo từng bước trong journey, tuỳ cách team quản lý sản phẩm.
- Có research mới thì đối chiếu với insight đã có. Giống thì thêm nguồn vào insight cũ, chưa có thì tạo insight mới, còn mâu thuẫn thì AI dừng lại và báo bạn.
- Một insight có nguồn từ nhiều đợt interview và survey thì evidence mạnh hơn.
- Có câu hỏi mới thì tìm trong hub trước. Hub chưa trả lời được thì mới research thêm, rồi đưa insight mới vào hub.

### Homework

Hạn nộp, đề bài đầy đủ và các ví dụ nằm ở [trang Thực hành](/ai-design-workflow/lessons/insight-hub/practice/).

1. **Make insights ready to use:** mỗi insight đã kiểm tra là một file có ID, nguồn kèm mã quote, mức mạnh và tag. Lưu một checkpoint trước khi AI chạy.
2. **Build Insight Hub:** cho AI chạy theo rule và ghi log, dựng trang tìm và lọc được, gắn opportunity với insight, rồi nhờ một người khác tìm thử một insight.

Bạn cũng xem lại persona, journey map và opportunity map làm trên lớp: kiểm tra nội dung trong file markdown trước, rồi cập nhật trang HTML. Bạn nào còn thiếu insight file hoặc research report của Lesson 5, hãy làm bù.

### Link trong buổi học

- [Slides Lesson 6](/ai-design-workflow/classes/batch-1/playback/insight-hub/slides/)
- [superpowers](https://github.com/obra/superpowers): bộ skill giúp AI lên kế hoạch từng bước trước khi làm.
- [Impeccable](https://impeccable.style/): skill về design, do một bạn trong lớp chia sẻ.
- [BMAD Method](https://github.com/bmad-code-org/bmad-method): bộ công cụ lên kế hoạch và phát triển sản phẩm, do một bạn trong lớp chia sẻ.

Trước khi cài skill hay plugin nào, bạn hãy kiểm tra repo và tác giả.

### Buổi tới

Thứ Tư 30/12 là Lesson 7, thay cho thứ Năm 31/12. Chúng ta bắt đầu từ opportunity map để cùng AI tìm ý tưởng.

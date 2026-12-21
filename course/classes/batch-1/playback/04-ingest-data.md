---
title: "Playback · Lesson 4"
description: "Slides và ghi chú sau buổi Lesson 4, Batch 1."
slides: "https://claude.ai/artifact/Av9UQW5vPqNd7BPg2ohNy4"
---

## Ghi chú sau buổi học

Câu hỏi trong buổi học nằm ở tab **Q&A**.

### Buổi này học gì

**Xem lại bài Lesson 3**

- Một bạn trong lớp chia sẻ cách làm: chia assumption thành bốn nhóm user, problem, solution và business, rồi làm desk research theo ba nguồn (giải pháp đối thủ đang dùng, forum và review).
- Research question nên đủ rộng để từ một câu hỏi lớn có thể tách ra nhiều câu hỏi con. Ví dụ, thay vì hỏi từng chi tiết, hãy hỏi "ai là người khởi xướng việc này trước". Câu hỏi rộng giúp bạn mở được nhiều nhánh phỏng vấn hơn.
- Evidence từ desk research thường chỉ ở mức thấp. Khi có thêm phỏng vấn user cho cùng một assumption, độ tin cậy của evidence tăng lên.
- Phỏng vấn xong, đừng chỉ đi tiếp sang bước sau. Hãy quay lại xem các research question đã được trả lời chưa.
- Chọn assumption để kiểm tra theo cảm nhận cá nhân thì dễ lệch. Đó là lý do chúng ta cần principles ở phần sau của buổi học.

**Ingest data**

- Thứ tự không đổi: có recording, ẩn danh tên người tham gia và thông tin nhạy cảm, rồi mới nhờ AI làm sạch.
- Bên trái là bản chưa làm sạch, bên phải là bản đã làm sạch. Bạn đối chiếu hai bản để chắc AI không đổi lời người nói.
- Có thể dùng phần mềm bên thứ ba hoặc một skill làm sạch transcript tiếng Việt chạy ngay trong công cụ AI của bạn.
- Mỗi file có metadata và cùng một cách đặt tên. Hai bạn sắp xếp metadata khác nhau thì thống nhất lại cho cùng một format.

**Làm việc chung trên repo**

- Trong công ty, nhiều người cùng làm trên một repo. Lớp thực hành đúng cách này: clone repo về, đặt transcript của bạn vào folder chung, commit rồi push.
- Khi cả lớp đã đưa lên, bạn pull bản mới về và copy những transcript cần dùng sang folder project của mình. Chỉ copy file, không copy cả repo.
- Mở pull request để người phụ trách repo xem trước khi file được đưa vào.
- Không nên bật auto pull. File từ nguồn ngoài có thể chứa mã độc, nên bạn cần xem qua trước khi kéo về.
- Chưa dùng được bản miễn phí của công cụ ghi âm thì bạn có thể ghi âm bằng cách khác, miễn là có file để làm transcript.

**Skill và prompt**

- Làm theo cách của bạn trước, rồi mới đóng gói thành skill. Hỏi AI xem bước vừa làm có đóng gói lại được không.
- Trước khi AI làm một việc, bạn có thể yêu cầu nó hỏi lại ít nhất ba câu. Sau đó xem đầu ra, và nếu việc lặp lại hai đến ba lần thì mới đáng làm thành skill.

**Principles cho AI**

- Khi AI làm việc, nó cần một chuẩn chung. Không có chuẩn đó, cùng một bộ file có thể cho ra kết quả khác nhau ở mỗi lần chạy, vì AI dựa vào ý kiến chung chung.
- Principles giúp AI loại bớt những hướng không hợp với sản phẩm. Khi hai hướng đều nghe hợp lý, principle cho biết hướng nào hợp hơn.
- Có ba nhóm: product principles (từ vision, mission, giá trị thương hiệu), design principles (ví dụ các heuristic về usability) và service principles.
- Mỗi công ty lớn có bộ principles riêng. Công ty nhỏ chưa có thì thường chưa viết ra, nên bạn viết bản nháp từ những gì đã biết.
- Thời điểm hợp lý là giữa giai đoạn Discover, sau khi bạn đã có research và hiểu pain point. Ngay đầu project thì chưa có đủ thông tin để viết.
- Nguồn để viết: research và pain point, các quyết định và tranh luận trong meeting, và thông tin về business.
- Dùng principles để kiểm tra trải nghiệm hiện tại, chọn direction, kiểm tra giải pháp, và đánh giá risk.
- Project có nhóm người dùng đặc thù thì thêm principles riêng cho nhóm đó. Bạn cũng nên kiểm tra quy định liên quan đến sản phẩm, vì có thể đã có sẵn.

### Homework

Hạn nộp, đề bài đầy đủ và các ví dụ nằm ở [trang Thực hành](/ai-design-workflow/lessons/ingest-data/practice/).

1. **Ingest data:** làm sạch transcript, đưa lên repo chung và thống nhất format với cả lớp.
2. **Principles:** viết product principles và design principles, mỗi principle ghi `assumed` hoặc `supported`.

Chưa phỏng vấn xong thì bạn có thể bổ sung sau, nhưng cả nhóm cần đủ transcript để đi tiếp.

### Link trong buổi học

- [Slides Lesson 4 trên hub](/ai-design-workflow/lessons/ingest-data/slides/)

### Buổi tới

Thứ Tư 23/12 thay cho thứ Năm 24/12.

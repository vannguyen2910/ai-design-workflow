---
title: "Q&A · Lesson 2"
description: "Các câu hỏi trong buổi Lesson 2 và câu trả lời."
---

## Hub và repo

<details>
<summary>Hub dùng để giới thiệu sản phẩm hay để hướng dẫn cách chạy project?</summary>

Để giới thiệu sản phẩm. Hub là chỗ làm việc và chia sẻ kiến thức chung của team Product. Người đọc không chỉ có bạn mà còn có designer khác, người mới vào team và các bên liên quan.

Vì vậy trang chủ nên nói về sản phẩm trước: sản phẩm là gì, user là ai, mục tiêu là gì. Hướng dẫn về folder thì không cần đưa lên trang chủ. Lúc đầu AI chưa biết bạn muốn gì cho trang chủ nên đưa hết mọi thứ trong folder lên. Chỉnh lại trang chủ là một phần của homework buổi này.

</details>

<details>
<summary>Repo viết cho người trong team đọc hay chỉ cho AI đọc?</summary>

Repo chứa mọi thứ: tài liệu, research, ghi chú. Agent đọc những thứ đó để làm việc, nên repo có thể nhiều thông tin và hơi lộn xộn.

Khi publish lên hub, team chọn lọc thông tin chính thức để đưa lên, ví dụ quyết định và kết quả. Gửi cho stakeholder thì viết lại thành report gọn gàng.

</details>

<details>
<summary>Cấu trúc folder của mình vẫn thấy chưa hoàn thiện, vậy có sao không?</summary>

Bình thường. Trang chủ hub của team mentor đã sửa trên năm lần. Mỗi lần thêm quy trình mới, team lại thấy chỗ chưa đúng hoặc chưa mở rộng được.

Repo hình thành dần theo dự án: thêm research, thêm insight, thêm phỏng vấn. Làm một thời gian rồi tái cấu trúc lại là chuyện thường. Khi tái cấu trúc, hãy trao đổi với AI và để AI hỏi bạn về cách làm việc, ví dụ phỏng vấn xong thì có những file gì, có báo cáo nào cần giữ riêng không. Đừng tự chuyển file bằng tay.

Mỗi công ty chia repo một kiểu: theo workspace, theo product, hoặc theo loại dữ liệu agent cần đọc. Phần nào độc lập với nhau thì có thể tách thành repo riêng.

</details>

<details>
<summary>File brief và context mentor gửi có được sửa không?</summary>

Được, cứ cập nhật. Brief chỉ là điểm bắt đầu. Về sau có thêm thông tin về user, ví dụ persona hay hành vi, thì bổ sung vào.

</details>

<details>
<summary>Sửa brief thì các file khác có tự cập nhật theo không?</summary>

Không tự cập nhật. Bạn phải đặt rule hoặc skill cho việc đó, ví dụ: khi nội dung trong brief thay đổi thì cập nhật luôn userflow phía sau. Không đặt thì AI không biết để làm.

</details>

## Skill

<details>
<summary>Công cụ AI đã có sẵn skill research. Nên dựa vào skill đó hay tự tạo skill riêng?</summary>

Mentor có dùng skill research có sẵn nhưng thấy chưa đủ. Skill đó làm theo quy chuẩn chung, tìm ra rất nhiều nguồn, nhưng không cho đúng output mình cần, ví dụ bảng so sánh đối thủ kèm thế mạnh của từng tính năng. Có chỗ nó còn chi tiết quá mức cần.

Cách làm: chạy skill có sẵn, sửa output cho giống cách bạn làm, rồi nhờ AI đóng gói lại thành một skill từ đúng cách bạn vừa làm. Skill đó sẽ sát với cách làm của bạn hơn.

</details>

<details>
<summary>Skill làm trên lớp có dùng cho project của mình không?</summary>

Có. Ví dụ bạn dựng một skill tổng hợp insight thì tới lúc project cần, bạn gọi đúng skill đó ra dùng.

</details>

<details>
<summary>Mình tạo một agent rồi cho nó nhiều skill, đúng không?</summary>

Ngược lại: tạo skill trước. Agent dùng bộ skill bạn đã có, nên phải có bộ kỹ năng trước rồi mới dựng agent. Dựng agent trước rồi mới thêm kỹ năng là làm ngược.

</details>

<details>
<summary>Lúc tạo skill, AI hỏi lại rất nhiều câu. Có sao không?</summary>

Không sao. Càng trả lời kỹ thì skill càng khớp với cách bạn làm.

</details>

<details>
<summary>Skill được lưu trong project hay lưu chung cho công cụ AI?</summary>

Tuỳ bạn. Lưu chung thì project nào cũng dùng được. Mentor thường để skill trong repo của project.

</details>

<details>
<summary>Template của output có phải là skill không? Để template ở đâu?</summary>

Trong folder của một skill có file skill và folder `references`. Template của output, ví dụ khung report đối thủ, để trong `references`. Khi chạy, skill sẽ đọc template đó. Để template ngay trong file skill cũng được.

</details>

<details>
<summary>Làm sao xem file markdown cho dễ đọc?</summary>

Trong chế độ code của công cụ AI, mở panel file, bấm vào file `.md` để xem ở chế độ xem dễ đọc hơn.

</details>

## Agent

<details>
<summary>Agent cho một ngành khác, ví dụ công ty thiết kế nội thất, thì có khác không?</summary>

Mỗi nơi có workflow riêng, nên agent sẽ khác. Nhưng nhiều skill giống nhau, ví dụ tổng hợp insight hay phân tích dữ liệu, nên skill dùng lại được. Khác nhau chủ yếu ở workflow.

Chia skill theo vai trò cũng là một cách. Ở công ty của mentor có hẳn một team tạo skill cho từng vai trò: product design, product manager, product engineering.

</details>

<details>
<summary>Ở công ty lớn, làm sao bảo đảm skill dùng chung hợp với mọi người?</summary>

Bằng một quy trình quản lý skill. Muốn đóng góp skill thì phải qua team phụ trách. Team đó hỏi thêm vài người xem quy trình có giống nhau không, rồi bảo trì để skill luôn cập nhật, vì có kỹ năng năm nay dùng được nhưng năm sau đã lỗi thời. Người viết skill thường là lead của từng mảng.

Đổi lại, cách này không linh hoạt bằng công ty nhỏ. Nhiều skill mentor cần thì chưa có trong thư viện chung, nên mentor phải tự dựng skill riêng cho công việc của mình. Còn skill lỗi thời thì cần một kênh để báo lên.

</details>

<details>
<summary>Năm sau công ty có thuê agent thay vì thuê UI/UX designer không?</summary>

Rủi ro này có thật. Trên thị trường đã có vị trí agentic product designer: người dựng agent, viết rule và skill cho AI.

Hướng đi là nâng kỹ năng lên mức cao hơn AI: quyết định AI nên làm gì, chịu trách nhiệm về kết quả thay vì chỉ làm ra sản phẩm đầu ra.

</details>

<details>
<summary>Agent có dùng nhiều token hơn mức cần không?</summary>

Không biết chắc được. Vì vậy bạn vẫn phải giám sát agent, bằng tay hoặc bằng skill chặn lại những bước không cần.

</details>

## Homework

<details>
<summary>Homework của buổi này nộp khi nào?</summary>

20:00 thứ Tư. Deadline luôn ghi ở tab Thực hành của lesson.

</details>

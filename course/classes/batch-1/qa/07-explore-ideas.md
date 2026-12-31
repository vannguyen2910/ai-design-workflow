---
title: "Q&A · Lesson 7"
description: "Các câu hỏi trong buổi Lesson 7 và câu trả lời."
---

## Solution

<details>
<summary>Nên tự nghĩ solution trước hay để AI gợi ý trước?</summary>

Trong lớp có cả hai phe, và cách nào cũng có lý.

- **Tự nghĩ trước** hợp khi bạn đã nghe người dùng nói nhiều và hiểu rõ vấn đề. AI vào sau để phản biện và tìm điểm mù.
- **AI gợi ý trước** hợp khi bạn làm một mình, bị bí, hoặc vừa vào một dự án chưa kịp tìm hiểu. Có sẵn vài hướng để phản ứng thì dễ bắt đầu hơn.

Việc nhỏ và đơn giản thì để AI làm trước cũng ổn. Việc phức tạp, cần nhiều bên review thì bạn nên tự nghĩ trước.

Dù chọn cách nào, bạn vẫn cần tiêu chí riêng để biết solution có dùng được không. Bạn là người kiểm tra, chỉnh sửa và quyết định.

</details>

<details>
<summary>Làm sao hỏi AI để biết một solution có dùng được không?</summary>

Đưa cho AI solution kèm context của project, rồi hỏi nó ảnh hưởng tới những gì và còn chỗ nào bạn chưa nghĩ tới. Sau đó bạn đi qua từng điểm để hiểu solution rõ hơn.

Bạn cũng nên yêu cầu AI liệt kê các assumption và chỉ ra evidence nào cho thấy solution này đóng góp cho opportunity.

</details>

<details>
<summary>AI không biết hệ thống kỹ thuật của công ty, vậy có đánh giá được solution không?</summary>

Chỉ được một phần. AI không tự biết backend hay giới hạn riêng của công ty bạn.

Hãy nhờ AI liệt kê các assumption về kỹ thuật, về người dùng và về business. Ví dụ: đã có API cho việc này chưa, người dùng có muốn dùng không, công ty có thêm được doanh thu hay người dùng mới không. Sau đó bạn mang danh sách này đi hỏi engineer, PM và các bên liên quan.

</details>

## Workshop với AI

<details>
<summary>Facilitate workshop nghĩa là gì?</summary>

Là điều phối và dẫn dắt buổi workshop: bạn mời mọi người ngồi lại, nêu vấn đề, giúp họ đưa ra ý tưởng rồi cùng chọn hướng đi.

</details>

<details>
<summary>Cả team cùng ngồi trong phòng và ai cũng dùng AI riêng, như vậy có phải workshop với AI không?</summary>

Đó cũng là một cách, nhưng dễ mất phần quý nhất của workshop là mọi người nói chuyện và phản biện nhau.

Bạn thử cho mọi người nghĩ và viết ra trước. Tới lúc bí ý tưởng, cần gom nhóm hoặc cần kiểm tra lại thì mới gọi AI.

</details>

<details>
<summary>AI chấm điểm ý tưởng theo độ liên quan, độ sáng tạo và insight thì dựa vào đâu?</summary>

Dựa vào tiêu chí mà team đặt ra trước, giống như principles ở Lesson 4. Ví dụ với độ liên quan, team cần ghi rõ ý tưởng phải trả lời đúng vấn đề nào.

Điểm của AI chỉ để gợi thảo luận. Mỗi người nên tự chấm trước, rồi cả team bàn ở những chỗ điểm lệch nhau.

</details>

## Flow narrative và diagram

<details>
<summary>Flow narrative có giống storyboard không?</summary>

Khá giống, chỉ là không có hình. Cả hai đều trải ra từng bước của người dùng để team hình dung và tìm giải pháp cho từng bước.

</details>

<details>
<summary>Flow narrative, user flow, process map, workflow, activity diagram khác nhau thế nào?</summary>

Mỗi công ty có một bộ tên gọi riêng, nên bạn đừng quá lo về tên. Điểm khác nhau chính là mức chi tiết.

- **Mức tổng quan** (flow narrative, workflow): có những actor nào, họ làm gì từ đầu tới cuối, gặp điều kiện nào thì rẽ nhánh.
- **Mức chi tiết** (process map, activity diagram, swimlane): thêm phản ứng của hệ thống ở từng bước.

Hãy thống nhất mức tổng quan trước rồi mới đi xuống chi tiết. Lúc cần đổi hướng, bạn không phải sửa lại quá nhiều.

</details>

<details>
<summary>Đã có user flow rồi, sao còn cần process map?</summary>

User flow chỉ cho thấy phần người dùng nhìn thấy. Ví dụ người dùng đặt giờ đi, rồi nhận thông báo trời mưa. Ở giữa hai bước đó, hệ thống phải chờ dịch vụ thời tiết trả dữ liệu, và bước này có thể chậm hoặc lỗi.

Process map cho thấy những phần phía sau đó. Vì vậy AI có đủ thông tin hơn khi dựng prototype, và engineer cũng dễ đọc hơn.

</details>

<details>
<summary>Viết flow narrative bằng bảng hay bằng Mermaid?</summary>

Cả hai đều được, bạn chọn cách nào team dễ đọc nhất.

Bảng markdown thì ai cũng đọc và sửa được, nhưng bảng dài sẽ khó theo dõi. Mermaid cũng là chữ nên AI đọc được, và khi xem file thì hiện thành hình.

Quen vẽ tay hơn thì bạn cứ vẽ trên giấy hoặc Excalidraw, rồi nhờ AI chuyển sang Mermaid để lưu trong file markdown.

</details>

<details>
<summary>Từ một đống insight, làm sao đi tới flow và design?</summary>

Bạn đi từ rộng tới hẹp:

1. Từ insight, chọn ra vấn đề hoặc opportunity đáng giải quyết.
2. Tìm nhiều solution, xem cả đối thủ đang làm gì, rồi chọn một.
3. Vẽ flow tổng quan cho solution đó: có những actor nào và họ tương tác với nhau ra sao.
4. Chia flow thành các phần nhỏ hơn, mỗi phần có diagram chi tiết.
5. Gắn sketch hoặc wireframe vào từng phần để team hiểu người dùng làm gì và hệ thống trả lại gì.

Khi có nhiều opportunity, bạn nên có một map tổng quan cho cả bức tranh, và một map chi tiết cho phần team đang làm trong quý này.

Trong công việc thật, ít khi bạn được đi đủ các bước. Nhiều lúc bạn nhận việc ở giữa chừng, nên biết toàn bộ quy trình sẽ giúp bạn thấy còn thiếu bước nào.

</details>

## Concept sketch

<details>
<summary>AI vẽ nhanh và đẹp hơn, sao vẫn phải tự vẽ?</summary>

Vì hình của AI dễ làm bạn bám theo ngay từ đầu, và hình đẹp quá thì khó sửa. Người xem một hình đã hoàn chỉnh thường chỉ góp ý về giao diện, còn sketch thô thì họ dễ góp ý về ý tưởng hơn.

</details>

<details>
<summary>Có người dựng prototype thẳng từ yêu cầu rồi đưa đi duyệt, có vấn đề gì không?</summary>

Có. Trong một chuyện được kể trên lớp, prototype dựng rất nhanh và được đưa thẳng lên cấp trên. Tới khi designer trải từng màn ra xem lại thì thấy nhiều lỗ hổng logic, và phải tốn thêm nhiều thời gian để sửa.

Lý do là đã bỏ qua flow và sketch, nên không ai thống nhất với nhau ở từng mức. Cách an toàn hơn là thống nhất flow tổng quan, rồi sketch, rồi mới dựng prototype.

</details>

## Công cụ

<details>
<summary>Chuyển file PDF sang markdown bằng cách nào cho đỡ tốn token?</summary>

Vài file thì bạn đưa thẳng cho công cụ AI và nhờ chuyển sang markdown.

Nhiều file, ví dụ cả một tủ sách, thì nhờ AI viết một script chuyển đổi rồi chạy lại script đó cho các file sau. AI không phải đọc từng file nên tốn ít token hơn nhiều.

Với việc lặp lại, bạn cũng có thể dùng model mạnh để dựng cách làm, rồi dùng model nhẹ hơn để chạy.

</details>

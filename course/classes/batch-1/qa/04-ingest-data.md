---
title: "Q&A · Lesson 4"
description: "Các câu hỏi trong buổi Lesson 4 và câu trả lời."
---

## Repo chung và Git

<details>
<summary>Clone repo của lớp bằng công cụ AI nào cũng được không?</summary>

Được. Bạn copy link repo đưa cho công cụ AI, nó sẽ tự clone về. Cả lớp dùng chung GitHub nên công cụ nào cũng như nhau.

Lúc clone, nếu AI hỏi repo này có đáng tin không thì bạn chọn trust, vì đây là repo của lớp.

</details>

<details>
<summary>Clone về rồi có phải đưa lên GitHub cá nhân không?</summary>

Không. Repo clone về chỉ cần nằm trên máy bạn. Bạn mở repo đó trong công cụ AI, đưa transcript vào folder, commit rồi push lên branch của bạn.

</details>

<details>
<summary>Commit, push và pull khác nhau thế nào?</summary>

- **Commit:** lưu thay đổi vào git trên máy bạn.
- **Push:** đẩy thay đổi lên GitHub.
- **Pull:** kéo về máy những gì người khác đã đẩy lên.

</details>

<details>
<summary>Vì sao phải mở pull request, không push thẳng vào main?</summary>

Pull request cho người quản lý repo xem trước. Thấy ổn thì merge vào main để cả lớp cùng thấy, chưa ổn thì comment để bạn sửa hoặc từ chối. Ai push cũng vào thẳng main thì khá rủi ro.

</details>

<details>
<summary>Sau khi bài đã được merge, muốn sửa tiếp có phải clone lại không?</summary>

Không. Bạn chỉ clone một lần rồi dùng mãi. Muốn thấy cái mới trên main thì pull, làm việc mới thì mở branch mới.

Trước khi bắt đầu sửa, nhớ pull bản mới nhất về. Nếu không, bạn dễ bị conflict vì đang sửa trên bản cũ.

</details>

<details>
<summary>Clone trên Windows bị lỗi, hoặc pull về chỉ thấy file chương trình, thì sửa thế nào?</summary>

Trên Windows, AI hay tạo thư mục nằm rất sâu trong thư mục tạm. Đường dẫn quá dài nên không ghi được file. Cách sửa là tạo sẵn một folder ở chỗ bạn muốn, mở folder đó trong công cụ AI, rồi bảo AI clone vào đúng folder đó.

Khi kéo bài của lớp về, hãy mở đúng folder repo rồi bảo AI "pull main".

</details>

<details>
<summary>Có cách nào tự động pull khi có transcript mới không?</summary>

Mentor không khuyến khích auto pull. Nhiều công ty không cho tự động hoá việc này: khi có code mới, phải review xem có mã độc không rồi mới pull về. Để auto pull thì bạn không biết mình vừa kéo về cái gì. Đã có công ty bị khoá tài khoản vì auto pull.

Muốn biết khi nào cần pull, bạn có thể dùng IDE hoặc GitHub Desktop. Các công cụ này cho thấy có bao nhiêu thay đổi cần push và bao nhiêu cái mới cần pull.

</details>

<details>
<summary>Thao tác Git có nên tự làm bằng tay không, hay để AI làm hết?</summary>

Nên biết làm bằng tay. Với việc đã rõ từng bước và biết chắc phải làm gì, làm tay hoặc dùng script sẽ hợp hơn. AI hợp với việc mà kết quả không cố định.

GitHub Desktop giúp làm các thao tác này dễ hơn. Bạn cũng nên tập thói quen commit thường xuyên để lưu lại công việc.

</details>

<details>
<summary>Làm việc chung trên repo để làm gì khi ai cũng làm project riêng?</summary>

Đây là bài luyện cách cộng tác trên một repo chung. Transcript của người khác dùng được thì dùng, không dùng được vì không đúng hướng của bạn thì bạn tự tìm dữ liệu khác.

</details>

## Transcript

<details>
<summary>Metadata của transcript có mẫu chung cho cả lớp không?</summary>

Không có mẫu chung. Bạn chọn cách ghi metadata phù hợp với mình, miễn là file nào cũng có metadata.

</details>

<details>
<summary>Khi làm sạch transcript, phần nào tự làm, phần nào để AI làm?</summary>

Mentor để AI làm hoàn toàn bằng prompt, nhưng đặt một rule: trước khi làm gì, AI phải hỏi lại ít nhất ba câu hỏi.

Cứ prompt cho tới khi transcript ra ổn. Khi thấy mình làm lại việc đó hai, ba lần, hãy đóng gói thành skill để lần sau AI tự làm và ra đúng ý bạn hơn.

</details>

<details>
<summary>Không có Zoom bản trả phí thì ghi âm và làm transcript bằng gì?</summary>

Bạn có thể ghi âm bằng điện thoại. Có vài công cụ ghi âm và làm transcript bản miễn phí, thường giới hạn khoảng 30 phút. Chất lượng tiếng Việt mỗi công cụ một khác.

Đưa thẳng file ghi âm cho công cụ AI để lấy transcript thì hay bị hết token hoặc báo file quá nặng.

</details>

<details>
<summary>Mỗi người chỉ cần phỏng vấn một người thôi phải không?</summary>

Đúng. Mỗi người phỏng vấn một người rồi đưa transcript lên repo chung. Cộng lại, cả lớp có năm transcript để dùng chung.

</details>

<details>
<summary>Research question của mỗi người khác nhau thì dùng transcript của bạn khác có sao không?</summary>

Không sao. Bạn xem trong transcript đó có câu nào trả lời research question của bạn không. Có thì ghi lại câu trả lời. Không có thì xem câu đó có thuộc nhóm ưu tiên cao không. Nếu có, bạn phải tìm câu trả lời bằng cách khác, ví dụ phỏng vấn thêm.

Lớp không cần thống nhất research question, vì mỗi người có thể đi một hướng riêng. Lấy transcript của nhau chỉ để có thêm dữ liệu. Bài này chủ yếu để tập làm việc chung qua GitHub, chứ không phải bài tập nhóm.

</details>

## Principles

<details>
<summary>Có nên đưa file principles vào context không?</summary>

Nên. Repo nào bạn cần ra decision thì nên có principles. Không có thì AI không biết dựa vào đâu để chọn.

Principles có thể đi từ mức cao (định hướng business, strategy) xuống mức thấp hơn (quyết định về product, feature, design).

Phần khó là viết ra principles thật sự giúp bạn đạt điều mình muốn. Việc này thiên về kinh nghiệm nhiều hơn công thức. Copy principles của người khác, hoặc viết chung chung kiểu "phải yêu khách hàng", thì ai cũng viết được và không giúp được gì.

</details>

<details>
<summary>Sản phẩm có nhóm user dễ tổn thương thì principles nên thế nào?</summary>

Bạn có thể đặt một principle về inclusive design, để thiết kế cover cả những người khuyết tật hay đang gặp khó khăn. Bạn cũng nên đối chiếu với các quy định mà sản phẩm phải tuân theo, vì nhiều khi các quy định đó đã có sẵn.

</details>

<details>
<summary>Principles dùng ở bước nào?</summary>

Bạn dùng ở nhiều bước. Chọn direction thì principle giúp loại hướng không phù hợp. Đánh giá giải pháp thì principle là tiêu chí để kiểm tra. Sau này, bạn cũng dùng nó để kiểm tra trải nghiệm hiện tại và để tìm risk.

</details>

## Hub và folder

<details>
<summary>Folder project có phải chia theo tuần như folder mẫu không?</summary>

Không cần. Folder mẫu chia theo tuần vì mentor đang dạy theo tuần. Bạn nên sắp folder theo cách mình đi từ research tới deliver, ví dụ folder research rồi đến define. Folder mẫu chỉ là gợi ý, bạn cứ chỉnh lại cho tiện.

</details>

<details>
<summary>Assumption và research plan chưa chắc chắn thì có nên đưa lên hub không?</summary>

Thường thì có. Assumption đến từ nhiều người, từ backlog refinement, sprint planning đến decision log, và là những điều cần làm rõ với stakeholder. Research plan cũng nên đưa lên, vì đó là thứ dùng để trao đổi về timeline với stakeholder.

Bạn tự quyết cái nào lên hub và cái nào chỉ để AI đọc. Ví dụ meeting note để trong context library chứ không đưa lên hub. Chỉ đưa lên những gì stakeholder cần.

</details>

## Khoá học

<details>
<summary>Vì sao cả lớp làm chung một đề, không mang project riêng vào?</summary>

Ban đầu mentor định cho mỗi người mang project của mình vào. Nhưng thông tin công việc thường là confidential, và mỗi người một domain, một industry thì mentor khó hỗ trợ hết. Vì vậy lớp chọn một đề chung mà ai cũng hiểu.

Mentor không chấm research của bạn đúng hay sai, mà xem bạn áp dụng AI vào quy trình như thế nào. Bạn có thể lấy cách làm đó và áp dụng vào project của mình.

</details>

<details>
<summary>Có mấy repo GitHub nên dễ lẫn, repo của lớp nằm ở đâu?</summary>

Link repo của batch nằm ở sidebar của hub. Mentor sẽ xem có gộp repo template và repo của batch lại được không.

</details>

<details>
<summary>Có nên đem project của công ty vào khoá không?</summary>

Khoá dùng một project chung vì thông tin công ty thường nhạy cảm. Nhiều bạn không được phép gửi dữ liệu từ laptop công ty ra ngoài.

Bạn lấy cách làm của khoá rồi áp dụng vào công việc của mình, đừng đưa dữ liệu công ty lên repo của lớp.

</details>


## Skill và prompt

<details>
<summary>Khi nào để AI làm, khi nào tự làm?</summary>

Bạn làm bằng prompt trước và xem đầu ra có ổn chưa. Mentor hay đặt thêm một quy tắc: trước khi làm, AI phải hỏi lại ít nhất ba câu.

Khi một việc lặp lại hai đến ba lần và đầu ra đã ổn, lúc đó mới đóng gói thành skill.

</details>

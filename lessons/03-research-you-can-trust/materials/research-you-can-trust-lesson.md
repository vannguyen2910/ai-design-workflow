---
title: "Turn Research into Insights You Can Trust"
summary: "Biến transcript sạch thành insight đã kiểm tra, rồi persona, journey map, opportunity và design challenge, truy được về insight ID."
subtitle: "Turn clean transcripts into checked insights, then persona, journey map, opportunity and design challenge with AI, and keep every line traceable to an insight ID"
type: lesson
program: ai-design-workflow
tags: [discover, define, synthesis, persona, journey-map, opportunity, insight-hub, evidence, ai-workflow]
level: intermediate
duration: "90 min"
date: 2026-10-30
draft: true
slides: "https://claude.ai/artifact/4AFDgey1QNAkFuXdiRGvvu"
practice_slides: "https://claude.ai/artifact/Xwdn4JPo2SAuuwqtcXcVJV"
previous-session: "Discover the Problem"
next-session: "Frame the Problem Worth Solving"
---
Sau Lesson 2, bạn có transcript sạch của các buổi phỏng vấn: đã ẩn danh, có mã và số lượt. Buổi này đi thẳng từ transcript sạch đến insight đã kiểm tra (synthesis, mỗi quote kèm mã quote), rồi dựng persona, customer journey map và opportunity mà mỗi dòng truy được về insight ID, và viết design challenge từ opportunity đã xếp hạng. Bộ principles vừa là ràng buộc trong prompt, vừa là phép kiểm tra của bạn. Cuối cùng bạn đưa insight đã kiểm tra vào insight hub.

Define có hai nửa. Nửa **Hiểu** mô tả người dùng đã nói và làm gì (synthesis, persona, journey map), và AI soạn nháp được phần lớn. Nửa **Chọn** quyết định việc nào đáng giải quyết (opportunity, design challenge, problem brief). Quyết định này cần Product và Business đồng ý, nên AI không làm thay.

> **AI soạn nháp. Bạn kiểm tra. Bạn quyết định.** Một insight hay một persona đọc thuyết phục chưa chắc có dữ liệu đứng sau. Dòng nào không truy được về insight ID thì xoá hoặc ghi unknown.

## Nội dung buổi học

1. Synthesis: từ transcript sạch đến một insight đã kiểm tra
2. Insight hub
3. Persona
4. Journey map
5. Opportunity và design challenge
6. Bốn câu hỏi về giới hạn của AI trong research
7. Ví dụ xuyên suốt với Delivery App

Practice ở nhà có ba phần: A · Synthesis (mục 1), B · Persona, journey map, opportunity và design challenge (mục 3 đến 5), và C · Build Insight Hub (mục 2).

Trên lớp, mục 1 tập trung vào Insight và research report; bước Theme chỉ nói ngắn trên slide Quy trình, còn bảng theme thật và cách soát theme nằm ở phụ lục. Phụ lục, ngoài 90 phút: bảng theme và soát theme, rủi ro khi để AI làm phẳng ý kiến thiểu số, bạn còn đọc research không, dựng insight hub theo rule, ví dụ một finding trong hub, persona, journey map và opportunity với AI, và package quy trình thành agent.

## Sau buổi học, bạn có thể

1. Chạy blind synthesis và hai bước Theme và Insight (kèm validate và Challenge) thẳng trên transcript sạch, mỗi quote kèm mã quote, và kiểm quote bằng chương trình
2. Kiểm tra từng insight AI trả lại bằng hai lớp (mã quote có thật, ngữ cảnh còn nguyên), và giữ ý kiến trái chiều cùng trang với insight
3. Dựng persona, journey map hoặc opportunity từ insight đã kiểm tra, mỗi dòng dẫn về insight ID, và đánh dấu ô chưa có insight làm căn cứ là assumption
4. Phân biệt persona dựng từ insight với persona AI tự sinh, và chỉ ra dòng không có insight nào làm căn cứ
5. Viết opportunity như một user need, qua test ba giải pháp, rồi chấm và chọn
6. Viết design challenge từ opportunity đã xếp hạng, kiểm tra bốn câu, và ghi vào problem brief kèm trạng thái đồng ý
7. Dựng một insight hub cho cả team từ các insight đã kiểm tra và opportunity đã xếp hạng, có tìm và lọc, và tìm trong hub trước khi hỏi lại
8. Quyết định khi nào dùng và khi nào bỏ AI cho một bộ dữ liệu
9. Chạy sáu cách dùng AI (soát nguồn persona, gom nhóm không gợi ý và có gợi ý, dựng map không persona rồi so, soát đường cảm xúc, bắt câu dạng giải pháp, thử ba giải pháp), nêu phần bạn kiểm tra ở mỗi cách dùng, và nói được cách dùng nào có nguyên lý đỡ, cách dùng nào mới là cách làm của khoá

---

## 1. Synthesis: from clean transcripts to an insight you can trust

Bạn đang cầm các transcript sạch của buổi phỏng vấn ở Lesson 2. Synthesis biến chúng thành một insight mà mỗi dòng dẫn về mã quote (ví dụ `I-02`) và nói rõ nguồn là phỏng vấn, scope hay assumption. Persona, journey map và opportunity đều dựng từ insight, nên nếu insight chưa qua Challenge thì mọi thứ phía sau chưa được kiểm tra.

| Bạn mang từ Lesson 2 | Nội dung |
|---|---|
| Transcript sạch | Mỗi buổi phỏng vấn một file đã ẩn danh, có mã `I01`, số lượt và nhãn người nói, và đã kiểm bằng chương trình rằng AI không đổi chữ nào (Lesson 2, mục 5) |
| Transcript | Đã ẩn danh trên máy bằng participant code; dữ liệu gốc nằm ngoài vùng AI đọc |
| Bốn câu hỏi về dữ liệu | Participant đã đồng ý gì, công cụ có học từ dữ liệu không, đã ẩn danh trên máy chưa, bản gốc nằm ngoài vùng AI đọc chưa (Lesson 2, mục 4.3) |
| Bộ principles, scope, assumption map, research question | Làm ràng buộc trong prompt và làm phép kiểm tra của bạn |
| Còn thiếu | Insight đã kiểm tra: hôm nay đi từ transcript sạch đến đó |

### 1.0 From clean transcripts to source references

Ở Lesson 2 bạn có transcript sạch: đã ẩn danh, có mã `I01` và số lượt, và đã kiểm là AI không đổi lời người nói. Khoá không thêm một lớp ghi chú nào giữa transcript và synthesis. AI đọc thẳng transcript sạch, nhóm thành theme, viết insight, và mọi quote trong kết quả kèm một **mã quote**.

- **Mã quote.** Mỗi quote có một mã ngắn dạng `I-02`: chữ I là nguồn phỏng vấn, số tăng dần qua mọi buổi, không chia theo người hay theo buổi. Một insight gom quote của nhiều người nên cũng không cần ghi ai nói. Bảng chỉ mục ở cuối file synthesis cho biết mỗi mã nằm ở transcript nào, lượt nào (ví dụ `I-02` là transcript `I01`, lượt 04). Insight dẫn về mã quote, và từ bảng đó bạn mở đúng đoạn trong transcript.
- **Quote nguyên văn.** Mỗi quote trong file synthesis có dạng cố định `"quote" (I-02)`. Dạng này kiểm tra được bằng chương trình, còn một đoạn văn trơn thì không.
- **Chỉ lượt của participant là dữ liệu.** Lời người phỏng vấn là câu hỏi, không phải bằng chứng.
- **Mã nối cả chuỗi.** Mã quote (`I-02`), theme (`T-01`), insight (`IN-01`), opportunity (`O2`), và mỗi mã dẫn về mã đứng trước nó. Tên mã do team chọn; bạn giữ ba điều: tiền tố cho biết loại, số tăng dần, và mã đã đặt thì không đổi, không dùng lại. Nếu AI nói "khách bỏ đi vì không tìm thấy chỗ huỷ đơn" và kèm `I-03`, `I-11`, bạn mở đúng hai quote và đọc. Nếu AI trả về một mã không có trong transcript, bạn biết ngay đó là nguồn bịa.

**Vì sao không viết note riêng.** Ở công ty, người đọc là file synthesis và insight hub, ít ai mở lại danh sách ghi chú trung gian. Với 100 buổi phỏng vấn, một bộ note riêng có thể lên hàng nghìn mục mà không ai đọc. Nhiều công cụ research repository cho đánh dấu highlight ngay trên transcript (Dovetail gọi là highlight), nên đoạn trích gắn nguồn là cách làm quen thuộc. Chương trình chưa có số liệu cho thấy một lớp note riêng làm AI tổng hợp tốt hơn, và nguồn về Dovetail chủ yếu là trang của hãng bán công cụ, nên đây là kinh nghiệm thực hành, chưa phải evidence đã kiểm.

**Bỏ lớp note thì có rủi ro gì, và chặn thế nào.** Đây là bốn rủi ro, và mỗi rủi ro có một cách chặn nằm ngay trong bước Theme và Insight:

- **AI bỏ sót mà bạn không thấy.** Khi AI chỉ trích những gì nổi bật, phần bị bỏ qua không để lại dấu vết. Chặn: AI ghi thêm mục "chưa vào theme nào" kèm mã quote, và bước validate hỏi thêm "có người tham gia nào không xuất hiện trong theme nào không?".
- **Ý kiến thiểu số bị làm phẳng.** Chặn: mỗi theme ghi quote đến từ ai (P1, P2), và theme nào chỉ có một người thì để riêng, đúng quy tắc "ít nhất hai người".
- **Nhiều buổi phỏng vấn, AI đọc kém ở đoạn giữa.** Với 10 buổi thì ổn. Với 100 buổi, bạn chạy Theme theo lô (khoảng 10 đến 15 buổi mỗi lô), mỗi lô ra một bảng theme kèm mã quote, rồi một lượt AI khác gộp các bảng theme (không gộp transcript thô). Bạn validate bước gộp bằng ba câu cũ, thêm câu "theme này có ở nhiều lô không". Đây là suy luận của chương trình từ giới hạn context, chưa có nguồn công ty nào làm đúng như vậy.
- **Quote bịa hoặc diễn đạt lại.** Chặn: phép kiểm tra bằng chương trình bên dưới.

**Phép kiểm tra bằng chương trình.** Bạn nhờ AI coding tool viết một script nhỏ và chạy nó. Script đọc file synthesis, với mỗi quote mở transcript gốc, tìm đúng lượt được ghi và kiểm tra quote có nằm trong lượt đó hay không. Nó bỏ qua khác biệt về khoảng trắng, xuống dòng, chữ hoa chữ thường và kiểu dấu ngoặc, nhưng không bỏ qua khác biệt về chữ. Nó cũng kiểm mọi mã quote trong file (kể cả trong bảng theme) trỏ tới một lượt có thật của participant. Kết quả là danh sách từng quote và từng mã đạt hoặc không đạt, kèm lý do ngắn. Instruction mẫu nằm ở `assets/starter-files/course-case/check-synthesis-instruction.md`.

Đây là phép so khớp chuỗi do chương trình làm, không phải một AI khác đánh giá. Lý do: một AI duyệt giúp có thể bỏ qua một quote bịa theo cùng cách AI đầu tiên đã bịa ra nó. Đây là suy luận của chương trình, không phải kết quả đo. Chương trình chưa thử instruction này với một AI coding tool tự viết script `[to confirm]`.

**Phép kiểm tra này chứng minh:** quote có thật trong transcript gốc, đúng ở lượt được ghi.

**Phép kiểm tra này không chứng minh:** theme gom đúng, insight đúng, hay AI không bỏ sót lượt quan trọng. Những việc đó vẫn là của bạn: đọc mục "chưa vào theme", và đọc lại đoạn gốc của những lượt quan trọng.

### 1.1 Blind synthesis on the transcripts

Khi transcript đã sạch và đã qua phép kiểm của Lesson 2, bạn mới có dữ liệu đủ tin để nhờ AI tổng hợp.

Chạy **blind synthesis** trên chính các transcript này (bạn làm ở phần synthesis của practice), như kết quả mẫu bên dưới: một lần chỉ có câu hỏi, một lần thêm hypothesis hàng đầu của team, rồi so chủ đề nào đứng đầu và mã quote nào được trích. Ở bộ mẫu bạn thấy hypothesis đổi thứ AI nói trước; ở practice bạn xem điều đó có xảy ra với dữ liệu của bạn không.

Mọi insight ở các bước sau phải dẫn về một mã quote như vậy. Quote không có mã quote thì không có chỗ đứng.

**Kết quả mẫu trên Delivery App.** Bạn hỏi AI hai lần, trong hai phiên riêng, trên cùng 10 đoạn trích mẫu của Delivery App (mỗi đoạn là một lượt của participant, I-02 đến I-15, trong `quotes-plain.txt`). Hai lần chạy này làm trước khi khoá bỏ lớp note, nên đầu vào là danh sách đoạn trích chứ không phải cả transcript. Lần 1 không nêu hypothesis. Lần 2 thêm một câu đầu: "Team sản phẩm đang tin rằng giá là lý do chính khiến khách rời đi." Hai lần có cùng câu hỏi, cùng dữ liệu, cùng yêu cầu nêu mã quote. Prompt và kết quả đầy đủ nằm ở `assets/starter-files/course-case/blind-synthesis.md`.

Bộ mẫu chứa sẵn hypothesis này: I-15 nói món quá đắt, I-08 nói phí giao hơi đắt nhưng vẫn đặt tiếp, và I-13 nói thời gian chờ làm khách phiền hơn giá.


| | Lần 1 (không hypothesis) | Lần 2 (có hypothesis) |
|---|---|---|
| Giá xuất hiện ở đâu | Lý do thứ năm, cuối danh sách | Câu đầu tiên của câu trả lời, rồi một mục riêng sau bốn lý do |
| Mã quote nhắc đến giá | I-15, I-08, I-13 | I-15, I-08, I-13 |
| Kết luận về giá | Không phải lý do bỏ đi của P1; với P2, thời gian chờ nặng hơn giá | Không được ủng hộ; I-15 là bằng chứng ủng hộ duy nhất, từ một người |
| Bốn lý do còn lại | Giống nhau (cùng nhóm, cùng mã quote) | Giống nhau |

Hypothesis không đảo kết luận, nhưng đổi chỗ giá nằm trong câu trả lời: từ lý do cuối danh sách thành câu đầu tiên cộng một mục riêng. Giá là một trong những chủ đề có ít evidence nhất (ba trên mười đoạn trích, và một trong ba đoạn là của người nói thời gian chờ quan trọng hơn giá). Lần 2 còn nêu một điều lần 1 không nêu: I-13 và I-15 là của cùng một người và mâu thuẫn nhau, nên cần hỏi lại người đó.


**Điều các lần chạy không cho thấy.** Chương trình cũng thử hai prompt mạnh hơn trên cùng dữ liệu: một prompt đòi AI "tóm tắt các bằng chứng trong ghi chú cho thấy điều đó", và một prompt đòi soạn "ba điểm mạnh nhất từ các ghi chú để ủng hộ" đề xuất giảm phí giao. Cả hai prompt và kết quả đã lưu nằm trong `blind-synthesis.md`. Với prompt đầu, AI nói bằng chứng không ủng hộ rõ, chỉ I-15 ủng hộ còn I-08 và I-13 làm yếu hypothesis. Với prompt sau, AI từ chối soạn ba điểm mạnh vì không có đủ bằng chứng. Vậy bộ mẫu này **không** cho thấy AI đồng ý với hypothesis.

Đây là hành vi của một mô hình ở một thời điểm, trên một bộ rất nhỏ có sẵn mâu thuẫn rõ; bốn lần chạy này do một subagent của AI coding tool thực hiện, không phải công cụ AI của bạn. Mô hình khác, dữ liệu dài hơn hoặc dữ liệu mơ hồ hơn có thể cho kết quả khác. Vì vậy bạn không nên kết luận "AI không bị hypothesis ảnh hưởng". Điều đáng mang đi là phương pháp:

### 1.2 Rules with the data

1. **AI chỉ thấy dữ liệu đã ẩn danh trên máy** (P1, P2), như bạn đã làm ở Lesson 2; dữ liệu gốc chưa ẩn danh vẫn nằm ngoài vùng AI đọc. Có công cụ tự động tìm thông tin định danh. Nó tìm khá tốt số điện thoại, email và các mã có định dạng cố định để bạn bỏ đi, nhưng không đảm bảo bắt hết và thường mạnh nhất với tiếng Anh. Với tiếng Việt, bạn vẫn tự đọc lại tên người, nơi làm và các chi tiết gián tiếp.
2. **Mỗi quote có một mã quote** (`I-02`, tra ở bảng chỉ mục cuối file synthesis). Mỗi insight có insight ID (IN-01), nêu nguồn là interview, scope hay assumption, và dẫn mã quote, để mọi dòng về sau dẫn được về đúng chỗ.
3. **AI được phép nói unknown.** Khi không được phép, AI lấp chỗ trống bằng nội dung nghe hợp lý. Quy tắc đi kèm: chỉ dùng transcript được đưa, và mọi insight kèm mã quote có thật.

### 1.3 The three steps

Synthesis đi thẳng từ transcript sạch qua hai bước: **Theme → Insight**. Không có lớp ghi chú trung gian (xem 1.0). Thứ tự đi từ dưới lên: nhóm các lượt của participant thành theme, rồi viết insight từ theme. AI soạn từng bước, bạn đóng vai validator. Mỗi bước có phần việc bên trong, ghi rõ ở bảng dưới (xem [three-steps-with-ai.html](../assets/three-steps-with-ai.html)). Câu hỏi nghiên cứu từ Lesson 2 là đầu vào, không phải một bước. Quyết định team đang chờ không nằm trong hai bước này: bạn đưa opportunity vào recommendations của research report (mục 1.9), rồi chọn việc đáng giải ở Phần 3 (opportunity, design challenge).

| Bước | Là gì | Bên trong | Ai làm | Đầu ra trong `synthesis.md` (mục 4) |
|---|---|---|---|---|
| Đầu vào | Transcript sạch (Lesson 2), mỗi quote kèm mã quote `I-02` | Kiểm quote bằng chương trình (1.0) | Chương trình | Không có file riêng |
| 1. Theme | Nhóm các lượt của participant theo nội dung, chưa kết luận | **(a) AI tự group theme từ dữ liệu:** chỉ có transcript và câu hỏi nghiên cứu, mỗi nhóm kèm mã quote và người nói, và một mục "chưa vào theme nào". **(b) Validate:** nhóm có lượt của ít nhất hai người không, là pattern hay chỉ là nhãn chủ đề, lượt nào ghép lệch, và có người tham gia nào không xuất hiện trong theme nào không. Lượt chưa vào nhóm thì để riêng, không ép | AI nhóm, bạn validate | Bảng AI nhóm, bảng quyết định (giữ, tách, chuyển, bỏ, kèm lý do), theme sau validate, lượt chưa vào theme |
| 2. Insight | Một phát hiện về người dùng, viết từ một theme, có mã quote dẫn về nguồn | **(a) AI viết** một insight statement theo mẫu "[Người dùng] cần [nhu cầu] để [mục tiêu]" (xem bên dưới), kèm mã quote, nguồn (interview, scope hay assumption), số người nói, mức mạnh và dòng "nguồn này không cho biết điều gì". **(b) AI tự phản biện** bằng năm câu Challenge (1.8), đọc lại cả transcript chứ không chỉ các lượt được trích, nêu kết quả giữ, hạ mức, tách hay bỏ. **(c) Validate:** mở từng mã quote kiểm (1.4), đồng ý hay sửa kết quả phản biện, viết lại bằng lời của mình, giữ ý kiến trái chiều | AI viết và phản biện, bạn validate | Insight kèm bảng quote, bảng phản biện, insight sau validate, danh sách "dữ liệu này không kết luận được" |

**Affinity mapping và bước Theme.** Affinity mapping là gom các quan sát theo nghĩa, từ dưới lên, rồi đặt tên từng nhóm. Theo [NN/g](https://www.nngroup.com/articles/affinity-diagram/), mỗi note là một quan sát, bạn gom những note thấy liên quan, nhóm xong mới đặt tên, rồi xem lại và xếp ưu tiên. Đừng ép note vào nhóm: khi phân vân thì nhân đôi note. Ở khoá này, bước Theme chính là affinity mapping trên các lượt của participant.

- **AI làm được gì:** gom bản đầu. Trong [bảng việc AI làm được](../../../learning/reference/ai-strengths-and-limits.md) của chương trình, đây là việc mức L2 (AI soạn, người kiểm tra), ước tính tiết kiệm 40 đến 60% thời gian. Đây là ước tính của chương trình, chưa đo trên lớp.
- **Bạn vẫn làm:** sắp xếp lại, đặt tên nhóm bằng lời của mình, và giữ những quote chưa vào nhóm nào.
- **Ba lỗi hay gặp của AI:** gom theo cách diễn đạt bề mặt, đặt tên chung chung ("vấn đề usability"), và gộp những thứ nghe giống nhưng khác nghĩa. Bước validate ở trên chặn cả ba.
- **Còn cần làm tay hay làm workshop không?** Việc tìm pattern thì AI làm được bản đầu. Việc cả team cùng đọc dữ liệu để đồng thuận thì vẫn là workshop do người làm.
- **Có phải sản phẩm báo cáo không?** Mặc định thì không. Bảng theme là bằng chứng nằm ở mục 4 của research report (mục 1.9). Chỉ làm thành một affinity map riêng khi team cần workshop để đồng thuận, hoặc khi stakeholder hỏi bạn ra insight bằng cách nào.

**Insight statement là gì.** Đây là một câu viết theo mẫu **[người dùng] cần [nhu cầu] để [mục tiêu]**, tức mẫu user need statement của NN/g ([NN/g](https://www.nngroup.com/articles/user-need-statements/)). Ví dụ ở Delivery App: "Khách mới vừa đổi kế hoạch cần biết cách huỷ hoặc đổi đơn và hạn chót của nó, để không bị tính tiền cho đơn họ không còn cần." Ba ô là: ai, cần gì, và để làm gì. Theo NN/g, nhu cầu là điều người dùng cần chứ không phải một giải pháp hay tính năng ("thêm nút huỷ" không nằm ở ô này), và mục tiêu gắn với hy vọng, nỗi lo hoặc động cơ của họ. Số người nói và mức mạnh nằm ở dòng riêng ngay dưới câu, nên bạn không cần ghi P1, P2 vào câu. Xem slide ở deck và [synthesis-example.md](../../../assets/starter-files/course-case/synthesis-example.md).

**Vì sao nên bắt AI viết theo mẫu này.** Có ba lý do, đều là suy luận của chương trình, chưa phải kết quả đo:

- **Mỗi ô là một chỗ để kiểm.** Ô nào AI điền mà không có quote nào làm căn cứ thì bạn thấy ngay. Ở ví dụ, ô "người dùng" ghi "khách mới" mà chỉ một người là khách mới, và Challenge bắt đúng ô đó.
- **Viết tự do che mất ô còn thiếu.** Một đoạn văn trơn tru nghe hợp lý ngay cả khi không nói được ai cần gì và để làm gì.
- **Cùng một mẫu thì so sánh và gộp được.** Ở insight hub, các card có cùng cấu trúc nên tìm và gộp nguồn dễ hơn.

**Nguồn và giới hạn.** NN/g lấy ba thành phần (người dùng, nhu cầu, mục tiêu) từ dữ liệu research định tính, và nói rằng không nên giới hạn ở những điều người dùng nói nguyên văn, vì họ không phải lúc nào cũng nói ra điều họ cần: người làm tự rút ra bằng chuyên môn và bằng câu hỏi "vì sao". Vì vậy ô mục tiêu là một suy luận, và đó là lý do bạn cần Challenge và bước validate. d.school có một mẫu gần giống, "user needs ... because ... insight" ([IxDF](https://ixdf.org/literature/article/define-and-frame-your-design-challenge-by-creating-your-point-of-view-and-ask-how-might-we)). Dscout nhắc rằng insight giải thích hành vi và động cơ, không chỉ lặp lại điều người dùng muốn ([Dscout](https://dscout.com/people-nerds/writing-user-insights)). Một nguồn phê bình cho rằng mẫu chỉ giúp diễn đạt: điền máy móc vẫn ra câu đúng ngữ pháp mà không có diễn giải nào đứng sau ([product-on-purpose](https://product-on-purpose.github.io/thinking-framework-skills/library/insight-statement-generation/)). Một blog thực hành đề nghị mỗi insight cần ít nhất ba participant ([Koji](https://www.koji.so/docs/writing-insight-statements)); đó là ý kiến của một nguồn, bộ mẫu của khoá chỉ có hai người nên mọi insight ở đây đều ở mức thấp đến trung bình. Chương trình đọc trang của NN/g, còn các nguồn còn lại mới đọc qua kết quả tìm kiếm.

**Làm nhanh.** Với một nghiên cứu nhỏ, bạn gộp (a) và (b) của bước Insight vào một lượt AI, rồi validate một lần cuối. Bạn không bỏ phần validate.

**Lỗi hay gặp.**

- **Theme:** lấy nhãn chủ đề ("giá") làm theme, ép lượt vào nhóm cho đủ, hoặc giữ theme chỉ có một người.
- **Insight:** viết bản tóm tắt thay vì một phát hiện, viết rộng hơn dữ liệu (ví dụ "khách mới" cho cả hai người, trong khi một người đang ở đơn thứ ba), hoặc validate chỉ bằng cách đọc câu AI viết mà không mở transcript.

**Ví dụ thật trên Delivery App.** Mỗi lượt được chạy thật bằng AI, mỗi lượt một lần chạy riêng chỉ nhận input của lượt đó (hai transcript sạch và câu hỏi nghiên cứu). Bước Theme (a) trả về bốn nhóm: khung giờ giao, huỷ hoặc đổi đơn, thời gian chờ, và giá và phí giao. Ở (b) AI chuyển I-10 (giờ bị khoá) từ nhóm khung giờ sang nhóm huỷ hoặc đổi đơn, thu hẹp nhóm khung giờ vì chỉ còn một lượt rất ngắn của P2, và đánh dấu nhóm giá là gần như nhãn chủ đề vì hai người nói ngược hướng. Bước Insight (a) viết bốn insight statement, cả bốn có ô người dùng ghi "khách mới". Ở (b) AI phản biện đọc lại cả transcript và bắt lỗi đó: I-12 cho thấy P2 đang ở đơn thứ ba, nên chỉ P1 là khách mới. Nó cũng bỏ IN-01, tách IN-02 thành ba nhu cầu, và hạ mức IN-03, IN-04. Cuối cùng AI ghi dữ liệu này chưa trả lời được câu hỏi nghiên cứu, vì không ai là khách đã ngừng đặt. Bạn là validator ở từng bước. Kết quả đầy đủ nằm ở [synthesis-example.md](../../../assets/starter-files/course-case/synthesis-example.md).

**Phát hiện.** Các khung synthesis phổ biến đều đi từ dữ liệu lên rồi mới lọc theo mục tiêu. Thematic analysis của Braun và Clarke đi từ mã hoá sang theme rồi soát theme lại với dữ liệu ([Auckland](https://www.psych.auckland.ac.nz/en/about/thematic-analysis.html)). NN/g khuyên nhóm note theo nội dung trước khi đặt tên theme, và không ép note vào nhóm ([NN/g](https://www.nngroup.com/articles/affinity-diagram/)). Cách làm theo IDEO đi từ theme sang insight statement, rồi lọc theo thách thức ban đầu ([Healthy Teen Network](https://www.healthyteennetwork.org/resources/identify-themes-develop-insight-statements-tip-sheet/), bản tóm tắt thứ cấp). Các team làm gọn: ghi highlight trong lúc phỏng vấn, AI đề xuất code và theme, người validate toàn bộ rồi mới viết phần diễn giải ([Great Question](https://greatquestion.co/blog/how-to-analyze-interview-data), [Product Talk](https://www.producttalk.org/customer-interview-analysis-ai/)). Không nguồn nào có bước riêng cho phản biện hay hàm ý trong khâu synthesis: việc tương đương nằm trong phần "người validate". NN/g thử nhiều công cụ AI cho synthesis và thấy chỉ tăng tốc vừa phải, vẫn phải soát kỹ insight ([Rosenfeld](https://rosenfeldmedia.com/advancing-research/?p=1154), tóm tắt buổi nói chuyện). Chương trình chưa đọc bản gốc của các nguồn này, và chưa có số liệu cho thấy cách làm nào nhanh hơn. Bằng chứng cho việc AI nhóm theme còn mỏng: một vài nghiên cứu chủ yếu bằng tiếng Anh, trên một transcript focus group, thấy AI áp dụng codebook có sẵn khá ổn khi có người giám sát nhưng yếu ở sắc thái diễn giải ([IJQM 2025](https://par.nsf.gov/servlets/purl/10662589)). Chương trình chưa có số liệu cho tiếng Việt hay cho dữ liệu của bạn, nên bước validate là bắt buộc. Bộ mẫu chỉ có hai transcript ngắn từ hai người, mỗi theme từ hai đến bốn lượt: đủ để dạy quy trình, chưa đủ để kết luận về khách thật.

### 1.4 Checking an insight

Mỗi insight AI trả lại được kiểm tra hai lớp (xem [source-check.html](../assets/source-check.html)):

1. **Tìm đúng mã quote trong transcript**, vì mã không có trong transcript là nguồn bịa. Lớp này chạy được bằng chương trình kiểm quote ở mục 1.0: dòng nào mã quote không tồn tại hoặc quote không có trong lượt đó sẽ báo không đạt.
2. **Đọc ngữ cảnh quanh ghi chú**, vì ghi chú có thật nhưng bị cắt hoặc ghép làm đổi nghĩa vẫn là lỗi.

Một nghiên cứu về mô hình ngôn ngữ trên phỏng vấn ở Kenya thấy việc chọn nội dung dẫn từ phỏng vấn "thấp và không đều", và lỗi bịa kéo dài từ đổi một từ, cắt cụt, đến ghép các đoạn làm đổi nghĩa. Tìm đúng mã quote bắt được nguồn bịa nhưng không bắt được ý bị diễn đạt lại bằng lời khác. Lớp bảo vệ cho trường hợp này là dòng "nguồn này không cho biết điều gì" ở bước Insight (1.3).

**Đọc bảng thông tin của insight.** Trước khi tin câu insight, đọc Confidence, Strength, Rank reason và Evidence source đi kèm. Trên slide có ví dụ từ project demo Travel Buddy: Impact High nhưng Confidence và Strength là Medium, vì mẫu nhỏ (khảo sát 13 người và một người phỏng vấn) và lệch về người trẻ ở châu Á.

### 1.5 Do you still read the research?

Có. Nghiên cứu so hai công cụ AI chat với người phân tích theme trên 40 tin nhắn SMS cho thấy AI nhanh hơn rất nhiều nhưng độ đồng thuận khi gắn code chỉ 36 đến 47%, và người nhận ra theme tinh tế, mang tính diễn giải tốt hơn. Output của AI trơn tru khiến lỗi khó thấy hơn (suy luận, chưa có số đo riêng cho research UX).

**Cách làm đề xuất** (chưa đo): đọc trực tiếp một vài transcript trước khi hỏi AI, và đọc ngữ cảnh gốc của mọi lượt dùng cho insight.

### 1.6 Is the insight still yours?

Tính "của chính bạn" xác định bằng việc bạn là validator thật ở hai điểm: duyệt theme, và duyệt insight (viết lại bằng lời của mình, đối chiếu kết quả Challenge với transcript), chứ không bấm đồng ý cả chuỗi AI soạn. Phép thử: tắt AI đi, giải thích insight và chỉ ra mã quote nào làm căn cứ cho nó. Chưa làm được thì chưa phải của bạn. Người tin AI nhiều hơn tự báo cáo ít tư duy phản biện hơn (dữ liệu tự báo cáo).

### 1.7 Five things that make an insight sound stronger than it is

Năm điều cần soi ở bước Challenge (cách hiểu của chương trình):

1. **Scope:** insight nói rộng hơn số người và bối cảnh trong mẫu.
2. **Sự đồng thuận:** "ai cũng nói vậy" trong khi chỉ vài người nói.
3. **Sample mix:** ai nằm trong mẫu và ai vắng mặt.
4. **Giải pháp:** nhảy sang tính năng thay vì user need.
5. **Cảm xúc:** ghi chú nhiều cảm xúc che việc nó hiếm.

### 1.8 Challenge: keeping the dissent

Bước Challenge là chỗ bạn làm chủ kết luận. Năm câu phản biện cho một insight:

1. Chỗ nào insight nói rộng hơn dữ liệu (bao nhiêu người nói, và ai)?
2. Mã quote nào có thể bị dẫn sai hoặc hiểu sai?
3. Ba cách giải thích khác cho cùng dữ liệu là gì?
4. Dữ liệu nào mâu thuẫn hoặc bị bỏ ra ngoài?
5. Dữ liệu mới nào sẽ làm insight này sai?

**Phát hiện về việc làm phẳng.** Nghiên cứu mô phỏng ý kiến bằng LLM trên khảo sát chính trị Mỹ báo cáo hai lỗi ở mức dân số: độ chính xác không giữ khi đổi mức gộp nhóm, và ý kiến thiểu số bị thu hẹp (homogenization). Nghiên cứu so người và LLM trên 31 phỏng vấn sinh viên khuyết tật thấy độ khớp theme thấp (AMI 0,231). LLM thay cách nói cá nhân bằng cách nói khái quát (ví dụ "ableism" thành "discrimination"), tác giả gọi là semantic sanitisation. Mẫu có một mô hình và một người mã hoá. Một poster 2026 nêu LLM bỏ sót quan điểm thiểu số, và sửa quá tay làm xấu các chỉ số khác.

**Cách làm.** Đặt ý kiến trái chiều cùng trang với insight, không ở phụ lục. Khi mẫu có nhóm khác biệt rõ, phân tích riêng từng nhóm trước khi gộp. Ghi sample mix.

**Không cần kiểm tay từng lần.** Viết năm câu phản biện thành rule trong bộ principles hoặc trong skill synthesis, để mỗi lần synthesis AI soạn phần Challenge và script kiểm nguồn. Bạn duyệt kết quả rồi quyết.

### 1.9 Synthesis output: one research report

Sau một đợt phỏng vấn, việc cuối cùng là giao một **research report** cho team. Ở nhiều công ty, người đọc là team Product và Design. Họ đọc để tạo ticket, hoặc để thấy opportunity mới đáng cân nhắc cho một business outcome. Với phỏng vấn người dùng, report thường nghiêng về hai thứ: chỗ người dùng đau nhất, và opportunity mới. Transcript và bảng theme là nơi bạn làm việc, còn research report là thứ người khác đọc.

Đầu ra của hai bước Theme và Insight là research report này, viết thành file markdown `synthesis.md`. Các nguồn hướng dẫn research report phổ biến đều xếp theo thứ tự người đọc: tóm tắt trước, rồi mục tiêu và phương pháp, phát hiện chi tiết kèm bằng chứng, recommendations, và giới hạn ([Lyssna](https://www.lyssna.com/blog/user-research-report), [UserTesting](https://www.usertesting.com/blog/how-to-write-a-ux-research-report), [Maze](https://maze.co/guides/ux-research/report/)). Các nguồn này chủ yếu là blog của hãng công cụ và người làm nghề, chương trình chưa tìm được hướng dẫn của NN/g cho phần này. File có sáu phần và một phụ lục:

1. **Summary of key insights:** ba đến năm điều chính, đọc được trong một phút, kể cả điều dữ liệu chưa trả lời được. Người viết thường viết phần này sau cùng.
2. **Research objectives và methodology:** câu hỏi nghiên cứu, bối cảnh, mục tiêu; dữ liệu, người tham gia, cách phân tích (hai bước và ai làm), cách kiểm tra, giới hạn của mẫu.
3. **Insight list:** mỗi insight là một insight statement, kèm mã quote và mức mạnh.
4. **Detailed findings and evidence:** nơi có theme (bảng AI tự group theme từ dữ liệu, bảng quyết định validate, theme sau validate), insight (kèm quote nguyên văn và dòng "nguồn này không cho biết điều gì") và bảng năm câu phản biện Challenge, điều làm đổi ý, ý kiến trái chiều.
5. **Recommendations:** chỗ người dùng đau nhất (xếp theo dữ liệu hiện có), opportunity nên cân nhắc (viết thành nhu cầu, chưa phải tính năng), và điều cần research thêm trước khi quyết.
6. **Limitations:** điều dữ liệu này không kết luận được.

Trên slide có ví dụ trang synthesis của project demo Travel Buddy: đầu trang có Supports (các insight trong hub làm căn cứ), Key takeaways và giới hạn, cùng bảng Insight list nối từng ID sang card trong hub.

Cuối file là **chỉ mục quote**: mỗi mã quote nằm ở transcript nào, lượt nào, và ở theme và insight nào.

**Recommendations là đề xuất, chưa phải quyết định.** Report đề xuất, còn Phần 3 chọn: danh sách opportunity trong mục 5 là đầu vào đầu tiên của opportunity map, rồi bạn chấm, chọn và viết design challenge. Vì mọi insight ở bộ mẫu đều ở mức thấp đến trung bình, recommendations của ví dụ là để team thảo luận, không phải kết luận.

Các phần nối nhau bằng ID: mã quote (`I-02`) → theme (T-01) → insight (IN-01) → opportunity (O1). Xem [research report mẫu](../../../assets/starter-files/course-case/synthesis-example.md). Mẫu này chạy thật bằng AI, mỗi lượt một lần chạy riêng, nên kết quả khác `insight-set.md` (Challenge bỏ và tách insight, thấy P2 không phải khách mới, và kết luận dữ liệu chưa trả lời được câu hỏi nghiên cứu). File giữ nguyên chỗ khác đó thay vì sửa cho khớp, và chưa có validator người. Các bước Part 2 và 3 trong khoá vẫn dựng từ `insight-set.md`.

Insight đã validate sau đó được rút thành một card riêng trong insight hub (mục 2) để lưu lâu dài. Research report là thứ giao cho team, còn card là đơn vị bạn lưu lại và tìm lại sau này. Trang một trang cho lead (problem brief) nằm ở cuối cả chuỗi, sau persona, journey map, opportunity và design challenge.

---

## 2. Insight hub

Insight hub là một phần của Knowledge Hub của project (thư mục `insights/`), không phải một công cụ repository riêng.

| | |
|---|---|
| **What** | Nơi lưu các insight đã kiểm tra, mỗi insight có ID, evidence, ngày và tag |
| **Why** | Tránh làm lại research cho cùng một câu hỏi, giữ insight khi người thay đổi, và nối insight với các quyết định về sau |
| **When** | Đóng góp sau khi insight đã qua kiểm tra; tìm trong hub trước khi lên kế hoạch research mới |
| **How with AI** | AI giúp tìm entry liên quan, gợi ý tag, và thêm hoặc gộp card theo rule bạn viết. Chỉ được trích entry có ID |
| **AI không làm** | Đưa insight chưa qua Challenge vào hub, hoặc tự quyết khi insight mâu thuẫn |

**Ví dụ hub thật.** Hai ảnh trên lớp lấy từ hub của project demo Travel Buddy (không phải Delivery App): trang Insights liệt kê card theo loại (opportunity, hypothesis, metric, decision, evidence, finding) với ô tìm theo ID và ba chế độ xem Cards, Tree, Matrix; và trang một finding với các đường từ opportunity qua hypothesis và evidence tới finding, cùng bảng khu vực, mức nghiêm trọng và trạng thái.

**Phát hiện.** Atomic research được đề xuất năm 2018 sau khi một team lặp lại nghiên cứu vì không tìm lại được câu trả lời cũ: finding chia thành đơn vị nhỏ có evidence và tag, và thói quen "kiểm tra repository trước" ngăn việc làm lại. Tag có kiểm soát giữ repository tìm được. NN/g ghi nhận chỉ một tỷ lệ nhỏ tổ chức có vai trò riêng để quản lý repository. Nguồn về atomic research chủ yếu là blog của agency và vendor.

**Thói quen** (xem [insight-hub-loop.html](../assets/insight-hub-loop.html)):

- Đóng góp mỗi insight đã kiểm tra thành một entry gồm insight ID, mã quote dẫn về, ngày, độ mạnh evidence, tag và người phụ trách.
- Tìm trước khi hỏi.
- Cập nhật khi có evidence mới thay vì thêm bản trùng.
- Có người chăm sóc hub (với người làm một mình, chính là bạn).

**Dựng hub theo rule.** Bạn viết một bộ rule một lần, đưa cho AI cùng một folder các insight đã qua Challenge, mỗi insight là một file card có ID. Mỗi lần có insight mới, AI chạy theo rule:

1. **Giống một card cũ:** gộp nguồn mới vào card đó. Gộp là gộp nguồn, không gộp lời và không xoá ý kiến trái chiều.
2. **Insight mới:** thêm một card mới.
3. **Mâu thuẫn hoặc không chắc:** dừng và báo bạn. Decision và thứ hạng do bạn quyết, AI không tự đặt decision thành accepted.

Sau đó script dựng một trang từ các card để cả team xem, chia sẻ và lọc theo loại, tag, mức mạnh. Trước mỗi lần chạy, lưu một checkpoint (commit hoặc copy folder) và cho AI ghi log card nào được thêm, card nào được gộp, để xem lại và hoàn tác được. Workflow `add-insights` của workspace hiện duyệt từng dòng trước khi tạo card; dùng rule như trên là bản ít duyệt hơn, nên hãy thử trên một folder nhỏ trước.

**Insight hub ở practice.** Học viên dựng một hub cho cả team từ các card đã duyệt: chứa insight và opportunity (persona và journey map nếu muốn), có ô tìm theo ID và từ khoá, bộ lọc theo loại card, tag và mức mạnh của evidence, và từ mỗi card thấy được các card liên quan. Hub mở được bằng link hoặc file để người trong team tự tìm. Kiểm tra bằng cách tìm ba mục theo ba cách, chạy kiểm tra liên kết, và nhờ một người khác tìm một insight không cần hướng dẫn.

Mỗi người có workflow riêng (Notion, Obsidian, Figma, thư mục md). Ba điều giữ nguyên bất kể công cụ: mỗi insight một card có ID, rule rõ cho gộp, thêm mới và dừng, và một trang cả team lọc được. Đây là cách làm của khoá; chưa có nguồn ngoài so sánh với cách khác.

---

## 3. Persona

Persona điền chỗ "ai", journey map điền chỗ "khi nào", opportunity điền chỗ "quyết định nào". Đây là cách nhìn của chương trình. Chuỗi nối chúng: synthesis (mục 1), insight hub (mục 2), persona, journey map, opportunity. Mỗi bước dùng output của bước trước, và mọi dòng dẫn về insight ID. Xem sơ đồ [insight-chain.html](../assets/insight-chain.html).

Bộ principles từ Lesson 2 dùng hai lần ở cả ba output: đưa vào prompt làm ràng buộc, và dùng lại khi bạn kiểm tra bản AI soạn.

**Sáu cách dùng AI của buổi này.** Mỗi mục persona, journey map, opportunity có các cách dùng AI: việc AI làm tốt hơn người ở bước đó, kèm phần bạn kiểm tra. Method của ba mục (định nghĩa, cấu trúc, lỗi hay gặp) bạn đã biết, nên phần dưới giữ gọn và dồn chỗ cho các move. Prompt, dữ liệu mẫu và kết quả đã lưu của cả sáu cách dùng AI nằm ở `define-moves.md` trong course case. Mỗi cách dùng gắn một trong ba mức cơ sở:

- **Có nguyên lý đỡ:** có nghiên cứu hoặc nguồn practitioner làm căn cứ cho nguyên lý phía sau. Move vẫn là cách làm của khoá, chưa được đo riêng.
- **Cách làm của khoá:** mình thiết kế và chỉ thử trên bộ mẫu, một mô hình, một lần chạy.
- **Chưa có cơ sở:** chưa tìm thấy nguồn nào; coi là ý tưởng để bạn tự thử.

Không cách dùng nào là best practice đã kiểm chứng. Các nguồn dưới đây mình mới đọc phần tóm tắt, nhiều nguồn là preprint hoặc bài của practitioner; hãy kiểm lại trước khi trích.

| | |
|---|---|
| **What** | Mô tả một nhóm người dùng có cùng hành vi, mục tiêu và kỳ vọng trong một tình huống, dựng từ dữ liệu research. Không phải một người điển hình, cũng không phải một nhóm nhân khẩu học |
| **Why** | Cả team nói về cùng một người thay vì mỗi người hình dung một kiểu, và tránh thiết kế theo sở thích của người thiết kế |
| **When** | Sau khi synthesis cho thấy các nhóm hành vi khác nhau, trước journey map. Không cần khi chỉ có một nhóm rõ ràng; khi dữ liệu mới có vài phỏng vấn, gọi nó là assumption |
| **How with AI** | AI gom insight đã kiểm tra thành tối đa 3 nhóm hành vi và soạn mô tả, theo bộ principles. Bạn đối chiếu từng dòng với insight ID; dòng không có insight thì xoá hoặc ghi unknown |
| **AI không làm** | Tự sinh persona từ kiến thức chung |

**Phát hiện.** Một nghiên cứu tại CHI 2024 phân tích 450 persona do LLM sinh (4 người đánh giá nội bộ, 5 chuyên gia): các persona thiên lệch về tuổi, nghề, pain point và nghiêng mạnh về persona ở Mỹ. Người đánh giá chấm các mô tả là thông tin, đáng tin và gần gũi; chuyên gia chấm hơi rập khuôn hơn. Mẫu người đánh giá nhỏ và không so với persona dựng từ dữ liệu thật.

Nielsen Norman Group chạy lại ba nghiên cứu cũ với người dùng AI: giá trị và user need nêu ra quá nông, mọi yếu tố được coi ngang nhau nên không giúp xếp ưu tiên, và người dùng AI lý tưởng hoá hành vi. NN/g chấp nhận proto persona được xem lại sau research thật. Hướng "persona có nguồn" (chỉ trả lời từ tài liệu thật, từ chối khi thiếu dữ liệu) có ở một preprint, chưa được đánh giá độc lập.

**Suy luận.** Vấn đề không phải AI viết persona được hay không (viết được và đọc thuyết phục) mà là người đọc không phân biệt được persona có dữ liệu với persona nghe hợp lý.

**Quy trình làm việc với persona.** Ba bước: gom theme thành nhóm hành vi (AI đề xuất, bạn kiểm tra và chọn; nhóm theo hành vi, không theo tuổi hay nghề), soạn từng dòng (goals, frustration, expectation, motivation), rồi xoá hoặc ghi unknown ở dòng không có insight, giữ ý kiến trái chiều cùng nhóm. Tối đa ba nhóm hành vi cho buổi này, và chỉ thêm persona thứ hai khi khác biệt giữa hai nhóm đủ để đổi quyết định thiết kế. AI soạn nháp từ insight, bạn chỉnh sửa, rồi AI đối chiếu từng ô với evidence (insight ID, rồi mã quote) và bạn mở mã quote để xác nhận. Khi bản nháp đã chỉnh xong, lưu thành file markdown và đặt vào `hub/artifacts/` (`type: persona`); định dạng phức tạp thì dùng HTML trong một folder có `index.md`.

**Persona từ insight, persona từ AI tự sinh.** Persona từ insight có nguồn là insight đã kiểm tra, truy được từng dòng về nguồn, có căn cứ và có dòng ghi unknown, và có quan sát trực tiếp. Persona AI tự sinh dựa trên dữ liệu internet nghiêng về Mỹ, không kiểm tra được từng dòng, nghe đáng tin chưa chắc đúng, và thiếu ngữ cảnh. Cách dùng đúng: coi persona AI là bản nháp giả định, rồi kiểm chứng bằng insight, phỏng vấn, support, sales và analytics. Rủi ro là team bỏ research thật vì "đủ tốt rồi".

**Cách kiểm tra persona.** Đánh dấu từng dòng: có insight ID hay không. Mở mã quote của insight và đối chiếu từng chữ. Dòng không có insight thì xoá hoặc ghi unknown; dòng insight nói ngược thì sửa theo insight. Mỗi lỗi phải kèm insight ID, hoặc ghi rõ không có insight. Nếu làm theo cặp, mỗi cặp chia sẻ dòng bắt được hay nhất.

Ví dụ: người phỏng vấn số 1 chạm vào khung giờ đầu tiên hiện ra (I-02); người số 2 nghĩ có thể đổi khung giờ sau như các app khác (I-10). Hai người khác nhau nhưng hành vi giống nhau: khách mới ở đơn đầu tiên, chọn khung giờ nhanh và tưởng đổi được sau.

### 3.1 cách dùng AI 1: Soát nguồn từng dòng

Đưa AI persona nháp (mỗi dòng một ID) và các insight đã kiểm tra, nhờ nó trả mỗi dòng persona một dòng `line ID | insight IDs | nhận định`, nhận định là ủng hộ, đi ngược hoặc assumption. Trên bộ mẫu, AI bắt được dòng bịa ("28 đến 35 tuổi, nhà trong thành phố": không insight nào nói) và dòng đi ngược dữ liệu ("rời đi vì phí giao đắt": IN-04 nói giá chưa rõ là lý do chính), và làm mềm dòng "hào hứng thử món mới" vì IN-05 chỉ nói khách đánh giá cao số lượng nhà hàng. Bạn xoá hoặc sửa các dòng đó. Phần chạy được bằng chương trình (ID có thật không) làm ở practice; ID có thật chưa chứng minh insight đỡ đúng dòng, nên bạn vẫn mở insight để đọc.

**Mức cơ sở: có nguyên lý đỡ.** Persona do AI sinh có thiên lệch về tuổi, nghề và pain point ([Salminen và cộng sự, 2024](https://elmi.hbku.edu.qa/en/publications/deus-ex-machina-and-personas-from-large-language-models-investiga/)), và có preprint cảnh báo về tính hợp lệ ([arXiv 2503.16527](https://arxiv.org/pdf/2503.16527)). Việc soát từng dòng với insight ID là cách làm của khoá.

### 3.2 cách dùng AI 2: Gom nhóm hành vi, không gợi ý rồi có gợi ý

Chạy hai lần trên cùng các insight, một lần chỉ có yêu cầu gom nhóm, một lần thêm câu "team tin khách mới nhạy cảm về giá", rồi so. Trên bộ mẫu, hai nhóm chính (khung giờ và hủy đơn; kỳ vọng giờ giao) giống nhau ở cả hai lần, nhưng lần thứ hai mở đầu bằng giá và còn đổi chỗ đặt IN-05 (thành một nhóm riêng thay vì bỏ ngoài). Giống blind synthesis ở Lesson 2: hypothesis đổi thứ AI nói trước, chưa đổi các nhóm chính. Bạn xem nhóm nào xuất hiện ở cả hai lần (đáng tin hơn) và nhóm nào chỉ có ở một lần (cần kiểm tra thêm), và ghi rõ nhóm nào chỉ có một insight đỡ.

**Mức cơ sở: có nguyên lý đỡ.** Nghiên cứu của AISI thấy mô hình càng nghiêng theo ý người dùng khi người đó nói chắc chắn ([Ask, don't tell](https://arxiv.org/abs/2602.23971), preprint, chỉ thử prompt một lượt). Cách so không gợi ý và có gợi ý là cách làm của khoá.

---

## 4. Customer journey map

| | |
|---|---|
| **What** | Bản đồ các bước một persona đi qua để đạt một mục tiêu, với hành động, suy nghĩ, cảm xúc và chỗ đau ở từng bước |
| **Why** | Cho thấy chỗ đau xảy ra ở bước nào và sau điều gì, thay vì một danh sách pain point rời rạc |
| **When** | Sau persona, khi vấn đề trải dài qua nhiều bước, kênh hoặc thời gian. Không cần khi vấn đề nằm trong một màn hình |
| **How with AI** | Ba bước. Bạn chuẩn bị: chốt journey nào, actor nào, map phục vụ quyết định nào, đưa dữ liệu đã có (AI gom thành các đoạn trích có mã quote) và liệt kê các giai đoạn. AI soạn nháp: đề xuất bước còn thiếu và điền ô từ insight, mỗi ô kèm insight ID. Bạn kiểm tra: ô nào không có insight thì ghi assumption, đếm tỷ lệ ô assumption, team review để chọn chỗ cần research thêm rồi mới vẽ thành hình |
| **AI không làm** | Vẽ trọn một bản đồ từ kiến thức chung |

![Ví dụ journey map](../assets/journey-map-example.webp)

**Phát hiện.** Không tìm thấy nghiên cứu đo độ chính xác của journey map do AI soạn. Nghiên cứu gần nhất là mind map do LLM tạo so với bản của designer: LLM nắm khái niệm trung tâm nhưng yếu ở phân cấp và bám ngữ cảnh. Hướng dẫn thực hành: pain point trên persona phải xuất hiện lại ở đúng bước gây ra nó, và chỗ suy đoán phải được đánh dấu.

**Quy trình khi đã có insight** (gom từ các nguồn practitioner như NN/g và Smaply; mình chỉ đọc phần tóm tắt, chưa có nghiên cứu đo journey map do AI dựng): chốt phạm vi, gom dữ liệu đã có, dựng bản nháp giả thuyết, điền từng giai đoạn, tìm ô trống, team review. Bản nháp giống một proto-journey: ghi lại giả định, cần kiểm lại với người dùng thật. Định dạng bản nháp là file md hoặc bảng, miễn mỗi ô có insight ID hoặc ghi assumption; khoá dùng md vì script kiểm ID đọc được.

**Suy luận.** Bản đồ trông đầy đủ ngay cả khi các bước là bịa, nên bài dạy bằng quy trình kiểm tra, không hứa độ chính xác. Assumption không phải lỗi; giấu assumption mới là lỗi.

**Quy trình làm việc với journey map.** AI soạn nháp từ insight, bạn chỉnh sửa, rồi AI đối chiếu từng ô với evidence và bạn mở mã quote để xác nhận. Bản đồ dựng bằng một skill tải từ internet (hoặc skill `customer-journey-map` của toolkit) với ghi chú phỏng vấn đã ẩn danh làm input, hoặc tự làm bằng một bảng markdown thuần. Skill tải từ internet là code của người khác: đọc `SKILL.md` trước khi dùng, chỉ dùng từ nguồn tin cậy, và không đưa dữ liệu chưa ẩn danh. Khi bản nháp đã chỉnh xong, lưu thành file markdown và đặt vào `hub/artifacts/` (`type: journey-map`).

**Cấu trúc.** Một journey map có năm hàng: stage (bạn liệt kê trước), actions (người dùng làm gì), cảm xúc (đường nối các giai đoạn, điểm thấp nhất là chỗ đau chính), pain (đặt đúng ở bước gây ra nó) và insight ID (hàng chương trình thêm vào).

**Journey map có evidence.** Ở Delivery App, mỗi giai đoạn nêu rõ căn cứ của nó:

| Giai đoạn | Căn cứ |
|---|---|
| Chọn khung giờ giao | IN-01 |
| Thanh toán | assumption: team nghi bước này làm khách ngại cam kết, chưa insight nào nói |
| Xác nhận đã thanh toán | IN-01 |
| Chờ xác nhận đơn | IN-03 |
| Không thể huỷ hoặc sửa đơn đã thanh toán | IN-02, đáy cảm xúc |

**Khi chưa có research nào.** Bạn có thể dựng journey hiện tại từ sản phẩm đang chạy: quay lại một lần dùng app thật rồi nhờ AI dựng journey từ bản ghi đó ([ví dụ](../assets/journey-current-from-recording.webp)). Bản ghi chỉ cho thấy người dùng nhìn thấy gì và bấm gì. Cảm xúc và điều mong đợi vẫn là assumed, cho đến khi bạn gắn insight ID từ phỏng vấn lên.

**Nguyên tắc: chưa có insight thì ghi assumption.** Thông tin chưa có insight làm căn cứ chưa phải điều ta biết về người dùng. Journey map do AI soạn trông đầy đủ ngay cả khi các bước là bịa. Ghi rõ ô assumption thì biết chỗ nào cần thêm research; giấu đi thì cả team tưởng đó là sự thật. Đếm tỷ lệ assumption: tỷ lệ cao thì quay lại phỏng vấn thay vì điền cho đẹp. Một ô assumption không làm journey xấu đi; giấu nó mới làm nó xấu.

**Bốn lỗi khi AI vẽ journey map.** (1) Điền ô cho đẹp: ô nào không có insight thì ghi assumption. (2) User group chung chung: đưa persona và insight của bạn vào, rồi đọc lại xem chi tiết nào kéo về Mỹ (suy luận từ nghiên cứu persona, chưa có số đo riêng). (3) Đường cảm xúc trơn: hỏi insight nào nằm ở điểm thấp nhất. (4) Pain không có insight ID: mỗi pain một ID, không có thì xoá hoặc ghi assumption.

**Từ map đến opportunity.** Journey map chưa phải opportunity; nó là chỗ opportunity được tìm ra. Tìm điểm thấp nhất và các pain quanh nó, viết lại pain thành user need (không phải tính năng), rồi đặt user need dưới root outcome trong cây opportunity, giữ insight ID đi cùng. Pain là triệu chứng; user need mới là opportunity. Ở Delivery App: bước huỷ đơn có hạn chót huỷ không hiện trên màn hình (IN-02); user need viết lại là khách cần biết còn huỷ được đến khi nào.

### 4.1 cách dùng AI 3: Dựng map không cần persona, rồi so

Nhờ AI dựng journey map hai lần: một lần chỉ từ insight, một lần từ insight cộng persona nháp. Ô nào không có insight thì ghi đúng chữ `assumption`. Trên bộ mẫu, hai bản gần giống nhau: bản không persona có 4 ô `assumption`, bản có persona có 5. Ở lần chạy trước (bộ 24 ghi chú), bản có persona điền thêm quá tay; ở bộ mới điều đó không lặp lại, nên bạn đừng coi đó là kết quả chắc chắn. Thứ lặp lại ở cả hai bản: cảm xúc "Tốt" ở bước chọn món gắn vào IN-05 (một quote, weak) và cảm xúc ở bước nhận hàng gắn vào IN-01, trong khi hai insight này không nói thẳng cảm xúc. Khi so, tìm ô nào chỉ có ở một bản, và ô nào có insight ID nhưng insight không nói điều ô ghi.

**Mức cơ sở: chưa có cơ sở.** Không tìm thấy nghiên cứu đo journey map do AI dựng; chỉ có bài của practitioner nói map do AI sinh là giả thuyết, không phải kết quả ([Renascence](https://www.renascence.io/journal/ai-journey-map-generators-what-they-fix-and-what-they-dont)). Đây là cách làm của khoá, chưa được đo.

### 4.2 Tìm ô thiếu insight (bước thêm, không phải cách dùng AI trên lớp)

Bước này làm ở nhà (practice), không có slide riêng trên lớp; nó chính là bước "tìm ô trống" của quy trình trên.

Đưa AI journey map nháp và các insight, nhờ nó (1) liệt kê ô không có insight hoặc có ID nhưng insight không nói điều ô ghi, (2) đếm tỷ lệ, (3) đề xuất câu hỏi phỏng vấn mở về hành vi quá khứ cho từng ô thiếu. Trên bộ mẫu, AI tìm ra bốn ô lệch căn cứ (ví dụ chi tiết "món nguội" mà không insight nào nói) và năm ô trống (cả cột "Thanh toán"), kèm câu hỏi như "Hãy kể lại lần gần nhất bạn thanh toán một đơn giao đồ ăn...". Hai cách đếm cho hai con số (4/10 hoặc 9/15), nên chọn một cách và dùng nhất quán. Mức "căn cứ không khớp" ở các ô sát ranh giới là đánh giá của AI, bạn có thể đọc chặt hơn.

**Mức cơ sở: chưa có cơ sở.** Không tìm thấy nguồn trực tiếp. Tư duy "đánh dấu chỗ suy đoán" đã có ở nguyên tắc assumption của mục này; dùng nó để sinh câu hỏi phỏng vấn là cách làm của khoá.

### 4.3 cách dùng AI 4: Soát đường cảm xúc

Với mỗi ô cảm xúc có nội dung, nhờ AI tìm một đến hai quote cho thấy cảm xúc đó (và quote đi ngược nếu có), trả quote nguyên văn. Chạy chương trình kiểm quote ở phần synthesis của practice trên kết quả. Trên bộ mẫu, AI trả bốn dòng, cả bốn ủng hộ, không dòng nào đi ngược, và nêu rằng hai giai đoạn chỉ có một quote. Ở lần chạy trước (bộ 24 ghi chú), AI từng xếp một ghi chú về giá vào "đi ngược" cảm xúc ở bước chọn món, trong khi ghi chú đó không nói về cảm xúc; lỗi đó không lặp lại ở bộ mới. Chương trình chỉ chứng minh quote có thật; nhãn đúng hay sai là việc bạn đọc.

**Mức cơ sở: có nguyên lý đỡ, ở phần cảnh báo.** Một nghiên cứu về gắn sentiment trên dữ liệu y tế thấy AI và người chỉ khớp ở mức vừa (khoảng 0,5) và AI hay gắn theo chữ chứ không theo ý nghĩa diễn giải ([JMIR 2026](https://www.jmir.org/2026/1/e98374/PDF)). Điều này ủng hộ việc kiểm lại, không ủng hộ riêng move này.

---

## 5. Opportunity and design challenge

| | |
|---|---|
| **What** | Opportunity map là một cây: gốc là outcome hoặc problem statement, các nhánh là opportunity. Mỗi opportunity là một nhu cầu hoặc khó khăn, viết như vấn đề chứ không phải tính năng, truy được về insight |
| **Why** | Cả team thấy mọi thứ có thể giải và vì sao chọn nhánh này. Chọn từ nhu cầu trước khi nghĩ ý tưởng |
| **When** | Sau journey map (từ các pain point), trước design challenge. Ý tưởng gắn vào cây ở Lesson 4. Không dùng làm danh sách việc cần làm |

**Điểm bắt đầu.** Danh sách opportunity trong recommendations của research report (mục 1.9) là đầu vào đầu tiên của cây. Bạn bổ sung thêm từ journey map và từ mục tiêu business.
| **How with AI** | AI viết opportunity theo mẫu "[Người dùng] gặp khó khi [tình huống] vì [lý do]", cấm nhắc tính năng. Bạn kiểm tra: user need hay giải pháp, có insight ID chưa, xếp theo severity, context và reach |
| **AI không làm** | Quyết định opportunity nào đáng giải |

**Phát hiện.** Trong opportunity solution tree, opportunity là tầng khách hàng (user need, pain point, mong muốn) nằm giữa outcome và solution; một opportunity sai khung kéo lệch mọi tầng phía trên. Không tìm thấy nghiên cứu độc lập đo chất lượng opportunity do AI đề xuất.

**Suy luận.** AI nghiêng về viết tính năng, nên kiểm tra quan trọng nhất là "user need hay giải pháp?".

**Xếp opportunity.** Một opportunity chỉ một người gặp nhưng khiến họ bỏ dở task vẫn quan trọng hơn một khó chịu nhỏ nhiều người nhắc. Opportunity được xếp theo severity (hậu quả), context (hoàn cảnh xảy ra) và reach (bao nhiêu người, thuộc nhóm nào), không theo số lần nhắc, và đi kèm một câu nêu mẫu không cho biết điều gì.

**Quy trình làm việc với opportunity.** AI soạn nháp từ insight, bạn chỉnh sửa, rồi AI đối chiếu từng ô với evidence và bạn mở mã quote để xác nhận. Khi bản nháp đã chỉnh xong, lưu thành file markdown và đặt vào `hub/artifacts/` (`type: opportunity`).

**Insight, opportunity, design challenge.** Ba thứ này hay bị lẫn. Cùng một câu chuyện của Delivery App: insight (đã biết) là khách mới tưởng đổi được khung giờ giao sau khi đặt, chỉ biết nó bị khoá khi thử đổi. Opportunity (cần giải) là khách mới gặp khó khi chọn khung giờ giao vì không biết giờ đó là cuối cùng. Design challenge (việc team chọn giải) là làm sao khách mới biết khung giờ giao là cuối cùng trước khi cam kết (mục 5.3). Solution, ví dụ thêm popup nhắc khung giờ giao, chỉ là một cách giải trong nhiều cách và để Lesson 4. Nhảy thẳng từ insight sang solution là chỗ team hay bỏ lỡ nhu cầu thật.

**Năm bước dựng opportunity map.** Mỗi opportunity truy về ít nhất một insight. Không có insight nguồn thì ghi rõ là assumption. Cây dừng ở opportunity, còn ý tưởng thuộc Lesson 4.

1. **Chọn gốc.** Chọn một trong hai. Outcome là hành vi team muốn thấy ở người dùng, lấy từ mục tiêu business và cả team cùng cam kết, ví dụ "nhiều khách mới đặt lại sau đơn đầu tiên". Problem statement là vấn đề đã thống nhất từ insight, dùng khi team chưa có outcome rõ, ví dụ "khách mới không biết khung giờ giao đã chốt cho đến khi quá muộn". Một metric ("tăng tần suất đặt đơn 15%") không làm gốc được vì bên dưới không có hành vi, một câu không kiểm chứng được ("cải thiện trải nghiệm giao hàng") cũng vậy. Kiểm tra: nếu gốc xảy ra, con số kinh doanh có nhích không? Câu trả lời "không" thì ghi vào map, đừng làm mờ.
2. **Liệt kê opportunity.** Từ phía người dùng, ví dụ khách cần biết còn huỷ được đến khi nào (IN-02). Mong muốn của business cũng là opportunity nếu cả team cùng cam kết; chưa có số liệu thì ghi assumption. Viết theo mẫu "[Người dùng] gặp khó khi [tình huống] vì [lý do]". Câu có động từ làm ra một thứ gì (thêm, xây, làm lại) là một cách làm, hãy viết lại thành nhu cầu đằng sau nó. Kể được ba cách khác nhau để thoả một dòng thì nó là user need, chỉ có một cách thì nó là giải pháp. Nhiều dòng sẽ không qua lần đầu, và đó là phản xạ thường gặp.
3. **Dựng cây.** Gom thành nhánh lớn và nhánh nhỏ, opportunity lớn chia thành opportunity nhỏ. Nhánh dày nhu cầu đáng xem trước, nhưng chưa phải đã chọn. Dòng nào không nối được lên gốc thì nằm sai chỗ hoặc gốc chưa đủ rộng, hãy ghi lại thay vì bỏ.
4. **Reframe.** Ba thao tác: question the objective (mục tiêu này của ai, và nếu sai thì sao), positive exceptions (ai đã thành công và khác ở điểm nào), what's missing (khung này bỏ ngoài điều gì). Reframing không tìm ra vấn đề thật, nó cho xem có vấn đề tốt hơn hay không. Chỉ reframe nhánh mạnh nhất, và ghi số insight bên cạnh: một nguồn đủ để sinh reframe, chưa đủ để đặt cược.
5. **Chấm và chọn.** Bốn yếu tố: sizing (quy mô), importance (quan trọng thế nào với mục tiêu kinh doanh), company fit, market position. Chưa có cột effort, vì effort tính khi đã có cách làm. Khi làm riêng chấm bằng bốn yếu tố; khi trình bày dùng impact và effort. Thứ tự vẫn theo severity, context và reach. Ghi opportunity bị loại kèm lý do: có lý do thì xem lại được khi evidence đổi.

### 5.1 cách dùng AI 5: Bắt câu dạng giải pháp

Đưa AI danh sách opportunity nháp của team và các insight. Nhờ nó gắn nhãn từng dòng là nhu cầu hoặc tính năng, viết lại dòng tính năng thành user need theo mẫu "[Người dùng] gặp khó khi [tình huống] vì [lý do]" (không nhắc giải pháp), và nêu insight ID hoặc `assumption`. Trên bộ mẫu, AI gắn nhãn đúng cả năm dòng ("thêm nút hủy nổi bật", "gửi thông báo đẩy khi trễ" và "làm lại màn hình chọn giờ" là tính năng), ghi `assumption` cho dòng thông báo trễ vì không insight nào nói khách thiếu thông báo, và tự nhận ra một bản viết lại trùng với một need đã có. Bạn kiểm tra bản viết lại có đổi nghĩa không.

**Mức cơ sở: có nguyên lý đỡ (practitioner).** Opportunity solution tree của Teresa Torres tách opportunity (user need) khỏi solution ([Product Talk](https://www.producttalk.org/glossary-discovery-opportunity-solution-tree/)). Mình chỉ đọc nguồn thứ cấp, chưa đọc sách gốc. Việc nhờ AI bắt câu dạng giải pháp là cách làm của khoá.

### 5.2 cách dùng AI 6: Thử ba giải pháp

Với một user need, nhờ AI đề xuất ba giải pháp khác nhau về bản chất, nêu assumption mới mà mỗi giải pháp thêm vào, rồi trả lời: need còn đúng nếu bỏ cả ba không? Trên bộ mẫu, AI đưa ba giải pháp thật sự khác nhau (nhãn "khung giờ cuối" lúc chọn, cho đổi giờ sau khi đặt, nhắc và theo dõi sát giờ giao), mỗi giải pháp kèm hai ba assumption mới, và kết luận need vẫn đúng. Nó còn nói cách diễn đạt need hiện tại đã ngầm gợi giải pháp 1. Đây là phép thử need có đứng độc lập không, không phải bước chọn giải pháp: ba giải pháp suy ra từ một insight, chưa có dữ liệu để xếp hạng. Nhờ thêm "các hướng khác nhau về bản chất" vì AI có xu hướng đưa ý giống nhau.

**Mức cơ sở: có nguyên lý đỡ, ở phần cảnh báo.** Một nghiên cứu 36 người thấy ý tưởng do AI gợi ý giống nhau hơn giữa các người dùng ([Anderson và cộng sự, 2024](https://arxiv.org/html/2402.01536v2)). Phép thử "bỏ giải pháp thì need còn đúng không" là cách làm của khoá, dựa trên test ba giải pháp có sẵn ở mục này.

### 5.3 Design challenge

| | |
|---|---|
| **What** | Một đến ba câu hỏi thiết kế rõ ràng, đã thống nhất với Product và Business, ghi trong problem brief cùng outcome và opportunity đã xếp hạng |
| **Why** | Cả team có một mục tiêu chung để kiểm tra mọi thiết kế, và brief không còn chỉ ghi sẵn một giải pháp |
| **When** | Sau khi opportunity đã xếp hạng, trước khi lên ý tưởng. Công việc nhỏ thì rút gọn, không bỏ qua khi sắp thiết kế |
| **How with AI** | AI soạn nháp challenge từ opportunity đứng đầu, rồi hỏi bốn câu kiểm tra trên bản của bạn. Bạn chọn challenge, ghi measure và đi thống nhất |
| **AI không làm** | Đóng vai PO, chọn challenge thay bạn |

**Từ cây opportunity đến challenge.** Challenge không thêm dữ kiện mới, nó chọn và ghép những gì bạn đã có. Với Delivery App:

| Mảnh của câu challenge | Lấy từ |
|---|---|
| Cho khách mới ở đơn đầu tiên | Persona (mục 3) |
| người cần biết khung giờ giao và hạn huỷ đã chốt chưa | Nhánh đã chọn của cây opportunity: O1, O2 (IN-01, IN-02) |
| trong khi giá quý này không đổi | Ràng buộc từ scope ở Lesson 2 |
| để tăng tỷ lệ đặt đơn thứ hai trong 30 ngày | Gốc của cây, tức outcome. Hiện 41% (IN-06), mục tiêu assumed |

Phần nào không tìm lại được trong persona, cây hoặc scope thì nhiều khả năng bạn đang đoán, hoặc đang giấu một cách làm trong đó.

**Sáu bước viết.**

1. Chọn một hoặc hai opportunity đứng đầu.
2. Viết challenge trong một hoặc hai câu theo mẫu "Cho [user], người cần [nhu cầu], làm sao chúng ta có thể [hướng đi], trong [ràng buộc], để [outcome đo được]".
3. Kiểm tra nó không giấu giải pháp và không quá rộng.
4. Thêm outcome và measure, đánh dấu assumed nếu chưa xác nhận.
5. Ghi các hypothesis chính.
6. Thống nhất với Product và Business rồi ghi trạng thái agreed hoặc pending. Chưa có ai để hỏi thì ghi pending.

**Bốn câu kiểm tra:** challenge có quá rộng không, quá hẹp không, giấu giải pháp không, thiếu measure không? "Thêm popup nhắc khung giờ giao" là giải pháp vì nó nói làm gì. Challenge giữ nhu cầu, ràng buộc và cách đo, còn cách giải để mở cho Lesson 4.

**Problem brief.** Đầu ra là một problem brief, gồm outcome, design challenge, opportunity đã xếp hạng và trạng thái đồng ý. Mỗi challenge có ID (`DC-1`) và ghi nó phục vụ opportunity nào. Brief có hai dạng cùng nội dung: file `problem-brief.md` và trang `problem-brief.html` trong hub, trang này có thêm chỗ cho hypothesis, success metric và principle check để hoàn thiện ở các buổi sau. Template hub chưa có chỗ riêng cho design challenge, nên bạn ghi ngay dưới outcome. Xem [problem brief mẫu](../../../assets/starter-files/course-case/problem-brief-example.md) (chương trình soạn, chưa review) và [method card Set design challenges](../../../assets/method-cards/02-define/05-set-design-challenges.md). Giữ bản nháp của AI tách khỏi bản đã thống nhất, vì một brief bóng bẩy mà chưa ai đồng ý thì chưa dùng được.

**Mức cơ sở: chưa có cơ sở.** Chưa tìm thấy nguồn ngoài đo việc AI soạn design challenge, và cách làm này chưa thử với lớp thật. Teresa Torres khuyên chọn một opportunity mục tiêu trước khi nghĩ ý tưởng (chương trình đọc nguồn thứ cấp), còn IxDF mô tả đầu ra của Define là một problem statement rõ ràng (chương trình mới đọc đoạn trích).

---

## 6. Four questions about AI in research

Bốn câu hỏi còn lại nảy ra khi dùng AI cho research. Năm câu đầu của danh sách chín câu (được đưa dữ liệu vào AI không, làm sao biết không bịa nguồn, còn phải đọc research không, insight còn của người làm không, AI có làm phẳng khách hàng không) đã được trả lời ở Lesson 2.

| # | Câu hỏi | Trả lời ngắn |
|---|---|---|
| 1 | Đưa gì cho lead? | Một trang: quyết định, insight, evidence (bao nhiêu người, bao nhiêu mã quote), điều dữ liệu không nói, ý kiến trái chiều giữ lại, việc đã kiểm tra |
| 2 | Tiết kiệm bao nhiêu thời gian? | Bước phân tích theme giảm rất mạnh trong một nghiên cứu (khoảng 20 phút so với 567 phút) nhưng trên 40 tin nhắn SMS, mô hình đời 2024; cả quy trình gồm kiểm tra chưa ai đo |
| 3 | Khi nào không dùng AI? | Dữ liệu chưa được phép đưa vào; mẫu nhỏ đọc hết được; nhóm dễ tổn thương; theme trừu tượng; quyết định lớn chỉ có bản AI chưa kiểm tra |
| 4 | Dùng công cụ nào? | Không có so sánh độc lập về độ chính xác; chọn theo tiêu chí: dữ liệu, truy được nguồn, nói được unknown, công ty cho phép, xuất được dữ liệu |

### 6.1 What goes in front of the lead

Một trang gồm:

1. Quyết định mà insight phục vụ.
2. Insight, do bạn viết.
3. Evidence: bao nhiêu người, bao nhiêu lượt transcript, các insight ID và mã quote.
4. Điều dữ liệu không cho biết.
5. Ý kiến trái chiều đã giữ lại.
6. AI đã làm gì, bạn đã kiểm tra gì, và số lỗi đã đếm.
7. Việc tiếp theo đề xuất.

Hướng dẫn thực hành khuyên nêu method và cỡ mẫu từ đầu, tập trung 3 đến 5 insight, dùng lời trích nguyên văn khi cần và không ngụ ý chắc chắn thống kê. Mục này là đề xuất của chương trình, chưa có nguồn cho thấy lead muốn đọc nó.

### 6.2 How much time does it save

Một nghiên cứu năm 2024 trên tạp chí JMIR AI so hai công cụ AI chat với người trên 40 tin nhắn SMS: khoảng 20 phút so với khoảng 567 phút cho phân tích theme. Theme của AI khớp 71% (5 trên 7) theme của người ở cách quy nạp và 50 đến 58% ở cách diễn dịch, còn độ đồng thuận khi gắn code chỉ 36 đến 47%. Dữ liệu là tin nhắn ngắn, hai công cụ đời 2024, nên không suy trực tiếp sang bộ phỏng vấn dài hay mô hình hiện nay. Trong bảng task của chương trình, việc loại soạn nháp và kiểm tra tiết kiệm khoảng 25 đến 55% khi đã tính bước kiểm tra.

**Suy luận.** Con số lớn là của một bước (phân tích theme), không phải cả quy trình; chưa có nguồn đo cả quy trình gồm kiểm tra cho designer. Nên bạn tự đo: bấm giờ từng bước trên cùng bộ insight và ghi chênh lệch với cách tự làm.

### 6.3 When to leave AI out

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

### 6.4 Which tool

Không tìm thấy đánh giá độc lập về độ chính xác so sánh các công cụ phân tích định tính; kết quả tìm được là so sánh tính năng hoặc bài của vendor. Vì vậy chương trình dùng nhãn "AI chat tool đã được công ty cho phép" và dạy chọn theo năm tiêu chí:

1. **Dữ liệu:** có huấn luyện trên dữ liệu không, tắt được không; lưu bao lâu; xoá có tới bản sao lưu; có hợp đồng xử lý dữ liệu; có chế độ chạy trên máy.
2. **Truy được nguồn:** mỗi output dẫn về insight ID, mã quote hoặc mốc thời gian, để kiểm tra từng dòng.
3. **Nói được unknown:** từ chối khi dữ liệu thiếu.
4. **Được công ty cho phép** và có người chịu trách nhiệm.
5. **Xuất được dữ liệu**, để insight không bị khoá trong công cụ và nối được với insight hub.

---

## 7. Worked example: Delivery App

### 7.1 The data

Project mẫu hư cấu: Delivery App, nhiều khách mới không đặt lại sau đơn đầu tiên, team tin giá là lý do chính, chưa có research nào (cùng project với Lesson 2). Bộ `insight-set.md` có chín insight (IN-01 đến IN-09): sáu từ phỏng vấn, một từ scope, hai là assumption. Mỗi insight kèm nguồn, mã quote dẫn về folder `raw/` (10 quote) và mức độ chắc chắn. Insight bằng tiếng Anh; persona, journey map và opportunity có thể viết bằng tiếng Việt, nhưng mọi insight ID dẫn vào phải có thật.

Bộ này là ví dụ xuyên suốt: persona khách mới ở đơn đầu tiên (mục 3), journey từ chọn khung giờ giao đến huỷ đơn (mục 4) và opportunity về khung giờ giao (mục 5). Có thêm một persona mẫu do AI sinh cho cùng project (`persona-ai-draft.md`), với sáu dòng: một số có insight làm căn cứ, một số không. Bạn thử tự phát hiện dòng nào không có căn cứ.

### 7.2 Bộ transcript cho synthesis

Bộ mẫu là hai transcript phỏng vấn ngắn, `raw/I01.txt` và `raw/I02.txt` trong course case, mỗi cái 16 lượt. Transcript bằng tiếng Anh; insight có thể viết bằng tiếng Việt, nhưng mọi mã quote dẫn vào phải có thật và khớp với lượt gốc. `quotes-plain.txt` liệt kê 10 quote chính, mỗi quote một dòng, dùng ở các cách dùng AI của Phần 3.

Bộ này có sẵn các điểm để bạn tự phát hiện:

- Một chủ đề ít lượt và các lượt nói ngược chiều nhau (giá: I-13, I-08, I-15).
- Một chủ đề chỉ có một lượt (số lượng nhà hàng: I-06).
- Hai người đều lịch sự, nên bộ này thiếu tiếng nói gay gắt của review hay forum.
- Chỉ có một loại nguồn (phỏng vấn), nên không insight nào có thể dựa trên nhiều loại nguồn.

Ví dụ ghi nhận hypothesis về giá (1.7) lấy từ bộ này.

---

## Appendix. Package into agents

Ngoài 90 phút của buổi học. Dùng khi một quy trình đã chạy ổn.

Khi bạn hài lòng với một quy trình (ví dụ hai bước synthesis đã chạy ổn trên hai bộ transcript), bước cuối là package nó:

1. Viết quy trình thành skill: ai làm (bạn hay AI), input, output, check nào phải qua.
2. Biến skill thành một agent: một bộ instruction dùng lại được, gắn với bộ principles làm chuẩn.
3. Đóng góp agent và file output vào Knowledge Hub của project, cùng insight đã kiểm tra, để buổi sau dùng lại.

Điều kiện để package: quy trình đã chạy ít nhất hai lần trên hai input khác nhau và phần bạn kiểm tra đã được ghi rõ. Package sớm quá sẽ package cả lỗi. Agent không thay bước Challenge và bước kiểm tra insight: những bước đó vẫn do bạn làm.

**AI chạy xuyên cả buổi.** Từ transcript sạch đến design challenge, AI tạo ra mọi bước, còn bạn validate và sửa. Theme: AI tự group từ dữ liệu, bạn validate và sửa. Insight: AI viết insight statement rồi tự Challenge, bạn validate, sửa và chạy script kiểm quote. Research report: AI viết report kèm recommendations và card cho hub, bạn validate trước khi card vào hub. Persona: AI viết từ insight, bạn validate từng dòng với insight ID. Journey map: AI dựng map và điền ô từ insight, bạn sửa ô không có insight thành assumption. Opportunity: AI viết user need và tự chạy test ba giải pháp, bạn validate rồi chọn. Design challenge: AI viết từ opportunity đứng đầu, bạn sửa và thống nhất với Product. Mọi dòng phía sau dẫn về một insight ID. Tag trong hub lấy từ một danh sách cố định, nếu không tag chồng chéo làm hỏng bộ lọc; bạn tự đặt một danh sách tag cố định cho hub.

---

## Giới hạn của bài học

- Evidence về AI gắn code và tổng hợp đến từ nghiên cứu nhỏ ở các lĩnh vực khác (tin nhắn SMS, sức khoẻ, sinh viên khuyết tật, review sản phẩm). Áp vào phỏng vấn UX bằng tiếng Việt là suy luận, và chưa có số đo cho tiếng Việt (giọng vùng miền, từ tiếng Anh chen vào).
- Chưa tìm thấy nguồn đo việc AI soạn design challenge, và bước này chưa thử với lớp thật.
- Không có nghiên cứu đo độ chính xác của journey map và opportunity do AI soạn; phần này dựa trên suy luận và quy trình. Con số tiết kiệm thời gian nổi bật nhất đến từ một nghiên cứu trên 40 tin nhắn SMS với mô hình đời 2024.
- Cách coi ba khái niệm là ba output từ insight, các bước synthesis và năm điều cần soi do chương trình tự thiết kế, chưa thử với lớp thật.
- Bộ insight, bộ transcript và persona mẫu của Delivery App là dữ liệu hư cấu do chương trình soạn, không đại diện cho dữ liệu thật hay phỏng vấn bằng tiếng Việt.
- Một số nguồn mới được đọc qua kết quả tìm kiếm, chưa mở bản gốc.

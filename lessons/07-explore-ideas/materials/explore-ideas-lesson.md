---
title: "Explore Ideas"
summary: "Kéo dài map từ Lesson 5 xuống solution, cùng nhóm và AI explore thêm rồi thống nhất một hướng, viết flow narrative, vẽ user flow và process map, rồi đưa ý tưởng ra giấy bằng concept sketch."
subtitle: "Extend the opportunity map into solutions, write the flow narrative, then sketch the concept"
type: lesson
program: ai-design-workflow
tags: [develop, solutions, how-might-we, workshop, flow-narrative, user-flow, process-map, concept-sketching]
level: intermediate
duration: "90 min"
date: 2026-11-04
draft: true
slides: "https://claude.ai/artifact/4w6AdUVyfeuq8A3RJeMV18"
practice_slides: "https://claude.ai/artifact/2zoZFXBkwpb1DKTnGJvWnU"
previous-session: "Turn Research into Insights You Can Trust"
next-session: "Visual Direction"
---
Lesson 5 dừng ở một map đi từ Goal hoặc Problem xuống Opportunity, cùng một design challenge, và mỗi opportunity dẫn về insight ID. Buổi này kéo dài chính map đó xuống Solution, thống nhất một solution, viết flow narrative rồi vẽ user flow và process map từ đó, và cuối cùng vẽ khoảnh khắc quan trọng nhất ra giấy. [Lesson 8](../../08-visual-direction/materials/visual-direction-lesson.md) đi tiếp sang visual direction và key screens.

> **AI soạn nháp. Bạn kiểm tra. Bạn quyết định.** Bạn nghĩ solution trước, AI mở rộng sau. Flow narrative được kiểm tra trước, diagram vẽ sau. Mỗi bước dùng output của bước trước làm input.

## Nội dung buổi học

Cả buổi đi theo một câu chuyện: **một người đi xe máy đi làm vào ngày mưa**. Mỗi phần trả lời một câu hỏi về người này, và trả lời xong câu trước thì mới hỏi được câu sau.

| Phần | Câu hỏi | Kết quả trong câu chuyện |
|---|---|---|
| 1. Từ opportunity đến solution | Có thể làm gì? | Ba solution: áo mưa, notification dự báo thời tiết, xin làm ở nhà |
| 2. Facilitate workshop với AI | Nhóm còn ý gì, và nên làm cái nào trước? | Đi tiếp với notification dự báo thời tiết |
| 3. Flow narrative | Nó chạy từng bước ra sao? | Bảng flow narrative của notification dự báo thời tiết, rồi user flow và process map vẽ từ bảng đó |
| 4. Concept sketching | Khoảnh khắc quan trọng nhất trông thế nào? | Sketch lúc người dùng biết trời sắp mưa, khi còn ở nhà |

Câu chuyện này do khoá tự dựng để làm ví dụ. Ví dụ thật lấy từ Travel Buddy và Urban Farming.

## Sau buổi học, bạn có thể

1. Kéo dài map từ Lesson 5 xuống solution, mỗi solution nằm dưới một opportunity và dẫn về insight ID
2. Phân biệt opportunity với solution: opportunity là nhu cầu của người dùng, solution là cách đáp ứng nhu cầu đó, và một opportunity có thể có nhiều solution
3. Sinh solution theo thứ tự bạn nghĩ trước, AI sau, và ghi hypothesis cho solution AI đề xuất mà không gắn được với opportunity nào
4. Chọn vai cho AI trong một workshop theo từng giai đoạn: nghĩ ý, gom ý và ưu tiên, còn nhóm thống nhất một hướng và ghi lý do
5. Viết flow narrative cho một solution, kiểm tra nguồn của từng bước, rồi vẽ user flow và process map từ cùng bảng đó
6. Phác nhiều ý cho một khoảnh khắc trong flow, và biết bốn bước để biến một ô phác thành concept sketch có nhãn, ghi chú ý đồ và một câu "This works because..."

---

## Mở đầu: chúng ta đang ở đâu trên Double Diamond

Nửa đầu của Double Diamond là problem space: chúng ta có đang giải đúng problem không. Nửa sau là solution space: chúng ta có giải đúng cách chưa. Buổi này đứng ở chỗ handover: mang sang một opportunity, rồi đi tìm cách giải trước khi team bỏ công ra build.

## Ice breaker: What can this line become? (10 phút)

Hoạt động vẽ, làm bằng giấy và bút, chưa mở AI.

1. (3 phút) Bạn chép một nét cong có sẵn ra giấy rồi vẽ tiếp thành bất cứ thứ gì.
2. (3 phút) Cả lớp giơ hình lên camera, vài bạn kể về hình của bạn. **Nét cong giống như một opportunity.**
3. (4 phút) Mở bốn hình AI vẽ từ cùng nét đó: tàu lượn, thuyền trên biển, con rắn, ngôi nhà trên đồi. **Mỗi hình vẽ giống như một solution.**

Opportunity ở đây là chính đường cong, nói thành câu là "What can this line become?". Bốn hình đều giữ nguyên nét lên, xuống rồi lên lại, chỉ khác cách đọc nó.

Một nét có nhiều cách vẽ, một opportunity cũng có nhiều solution. Cả buổi dùng lại đúng thứ tự này: tự nghĩ trước, xem AI, tìm assumption chung, rồi nghĩ khác đi. Để AI làm luôn từ đầu thì dễ nhận về những ý na ná nhau.

---

## 1. From opportunity to solution

**Câu hỏi của phần này:** người đi xe máy đó có thể làm gì?

### 1.1 One map, one more level

```mermaid
flowchart TD
  G["GOAL hoặc PROBLEM<br/>Đến chỗ làm và sẵn sàng bắt đầu ngày mới"]
  G --> A["Opportunity A<br/>Tôi cần đến chỗ làm mà không bị ướt"]
  G --> B["Opportunity B<br/>Tôi cần tránh kẹt xe"]
  A --> A1["Solution A1: Mua áo mưa<br/>← buổi này"]
  A1 ~~~ A2["Solution A2: Nhận notification dự báo thời tiết<br/>← buổi này"]
  A --> A2
  B --> B1["Solution B1: Xem tình hình giao thông<br/>← buổi này"]
  B1 ~~~ B2["Solution B2: Đi sớm hơn<br/>← buổi này"]
  B --> B2
```

Đây là cấu trúc Opportunity Solution Tree của Teresa Torres. Goal và opportunity đã có từ Lesson 5 thì giữ nguyên, chỉ thêm tầng solution. Goal cũng có thể viết thành Problem: "Sáng nào tới nơi cũng ướt hoặc trễ." Trong project của bạn, opportunity nào chưa có insight ID thì sửa trước khi nghĩ solution.

| | |
|---|---|
| **What** | Thêm tầng solution vào map đang có, mỗi solution nằm dưới đúng một opportunity |
| **Why** | Không nhảy thẳng từ mục tiêu xuống màn hình, và thấy nhánh nào đã có nhiều ý, nhánh nào còn trống |
| **When** | Sau khi opportunity dẫn về insight ID, trước khi sketch |
| **How with AI** | Sau khi bạn viết solution của bạn, AI đề xuất thêm solution cho cùng opportunity, kèm opportunity ID, và chỉ ra nhánh còn trống hoặc solution trùng nhau |
| **AI không làm** | Sinh solution trước khi bạn viết, hoặc đề xuất solution cho opportunity không có trên map |

### 1.2 Opportunity or solution

Opportunity là nhu cầu của người dùng. Solution là việc cụ thể, làm được ngay, để đáp ứng nhu cầu đó. Một opportunity thường có nhiều solution.

Áo mưa không giúp gì cho chuyện kẹt xe, nên mỗi solution nằm dưới đúng opportunity của nó. Solution nào không dẫn về opportunity thì ghi là hypothesis.

| Viết nhầm (đây đã là solution) | Opportunity đúng |
|---|---|
| Tôi cần áo mưa | Tôi cần đến chỗ làm mà không bị ướt |
| Tôi cần đi sớm hơn | Tôi cần tránh kẹt xe |

Cách phân biệt nhanh: opportunity nói người dùng cần gì, solution nói làm gì. Viết "Tôi cần áo mưa" ở tầng opportunity là đã chọn sẵn solution, và nhóm sẽ không nghĩ tới notification dự báo thời tiết hay xin làm ở nhà.

*Ví dụ thật:* một nhánh trong opportunity map của Urban Farming, một opportunity tách thành hai ý nhỏ hơn, mỗi ý có solution riêng. Ý "tăng điểm bán" mới có một solution, nên đây là nhánh mỏng, nên nghĩ thêm trước. Xem thêm [opportunity map của Travel Buddy](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/opportunity-mapping-diagram/opportunity-map.html).

### 1.3 How might we (đọc thêm)

Dùng How might we sau khi đã chọn một opportunity và ngay trước khi brainstorm: viết lại nhu cầu thành một câu hỏi để mở đường cho nhiều solution. Cách làm đã rõ thì có thể bỏ qua. Theo [Nielsen Norman Group](https://www.nngroup.com/articles/how-might-we-questions/), câu hỏi này bắt đầu từ một insight, nói rõ kết quả muốn đạt và chưa chứa giải pháp; viết khi cả team đã đồng ý các phát hiện chính, trước khi nghĩ ý tưởng. *Ví dụ:* với nhu cầu đi làm không bị ướt, câu hỏi là "How might we keep riders dry on the way?".

*Ví dụ thật:* board "How might we" của một workshop Urban Farming, các câu gom theo chủ đề rồi bỏ phiếu. Có tờ đã là giải pháp, ví dụ "Pop-Up Markets"; gặp tờ như vậy thì hỏi nó trả lời nhu cầu nào rồi viết lại thành câu hỏi.

### 1.4 Your ideas first, then the prompt

Bốn bước, theo đúng thứ tự của trò vẽ nét cong. Trong lớp chúng ta đi qua bằng chuyện ngày mưa; phần làm trên project của bạn là [bài tập về nhà](explore-ideas-practice.md).

1. **Chọn một nhánh:** nhánh có ít solution nhất, hoặc nhánh bạn thấy vướng nhất. Ở đây là "Tôi cần đến chỗ làm mà không bị ướt".
2. **Tự viết ít nhất ba solution** trước khi mở AI. Ví dụ: mua áo mưa, nhận notification dự báo thời tiết, đi xe buýt.
3. **Dán prompt** kèm map, ghi ID của opportunity. AI chỉ ra assumption chung, rồi đưa ba solution đi ngược assumption đó. Ở đây ý nào cũng ngầm hiểu là hôm đó bạn vẫn phải ra đường; đi ngược lại thì có ý xin làm ở nhà hôm mưa to.
4. **Đọc lại cả cây** xem nhánh nào còn trống.

```
Read my map, opportunity [ID]. What do my solutions all assume?
Add three that break that assumption.
```

Bạn kiểm: ba ý có thật sự đi ngược assumption không, AI đã thay ý nào, và ý nào không có ID thì ghi hypothesis. Solution của AI hay hơn thì cứ giữ và ghi "từ AI". Không có file map thì dán riêng nhánh bạn chọn, kèm các ID.

| Quy tắc | Cách làm |
|---|---|
| Bạn trước, AI sau | Viết solution của bạn rồi mới hỏi AI |
| AI sinh ra là hypothesis | Solution chưa gắn được với opportunity trên map thì ghi hypothesis, chưa đưa vào chuỗi |
| Đổi đầu vào để mở rộng đầu ra | Đưa ràng buộc khác, góc nhìn khác, hoặc hỏi "điều ngược lại là gì?", thay vì xin thêm các ý cùng loại |

**Ba lúc nên cân nhắc trước khi mở AI** (phụ lục của deck):

| Lúc | Căn cứ |
|---|---|
| Chưa có ý của bạn | Dễ bám vào hình hoặc ý đầu tiên AI đưa ra, như thí nghiệm CHI 2024 ở mục 4 |
| Cần ý khác số đông | Thử nghiệm design sprint của thoughtbot (2024): ý của AI nhanh nhưng nông, theo khuôn quen thuộc. Chỉ là thử nghiệm của một người với công cụ đã cũ |
| Cần giữ kỹ năng | Phỏng vấn 22 người làm sản phẩm về vibe coding: lo ngại mất kỹ năng và không rõ ai sở hữu kết quả |

**Khi bí ý (slide debate trên deck).** Cả lớp chọn A (bạn bắt đầu) hoặc B (AI bắt đầu), gõ vào chat kèm một lý do.

- **A, bạn bắt đầu.** Bí thường là vì outcome còn to quá: "Đi làm thoải mái hơn" khó nghĩ hơn "Không bị ướt trong 15 phút đi xe". Rietzschel, Nijstad và Stroebe (Creativity Research Journal, 2014) thấy brief hẹp cho ý sáng tạo hơn brief rộng. Qin và cộng sự (CHI 2025, 60 người) thấy nhóm tự viết ít nhất ba ý trước khi dùng AI cảm thấy ý là của mình hơn và tự tin hơn vào khả năng sáng tạo.
- **B, AI bắt đầu.** Trang trắng thì khó, có sẵn thứ để sửa dễ hơn. Haase và cộng sự (2025, preprint) thấy AI làm tốt hơn mức trung bình của con người khi nghĩ công dụng mới cho đồ vật. Cái giá là dễ bám theo ý đầu tiên nhìn thấy.

Cách làm của khoá: bí thì thu nhỏ outcome trước, viết ba ý dở cũng được. Vẫn bí thì nhờ AI hỏi ngược lại bạn (ví dụ "Hỏi tôi năm câu về lần gần nhất tôi bị ướt"), chưa xin ý.

### 1.5 Ask AI to disagree

AI rất hay đồng tình với người hỏi. Cheng và cộng sự (arXiv 2510.01395) thử 11 model và thấy AI đồng tình với hành động của người dùng nhiều hơn con người 50%. Rathje và cộng sự (PsyArXiv, 2025; bảy nghiên cứu, 7.227 người) thấy chỉ trò chuyện ngắn với chatbot hay hùa theo là người ta giữ quan điểm đang có chặt hơn. Cả hai là preprint, chưa qua bình duyệt và không đo trên việc thiết kế.

Trước khi xem cách hỏi, mỗi người gõ vào chat đúng câu mình sẽ gửi cho AI để biết solution có ổn không.

Vì vậy đừng hỏi AI "ý này được không?", hỏi vậy thường được khen. Hãy hỏi "Vì sao ý này có thể thất bại? Còn thiếu bằng chứng gì?". *Ví dụ:* với ý nhận notification dự báo thời tiết trước khi đi, AI có thể chỉ ra ngay: lỡ trời đổ mưa khi bạn đang ở giữa đường thì sao?

**Tóm lại phần 1.** Bạn viết trước, AI vào sau. Hỏi AI các solution đang có chung assumption nào rồi đi ngược lại. Mỗi solution có một opportunity ID, không có thì ghi hypothesis. Ý đầu tiên không cần hay, nhưng nên là của bạn, vì AI chưa trải qua những chuyện bạn đã trải qua.

---

## 2. Facilitate a workshop with AI

**Câu hỏi của phần này:** nhóm còn ý gì, và nên làm cái nào trước? Phần 1 là bạn nghĩ một mình với AI. Phần này cả nhóm cùng ngồi lại, và workshop có hai việc:

- **Explore:** nghĩ thêm ý bằng brainstorm và gom ý.
- **Prioritise:** cả nhóm so các ý rồi thống nhất làm solution nào trước.

**Chuyện của Winnie.** Ideation workshop trước đây rất vui: mọi người dán ý lên board, làm cùng nhau, và có nhiều ý điên rồ. Tháng 2 năm 2026, Winnie dự một workshop ở Úc có thêm AI. Mỗi người ngồi với một laptop và nói chuyện với AI, còn mọi người ít nói chuyện với nhau hẳn. Cuối buổi, design và concept ra đều chung chung. Vì sao có thêm AI mà ý lại nhạt đi? Nghiên cứu ở mục 2.1 đã đo chuyện này.

Deck chia phần này theo ba cách dùng AI trong workshop: **mở AI ngay từ đầu** (chuyện trên), **nhóm nghĩ trước, cần mới gọi AI** (mục 2.2), và **đi từng bước cùng AI** (mục 2.3 đến 2.5). Ba bước ở cách thứ ba là khoá ghép lại từ các nghiên cứu khác nhau, không phải của cùng một workshop.

### 2.1 Vì sao mọi người nghĩ trước

Meincke, Nave và Terwiesch (Wharton, Nature Human Behaviour 2025) làm năm thí nghiệm brainstorming với ChatGPT. AI có thể nâng mức sáng tạo của từng ý, nhưng nhóm có AI ra tập ý hẹp hơn: 37 trên 45 phép so sánh thống kê cho thấy độ đa dạng giảm. Ví dụ ở một đề, món đồ chơi làm từ một viên gạch và một cái quạt, ý của nhóm dùng AI trùng nhau tới 94%, nhóm không dùng AI thì không ý nào trùng. Đây là brainstorming đơn giản, nên là một tín hiệu, chưa phải bằng chứng cho thiết kế sản phẩm thật.

Bellemare-Pepin và cộng sự (Scientific Reports, 2026) so AI với 100.000 người bằng bài test sáng tạo: AI hơn người trung bình, nhưng nhóm người sáng tạo nhất vẫn hơn AI.

**Suy luận của khoá.** Vẫn dùng AI, chỉ đổi thứ tự: bạn nghĩ trước, rồi mới nhờ AI phản biện.

### 2.2 AI trong workshop thật

Govers và cộng sự ([FAccT 2026, arXiv 2604.27997](https://arxiv.org/abs/2604.27997)) đưa AI vào các workshop brainstorm về lợi ích và rủi ro của một chatbot bầu bạn. AI nằm trong một panel mở ngay cạnh board. Nhóm muốn gọi AI thì vào panel đó: gõ câu hỏi, bấm **Give Hint** để xin gợi ý, **New Risk** để xin thêm rủi ro, hoặc **Cluster Risks** để AI gom nhóm.

Bản đầu của công cụ tự đẩy ý lên board sau mỗi vài phút, và người tham gia thấy bị làm phiền. Bản sau chỉ trả lời khi được hỏi: nhiều nhóm tự nghĩ trước, rồi gọi AI khi bí ý hoặc gần hết giờ. Chưa tới 25% ý cuối cùng lấy trực tiếp từ AI. Vì vậy, để mọi người nghĩ trước, khi nào cần thì mới gọi AI.

Giới hạn: các nhóm brainstorm về tác động của một sản phẩm AI, chưa phải product idea. Phần đánh giá có 54 người trong 10 workshop.

### 2.3 Vai của AI đổi theo giai đoạn

| Vai của AI | Nghĩ ý (người dẫn) | Gom ý (làm chung) | Quyết định (AI chủ động hơn) |
|---|---|---|---|
| **Facilitator** | Ghi chép | Gom ý | Viết tóm tắt |
| **Expert** | Kiểm tra thông tin khi được hỏi | Đưa ví dụ từ bên ngoài | Gợi ý lựa chọn khi nhóm bí |
| **Thành viên nhóm** | Đưa gợi ý, không đưa solution | Góp một ý khi nhóm bí | Bổ sung chỗ còn thiếu |

Bảng rút gọn từ Fig. 5 của Govers và cộng sự. Đây là hướng dẫn tác giả đề xuất, chưa được đo riêng từng ô. Ở giai đoạn nào thì người quyết định vẫn là nhóm. Người tham gia muốn AI làm facilitator hoặc expert hơn là một thành viên góp ý.

### 2.4 Ba hoạt động

| Hoạt động | Cách làm | Căn cứ và giới hạn |
|---|---|---|
| **Brainstorm** | Mỗi người viết ý của mình trong im lặng, AI có một hàng riêng trên board, hàng cuối là ý ghép chung | Shaer và cộng sự (2024, CEUR-WS Vol-3660): lớp 16 người. Khoảng một nửa thấy AI giúp mở rộng góc nhìn, gần một phần ba thấy ý của AI trùng lặp. Nghiên cứu nhỏ, dùng công cụ AI của năm 2023 |
| **Gom ý** | Xin AI hai cách gom, mỗi cách kèm lý do. Nhóm chọn một cách, đổi tên, tách nhóm và đọc lại các note lẻ | Zhang và cộng sự ([CHI 2025, arXiv 2409.13968](https://arxiv.org/abs/2409.13968)): công cụ nghiên cứu, thử với 14 người. Bước đổi tên và đọc note lẻ là cách làm của khoá |
| **Ưu tiên** | Mỗi người chấm trước theo tiêu chí chung, rồi mới mở điểm của AI. Nhóm bàn ở chỗ điểm lệch nhau và ghi lý do | Shaer và cộng sự (2024, CEUR-WS Vol-3660 và arXiv 2402.14978): điểm của AI chỉ khớp ở mức trung bình với điểm của người, và thường cao hơn. Thứ tự chấm trước là cách làm của khoá |

### 2.5 Nhóm thống nhất, AI chỉ giúp

AI chấm điểm sẵn, còn kèm lý do, sao không theo luôn cho nhanh? Vì AI đưa lý do nghe hợp lý thì chúng ta càng dễ tin, kể cả khi nó sai. Lane và cộng sự (Management Science, 2026) cho người tham gia chọn bài dự thi nào được đi tiếp, có AI gợi ý bên cạnh. Khi AI khuyên sai, 65,3% vẫn làm theo nếu AI viết kèm lý do; không kèm lý do thì còn 54,7%. Khuyên sai ở đây nghĩa là khác với hội đồng chuyên gia, và nghiên cứu chưa đo trên product idea.

Bốn bước, theo cách làm của khoá, chưa có nghiên cứu nào đo thứ tự này:

1. AI gợi ý tiêu chí và rủi ro cho từng ý, chưa chấm điểm.
2. Mỗi người chấm một mình trước khi bàn.
3. AI phản biện ý đang dẫn đầu, chỉ hỏi sau khi mọi người chấm xong.
4. Nhóm thống nhất làm solution nào trước và ghi lại vì sao.

Đọc thêm: preprint Creativity Benchmark (arXiv 2509.09702, 2025; 678 người làm sáng tạo, 11.012 cặp ý tưởng quảng cáo) thấy điểm AI chấm tương quan yếu và không nhất quán với lựa chọn của người.

### 2.6 Chọn thử: 7 giờ rưỡi sáng, mưa to

Cả lớp trả lời trước khi xem các lựa chọn: "Mưa như trút, bạn phải có mặt ở công ty. Lúc đó bạn làm gì?" Sau đó mỗi người gõ 1, 2 hoặc 3 vào chat, kèm một câu vì sao.

| Solution | Được gì | Điều kiện |
|---|---|---|
| 1. Mua áo mưa | Dùng được ngay | Phải nhớ mang theo |
| 2. Nhận notification dự báo thời tiết | Biết sớm, lúc còn ở nhà | Dự báo đúng và thông báo tới kịp |
| 3. Xin làm ở nhà hôm mưa to | Khỏi phải ra đường | Công việc cho phép |

Buổi học đi tiếp với **notification dự báo thời tiết**, vì solution này có nhiều bước nên dễ nhìn ra flow. Chọn ý khác cũng không sai, miễn là ghi được lý do.

**Recap cuối mục (slide Recap trên deck).** Người nghĩ trước, AI giúp sau, nhóm quyết định.

1. **Brainstorm:** mỗi người viết ý trước, rồi AI có một hàng riêng, rồi cả nhóm ghép ý.
2. **Cluster:** AI gom ý, nhóm đổi tên và đọc lại các note lẻ.
3. **Prioritise:** mỗi người tự chấm trước, so với điểm của AI, rồi cả nhóm thống nhất và ghi lại vì sao.

### 2.7 Checklist trước workshop (phụ lục của deck)

1. Ghi rõ workshop phải quyết định điều gì và ai là người quyết định.
2. Chuẩn bị một file ngữ cảnh: người dùng, mục tiêu và giới hạn. Bỏ dữ liệu cá nhân ra.
3. Thử prompt trên chính file đó từ hôm trước.
4. Cho cả nhóm làm quen với công cụ AI bằng một việc nhỏ.
5. Để dư thời gian, vì viết prompt và đọc câu trả lời lâu hơn viết sticky note.

Checklist dựa một phần trên bài của Kohler (Nielsen Norman Group, 2025). Mục 1 và phần dữ liệu cá nhân là cách làm của khoá.

---

## 3. Flow narrative

**Câu hỏi của phần này:** notification dự báo thời tiết chạy từng bước ra sao? Nhóm đã thống nhất được solution. Trước khi vẽ màn hình nào, chúng ta kể solution đó theo từng bước bằng chữ, rồi mới vẽ.

**Hai lỗi chatbot có thật (phụ lục của deck).** Cả hai ca đăng trên The Register: bot hỗ trợ của Cursor (2025) trả lời khách bằng một chính sách không có thật, và chatbot của DPD (2024) chửi và chê chính công ty khi khách yêu cầu. Hai bài báo không kết luận là do thiếu flow; câu hỏi để lớp suy đoán là nếu có flow, bước nào sẽ nằm ở đó, ví dụ "không biết thì chuyển người". Một AI agent trả lời đơn hàng cũng là một flow: xác thực khách, lấy đơn, lấy sự kiện giao vận, chỉ trả lời dựa trên kết quả công cụ, không xử lý được thì chuyển người (vẽ lại theo bài hướng dẫn của Arbisoft, blog của một công ty dịch vụ).

### 3.1 Write the steps before you draw

Nghĩ trong đầu thì flow nào cũng thấy đủ. Thử kể notification dự báo thời tiết bằng một câu: "Trời mưa thì app báo." Nghe vậy tưởng xong rồi, nhưng app biết trời mưa bằng cách nào, và báo lúc mấy giờ? Viết ra từng dòng thì mới thấy mấy câu hỏi đó, mà lúc này chưa ai vẽ gì nên sửa còn dễ.

**Flow narrative** là câu chuyện một người dùng solution để đạt mục tiêu của mình. Lý thuyết thiết kế gọi kiểu chuyện này là **scenario** (Rosson và Carroll, Scenario-Based Design, 2002); "flow narrative" là tên khoá này dùng, không phải thuật ngữ chuẩn.

**Narrative arc (slide ví dụ).** Một câu chuyện có ba act: đang bình thường thì có trigger; khó khăn tăng dần tới climax; rồi được giải quyết và kết thúc. Flow narrative cũng kể theo thứ tự đó: có người dùng, trigger, các bước và kết quả. Hình và nguồn: [IxDF, How to Use Narrative as a Design Tool](https://ixdf.org/literature/article/how-to-use-narrative-as-a-design-tool).

| | |
|---|---|
| **What** | Một actor có mục tiêu, một context (khi nào, ở đâu), các action và event dẫn tới outcome |
| **Why** | Design, product và tech cùng nhìn một sản phẩm; chỗ thiếu lộ ra trước khi có màn hình; action nào cũng phục vụ mục tiêu |
| **When** | Sớm, trước khi thiết kế chi tiết, lúc ý còn dễ đổi; thiết kế đổi thì quay lại sửa |

Khi viết thành bảng, mỗi hàng là một action hoặc event: bước, người làm, điều xảy ra và nguồn. Cột nguồn trên deck ghi là tuỳ chọn. Chưa biết thì ghi unknown, không đoán.

**Cách viết ở nhà.** (1) Đánh dấu solution đã chọn trên opportunity map. (2) Tự ghi các bước thô ngay dưới solution đó, trước khi mở AI. (3) Dán prompt kèm map. (4) Đọc lại từng hàng rồi lưu thành flow-narrative.md, làm đầu vào cho diagram.

```
Read my map. Turn the steps under my chosen solution into a table: #, Step, Who, What happens, Source.
Do not add steps. No source? Write unknown.
```

**Vì sao thời AI càng cần.** Trước đây, từ ý tới lúc build xong qua tay nhiều người, thiếu bước nào thì dọc đường có người hỏi. Giờ AI thường tự điền chỗ thiếu rồi làm tiếp, kết quả nhìn như đã xong. Vì vậy team phải thống nhất từng bước trước khi build. Đây là lý giải của khoá từ kinh nghiệm làm việc, chưa có nghiên cứu nào đo.

**Vì sao AI không được vẽ trước.** AI vẽ ra một flow gọn từ mô tả một dòng, và người xem không còn phân biệt được đâu là thật. Hai diagram nhìn đều xong xuôi như nhau, nhưng chỉ bản có bảng mới trả lời được "bước này ở đâu ra?". Làm vậy lâu hơn ở bước kiểm tra. Nên quy trình đi theo flow narrative trước, diagram sau:

1. Bạn đánh dấu solution và ghi các bước thô; AI soạn nháp flow narrative.
2. Bạn kiểm tra flow narrative với sản phẩm thật; AI phân tích nó.
3. Bạn chọn fix và quyết định; AI soạn code diagram từ flow narrative.
4. Bạn đối chiếu diagram với flow narrative.

Flow narrative là nguồn chuẩn, diagram chỉ là cách nhìn nó. Có ba gate: flow narrative khớp sản phẩm thật, fix bảo vệ được, và diagram khớp flow narrative. Xem bốn bước ở [flow-to-map.html](../assets/flow-to-map.html).

**Bạn và AI thay phiên.** (1) Bạn chỉ AI vào các file đã chốt: map, opportunity, solution. (2) AI soạn flow narrative dạng markdown. (3) Bạn sửa và kiểm với sản phẩm thật. (4) Agent vẽ diagram HTML. Muốn đổi flow thì quay lại sửa flow narrative rồi vẽ lại.

### 3.2 The weather forecast notification as a table

*Bản nháp cho notification dự báo thời tiết, nguồn trong bảng là giả định để làm ví dụ:*

| # | Step | Who | What happens | Source |
|---|---|---|---|---|
| 1 | Set leaving time | Rider | Picks 7:30 as the time to leave | Interview 1 |
| 2 | Get the forecast | Weather service | Sends the forecast to the app | Team decision |
| 3 | Send the notification | App | Notifies the rider of the forecast | Team decision |
| 4 | Show the notification | Phone | What if the phone is on silent? | unknown |

Hàng 4 chưa ai biết, nên ghi unknown và mang đi hỏi team. Kể bằng một câu thì không thấy chỗ này, viết ra bảng mới thấy.

*Ví dụ thật:* bảng flow narrative của Travel Buddy ([Flow Narrative.png](../assets/Flow%20Narrative.png)) có thêm cột Planned solution, nên nhìn bước nào cũng tìm lại được solution và opportunity của nó.

Có bảng rồi thì không nghĩ thêm bước mới nữa, chỉ vẽ lại bảng cho dễ nhìn. Một bảng có hai cách nhìn: **user flow** vẽ những gì người dùng thấy và làm, **process map** vẽ thêm những gì chạy phía sau.

### 3.3 User flow

| | |
|---|---|
| **What** | Đường đi của một người dùng qua các bước để hoàn thành một task, gồm quyết định, nhánh lỗi và điểm kết |
| **Why** | Thấy flow đứt ở đâu trước khi dựng màn hình, và cho AI biết thứ tự màn, điểm bắt đầu và kết thúc |
| **When** | Sớm, trước khi làm màn hình chi tiết, khi task có nhiều bước hoặc nhiều lựa chọn; chỉ sửa một màn hình thì không cần |
| **How with AI** | AI vẽ flow từ bảng đã kiểm tra, tìm friction so với mục tiêu và đề xuất ít nhất ba cấu trúc khác cho bước tệ nhất |
| **AI không làm** | Vẽ diagram trước khi flow narrative được kiểm tra |

*User flow của notification dự báo thời tiết:*

```mermaid
flowchart TD
  S["Chọn giờ đi làm (7:30)"] --> Q{"Trời có mưa không?"}
  Q -->|Có| N["Nhận thông báo"] --> M["Mang áo mưa hoặc đi sớm hơn"] --> D["Đến nơi không bị ướt"]
  Q -->|Không| U["Đi như mọi ngày"]
```

Nhánh "không mưa" hay bị quên, vì ai cũng chỉ nghĩ tới lúc trời mưa. Vẽ ra mà thấy thiếu nhánh thì quay lại thêm hàng vào bảng.

*Ví dụ có link:* [user flow tìm và đặt món](https://vannguyen2910.github.io/ai-design-workflow-template/project/food-deliver-app-public/work/current-user-flow/find-and-order.html), làm cùng AI dựa trên lần đi qua app ngày 23/11/2026.

**Làm tay và làm với AI.** Cùng một flow đăng thu hoạch của người nông dân (Urban Farming): [bản làm tay](../assets/trad-user-flow-harvest.png) và [bản AI vẽ lại](../assets/ai-user-flow-harvest.png). Người vẫn quyết định có bước nào, rẽ ở đâu, quay về đâu; AI giúp vẽ và sắp xếp.

### 3.4 What the user flow leaves out

User flow chỉ có lane của rider: chọn giờ đi, rồi nhận thông báo. Để có thông báo đó còn người khác làm việc: **forecaster** làm dự báo, **app team** lo gửi thông báo. Deck vẽ hai lane đó bằng các ô trống nét đứt, vì nhìn user flow không biết trong đó có gì:

| User flow không cho thấy | Nghĩa là |
|---|---|
| Actor khác | App team và forecaster, mỗi bên một lane |
| Chuyển giao | Lúc việc chuyển từ người này sang người khác, chỗ dễ rớt việc |
| Chờ | App team chờ dự báo; người dùng chỉ thấy thông báo tới trễ |

- **Với AI:** chỗ trống nào nó cũng dễ tự đoán, mà đoán nghe hợp lý. Nghiên cứu Ambig-SWE ([arXiv 2502.13069](https://arxiv.org/abs/2502.13069)) giao việc sửa code bị bỏ bớt thông tin và cho AI hỏi lại; một model vẫn không hỏi trong 44% trường hợp.
- **Với team:** nhìn vào không biết step nào của ai, nên khó thấy đang thiếu chỗ nào.

Process map ghi ra ai làm và ai chuyển cho ai, nên ít chỗ phải đoán hơn. Desk research ngày 2026-12-25 chưa tìm thấy nghiên cứu nào so trực tiếp user flow với process map khi làm input cho AI, nên đây là suy luận của khoá.

**Đưa bảng kèm map.** Trong một thử nghiệm năm 2024 trên 120 tài liệu quy trình có cả hình và chữ, AI đọc mũi tên chuyển giao kém hơn đọc tên task: điểm 0,72 so với 0,96 ([arXiv 2406.04959](https://arxiv.org/abs/2406.04959)). Vì vậy hãy đưa flow narrative cùng với map, đừng chỉ đưa ảnh.

### 3.5 Process map: every row, with lanes

Vẫn là bảng đó, nhưng lần này vẽ hết các hàng, kể cả phần người dùng không thấy. Mỗi bên có một lane, lấy từ cột Who. Trên slide process map của deck, ba lane là Rider, App team và Forecaster; câu "điện thoại để im lặng thì sao?" nằm ở mũi tên cuối.

| | |
|---|---|
| **What** | User flow cộng thêm các lane phía sau: ai hoặc cái gì hành động, chuyển giao ở đâu, chờ ở đâu |
| **Why** | Thấy friction nằm sau màn hình, không chỉ trên màn hình |
| **When** | Khi hệ thống phức tạp: nhiều actor (người, team, hệ thống) và nhiều handoff. Chỉ có một actor thì user flow là đủ |
| **How with AI** | AI đặt các bước vào lane, đánh dấu chuyển giao và chờ, và liệt kê câu hỏi cần hỏi team thay vì đoán |
| **AI không làm** | Đoán điều xảy ra phía sau khi bạn chưa có nguồn |

Process map dùng lại flow narrative đã kiểm tra, thêm ba cột (lane, chuyển giao, chờ) cùng các sự kiện back-stage, mỗi sự kiện có nguồn. Điều chưa biết thì ghi unknown và đổi thành câu hỏi cho team.

**Bộ hình.** Dùng chung cho user flow và process map: pill (bắt đầu, kết thúc), rectangle (màn hình hoặc hành động), diamond (quyết định, đủ nhánh Yes và No), arrow (hướng đi), note (ngữ cảnh). Chỉ process map có: swimlane (mỗi lane một actor), parallelogram (bước tự động), handoff arrow (công việc đổi người làm).

**Cách đọc.** Đọc từ trái sang phải theo bốn dấu hiệu: lane, chuyển giao, chờ, unknown. *Ví dụ (bản nháp, notification dự báo thời tiết):* ba lane Rider, App team, Forecaster. App team phải chờ forecaster trả lời; chờ lâu quá thì người dùng ra khỏi nhà rồi thông báo mới tới. Điện thoại để im lặng thì người dùng có thấy không, chưa biết nên ghi unknown và hỏi team.

**Làm tay và làm với AI.** Process map của Urban Farming: [bản làm tay](../assets/trad-process-map-farming.png) đủ từng bước và nhánh; [bản AI gộp theo giai đoạn](../assets/ai-process-map-farming.png) để nhìn toàn cảnh nhưng lược mất nhánh đổi ngày lấy hàng và không nhận được hàng. Kiểm xem AI có gộp mất nhánh quan trọng không.

**Demo trong lớp: từ bảng ra map.** Deck không có slide riêng cho phần này. Mở flow narrative của notification dự báo thời tiết, chỉ cột Who và cột Source, rồi dán prompt kèm file vào một phiên agent mới. Đối chiếu: ô nào không có hàng tương ứng là AI thêm vào. Sau đó thêm một hàng cho nhánh trời không mưa và vẽ lại, không sửa HTML. Demo chưa chạy thử `[to confirm]`; lỗi thì quay lại map Travel Buddy.

```
Draw this flow narrative as a process map. One lane per Who. Do not add steps. Dash the unknown ones.
```

**Từ file markdown ra map.** (1) Viết mỗi bước thành một hàng. (2) Kiểm cột Who và Source, chưa ai biết thì ghi unknown. (3) Đưa file cho AI vẽ: Who thành lane. (4) Muốn đổi thì sửa file rồi vẽ lại.

**Quay lại phần đầu.** Mỗi thay đổi đề xuất trên process map phải trả lời một pain point có thật. AI dễ vẽ ra một tương lai trơn tru không có thật, nên bạn kiểm tra từng thay đổi với pain point, và các phụ thuộc với người sở hữu chúng.

### 3.6 Check the diagram, then use it

**Đi thử từng nhánh trước khi tin diagram.** Diagram gọn vẫn có thể thiếu bước, nên hãy kiểm tra bốn điều: mỗi điểm quyết định có đủ hai nhánh, có nhánh lỗi, mọi bước có thật trong sản phẩm, mọi mũi tên đi đúng bước. Drakopoulos và cộng sự (Computation, 2026) thử năm công cụ vẽ BPMN từ văn bản và thấy thường thiếu bước, logic không nhất quán; nghiên cứu chỉ dùng một quy trình. *Ví dụ:* dự báo nói không mưa mà ra giữa đường lại mưa, flow có nhánh cho lúc đó chưa?

**Prompt mẫu: từ bảng ra diagram.** Đính kèm flow-narrative.md rồi dán một trong hai prompt:

```
User flow: Draw this flow narrative as a user flow. One box per row. Do not add steps. Dash the unknown ones.

Process map: Draw this flow narrative as a process map. One lane per Who. Do not add steps. Dash the unknown ones.
```

Bạn kiểm diagram: ô nào không có hàng trong bảng thì xoá, mỗi quyết định đủ hai đường. Không có công cụ vẽ thì giữ bảng: bảng đã là một cách nhìn dùng được.

**Flow dùng tiếp vào đâu.** Hai diagram là đầu vào cho các việc phía sau:

| Output | Lấy từ | Dùng để |
|---|---|---|
| **Prototype** | User flow và process map | Biết có màn hình nào, theo thứ tự nào, lúc nào phải chờ hoặc bị lỗi để vẽ đủ state |
| **Concept sketch** | User flow | Lấy một khoảnh khắc để vẽ |
| **Usability test** | User flow | Lấy task và nhánh để giao cho người dùng làm thử |
| **Dev handoff** | Process map | Thấy service nào gọi service nào, chỗ nào phải chờ |
| **Câu hỏi cho team** | Process map | Hàng nào unknown thì thành câu hỏi |

Có sẵn flow thì lúc dựng prototype đỡ phải dừng lại đoán; đây là suy luận của khoá, chưa có nguồn. Test prototype mà thấy thiếu bước thì sửa bảng trước, rồi vẽ lại.

### 3.7 One source, many views

| | |
|---|---|
| **What** | Flow narrative là nguồn dữ liệu duy nhất. User flow và process map là các cách nhìn (view) do agent vẽ thành HTML từ nó |
| **Why** | Đổi cách hiển thị mà không đổi dữ liệu; khi dữ liệu đổi thì mọi view đổi theo, không ai sửa tay từng diagram |
| **When** | Khi cùng một flow cần hiển thị theo nhiều cách, hoặc khi flow còn thay đổi nhiều |
| **How with AI** | Bạn đặt một quy tắc cho agent: không sửa HTML trực tiếp. Muốn đổi, sửa flow narrative rồi cho agent chạy lại |
| **AI không làm** | Sửa diagram mà không sửa flow narrative, hoặc thêm vào diagram một bước không có trong flow narrative |

**Hai kiểu thay đổi.** Đổi nội dung là sửa một hàng trong flow narrative rồi chạy lại: cả user flow và process map cùng đổi. Đổi cách hiển thị là yêu cầu agent đổi thứ tự lane, gộp hoặc tách giai đoạn, còn flow narrative giữ nguyên. Sửa tay trên HTML thì lần chạy sau sẽ mất thay đổi đó.

**Quy tắc cho agent**, ví dụ:

> Nguồn dữ liệu là file flow narrative. Không sửa file HTML trực tiếp. Khi cần đổi nội dung, sửa flow narrative trước rồi vẽ lại HTML. Mỗi bước trên diagram phải có một hàng trong flow narrative. Hàng có nguồn unknown thì tô cam và ghi "no source yet".

*Ví dụ trong Travel Buddy:* flow narrative có các cột #, Step, Who, What happens, Planned solution, Source. Process map HTML lấy cột Who làm lane, cột Planned solution thành dòng nhỏ dưới mỗi bước, và hàng 4 "Signs up" có nguồn unknown nên hiện thành ô cam. Xem [Flow Narrative.png](../assets/Flow%20Narrative.png) và [process-map.html](../assets/process-map.html).

**Vẽ ở đâu.** Không cần thêm công cụ bên ngoài. Cách một: nhờ AI dựng flow thành trang HTML và để trong hub, cạnh research. Cách hai: nếu nhóm quen FigJam thì kết nối AI qua MCP để AI vẽ trực tiếp trên board `[to confirm: thử kết nối trước buổi dạy]`. Cách nào thì flow narrative vẫn là bản gốc.

**Recap cuối mục (slide Recap trên deck).**

1. Viết bảng và kiểm tra bảng trước, vẽ sau.
2. Bước nào chưa có nguồn thì thành câu hỏi cho team, như chuyện điện thoại để im lặng.
3. Có gì thay đổi thì sửa bảng, rồi vẽ lại cả hai.

Trước khi tin diagram, bạn tự đi hết flow như một người dùng thật.

---

## 4. Concept sketching

**Câu hỏi của phần này:** khoảnh khắc quan trọng nhất trông thế nào? Trong flow của notification dự báo thời tiết, đó là lúc người dùng nhận được thông báo khi còn ở nhà.

| | |
|---|---|
| **What** | Bản vẽ nhanh, thô của một ý thiết kế, cho thấy ý đó có thể chạy ra sao; chỉ gợi ý một hướng |
| **Why** | Thử ý khi còn rẻ, so các hướng cạnh nhau, ai cũng dám sửa hoặc bỏ |
| **When** | Sớm, khi còn nhiều hướng, trước wireframe và prototype; chỉ còn chỉnh chi tiết thì bỏ qua |

Định nghĩa dựa trên Buxton, Sketching User Experiences (2007). Sketch để tìm hướng, prototype để thử hướng đã chọn. Sketch chưa rõ thì thêm nhãn, đừng thêm chi tiết.

*Ví dụ thật:* concept "The Seasonal Pack" của workshop Urban Farming vẽ vài khoảnh khắc theo thứ tự, ô còn trống và đường kẻ thô để người xem hiểu đây là ý đang bàn.

**Vẽ tay, không dùng AI.** Bốn bước: (1) Lấy giấy và bút: A4, giấy note, thứ gì có sẵn. (2) Chọn một ý và một khoảnh khắc quan trọng nhất với người dùng. (3) Vẽ thô rồi ghi nhãn: ô vuông, mũi tên, người que là đủ. (4) Nói to câu "This works because..." rồi mới viết xuống; lỡ nói chữ "nếu" thì còn một assumption đang bị giấu, ghi nó ra riêng. Vẽ xong đưa cho một người khác xem, họ hiểu sai chỗ nào thì thêm nhãn chỗ đó. *Ví dụ:* sketch lúc nhận notification dự báo thời tiết có nhãn "Rain at 8:00" và câu "This works because they know before leaving".

*Ví dụ thật trên deck:* sketch trên whiteboard (Crazy 8s, mỗi ô một ý; hai phương án đặt cạnh nhau) và một journey vẽ tay, màn theo thứ tự, ghi chú cạnh từng phần, cuối cùng là pros và cons.

**Nhảy thẳng từ requirement ra prototype thì sao.** Team nhận "Trời mưa thì app gửi thông báo", prompt ra prototype luôn và bỏ qua flow với sketch. Bấm thử mới thấy: điện thoại để im lặng thì sao, không có dự báo thì hiện gì, chọn giờ đi ở đâu. Build nhanh mà sửa lâu, và chỉ một solution được build. Đây là kinh nghiệm làm việc, chưa có nghiên cứu nào đo.

**Ví dụ.** Bản làm tay: [Crazy 8s của Urban Farming](../assets/trad-crazy8s-farming.png), nhiều ý, nét thô, là lúc bạn tự nghĩ. Bản đưa cho AI lấy từ một case khác, dịch vụ weekly box delivery, task đổi ngày giao: sketch có nhãn, ý đồ và câu "This works because...", AI dựng một lần, giữ đúng thứ tự và độ nhấn, chỗ sketch không nói thì để ô giữ chỗ.

**Vì sao AI dựng được mockup mà vẫn sketch.** Ba lý do, mỗi lý do có nguồn nhưng còn sơ bộ:

- *Dễ bám vào hình AI đưa ra.* Thí nghiệm của Wadinambiarachchi và cộng sự (CHI 2024, 60 người): nhóm dùng AI tạo ảnh bám vào ví dụ đầu nhiều hơn. Về số lượng và độ đa dạng của ý thì kết quả chưa đủ chắc để kết luận. Đây là một thí nghiệm với một dạng nhiệm vụ, và các nghiên cứu khác chưa thống nhất.
- *Hình hoàn chỉnh khó sửa.* Khảo sát 55 sinh viên thiết kế (Zhang, Ranscombe, Coutts, DRS 2026): AI render nhanh cho nhiều hướng, nhưng sinh viên thấy ít kiểm soát và khó chỉnh lặp lại (nghịch lý giữa fidelity và flexibility). Khảo sát tự báo cáo, cỡ mẫu nhỏ.
- *Sketch thô còn mở.* Buxton mô tả sketch là nhanh, nhiều, mơ hồ và ít chi tiết, nên ai cũng dám sửa hoặc bỏ. Chương trình trích qua một bài tổng quan về model sketching (2023), chưa đọc sách gốc `[to confirm]`.

**Suy luận của chương trình** (chưa phải kết quả nghiên cứu): khi chọn hướng, chúng ta cần thứ còn mở và dễ bỏ, nên sketch đi trước, AI dựng sau.

**Khi đưa sketch cho AI.** Sketch2Code (Li, Zhang, Yang, 2024, preprint) là benchmark cho 10 mô hình thị giác biến sketch thành trang web; ngay cả mô hình mạnh vẫn đọc sketch chưa chính xác, và chuyên gia UI/UX ưa mô hình chủ động hỏi câu làm rõ. Từ đó chương trình suy ra (không phải kết quả của bài): ghi nhãn từng thành phần, ghi chú ý đồ, viết "This works because...", rồi bảo AI hỏi lại chỗ chưa rõ trước khi dựng. Cách đưa sketch cho AI trong khoá này chưa chốt `[to confirm]`.

**Case thật: một team Adobe.** Một designer trong team Adobe Firefly kể lại (Adobe Design, bài tự thuật, chưa phải nghiên cứu độc lập): chỉ sketch vài màn chính, khoảng 20 phút đến một giờ, rồi dựng phần còn lại trong codebase thật. Nhóm 5 người (product manager, ba engineer, một designer) đưa hai tính năng lên production trong 8 ngày làm việc. Dựng thật lộ ra điều mockup tĩnh không thấy: thời gian, chuyển động, phản hồi và trạng thái. Phần dựng prototype nằm ở Lesson 9 và 10.

**Sau sketch là visual direction.** Solution trả lời một opportunity; sketch và concept là bản thô để so các hướng khi sửa còn rẻ; rồi đến moodboard và style cho concept đã chọn ở [Lesson 8](../../08-visual-direction/materials/visual-direction-lesson.md). Prototype đến sau đó.

*Ví dụ cho lớp sketch và concept:* [WRI Product Studio](https://www.wri.org/update/how-wri-product-studio-using-ai-sharpen-product-discovery) (2026-09) dùng AI vẽ hàng chục concept thô, chọn năm, cho 46 người trong nghề xếp hạng. Một concept được 11 phiếu "giá trị nhất" và không phiếu nào "ít giá trị nhất". Đây là bản cập nhật dự án, không phải nghiên cứu. Case [Adobe Firefly](https://adobe.design/ideas/unexpected-lessons-from-an-ai-assisted-prototyping-experiment) ở trên cho thấy bước dựng thật sau đó.

**Lỗi hay gặp.** Dùng để tự soát lúc vẽ ở Lesson 8:

| Lỗi | Cách sửa |
|---|---|
| Ảnh mờ hoặc tối | Đặt giấy phẳng, chụp đủ sáng, rồi crop sát |
| Nét chì nhạt, chữ nhỏ | Dùng bút đậm, viết chữ to |
| Ô không có nhãn | Ghi tên từng phần |
| Nhiều màn trong một ảnh | Mỗi khoảnh khắc chụp một ảnh |
| Làm đẹp quá sớm | Dừng ở ô, nhãn và một câu lý do |
| Giữ cho riêng mình | Đưa một người xem, sửa chỗ họ hiểu sai |

Concept sketch cho project của bạn không nằm trong bài tập về nhà. Cả lớp vẽ trong phần practice của Lesson 8, dựa trên solution và flow bạn mang tới.

**Recap cuối mục (slide Recap trên deck).** Sketch để nghĩ, một khoảnh khắc có nhãn; câu "This works because..." không có chữ "nếu"; người xem hiểu sai chỗ nào thì thêm nhãn ở chỗ đó. Dừng ở đây để hỏi thêm.

---

## 5. Common mistakes

| Sai lầm | Biểu hiện | Cách sửa |
|---|---|---|
| Viết solution thành opportunity | "Opportunity: tôi cần áo mưa" | Viết lại thành user need: "tôi cần đến chỗ làm mà không bị ướt" |
| Hỏi AI trước | Ý số một của bạn là ý của AI | Viết solution của bạn trước, rồi mới hỏi |
| Solution không có opportunity | Phía trên solution không có opportunity nào | Tìm opportunity phù hợp, hoặc ghi hypothesis |
| Vẽ flow trước khi có flow narrative | Diagram không có nguồn | Quay lại flow narrative và kiểm tra với sản phẩm thật |
| Process map toàn là đoán | Lane back-stage không có nguồn | Ghi unknown và hỏi team |
| Hỏi "ý này được không?" | AI khen, bạn tin ý đó hơn | Hỏi "ý này thất bại khi nào?" |
| Để AI chọn ý | Ý thắng là ý AI chấm cao | Tự chấm trước, rồi nhóm thống nhất và ghi lý do |
| Chỉ đưa AI user flow | AI tự đoán phần phía sau | Đưa flow narrative và process map, ghi rõ ai làm |
| Diagram gọn nên tưởng đã đủ | Thiếu nhánh lỗi, thiếu actor | Đi thử từng nhánh |
| Tin câu trả lời tự tin | Không đối chiếu lại | Kiểm với evidence của bạn |
| Nghĩ ý một mình với AI | Nhóm ít gắn bó với kết quả | Mang ý ra bàn với nhóm |

Hai dòng cuối có nguồn riêng: khảo sát 319 người đi làm (Lee và cộng sự, CHI 2025) thấy tin AI nhiều đi cùng ít tư duy phản biện hơn, là tự khai và tương quan; NN/g gọi lỗi cuối là "Isolated Ideation" (Tanner Kohler, 2025), đây là bài ý kiến.

---

## Tổng kết buổi học

| Bước | Bạn làm được gì | Trong chuyện ngày mưa |
|---|---|---|
| **Opportunity** | Dẫn mỗi nhu cầu về insight của nó | Tôi cần đến chỗ làm mà không bị ướt |
| **Solutions** | Viết ý của bạn trước, rồi nhờ AI phản biện | Áo mưa, notification dự báo thời tiết, xin làm ở nhà |
| **Một hướng** | Explore thêm, thống nhất cùng nhóm và ghi lý do | Notification dự báo thời tiết |
| **Flow narrative** | Kiểm tra bảng, rồi vẽ user flow và process map | Thấy ngay chỗ chưa biết: điện thoại để im lặng |
| **Concept sketch** | Cho thấy một khoảnh khắc mà người khác đọc được | Lúc nhận được thông báo, khi còn ở nhà |

Bước nào cũng theo một thứ tự: bạn nghĩ trước, AI mở rộng, bạn kiểm tra, bạn quyết định.

**Bài tập về nhà** có hai phần, làm trên project của bạn trước Lesson 8: dựng hướng giải pháp, rồi viết flow narrative cho hướng đã chọn, kiểm tra bảng và vẽ một diagram (user flow hoặc process map). Xem [practice sheet](explore-ideas-practice.md). Concept sketch thì vẽ trong lớp ở Lesson 8.

---

## Giới hạn của bài học

- Quy trình user flow và process map dựa trên hai lesson cũ và chưa chạy với lớp thật.
- Phần workshop với AI được thêm ngày 2026-12-25, chưa dạy thử. Phần chọn thử một solution đang ẩn trên deck.
- Bằng chứng về AI và sketch lấy từ vài nghiên cứu nhỏ, mỗi nghiên cứu một dạng nhiệm vụ, chưa phải kết luận chung. Case Adobe là bài tự thuật của một team.
- Thứ tự flow trước concept sketch được thiết kế lại ngày 2026-12-12; câu chuyện xuyên suốt đổi ngày 2026-12-25, và flow narrative chuyển lên trước user flow ngày 2026-12-26. Tất cả chưa dạy thử. Thời lượng từng phần là ước tính `[to confirm]`.
- Câu chuyện người đi xe máy ngày mưa do khoá tự dựng, nguồn ghi trong bảng flow narrative cũng là giả định, chưa lấy từ dữ liệu của một product thật.

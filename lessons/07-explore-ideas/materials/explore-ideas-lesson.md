---
title: "Explore Ideas and Pick a Direction"
summary: "Kéo dài map từ Lesson 5 xuống solution, dựng user flow và process map, đưa ý tưởng ra giấy bằng concept sketch, rồi chọn visual direction bằng moodboard và dựng key screens."
subtitle: "Extend the opportunity map into solutions, draw the flow, sketch the concept, then choose a visual direction and build key screens"
type: lesson
program: ai-design-workflow
tags: [develop, solutions, how-might-we, user-flow, process-map, concept-sketching, moodboard, key-screens]
level: intermediate
duration: "2 buổi: Thứ 4 (lý thuyết, khoảng 95 phút, gồm ba recap) và Chủ nhật (lý thuyết, khoảng 90 phút)"
date: 2026-11-04
draft: true
slides: "https://claude.ai/artifact/4w6AdUVyfeuq8A3RJeMV18"
practice_slides: "https://claude.ai/artifact/2zoZFXBkwpb1DKTnGJvWnU"
previous-session: "Turn Research into Insights You Can Trust"
next-session: "AI Prototyping"
---
Lesson 5 dừng ở một map đi từ Goal hoặc Problem xuống Opportunity, cùng một design challenge, và mỗi opportunity dẫn về insight ID. Bài học có hai buổi. Thứ 4: kéo dài chính map đó xuống Solution, dựng user flow và process map cho solution đã chọn, rồi vẽ concept sketch trên giấy từ flow đó. Chủ nhật: chọn visual direction bằng moodboard với AI và dựng key screens từ concept sketch.

> **AI soạn nháp. Bạn kiểm tra. Bạn quyết định.** Bạn nghĩ solution trước, AI mở rộng sau. Flow narrative được kiểm tra trước, diagram vẽ sau. Mỗi bước dùng output của bước trước làm input.

## Nội dung buổi học

**Thứ 4 (lý thuyết)**

1. Từ opportunity đến solution: mở lại map của Lesson 5, thêm tầng solution, để AI mở rộng sau khi bạn nghĩ trước, rồi làm activity
2. User flow và process map: đường đi của một người dùng, rồi zoom out phía sau màn hình
3. Concept sketching: một khoảnh khắc trong flow, vẽ thô trên giấy, đọc hiểu trong 30 giây

**Chủ nhật (lý thuyết, sau khi review nhanh homework 1)**

4. Visual concept ideation: moodboard với AI, visual direction, rồi key screens từ concept sketch

Xem cấu trúc hai buổi trong [lesson-structure.html](../assets/lesson-structure.html).

## Sau buổi học, bạn có thể

1. Kéo dài map từ Lesson 5 xuống solution, mỗi solution nằm dưới một opportunity và dẫn về insight ID
2. Phân biệt opportunity với solution: opportunity mô tả khó khăn của người dùng, solution là cách giải, và một opportunity có thể có nhiều solution
3. Sinh solution theo thứ tự bạn nghĩ trước, AI sau, và ghi hypothesis cho solution AI đề xuất mà không gắn được với opportunity nào
4. Dựng user flow cho một task từ flow narrative đã kiểm tra, rồi mở rộng thành process map bằng các lane phía sau
5. Vẽ một concept sketch từ một khoảnh khắc trong flow, gồm nhãn thành phần, ghi chú ý đồ và một câu "This works because..."
6. Dựng moodboard từ reference bạn chọn, viết visual direction, và dùng AI mở rộng sau khi bạn đã có board của mình
7. Dựng 5 đến 7 key screens từ concept sketch cộng visual direction, bằng Figma hoặc bằng AI

---

## 1. From opportunity to solution

Phần này đi tiếp một bước trên cùng một map; design challenge là thước đo cho các solution.

### 1.1 One map, one more level

```
GOAL hoặc PROBLEM          (Lesson 5)
    │
    ├── Opportunity A      (Lesson 5, dẫn về insight ID)
    │       ├── Solution A1   ← buổi này
    │       └── Solution A2   ← buổi này
    │
    └── Opportunity B
            └── Solution B1
```

Đây là cấu trúc Opportunity Solution Tree của Teresa Torres. Goal và opportunity đã có thì giữ nguyên, chỉ thêm tầng solution. Opportunity nào chưa có insight ID thì sửa trước khi nghĩ solution. Xem hình ở [map-extension.html](../assets/map-extension.html).

| | |
|---|---|
| **What** | Thêm tầng solution vào map đang có, mỗi solution nằm dưới đúng một opportunity |
| **Why** | Không nhảy thẳng từ mục tiêu xuống màn hình, và thấy nhánh nào đã có nhiều ý, nhánh nào còn trống |
| **When** | Sau khi opportunity dẫn về insight ID, trước khi sketch |
| **How with AI** | Sau khi bạn viết solution của mình, AI đề xuất thêm solution cho cùng opportunity, kèm opportunity ID, và chỉ ra nhánh còn trống hoặc solution trùng nhau |
| **AI không làm** | Sinh solution trước khi bạn viết, hoặc đề xuất solution cho opportunity không có trên map |

### 1.2 Every friction point is a candidate opportunity

Journey map và flow hiện tại (từ Lesson 5 hoặc từ mục 2 của buổi này) cho thấy các friction point: bước người dùng gặp khó, chỗ chuyển giao bị đứt, bước mất nhiều thời gian. Mỗi friction point là một opportunity tiềm năng, và mỗi opportunity nên gắn với một bước thật trong flow; nếu không gắn được, flow chưa đủ hoặc opportunity yếu hơn dự kiến.

Ví dụ trong Delivery App: IN-01 (khách mới không biết khung giờ giao đã chốt) và IN-02 (khó tìm chỗ huỷ đơn, cut-off không hiện) đều rơi vào bước "chọn và đổi khung giờ giao", nên thuộc cùng một nhánh opportunity: *khách mới gặp khó khi muốn đổi hoặc huỷ đơn vì không thấy cut-off đúng lúc đang quyết định.*

### 1.3 Opportunity or solution

Opportunity mô tả khó khăn của người dùng; solution là cách giải, và một opportunity có thể có nhiều solution. Solution nằm dưới đúng một opportunity; solution nào không dẫn về opportunity thì ghi là hypothesis.

| Viết nhầm (đây đã là solution) | Opportunity đúng |
|---|---|
| Thêm banner cảnh báo cut-off | Khách chọn ngày giao mà không thấy cut-off đã qua |
| Làm nút Huỷ đơn to hơn | Khách không tìm thấy cách huỷ đơn đúng lúc họ cần |

Banner, tooltip và tin nhắn nhắc là ba solution cho cùng một opportunity. Solution trong thời đại AI rẻ và nhanh, nên rủi ro là làm đúng việc cho sai opportunity; việc của chúng ta là chọn đúng opportunity và kiểm tra solution dẫn về đâu.

### 1.4 AI generating solutions

Meincke, Nave và Terwiesch (Wharton, Nature Human Behaviour 2025) làm năm thí nghiệm brainstorming với ChatGPT. AI có thể nâng mức sáng tạo của từng ý, nhưng nhóm có AI ra tập ý hẹp hơn: 37 trên 45 phép so sánh thống kê cho thấy độ đa dạng giảm. Ví dụ: món đồ chơi làm từ một viên gạch và một cái quạt, ý của nhóm dùng AI trùng nhau tới 94%, nhóm không dùng AI thì không ý nào trùng. Đây là brainstorming đơn giản, nên là một tín hiệu, chưa phải bằng chứng cho thiết kế sản phẩm thật.

**Suy luận.** Hỏi AI trước thì câu trả lời của nó thành ý số một và bạn bám theo, nên thứ tự đúng là bạn nghĩ trước, AI đến sau.

**Ba lúc nên cân nhắc trước khi mở AI:**

| Lúc | Căn cứ |
|---|---|
| Chưa có ý của mình | Dễ bám vào hình hoặc ý đầu tiên AI đưa ra, như thí nghiệm CHI 2024 ở mục 3 |
| Cần ý khác số đông | Thử nghiệm design sprint của thoughtbot (2024): ý của AI nhanh nhưng nông, theo khuôn quen thuộc. Chỉ là thử nghiệm của một người với công cụ đã cũ |
| Cần giữ kỹ năng | Phỏng vấn 22 người làm sản phẩm về vibe coding: lo ngại mất kỹ năng và không rõ ai sở hữu kết quả |

Chương trình dùng AI sau khi bạn đã có ý của mình, và ở chỗ AI làm tốt: mở rộng, phản biện, viết lại.

| Quy tắc | Cách làm |
|---|---|
| Bạn trước, AI sau | Viết solution của mình rồi mới hỏi AI |
| AI sinh ra là hypothesis | Solution chưa gắn được với opportunity trên map thì ghi hypothesis, chưa đưa vào chuỗi |
| Đổi đầu vào để mở rộng đầu ra | Đưa ràng buộc khác, góc nhìn khác, hoặc hỏi "điều ngược lại là gì?", thay vì xin thêm các ý cùng loại |

**Dùng map làm ngữ cảnh.** Đưa map (markdown, mỗi dòng có ID) vào AI và yêu cầu mỗi solution kèm opportunity ID; câu trả lời không có ID nào là câu đoán.

*Ví dụ trong Delivery App:* "nhắc cut-off 30 phút trước" kèm opportunity về cut-off thì được đưa vào map; "giảm giá đơn đầu" không kèm ID thì ghi hypothesis, và IN-04 cho thấy giá không phải lý do chính.


### 1.5 Activity: add solutions to one branch (10 phút)

1. (1 phút) Chọn một nhánh opportunity có ít solution nhất hoặc nhánh bạn thấy vướng nhất.
2. (4 phút, một mình, không dùng AI) Viết ít nhất ba solution dưới opportunity đó.
3. (4 phút) Hỏi AI: "Các solution này cùng dựa trên giả định nào? Cho tôi ba solution đi ngược giả định đó, mỗi solution kèm opportunity ID." Ý thật sự mới thì thêm vào map và ghi là từ AI.
4. (1 phút) Đọc lại cả cây: nhánh nào dày, nhánh nào còn trống, solution nào chưa dẫn về opportunity.

*Ví dụ trong Delivery App:* AI chỉ ra các solution của người viết đều giả định khách sẽ nhìn thấy màn đổi khung giờ; một ý đi ngược là nhắc cut-off qua tin nhắn. Hỏi AI trước thì cả lớp ra "banner cut-off"; viết trước thì lớp có thêm ý "chốt khung giờ sau khi xem menu".

Dữ liệu là map của bạn, hoặc Delivery App. Kết quả là map có tầng solution, mỗi solution ghi do bạn nghĩ hay do AI đề xuất. Điều kiện duy nhất: không hỏi AI trước bước 2.

**Prompt mẫu: thêm solution.** Dùng ở bước 3, sau khi bạn đã viết solution của mình:

```
Here is my map [paste the markdown, one ID per line] and my solutions for [opportunity ID] [paste].
What assumption do my solutions share? Then give me 3 solutions that go against that assumption.
Each solution must name the opportunity ID it answers. If it does not fit any ID, mark it hypothesis.
```

Bạn kiểm: ba ý có thật sự đi ngược giả định không, ý nào không có ID thì ghi hypothesis. Không có file map thì dán riêng nhánh bạn chọn, kèm các ID.


**Recap cuối mục (slide Recap trên deck).** Bạn trước, AI sau; đi ngược giả định thay vì xin thêm ý cùng loại; mỗi solution có một ID, không có ID thì ghi hypothesis. Dừng ở đây để hỏi thêm trước khi sang flow.

---

## 2. User flow and process map

### 2.1 User flow

| | |
|---|---|
| **What** | Đường đi của một người dùng qua các bước để hoàn thành một task, gồm quyết định, nhánh lỗi và điểm kết |
| **Why** | Thấy flow đứt ở đâu trước khi dựng màn hình, và cho AI biết thứ tự màn, điểm bắt đầu và kết thúc |
| **When** | Sau khi chọn solution từ map, trước concept sketch; không cần khi thay đổi chỉ nằm trong một màn hình |
| **How with AI** | AI biến ghi chú walkthrough thành flow narrative, tìm friction so với mục tiêu và đề xuất ít nhất ba cấu trúc khác cho bước tệ nhất |
| **AI không làm** | Vẽ diagram trước khi flow narrative được kiểm tra |

**Flow narrative** là bản kể lại flow bằng chữ, viết thành bảng từng bước: bước, người làm, điều xảy ra và nguồn ghi chú. Đây là tên dùng trong buổi này, không phải thuật ngữ chuẩn của ngành. Chưa biết nguồn thì ghi unknown, không đoán. Nó là bản để kiểm tra với sản phẩm thật và là đầu vào để AI vẽ diagram; AI chỉ vẽ những gì có trong đó. *Ví dụ trong Delivery App:* hàng "Kiểm tra cut-off | App | Qua cut-off thì báo không đổi được | Ghi chú team".

**Task flow và user flow.** Task flow là chuỗi tuyến tính của đường đi dự kiến, không có nhánh lỗi, dùng để thống nhất phạm vi. User flow có đủ nhánh, lỗi và điểm kết, dùng trước khi vẽ concept sketch và dựng prototype. Bạn vẽ task flow trước rồi mở rộng. *Ví dụ trong Delivery App:* task flow "đổi khung giờ giao của đơn đã đặt" có bốn bước, user flow thêm nhánh "đã qua cut-off" và "lỗi thanh toán".

**Vì sao AI không được vẽ trước.** AI vẽ ra một flow gọn từ mô tả một dòng, và người xem không còn phân biệt được đâu là thật. *Ví dụ trong Delivery App:* AI vẽ flow đổi khung giờ có sáu bước, sản phẩm thật có bảy vì có bước xác nhận cut-off. Nên quy trình đi theo flow narrative trước, diagram sau:

1. Bạn thu thập ghi chú walkthrough; AI soạn nháp flow narrative.
2. Bạn kiểm tra flow narrative với sản phẩm thật; AI phân tích nó.
3. Bạn chọn fix và quyết định; AI soạn code diagram từ flow narrative.
4. Bạn đối chiếu diagram với flow narrative.

Flow narrative là nguồn chuẩn, diagram chỉ là cách nhìn nó. Có ba gate: flow narrative khớp sản phẩm thật, fix bảo vệ được, và diagram khớp flow narrative. Xem bốn bước ở [flow-to-map.html](../assets/flow-to-map.html).


### 2.2 Process map: zoom out

| | |
|---|---|
| **What** | User flow cộng thêm các lane phía sau: ai hoặc cái gì hành động, chuyển giao ở đâu, chờ ở đâu |
| **Why** | Thấy friction nằm sau màn hình, không chỉ trên màn hình |
| **When** | Sau user flow, khi friction không giải thích được bằng màn hình, hoặc giải pháp chạm nhiều team |
| **How with AI** | AI đặt các bước vào lane, đánh dấu chuyển giao và chờ, và liệt kê câu hỏi cần hỏi team thay vì đoán |
| **AI không làm** | Đoán điều xảy ra phía sau khi bạn chưa có nguồn |

Process map dùng lại flow narrative đã kiểm tra, thêm ba cột (lane, chuyển giao, chờ) cùng các sự kiện back-stage, mỗi sự kiện có nguồn. Điều chưa biết thì ghi unknown và đổi thành câu hỏi cho team.

**Ví dụ.** Đặt và giao một đơn đồ ăn, với bốn lane: Khách, App, Nhà hàng, Shipper. Chỗ chuyển giao từ nhà hàng sang shipper là nơi dễ phải chờ.

**Quay lại phần đầu.** Mỗi thay đổi đề xuất trên process map phải trả lời một pain point có thật. AI dễ vẽ ra một tương lai trơn tru không có thật, nên bạn kiểm tra từng thay đổi với pain point, và các phụ thuộc với người sở hữu chúng.


### 2.3 One source, many views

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

**Prompt mẫu: từ ghi chú walkthrough ra bảng.** Dùng khi bạn đã đi lại sản phẩm thật và có ghi chú từng bước:

```
Here are my walkthrough notes [paste], one note per step.
Write a flow narrative as a table with the columns: #, Step, Who, What happens, Planned solution, Source.
Use only my notes. If a step has no source, write unknown in Source and add a question for the team. Do not invent steps.
```

Bạn kiểm bảng với sản phẩm thật trước, rồi mới nhờ agent vẽ diagram bằng quy tắc ở trên. Không có agent vẽ thì giữ bảng: bảng đã là một cách nhìn dùng được.



**Recap cuối mục (slide Recap trên deck).** Một nguồn, nhiều cách nhìn; bảng trước, diagram sau; unknown giữ là unknown và thành câu hỏi cho team. Dừng ở đây để hỏi thêm.

---

## 3. Concept sketching

| | |
|---|---|
| **What** | Một bản vẽ thô của một ý tưởng, cho thấy cấu trúc chính, tương tác chính và điều làm nó khác cách làm hiển nhiên |
| **Why** | Thấy ý tưởng trước khi có màn hình, và biết chỗ nào chưa nghĩ ra khi không ghi nhãn được |
| **When** | Sau khi có flow của solution, trước visual concept ideation và prototype |
| **How with AI** | AI đọc sketch như một người lạ và nói nó hiểu gì, chỗ nào thiếu nhãn. Bạn vẫn tự vẽ và tự viết "This works because..." |
| **AI không làm** | Vẽ concept thay bạn |

Solution là hướng trả lời một opportunity; concept là một bản phác cụ thể của hướng đó, và một solution có thể có vài concept để so sánh. Concept sketch là công cụ để nghĩ, không phải wireframe. Một sketch gồm bốn phần: khoảnh khắc chính, lấy từ một bước trong flow (không phải cả flow), nhãn thành phần, ghi chú ý đồ, và một câu "This works because..." không kèm điều kiện. Người chưa nghe giải thích đọc được sketch trong khoảng 30 giây.

**Four steps, one moment.** (1) Chọn ý thú vị nhất trên map. (2) Vẽ khoảnh khắc chính, ghi bước nào của flow. (3) Ghi nhãn, không làm đẹp. (4) Viết "This works because...". *Ví dụ trong Delivery App:* màn chọn khung giờ giao có chip "Chốt trước 15 phút", "This works because khách thấy cut-off ngay lúc đang quyết định".

**Prompt mẫu: nhờ AI đọc sketch như người lạ.** Dùng sau khi sketch đã có nhãn và câu "This works because...":

```
Here is my concept sketch [attach] with labels and my line: This works because [paste].
Read it as a stranger. Tell me what you think it is, what each part does, and which label is missing or unclear.
Do not redesign it. Do not add features. Ask me up to 3 questions.
```

Bạn kiểm: chỗ AI hiểu sai thường là nhãn còn thiếu; sửa nhãn, đừng sửa AI. Không đính được ảnh thì gõ mỗi nhãn một dòng và dán vào.

**Ví dụ thật.** Hai sketch từ các lớp trước: sản phẩm QR seat-unlock với hai hành trình đặt cạnh nhau, mỗi hành trình có nhãn viết tay và khung Pros/Cons; và ba concept urban farming vẽ trong 10 phút với mức hoàn thiện khác nhau. Bạn thử xem concept nào đọc nhanh nhất trong 30 giây, và vì sao.

**Vì sao AI dựng được mockup mà vẫn sketch.** Ba lý do, mỗi lý do có nguồn nhưng còn sơ bộ:

- *Dễ bám vào hình AI đưa ra.* Thí nghiệm của Wadinambiarachchi và cộng sự (CHI 2024, 60 người): nhóm ideation có AI tạo ảnh bám vào ví dụ đầu nhiều hơn, ra ít ý hơn và ít đa dạng hơn nhóm đối chứng. Một thí nghiệm, một dạng nhiệm vụ.
- *Hình hoàn chỉnh khó sửa.* Khảo sát 55 sinh viên thiết kế (Zhang, Ranscombe, Coutts, DRS 2026): AI render nhanh cho nhiều hướng, nhưng sinh viên thấy ít kiểm soát và khó chỉnh lặp lại (nghịch lý giữa fidelity và flexibility). Khảo sát tự báo cáo, cỡ mẫu nhỏ.
- *Sketch thô còn mở.* Buxton mô tả sketch là nhanh, nhiều, mơ hồ và ít chi tiết, nên ai cũng dám sửa hoặc bỏ. Chương trình trích qua một bài tổng quan về model sketching (2023), chưa đọc sách gốc `[to confirm]`.

**Suy luận của chương trình** (chưa phải kết quả nghiên cứu): khi chọn hướng, chúng ta cần thứ còn mở và dễ bỏ, nên sketch đi trước, AI dựng sau.

**Khi đưa sketch cho AI.** Sketch2Code (Li, Zhang, Yang, 2024, preprint) là benchmark cho 10 mô hình thị giác biến sketch thành trang web; ngay cả mô hình mạnh vẫn đọc sketch chưa chính xác, và chuyên gia UI/UX ưa mô hình chủ động hỏi câu làm rõ. Từ đó chương trình suy ra (không phải kết quả của bài): ghi nhãn từng thành phần, ghi chú ý đồ, viết "This works because...", rồi bảo AI hỏi lại chỗ chưa rõ trước khi dựng. Cách đưa sketch cho AI trong khoá này chưa chốt `[to confirm]`.

**Case thật: một team Adobe.** Một designer trong team Adobe Firefly kể lại (Adobe Design, bài tự thuật, chưa phải nghiên cứu độc lập): chỉ sketch vài màn chính, khoảng 20 phút đến một giờ, rồi dựng phần còn lại trong codebase thật. Nhóm 5 người (product manager, ba engineer, một designer) đưa hai tính năng lên production trong 8 ngày làm việc. Dựng thật lộ ra điều mockup tĩnh không thấy: thời gian, chuyển động, phản hồi và trạng thái. Phần dựng prototype nằm ở Lesson 9 và 10; hình dáng và màu của key screens nằm ở mục 4.

**Giữa ý tưởng và prototype có một lớp nữa.** Đi từ solution thẳng sang prototype thì bỏ mất lúc so các hướng khi sửa còn rẻ. Lớp sketch và concept nằm ở giữa:

| Câu hỏi | Cách làm | Người xem làm gì |
|---|---|---|
| Nên chọn ý tưởng nào? | Sketch và concept thô, nhiều bản, chưa cần design system | Phản ứng với ý tưởng |
| Nó hoạt động ra sao? | Một prototype đủ trạng thái (Lesson 9 và 10) | Làm thử một việc |

*Ví dụ cho câu hỏi đầu:* [WRI Product Studio](https://www.wri.org/update/how-wri-product-studio-using-ai-sharpen-product-discovery) (2026-09) dùng AI vẽ hàng chục concept thô, chọn năm, cho 46 người trong nghề xếp hạng. Một concept được 11 phiếu "giá trị nhất" và không phiếu nào "ít giá trị nhất". Đây là bản cập nhật dự án, không phải nghiên cứu. Case [Adobe Firefly](https://adobe.design/ideas/unexpected-lessons-from-an-ai-assisted-prototyping-experiment) ở trên thuộc câu hỏi thứ hai.

Bạn làm concept sketch cho project của mình ở bài tập về nhà 1, rồi mang đến buổi Chủ nhật.


**Recap cuối mục (slide Recap trên deck).** Sketch để nghĩ, một khoảnh khắc có nhãn; "This works because..." không kèm điều kiện; AI đọc sketch như người lạ, chỗ hiểu sai thường là nhãn thiếu. Dừng ở đây để hỏi thêm trước bài tập về nhà 1.

---

## 4. Visual concept ideation (buổi Chủ nhật)

Concept sketch cho biết ý tưởng là gì. Chưa ai biết nó trông ra sao. Buổi này thêm bước nằm giữa sketch và prototype: chọn visual direction bằng moodboard, rồi dựng key screens từ concept sketch. Mỗi bước dùng output của bước trước làm input:

| # | Bước | Bạn đưa vào (input) | Bạn có sau bước (output) |
|---|---|---|---|
| 1 | Solution | Map của Lesson 5 | Map có solution |
| 2 | User flow, process map | Map có solution, flow narrative đã kiểm | Flow |
| 3 | Concept sketch | Một khoảnh khắc trong flow | Sketch có nhãn |
| 4 | Moodboard | Sketch, flow, 4 đến 5 từ mood | Board kèm lý do cho từng hình |
| 5 | Visual direction | Board kèm lý do | Một trang visual direction, kèm khối "Carry to Lesson 9" |
| 6 | Key screens | **Bộ input**: sketch có nhãn, đoạn flow tương ứng, trang visual direction | 5 đến 7 màn hình tĩnh |

Không bước nào chạy một mình. Ở bước 6, ba thứ trong bộ input được đưa vào cùng một lần, cho AI hoặc cho chính bạn khi dựng trong Figma. Output của buổi này là input của Lesson 9: key screens là các concept page để dựng One View, và visual direction là hạt giống của token. Chúng chưa phải design system; design system dựng ở Lesson 9. Buổi Chủ nhật chỉ dạy lý thuyết; bạn dựng key screens ở bài tập về nhà.

| | |
|---|---|
| **What** | Chọn hướng nhìn (visual direction) cho concept bằng moodboard, rồi dựng key screens theo hướng đó |
| **Why** | Cả nhóm thống nhất cảm giác của sản phẩm trước khi dựng màn hình, và key screens bám đúng concept thay vì để AI hay mẫu có sẵn quyết định |
| **When** | Sau khi có concept sketch, trước prototype và design system |
| **How with AI** | Bạn chọn reference và viết từ mood trước; AI thêm biến thể, mood ngược lại, hoặc dựng key screens từ concept sketch của bạn |
| **AI không làm** | Chọn visual direction thay bạn, hoặc nghĩ concept thay bạn |

### 4.1 Moodboard: chọn hướng nhìn

Mood board là collage ảnh, khung video, pattern hoặc chữ, cho thấy một cảm giác trong cái nhìn đầu tiên. Nó dùng sớm khi làm sản phẩm mới hoặc khi đổi lớn một sản phẩm cũ, và chỉ nói về hình ảnh, không nói về tính năng (NN/g, Lillian Yang, 2023). Quy trình sáu bước của NN/g: xem tài liệu đã có, chọn công cụ, chọn mood, thu thập hình, sắp xếp, chia sẻ. NN/g khuyên chọn 4 đến 5 từ chỉ mood và làm nhiều board để thử nhiều mood. Với nhóm làm từ xa, board số hoá hợp hơn board vật lý.

Reference lấy từ nhiều nguồn: Pinterest để khám phá phong cách, Dribbble và Behance để xem tác phẩm kèm bối cảnh, Mobbin hoặc các thư viện giao diện để xem cách người ta làm màn hình thật (nguồn là các bài hướng dẫn của người làm nghề, chưa phải nghiên cứu). Mỗi hình đưa vào board kèm một dòng ghi vì sao bạn chọn, và ghi nguồn. Chọn từ ít nhất hai nguồn để board không chỉ phản ánh một phong cách.

*Ví dụ trong Urban Farming (bản nháp, demo chưa chốt `[to confirm]`):* concept The Seasonal Pack. Bốn từ mood: tươi, êm, địa phương, ấm. Board gồm ảnh rau theo mùa từ Pinterest, hai giao diện mua theo gói từ Dribbble, một bảng màu đất. Mỗi hình có một dòng lý do, ví dụ "viền bo tròn cho cảm giác thân thiện".

**Prompt mẫu: từ mood.** Dùng khi bạn đã chọn từ mood và muốn kiểm xem chúng có mâu thuẫn nhau không, trước khi tìm hình:

```
I am designing [product, one line] for [who]. My concept sketch shows [one line].
Here are my mood words: [4 to 5 words].
Do not suggest images yet. For each word, tell me what it looks like in colour, shape and type, and tell me if any two words pull in different directions.
Ask me up to 3 questions before you continue.
```

Bạn kiểm: mô tả AI đưa ra có khớp điều bạn hình dung không; từ nào bị AI hiểu khác thì đổi từ. Không dùng được công cụ AI thì tự viết mỗi từ một dòng: màu, hình khối, kiểu chữ.

Hai board mẫu của Tubik, một [style board](../assets/moodboard-tubik-style-1.webp) và một [UI board](../assets/moodboard-tubik-ui-2.webp), dùng để thấy board truyền thống trông ra sao. Cách bạn sắp xếp board (một hình chủ đạo ở giữa, nhóm hình theo từ mood) là việc của bạn, không có mẫu duy nhất.

### 4.2 AI mở rộng sau khi bạn đã chọn

Nghiên cứu CHI 2024 (60 người, đã nêu ở mục 3): nhóm dùng AI tạo ảnh bám vào ví dụ đầu nhiều hơn, ra ít ý hơn và ít đa dạng hơn. Một nghiên cứu khác về board cảm hứng (Ranscombe và cộng sự, Design Society 2024) cho thấy board do AI tạo ảnh ra nhiều hình nhưng đa dạng hạn chế so với cách truyền thống, và AI hợp với nội suy ý tưởng hơn ngoại suy. Cả hai là tín hiệu từ nghiên cứu nhỏ, chưa phải kết luận chung `[to confirm]` (chưa đọc hết bài thứ hai).

**Suy luận của chương trình:** vì vậy bạn có board và từ mood của mình trước, rồi mới dùng AI để thêm. Ba cách nhờ AI, theo thứ tự nên thử:

| Cách | Bạn đưa gì | Bạn nhận gì |
|---|---|---|
| Biến thể | Một hình trong board và lý do chọn | Vài biến thể giữ nguyên mood |
| Mood ngược lại | Bốn từ mood của bạn | Hướng nhìn đi ngược lại, để bạn thấy mình đang loại bỏ gì |
| Gom pattern | Cả board | Những điểm chung (màu, bố cục, nhịp) và hình nào lạc mood |

Bạn quyết định giữ hay bỏ, và ghi lý do. Hình AI đề xuất chỉ vào board khi bạn gắn được với một từ mood.

**Prompt mẫu: mở rộng board.** Dùng sau khi board của bạn đã có hình và lý do:

```
Here is my moodboard [attach images] and my one-line reason for each [paste].
1. Variants: describe three variants of image [n] that keep the same mood.
2. Opposite: describe a board for the opposite of my words, so I can see what I am leaving out.
3. Patterns: what do my images share (colour, layout, rhythm), and which image does not fit my words?
Do not add images to my board. I decide what to keep.
```

Bạn kiểm: mỗi biến thể có gắn được với một từ mood không; mood ngược lại cho bạn thấy điều gì mình đang loại. Công cụ AI không đọc được ảnh thì dán mô tả mỗi hình thay cho ảnh.

### 4.3 Visual direction

Visual direction là một trang ghi lại điều board đã chốt: bốn đến năm từ mood, bảng màu, kiểu chữ, phong cách hình (bo góc, đổ bóng, mật độ), và lý do cho từng lựa chọn. Đủ để người khác dựng màn hình theo mà không phải hỏi lại. Đây là input của key screens và là một phần input của design system ở Lesson 9.

**Carry to Lesson 9.** Cuối trang visual direction thêm một khối ba dòng, để Lesson 5 dùng lại mà không phải làm lại:

- **Token hạt giống:** màu theo vai trò (primary, background, text, accent), hai kiểu chữ (heading, body), bo góc, mật độ.
- **Thành phần lặp lại** bạn thấy trên các key screens: ít nhất nút, thẻ, ô nhập.
- **Open kit gần nhất** nếu bạn chưa có design system trong Figma (xem Lesson 9, mục 3.2).

Đây mới là hạt giống, chưa phải design system: chưa có component kèm trạng thái, chưa có template.

**Prompt mẫu: viết visual direction.**

```
Here is my moodboard [attach], my mood words [paste] and my reasons [paste].
Write a one-page visual direction: mood words, colour palette with roles (primary, background, text, accent), two type styles (heading, body), shape (corner radius, shadow, density), and one line of why for each choice.
Use only what you can see on my board. If something is missing, ask me.
End with a list of the parts that repeat (buttons, cards, inputs) and the closest open design kit, so I can carry them to the next lesson.
```

Bạn kiểm: mỗi lựa chọn có gắn về một hình trên board không; chỗ AI tự thêm mà board không có thì xoá. Đường dự phòng: tự viết trang này, rồi nhờ AI chỉ kiểm chỗ thiếu.

### 4.4 Key screens từ concept sketch

Key screens là năm đến bảy màn hình tĩnh cho các khoảnh khắc chính trong concept sketch. Chưa phải prototype bấm được, chưa phải design system.

**Bộ input và output giống nhau cho cả hai cách.** Bước này không chạy một mình: thiếu một trong ba thứ dưới thì quay lại bước trước làm cho xong.

- Input (đưa vào cùng một lần): concept sketch có nhãn (từ homework 1), đoạn flow narrative tương ứng, trang visual direction.
- Output: 5 đến 7 màn hình tĩnh, mỗi màn ghi nó thuộc bước nào của flow và dùng điểm nào của visual direction.

**Cách một, dựng trong Figma** (hợp với bạn làm thiết kế): bạn dựng từ sketch, áp màu, chữ và phong cách từ visual direction. Ví dụ Urban Farming: màn chọn gói theo mùa, màu đất, bo tròn, đúng như trang visual direction.

**Cách hai, đưa vào AI** (hợp với bạn làm sản phẩm hoặc muốn dựng nhanh): đưa concept sketch, visual direction và đoạn flow narrative tương ứng, và yêu cầu AI hỏi lại chỗ chưa rõ trước khi dựng. Bạn kiểm từng màn với sketch: có đúng khoảnh khắc không, có nhãn nào bị bỏ, có theo visual direction không.

**Prompt mẫu: key screens.**

```
Here is my concept sketch with labels [attach], the flow rows for these steps [paste] and my visual direction [paste].
Before you build, ask me what is unclear.
Then build [5 to 7] static screens as web pages I can open, one per key moment in the flow.
For each screen, say which step of the flow it comes from and which part of the direction it uses.
Do not add features that are not on my sketch.
```

Đường dự phòng: dựng trong Figma từ cùng bộ input. Công cụ AI không đọc được ảnh sketch thì viết ra mỗi nhãn một dòng và dán vào.

Bằng chứng cho bước này còn mỏng. Một nghiên cứu so sánh vẽ phác với vẽ ngữ nghĩa để ra mockup (Politecnico di Torino, 13 người) cho kết quả: vẽ phác trực quan và biểu đạt hơn, còn vẽ ngữ nghĩa cho chất lượng và độ trung thực cao hơn `[to confirm]` (chưa đọc bài). Sketch2Code (đã nêu ở mục 3) cho thấy mô hình vẫn đọc layout từ sketch thô chưa chính xác. Từ đó chương trình suy ra (không phải kết quả của bài): sketch có nhãn, ghi chú ý đồ và visual direction cộng bước cho AI hỏi lại sẽ cho key screens ổn hơn sketch trơn. Chưa có nghiên cứu nào đo đúng quy trình này.

Khi lấy cảm hứng, bạn học vì sao một hình hợp mood rồi đổi ít nhất hai yếu tố, thay vì chép lại, và ghi nguồn reference vào board.

**Bài tập về nhà 2:** moodboard và visual direction cho project của bạn, rồi 5 đến 7 key screens từ concept sketch ở homework 1 (bằng Figma hoặc bằng AI, bạn chọn). Mỗi key screen ghi input bạn đã dùng.


**Recap cuối mục (slide Recap trên deck).** Bạn chọn trước, AI mở rộng sau; một trang visual direction có lý do cho từng lựa chọn; một bộ input (sketch có nhãn, đoạn flow, visual direction) ra 5 đến 7 màn. Dừng ở đây để hỏi thêm trước Q&A.

---

## 5. Common mistakes

| Sai lầm | Biểu hiện | Cách sửa |
|---|---|---|
| Viết solution thành opportunity | "Opportunity: thêm banner" | Viết lại thành user need: "khách không thấy cut-off khi chọn khung giờ" |
| Hỏi AI trước | Ý số một của bạn là ý của AI | Viết solution của mình trước, rồi mới hỏi |
| Solution không có opportunity | Phía trên solution không có opportunity nào | Tìm opportunity phù hợp, hoặc ghi hypothesis |
| Vẽ flow trước khi có flow narrative | Diagram không có nguồn | Quay lại flow narrative và kiểm tra với sản phẩm thật |
| Process map toàn là đoán | Lane back-stage không có nguồn | Ghi unknown và hỏi team |
| Moodboard toàn hình đẹp, không có từ mood | Không ai nói được vì sao chọn hình | Viết 4 đến 5 từ mood trước, mỗi hình có một dòng lý do |
| Để AI dựng board hoặc key screens trước | Hình đầu tiên của AI thành hướng nhìn | Bạn chọn reference và viết visual direction trước, AI thêm biến thể sau |
| Key screens không theo concept sketch | Màn hình đẹp nhưng sai khoảnh khắc hoặc thiếu nhãn | Đối chiếu từng màn với sketch và visual direction |

---

## Giới hạn của bài học

- Quy trình user flow và process map dựa trên hai lesson cũ và chưa chạy với lớp thật.
- Bằng chứng về AI và sketch lấy từ vài nghiên cứu nhỏ, mỗi nghiên cứu một dạng nhiệm vụ, chưa phải kết luận chung. Case Adobe là bài tự thuật của một team.
- Thứ tự mới (flow trước concept sketch) và buổi Chủ nhật về moodboard và key screens vừa được thiết kế lại ngày 2026-12-12, chưa dạy thử. Thời lượng từng phần là ước tính `[to confirm]`.
- Bằng chứng về moodboard với AI dựa trên NN/g và vài nghiên cứu nhỏ (research ghi ở docs/research/reference/2026-12-12-visual-concept-ideation-with-ai.md); chưa có nghiên cứu nào đo đúng quy trình sketch cộng moodboard để ra key screens, phần đó là suy luận của chương trình. Dự án demo (Urban Farming hay project học viên) chưa chốt `[to confirm]`.
- Các ví dụ Delivery App do chương trình tự dựng, chưa lấy từ dữ liệu của một product thật.

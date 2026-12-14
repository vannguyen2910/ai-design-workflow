---
title: "Discover the Problem"
summary: "Break the brief với AI, lập research plan, chuẩn bị phỏng vấn người dùng, ingest data: ẩn danh, làm sạch transcript với AI và kiểm tra bằng chương trình, rồi đặt design principles cho AI."
subtitle: "Break the brief with AI, plan the research, prepare to interview real users, ingest the data: anonymise, clean the transcripts with AI and check the result by program, then set the principles AI checks against"
type: lesson
program: ai-design-workflow
tags: [discover, break-the-brief, assumptions, research-questions, research-plan, interviews, ingest-data, transcript, principles, ai-workflow]
level: intermediate
duration: "2 x 90 min"
date: 2026-10-30
draft: true
slides: "https://claude.ai/artifact/5imC8V6rhuh6XrztMw32F6"
slides-session-2: "https://claude.ai/artifact/Av9UQW5vPqNd7BPg2ohNy4"
practice_slides: "https://claude.ai/artifact/JTUcHD6X2rccouLmAYjZ1Z"
previous-session: "Set Up Your AI Workspace"
next-session: "Turn Research into Insights You Can Trust"
---
Bài này mở stage Discover, dạy trong hai buổi. Bạn gom tài liệu team đã có thành context library cho AI, phá brief (break the brief), lập research plan, chuẩn bị và phỏng vấn thử người dùng. Ở buổi Chủ nhật, bạn học ingest data (ẩn danh transcript trên máy, nhờ AI làm sạch, kiểm tra bản sạch bằng chương trình) và đặt một bộ principles chung cho AI. Bạn làm cả chuỗi này trên project của mình ở nhà. Từ transcript sạch đến evidence note và insight học ở Lesson 3.

> **AI soạn nháp. Bạn kiểm tra. Bạn quyết định.** Mọi điều bạn ghi ở Discover tìm lại được nguồn, hoặc mang nhãn "chưa có nguồn". Độ tin cậy nằm ở đó, không nằm ở độ trơn tru của bản AI soạn.

## Nội dung buổi học

**Buổi 1 (thứ 5): Break the Brief**

1. Cho AI những gì team đã biết: vì sao là bước đầu, tài liệu có sẵn, context library, và project mới chưa có gì
2. Break the brief: scope, assumption và research question
3. Research plan: mỗi câu hỏi một cách trả lời, và ba cách dùng AI
4. Understand our users: bốn cách hiểu user, interview plan, script, buổi phỏng vấn và quy tắc dữ liệu

**Buổi 2 (Chủ nhật): Understand Users and Principles**

5. Ingest data: từ recording đến transcript sạch, ẩn danh trước, AI làm sạch sau, kiểm tra bằng chương trình
6. Principles cho AI: chuẩn để AI đối chiếu

**Dùng chung cho hai buổi**

7. Những gì vào hub
8. Ví dụ xuyên suốt với Delivery App

Phụ lục, ngoài 90 phút: AI làm được gì ở Discover, và competitor analysis.

## Sau buổi học, bạn có thể

1. Giải thích vì sao cho AI những gì team đã biết là bước đầu tiên, và gom tài liệu thành context library
2. Mô tả ba việc của Break the brief (scope, assumption, research question) và chạy ba cách dùng AI với phần bạn kiểm tra ở mỗi cách
3. Giải thích vì sao AI không được đóng vai PO hay user
4. Lập research plan cho một brief và nói được dòng nào không cần phỏng vấn
5. Nêu bốn thói quen của một buổi phỏng vấn tốt và ba câu hỏi trước khi đưa dữ liệu phỏng vấn cho AI
6. Làm sạch một transcript theo đúng thứ tự: ẩn danh trên máy trước, AI làm sạch sau
7. Giải thích phép kiểm bản sạch bằng chương trình chứng minh gì và không chứng minh gì
8. Viết một principle riêng có thể đảo ngược một quyết định

---

## Buổi 1 (thứ 5): Break the Brief

## 1. Feed: cho AI những gì team đã biết

Trước khi hỏi người thật, bạn xem team đã có gì và đưa cho AI theo cách kiểm tra được.

### 1.1 Vì sao đây là bước đầu tiên

- **AI chỉ biết những gì bạn đưa cho nó.** Thiếu context, AI tự lấp chỗ trống bằng những câu nghe có vẻ hợp lý, như phần hallucination ở Lesson 1.
- **Ít tốn effort nhất.** Không cần hẹn ai, AI đọc được ngay tài liệu có sẵn.
- **Các bước sau dùng lại được.** Bạn chỉ dựng library một lần.

Đây là cách làm của chương trình, chưa phải kết quả nghiên cứu.

### 1.2 Tài liệu hiện có trong team

Team bạn thường đã có sáu loại: PRD và spec, ticket và chat support, review và diễn đàn, research cũ, analytics, và ghi chú họp. AI đọc được tất cả, nhiều file cùng lúc. Ví dụ ở Delivery App, một review cho biết khách không đổi được khung giờ sau khi thanh toán. Những gì tài liệu chưa nói tới, bạn hỏi người ở phần 4.

| Nguồn | Cho thấy | Cần lưu ý |
|---|---|---|
| Ticket và chat support | Vấn đề của người đang gặp trục trặc | Chỉ có người chủ động liên hệ |
| Review và diễn đàn | Lời khách nói một cách tự nhiên | Thường là người rất thích hoặc rất bực |
| Cuộc gọi sales và CS | Điều khách cần mà chưa tìm thấy | Nhiều người chưa mua, chưa phải user |
| Analytics | Hành vi của khách | Không cho biết vì sao |
| PRD và research cũ | Những gì team đang tin | Mở nguồn kiểm tra trước khi coi là sự thật |

Đối thủ cũng là một nguồn có sẵn, nằm ở Appendix. Ví dụ công khai: thư viện research của GitLab cho phép thử một hypothesis trên bốn nguồn: báo cáo research nội bộ, trích dẫn khách, cuộc gọi của sales và ticket support (handbook của GitLab). Cột "Cần lưu ý" là kinh nghiệm chung từ hướng dẫn của các hãng công cụ, chưa phải số đo.

Có hai bẫy: AI chỉ thấy những người chịu gửi feedback, và một số công cụ âm thầm cắt phần cuối của file dài, nên bạn tách file lớn ra.

### 1.3 Gom thành context library

Gom để làm gì? Có library rồi, bạn làm được ba việc:

- **Hỏi:** ví dụ user phàn nàn nhiều nhất về điều gì. AI trả lời dựa trên tài liệu của team.
- **Kiểm lại:** mỗi câu trả lời chỉ ra file nguồn, bạn mở file đó ra đối chiếu.
- **Dùng lại:** brief, assumption và principles đều bắt đầu từ cùng một folder.

Dựng library gồm bốn bước, theo thứ tự:

1. **Ẩn danh trước**, trên máy bạn, theo data rules ở Lesson 1. Ticket và ghi chú cuộc gọi thường có tên và email lẫn trong văn bản. Nhờ AI chuyển định dạng trước khi ẩn danh thì dữ liệu gốc đã đi qua AI.
2. **Chuyển thành markdown**, mỗi tài liệu một file, giữ nguyên văn. Nguồn nhiều dòng như ticket thì mỗi đợt xuất một file, mỗi ticket có một ID.
3. **Ghi vài dòng ở đầu file:** loại nguồn, ngày, người viết và lưu ý khi dùng.
4. **Đặt vào folder context, kèm một file mục lục** để AI đọc mục lục trước. Quy tắc dùng tài liệu nằm trong `AGENTS.md`, ví dụ: thiếu nguồn thì ghi "chưa có nguồn".

**Context library** là cả folder này. Product context bạn viết ở Practice 1 là file đầu tiên của library.

Ở Lesson 1, bạn đã gặp grounding, tức là gắn câu trả lời của AI với tài liệu được cung cấp. Context library là nơi chứa các tài liệu đó.

### 1.4 Project mới, chưa có gì

Project mới hoàn toàn thì chưa có gì để gom. Ba việc, theo thứ tự:

1. **Viết ra điều team đang tin**, mỗi dòng gắn nhãn `assumed`. Đây là đầu vào cho phần assumption ở mục 2.
2. **Gom nguồn công khai:** đối thủ, review của app tương tự, diễn đàn, báo cáo ngành, mỗi dòng ghi nguồn.
3. **Hỏi nhanh stakeholder:** vài cuộc trao đổi ngắn với product, business và support, rồi ghi lại thành file.

Chỗ nào chưa có nguồn thì ghi "chưa có nguồn". Library còn trống cũng là một kết quả hợp lệ: việc tiếp theo là đi phỏng vấn. Chưa có tài liệu thật thì dùng case mẫu Delivery App trong practice.

---

## 2. Break the brief

### 2.1 Three steps, three files

Brief ở đây hiểu rộng: design brief, product brief, một product outcome, hay bất cứ yêu cầu nào gửi tới bạn. Break the brief là kiểm tra brief trước khi chấp nhận nó, bắt đầu từ vài file bạn chọn trong context library. Thứ tự: quyết câu hỏi cần trả lời và scope, liệt kê điều đang tin mà chưa có evidence, biến chúng thành research question. Phần mới là **ba cách dùng AI**, mỗi cách có phần bạn kiểm tra và một chỗ để ghi vào hub.

| # | Cách dùng AI | AI làm | Bạn kiểm tra và ghi vào hub |
|---|---|---|---|
| 1 | Brief thành vấn đề | Phân loại từng dòng brief, viết lại dòng giải pháp thành câu vấn đề, nêu giả định ngầm | Dòng nào bị đổi nghĩa; scope viết theo vấn đề, không theo giải pháp |
| 2 | Phản biện scope | Đóng vai người phản biện: năm cách scope có thể sai, ai phản đối, câu hỏi cho người thật | Chọn câu hỏi đáng hỏi; agreement status và danh sách việc cần xác nhận |
| 3 | Tìm assumption từ tài liệu | Trích assumption kèm vị trí và quote nguyên văn, gồm cả giả định ngầm; đối chiếu với research có sẵn | Đối chiếu bằng mắt với tài liệu và scope; bỏ dòng trùng hoặc chỉ là sự kiện; assumption map |

Ba hoạt động vẫn là ba file: scope, assumption map, research question. Dữ liệu mẫu nằm ở `break-the-brief-moves.md` trong course case. Tên file chỉ là gợi ý, miễn là mỗi bước có một output lưu lại được.

### 2.2 Câu hỏi cần trả lời và scope

| | |
|---|---|
| **What** | Bản scope gồm câu hỏi cần trả lời, quyết định, outcome, metric, các điều đang tin và agreement status |
| **Why** | Thống nhất thế nào là thành công trước khi thiết kế |
| **When** | Đầu tiên, trước mọi việc khác của Break the brief |

**Scope** là phần bạn làm rõ từ brief: vấn đề cần trả lời, thế nào là thành công, giới hạn nào và ai xác nhận. Brief thường đưa sẵn giải pháp, còn scope cho thấy phần nào đang thiếu.

**Từ brief sang scope.** Brief là thứ được gửi tới, scope là phần bạn thống nhất sẽ làm. Đối chiếu brief với năm câu ở dưới: câu nào brief đã trả lời thì đưa vào scope và hỏi lại xem còn đúng không, câu nào bỏ trống thì thành câu hỏi gửi business. PRD Uber trên slide trả lời được outcome, success metric và ràng buộc, còn baseline, thời hạn và người quyết định thì không có.

Tầng gửi business có năm câu: outcome, success metric, baseline, ràng buộc, thời hạn và người quyết định. Bạn viết thêm **quyết định** mà câu trả lời sẽ phục vụ. Câu đã có trả lời ghi là **confirmed**; câu chưa có ghi **assumed**, kèm người cần xác nhận. **Agreement status** có ba giá trị: agreed, pending, not available.

**AI không đóng vai PO hay user.** AI mô phỏng người dùng thiên về câu trả lời dễ nghe, và với stakeholder còn bịa dữ kiện business và metric nghe hợp lý. AI chuẩn bị câu hỏi và soạn nháp ghi chú; câu trả lời do người thật đưa ra.

**Cách dùng AI 1: Brief thành vấn đề.** Brief thường đến dưới dạng giải pháp ("thêm onboarding bốn bước"). Đánh số từng dòng brief rồi nhờ AI phân loại (mục tiêu, vấn đề, giải pháp, assumption, ràng buộc) và viết lại dòng giải pháp thành câu vấn đề, kèm điều nó ngầm giả định. Trên brief mẫu, AI tách được dòng gộp hai ý (B09) và chỉ ra B02 và B07 nói ngược nhau về giá. Bạn kiểm bản viết lại có đổi nghĩa không, rồi viết scope theo câu vấn đề.

Trên slide, ví dụ là Uber Ride descriptor PRD: giải pháp “thêm dòng mô tả chuyến đi” viết lại thành vấn đề “khách không nhớ mình đang chấm chuyến nào”. Giải pháp này ngầm tin rằng biết là chuyến nào thì khách sẽ nhớ ra tài xế.

**Cách dùng AI 2: Phản biện scope.** Nhờ AI đóng vai người phản biện, không đóng vai PO: nêu năm cách scope có thể sai, ai sẽ phản đối, một câu hỏi cần hỏi người thật, và một cách metric hoặc guardrail có thể bị lách. Trên scope mẫu, AI chỉ ra "new customer" chưa được định nghĩa, và guardrail về huỷ đơn có thể đạt chỉ vì nút huỷ bị ẩn. Guardrail là chỉ số không được xấu đi khi chúng ta tăng chỉ số chính. Bạn chọn câu đáng hỏi người thật.

**Hỏi trung tính.** Câu nêu sẵn hypothesis có thể làm AI trả lời theo ý người hỏi (blind synthesis ở Lesson 3 cho thấy điều này). "Liệt kê những điều có thể giải thích hiện tượng này" đáng tin hơn "giải thích vì sao giá là nguyên nhân".

### 2.3 Challenge assumptions

Đến đây bạn đã có brief và scope. Trước khi đọc tiếp, hãy ghi ra việc đầu tiên bạn sẽ làm, ví dụ phỏng vấn người dùng hay vẽ wireframe. Việc nào cũng đang dựa vào vài điều bạn tin là đúng nhưng chưa kiểm.

**Assumption** là điều chúng ta đang tin là đúng nhưng chưa có bằng chứng. Brief thường chỉ nói phần nổi, còn các niềm tin ngầm nằm bên dưới.

**Assumption đến từ đâu.** Mỗi assumption đi sau một trigger: design brief hay product brief, một product outcome, yêu cầu từ CEO hay PO, một lời phàn nàn hoặc một điều bạn quan sát được. Assumption là điều phải đúng thì yêu cầu đó mới có tác dụng. Khi ghi một assumption, ghi luôn trigger của nó để người khác biết nó dựa vào đâu. Trigger chưa phải evidence.

**Method cần nhắc:**

- **Bốn loại dùng trong khoá:** User, Problem, Solution, Business (khả thi thị trường, giá, quy định).
- **Công thức:** "Chúng tôi tin rằng [nhóm người dùng nào] sẽ [làm gì] vì [vì sao]. Chúng tôi biết mình đúng khi [tín hiệu]."
- **Ma trận Importance × Evidence** (Assumption Map, theo David J. Bland, *Testing Business Ideas*): cách làm truyền thống là team viết mỗi assumption lên một sticky note rồi cùng xếp lên bản đồ; góc quan trọng cao, evidence yếu là chỗ phải kiểm chứng trước. Đọc nhãn trục trước khi đọc vị trí, vì một số bản đảo trục. Chương trình chọn 3 assumption vì thời gian.
- **Cập nhật bản đồ:** chuyển assumption sang Confirmed, Unconfirmed hay Unknown sau khi có insight (Lesson 3).

**Cách dùng AI 3: Tìm assumption từ tài liệu.** Giả định nguy hiểm nhất thường nằm sau một câu về giải pháp ("onboarding sẽ giữ chân khách" ngầm nói rằng khách rời đi vì không hiểu app). Bốn bước:

1. **Đưa tài liệu:** brief, PRD, research cũ hay ticket đã ẩn danh, kèm số dòng hoặc đề mục để AI chỉ đúng chỗ.
2. **AI trả về assumption** theo user, business, solution và problem, thành từng dòng `assumption | vị trí | quote` với quote chép nguyên văn.
3. **Kiểm tra.** Mở đúng chỗ AI ghi và đối chiếu bằng mắt. Mỗi assumption có một trong ba kết quả: **đạt** (có evidence ủng hộ, không có gì đi ngược), **không đạt** (evidence đi ngược, hoặc AI trích sai nguồn) hay **chưa kiểm chứng** (chưa có nguồn nào ngoài brief). Trên brief mẫu, AI trả 18 dòng và 17 dòng đạt; dòng không đạt là một assumption trích hai dòng brief nhưng quote chỉ có ở một dòng.
4. **Cross-check.** Nhờ AI đối chiếu assumption với research có sẵn trong library, rồi đánh dấu **validated** hay **cần thêm evidence**; bạn kiểm lại nguồn. Trên bộ mẫu (hai transcript phỏng vấn), assumption về khung giờ có I01 turn 04 và I02 turn 04 ủng hộ, evidence yếu vì chỉ có hai người; assumption "giá là lý do chính" có I02 turn 14 ủng hộ, I02 turn 10 và I01 turn 16 đi ngược; assumption "nhắc sau 7 ngày" là "chưa có nguồn". Hub còn trống thì mọi dòng là "chưa có nguồn", và đó là kết quả đúng: việc phải làm là phỏng vấn.


**Project mới và project đã có evidence.** Project hoàn toàn mới chưa có gì trong context library: phần lớn assumption chưa có nguồn, việc cần làm là chọn method để đi lấy evidence. Bạn vẫn làm được theo bốn bước: viết ra điều phải đúng từ yêu cầu nhận được; xếp theo mức quan trọng trước, vì evidence ở đâu cũng yếu; mượn tín hiệu từ review, đối thủ, dữ liệu công khai và ghi rõ đó không phải user của mình; đưa ba assumption đầu đi hỏi người thật. Project đã có research thì đối chiếu với library trước, cái nào đã có evidence thì không phải tìm lại từ đầu.

Giới hạn: quote có thật chưa chắc ủng hộ đúng assumption (AI xếp F01 vào hai assumption khác nhau), nên bạn đọc từng ghi chú trước khi tính.

**Khi có nhiều assumption chưa kiểm chứng.** Thời gian thường không đủ kiểm chứng hết. Đưa AI danh sách assumption chưa kiểm chứng và không đạt, kèm scope và quyết định sắp tới; AI đề xuất mức quan trọng, mức evidence và thứ tự. Bạn chốt và sửa ít nhất hai assumption cho cụ thể với project. Kết quả là **ba assumption hàng đầu**, input của bước tiếp theo.

### 2.4 Research questions

**Chuỗi.** Ba assumption hàng đầu thành **research question**, rồi mỗi research question tách ra **5 đến 8 interview question**. Ví dụ trong Delivery App:

1. **Assumption** là điều bạn tin: "khách bỏ đơn vì không đổi được khung giờ giao".
2. **Research question** là điều nhóm cần học để xác nhận hoặc bác giả định đó: "Khách làm gì và nghĩ gì khi cần dời khung giờ giao?".
3. **Interview question** là câu mồi đặt cho người tham gia, viết ở bước interview plan: "Kể cho tôi nghe lần gần nhất bạn muốn đổi giờ giao của một đơn đã đặt."

Research question không bao giờ được hỏi thẳng người dùng: họ kể chuyện của họ, và câu trả lời nằm trong đó. Interview question không xuất phát từ research question nào là câu thừa.

**Công thức:** *"Chúng ta cần hiểu gì về [hành vi, vấn đề, bối cảnh] để [đưa ra quyết định]?"*. Hỏi về hành vi và bối cảnh, không hỏi ý kiến. Mỗi câu gắn với một assumption và một quyết định.

**Bốn kiểu câu chưa tốt**, cùng assumption về khung giờ giao:

| Kiểu câu | Chưa tốt | Viết lại |
|---|---|---|
| Hỏi có/không | "Khách có bỏ đơn vì không đổi được khung giờ không?" | "Khách làm gì khi cần dời khung giờ giao, và điều gì khiến họ bỏ dở?" |
| Kiểm tra sở thích | "Khách thích nút đổi giờ màu xanh hay xanh lá?" | "Khách thường chọn khung giờ giao dựa trên điều gì?" |
| Hành vi giả định | "Nếu có nút đổi khung giờ, khách có dùng không?" | "Lần gần nhất khách cần đổi khung giờ, họ đã làm gì?" |
| Tìm phản hồi | "Khách nghĩ gì về app?" | "Khách gặp khó khăn gì ở bước chọn khung giờ giao?" |

**Cho AI soạn nháp.** Đầu vào là đầu ra của các bước trước: ba assumption hàng đầu, scope và quyết định mà mỗi assumption ảnh hưởng tới.

```text
Đây là ba assumption hàng đầu, scope và quyết định mà mỗi cái ảnh hưởng tới: [dán vào]
Với mỗi assumption, viết một research question: cần học gì về hành vi, vấn đề hay bối cảnh để đưa ra quyết định đó.
Không viết câu có/không, câu hỏi sở thích hay câu giả định. Không tự trả lời.
Trả về bảng: Assumption | Research question | Quyết định.
```

Bạn kiểm ba việc: mỗi câu gắn với đúng một assumption và một quyết định, không rơi vào bốn kiểu chưa tốt, và không chứa sẵn đáp án. AI viết nháp, team quyết danh sách.

| Assumption | Research question | Quyết định |
|---|---|---|
| Khách bỏ đơn vì không đổi được khung giờ giao | Khách làm gì và nghĩ gì khi cần dời khung giờ giao? | Có làm luồng đổi khung giờ không |
| Giá là lý do chính khiến khách rời đi | Giá nằm ở đâu trong lý do không đặt đơn thứ hai? | Sửa vấn đề nào trước |
| Nhắc vào ngày thứ 7 khiến khách quay lại | Khách đặt lại vào lúc nào sau đơn đầu? | Gửi nhắc vào ngày nào |

Danh sách này là đầu vào của research plan (mục 3).

---

## 3. Research plan

Break the brief cho bạn ba research question trở lên. Trước khi hẹn ai, lập một bảng cho cả giai đoạn Discover. **Mỗi research question chọn cách trả lời riêng, và interview không phải mặc định.**

> **Tip:** Research plan cho bạn biết, để hoàn thành một project hay một task thì nên dùng method nào. Có plan rồi thì AI cũng lập kế hoạch tốt hơn, và có thể nhắc bạn bước tiếp theo khi làm research.

### 3.1 Chọn nguồn theo điều cần biết

| Cần biết | Xem trước ở | Không trả lời được |
|---|---|---|
| Team đã biết gì chưa | Context library: research cũ, ticket, review | Điều chưa ai ghi lại |
| Ngành và đối thủ làm gì | Desk research, competitor analysis | User của sản phẩm này |
| User đang làm gì, ở mức nào | Analytics, log, ticket | Vì sao |
| Vì sao, trong bối cảnh nào | Interview, observation | Bao nhiêu người |
| Bao nhiêu người gặp hoặc nghĩ vậy | Survey, khi đã biết cần hỏi gì | Điều chưa biết để hỏi |
| Giới hạn và ai quyết | Stakeholder | Hành vi của user |

Bảng này là phần tổng hợp của khoá, dựa trên hai trục "nói và làm", "vì sao và bao nhiêu" của [NN/g](https://www.nngroup.com/articles/which-ux-research-methods/).

### 3.2 Bảng research plan

`Research question | Assumption | Decision | Already have | Method | Who or data | Changes the decision if | Effort and date | Status`

`Status` nhận `planned`, `running`, `answered`, `dropped`. Chọn method, cắt dòng và thống nhất plan với stakeholder là việc của bạn.

- Mỗi dòng dẫn về một assumption và một decision.
- Kết quả nào cũng dẫn tới cùng một quyết định thì bỏ dòng đó.
- Điều người ta làm là evidence mạnh hơn điều người ta nói ([Strategyzer](https://www.strategyzer.com/library/how-strong-is-your-innovation-evidence)).
- Làm trước dòng rẻ và rủi ro cao.

**Timeline.** Cột `Effort and date` gom lại thành timeline của cả project: mỗi method một dòng, có ngày dự kiến, ngày bắt đầu, ngày xong và status. Thời hạn business đã ấn định thì ghi là ràng buộc trong scope.

![Ví dụ timeline giai đoạn Discovery](../assets/project-timeline-example.png)

Project chỉ đánh giá trải nghiệm của một sản phẩm đang có thì plan hẹp hơn: không có phần tìm vấn đề từ đầu hay thiết kế giải pháp mới. Trong ví dụ dưới, viết research plan là một phase của plan cả project.

![Ví dụ plan 13 phase của một project chỉ đánh giá trải nghiệm](../assets/project-timeline-evaluate-example.png)

### 3.3 Ba cách dùng AI

Đưa từng research question vào, đừng nhờ "viết research plan". Prompt chung chung thường cho ra bản theo khuôn, và AI hay gợi ý interview cả khi câu hỏi cần dữ liệu hành vi ([NN/g](https://www.nngroup.com/articles/plan-research-ai/), 2024, kinh nghiệm của tác giả). Prompt và kết quả đã lưu nằm ở `research-plan-moves.md` trong course case.

**1. Đã có gì rồi**

```text
Đọc context library. Với từng research question dưới đây, liệt kê điều đã trả lời được,
kèm ID nguồn và quote nguyên văn. Phần chưa có nguồn thì ghi "chưa có nguồn".
Không bổ sung bằng kiến thức chung.
```

**2. Chọn method cho từng câu hỏi**

```text
Research question của chúng ta: [dán một câu]
Timeline của project: [các giai đoạn, ngày chốt quyết định, ngày release, ai có thời gian]
Đề xuất hai method khác loại, vừa với timeline này. Với mỗi method: nó trả lời phần nào,
không trả lời được phần nào, cần ai hoặc dữ liệu gì, và công sức tương đối.
Ít nhất một method không phải phỏng vấn. Đừng đề xuất chạy cả hai.
Nói rõ việc nào không làm kịp trước ngày chốt quyết định.
```

Cho AI biết timeline của product và project thì plan sát hơn: có ngày chốt quyết định, AI mới đề xuất method vừa thời gian.

**3. Phản biện plan**

```text
Đây là research plan nháp. Với từng dòng, nêu quyết định nào đổi theo kết quả. Chỉ ra dòng mà
kết quả nào cũng dẫn tới cùng một quyết định, method không khớp câu hỏi, và thứ tự nên đổi.
Không tự thêm số liệu hay nguồn.
```

Bạn mở từng ID AI dẫn, và bỏ con số nào không có nguồn.

### 3.4 Ví dụ Delivery App

| Research question | Already have | Method | Changes the decision if |
|---|---|---|---|
| Khách làm gì khi cần dời khung giờ giao? | R01, F02; I01 turn 04; I02 turn 04 | Ticket support và event đổi, huỷ đơn; rồi interview | Phần lớn lần huỷ không liên quan khung giờ |
| Giá nằm ở đâu trong lý do không đặt đơn thứ hai? | I01 turn 16; I02 turn 10 và 14, đi ngược nhau | Interview khách đã dừng; survey khi đã có danh sách lý do | Giá đứng sau thời gian chờ |
| Khách đặt lại vào lúc nào sau đơn đầu? | Chưa có nguồn | Analytics về thời điểm đặt đơn thứ hai | Ngày thứ 7 không phải thời điểm khách quay lại |

Dòng thứ ba không cần phỏng vấn ai. Analytics cho biết thời điểm, nhưng chưa cho biết gửi nhắc có tác dụng không; muốn biết phải thử có nhóm đối chứng. Ví dụ không có số analytics vì dữ liệu mẫu không có.

### 3.5 Cả chuỗi trên một ví dụ

Ví dụ này dùng Uber Ride descriptor PRD. Problem (từ PRD): khách bỏ qua chấm điểm vì không nhớ tài xế; outcome phía sau là thêm 5% khách chấm điểm. Assumption: dòng mô tả chuyến đi giúp khách nhớ lại. Research question: lúc được hỏi, khách còn nhớ gì về chuyến đi? Research plan: phỏng vấn khách vừa bấm Skip. Phỏng vấn cho biết lý do, chưa cho biết dòng mô tả có tăng được 5% không; muốn biết phải thử có nhóm đối chứng. Có câu trả lời thì quay lại assumption để giữ, sửa hoặc bỏ.

---

## 4. Understand our users (theory)

Input là research question đã quyết ở 2.4. Sau buổi thứ 5, bạn phỏng vấn một người ở nhà, hạn 20:00 thứ 7 19/12; chưa hẹn được user thật thì phỏng vấn một bạn cùng lớp và ghi rõ đó là buổi tập. Quy tắc dữ liệu (4.3) áp dụng ngay khi có transcript đầu tiên.

### 4.1 Methods: interview và survey

Có bốn cách hiểu user hay dùng. Buổi này chỉ học sâu interview.

| Cách | Cho biết | Dùng khi |
|---|---|---|
| Interview | Người ta kể gì và vì sao | Cần lý do |
| Observation | Người ta làm gì trong bối cảnh thật | Cách họ xoay xở là điều quan trọng |
| Analytics và ticket hỗ trợ | Người ta làm gì và bao nhiêu lần | Đã có sẵn dữ liệu |
| Survey | Bao nhiêu người nghĩ như vậy | Đã biết các lựa chọn để hỏi |

Điều người ta làm là evidence mạnh hơn điều người ta nói (NN/g, “When to Use Which User-Experience Research Methods”).

**Interview** dùng khi cần hiểu hành vi, bối cảnh và lý do. **Survey** dùng khi đã biết cần hỏi gì và cần con số trên nhiều người; survey không thay được phỏng vấn để tìm điều chưa biết. Phỏng vấn là để hiểu thực tế của user, không phải để user xác nhận ý tưởng.

Bốn thói quen của một buổi phỏng vấn tốt:

1. **Hỏi câu mở.** "Kể lại lần gần nhất…" mời một câu chuyện; câu đóng ("thích A hay B?") cho dữ liệu không dùng được.
2. **Đi theo câu chuyện.** Khi user nói điều bất ngờ, dừng lại và đi theo, kể cả ngoài script.
3. **Tò mò, không dẫn dắt.** Không xác nhận assumption của bạn; để câu trả lời làm bạn bất ngờ.
4. **Nghe và quan sát.** Người phỏng vấn nói quá khoảng 20% thời gian thì có điều gì đó sai. Điều họ làm khác điều họ nói thì ghi cả hai.

Để hỏi sâu: xin một lần cụ thể gần nhất, hỏi chuyện gì xảy ra sau đó, hỏi vì sao điều đó quan trọng, rồi xin họ chỉ cho xem. Tránh câu hành vi giả định, câu đặt sẵn đáp án và câu đóng cho con số mà không có lý do.

### 4.2 Interview với AI: plan và script

AI giúp rõ nhất ở khâu chuẩn bị. Dòng nào trong research plan chọn interview thì viết tiếp một interview plan một trang trước khi viết câu hỏi. Plan này trả lời bốn câu: người dùng là ai (theo hành vi và bối cảnh), mục tiêu là gì (một câu), chỉ số đo là gì, và trả lời research question nào.

| Việc | AI làm | Bạn làm |
|---|---|---|
| Research goal | Gợi ý cách diễn đạt; hỏi ngược "điều gì thay đổi nếu biết câu trả lời" | Quyết định goal, thống nhất với product |
| Người cần phỏng vấn | Gợi ý profile và câu hỏi lọc (screener) | Tuyển người thật, xin phép |
| Interview question | Soạn 8 đến 10 câu mở từ một research question | Cắt ít nhất một nửa (AI hay lặp ý), viết lại câu dẫn dắt |
| Facilitation script | Soạn lời mở, câu hỏi, nhánh follow-up, lời kết | Chỉnh giọng, bỏ câu dẫn dắt |

Hai điều bắt buộc. **Chạy thử với một đồng nghiệp hoặc người quen** trước buổi thật, vì AI yếu ở bước thử trước (pretest). **Xin phép người tham gia** ở ba điểm: ghi hình, dùng cho bài tập hoặc nghiên cứu nội bộ, không chia sẻ ra ngoài; người từ chối ghi hình thì ghi chú tay. Chương trình không thay tư vấn pháp lý. Bạn giữ vai moderator; nếu cả buổi chỉ đi theo thứ tự câu hỏi thì script đã thành bảng khảo sát.

**AI viết nháp, bạn validate.** Plan, câu hỏi và script AI soạn đều cần hai câu hỏi trước khi dùng: nó có đúng format chúng ta đã học không, và từng câu có link về một research question hoặc một assumption không. Câu nào không link được thì cắt, hoặc quay lại sửa research question. Bạn chỉ validate được khi nắm method, nên chúng ta học method trước rồi mới nhờ AI.

AI dễ trả lời theo cách bạn hỏi, nên hãy nhờ nó phản biện thay vì hỏi "đúng không?", và chỉ cho nó dùng tài liệu bạn đã đưa, thiếu thì ghi unknown. Bằng chứng riêng về AI ở ba bước assumption, research question và interview question còn mỏng.

Hai ví dụ dưới đây từ một project khác (phỏng vấn mentor), để học cấu trúc chứ không để chép nội dung. **Research plan** có cột Why gắn với research question, nên nhóm người nào không gắn với câu nào thì không cần tuyển.

![Ví dụ research plan](../assets/research-plan-example.png)

**Interview script** có lời mở viết sẵn, ghi chú cho moderator, dòng Probe để hỏi sâu và dấu sao cho câu quan trọng nhất.

![Ví dụ interview script](../assets/interview-script-example.png)

**Recording và transcript: nguyên liệu của mọi bước sau.** Recording giữ nguyên lời người nói, nên quote thật là nền cho evidence note. Mỗi dòng AI trích từ transcript phải kèm quote và vị trí. Cách này dùng được rộng hơn phỏng vấn user, ví dụ họp business hay user testing.

AI phiên âm vẫn sai khi nhiều người nói chồng, giọng nặng hoặc có thuật ngữ, nên mục 5 có bước AI làm sạch rồi kiểm bằng chương trình. Về pháp lý, nhiều nơi cần tất cả mọi người đồng ý, và nhận diện giọng có thể thu dữ liệu sinh trắc; nguyên tắc của lớp là xin đồng ý rõ ràng trước khi ghi. Đây là thông tin chung, không phải tư vấn pháp lý.

### 4.3 Three questions before sending interview data to AI

Sau phỏng vấn bạn rất muốn dán transcript cho AI tóm tắt ngay. Công cụ AI bạn đã chốt ở Lesson 1, nên ở đây chỉ hỏi ba câu về chính dữ liệu phỏng vấn. Câu nào chưa biết thì dừng lại và tìm câu trả lời trước.

| # | Câu hỏi | Vì sao |
|---|---|---|
| 1 | Participant đã đồng ý điều gì, gồm cả việc dùng AI để xử lý? | Dùng dữ liệu vượt scope đã đồng ý là vấn đề đạo đức; hướng dẫn nghiên cứu (MRS, Esomar) khuyên nêu việc dùng AI trong consent |
| 2 | Đã ẩn danh trên máy chưa? | Đổi tên thành participant code (P1, P2) bằng find and replace trên máy, trước khi tải lên |
| 3 | Bản gốc có tên thật để ở đâu? | Mặc định ngoài folder của project, tức ngoài vùng AI đọc được. Chỉ để trong root folder khi công ty cho phép công cụ xử lý dữ liệu chưa ẩn danh, vì công cụ AI coding và agent đọc toàn bộ folder đó; chưa chắc thì để ngoài |

Đi kèm là một quy tắc: không nhờ AI ẩn danh giúp, vì như vậy dữ liệu gốc đã đi qua AI.

Bỏ tên chưa đủ. Câu "giám đốc sản phẩm ở Cần Thơ vừa chuyển nghề" không có tên, nhưng người trong ngành vẫn nhận ra, nên bạn bỏ hoặc nói chung hơn chi tiết như vậy. P3 vẫn là dữ liệu cá nhân vì còn bảng đối chiếu P3 = Lan, nên bảng đó phải nằm ngoài vùng AI đọc.

Luật Việt Nam về bảo vệ dữ liệu cá nhân (Luật 91/2025/QH15, hiệu lực 01/01/2026) lấy sự đồng ý làm trung tâm; nội dung luật chưa được đọc toàn văn.

---

## Buổi 2 (Chủ nhật): Understand Users and Principles

## 5. Ingest data: from recording to a clean transcript

Sau mỗi buổi phỏng vấn (hoặc với transcript mẫu của khoá), bạn có recording và bản phiên âm. Bản đó chưa nên đưa thẳng cho AI, cũng chưa nên viết note ngay. Việc của mục này là biến chúng thành **dữ liệu sạch**: đã ẩn danh, có mã và số lượt, và vẫn đúng từng chữ so với lời người nói. Ba quy tắc ở Lesson 1 áp dụng lần đầu ở đây: bản gốc có tên thật nằm ngoài vùng AI đọc, mỗi transcript có một mã (`I01`), và lời người nói giữ nguyên văn.

### 5.1 Bốn bước, theo đúng thứ tự

| # | Bước | Ai làm | Đầu ra |
|---|---|---|---|
| 1 | Phiên âm recording | Công cụ phiên âm mà công ty cho phép | Bản gốc có tên thật, nằm ngoài vùng AI đọc |
| 2 | Ẩn danh trên máy | Bạn, bằng find and replace và đọc lại | Bản đã ẩn danh (P1, P2), chưa qua AI |
| 3 | Làm sạch | AI, theo quy tắc ở 5.2 | Bản sạch có số lượt và nhãn người nói |
| 4 | Kiểm tra bằng chương trình | Script so bản sạch với bản đã ẩn danh | Danh sách lượt đạt và không đạt |

**Vì sao ẩn danh đứng trước làm sạch.** Theo quy tắc dữ liệu ở mục 4.3, AI chỉ thấy bản đã ẩn danh. Công ty có công cụ được duyệt cho dữ liệu chưa ẩn danh thì theo quy định công ty; mặc định của khoá là ẩn danh trước.

**Vì sao phải có bước 4.** Nếu AI gọt một câu cho "gọn", lời người nói đã bị đổi trước khi bạn trích, và mọi quote ở Lesson 3 chỉ nguyên văn so với bản đã bị gọt.

### 5.2 AI được đổi gì, không được đổi gì

- **Được đổi:** bỏ chữ đệm bạn khai báo trước (ví dụ um, uh và các chữ đệm tiếng Việt tương ứng), sửa dấu câu và chữ hoa, tách thành từng lượt, gắn nhãn người nói và số lượt.
- **Không được đổi:** thêm, bớt hoặc đổi một chữ nào khác; gộp hay cắt ý; sửa ngữ pháp lời nói; diễn giải lại một câu cho gọn. Lời participant nói chính là dữ liệu.
- **Chỗ nghi phiên âm sai:** công cụ phiên âm có thể nghe nhầm tên riêng, từ chuyên ngành hoặc từ tiếng Anh xen trong câu tiếng Việt. AI không tự sửa mà đánh dấu `[?]`. Bạn nghe lại recording, sửa chữ ở bản đã ẩn danh trước (bản mốc của phép so), rồi sửa cùng chỗ ở bản sạch.
- **Không có theme, không có kết luận.** Gắn chủ đề là bắt đầu tổng hợp, nên để Lesson 3.


**Nhập transcript mới vào hub.** Khi một buổi phỏng vấn mới có sẵn, chúng ta gộp nó vào hub theo mã transcript. Nếu mã đã có, chúng ta cập nhật đúng dòng đó; nếu mã chưa có, chúng ta thêm mới. Chạy lại cùng một quy trình cho kết quả như cũ, không có dòng trùng. Cách nghĩ này giống lệnh `MERGE` của Delta Lake (khớp thì cập nhật, không khớp thì thêm), nhưng ở đây chúng ta chỉ mượn ý, không viết lệnh.

### 5.3 Dạng của bản sạch

Mỗi buổi phỏng vấn một file văn bản. Dòng đầu là ghi chú về buổi phỏng vấn; từ đó mỗi lượt nói nằm trên một dòng, bắt đầu bằng số lượt:

```
Interview I01 (fictional, anonymised). Participant: P1.
01 Interviewer: Thanks for making time. Can you tell me about the last time you ordered food with the app?
02 P1: Sure. It was a few weeks ago, my first order actually.
```

- **Mã transcript** (`I01`, `I02`...) đi theo quy ước mã của team, đã đặt thì không đổi, không dùng lại. Ở Lesson 3, mọi quote tìm lại được nguồn qua mã này.
- **Số lượt** để Lesson 3 trỏ đúng chỗ: `(I01, turn 04)`.
- **Ghi chú ở dòng đầu:** mã, participant code, ngày, vai trò của participant, và việc participant đã đồng ý gì (gồm cả việc dùng AI để xử lý). Bộ mẫu dùng đuôi `.txt`; bạn có thể dùng `.md`.

### 5.4 The machine check

Bạn nhờ AI coding tool viết một script nhỏ và chạy nó. Script ghép từng lượt của bản sạch với dòng tương ứng của bản đã ẩn danh, rồi kiểm: số lượt tăng đều, người nói giống nhau, và sau khi bỏ khác biệt về khoảng trắng, dấu câu, chữ hoa chữ thường và các chữ đệm đã khai báo thì dãy chữ của hai bên giống hệt nhau. Lượt nào còn `[?]` cũng không đạt. Nếu bạn đưa thêm danh sách tên, script báo mọi tên còn sót. Instruction mẫu nằm ở `assets/starter-files/course-case/check-clean-instruction.md`.

Đây là phép so khớp chuỗi do chương trình làm, không phải một AI khác đánh giá, vì một AI duyệt giúp có thể bỏ qua chỗ bị đổi theo cùng cách AI đầu tiên đã đổi.

Một script tham chiếu (`docs/research/tooling/hub_quote_check/check_clean.py`, có mười bảy test) đạt trên bản mẫu I01 (16 lượt). Khi cố ý đổi, bỏ một chữ, đổi người nói, bỏ một lượt, để lại `[?]` hoặc để sót tên, script báo không đạt đúng lượt đó. Chưa thử với một AI coding tool tự viết script từ instruction `[to confirm]`.

**Phép kiểm tra này chứng minh:** AI không đổi, thêm hay bớt chữ nào ngoài các chữ đệm bạn đã khai báo, và không còn tên trong danh sách bạn đưa.

**Phép kiểm tra này không chứng minh:** bản đã ẩn danh đã sạch hết thông tin định danh gián tiếp (nơi làm, chức danh, chi tiết hiếm), hay bản phiên âm khớp với recording. Hai việc đó vẫn của bạn: đọc lại bản ẩn danh trước khi đưa cho AI, và nghe lại recording ở các chỗ `[?]` và các câu bạn sẽ trích.

### 5.5 Để Lesson 3

Từ bản sạch, Lesson 3 viết evidence note (mỗi note một quan sát, có mã và quote nguyên văn), kiểm quote bằng chương trình, gắn tag, rồi tổng hợp thành insight. Mỗi quote tìm lại được đúng ở `I01`, `turn 04` của nó.

## 6. Design Principles: the standard AI checks against

Đến đây chúng ta đã có tài liệu, scope và transcript. Trước khi AI phân tích ở Lesson 3, chúng ta viết chuẩn để nó đối chiếu.

### 6.1 Two parts

Không có chuẩn, AI đối chiếu công việc với "điều nghe hợp lý nói chung". Có chuẩn viết sẵn, AI đối chiếu với đúng tiêu chí của project. Bạn viết chuẩn một lần, các bước sau dùng lại.

| Phần | Nội dung | Nguồn |
|---|---|---|
| UX principles | 3 đến 5 principle riêng của sản phẩm (6.2) | Bạn viết |
| Business principles | Ràng buộc và ưu tiên mà thiết kế không được vi phạm: mission, brand value, compliance, KPI, guardrail | Từ business hoặc PRD; không tiếp cận được business thì lấy từ PRD và thông tin công khai, ghi **assumed** |

**Tham khảo từ nguyên tắc của các công ty lớn.** Hai bảng dưới là các theme chung mà nhiều công ty công bố. Bạn không chép lại mà dùng chúng để thấy một principle tốt trông thế nào, rồi viết bản của project mình.

| Theme (UX) | Ý nghĩa |
|---|---|
| Clear and simple | Người dùng hiểu màn hình cho họ làm gì, không phải đọc thừa |
| Focused | Mỗi màn hình có một việc chính |
| Consistent | Cùng một hành động thì trông và hoạt động giống nhau |
| Inclusive | Nhiều kiểu người dùng khác nhau đều dùng được |
| Trustworthy | Sản phẩm nói đúng, giữ an toàn dữ liệu, làm đúng điều đã hứa |

| Theme (business) | Ý nghĩa |
|---|---|
| Start with the customer | Đi từ vấn đề của khách hàng |
| Do less, do it well | Cải thiện cái đang có trước khi nghĩ thêm problem hay solution mới |
| Fast but reversible | Quyết định đảo ngược được cứ làm nhanh, không chờ đủ dữ liệu |
| Data informs, judgment decides | Dữ liệu cho thông tin, người quyết định |
| High quality bar | Có mức chất lượng tối thiểu rõ ràng |

Giới hạn: các theme lấy từ trang công bố công khai, chưa kiểm xem công ty còn dùng hôm nay không. Google dùng bộ "Ten things we know to be true" bản cũ. Apple lấy từ bài tổng hợp, và từ iOS 26 Apple dùng Hierarchy, Harmony, Consistency.

### 6.2 Product UX principles

| | |
|---|---|
| **What** | Principle riêng là quy tắc của sản phẩm, dùng để chọn khi hai hướng đều hợp lệ |
| **Why** | AI và bạn cùng đối chiếu một chuẩn thay vì cảm giác |
| **When** | Viết trước khi AI chạy, ở Step 1 của bài tập về nhà |

Một principle dùng được cần bốn điều (tổng hợp từ hướng dẫn của 18F và một tài liệu practitioner, nên là gợi ý, chưa phải chuẩn):

1. **Đủ cụ thể để đảo ngược một quyết định.** "Đơn giản và dễ dùng" không đảo ngược được quyết định nào; "đổi ý phải dễ hơn cam kết" thì có.
2. **Có thứ tự ưu tiên khi hai principle xung đột.**
3. **Có một dòng "điều này không đồng nghĩa với…".** Dòng này chặn AI áp dụng quá tay.
4. **Ít.** Tối đa 7 cho cả sản phẩm; project của chương trình cần 3 đến 5.

Ví dụ trong Delivery App: *"Đổi ý phải dễ hơn cam kết. Điều này không đồng nghĩa với việc bỏ bước xác nhận thanh toán."* Principle này đảo ngược quyết định "không đổi được khung giờ giao sau khi thanh toán". Mỗi principle nên viết được thành một câu hỏi có hoặc không, ví dụ "Khách đổi được khung giờ giao sau khi thanh toán không?".

Principle riêng cũng là rubric cho AI chấm. Nghiên cứu UXBench cho thấy AI chấm UX trên một màn hình dễ cho nhận xét trơn tru nhưng thiếu căn cứ, nên tiêu chí cần viết quan sát được.

### 6.3 Principles first, then AI

Bạn nắm principles trước để nhận ra khi AI gán sai principle hoặc nhận định chung chung. Hình dung bạn nhờ AI đánh giá cùng một màn hình thanh toán hai lần mà không nạp chuẩn nào: lần một ra mười finding, chín cái là "làm cho rõ ràng hơn"; lần hai ra một bộ khác hẳn. Nạp principles thì mọi finding so với cùng một chuẩn, và bạn chỉ cần hỏi nó vi phạm principle nào.

### 6.4 What AI can do with the principles

| Nhóm | AI làm | Bạn làm |
|---|---|---|
| Viết principles | Soạn nháp từ research và scope; chỉ ra hai principle mâu thuẫn nhau; chấm lại theo bốn tiêu chí | Chọn và quyết từng cái |
| Đối chiếu | Cross-check finding với principle | Kiểm tra lại, vì AI dễ gán sai principle cho finding |
| Kiểm tra | Chấm output theo rubric viết từ bộ principles | Viết tiêu chí quan sát được, chạy thử vài vòng trước khi tin |


### 6.5 Package the principles: rules file and skill

Có hai cách package, dùng cùng nhau:

- **Rules file:** ngắn, nạp ở đầu mỗi bước, chứa điều luôn đúng như principle và ràng buộc business. Giữ dưới khoảng 200 dòng và viết đủ cụ thể để kiểm chứng được.
- **Skill:** một thư mục gói một quy trình lặp lại, ví dụ "đối chiếu một flow với principles". Tên và mô tả luôn có sẵn, nội dung đầy đủ chỉ nạp khi cần.

Rules file là ngữ cảnh cho AI, không phải ràng buộc cứng, nên bạn vẫn kiểm output.

**Trách nhiệm khi dùng AI.** AI giúp bạn làm được nhiều việc hơn, nhưng sản phẩm đến tay người dùng vẫn là trách nhiệm của team. Ví dụ, AI tóm tắt sai một buổi phỏng vấn và team thiết kế theo bản tóm tắt đó, thì team vẫn là bên chịu trách nhiệm. Ý này lấy cảm hứng từ [bài của Dan Saffer trên UX Planet](https://uxplanet.org/10-principles-for-using-ai-in-design-650489ebadd8).

---

## Dùng chung cho hai buổi

## 7. What goes into the hub

Sáu thứ bạn đưa vào hub sau buổi này, cũng là input cho chuỗi việc làm ở nhà:

| Thứ | Nội dung |
|---|---|
| Scope | Câu hỏi cần trả lời, outcome, metric và trạng thái confirmed hoặc assumed |
| Assumption map | Ba assumption hàng đầu và mức evidence của chúng |
| Research questions | Câu hỏi điều tra được, mỗi câu gắn với một assumption và một quyết định |
| Research plan | Mỗi research question một dòng: method, quyết định và kết quả nào làm đổi quyết định |
| Transcript sạch | Mỗi buổi phỏng vấn một file đã ẩn danh, có mã (`I01`), số lượt và nhãn người nói, kèm kết quả kiểm bản sạch không còn lượt không đạt |
| Principles | Bộ principles design và business, viết trước khi AI phân tích |

Mỗi thứ có nguồn hoặc nhãn "chưa có nguồn", để người sau không coi assumption là sự thật. ID theo cùng quy ước mã, để mỗi insight tìm lại được transcript và lượt nói nó dựa vào. Hub mặc định riêng tư; đưa lên GitHub là tuỳ chọn.

---

## 8. Worked example: Delivery App

Project mẫu (hư cấu): Delivery App, nhiều khách mới không đặt lại sau đơn đầu tiên, team nghi ngờ giá là lý do, chưa có research nào.

- **Brief:** "Cải thiện onboarding."
- **Câu hỏi cần trả lời:** "Vì sao khách mới không đặt lại sau đơn đầu tiên, và điều gì giữ họ lại?"
- **Điều đang tin** (AI soạn nháp, bạn đối chiếu): giá là lý do chính; khách không hiểu cách đổi khung giờ giao; bước thanh toán làm khách ngại cam kết. Mục thứ hai và thứ ba chưa có nguồn trong project mẫu, nên đánh dấu "chưa có nguồn".
- **Metric:** tỷ lệ đặt đơn thứ hai trong 30 ngày; baseline chưa biết, ghi assumed, người xác nhận là business.
- **Research question** (từ assumption "khách không hiểu cách đổi khung giờ giao"): "Khách đang làm gì khi cần dời khung giờ giao của đơn đã đặt, và điều gì khiến họ bỏ dở?"
- **Research plan:** ba dòng ở mục 3.4.
- **Transcript sạch:** hai buổi phỏng vấn mẫu, `I01` và `I02`, đã ẩn danh (P1, P2), mỗi lượt có số. Một lượt trong bản sạch của I01: `06 P1: I wanted to cancel because my plans changed. I went through the whole order screen and could not find it. Eventually I messaged support.` Bản `transcript-before-clean/I01-before-clean.txt` còn chữ đệm và thời gian; script kiểm xác nhận 16 lượt của bản sạch khớp bản đó.
- **Principles:** UX principle riêng: "đổi ý phải dễ hơn cam kết, và điều này không đồng nghĩa với việc bỏ bước xác nhận thanh toán". Business principle: không tăng tỷ lệ huỷ đơn sau đơn đầu tiên (assumed).

---

## Appendix. Break the brief: định nghĩa và mức access

**Mức access.**

| Access level | Tình huống | Bạn làm gì | Agreement status |
|---|---|---|---|
| 1 Full access | Gặp được PO và business | Gửi câu hỏi bằng văn bản, họp nếu được mời, chia sẻ lại scope nháp | **agreed** |
| 2 Limited access | Tiếp cận gián tiếp (qua lead, PM hoặc account manager) | Gửi câu hỏi và danh sách điều đang tin kèm ngày cần trả lời | **pending** cho đến khi có trả lời |
| 3 No access | Không tiếp cận được | Dựng scope từ PRD hoặc brief, thông tin công khai; ghi mọi outcome và metric là **assumed** | **not available** |

Không có access là vị thế yếu hơn, nhưng một scope bằng văn bản có nhãn assumption vẫn tốt hơn thiết kế từ một brief mà assumption bị giấu.

**Challenge assumptions.**

| | |
|---|---|
| **What** | Assumption là điều đang tin mà chưa có evidence; xếp lên ma trận Importance × Evidence |
| **Why** | Biết điều gì phải kiểm chứng trước khi tốn công thiết kế |
| **When** | Sau scope, trước Research questions |

**Research questions.**

| | |
|---|---|
| **What** | Câu hỏi nhóm cần trả lời từ user hoặc stakeholder để xác nhận hoặc bác một assumption |
| **Why** | Giữ phỏng vấn bám vào điều cần học |
| **When** | Sau khi chọn ba assumption hàng đầu, trước research plan và phỏng vấn |

---

## Appendix. What AI can do in Discover

Ngoài 90 phút của buổi học. AI soạn nháp được các việc sau, và bạn kiểm tra từng việc.

- Tạo transcript và tóm tắt buổi phỏng vấn: bạn kiểm tên riêng, con số, và đối chiếu từng quote vì bản tóm tắt hay thêm chi tiết không có thật.
- Gom ghi chú thành nhóm affinity bản đầu, tìm lại research cũ, soạn nháp interview guide: bạn sắp xếp lại, mở nguồn khi AI trích và loại câu dẫn dắt.
- Dịch transcript, gắn tag đoạn trích theo codebook có sẵn, làm sạch và tóm tắt câu trả lời mở trong survey: bạn xem lại các trường hợp mơ hồ và lấy mẫu kiểm tra có bỏ sót ý kiến thiểu số không.

AI chưa làm được hai việc: biết điều không có trong tài liệu (nó tự lấp chỗ trống bằng câu nghe có vẻ hợp lý) và thay người thật trả lời. Danh sách trên là ước tính từ catalogue task, chưa phải số đo trên designer Việt Nam. Chọn điều gì đáng đưa vào scope và chấm severity vẫn thuộc về bạn.

---

## Appendix. Competitor analysis

Ngoài 90 phút của buổi học. Làm sau research question, khi cần thêm hypothesis.

Năm điều cần nắm:

1. **Mục đích là trả lời một assumption, không phải liệt kê competitor có gì.** Mỗi thứ ghi lại gắn với một assumption hàng đầu nó xác nhận hoặc bác.
2. **Chọn hai đến bốn competitor**, trộn trực tiếp và gián tiếp.
3. **Ghi pattern, không ghi ảnh chụp.** Pattern có giá trị khi thấy ở nhiều nguồn.
4. **AI mô tả trước, đánh giá sau, bạn đối chiếu.** Quyết scope trước (một journey, tối đa sáu tiêu chí). AI mô tả từng ảnh chụp rồi điền bảng evidence, mỗi ô ghi tên file nguồn. Bạn mở ảnh gốc cho các ô quan trọng.
5. **Giới hạn: chỉ cho biết competitor làm gì, không cho biết user vì sao chọn họ.** Kết luận là hypothesis để hỏi trong phỏng vấn.

---

## Giới hạn của bài học

- Bảng chọn nguồn ở 3.1 là tổng hợp của khoá, chưa thử với lớp. Nguồn về AI khi lập plan (NN/g) và về độ mạnh của evidence (Strategyzer) là bài thực hành, không kèm số liệu.
- Danh sách việc AI làm được ở Discover (Appendix) là ước tính từ catalogue task, chưa phải số đo trên designer Việt Nam. Bằng chứng riêng về AI ở ba bước assumption, research question và interview question còn mỏng.
- Hướng dẫn viết principle (6.2) tổng hợp từ 18F và một tài liệu practitioner, không phải nghiên cứu thực nghiệm. UXBench mới được đọc qua kết quả tìm kiếm.
- Ba mức access và agreement status do chương trình thiết kế, chưa thử với lớp thật. Thứ tự ẩn danh trước, AI làm sạch sau là quy tắc thực hành của khoá; chưa có số đo về mức AI đổi lời người nói khi làm sạch.
- Phép kiểm bản sạch (5.4) chỉ chứng minh AI không đổi chữ ngoài các chữ đệm đã khai báo. Script tham chiếu mới chạy trên một bản mẫu.
- Delivery App là case hư cấu do chương trình soạn, không đại diện cho dữ liệu thật hay phỏng vấn bằng tiếng Việt.

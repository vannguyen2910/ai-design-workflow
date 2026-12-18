---
title: "Break the Brief"
summary: "Đưa cho AI những gì team đã biết, break the brief, lập research plan và chuẩn bị phỏng vấn người dùng."
subtitle: "Feed AI what the team knows, break the brief, plan the research and prepare to interview real users"
type: lesson
program: ai-design-workflow
tags: [discover, break-the-brief, assumptions, research-questions, research-plan, interviews, ai-workflow]
level: intermediate
duration: "90 min"
date: 2026-10-30
draft: true
slides: "https://claude.ai/artifact/5imC8V6rhuh6XrztMw32F6"
previous-session: "Set Up Your AI Workspace"
next-session: "Ingest Data & AI Principles"
---
Buổi này mở stage Discover. Bạn gom tài liệu team đã có thành context library cho AI, break the brief, lập research plan và chuẩn bị phỏng vấn người dùng thật. Bài về nhà là làm cả chuỗi này trên project của mình, gồm cả phỏng vấn. Transcript được làm sạch ở [Lesson 4](../../04-ingest-data/materials/ingest-data-lesson.md).

> **AI soạn nháp. Bạn kiểm tra. Bạn quyết định.** Mọi điều bạn ghi ở Discover tìm lại được nguồn, hoặc mang nhãn "chưa có nguồn". Độ tin cậy nằm ở đó, không nằm ở độ trơn tru của bản AI soạn.

## Nội dung buổi học

1. Cho AI những gì team đã biết: vì sao là bước đầu, tài liệu có sẵn, context library, và project mới chưa có gì
2. Break the brief: scope, assumption và research question
3. Research plan: mỗi câu hỏi một cách trả lời, gom thành timeline, và dùng AI để chọn method
4. Understand our users: bốn cách hiểu user, interview plan, script, buổi phỏng vấn và quy tắc dữ liệu
5. Năm thứ vào hub sau buổi này
6. Ví dụ xuyên suốt với Delivery App

Phụ lục, ngoài 90 phút: AI làm được gì ở Discover, challenge the scope, ba mức access, challenge assumptions, competitor analysis, mẫu research plan một trang, interview fundamentals, chạy thử với đồng nghiệp, và đóng gói principles thành rules và skill.

## Sau buổi học, bạn có thể

1. Giải thích vì sao cho AI những gì team đã biết là bước đầu tiên, và gom tài liệu thành context library
2. Mô tả ba việc của Break the brief (scope, assumption, research question) và chạy ba cách dùng AI với phần bạn kiểm tra ở mỗi cách
3. Giải thích vì sao AI không được đóng vai PO hay user
4. Lập research plan cho một brief và nói được dòng nào không cần phỏng vấn
5. Nêu bốn thói quen của một buổi phỏng vấn tốt và ba câu hỏi trước khi đưa dữ liệu phỏng vấn cho AI

---

## 1. Feed: cho AI những gì team đã biết

Trước khi hỏi người thật, bạn xem team đã có gì và đưa cho AI theo cách kiểm tra được.

### 1.1 Vì sao đây là bước đầu tiên

- **AI chỉ biết những gì bạn đưa cho nó.** Thiếu context, AI tự lấp chỗ trống bằng những câu nghe có vẻ hợp lý, như phần hallucination ở Lesson 1.
- **Ít tốn effort nhất.** Không cần hẹn ai, AI đọc được ngay tài liệu có sẵn.
- **Các bước sau dùng lại được.** Bạn chỉ dựng library một lần.

Đây là cách làm của chương trình, chưa phải kết quả nghiên cứu.

### 1.2 Tài liệu hiện có trong team

Team bạn thường đã có sáu loại: PRD và spec, ticket và chat support, review và diễn đàn, research cũ, analytics, và ghi chú họp. AI đọc được tất cả, nhiều file cùng lúc. Ví dụ ở Delivery App, một review cho biết khách không đổi được khung giờ sau khi thanh toán. Những gì tài liệu chưa nói tới, bạn hỏi người ở phần 4.

**Ví dụ từ lớp.** Khi mở một project mới, một học viên kể ba nhóm context mình cần có: (1) target, goal và brief cấp trên giao xuống; (2) product audit, gồm tính năng là mới hay cải tiến từ tính năng cũ, event log của sản phẩm, metrics hiện tại và xu hướng thay đổi; (3) competitor analysis, nhập tay hoặc brainstorm cùng team. Đây là danh sách của một người, không phải chuẩn. Bạn dùng nó để soát xem team mình còn thiếu nhóm nào.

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

1. **Ẩn danh trước**, trên máy bạn, theo data rules ở Lesson 2. Ticket và ghi chú cuộc gọi thường có tên và email lẫn trong văn bản. Nhờ AI chuyển định dạng trước khi ẩn danh thì dữ liệu gốc đã đi qua AI.
2. **Chuyển thành markdown**, mỗi tài liệu một file, giữ nguyên văn. Nguồn nhiều dòng như ticket thì mỗi đợt xuất một file, mỗi ticket có một ID.
3. **Ghi vài dòng ở đầu file:** loại nguồn, ngày, người viết và lưu ý khi dùng.
4. **Đặt vào folder context, kèm một file mục lục** để AI đọc mục lục trước. Quy tắc dùng tài liệu nằm trong `AGENTS.md`, ví dụ: thiếu nguồn thì ghi "chưa có nguồn".

**Context library** là cả folder này. Product context bạn viết ở Lesson 1 là file đầu tiên của library.

**Ví dụ từ lớp.** Trong buổi học có một cách hình dung dễ nhớ: mở chat mới mỗi lần thì giống làm việc với một freelancer mới mỗi ngày, vì AI không nhớ gì về công ty bạn. Có context library thì AI giống một nhân viên có trí nhớ về doanh nghiệp, và dựng library giống chuẩn bị onboarding cho người mới. Các học viên kể nguồn context của mình là wiki mô tả tính năng, biên bản họp, số liệu thống kê và event log do PO ghi lại. Có người nhận xét thêm rằng library giúp bàn giao việc dễ hơn khi một người nghỉ.

Không phải file nào trong library cũng lên hub. Phần lớn file chỉ là markdown để AI đọc, và bạn giữ hết ở đó vì AI cần đủ nguồn. Hub dành cho phần để người khác xem: bạn chọn những tài liệu có ích để trình bày hoặc trao đổi với stakeholder, ví dụ bản tóm tắt đã kiểm chứng. Ticket đã ẩn danh thì ở lại library.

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

**Hỏi trung tính.** Câu nêu sẵn hypothesis có thể làm AI trả lời theo ý người hỏi (blind synthesis ở Lesson 5 cho thấy điều này). "Liệt kê những điều có thể giải thích hiện tượng này" đáng tin hơn "giải thích vì sao giá là nguyên nhân".

### 2.3 Challenge assumptions

Đến đây bạn đã có brief và scope. Trước khi đọc tiếp, hãy ghi ra việc đầu tiên bạn sẽ làm, ví dụ phỏng vấn người dùng hay vẽ wireframe. Việc nào cũng đang dựa vào vài điều bạn tin là đúng nhưng chưa kiểm.

**Assumption** là điều chúng ta đang tin là đúng nhưng chưa có bằng chứng. Brief thường chỉ nói phần nổi, còn các niềm tin ngầm nằm bên dưới.

**Assumption đến từ đâu.** Mỗi assumption đi sau một trigger: design brief hay product brief, một product outcome, yêu cầu từ CEO hay PO, một lời phàn nàn hoặc một điều bạn quan sát được. Assumption là điều phải đúng thì yêu cầu đó mới có tác dụng. Khi ghi một assumption, ghi luôn trigger của nó để người khác biết nó dựa vào đâu. Trigger chưa phải evidence.

**Ví dụ từ lớp.** Một công ty trong buổi học gọi điểm bắt đầu của một brief hoặc dự án là Trigger. Trigger có thể là một quan sát, một mẫu thông tin, một niềm tin, một mong muốn hay một vấn đề, và từ đó chúng ta làm rõ đâu là assumption. Trigger hay gặp nhất mà các bạn kể là một câu hỏi bất ngờ của cấp trên, hoặc câu "đang ở đâu trên roadmap rồi". Gặp trigger kiểu này, bạn hỏi ngược lại: câu nói đó đang ngầm tin điều gì?

**Method cần nhắc:**

- **Bốn loại dùng trong khoá:** User, Problem, Solution, Business (khả thi thị trường, giá, quy định).
- **Công thức:** "Chúng tôi tin rằng [nhóm người dùng nào] sẽ [làm gì] vì [vì sao]. Chúng tôi biết mình đúng khi [tín hiệu]."
- **Ma trận Importance × Evidence** (Assumption Map, theo David J. Bland, *Testing Business Ideas*): cách làm truyền thống là team viết mỗi assumption lên một sticky note rồi cùng xếp lên bản đồ; góc quan trọng cao, evidence yếu là chỗ phải kiểm chứng trước. Đọc nhãn trục trước khi đọc vị trí, vì một số bản đảo trục. Chương trình chọn 3 assumption vì thời gian.
- **Cập nhật bản đồ:** chuyển assumption sang Confirmed, Unconfirmed hay Unknown sau khi có insight (Lesson 5).

**Cách dùng AI 3: Tìm assumption từ tài liệu.** Giả định nguy hiểm nhất thường nằm sau một câu về giải pháp ("onboarding sẽ giữ chân khách" ngầm nói rằng khách rời đi vì không hiểu app). Bốn bước:

1. **Đưa tài liệu:** brief, PRD, research cũ hay ticket đã ẩn danh, kèm số dòng hoặc đề mục để AI chỉ đúng chỗ.
2. **AI trả về assumption** theo user, business, solution và problem, thành từng dòng `assumption | vị trí | quote` với quote chép nguyên văn.
3. **Kiểm tra.** Mở đúng chỗ AI ghi và đối chiếu bằng mắt. Mỗi assumption có một trong ba kết quả: **đạt** (có evidence ủng hộ, không có gì đi ngược), **không đạt** (evidence đi ngược, hoặc AI trích sai nguồn) hay **chưa kiểm chứng** (chưa có nguồn nào ngoài brief). Trên brief mẫu, AI trả 18 dòng và 17 dòng đạt; dòng không đạt là một assumption trích hai dòng brief nhưng quote chỉ có ở một dòng.
4. **Cross-check.** Nhờ AI đối chiếu assumption với research có sẵn trong library, rồi đánh dấu **validated** hay **cần thêm evidence**; bạn kiểm lại nguồn. Trên bộ mẫu (hai transcript phỏng vấn), assumption về khung giờ có I01 turn 04 và I02 turn 04 ủng hộ, evidence yếu vì chỉ có hai người; assumption "giá là lý do chính" có I02 turn 14 ủng hộ, I02 turn 10 và I01 turn 16 đi ngược; assumption "nhắc sau 7 ngày" là "chưa có nguồn". Hub còn trống thì mọi dòng là "chưa có nguồn", và đó là kết quả đúng: việc phải làm là phỏng vấn.


**Project mới và project đã có evidence.** Project hoàn toàn mới chưa có gì trong context library: phần lớn assumption chưa có nguồn, việc cần làm là chọn method để đi lấy evidence. Bạn vẫn làm được theo bốn bước: viết ra điều phải đúng từ yêu cầu nhận được; xếp theo mức quan trọng trước, vì evidence ở đâu cũng yếu; mượn tín hiệu từ review, đối thủ, dữ liệu công khai và ghi rõ đó không phải user của mình; đưa ba assumption đầu đi hỏi người thật. Project đã có research thì đối chiếu với library trước, cái nào đã có evidence thì không phải tìm lại từ đầu.

Giới hạn: quote có thật chưa chắc ủng hộ đúng assumption (AI xếp F01 vào hai assumption khác nhau), nên bạn đọc từng ghi chú trước khi tính.

**Khi có nhiều assumption chưa kiểm chứng.** Thời gian thường không đủ kiểm chứng hết. Đưa AI danh sách assumption chưa kiểm chứng và không đạt, kèm scope và quyết định sắp tới; AI đề xuất mức quan trọng, mức evidence và thứ tự. Bạn chốt và sửa ít nhất hai assumption cho cụ thể với project. Kết quả là **ba assumption hàng đầu**, input của bước tiếp theo.

### 2.4 Research questions

**Chuỗi.** Ba assumption hàng đầu thành **research question**, rồi mỗi research question tách ra vài **interview question**, thường khoảng 5. Ví dụ trong Delivery App:

1. **Assumption** là điều bạn tin: "khách bỏ đơn vì không đổi được khung giờ giao".
2. **Research question** là điều nhóm cần học để xác nhận hoặc bác giả định đó: "Khách làm gì và nghĩ gì khi cần dời khung giờ giao?".
3. **Interview question** là câu mồi đặt cho người tham gia, viết ở bước interview plan: "Kể cho tôi nghe lần gần nhất bạn muốn đổi giờ giao của một đơn đã đặt."

**Ví dụ từ lớp: đừng hỏi thẳng research question.** Người dẫn buổi nêu hai lý do. Về khách quan, câu hỏi đã đúc kết cao thì nhiều khi người dùng cũng không biết đáp án. Về chủ quan, câu nhạy cảm thì họ có thể giấu. Giống khi hỏi một nghi phạm, người ta không hỏi "bạn có phạm tội không" mà hỏi "ngày xảy ra vụ án bạn đã làm gì, với ai". Bạn thu thông tin về sự kiện và hành vi trong quá khứ trước, rồi tự đúc kết thay vì để người dùng đúc kết.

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

### 3.3 Dùng AI để chọn method

Trên slide, chúng ta đi cách thứ hai: chọn method cho từng research question. Đưa từng research question vào, đừng nhờ "viết research plan". Prompt chung chung thường cho ra bản theo khuôn, và AI hay gợi ý interview cả khi câu hỏi cần dữ liệu hành vi ([NN/g](https://www.nngroup.com/articles/plan-research-ai/), 2024, kinh nghiệm của tác giả). Prompt và kết quả đã lưu nằm ở `research-plan-moves.md` trong course case.

Hai cách còn lại không có trên slide nhưng đáng dùng.

**1. Đã có gì rồi**

```text
Đọc context library. Với từng research question dưới đây, liệt kê điều đã trả lời được,
kèm ID nguồn và quote nguyên văn. Phần chưa có nguồn thì ghi "chưa có nguồn".
Không bổ sung bằng kiến thức chung.
```

**2. Chọn method cho từng câu hỏi** (cách trên slide)

Bốn bước: đưa context trước (brief, scope, những gì library đã có), thêm timeline, hỏi từng câu một, rồi chính bạn chọn method. Prompt dưới đây là bản đầy đủ.

```text
Research question của chúng ta: [dán một câu]
Timeline của project: [các giai đoạn, ngày chốt quyết định, ngày release, ai có thời gian]
Đề xuất hai method khác loại, vừa với timeline này. Với mỗi method: nó trả lời phần nào,
không trả lời được phần nào, cần ai hoặc dữ liệu gì, và công sức tương đối.
Ít nhất một method không phải phỏng vấn. Đừng đề xuất chạy cả hai.
Nói rõ việc nào không làm kịp trước ngày chốt quyết định.
```

Cho AI biết timeline của product và project thì plan sát hơn: có ngày chốt quyết định, AI mới đề xuất method vừa thời gian. Câu hỏi để cả lớp nghĩ: trong project của bạn, mốc nào làm một method trở nên không kịp?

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

Input là research question đã quyết ở 2.4. Mỗi research question tách ra khoảng 5 interview question. Chúng ta không hỏi thẳng research question, vì user không tự phân tích đúng hành vi của chính họ và dễ bịa lý do nghe hợp lý, research question mang khung phân tích của team nên câu trả lời thành chung chung, và cần gộp nhiều câu chuyện cụ thể mới trả lời được một research question (việc tổng hợp là của chúng ta, không phải của họ). Sau buổi học này, bạn phỏng vấn một người ở nhà, hạn 20:00 thứ 7 19/12; chưa hẹn được user thật thì phỏng vấn một bạn cùng lớp và ghi rõ đó là buổi tập. Quy tắc dữ liệu (4.3) áp dụng ngay khi có transcript đầu tiên.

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

Ví dụ tách research question "người dùng làm gì và nghĩ gì khi cần đổi một booking?" thành ba câu: “Tell me about the last time you changed a booking” (một câu chuyện), “What did you do then?” (hành động), “What happened next?” (kết quả). Cả ba hỏi về chuyện đã xảy ra, không hỏi chuyện sẽ làm.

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

AI không đóng vai người dùng thay bạn được: câu AI trả lời khi đóng vai user không phải evidence.

**Ví dụ từ lớp.** Có học viên hỏi thay vì phỏng vấn người thật thì phỏng vấn AI được không. Ý kiến trong buổi học là vấn đề lớn nhất của cách này là cho ra insight và thông tin "trung bình", trong khi giá trị nhiều khi đến từ insight riêng. Một học viên đề xuất dùng AI để ước lượng thời gian phỏng vấn (chạy thử, pilot) thì hợp lý hơn.

AI dễ trả lời theo cách bạn hỏi, nên hãy nhờ nó phản biện thay vì hỏi "đúng không?", và chỉ cho nó dùng tài liệu bạn đã đưa, thiếu thì ghi unknown. Bằng chứng riêng về AI ở ba bước assumption, research question và interview question còn mỏng.

Cách làm truyền thống là một board gom timeline và việc cần làm, danh sách người tham gia (đã làm mờ thông tin cá nhân), assumption kèm cách test, và user test flow. Plan của bạn không cần to vậy. Hai ví dụ dưới đây từ một project khác (phỏng vấn mentor), để học cấu trúc chứ không để chép nội dung. **Research plan** có cột Why gắn với research question, nên nhóm người nào không gắn với câu nào thì không cần tuyển.

![Ví dụ research plan](../assets/research-plan-example.png)

**Interview script** có lời mở viết sẵn, ghi chú cho moderator, dòng Probe để hỏi sâu và dấu sao cho câu quan trọng nhất.

![Ví dụ interview script](../assets/interview-script-example.png)

**Recording và transcript: nguyên liệu của mọi bước sau.** Recording giữ nguyên lời người nói, nên quote thật là nền cho evidence note. Mỗi dòng AI trích từ transcript phải kèm quote và vị trí. Cách này dùng được rộng hơn phỏng vấn user, ví dụ họp business hay user testing.

AI phiên âm vẫn sai khi nhiều người nói chồng, giọng nặng hoặc có thuật ngữ, nên Lesson 4 có bước AI làm sạch rồi kiểm bằng chương trình. Về pháp lý, nhiều nơi cần tất cả mọi người đồng ý, và nhận diện giọng có thể thu dữ liệu sinh trắc; nguyên tắc của lớp là xin đồng ý rõ ràng trước khi ghi. Đây là thông tin chung, không phải tư vấn pháp lý.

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

## 5. What goes into the hub

Năm thứ bạn mang từ các buổi đầu vào hub, và chúng là đầu vào của chuỗi việc ở nhà:

| Thứ | Nội dung |
|---|---|
| Principles | Bộ nguyên tắc design và business, viết trước khi AI chạy |
| Scope | Câu hỏi cần trả lời, outcome, metric và trạng thái confirmed hoặc assumed |
| Assumption map | Ba assumption hàng đầu và mức evidence của chúng |
| Research questions | Câu hỏi điều tra được, mỗi câu gắn với một assumption và một quyết định |
| Clean transcripts | Mỗi buổi phỏng vấn một file đã ẩn danh, có mã I01 và số lượt |

Research plan bạn lập ở buổi này cũng đưa lên hub, mỗi research question một dòng: method, quyết định và kết quả nào làm đổi quyết định. Mỗi thứ có nguồn hoặc nhãn "chưa có nguồn", để người sau không coi assumption là sự thật. ID theo cùng quy ước mã, để mỗi insight tìm lại được transcript và lượt nói nó dựa vào. Hub mặc định riêng tư; đưa lên GitHub là tuỳ chọn. Lesson 5 bắt đầu từ các file này.

---

## 6. Worked example: Delivery App

Project mẫu (hư cấu): Delivery App, nhiều khách mới không đặt lại sau đơn đầu tiên, team nghi ngờ giá là lý do, chưa có research nào.

- **Brief:** "Cải thiện onboarding."
- **Câu hỏi cần trả lời:** "Vì sao khách mới không đặt lại sau đơn đầu tiên, và điều gì giữ họ lại?"
- **Điều đang tin** (AI soạn nháp, bạn đối chiếu): giá là lý do chính; khách không hiểu cách đổi khung giờ giao; bước thanh toán làm khách ngại cam kết. Mục thứ hai và thứ ba chưa có nguồn trong project mẫu, nên đánh dấu "chưa có nguồn".
- **Metric:** tỷ lệ đặt đơn thứ hai trong 30 ngày; baseline chưa biết, ghi assumed, người xác nhận là business.
- **Research question** (từ assumption "khách không hiểu cách đổi khung giờ giao"): "Khách đang làm gì khi cần dời khung giờ giao của đơn đã đặt, và điều gì khiến họ bỏ dở?"
- **Research plan:** ba dòng ở mục 3.4.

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

## Appendix. Mẫu research plan một trang

Ngoài 90 phút của buổi học. Mẫu UX Research Plan một trang, không cần chép lại, gồm sáu mục:

1. **Project overview:** dự án về gì, đang ở giai đoạn nào.
2. **Research goals:** cần đạt gì trong đợt này.
3. **Methods:** phương pháp nào, vì sao.
4. **Research questions:** lấy từ assumption ở phần trước.
5. **Tools:** công cụ cần chuẩn bị.
6. **Recruiting:** ai phụ trách, ngân sách, tìm người ở đâu, họ nhận gì.

Tools và Recruiting hay bị quên, hỏi sớm thì lịch đỡ trễ.

---

## Appendix. Từ principles.md đến rules và skill

Ngoài 90 phút của buổi học. Để AI dùng lại bộ principles mà bạn không phải dán lại mỗi lần, đóng gói `principles.md` theo hai cách và dùng cả hai:

- **Rules file:** file ngắn, được load ở đầu mỗi bước, chứa điều luôn đúng như principle và ràng buộc business. Giữ dưới khoảng 200 dòng, viết đủ cụ thể để kiểm chứng được ("đổi ý phải dễ hơn cam kết" kiểm tra được, "dễ dùng" thì không).
- **Skill:** một thư mục gói quy trình lặp lại, ví dụ "đối chiếu một flow với principles.md". Tên và mô tả luôn có sẵn, nội dung đầy đủ chỉ load khi cần.

Điều luôn đúng đặt vào rules file, việc lặp lại nhiều bước làm thành skill. Không để hai quy tắc mâu thuẫn nhau, và rà lại định kỳ để bỏ quy tắc đã cũ. Rules file chỉ là ngữ cảnh cho AI chứ không phải ràng buộc cứng, nên bạn vẫn kiểm tra output ở các bước sau.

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

Cách làm truyền thống là chụp màn hình từng nền tảng, xếp theo từng màn rồi dán sticky note nhận xét lên từng ảnh. Làm tay cho cái nhìn rất rõ, nhưng tốn nhiều thời gian và ô nào cũng dễ ghi theo trí nhớ thay vì theo ảnh.

![Ví dụ competitor analysis làm tay: màn hình của nhiều nền tảng xếp cạnh nhau, sticky note gom theo Explore, Search bar, Filters, Sort và Search results](../assets/example-competitor-screen-map.webp)

---

## Giới hạn của bài học

- Bảng chọn nguồn ở 3.1 là tổng hợp của khoá, chưa thử với lớp. Nguồn về AI khi lập plan (NN/g) và về độ mạnh của evidence (Strategyzer) là bài thực hành, không kèm số liệu.
- Danh sách việc AI làm được ở Discover (Appendix) là ước tính từ catalogue task, chưa phải số đo trên designer Việt Nam. Bằng chứng riêng về AI ở ba bước assumption, research question và interview question còn mỏng.
- Ba mức access và agreement status do chương trình thiết kế, chưa thử với lớp thật.
- Delivery App là case hư cấu do chương trình soạn, không đại diện cho dữ liệu thật hay phỏng vấn bằng tiếng Việt.

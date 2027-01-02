---
title: "Audit & Test Plan"
summary: "Audit prototype do AI dựng với bốn bộ tiêu chí, kiểm accessibility, rồi chuẩn bị test với người thật."
subtitle: "Audit what AI built, check accessibility, and plan a test with real users"
type: lesson
program: ai-design-workflow
tags: [deliver, validate, ux-audit, accessibility, usability-testing, ai-workflow]
level: intermediate
duration: "90 min"
date: 2026-11-08
draft: true
slides: "https://claude.ai/artifact/XnVV5JPT8DdVUhCyCKop2v"
practice_slides: "https://claude.ai/artifact/JP7ZHchipQZvPpbCJ5ASdz"
previous-session: "Build the Prototype"
next-session: "Test, Report & Wrap-up"
---
Ở Lesson 10, bạn dựng một prototype chạy được. Buổi này kiểm tra nó: viết tiêu chí thành file markdown, nhờ AI audit theo từng dòng, kiểm accessibility theo ba lượt, rồi chuẩn bị test với 3 đến 5 người thật bạn tự tìm. [Lesson 12](../../12-report-handoff/materials/report-handoff-lesson.md) đi tiếp: chạy test, gộp report, sửa và handoff.

> AI giúp bạn rà nhanh, soạn nháp finding và gom ghi chú. Bạn vẫn là người kiểm tra từng finding, chấm severity cuối và mời người dùng thật đến test.

## Nội dung buổi học

1. Validate sau khi AI build: vì sao verification là nút thắt
2. UX Audit với AI: bốn bộ tiêu chí viết thành file markdown, và phần việc của bạn, của công cụ, của AI
3. Accessibility với AI: checklist, ba lượt kiểm, và khi nào tin AI
4. Usability test với người thật: Goals, Signals, Metrics, test với participant bạn tự tìm, và những lỗi dễ mắc khi tin AI

## Sau buổi học, bạn có thể

1. Giải thích vì sao implement nhanh bằng AI làm verification thành nút thắt, và khi nào dùng UX Audit, khi nào dùng usability test
2. Viết tiêu chí audit thành file markdown có ID, và chạy một UX Audit với AI: lọc finding qua ba gate, chấm severity, và đếm finding AI sai hoặc bỏ sót
3. Đọc một checklist accessibility, biết dòng nào AI kiểm được và dòng nào chỉ người kiểm được, rồi chạy ba lượt kiểm trên prototype
4. Viết Goals, Signals, Metrics cho một test, và chuẩn bị usability test với participant bạn tự tìm mà không để AI đóng vai người dùng

---

## 1. Validate after AI builds

### 1.1 Verification là nút thắt mới

Khi AI làm implementation rẻ đi, nút thắt chuyển sang bước kiểm tra (hình ở Lesson 2: sau AI, implementation rộng ra còn verification vẫn là ống hẹp). AI dựng mười màn hình trong vài phút, còn kiểm tra màn nào đúng và người dùng có dùng được không thì không nhanh theo.

### 1.2 Vì sao UX bị bỏ qua

Ở nhiều team product, ai cũng làm được design và prototype, từ product owner đến developer. Vì implement nhanh nên UX thường bị bỏ qua, và khi có vấn đề, team hay build thêm tính năng chồng lên tính năng thay vì nghĩ lại UX foundation. Vì vậy cần có người rà soát và kiểm chứng những gì được giao ra.

### 1.3 Audit trước, test sau, một report

| | UX Audit | Usability test |
|---|---|---|
| **Ai đánh giá** | Bạn, cùng AI | Người dùng thật |
| **Cho biết** | Chỗ nào nên nghi ngờ | Người dùng có gặp vấn đề thật không, và vì sao |
| **Chi phí** | Thấp, làm trong vài giờ | Cao hơn: tìm người, chạy từng buổi |
| **Giới hạn** | Một vi phạm chưa chắc là vấn đề thật | Mẫu nhỏ, chỉ cho tín hiệu |
| **Thứ tự** | Trước | Sau, để dùng thời gian của người dùng cho điều audit chưa trả lời được |

Audit rẻ và nhanh, nên là cách sớm nhất để kiểm tra bản build của AI hoặc developer; usability test đến sau. Hai bước không tạo hai báo cáo: kết quả test được kéo vào chính audit report, để dev và stakeholder chỉ có một danh sách để làm (Lesson 12).

### 1.4 Prototype của bạn chỉ chứng minh đường chính

Prototype ở Lesson 10 là bản tham chiếu và thứ để test, không phải bằng chứng thiết kế đúng. Nó còn các "Known gaps" bạn đã ghi: state chưa dựng, nội dung giả, màn thiếu. Test cho biết đường chính dùng được hay không, không nói thay cho phần chưa dựng.

---

## 2. UX Audit with AI

### 2.1 UX Audit là gì

| | |
|---|---|
| **What** | Rà một sản phẩm đã dựng theo các bộ tiêu chí, ghi các vấn đề kèm evidence và severity |
| **Why** | Bắt sớm những trải nghiệm bị bỏ sót khi implement nhanh, trước khi tốn thời gian của người dùng |
| **When** | Sau khi prototype đã dựng, trước usability test. Không cần khi thay đổi chỉ nằm ở một màn hình nhỏ |
| **How with AI** | Bạn đưa AI màn hình và các file tiêu chí; AI soạn bảng finding kèm evidence. Bạn lọc, chấm severity và đếm lỗi của AI |
| **AI không làm** | Chấm severity cuối, hoặc kết luận người dùng sẽ gặp vấn đề |

### 2.2 Bốn bộ tiêu chí viết thành file markdown

Nhờ AI "audit màn này" thì bạn chỉ nhận về nhận xét chung chung. Đưa các bộ tiêu chí thì AI đối chiếu từng dòng và trả finding kiểm lại được. Một audit dùng bốn bộ tiêu chí:

| Bộ tiêu chí | File | ID | Lấy từ đâu |
|---|---|---|---|
| Heuristics | `principle-checks.md` | P1 đến P10 | Mười heuristic của Nielsen, dùng cho mọi sản phẩm |
| Principles | `principle-checks.md` | P11 trở đi | Principle riêng của product và ràng buộc từ phía business, viết ở Lesson 4 (ghi "assumed" nếu chưa có business xác nhận) |
| Accessibility | `accessibility-rules.md` | P30 đến P46 | Checklist WCAG ở mục 3 |
| Quy tắc riêng của công ty | `accessibility-rules.md` | P47 trở đi | Yêu cầu từ ACR, quy định ngành, chuẩn nội bộ |

Mỗi dòng có một ID. Finding ghi ID của dòng bị vi phạm, nên ai đọc cũng quay về được đúng tiêu chí, và trên hub ID tự thành link giữa finding và principle. Bảng mười heuristic nằm ở tài liệu tham khảo. Trên slide chỉ có ba card đầu, vì bộ thứ tư tuỳ từng công ty.

Ví dụ: một màn không báo gì sau khi người dùng bấm nút là vi phạm P1; focus không nhìn thấy là vi phạm P33; giấu một khoản phí đến bước cuối là vi phạm principle của product.

### 2.3 Các layer của một audit

Bốn bộ tiêu chí cho biết dùng thước nào; layer cho biết nhìn vào đâu:

| Layer | Câu hỏi | Ví dụ trong Delivery App |
|---|---|---|
| Heuristic | Màn hình vi phạm heuristic nào? | Chọn xong khung giờ mà không có xác nhận (P1, trạng thái hệ thống) |
| Accessibility | Có đạt checklist ở mục 3 không? | Focus không nhìn thấy (P33) |
| Design system | Có dùng đúng token và component không? | Nút "Xác nhận" dùng màu thô thay vì token |
| State | Đã có trạng thái rỗng, đang tải, lỗi chưa? | Không có trạng thái "không còn khung giờ nào" |
| Nội dung | Nhãn và thông báo có nhất quán với content voice không? | Chỗ gọi "Order", chỗ gọi "Purchase" |
| Flow | Có khớp requirement và flow đã chọn ở Lesson 7 không? | Thiếu bước hiển thị cut-off trước khi thanh toán |

Sáu layer này là góc nhìn để audit, khác với layer ladder ở Lesson 12 (token, component, shell, template, màn hình) là chỗ để sửa. Cột "Layer cần sửa" trong finding thuộc loại thứ hai. Bạn không cần audit đủ sáu layer: chọn layer phù hợp với flow và ghi rõ layer nào chưa rà.


### 2.4 Thang severity

Mỗi finding cần một severity để biết sửa gì trước. Chương trình dùng thang 0 đến 4 của Nielsen.

| Điểm | Mức | Nghĩa | Ví dụ |
|---|---|---|---|
| 0 | Không phải vấn đề | Bạn không đồng ý đây là vấn đề về usability | Một nút hơi khác tông so với mock nhưng vẫn đúng token |
| 1 | Thẩm mỹ | Chỉ cần sửa nếu còn thời gian | Khoảng cách giữa hai dòng chữ lệch vài pixel |
| 2 | Nhỏ | Sửa có độ ưu tiên thấp | Cùng một thứ mà hai màn gọi bằng hai tên |
| 3 | Lớn | Cần ưu tiên sửa | Một màn hình trống mà không cho người dùng biết phải làm gì tiếp |
| 4 | Nghiêm trọng | Phải sửa trước khi phát hành | Người dùng trả tiền rồi mới thấy một điều kiện quan trọng |

Ba điều giúp bạn chọn điểm:

- **Tần suất:** bao nhiêu người có thể gặp.
- **Tác động:** người gặp có hoàn thành được task không, hay bỏ dở.
- **Tính lặp lại:** vấn đề chỉ gặp một lần, hay lần nào cũng gặp.

AI có thể đề xuất severity, nhưng bạn quyết điểm cuối, vì AI không biết hậu quả với người dùng và business của bạn. Ghi kèm một dòng lý do (ví dụ "3, vì người dùng bỏ dở task mà không biết vì sao"). Sang Lesson 12, severity quyết định dev làm việc gì trước.

Xem severity gắn lên màn hình thật trong audit mẫu Travel Buddy: [travel-buddy-ux-audit.html](../assets/travel-buddy-ux-audit.html); màn Connect có ba finding ở mức 4, 3 và 2:

- **Mức 4:** danh sách không có tìm kiếm hay bộ lọc. Lỗi này chặn một task chính, nên cả tần suất lẫn tác động đều cao.
- **Mức 3:** danh sách trộn người ở nhiều thành phố, nên người dùng rất dễ chọn nhầm.
- **Mức 2:** nhãn "X% match" không giải thích dựa trên điều gì, nhưng người dùng vẫn đi tiếp được.

### 2.5 Cách chạy một UX Audit với AI

1. **Tự rà trước (khoảng 5 phút).** Bạn mở prototype và tự ghi vài điều thấy ngay, trước khi nhờ AI. Đây là mốc để đếm lỗi của AI.
2. **Chuẩn bị đầu vào.** Màn hình (HTML nếu có, vì AI đọc được cấu trúc chứ không chỉ nhìn ảnh), các file tiêu chí, business principle, và requirement của flow.
3. **AI soạn bảng finding.** Mỗi dòng có: màn, finding, ID tiêu chí, evidence (đoạn code hoặc vùng trên ảnh), severity đề xuất kèm lý do, layer cần sửa. Điều không thấy trong màn hình thì AI ghi unknown, và AI liệt kê riêng tiêu chí cần người kiểm.
4. **Lọc qua ba gate.** (a) Thấy được trên màn hình không? (b) Có vi phạm tiêu chí đã gán không? (c) Người dùng thật có gặp không? Finding nào không qua được gate thì bỏ, hoặc chuyển thành hypothesis để hỏi ở usability test.
5. **Bạn chấm severity** theo thang ở mục 2.4. Severity cuối do bạn quyết.
6. **Đếm lỗi của AI:** finding sai, và finding bỏ sót so với bước tự rà. Con số này cho bạn biết AI đáng tin đến đâu với loại task này.

Một dòng của audit report trông như thế này:

```markdown
| F3 | Chọn thời gian giao | Focus không nhìn thấy ở ô khung giờ | P33 | audit | `.slot:focus-within { outline: none }` | 3, vì khách dùng bàn phím không biết đang ở ô nào | token focus | mở |
```

Template `deliver-audit-report.md` có sẵn các cột này; mẫu prompt nằm ở tài liệu tham khảo. Audit mẫu [travel-buddy-ux-audit.html](../assets/travel-buddy-ux-audit.html) gồm phạm vi, 10 heuristic với câu hỏi yes/no, 11 finding ghim trên 8 màn hình và mục giới hạn; đây là bản nháp của một người, chưa phải kết luận.

```mermaid
flowchart TD
  subgraph B["Bạn"]
    A1["1. Tự rà 5 phút"] --> A2["2. Chuẩn bị màn hình, file tiêu chí, requirement"]
    C1["4. Lọc ba gate"] --> C2["5. Chấm severity"] --> C3["6. Đếm lỗi của AI"]
  end
  subgraph AI["AI"]
    D1["3. Soạn bảng finding kèm evidence và ID tiêu chí"]
  end
  A2 --> D1 --> C1
```

### 2.6 Cách đưa màn hình cho AI

Chụp từng màn rồi đưa cho AI tốn thời gian, nên có vài cách đỡ việc; bạn chọn cách hợp với quyền truy cập của mình:

- **Prototype dạng HTML:** AI đọc được cấu trúc chứ không chỉ nhìn ảnh, nên kiểm được cả accessibility. Đây là cách mặc định trong bài.
- **Môi trường test hoặc production:** nếu có quyền đăng nhập, AI duyệt trực tiếp từng màn. Chỉ làm khi công ty cho phép, và đừng đưa thông tin đăng nhập thật cho công cụ AI chưa được duyệt.
- **Video quay màn hình:** AI lấy các khung hình quan trọng và đối chiếu với principle; bạn mở lại khung hình AI dẫn để kiểm.

Dù dùng cách nào, đầu ra vẫn là một bảng finding có ID tiêu chí và evidence như ở mục 2.5, và bạn vẫn lọc qua ba gate. Ngoài ra còn FigJam (AI ghi finding thành sticky note qua MCP) và công cụ audit dựng từ prototype; công cụ chỉ là vỏ, điều làm audit đáng tin là bước đối chiếu finding với principle.

**Đưa cả flow, đừng chỉ đưa một màn.** Đây là một đơn thật trên app Grab, đặt một ly matcha (ảnh có trên slide):

| Màn | Giá người dùng thấy |
|---|---|
| Kết quả tìm kiếm | Phí giao ghi Free |
| Giỏ hàng | 47.000đ |
| Thanh toán | 67.000đ, cao hơn khoảng 42%, vì thêm 17.000đ phí giao và 3.000đ phí đơn nhỏ |

Giá Free đi kèm icon GrabUnlimited, còn tài khoản này không phải thành viên. Xem riêng từng màn thì khó thấy vấn đề, xem cả flow mới thấy giá đổi đúng lúc trả tiền. Bản review chấm hai finding này (UX-08 và UX-13) ở severity 3, vì không chặn ai nhưng ảnh hưởng đúng bước thanh toán.

Nguồn: bản review của giảng viên trên app Grab ở Việt Nam, 23/11/2026, một người đánh giá, không phải review chính thức của Grab. Kết quả vẫn là hypothesis cho đến khi test với người dùng.

### 2.7 AI làm audit tốt đến đâu

- Trong một nghiên cứu, một mô hình ngôn ngữ lớn đánh giá usability chỉ tìm lại khoảng 21,2% vấn đề của chuyên gia, và 24,3% kết quả là false positive.
- Một nghiên cứu khác (preprint) thấy mô hình tìm 73 đến 77% vấn đề so với 57 đến 63% của năm chuyên gia gộp lại, kèm nhiều non-issue.
- NN/g khuyên ba đến năm người đánh giá độc lập cho heuristic evaluation.

Hai nghiên cứu có thiết kế khác nhau, nên đừng so con số của bên này với bên kia. Điểm chung là cả hai đều xem AI là phần bổ sung và cần người kiểm tra. AI mạnh ở tốc độ, độ phủ và soạn nháp evidence; AI yếu ở chỗ bỏ sót vấn đề và không biết hậu quả với người dùng. Vì vậy, kết quả của một người làm cùng AI là hypothesis cần người dùng xác nhận, chưa phải kết luận.

**Chạy thử của chương trình (20/11/2026).** Chương trình chạy prompt audit một lần trên màn "Chọn thời gian giao" của Delivery App (trên slide là "Choose delivery time"; bảy vấn đề cài sẵn), kèm `principle-checks.md`, `accessibility-rules.md` và requirement của flow. AI tìm lại cả bảy vấn đề và báo thêm năm finding ngoài đáp án: ba đúng (chữ trắng trên nút cam với tương phản khoảng 3,6:1, thứ tự heading, link trỏ đến một `id` không tồn tại), một sai (thẻ "Phổ biến", vốn hợp lệ) và một còn tranh cãi (nhóm khung giờ không có tên nhóm). AI chấm lệch severity ở ba vấn đề, trong đó chấm vấn đề không hiện cut-off thấp hơn một bậc. Đây là một lần chạy, một màn, một mô hình; không nói gì về prototype của bạn.

### 2.8 Kiểm lại severity AI đề xuất

Điểm AI đề xuất là điểm khởi đầu. Trong bản review Grab, AI soạn finding từ ảnh chụp, rồi người đánh giá kiểm lại và quyết từng cái. Ba finding bị hạ một bậc:

| Finding | Từ | Xuống | Kiểm lại thì thấy |
|---|---|---|---|
| UX-17: thẻ hết hạn | 3 | 2 | Phần trợ giúp mở ra trong pop-up |
| UX-28: trợ giúp nằm rải rác nhiều chỗ | 3 | 2 | Vẫn có đường để yêu cầu hoàn tiền |
| UX-27: card tip lặp lại và chữ bị cắt | 2 | 1 | Người dùng vẫn tip được hoặc bỏ qua card |

Cả bản review có 30 finding trên 29 màn: 3 lớn, 24 nhỏ, 3 thẩm mỹ. Chỉ có một người đánh giá (23/11/2026, không phải review chính thức của Grab), nên danh sách này chưa phải kết luận.

### 2.9 Chia việc giữa bạn, công cụ và AI

Hãy xem AI như có thêm một người đánh giá. Mỗi bước giao cho bên làm tốt nhất:

| Bước | Ai làm | Việc |
|---|---|---|
| 1 | Bạn | Tự xem trước và ghi vấn đề, để không bị ý kiến của AI dẫn dắt |
| 2 | Công cụ | Kiểm tương phản, quét accessibility, so ảnh giữa các build. Việc nào có quy tắc rõ thì giao cho công cụ, vì chạy lần nào cũng ra kết quả giống nhau |
| 3 | AI | Trả lời câu hỏi hẹp: mỗi lượt một góc nhìn, kèm tiêu chí rõ ràng |
| 4 | Bạn | Mở lại màn hình và bấm thử từng finding, xem đúng, sai hay trùng |
| 5 | Bạn | Chấm severity từ 0 đến 4. Chỗ nào chưa chắc thì test với người dùng |

Workflow này được ghép từ nhiều nguồn, chưa có nghiên cứu nào kiểm chứng cả quy trình.

**Prompt mẫu cho một lượt critique.** Ví dụ với màn "Chọn thời gian giao" của Delivery App. Giảng viên tự soạn prompt này và chưa chạy thử, nên bạn sửa theo sản phẩm của bạn:

```markdown
Ngữ cảnh: khách đặt đồ ăn trên điện thoại, đang chọn thời gian giao.
Đầu vào: ảnh chụp màn "Chọn thời gian giao", kèm HTML nếu có.
Tiêu chí: chỉ kiểm theo heuristic của Nielsen.
Với mỗi finding, ghi: màn và vị trí, điều nhìn thấy, tiêu chí, tác động, severity đề xuất 0 đến 4, mức tự tin, một cách sửa.
Điều ảnh không cho thấy thì ghi "không biết được từ ảnh".
Gộp finding trùng. Không khen. Không có evidence thì không báo.
```

- **Ngữ cảnh** cho AI biết ai đang dùng và đang làm gì.
- **Tiêu chí** do bạn đưa. Đừng để AI tự chọn thế nào là tốt.
- **Mỗi lượt một góc nhìn.** Accessibility, nội dung và người dùng lần đầu chạy ở các lượt riêng, rồi gộp lại. Sau vài vòng mà không có gì mới thì dừng.
- **Evidence** để bạn mở ra và kiểm được.

**Bạn tự tập:** chọn một màn của một app bạn hay dùng, tự ghi vấn đề trước, rồi chạy prompt trên. Gắn nhãn cho từng finding của AI (đúng, sai, trùng, hoặc không biết được từ ảnh), ghi thêm điều AI bỏ sót, rồi chấm severity cho ba finding chắc nhất.

### 2.10 Design QA: so bản build với design

Khi developer đã build xong, bạn so bản build với design. Việc nào giao cho ai tuỳ vào loại câu hỏi:

- **Công cụ:** kiểm tương phản và các lỗi accessibility có quy tắc rõ, so ảnh chụp build mới với build cũ, tìm màu và khoảng cách không dùng token.
- **AI:** đọc ảnh design và ảnh build rồi chỉ ra chỗ nghi là khác nhau, liệt kê state và edge case cần thử, rà nội dung và thuật ngữ không thống nhất.
- **Bạn:** đi hết flow bằng bàn phím và screen reader; thử trạng thái đang tải, rỗng, lỗi và tên rất dài; kiểm reflow ở bề rộng 320 px và chữ phóng 200%; xem dấu tiếng Việt có bị cắt hay mất không.

Ví dụ: một lựa chọn có `outline: none` nên không thấy focus. Bấm Tab là bạn nhận ra ngay, còn ảnh tĩnh không cho thấy điều đó.

Với mỗi lỗi, ghi lại build, thiết bị, các bước, kết quả mong đợi và kết quả thật. Chương trình chưa tìm thấy nghiên cứu đo AI so design với build chính xác đến đâu, nên chỗ AI chỉ ra mới là chỗ đáng nghi. Nếu kết quả ghi "không tìm thấy lỗi", hãy hiểu là riêng lượt kiểm này chưa thấy lỗi nào.

### 2.11 Trước khi đưa ảnh cho AI

**Ảnh tĩnh chỉ cho thấy một trạng thái.** Nó không cho thấy hover, focus và thứ tự bàn phím, trạng thái đang tải, lỗi nhập liệu, nút đang bật hay tắt, dữ liệu có được lưu sau khi tải lại trang không, và người dùng có hiểu không. Những điều này bạn phải tự thử.

**Che thông tin trước khi upload.** Mọi thứ hiện trên màn hình đều có thể đi vào cuộc trò chuyện với AI:

- Không đưa tên, số điện thoại, địa chỉ hay thông tin thẻ của người thật.
- Không đưa design chưa ra mắt khi chưa được phép.
- Không đưa tài khoản admin hay tài khoản thanh toán thật cho AI agent. Hành động không hoàn tác được thì phải có người xác nhận.
- Dùng công cụ công ty đã duyệt, dữ liệu giả và môi trường staging.

Việt Nam có Luật Bảo vệ dữ liệu cá nhân hiệu lực từ 01/01/2026 `[to confirm]`. Hỏi người phụ trách ở công ty bạn trước khi đưa dữ liệu thật lên.

---

## 3. Accessibility with AI

### 3.1 Accessibility là gì

| | |
|---|---|
| **What** | Thiết kế để người có khuyết tật và người dùng trong hoàn cảnh khó vẫn dùng được sản phẩm |
| **Why** | Một số sản phẩm không bán được hay không ra mắt được nếu thiếu; ở healthcare, finance và khách hàng doanh nghiệp lớn, bên mua thường yêu cầu tài liệu về mức accessibility |
| **When** | Kiểm ngay từ audit, không để đến cuối |
| **How with AI** | AI đối chiếu từng màn với từng dòng checklist; bạn kiểm lại các dòng fail và tự làm các dòng chỉ người kiểm được |
| **AI không làm** | Thay việc kiểm bằng bàn phím, screen reader và người dùng thật |

Ví dụ hư cấu: ứng dụng đặt lịch khám có phiên hết hạn sau hai phút; người chỉ dùng bàn phím, hoặc cần thêm thời gian để đọc, bị đẩy ra trước khi điền xong. Với họ, sản phẩm không dùng được. Accessibility còn gồm người khiếm thính, người khó đọc chữ nhỏ, và cả người đang dùng một tay hay đứng ngoài nắng.

Chuẩn thường dùng là WCAG. Ở nhiều nơi luật yêu cầu WCAG 2.1 AA (ví dụ ADA Title II của Mỹ), và European Accessibility Act (hiệu lực từ 28/6/2025) dùng chuẩn EN 301 549, bản mới đã gồm WCAG 2.2 AA. Chương trình lấy WCAG 2.2 AA làm mức nên nhắm, vì nó bao gồm 2.1 AA. Các nguồn lệch nhau về việc WCAG 2.2 đã bắt buộc ở Mỹ chưa, và nhiều nguồn là blog của vendor; trước khi dùng cho tuyên bố tuân thủ, kiểm với văn bản gốc và bộ phận pháp lý.

Bên mua doanh nghiệp thường đòi ACR (hay VPAT), bản bên bán tự khai mức đạt chuẩn. Checklist trong buổi này không thay nó nhưng là bước chuẩn bị.

### 3.2 Đọc một checklist accessibility

Checklist nằm ở `accessibility-rules.md` trong template, soạn từ WCAG 2.2. Mỗi dòng là một câu hỏi có hoặc không:

| ID | Kiểm gì | WCAG | Mức | Ai kiểm được |
|---|---|---|---|---|
| P30 | Chữ có tương phản tối thiểu 4,5:1 với nền (3:1 với chữ lớn)? | 1.4.3 | AA | Tool, AI |
| P32 | Mọi thao tác làm được bằng bàn phím, và focus không bị kẹt? | 2.1.1, 2.1.2 | A | Người |
| P33 | Focus luôn nhìn thấy được và không bị che? | 2.4.7, 2.4.11 | AA | AI, Người |
| P34 | Vùng chạm tối thiểu 24 x 24 px (nên 44 x 44 px)? | 2.5.8 | AA | Tool, AI |
| P35 | Mỗi ô nhập có label hiển thị và tên đọc được bởi screen reader? | 1.3.1, 3.3.2, 4.1.2 | A | Tool, AI |
| P36 | Thông báo lỗi nói rõ lỗi gì, ở đâu và cách sửa? | 3.3.1, 3.3.3 | A, AA | AI, Người |
| P37 | Ý nghĩa có bao giờ chỉ nằm ở màu không? | 1.4.1 | A | AI, Người |

Slide chỉ hiện bảy dòng cơ bản này; bản đầy đủ có 17 dòng, từ P30 đến P46. Cột **Ai kiểm được** là phần cần đọc kỹ nhất:

- **Tool:** công cụ tự động chạy trên HTML (như axe hoặc Lighthouse).
- **AI:** AI đọc code hoặc ảnh theo câu hỏi; bạn kiểm lại các fail.
- **Người:** chỉ kiểm được bằng bàn phím, screen reader hoặc người dùng thật. AI chỉ trả "cần người".

Cuối file có chỗ thêm quy tắc riêng của công ty, bắt đầu từ P47 (yêu cầu từ ACR, quy định ngành, chuẩn nội bộ).

### 3.3 Ba lượt kiểm

1. **Lượt 1, công cụ tự động** chạy trên HTML của prototype; nhanh, nên chạy mỗi lần sửa. Một nghiên cứu của vendor Deque thấy công cụ tự động tìm được khoảng 57% issue theo số lượng; bài của REI viết tự động chỉ chiếm khoảng 30% đến 50% việc kiểm accessibility.
2. **Lượt 2, AI theo checklist.** AI đọc code và ảnh, trả từng dòng pass, fail, unknown hoặc cần người. Mỗi fail thành một finding có ID.
3. **Lượt 3, bạn kiểm bằng người.** Bấm Tab qua toàn bộ flow, phóng to 200% và 400%, nghe thử bằng screen reader; đây là lượt duy nhất cho thấy người dùng bàn phím và screen reader gặp gì. Dòng nào còn "cần người" mà chưa kiểm thì ghi vào audit report là accessibility còn hở.

### 3.4 Chạy checklist với AI

1. Đưa AI HTML của prototype, `accessibility-rules.md` và requirement của flow.
2. Yêu cầu AI chỉ kết luận điều thấy trong code, còn lại ghi unknown, và liệt kê riêng các dòng cần người.
3. Với mỗi fail, mở đúng đoạn code AI dẫn. Dòng AI ghi pass mà không dẫn được code thì nghi ngờ; đếm vào số lỗi của AI.
4. Tự làm các dòng "cần người", rồi ghi kết quả vào audit report.

Prompt mẫu nằm ở tài liệu tham khảo. Lesson 9 đã đưa WCAG vào rules file; buổi này kiểm lại những gì rules file không bắt được.

### 3.5 Hai tổ chức làm audit accessibility

- **GOV.UK** yêu cầu dịch vụ trên `.service.gov.uk` được audit theo WCAG 2.2 AA trước khi sang public beta. Audit gồm công cụ tự động, kiểm thủ công và công nghệ hỗ trợ như screen reader và phóng to màn hình; chỉ dùng công cụ tự động là chưa đủ.
- **REI** (bài Engineering, tháng 10/2023) đưa axe-core vào CI với bộ khoảng 42 rule và chặn code không đạt trước khi lên production; REI tự báo cáo hơn 90% ứng dụng dùng bộ test này. Bài ghi tự động chỉ là một phần (30% ở một chỗ, 30 đến 50% ở đoạn kết), hai con số không được đối chiếu.

Hai nguồn này không nhắc đến AI. Chúng cho thấy lượt 1 và lượt 3 là cách các tổ chức làm thật, và AI ở lượt 2 đi cùng, không thay thế.

### 3.6 Checklist của công ty thành model file

GitHub Accessibility có một trang hướng dẫn công khai về viết custom instructions cho công cụ AI coding, với tiêu chí viết bằng ngôn ngữ giống WCAG (MUST, MUST NOT, SHOULD) và có thể thêm quy tắc của design system. Ví dụ: thông báo lỗi MUST gắn với ô nhập, và MUST NOT dùng button đã deprecated. File này đặt được ở cấp tổ chức, repo hoặc cá nhân, để cả coding agent lẫn bước code review cùng theo. Trang khuyên viết ngắn và dán thẳng quy tắc, không dán link. Giống design principle và business principle, accessibility cũng là một bộ nguyên tắc; khi checklist là một file, bạn sửa, thêm dòng và dùng lại ở mọi project. Trang không đo hiệu quả; bạn dùng nó làm mẫu cách viết rồi đối chiếu với tiêu chuẩn của công ty.


### 3.7 AI sinh spec accessibility ở lúc thiết kế

*(Slide này nằm trong Appendix của deck; dùng khi học viên hỏi.)* Uber xây hệ thống uSpec: một agent đọc component trong Figma rồi sinh spec screen reader cho iOS, Android và Web trong dưới hai phút, chọn từ các API có tài liệu thay vì đoán tên thuộc tính. Ví dụ cho thấy AI làm tốt khi đầu vào có cấu trúc. Đây là sinh spec lúc thiết kế, không phải audit, và bài không mô tả ai kiểm tra spec, nên việc kiểm tra vẫn là của người. Nguồn: blog của Uber (11/03/2026).

### 3.8 Giới hạn

- Checklist soạn từ WCAG 2.2 và chưa đối chiếu lại với bản gốc.
- AI tự dựng thường cho ra focus không nhìn thấy và tương phản sát ngưỡng, nhưng nghiên cứu về trang AI dựng (VentureBeat, 30/9/2026, do AudioEye tài trợ) chỉ có 15 trang. Cả 15 trang đều không đạt WCAG Level A. Bài không công bố prompt hay phương pháp, và không cho biết nhắc accessibility trong prompt có giúp không. Dùng như lời cảnh báo, chưa phải thước đo.
- Audit này là bước sớm, chưa phải báo cáo tuân thủ.

---

## 4. Usability test with real users

### 4.1 Từ hypothesis đến câu hỏi test được

| | |
|---|---|
| **What** | Ba bước đi từ mục tiêu đến thứ bạn quan sát và đo được trong test |
| **Why** | Biết test xong thì thế nào là "đạt", trước khi gặp người dùng |
| **When** | Trước khi viết test plan |

- **Goal:** điều bạn muốn người dùng làm được, lấy từ hypothesis (Lesson 7) và business question (Lesson 3).
- **Signal:** hành vi bạn quan sát được cho thấy goal đạt hay chưa.
- **Metric:** cách đo signal.

Khung HEART của Google gợi ý năm nhóm (Happiness, Engagement, Adoption, Retention, Task success); trong một test ngắn trên prototype, bạn chủ yếu dùng Task success và Happiness.

| | Ví dụ với một app có bước đăng ký |
|---|---|
| Goal | Người dùng mới tự đăng ký được |
| Signal | Họ đi tới bước cuối mà không cần nhờ ai giúp |
| Metric | Task success (hoàn thành không cần trợ giúp), time on task, số lỗi, SUS |

### 4.2 SUS và giới hạn của mẫu nhỏ

SUS (System Usability Scale) là bảng mười câu hỏi, cho điểm 0 đến 100; 68 thường là mức tham chiếu trung bình. Với 3 đến 5 người, SUS và task success chỉ là tín hiệu để so sánh trước và sau khi sửa, không có ý nghĩa thống kê. Nếu 4 trên 5 người làm xong task, bạn chưa nói được là 80% người dùng sẽ làm xong. Điều học được nhiều nhất từ mẫu nhỏ là vì sao người dùng gặp khó, không phải bao nhiêu phần trăm.

### 4.3 Usability test là gì

| | |
|---|---|
| **What** | Một người thật làm các task thật trên prototype của bạn, trong khi bạn quan sát và nhờ họ nói to suy nghĩ |
| **Why** | Thấy thiết kế hỏng ở đâu và vì sao, và hỏi sâu về điều vừa thấy |
| **When** | Sau audit và sau khi bạn đã sửa các lỗi hiển nhiên |
| **How with AI** | AI soạn bản nháp test plan và script, rồi gom ghi chú sau buổi test |
| **AI không làm** | Đóng vai người dùng. Phản hồi của người dùng mô phỏng không thay được người thật |

Buổi này dạy moderated test: bạn ngồi cùng (hoặc gọi video với) từng participant. A/B testing, concept testing và unmoderated test cũng tồn tại; xem method card nếu cần.

### 4.4 Chuẩn bị và chạy một buổi test

**Tìm participant.**

- **Số người:** 3 đến 5 người thường đủ để thấy phần lớn vấn đề lớn của một nhóm.
- **Đúng nhóm:** giống nhóm người dùng mục tiêu (ví dụ người hay mua sắm online), không chọn người cùng làm project với bạn.
- **Screener hai câu** để chắc họ đúng nhóm (ví dụ với app mua sắm: trong tháng qua bạn có mua gì online không, và bạn thường dùng app nào).
- **Cẩn thận với bạn bè:** người quen hay khen cho dễ chịu. Chỉ có người quen thì ghi rõ đó là giới hạn của test.

**Consent và dữ liệu.** Participant là người thật, nên áp lại data rules từ Lesson 2:

1. Nói rõ trước buổi test: ghi hình hay không, dùng để làm gì, ai xem; chỉ ghi hình khi họ đồng ý, người từ chối thì ghi chú tay.
2. Ẩn danh trên máy bằng participant code (P1, P2) trước khi đưa ghi chú hay bản phiên âm cho AI.
3. Hỏi công ty có cho phép công cụ AI bạn dùng không.

Chương trình dạy mức thực hành cho nghiên cứu nội bộ, không thay chính sách công ty hay tư vấn pháp lý.

**Test plan và script với AI.** Template `deliver-test-plan.md` gồm: hypothesis và điều gì làm bạn đổi ý, task, participant, script, metric.

- **Task** là một việc người dùng thử làm, không nói trước cách làm. Ví dụ: "Bạn muốn đổi mật khẩu, hãy thử làm." Không viết "mở Settings rồi bấm Security".
- **Script** gồm lời mở, các task, câu hỏi tiếp theo, lời kết. Hỏi về điều đã xảy ra ("Lúc nãy bạn dừng ở màn này, bạn đang nghĩ gì?"), không hỏi ý kiến về ý tưởng ("Bạn có thích màn này không?").
- **AI soạn nháp, bạn cắt:** AI hay viết câu dẫn dắt và lặp ý; bạn cắt ít nhất một nửa. Quy tắc hỏi trung tính ở Lesson 3 áp dụng nguyên vẹn.

**Chạy buổi test.**

1. Mở đầu: nói rõ bạn test prototype, không test người dùng, và không có câu trả lời sai.
2. Nhờ họ nói to suy nghĩ khi làm.
3. Đưa task, rồi **im lặng và quan sát**. Không chỉ cách làm. Khi họ hỏi "chỗ này bấm gì?", hỏi lại "bạn nghĩ nó sẽ làm gì?".
4. Ghi hình màn hình và tiếng khi họ đồng ý, và ghi nhanh: họ làm gì, dừng ở đâu, nói gì (nguyên văn khi được), có hoàn thành không, mất bao lâu. Mỗi quan sát kèm participant code và thứ tự (ví dụ P1-03).
5. Cuối buổi: SUS và một hai câu hỏi mở.

### 4.5 Vì sao AI không đóng vai người dùng

Các nghiên cứu về người trả lời mô phỏng (silicon sampling) cho thấy họ thiên về câu trả lời dễ nghe và chỉ khớp ở mức nhóm. NN/g, khi chạy lại ba nghiên cứu cũ với người dùng AI, thấy nhu cầu nêu ra quá nông và hành vi bị lý tưởng hoá. Một "người dùng" AI luôn làm được task, nên che đúng chỗ bạn cần thấy. AI giúp ở khâu chuẩn bị và gom ghi chú, không thay người dùng thật.

### 4.6 Từ recording đến finding cùng AI

Bạn ghi hình từng buổi test (khi participant đồng ý), nhờ AI clean up transcript, rồi để AI gom finding, tính SUS và đề xuất thay đổi. Bạn giữ phần quyết định.

**Bước 1: viết rules cho transcript, thay vì soát từng timestamp.** Bạn viết một bộ rules một lần và đưa cho AI cùng transcript, gồm năm điều:

1. Ẩn danh bằng participant code (P1, P2) trên máy trước khi đưa cho AI, và chỉ dùng công cụ công ty cho phép.
2. Giữ nguyên văn lời participant, không diễn giải hay làm đẹp câu.
3. Giữ timestamp và người nói cho mỗi lượt.
4. Chỗ nghe không rõ thì ghi "unclear", không đoán.
5. Không thêm ý, không gộp hay bỏ lượt nói.

Ví dụ: participant nói "chỗ này em tưởng giao liền" thì transcript giữ đúng câu đó kèm 08:15 và nhãn P2, không đổi thành "người dùng không hiểu màn hình".

Rules ép transcript giữ đúng những thứ bạn cần kiểm sau này: lời nguyên văn và mốc thời gian để quay về video.

**Bước 2: đưa AI đầu vào đủ:** transcript đã clean up, câu trả lời SUS của từng participant, test plan (goal, signal, metric) và rules file, để recommendation bám theo mục tiêu đã đặt.

**Bước 3: AI trả ba thứ.**

- **Finding** kèm timestamp và lời trích nguyên văn. Finding không dẫn về được timestamp thì chưa phải finding.
- **Điểm SUS** của từng người và trung bình, cùng task success của từng task. SUS có công thức cố định (câu lẻ lấy điểm trừ 1, câu chẵn lấy 5 trừ điểm, cộng lại rồi nhân 2,5); bạn tự kiểm phép tính của một participant trước khi dùng cả bảng.
- **Recommendation** kèm layer cần sửa (xem Lesson 12).

**Bước 4: bạn quyết định.** Mở timestamp của các finding quan trọng, nhờ AI liệt kê điều participant nói hoặc làm mà chưa vào finding (vì đọc danh sách chỉ bắt được điều viết sai, không bắt được điều thiếu), rồi chọn recommendation nào làm. Chấm severity, rồi gộp vào audit report ở Lesson 12.

Participant từ chối ghi hình thì bạn ghi chú tay, gõ lại theo cùng rules rồi làm tiếp từ bước 2.

```mermaid
flowchart LR
  R["Recording"] --> T["Transcript đã clean up<br/>(theo transcript-rules.md)"]
  T --> AI["AI trả finding, SUS,<br/>task success, recommendation"]
  S["SUS + test plan + rules file"] --> AI
  AI --> Y["Bạn: mở timestamp,<br/>kiểm lại SUS, chọn recommendation"]
```

Ví dụ từ dự án mẫu Travel Buddy: transcript và recording được đưa cho AI để tổng hợp thành một report markdown, rồi đưa lên hub cho stakeholder và team đọc. Report gom thành vài mẫu chung (ở đây hai mẫu giải thích phần lớn vấn đề), mỗi vấn đề có hành vi hoặc lời trích của participant, màn hình, severity và đề xuất sửa. Đây là dự án mẫu, không phải kết quả của prototype của bạn.

Vì sao rules đòi giữ timestamp và lời nguyên văn? Năm 2023, NN/g thử các công cụ AI phân tích recording của một usability test đã được nhà nghiên cứu phân tích. Công cụ chỉ đọc transcript chứ không nhìn video; NN/g viết rằng người hay AI đều không phân tích được buổi test chỉ từ transcript. Công cụ cũng không nhận mục tiêu nghiên cứu, nên insight không xếp theo ưu tiên, và trích dẫn thường thiếu session hay timestamp. Bài là một mốc thời điểm; công cụ đã cải thiện từ đó.

### 4.7 Ví dụ thực tế: tự dựng tool để test nhanh

Một Senior Product Designer ở một ngân hàng cần test nhanh ngay trong văn phòng nhưng nền tảng bên thứ ba tốn công và khó tuỳ chỉnh, nên dùng AI tự dựng một tool concept testing và A/B testing chạy trên mobile. Tool chưa hoàn chỉnh nhưng đủ để cầm đến từng bàn và test các use case chung (guerrilla testing). Điều học được: khi tool có sẵn làm chậm việc test, bạn có thể dùng AI dựng một tool vừa đủ cho câu hỏi đang cần trả lời.

Giới hạn: đồng nghiệp giúp thấy sớm lỗi usability nhưng chưa cho biết user thật có cần sản phẩm hay không; A/B testing với vài người chỉ cho tín hiệu; tool chưa ghi data (nếu ghi cần consent, ẩn danh và theo policy công ty); chưa có số đo cho thấy cách này nhanh hơn bao nhiêu.

### 4.8 Tín hiệu từ test chưa phải kết quả kinh doanh

Prototype đã test cho bạn tín hiệu về trải nghiệm. Trong một buổi test, 4 trên 5 người làm xong task; còn khách có quay lại mua lần nữa không thì sau launch, với dữ liệu thật, bạn mới đo được. Khi báo cáo, ghi rõ kết quả thuộc loại nào.

---

## Common mistakes

| Sai lầm | Biểu hiện | Cách sửa |
|---|---|---|
| Tin audit của AI | Gửi danh sách AI cho developer mà chưa kiểm | Lọc qua ba gate và đếm lỗi của AI |
| Đếm số dòng thay vì số vấn đề | Ba dòng trong danh sách của AI cùng nói một lỗi | Gộp finding trùng trước khi chấm severity |
| Đoán tương tác từ ảnh tĩnh | AI kết luận về trạng thái đang tải hay lúc nhập sai dù ảnh không cho thấy | Ghi unknown, rồi tự thử |
| Thấy chạy được thì tưởng là accessible | Flow chạy đúng nhưng chữ vẫn mờ và nút chưa có tên | Chạy đủ ba lượt kiểm |
| Chép luôn câu trích của AI | Câu trích có thể không có trong transcript | Mở transcript, tìm đúng câu gốc trước khi đưa vào report |
| Hỏi AI chung chung | "Audit màn này giúp tôi" cho ra nhận xét không kiểm lại được | Đưa các file tiêu chí và yêu cầu finding có ID, evidence |
| Chỉ chạy công cụ tự động rồi coi accessibility xong | Báo cáo "đạt" nhưng chưa ai bấm Tab hay nghe screen reader | Làm đủ ba lượt; ghi rõ dòng nào còn "cần người" |
| Câu hỏi dẫn dắt | "Bạn có thấy nút này dễ bấm không?" | Hỏi về điều đã xảy ra, không hỏi ý kiến |

---

## Giới hạn của bài học

- Mục 1.2 mô tả một xu hướng thường gặp, không phải kết quả nghiên cứu có số đo.
- Bằng chứng về AI làm heuristic evaluation đến từ hai nghiên cứu nhỏ có thiết kế khác nhau; áp vào prototype của bạn là suy luận.
- Ví dụ Grab đến từ bản review của một người đánh giá (23/11/2026), chưa test với người dùng.
- Workflow và prompt ở mục 2.9 là phần chương trình tự ghép từ nhiều nguồn; prompt chưa chạy thử.
- Chạy thử ở mục 2.7 là một lần, một màn, một mô hình, với requirement nằm trong prompt; chưa thử lặp lại hay bỏ requirement.
- Checklist accessibility soạn từ WCAG 2.2, chưa đối chiếu lại với bản gốc; các nguồn pháp lý (ADA Title II, European Accessibility Act) chủ yếu là blog của vendor và lệch nhau về WCAG 2.2.
- Các con số của REI và Deque do chính họ công bố; bài REI ghi hai con số về phần tự động không được đối chiếu; bài Deque không nêu mẫu hay baseline; GOV.UK và REI không nhắc đến AI.
- Bài NN/g năm 2023 là một mốc thời điểm; công cụ đã cải thiện từ đó.
- Con số "3 đến 5 người", điểm SUS tham chiếu và khung HEART là kiến thức chung của ngành, chưa mở lại bản gốc để kiểm. Mẫu test nhỏ chỉ cho tín hiệu định tính.
- Delivery App và các tình huống không ghi nguồn là hư cấu, do chương trình tự dựng.

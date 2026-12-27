---
title: "Ingest Data & AI Principles"
slides: "https://claude.ai/artifact/Av9UQW5vPqNd7BPg2ohNy4"
summary: "Ẩn danh và làm sạch transcript với AI, kiểm tra bằng chương trình, rồi đặt design principles cho AI."
subtitle: "Anonymise and clean the transcripts with AI, check the result by program, then set the principles AI checks against"
type: lesson
program: ai-design-workflow
tags: [discover, ingest-data, transcript, anonymise, principles, ai-workflow]
level: intermediate
duration: "90 min"
date: 2026-10-30
draft: true
previous-session: "Break the Brief"
next-session: "Turn Research into Insights You Can Trust"
---
Buổi này đầu giờ chữa nhanh bài về nhà của [Lesson 3](../../03-discover-the-problem/materials/discover-the-problem-lesson.md). Sau đó bạn học cách biến recording thành transcript sạch (mục 1) và viết principles để AI đối chiếu (mục 2), rồi làm sạch transcript của mình trên lớp ([bài practice](ingest-data-practice.md)).

> **AI soạn nháp. Bạn kiểm tra. Bạn quyết định.** Mọi điều bạn ghi ở Discover tìm lại được nguồn, hoặc mang nhãn "chưa có nguồn". Độ tin cậy nằm ở đó, không nằm ở độ trơn tru của bản AI soạn.

## Nội dung buổi học

1. Ingest data: từ recording đến transcript sạch, ẩn danh trước, AI làm sạch sau, kiểm tra bằng chương trình
2. Principles cho AI: chuẩn để AI đối chiếu
3. Những gì vào hub sau buổi này
4. Ví dụ xuyên suốt với Delivery App

## Sau buổi học, bạn có thể

1. Làm sạch một transcript theo đúng thứ tự: ẩn danh trên máy trước, AI làm sạch sau
2. Giải thích phép kiểm bản sạch bằng chương trình chứng minh gì và không chứng minh gì
3. Viết một principle riêng có thể đảo ngược một quyết định

---

## 1. Ingest data: from recording to a clean transcript

Sau mỗi buổi phỏng vấn (hoặc với transcript mẫu của khoá), bạn có recording và bản phiên âm. Bản đó chưa nên đưa thẳng cho AI, cũng chưa nên viết note ngay. Việc của mục này là biến chúng thành **dữ liệu sạch**: đã ẩn danh, có mã và số lượt, và vẫn đúng từng chữ so với lời người nói. Ba quy tắc ở Lesson 1 áp dụng lần đầu ở đây: bản gốc có tên thật nằm ngoài vùng AI đọc, mỗi transcript có một mã (`I01`), và lời người nói giữ nguyên văn.

### 1.1 Bốn bước, theo đúng thứ tự

| # | Bước | Ai làm | Đầu ra |
|---|---|---|---|
| 1 | Phiên âm recording | Công cụ phiên âm mà công ty cho phép | Bản gốc có tên thật, nằm ngoài vùng AI đọc |
| 2 | Ẩn danh trên máy | Bạn, bằng find and replace và đọc lại | Bản đã ẩn danh (P1, P2), chưa qua AI |
| 3 | Làm sạch | AI, theo quy tắc ở 1.2 | Bản sạch có số lượt và nhãn người nói |
| 4 | Kiểm tra bằng chương trình | Script so bản sạch với bản đã ẩn danh | Danh sách lượt đạt và không đạt |

**Vì sao ẩn danh đứng trước làm sạch.** Theo quy tắc dữ liệu ở mục 4.3 của Lesson 3, AI chỉ thấy bản đã ẩn danh. Công ty có công cụ được duyệt cho dữ liệu chưa ẩn danh thì theo quy định công ty; mặc định của khoá là ẩn danh trước.

**Vì sao phải có bước 4.** Nếu AI gọt một câu cho "gọn", lời người nói đã bị đổi trước khi bạn trích, và mọi quote ở Lesson 5 chỉ nguyên văn so với bản đã bị gọt.

### 1.2 AI được đổi gì, không được đổi gì

- **Được đổi:** bỏ chữ đệm bạn khai báo trước (ví dụ um, uh và các chữ đệm tiếng Việt tương ứng), sửa dấu câu và chữ hoa, tách thành từng lượt, gắn nhãn người nói và số lượt.
- **Không được đổi:** thêm, bớt hoặc đổi một chữ nào khác; gộp hay cắt ý; sửa ngữ pháp lời nói; diễn giải lại một câu cho gọn. Lời participant nói chính là dữ liệu.
- **Chỗ nghi phiên âm sai:** công cụ phiên âm có thể nghe nhầm tên riêng, từ chuyên ngành hoặc từ tiếng Anh xen trong câu tiếng Việt. AI không tự sửa mà đánh dấu `[?]`. Bạn nghe lại recording, sửa chữ ở bản đã ẩn danh trước (bản mốc của phép so), rồi sửa cùng chỗ ở bản sạch.
- **Không có theme, không có kết luận.** Gắn chủ đề là bắt đầu tổng hợp, nên để Lesson 5.


**Nhập transcript mới vào hub.** Khi một buổi phỏng vấn mới có sẵn, chúng ta gộp nó vào hub theo mã transcript. Nếu mã đã có, chúng ta cập nhật đúng dòng đó; nếu mã chưa có, chúng ta thêm mới. Chạy lại cùng một quy trình cho kết quả như cũ, không có dòng trùng. Cách nghĩ này giống lệnh `MERGE` của Delta Lake (khớp thì cập nhật, không khớp thì thêm), nhưng ở đây chúng ta chỉ mượn ý, không viết lệnh.

### 1.3 Dạng của bản sạch

Mỗi buổi phỏng vấn một file văn bản. Dòng đầu là ghi chú về buổi phỏng vấn; từ đó mỗi lượt nói nằm trên một dòng, bắt đầu bằng số lượt:

```
Interview I01 (fictional, anonymised). Participant: P1.
01 Interviewer: Thanks for making time. Can you tell me about the last time you ordered food with the app?
02 P1: Sure. It was a few weeks ago, my first order actually.
```

- **Mã transcript** (`I01`, `I02`...) đi theo quy ước mã của team, đã đặt thì không đổi, không dùng lại. Ở Lesson 5, mọi quote tìm lại được nguồn qua mã này.
- **Số lượt** để Lesson 5 trỏ đúng chỗ: `(I01, turn 04)`.
- **Ghi chú ở dòng đầu:** mã, participant code, ngày, vai trò của participant, và việc participant đã đồng ý gì (gồm cả việc dùng AI để xử lý). Bộ mẫu dùng đuôi `.txt`; bạn có thể dùng `.md`.

### 1.4 The machine check

Bạn nhờ AI coding tool viết một script nhỏ và chạy nó. Script ghép từng lượt của bản sạch với dòng tương ứng của bản đã ẩn danh, rồi kiểm: số lượt tăng đều, người nói giống nhau, và sau khi bỏ khác biệt về khoảng trắng, dấu câu, chữ hoa chữ thường và các chữ đệm đã khai báo thì dãy chữ của hai bên giống hệt nhau. Lượt nào còn `[?]` cũng không đạt. Nếu bạn đưa thêm danh sách tên, script báo mọi tên còn sót. Instruction mẫu nằm ở `assets/starter-files/course-case/check-clean-instruction.md`.

Đây là phép so khớp chuỗi do chương trình làm, không phải một AI khác đánh giá, vì một AI duyệt giúp có thể bỏ qua chỗ bị đổi theo cùng cách AI đầu tiên đã đổi.

Một script tham chiếu (`docs/research/tooling/hub_quote_check/check_clean.py`, có mười bảy test) đạt trên bản mẫu I01 (16 lượt). Khi cố ý đổi, bỏ một chữ, đổi người nói, bỏ một lượt, để lại `[?]` hoặc để sót tên, script báo không đạt đúng lượt đó. Chưa thử với một AI coding tool tự viết script từ instruction `[to confirm]`.

**Phép kiểm tra này chứng minh:** AI không đổi, thêm hay bớt chữ nào ngoài các chữ đệm bạn đã khai báo, và không còn tên trong danh sách bạn đưa.

**Phép kiểm tra này không chứng minh:** bản đã ẩn danh đã sạch hết thông tin định danh gián tiếp (nơi làm, chức danh, chi tiết hiếm), hay bản phiên âm khớp với recording. Hai việc đó vẫn của bạn: đọc lại bản ẩn danh trước khi đưa cho AI, và nghe lại recording ở các chỗ `[?]` và các câu bạn sẽ trích.

### 1.5 Để Lesson 5

Từ bản sạch, Lesson 5 viết evidence note (mỗi note một quan sát, có mã và quote nguyên văn), kiểm quote bằng chương trình, gắn tag, rồi tổng hợp thành insight. Mỗi quote tìm lại được đúng ở `I01`, `turn 04` của nó.

---

## 2. Design Principles: the standard AI checks against

Đến đây chúng ta đã có tài liệu, scope và transcript. Trước khi AI phân tích ở Lesson 5, chúng ta viết chuẩn để nó đối chiếu.

### 2.1 Two parts

Không có chuẩn, AI đối chiếu công việc với "điều nghe hợp lý nói chung". Có chuẩn viết sẵn, AI đối chiếu với đúng tiêu chí của project. Bạn viết chuẩn một lần, các bước sau dùng lại.

| Phần | Nội dung | Nguồn |
|---|---|---|
| UX principles | 3 đến 5 principle riêng của sản phẩm (2.2) | Bạn viết |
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

### 2.2 Product UX principles

| | |
|---|---|
| **What** | Principle riêng là quy tắc của sản phẩm, dùng để chọn khi hai hướng đều hợp lệ |
| **Why** | AI và bạn cùng đối chiếu một chuẩn thay vì cảm giác |
| **When** | Viết trước khi AI phân tích, trong bài về nhà sau buổi này |

Một principle dùng được cần bốn điều (tổng hợp từ hướng dẫn của 18F và một tài liệu practitioner, nên là gợi ý, chưa phải chuẩn):

1. **Đủ cụ thể để đảo ngược một quyết định.** "Đơn giản và dễ dùng" không đảo ngược được quyết định nào; "đổi ý phải dễ hơn cam kết" thì có.
2. **Có thứ tự ưu tiên khi hai principle xung đột.**
3. **Có một dòng "điều này không đồng nghĩa với…".** Dòng này chặn AI áp dụng quá tay.
4. **Ít.** Tối đa 7 cho cả sản phẩm; project của chương trình cần 3 đến 5.

Ví dụ trong Delivery App: *"Đổi ý phải dễ hơn cam kết. Điều này không đồng nghĩa với việc bỏ bước xác nhận thanh toán."* Principle này đảo ngược quyết định "không đổi được khung giờ giao sau khi thanh toán". Mỗi principle nên viết được thành một câu hỏi có hoặc không, ví dụ "Khách đổi được khung giờ giao sau khi thanh toán không?".

Principle riêng cũng là rubric cho AI chấm. Nghiên cứu UXBench cho thấy AI chấm UX trên một màn hình dễ cho nhận xét trơn tru nhưng thiếu căn cứ, nên tiêu chí cần viết quan sát được.

**Công ty chưa có principles thì bắt đầu từ đâu.** Nhiều team không có principle nào để lấy. Việc đầu tiên là hỏi công ty đã có gì: brand value, mission, hay principles của một team khác. Có thì dùng làm đầu vào, và nếu chỗ nào lệch với những gì bạn thấy ở user interview thì ghi lại chỗ lệch, đừng tự thay. Chưa có gì thì viết bản nháp từ những gì team đã biết. Các hướng dẫn đã đọc đều bắt đầu như vậy: từ research và quyết định có sẵn, gom thành theme, viết 3 đến 5 principle, mỗi cái kèm một đến hai câu bằng chứng ([digital.gov](https://digital.gov/guides/research-collaboration/design-goals/hypotheses-principles), [Trussworks](https://trussworks.github.io/project-toolkit/docs/experience-principles.html)).

| Lấy từ | Rút được gì | Rủi ro |
|---|---|---|
| Research và pain point đã có | Gom theme, viết một principle cho mỗi theme, kèm bằng chứng. Ví dụ Trussworks: theme "cùng một thông tin bị hỏi nhiều lần" thành principle "hỏi một lần và nhớ lại" | Ít phỏng vấn thì theme mỏng; ghi mức chắc chắn |
| Business: mission, brand value, PRD | Hướng đi và ràng buộc. Principle là phần mở rộng của mission, dùng để chọn khi mọi phương án đều hấp dẫn ([NN/g](https://www.nngroup.com/articles/ux-brand-terms-defined/)) | Đây là ngữ cảnh, chưa phải bằng chứng về hành vi người dùng; ghi **assumed** |
| Quyết định team đã đưa ra | Thử principle nháp với các tranh luận gần đây: nó có giúp chốt phương án không, có mâu thuẫn với principle khác không ([HeyMarvin](https://heymarvin.com/resources/product-principles)) | Chỉ một nguồn đã đọc dùng cách này |

Với Delivery App, team mới có scope và hai transcript. Bản nháp "đổi ý phải dễ hơn cam kết" rút từ lượt 06 của I01 (khách không tìm được nút huỷ), nên ghi là `assumed`: mới có một người nói. Sau Lesson 5, principle nào có insight đỡ thì đổi thành `supported`, principle nào không có thì giữ `assumed` hoặc bỏ. Hai nhãn này là cách ghi của khoá, bạn có thể dùng tên khác miễn là phân biệt được đã có bằng chứng hay chưa.

Bảng theme của các công ty lớn ở 2.1 vẫn dùng được trong lúc viết, để bạn thấy một principle trông thế nào, không để chép.

### 2.3 Principles first, then AI

Bạn nắm principles trước để nhận ra khi AI gán sai principle hoặc nhận định chung chung. Hình dung bạn nhờ AI đánh giá cùng một màn hình thanh toán hai lần mà không nạp chuẩn nào: lần một ra mười finding, chín cái là "làm cho rõ ràng hơn"; lần hai ra một bộ khác hẳn. Nạp principles thì mọi finding so với cùng một chuẩn, và bạn chỉ cần hỏi nó vi phạm principle nào.

### 2.4 What AI can do with the principles

| Nhóm | AI làm | Bạn làm |
|---|---|---|
| Viết principles | Soạn nháp từ research và scope; chỉ ra hai principle mâu thuẫn nhau; chấm lại theo bốn tiêu chí | Chọn và quyết từng cái |
| Đối chiếu | Cross-check finding với principle | Kiểm tra lại, vì AI dễ gán sai principle cho finding |
| Kiểm tra | Chấm output theo rubric viết từ bộ principles | Viết tiêu chí quan sát được, chạy thử vài vòng trước khi tin |


### 2.5 Package the principles: rules file and skill

Có hai cách package, dùng cùng nhau:

- **Rules file:** ngắn, nạp ở đầu mỗi bước, chứa điều luôn đúng như principle và ràng buộc business. Giữ dưới khoảng 200 dòng và viết đủ cụ thể để kiểm chứng được.
- **Skill:** một thư mục gói một quy trình lặp lại, ví dụ "đối chiếu một flow với principles". Tên và mô tả luôn có sẵn, nội dung đầy đủ chỉ nạp khi cần.

Rules file là ngữ cảnh cho AI, không phải ràng buộc cứng, nên bạn vẫn kiểm output.

**Principles trên hub.** Trang Standards trên hub gom các chuẩn để đối chiếu, mỗi trang đến từ một file markdown trong folder standards, nên cả team và AI cùng đọc một nguồn. Mỗi principle có một ID, một mức và một câu hỏi có hoặc không. **Hard limit** thì không được vượt, chỉ product owner đổi được. **Default** thì đánh đổi được, nhưng phải nêu principle và lý do, rồi chờ product owner đồng ý.

**Trách nhiệm khi dùng AI.** AI giúp bạn làm được nhiều việc hơn, nhưng sản phẩm đến tay người dùng vẫn là trách nhiệm của team. Ví dụ, AI tóm tắt sai một buổi phỏng vấn và team thiết kế theo bản tóm tắt đó, thì team vẫn là bên chịu trách nhiệm. Ý này lấy cảm hứng từ [bài của Dan Saffer trên UX Planet](https://uxplanet.org/10-principles-for-using-ai-in-design-650489ebadd8).

---

## 3. What goes into the hub

Hai thứ bạn đưa thêm vào hub sau buổi này:

| Thứ | Nội dung |
|---|---|
| Transcript sạch | Mỗi buổi phỏng vấn một file đã ẩn danh, có mã (`I01`), số lượt và nhãn người nói, kèm kết quả kiểm bản sạch không còn lượt không đạt |
| Principles | Bộ principles design và business, viết trước khi AI phân tích |

Mỗi thứ có nguồn hoặc nhãn "chưa có nguồn", để người sau không coi assumption là sự thật. ID theo cùng quy ước mã, để mỗi insight tìm lại được transcript và lượt nói nó dựa vào. Hub mặc định riêng tư; đưa lên GitHub là tuỳ chọn.

---

## 4. Worked example: Delivery App

Tiếp tục project mẫu ở Lesson 3.

- **Transcript sạch:** hai buổi phỏng vấn mẫu, `I01` và `I02`, đã ẩn danh (P1, P2), mỗi lượt có số. Một lượt trong bản sạch của I01: `06 P1: I wanted to cancel because my plans changed. I went through the whole order screen and could not find it. Eventually I messaged support.` Bản `transcript-before-clean/I01-before-clean.txt` còn chữ đệm và thời gian; script kiểm xác nhận 16 lượt của bản sạch khớp bản đó.
- **Principles:** UX principle riêng: "đổi ý phải dễ hơn cam kết, và điều này không đồng nghĩa với việc bỏ bước xác nhận thanh toán". Business principle: không tăng tỷ lệ huỷ đơn sau đơn đầu tiên (assumed).

---

## Giới hạn của bài học

- Hướng dẫn viết principle (2.2) tổng hợp từ 18F và một tài liệu practitioner, không phải nghiên cứu thực nghiệm. UXBench mới được đọc qua kết quả tìm kiếm.
- Cách viết principle khi công ty chưa có (2.2) dựa trên hướng dẫn của tổ chức và bài practitioner; không tìm thấy nghiên cứu đo việc rút principle theo cách này có làm sản phẩm tốt hơn. Hai nhãn `assumed` và `supported` là đề xuất của khoá, chưa thử với lớp thật. Chi tiết nguồn ở `docs/research/reference/principles-from-scratch.md`.
- Phép kiểm bản sạch (1.4) chỉ chứng minh AI không đổi chữ ngoài các chữ đệm đã khai báo. Script tham chiếu mới chạy trên một bản mẫu.
- Thứ tự ẩn danh trước, AI làm sạch sau là quy tắc thực hành của khoá; chưa có số đo về mức AI đổi lời người nói khi làm sạch.
- Delivery App là case hư cấu do chương trình soạn, không đại diện cho dữ liệu thật hay phỏng vấn bằng tiếng Việt.

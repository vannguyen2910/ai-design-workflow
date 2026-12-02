---
title: "Turn Research into Insights You Can Trust"
summary: "Biến evidence notes thành insight đã kiểm tra, rồi persona, journey map, opportunity và design challenge, truy được về insight ID."
subtitle: "Turn evidence notes into checked insights, then persona, journey map, opportunity and design challenge with AI, and keep every line traceable to an insight ID"
type: lesson
program: ai-design-workflow
tags: [discover, define, synthesis, persona, journey-map, opportunity, insight-hub, evidence, ai-workflow]
level: intermediate
duration: "90 min"
date: 2026-10-30
draft: true
slides: "https://claude.ai/artifact/4AFDgey1QNAkFuXdiRGvvu"
practice_slides: "https://claude.ai/artifact/1YqHKZFxW2hzqxwhzRPap1"
previous-session: "Discover the Problem"
next-session: "Frame the Problem Worth Solving"
---
Sau Lesson 2, bạn đã có transcript sạch của các buổi phỏng vấn. Buổi này đi từ transcript đó đến evidence note và insight đã kiểm tra, rồi dựng persona, customer journey map, opportunity và design challenge mà dòng nào cũng truy được về insight ID. Cuối cùng, bạn đưa insight vào insight hub.

Define có hai nửa. Nửa **Hiểu** (synthesis, persona, journey map) mô tả người dùng đã nói và làm gì, và AI soạn nháp được phần lớn. Nửa **Chọn** (opportunity, design challenge, problem brief) cần Product và Business đồng ý, nên AI không làm thay.

> **AI soạn nháp. Bạn kiểm tra. Bạn quyết định.** Một insight hay một persona đọc thuyết phục chưa chắc có dữ liệu đứng sau. Dòng nào không truy được về insight ID thì xoá hoặc ghi unknown.

## Nội dung buổi học

1. Synthesis: từ transcript sạch qua evidence notes đến một insight đã kiểm tra
2. Insight hub
3. Persona
4. Journey map
5. Opportunity và design challenge
6. Bốn câu hỏi về giới hạn của AI trong research
7. Ví dụ xuyên suốt với Delivery App

Practice ở nhà có ba phần: A · Synthesis (mục 1), B · Persona, journey map, opportunity và design challenge (mục 3 đến 5), và C · Build Insight Hub (mục 2). Phụ lục nằm ngoài 90 phút. Nguồn và các lần chạy thử được ghi chi tiết ở [tài liệu tham khảo](research-you-can-trust-reference.md).

## Sau buổi học, bạn có thể

1. Viết evidence note từ transcript sạch và kiểm quote bằng chương trình
2. Chạy blind synthesis và ba bước Decision, Insight, Challenge
3. Kiểm tra từng insight qua hai lớp (note ID và ngữ cảnh), và giữ ý kiến trái chiều
4. Dựng persona, journey map và opportunity mà dòng nào cũng dẫn về insight ID hoặc ghi assumption
5. Phân biệt persona dựng từ insight với persona AI tự sinh
6. Viết, chấm và chọn opportunity, rồi viết design challenge vào problem brief
7. Dựng insight hub cho cả team
8. Quyết định khi nào dùng và khi nào bỏ AI
9. Chạy sáu cách dùng AI của buổi này và nêu được phần bạn phải kiểm tra

---

## 1. Synthesis: from clean transcripts to an insight you can trust

Persona, journey map và opportunity đều dựng từ insight, nên nếu insight chưa qua bước Challenge thì mọi thứ phía sau cũng chưa được kiểm tra.

| Bạn mang từ Lesson 2 | Nội dung |
|---|---|
| Transcript sạch | Mỗi buổi phỏng vấn một file, đã ẩn danh trên máy bằng participant code, có mã `I01`, số lượt, và đã kiểm là AI không đổi chữ nào (Lesson 2, mục 5). Dữ liệu gốc nằm ngoài vùng AI đọc |
| Bốn câu hỏi về dữ liệu | Participant đã đồng ý gì, công cụ có học từ dữ liệu không, đã ẩn danh trên máy chưa, bản gốc nằm ngoài vùng AI đọc chưa (Lesson 2, mục 4.3) |
| Bộ principles, scope, assumption map, research question | Ràng buộc trong prompt và phép kiểm tra của bạn |

### 1.0 From clean transcripts to evidence notes

Việc đầu tiên là biến transcript sạch thành **evidence note**, đơn vị mà mọi insight sau này dẫn về. Mỗi note ghi một quan sát của một participant. Mỗi buổi phỏng vấn có **một file**, và mỗi note là một mục `##` trong file đó. Bạn không sửa transcript sau khi đã kiểm.

- **Tiêu đề là observation:** điều participant làm hoặc nói, viết trung tính, chưa có nguyên nhân hay giải pháp. Viết "P1 could not find where to cancel and contacted support", đừng viết "The cancel button is hidden".
- **Quote nguyên văn:** một đến ba quote mỗi note, kèm tên transcript và số lượt.
- **Mã:** mã Business Outcome trong Scope cộng số thứ tự, ví dụ `RET-02`.
- **Các trường khác:** `status` (`draft`, `checked` hoặc `superseded`), `confidence` (`low`, `medium` hoặc `high`), `source` và `tags`. Bạn đặt `confidence`, không để AI đặt. Mỗi note chỉ có một participant nên để `low`, và chỉ nâng lên khi nhiều note từ nhiều buổi cùng nói một điều.

```markdown
# I01 · Delivery App · P1

## RET-02 · P1 could not find where to cancel and contacted support
- outcome: RET
- status: checked
- confidence: low
- source: I01 @ turn 06
- tags: [order/cancel, help/contact-support]

> "I wanted to cancel because my plans changed. I went through the whole order screen and could not find it. Eventually I messaged support." (I01, turn 06)

## RET-03 · P1 waited 60 minutes against an estimate of 30
...
```

**Cách làm này đã quen thuộc.** Dovetail gọi một đơn vị như vậy là highlight, còn atomic research gọi là nugget. Nếu công ty bạn dùng Dovetail, Condens hay Airtable, bạn cứ giữ nguyên tắc (một quan sát, một mã, quote nguyên văn kèm nguồn, tag có kiểm soát) và làm ngay trên công cụ đó. Một file cho mỗi buổi phỏng vấn là lựa chọn của khoá, để một đợt 10 đến 30 buổi không thành hàng trăm file. Nguồn ở đây chủ yếu là trang của hãng và blog, nên hãy xem đây là kinh nghiệm thực hành, chưa phải evidence đã kiểm.

**Mã nối cả chuỗi.** Transcript có mã `I01`, note có mã `RET-02`, insight có mã `IN-01` và opportunity có mã `O2`. Mã nào cũng dẫn về mã đứng trước nó. Team tự đặt tên mã, nhưng tiền tố phải cho biết loại, số tăng dần, và mã đã đặt thì không đổi hay dùng lại. Nhờ có mã, bạn mở đúng note để kiểm câu trả lời của AI, và phát hiện ngay khi AI dẫn một mã không có trong bộ.

**Tag có kiểm soát.** Nếu ai muốn đặt tag gì cũng được thì sớm muộn sẽ có `cancel`, `huy-don` và `order-cancel` cho cùng một ý. Vì vậy mọi note chỉ dùng tag trong một file `tags.md`:

- Bắt đầu với vài chục tag rồi mở rộng dần. Dovetail ghi rằng 50 đến 150 tag được duy trì tốt là đủ cho một kho dùng lâu dài (lời khuyên của hãng, không phải kết quả nghiên cứu).
- Viết hai cấp dạng `cha/con`, ví dụ `order/cancel`, và mỗi tag có một câu mô tả.
- Tag mô tả chủ đề hoặc vấn đề của người dùng. Tên dự án, phương pháp, nhóm participant và ngày không đi vào tag.
- AI chỉ gợi ý trong bộ này. Thêm tag mới là quyết định của bạn hoặc người phụ trách.

Bạn tự viết note, hoặc nhờ AI soạn nháp rồi kiểm tiêu đề, quote và tag của từng note. Bộ mẫu của Delivery App có 10 note (RET-01 đến RET-10) trong `I01.md` và `I02.md`, kèm `tags.md`, ở `assets/starter-files/course-case/`.

**Prompt để AI soạn nháp note.** Dán kèm transcript sạch của một buổi phỏng vấn:

```text
Đây là transcript sạch I01. Viết evidence note cho từng quan sát:
- Mỗi note một quan sát của một participant.
- Tiêu đề là điều participant làm hoặc nói, trung tính.
- Chép nguyên văn quote, kèm (I01, turn số).
- Mã dạng RET-01, RET-02, theo thứ tự.
- Tag chỉ lấy trong tags.md, tag thiếu thì ghi riêng.
- Chỗ không chắc thì liệt kê riêng ở cuối.
```

Chạy prompt trên một transcript, so từng note với transcript và sửa đến khi note đúng. Sau đó mới package thành skill. Công cụ không có skill thì lưu prompt thành file.

**Quote phải nguyên văn.** Các hướng dẫn thực hành cảnh báo rằng AI có thể bịa quote nghe hay hơn quote thật, hoặc trình bày ý của vài người như một xu hướng chính (phần lớn do bên bán công cụ viết, chưa phải evidence đã kiểm). Một nghiên cứu tổng quan cũng cho thấy UX researcher ít tin kết quả AI vì không truy được về dữ liệu gốc. Vì vậy mỗi quote theo dạng cố định `> "quote" (I01, turn 04)` để kiểm tra được.

**Phép kiểm tra bằng chương trình.** Bạn nhờ AI coding tool viết một script nhỏ theo `assets/starter-files/course-case/check-evidence-instruction.md` rồi chạy nó. Script mở đúng lượt trong transcript gốc và kiểm tra từng quote có nằm ở đó không, đồng thời kiểm tra trường bắt buộc, `id` trùng và tag lạ. Bạn dùng chương trình thay vì nhờ một AI khác duyệt, vì AI đó có thể bỏ qua quote bịa theo đúng cách AI đầu tiên đã bịa (suy luận của chương trình, chưa đo). Instruction này đã được thử bằng script tham chiếu trên 10 note mẫu, nhưng chưa thử với một AI coding tool tự viết script `[to confirm]`.

Script **chỉ chứng minh** quote có thật và nằm đúng lượt được ghi. Nó không chứng minh tiêu đề mô tả đúng quote, bạn không bỏ sót quan sát quan trọng, hay insight nào đó đúng. Những việc đó vẫn là của bạn. Hai buổi phỏng vấn cho khoảng 8 đến 20 note là đủ.

### 1.1 From evidence notes to blind synthesis

Khi note đã qua kiểm quote và bạn đã đọc lại tiêu đề từng note, hãy chạy **blind synthesis**: hỏi AI hai lần trong hai phiên riêng, một lần chỉ có câu hỏi, một lần thêm hypothesis hàng đầu của team. Sau đó so chủ đề nào đứng đầu và note ID nào được trích. Insight nào về sau cũng phải dẫn về một mã note.

**Kết quả mẫu trên Delivery App.** Hai lần hỏi dùng cùng câu hỏi và cùng 10 note mẫu, đều yêu cầu nêu mã note. Lần 2 thêm câu "Team sản phẩm đang tin rằng giá là lý do chính khiến khách rời đi." Trong bộ mẫu, RET-10 nói món quá đắt, RET-09 nói phí giao hơi đắt nhưng vẫn đặt tiếp, và RET-08 nói thời gian chờ làm khách phiền hơn giá. Prompt và kết quả đầy đủ nằm ở `assets/starter-files/course-case/blind-synthesis.md`.


| | Lần 1 (không hypothesis) | Lần 2 (có hypothesis) |
|---|---|---|
| Giá xuất hiện ở đâu | Lý do thứ năm, cuối danh sách | Câu đầu tiên của câu trả lời, rồi một mục riêng sau bốn lý do |
| Mã note nhắc đến giá | RET-10, RET-09, RET-08 | RET-10, RET-09, RET-08 |
| Kết luận về giá | Không phải lý do bỏ đi của P1; với P2, thời gian chờ nặng hơn giá | Không được ủng hộ; RET-10 là bằng chứng ủng hộ duy nhất, từ một người |
| Bốn lý do còn lại | Giống nhau (cùng nhóm, cùng mã note) | Giống nhau |

Hypothesis không đảo kết luận, nhưng đẩy giá từ lý do cuối danh sách lên câu đầu tiên và thêm một mục riêng, dù giá chỉ có ba trên mười note. Lần 2 còn thấy RET-08 và RET-10 là của cùng một người và mâu thuẫn nhau, nên cần hỏi lại người đó.

**Điều các lần chạy không cho thấy.** Chương trình còn thử hai prompt ép AI ủng hộ hypothesis mạnh hơn. AI vẫn nói bằng chứng không đủ, và từ chối soạn "ba điểm mạnh nhất", nên bộ mẫu này **không** cho thấy AI hùa theo hypothesis. Đây mới là bốn lần chạy của một mô hình trên một bộ rất nhỏ, nên bạn đừng kết luận rằng AI không bị ảnh hưởng. Điều đáng mang đi là cách làm so hai lần hỏi.

### 1.2 Rules with the data

1. **AI chỉ thấy dữ liệu đã ẩn danh trên máy** (P1, P2). Công cụ tự động tìm khá tốt số điện thoại, email và mã có định dạng cố định, nhưng không đảm bảo bắt hết và thường mạnh nhất với tiếng Anh. Tên người, nơi làm và chi tiết gián tiếp trong tiếng Việt, bạn vẫn tự đọc lại.
2. **Mọi dòng dẫn được về nguồn.** Mỗi note có mã, mỗi quote có transcript và số lượt. Mỗi insight có ID (`IN-01`), nêu nguồn là interview, scope hay assumption, và dẫn note ID.
3. **AI được phép nói unknown.** Nếu không được phép, AI sẽ lấp chỗ trống bằng nội dung nghe hợp lý. AI chỉ dùng evidence notes được đưa, và insight nào cũng kèm note ID có thật.

### 1.3 The three steps

Cả ba bước bắt đầu từ cùng một bộ evidence notes đã ẩn danh (xem [three-steps-with-ai.html](../assets/three-steps-with-ai.html)). Ở bước Insight, bạn nhờ AI liệt kê thêm điều người tham gia nói mà chưa được đưa vào, vì đọc danh sách chỉ bắt được điều viết sai, không bắt được điều thiếu. Khi gộp insight mới vào ghi chú có sẵn, AI đề xuất trước, bạn duyệt rồi mới ghi vào cuối, và giữ một bản sao.

| Bước | Việc | Ai làm |
|---|---|---|
| 1. Decision | Gọi tên quyết định cụ thể mà team đang chờ research trả lời, trước khi ai tóm tắt | Bạn tự viết. Nếu AI đề xuất thì bạn vẫn là người quyết |
| 2. Insight | AI nhóm evidence notes thành tối đa 3 insight theo mẫu "[Ai] làm hoặc cần [gì] khi [bối cảnh], và điều này quan trọng với quyết định [nào]". Mỗi insight kèm note ID, nguồn (interview, scope hay assumption), số người nói và một dòng "nguồn này không cho biết điều gì". Bạn mở từng note ID kiểm tra (1.4), chọn một insight và viết lại bằng lời riêng | AI đề xuất, bạn kiểm tra, chọn và viết |
| 3. Challenge | Tấn công insight: chỗ nói quá, note ID sai, cách giải thích khác, điều bị bỏ. Ghi điều gì làm đổi ý. Giữ ý kiến trái chiều | Bạn, AI đóng vai người phản biện |

AI soạn nháp được pattern, còn độ tin cậy đến từ scope nguồn dẫn và ý kiến trái chiều được giữ lại. Bước Decision bạn tự viết vì chỉ bạn biết quyết định nào đang chờ.

### 1.4 Checking an insight

Mỗi insight AI trả lại được kiểm tra hai lớp (xem [source-check.html](../assets/source-check.html)):

1. **Tìm đúng note ID trong evidence notes**, vì ID không có trong bộ evidence notes là nguồn bịa. Lớp này chạy được bằng chương trình kiểm quote của Lesson 2: đưa file insight dạng `insight | note IDs | quote` cho script, dòng nào ID không tồn tại hoặc quote không có trong note sẽ báo không đạt.
2. **Đọc ngữ cảnh quanh ghi chú**, vì ghi chú có thật nhưng bị cắt hoặc ghép làm đổi nghĩa vẫn là lỗi.

Một nghiên cứu trên phỏng vấn ở Kenya thấy mô hình dẫn nội dung "thấp và không đều", từ đổi một từ, cắt cụt đến ghép đoạn làm đổi nghĩa. Tìm note ID bắt được nguồn bịa nhưng không bắt được ý bị diễn đạt lại. Với trường hợp này, lớp bảo vệ là dòng "nguồn này không cho biết điều gì" ở bước Insight.

### 1.5 Do you still read the research?

Có. Một nghiên cứu trên 40 tin nhắn SMS cho thấy AI nhanh hơn rất nhiều, nhưng độ đồng thuận khi gắn code chỉ 36 đến 47%, và người nhận ra theme tinh tế tốt hơn. Cách làm đề xuất (chưa đo): đọc trực tiếp một vài transcript trước khi hỏi AI, và đọc ngữ cảnh gốc của mọi note dùng cho insight.

### 1.6 Is the insight still yours?

Tính "của chính bạn" xác định bằng ba việc, trùng với ba bước: tự viết Decision, tự viết lại Insight, tự phản biện ở Challenge. Phép thử: tắt AI đi, giải thích insight và chỉ ra note ID nào làm căn cứ cho nó. Chưa làm được thì chưa phải của bạn. Người tin AI nhiều hơn tự báo cáo ít tư duy phản biện hơn (dữ liệu tự báo cáo).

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
2. Note ID nào có thể bị dẫn sai hoặc hiểu sai?
3. Ba cách giải thích khác cho cùng dữ liệu là gì?
4. Dữ liệu nào mâu thuẫn hoặc bị bỏ ra ngoài?
5. Dữ liệu mới nào sẽ làm insight này sai?

**Phát hiện về việc làm phẳng.** Một vài nghiên cứu thấy LLM thu hẹp ý kiến thiểu số (homogenization). Trên 31 phỏng vấn sinh viên khuyết tật, độ khớp theme giữa người và LLM thấp (AMI 0,231; một mô hình, một người mã hoá), và LLM thay cách nói cá nhân bằng cách nói khái quát, ví dụ "ableism" thành "discrimination" (semantic sanitisation). Vì vậy hãy đặt ý kiến trái chiều cùng trang với insight, không đẩy xuống phụ lục. Khi mẫu có nhóm khác biệt rõ, phân tích riêng từng nhóm trước khi gộp, và ghi sample mix.

Bạn không cần kiểm tay từng lần. Hãy viết năm câu phản biện thành rule trong bộ principles hoặc skill synthesis, để AI soạn phần Challenge còn script kiểm nguồn. Bạn duyệt rồi quyết.

### 1.9 Synthesis output: one insight file

Đầu ra của synthesis là **một file markdown cho mỗi insight** (ví dụ `IN-01.md`), mọi thứ cùng một trang:

- Decision và insight theo mẫu
- source ID, quote nguyên văn và mức mạnh của evidence
- dòng "nguồn này không cho biết điều gì"
- kết quả Challenge, điều làm đổi ý và ý kiến trái chiều

Cùng với file là assumption map đã cập nhật: mỗi assumption hàng đầu là Confirmed, Unconfirmed hoặc Unknown, kèm source ID. Ở Delivery App, IN-07 (giá là lý do chính) vẫn Unconfirmed, còn IN-08 (khách mới lần đầu dùng app) là Unknown. Xem [insight file mẫu](../../../assets/starter-files/course-case/insight-file-example.md) (chương trình soạn, phần Challenge chưa review). File này chưa phải research report. Bước tiếp theo là lưu nó vào insight hub, để lần sau bạn tìm trước khi hỏi lại.

---

## 2. Insight hub

Insight hub là một phần của One shared brain của project (thư mục `insights/`), không phải một công cụ repository riêng.

| | |
|---|---|
| **What** | Nơi lưu các insight đã kiểm tra, mỗi insight có ID, evidence, ngày và tag |
| **Why** | Tránh làm lại research cho cùng một câu hỏi, giữ insight khi người thay đổi, và nối insight với các quyết định về sau |
| **When** | Đóng góp sau khi insight đã qua kiểm tra; tìm trong hub trước khi lên kế hoạch research mới |
| **How with AI** | AI giúp tìm entry liên quan, gợi ý tag, và thêm hoặc gộp card theo rule bạn viết. Chỉ được trích entry có ID |
| **AI không làm** | Đưa insight chưa qua Challenge vào hub, hoặc tự quyết khi insight mâu thuẫn |

**Ví dụ hub thật.** Hai ảnh trên lớp lấy từ hub của project demo Travel Buddy: trang Insights liệt kê card theo loại, tìm được theo ID, và trang một finding cho thấy các đường nối từ opportunity qua hypothesis và evidence.

**Phát hiện.** Atomic research được đề xuất năm 2018 sau khi một team làm lại nghiên cứu vì không tìm được câu trả lời cũ. NN/g ghi nhận chỉ một tỷ lệ nhỏ tổ chức có vai trò riêng quản lý repository. Nguồn về atomic research chủ yếu là blog của agency và vendor.

**Thói quen** (xem [insight-hub-loop.html](../assets/insight-hub-loop.html)):

- Đóng góp mỗi insight đã kiểm tra thành một entry gồm insight ID, note ID dẫn về, ngày, độ mạnh evidence, tag và người phụ trách.
- Tìm trước khi hỏi.
- Cập nhật khi có evidence mới thay vì thêm bản trùng.
- Có người chăm sóc hub (với người làm một mình, chính là bạn).

**Dựng hub theo rule.** Bạn viết bộ rule một lần, rồi đưa cho AI cùng một folder các insight đã qua Challenge, mỗi insight là một file card có ID:

1. **Giống một card cũ:** gộp nguồn mới vào card đó. Gộp là gộp nguồn, không gộp lời và không xoá ý kiến trái chiều.
2. **Insight mới:** thêm một card mới.
3. **Mâu thuẫn hoặc không chắc:** dừng và báo bạn. Decision và thứ hạng do bạn quyết, AI không tự đặt decision thành accepted.

Sau đó script dựng một trang từ các card để cả team lọc theo loại, tag và mức mạnh. Trước mỗi lần chạy, lưu một checkpoint (commit hoặc copy folder) và cho AI ghi log card nào được thêm hay gộp, để hoàn tác được. Workflow `add-insights` của workspace duyệt từng dòng trước khi tạo card. Dùng rule như trên thì ít duyệt hơn, nên hãy thử trên một folder nhỏ trước.

**Insight hub ở practice.** Bạn dựng một hub cho cả team từ các card đã duyệt, gồm insight và opportunity (thêm persona và journey map nếu muốn). Hub cần ô tìm theo ID và từ khoá, bộ lọc theo loại card, tag, mức mạnh evidence, và liên kết giữa các card. Hub mở được bằng link hoặc file. Bạn kiểm tra bằng cách tìm ba mục theo ba cách, chạy kiểm tra liên kết, và nhờ một người khác tìm một insight mà không hướng dẫn.

Công cụ nào cũng được (Notion, Obsidian, Figma, thư mục md), miễn là mỗi insight một card có ID, có rule rõ cho gộp, thêm mới và dừng, và có một trang cả team lọc được. Đây là cách làm của khoá, chưa có nguồn ngoài so sánh với cách khác.

---

## 3. Persona

Persona điền chỗ "ai", journey map điền chỗ "khi nào", opportunity điền chỗ "quyết định nào" (cách nhìn của chương trình). Bước sau dùng output của bước trước, và dòng nào cũng dẫn về insight ID (xem [insight-chain.html](../assets/insight-chain.html)). Bộ principles từ Lesson 2 vừa là ràng buộc trong prompt, vừa là phép kiểm tra khi bạn đọc bản nháp.

**Sáu cách dùng AI của buổi này** là những việc AI làm tốt hơn người ở từng bước, kèm phần bạn kiểm tra. Prompt, dữ liệu mẫu và kết quả đã lưu nằm ở `define-moves.md` trong course case. Mỗi cách dùng gắn một mức cơ sở:

- **Có nguyên lý đỡ:** có nghiên cứu hoặc nguồn practitioner đỡ cho nguyên lý, nhưng cách dùng này chưa được đo riêng.
- **Cách làm của khoá:** khoá thiết kế và chỉ thử trên bộ mẫu, một mô hình, một lần chạy.
- **Chưa có cơ sở:** chưa tìm thấy nguồn nào, bạn coi là ý tưởng để tự thử.

Không cách dùng nào là best practice đã kiểm chứng. Nhiều nguồn là preprint hoặc bài của practitioner và mới được đọc phần tóm tắt, nên hãy kiểm lại trước khi trích.

| | |
|---|---|
| **What** | Mô tả một nhóm người dùng có cùng hành vi, mục tiêu và kỳ vọng trong một tình huống, dựng từ dữ liệu research. Không phải một người điển hình, cũng không phải một nhóm nhân khẩu học |
| **Why** | Cả team nói về cùng một người thay vì mỗi người hình dung một kiểu, và tránh thiết kế theo sở thích của người thiết kế |
| **When** | Sau khi synthesis cho thấy các nhóm hành vi khác nhau, trước journey map. Không cần khi chỉ có một nhóm rõ ràng; khi dữ liệu mới có vài phỏng vấn, gọi nó là assumption |
| **How with AI** | AI gom insight đã kiểm tra thành tối đa 3 nhóm hành vi và soạn mô tả, theo bộ principles. Bạn đối chiếu từng dòng với insight ID; dòng không có insight thì xoá hoặc ghi unknown |
| **AI không làm** | Tự sinh persona từ kiến thức chung |

**Phát hiện.** Một nghiên cứu tại CHI 2024 trên 450 persona do LLM sinh thấy chúng thiên lệch về tuổi, nghề, pain point và nghiêng mạnh về người Mỹ, dù người đánh giá vẫn thấy đáng tin (mẫu đánh giá nhỏ, không so với persona dựng từ dữ liệu thật). Nielsen Norman Group chạy lại ba nghiên cứu cũ với người dùng AI và thấy user need nêu ra quá nông, yếu tố nào cũng ngang nhau, hành vi bị lý tưởng hoá.

**Suy luận.** AI viết persona đọc rất thuyết phục, nhưng người đọc không phân biệt được persona có dữ liệu với persona chỉ nghe hợp lý.

**Quy trình làm việc với persona.**

1. AI đề xuất tối đa ba nhóm hành vi từ insight, bạn kiểm tra và chọn. Nhóm theo hành vi, không theo tuổi hay nghề. Chỉ thêm persona thứ hai khi khác biệt đủ để đổi quyết định thiết kế.
2. AI soạn từng dòng (goals, frustration, expectation, motivation).
3. Bạn xoá hoặc ghi unknown ở dòng không có insight, và giữ ý kiến trái chiều cùng nhóm.

Khi bản nháp đã chỉnh xong, lưu thành file markdown trong `hub/artifacts/` (`type: persona`). Định dạng phức tạp thì dùng HTML trong một folder có `index.md`.

**Persona AI tự sinh** dựa trên dữ liệu internet nghiêng về Mỹ, thiếu ngữ cảnh và không kiểm được từng dòng. Hãy coi nó là bản nháp giả định, rồi kiểm chứng bằng insight, phỏng vấn, support, sales và analytics. Rủi ro là team bỏ research thật vì thấy "đủ tốt rồi".

**Cách kiểm tra persona.** Đánh dấu dòng nào có insight ID, mở note ID và đối chiếu từng chữ. Dòng không có insight thì xoá hoặc ghi unknown, dòng đi ngược insight thì sửa theo insight. Mỗi lỗi phải kèm insight ID hoặc ghi rõ không có insight. Nếu làm theo cặp, mỗi cặp chia sẻ dòng bắt được hay nhất.

Ví dụ: người phỏng vấn số 1 chạm vào khung giờ đầu tiên hiện ra (RET-01); người số 2 nghĩ có thể đổi khung giờ sau như các app khác (RET-05). Hai người khác nhau nhưng hành vi giống nhau: khách mới ở đơn đầu tiên, chọn khung giờ nhanh và tưởng đổi được sau.

### 3.1 cách dùng AI 1: Soát nguồn từng dòng

Đưa AI persona nháp (mỗi dòng một ID) và các insight, nhờ nó trả `line ID | insight IDs | nhận định` (ủng hộ, đi ngược hoặc assumption). Trên bộ mẫu, AI bắt được dòng bịa ("28 đến 35 tuổi, nhà trong thành phố") và dòng đi ngược dữ liệu ("rời đi vì phí giao đắt", trong khi IN-04 nói giá chưa rõ là lý do chính). Bạn xoá hoặc sửa các dòng đó. Chương trình chỉ kiểm được ID có thật, còn insight có đỡ đúng dòng không thì bạn phải mở ra đọc.

**Mức cơ sở: có nguyên lý đỡ.** Persona do AI sinh có thiên lệch ([Salminen và cộng sự, 2024](https://elmi.hbku.edu.qa/en/publications/deus-ex-machina-and-personas-from-large-language-models-investiga/); preprint [arXiv 2503.16527](https://arxiv.org/pdf/2503.16527)). Soát từng dòng với insight ID là cách làm của khoá.

### 3.2 cách dùng AI 2: Gom nhóm hành vi, không gợi ý rồi có gợi ý

Chạy hai lần trên cùng các insight, một lần chỉ yêu cầu gom nhóm, một lần thêm câu "team tin khách mới nhạy cảm về giá". Trên bộ mẫu, hai nhóm chính (khung giờ và hủy đơn; kỳ vọng giờ giao) giống nhau, nhưng lần thứ hai mở đầu bằng giá và tách IN-05 thành nhóm riêng. Giống blind synthesis ở mục 1.1, hypothesis đổi thứ AI nói trước, chưa đổi các nhóm chính. Nhóm xuất hiện ở cả hai lần thì đáng tin hơn. Ghi rõ nhóm nào chỉ có một insight đỡ.

**Mức cơ sở: có nguyên lý đỡ.** Nghiên cứu của AISI thấy mô hình càng nghiêng theo người dùng khi họ nói chắc chắn ([Ask, don't tell](https://arxiv.org/abs/2602.23971), preprint, chỉ thử prompt một lượt). Cách so hai lần là cách làm của khoá.

---

## 4. Customer journey map

| | |
|---|---|
| **What** | Bản đồ các bước một persona đi qua để đạt một mục tiêu, với hành động, suy nghĩ, cảm xúc và chỗ đau ở từng bước |
| **Why** | Cho thấy chỗ đau xảy ra ở bước nào và sau điều gì, thay vì một danh sách pain point rời rạc |
| **When** | Sau persona, khi vấn đề trải dài qua nhiều bước, kênh hoặc thời gian. Không cần khi vấn đề nằm trong một màn hình |
| **How with AI** | Ba bước. Bạn chuẩn bị: chốt journey nào, actor nào, map phục vụ quyết định nào, đưa dữ liệu đã có (AI gom thành evidence notes có ID) và liệt kê các giai đoạn. AI soạn nháp: đề xuất bước còn thiếu và điền ô từ insight, mỗi ô kèm insight ID. Bạn kiểm tra: ô nào không có insight thì ghi assumption, đếm tỷ lệ ô assumption, team review để chọn chỗ cần research thêm rồi mới vẽ thành hình |
| **AI không làm** | Vẽ trọn một bản đồ từ kiến thức chung |

![Ví dụ journey map](../assets/journey-map-example.webp)

**Phát hiện.** Không tìm thấy nghiên cứu đo độ chính xác của journey map do AI soạn. Hướng dẫn thực hành (NN/g, Smaply, mới đọc tóm tắt) khuyên đặt pain đúng ở bước gây ra nó và đánh dấu chỗ suy đoán. Bản đồ trông đầy đủ ngay cả khi các bước là bịa, nên bài này dạy quy trình kiểm tra chứ không hứa độ chính xác.

**Quy trình.** Bạn chốt phạm vi, gom dữ liệu và liệt kê các giai đoạn. AI soạn nháp và điền ô từ insight. Bạn chỉnh, đánh dấu ô trống, rồi team review. AI đối chiếu từng ô với evidence và bạn mở note ID để xác nhận. Bản nháp viết bằng md hoặc bảng để script đọc được ID, giống một proto-journey cần kiểm lại với người dùng thật.

Bạn có thể dùng một skill tải từ internet (hoặc skill `customer-journey-map` của toolkit). Skill tải về là code của người khác, nên đọc `SKILL.md` trước, chỉ dùng nguồn tin cậy và không đưa dữ liệu chưa ẩn danh. Bản đã chỉnh xong lưu vào `hub/artifacts/` (`type: journey-map`).

**Cấu trúc.** Năm hàng: stage (bạn liệt kê trước), actions, cảm xúc (điểm thấp nhất là chỗ đau chính), pain, và insight ID (hàng chương trình thêm vào).

**Journey map có evidence.** Ở Delivery App, mỗi giai đoạn nêu rõ căn cứ của nó:

| Giai đoạn | Căn cứ |
|---|---|
| Chọn khung giờ giao | IN-01 |
| Thanh toán | assumption: team nghi bước này làm khách ngại cam kết, chưa insight nào nói |
| Xác nhận đã thanh toán | IN-01 |
| Chờ xác nhận đơn | IN-03 |
| Không thể huỷ hoặc sửa đơn đã thanh toán | IN-02, đáy cảm xúc |

**Khi chưa có research nào.** Bạn có thể quay lại một lần dùng sản phẩm thật rồi nhờ AI dựng journey hiện tại từ bản ghi đó ([ví dụ](../assets/journey-current-from-recording.webp)). Bản ghi chỉ cho thấy người dùng nhìn gì và bấm gì, nên cảm xúc và mong đợi vẫn là assumed cho đến khi có insight ID từ phỏng vấn.

**Nguyên tắc: chưa có insight thì ghi assumption.** Ô assumption không làm journey xấu đi, giấu nó mới làm cả team tưởng đó là sự thật. Đếm tỷ lệ ô assumption, nếu cao thì quay lại phỏng vấn thay vì điền cho đẹp.

**Bốn lỗi khi AI vẽ journey map.**

1. Điền ô cho đẹp: ô không có insight thì ghi assumption.
2. User group chung chung: đưa persona và insight của bạn vào, rồi tìm chi tiết kéo về Mỹ (suy luận từ nghiên cứu persona, chưa đo riêng).
3. Đường cảm xúc trơn: hỏi insight nào nằm ở điểm thấp nhất.
4. Pain không có insight ID: thêm ID, không có thì xoá hoặc ghi assumption.

**Từ map đến opportunity.** Tìm điểm thấp nhất và các pain quanh nó, viết lại pain thành user need (không phải tính năng), rồi đặt dưới root outcome trong cây opportunity, kèm insight ID. Ở Delivery App, bước huỷ đơn không hiện hạn chót huỷ (IN-02), nên user need là khách cần biết còn huỷ được đến khi nào.

### 4.1 cách dùng AI 3: Dựng map không cần persona, rồi so

Nhờ AI dựng journey map hai lần, một lần chỉ từ insight, một lần thêm persona nháp. Ô không có insight ghi đúng chữ `assumption`. Trên bộ mẫu, hai bản gần giống nhau (4 và 5 ô `assumption`), và cả hai đều gắn cảm xúc vào IN-05 và IN-01 dù hai insight này không nói thẳng cảm xúc. Khi so, tìm ô chỉ có ở một bản, và ô có insight ID nhưng insight không nói điều ô ghi.

**Mức cơ sở: chưa có cơ sở.** Không tìm thấy nghiên cứu đo journey map do AI dựng, chỉ có bài practitioner nói đó là giả thuyết, không phải kết quả ([Renascence](https://www.renascence.io/journal/ai-journey-map-generators-what-they-fix-and-what-they-dont)).

### 4.2 Tìm ô thiếu insight (bước thêm, không phải cách dùng AI trên lớp)

Bước này làm ở nhà (practice), không có slide riêng trên lớp; nó chính là bước "tìm ô trống" của quy trình trên.

Đưa AI journey map nháp và các insight, nhờ nó (1) liệt kê ô không có insight, hoặc có ID nhưng insight không nói điều ô ghi, (2) đếm tỷ lệ, (3) đề xuất câu hỏi phỏng vấn mở về hành vi quá khứ cho từng ô thiếu. Trên bộ mẫu, AI tìm ra bốn ô lệch căn cứ và năm ô trống. Hai cách đếm cho hai con số (4/10 hoặc 9/15), nên chọn một cách và dùng nhất quán. Ô sát ranh giới, bạn có thể đọc chặt hơn AI.

**Mức cơ sở: chưa có cơ sở.** Dùng chỗ suy đoán để sinh câu hỏi phỏng vấn là cách làm của khoá.

### 4.3 cách dùng AI 4: Soát đường cảm xúc

Với mỗi ô cảm xúc, nhờ AI tìm một đến hai note cho thấy cảm xúc đó (và note đi ngược nếu có), kèm quote nguyên văn, rồi chạy chương trình kiểm quote. Trên bộ mẫu, bốn dòng AI trả về đều ủng hộ, và hai giai đoạn chỉ có một note. Chương trình chỉ chứng minh quote có thật, còn nhãn đúng hay sai là việc bạn đọc.

**Mức cơ sở: có nguyên lý đỡ, ở phần cảnh báo.** Một nghiên cứu gắn sentiment trên dữ liệu y tế thấy AI và người chỉ khớp ở mức vừa (khoảng 0,5), và AI hay gắn theo chữ hơn là theo ý ([JMIR 2026](https://www.jmir.org/2026/1/e98374/PDF)).

---

## 5. Opportunity and design challenge

| | |
|---|---|
| **What** | Opportunity map là một cây: gốc là outcome hoặc problem statement, các nhánh là opportunity. Mỗi opportunity là một nhu cầu hoặc khó khăn, viết như vấn đề chứ không phải tính năng, truy được về insight |
| **Why** | Cả team thấy mọi thứ có thể giải và vì sao chọn nhánh này. Chọn từ nhu cầu trước khi nghĩ ý tưởng |
| **When** | Sau journey map (từ các pain point), trước design challenge. Ý tưởng gắn vào cây ở Lesson 4. Không dùng làm danh sách việc cần làm |
| **How with AI** | AI viết opportunity theo mẫu "[Người dùng] gặp khó khi [tình huống] vì [lý do]", cấm nhắc tính năng. Bạn kiểm tra: user need hay giải pháp, có insight ID chưa, xếp theo severity, context và reach |
| **AI không làm** | Quyết định opportunity nào đáng giải |

Trong opportunity solution tree, opportunity (user need, pain point, mong muốn) nằm giữa outcome và solution, nên viết sai khung thì mọi tầng sau lệch theo. AI nghiêng về viết tính năng, vì vậy câu kiểm tra quan trọng nhất là "user need hay giải pháp?". Chưa có nghiên cứu độc lập đo chất lượng opportunity do AI đề xuất.

**Xếp opportunity.** Một opportunity chỉ một người gặp nhưng khiến họ bỏ dở task vẫn quan trọng hơn một khó chịu nhỏ nhiều người nhắc. Opportunity được xếp theo severity (hậu quả), context (hoàn cảnh xảy ra) và reach (bao nhiêu người, thuộc nhóm nào), không theo số lần nhắc, và đi kèm một câu nêu mẫu không cho biết điều gì.

**Quy trình làm việc với opportunity.** AI soạn nháp từ insight, bạn chỉnh sửa, rồi AI đối chiếu từng ô với evidence và bạn mở note ID để xác nhận. Khi bản nháp đã chỉnh xong, lưu thành file markdown và đặt vào `hub/artifacts/` (`type: opportunity`).

**Insight, opportunity, design challenge.** Ba thứ này hay bị lẫn. Ở Delivery App:

- **Insight** (đã biết): khách mới tưởng đổi được khung giờ giao sau khi đặt.
- **Opportunity** (cần giải): khách mới gặp khó khi chọn khung giờ giao vì không biết giờ đó là cuối cùng.
- **Design challenge** (team chọn giải): làm sao khách mới biết khung giờ giao là cuối cùng trước khi cam kết (mục 5.3).

Thêm popup nhắc khung giờ giao mới chỉ là một solution, để dành cho Lesson 4. Nhảy thẳng từ insight sang solution là chỗ team hay bỏ lỡ nhu cầu thật.

**Năm bước dựng opportunity map.** Mỗi opportunity truy về ít nhất một insight. Không có insight nguồn thì ghi rõ là assumption. Cây dừng ở opportunity, còn ý tưởng thuộc Lesson 4.

1. **Chọn gốc.** Gốc là outcome (hành vi team muốn thấy, lấy từ mục tiêu business, ví dụ "nhiều khách mới đặt lại sau đơn đầu tiên") hoặc problem statement khi chưa có outcome rõ, ví dụ "khách mới không biết khung giờ giao đã chốt cho đến khi quá muộn". Metric ("tăng tần suất đặt đơn 15%") hay câu không kiểm chứng được ("cải thiện trải nghiệm giao hàng") không làm gốc được. Kiểm tra: nếu gốc xảy ra, con số kinh doanh có nhích không? Nếu không, ghi vào map.
2. **Liệt kê opportunity** từ phía người dùng theo mẫu "[Người dùng] gặp khó khi [tình huống] vì [lý do]". Mong muốn của business cũng tính nếu cả team cam kết, chưa có số liệu thì ghi assumption. Câu có động từ làm ra một thứ (thêm, xây, làm lại) là giải pháp, hãy viết lại thành nhu cầu. Kể được ba cách khác nhau để thoả một dòng thì dòng đó là user need.
3. **Dựng cây.** Gom thành nhánh lớn và nhánh nhỏ. Dòng không nối được lên gốc thì nằm sai chỗ hoặc gốc chưa đủ rộng, hãy ghi lại thay vì bỏ.
4. **Reframe** nhánh mạnh nhất bằng ba câu hỏi: question the objective (mục tiêu này của ai, nếu sai thì sao), positive exceptions (ai đã thành công và khác ở đâu), what's missing (khung này bỏ ngoài điều gì). Ghi số insight bên cạnh, vì một nguồn đủ để sinh reframe nhưng chưa đủ để đặt cược.
5. **Chấm và chọn** theo bốn yếu tố: sizing, importance, company fit, market position. Chưa chấm effort khi chưa có cách làm. Lúc trình bày dùng impact và effort. Thứ tự vẫn theo severity, context và reach. Opportunity bị loại thì ghi kèm lý do để xem lại khi evidence đổi.

### 5.1 cách dùng AI 5: Bắt câu dạng giải pháp

Đưa AI danh sách opportunity nháp và các insight, nhờ nó gắn nhãn nhu cầu hoặc tính năng, viết lại dòng tính năng thành user need theo mẫu trên, và nêu insight ID hoặc `assumption`. Trên bộ mẫu, AI gắn nhãn đúng cả năm dòng và ghi `assumption` cho dòng thông báo trễ vì không insight nào nói khách thiếu thông báo. Bạn kiểm tra bản viết lại có đổi nghĩa không.

**Mức cơ sở: có nguyên lý đỡ (practitioner).** Opportunity solution tree của Teresa Torres tách opportunity khỏi solution ([Product Talk](https://www.producttalk.org/glossary-discovery-opportunity-solution-tree/), nguồn thứ cấp, chưa đọc sách gốc). Nhờ AI bắt câu dạng giải pháp là cách làm của khoá.

### 5.2 cách dùng AI 6: Thử ba giải pháp

Với một user need, nhờ AI đề xuất ba giải pháp khác nhau về bản chất, nêu assumption mà mỗi giải pháp thêm vào, rồi trả lời: bỏ cả ba thì need còn đúng không? Trên bộ mẫu, AI đưa ba giải pháp thật sự khác nhau, kết luận need vẫn đúng, và chỉ ra rằng cách viết need đang ngầm gợi giải pháp đầu tiên. Đây là phép thử need có đứng độc lập không, chưa phải bước chọn giải pháp.

**Mức cơ sở: có nguyên lý đỡ, ở phần cảnh báo.** Một nghiên cứu 36 người thấy ý tưởng do AI gợi ý giống nhau hơn giữa các người dùng ([Anderson và cộng sự, 2024](https://arxiv.org/html/2402.01536v2)). Phép thử "bỏ giải pháp thì need còn đúng không" là cách làm của khoá.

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

**Problem brief** gồm outcome, design challenge, opportunity đã xếp hạng và trạng thái đồng ý. Mỗi challenge có ID (`DC-1`) và ghi opportunity nó phục vụ. Brief có hai dạng cùng nội dung: `problem-brief.md` và trang `problem-brief.html` trong hub, trang này có thêm chỗ cho hypothesis, success metric và principle check ở các buổi sau. Template hub chưa có chỗ cho design challenge, nên bạn ghi ngay dưới outcome. Xem [problem brief mẫu](../../../assets/starter-files/course-case/problem-brief-example.md) (chương trình soạn, chưa review) và [method card Set design challenges](../../../assets/method-cards/02-define/05-set-design-challenges.md). Giữ bản nháp của AI tách khỏi bản đã thống nhất.

**Mức cơ sở: chưa có cơ sở.** Chưa tìm thấy nguồn đo việc AI soạn design challenge, và cách làm này chưa thử với lớp thật.

---

## 6. Four questions about AI in research

Bốn câu hỏi còn lại khi dùng AI cho research: đưa gì cho lead, tiết kiệm bao nhiêu thời gian, khi nào không dùng AI, và dùng công cụ nào.

### 6.1 What goes in front of the lead

Một trang gồm:

1. Quyết định mà insight phục vụ.
2. Insight, do bạn viết.
3. Evidence: bao nhiêu người, bao nhiêu evidence notes, các insight ID và note ID.
4. Điều dữ liệu không cho biết.
5. Ý kiến trái chiều đã giữ lại.
6. AI đã làm gì, bạn đã kiểm tra gì, và số lỗi đã đếm.
7. Việc tiếp theo đề xuất.

Hướng dẫn thực hành khuyên nêu method và cỡ mẫu từ đầu, tập trung 3 đến 5 insight và không ngụ ý chắc chắn thống kê. Danh sách này là đề xuất của chương trình, chưa có nguồn cho thấy lead muốn đọc nó.

### 6.2 How much time does it save

Một nghiên cứu năm 2024 (JMIR AI, 40 tin nhắn SMS) đo phân tích theme mất khoảng 20 phút với AI so với khoảng 567 phút của người. Theme của AI khớp 71% (5 trên 7) theme của người ở cách quy nạp, 50 đến 58% ở cách diễn dịch, còn đồng thuận khi gắn code chỉ 36 đến 47%. Dữ liệu ngắn và mô hình đời 2024, nên đừng suy sang bộ phỏng vấn dài. Trong bảng task của chương trình, việc loại soạn nháp và kiểm tra tiết kiệm khoảng 25 đến 55% khi đã tính bước kiểm tra.

Chưa có nguồn đo cả quy trình của designer (suy luận), nên bạn tự bấm giờ từng bước và so với cách làm tay.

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

Chưa có đánh giá độc lập so sánh độ chính xác giữa các công cụ phân tích định tính. Vì vậy khoá chọn "AI chat tool đã được công ty cho phép" theo năm tiêu chí:

1. **Dữ liệu:** có huấn luyện trên dữ liệu không, tắt được không; lưu bao lâu; xoá có tới bản sao lưu; có hợp đồng xử lý dữ liệu; có chế độ chạy trên máy.
2. **Truy được nguồn:** mỗi output dẫn về insight ID, note ID hoặc mốc thời gian, để kiểm tra từng dòng.
3. **Nói được unknown:** từ chối khi dữ liệu thiếu.
4. **Được công ty cho phép** và có người chịu trách nhiệm.
5. **Xuất được dữ liệu**, để insight không bị khoá trong công cụ và nối được với insight hub.

---

## 7. Worked example: Delivery App

### 7.1 The data

Delivery App là project mẫu hư cấu (cùng project với Lesson 2): nhiều khách mới không đặt lại sau đơn đầu tiên, team tin giá là lý do chính và chưa có research. File `insight-set.md` có chín insight (IN-01 đến IN-09): sáu từ phỏng vấn, một từ scope, hai là assumption. Insight viết bằng tiếng Anh, persona, journey map và opportunity viết tiếng Việt cũng được, miễn mọi ID dẫn vào đều có thật.

Ví dụ xuyên suốt là persona khách mới ở đơn đầu tiên, journey từ chọn khung giờ giao đến huỷ đơn và opportunity về khung giờ giao. `persona-ai-draft.md` là persona do AI sinh với sáu dòng, bạn thử tìm dòng nào không có căn cứ.

### 7.2 Bộ evidence notes cho synthesis

10 note mẫu (`RET-01` đến `RET-10`) nằm trong `evidence/` của course case, viết từ `raw/I01.txt` và `raw/I02.txt`. Mọi note ID bạn dẫn phải có thật và khớp note gốc.

Bộ này có sẵn các điểm để bạn tự phát hiện:

- Một chủ đề ít note và các note nói ngược chiều nhau (giá: RET-08, RET-09, RET-10).
- Một chủ đề chỉ có một note (số lượng nhà hàng: RET-04).
- Hai người đều lịch sự, nên bộ này thiếu tiếng nói gay gắt của review hay forum.
- Chỉ có một loại nguồn (phỏng vấn), nên không insight nào có thể dựa trên nhiều loại nguồn.

Blind synthesis ở mục 1.1 chạy trên bộ này.

---

## Appendix. Package into agents

Ngoài 90 phút của buổi học. Khi một quy trình đã chạy ít nhất hai lần trên hai input khác nhau, và phần bạn kiểm tra đã được ghi rõ, bạn có thể package nó:

1. Viết quy trình thành skill: ai làm (bạn hay AI), input, output, check nào phải qua.
2. Biến skill thành một agent: một bộ instruction dùng lại được, gắn với bộ principles làm chuẩn.
3. Đóng góp agent và file output vào One shared brain của project, cùng insight đã kiểm tra, để buổi sau dùng lại.

Package sớm quá thì package cả lỗi. Agent không thay bước Challenge và bước kiểm tra insight.

**AI chạy xuyên cả bốn bước** (synthesis, persona, journey map, opportunity). Mỗi output là một file markdown, mỗi dòng mang insight ID, còn bạn đối chiếu, ghi assumption và chọn. Tag trong hub lấy từ một danh sách cố định như `tags.md` để bộ lọc không hỏng.

---

## Giới hạn của bài học

- Evidence về AI đến từ nghiên cứu nhỏ ở lĩnh vực khác, nhiều nguồn mới đọc tóm tắt. Áp vào phỏng vấn UX tiếng Việt là suy luận, chưa có số đo.
- Chưa có nghiên cứu đo journey map, opportunity và design challenge do AI soạn.
- Quy trình của buổi do chương trình thiết kế, chưa thử với lớp thật.
- Dữ liệu Delivery App là hư cấu.

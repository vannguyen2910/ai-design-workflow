---
type: "synthesis"
title: "Research report: khách mới và đơn đầu tiên"
project: "Delivery App"
stage: "Define"
status: "draft"
research_question: "Vì sao khách mới không đặt lại sau đơn đầu tiên?"
sources: "raw/I01.txt, raw/I02.txt (2 transcript sạch, 2 người)"
---

*Ví dụ do chương trình tạo từ hai transcript sạch I01 và I02. Không có lớp ghi chú trung gian: AI đọc thẳng transcript, mọi quote nguyên văn và kèm một mã quote ngắn như `I-02`. Số tăng dần qua mọi buổi, không chia theo người; bảng chỉ mục ở cuối file cho biết mỗi mã là transcript nào, lượt nào. Chuỗi trong file: quote (I) → theme (T) → insight (IN). File là một research report cho team Product và Design, xếp theo thứ tự người đọc: tóm tắt, mục tiêu và phương pháp, insight, phát hiện chi tiết kèm bằng chứng, recommendations, giới hạn.*

**Hai bước và những gì bên trong:** **Theme** (AI tự group theme từ dữ liệu, rồi bạn validate) → **Insight** (AI viết, AI tự phản biện bằng năm câu Challenge, rồi bạn validate).

## 1. Summary of key insights

- **Dữ liệu này chưa trả lời được câu hỏi nghiên cứu.** Không ai trong hai người là khách đã ngừng đặt (mục 6).
- **Huỷ hoặc đổi đơn là chỗ vướng rõ nhất.** P1 không tìm thấy chỗ huỷ, P2 không biết hạn chót và tưởng đổi được giờ (IN-02a, IN-02b, IN-02c).
- **Chờ khoảng một giờ làm phiền cả hai người** (IN-03).
- **Giá và phí giao bị thấy là cao,** nhưng chưa có gì cho thấy giá chặn việc đặt lại (IN-04).
- **Mức tin cậy thấp đến trung bình:** hai người, và chỉ một người là khách mới.

## 2. Research objectives and methodology

### Research objectives

| Mục | Nội dung |
|---|---|
| Câu hỏi nghiên cứu | Vì sao khách mới không đặt lại sau đơn đầu tiên? |
| Bối cảnh | Business xác nhận tỷ lệ đơn thứ hai trong 30 ngày là 41% (IN-06 trong `insight-set.md`) |
| Mục tiêu | Tìm điều khiến khách mới không đặt lại sau đơn đầu, từ chính lời người dùng |
| File này dùng để | Team Product và Design đọc để thấy chỗ người dùng đau nhất và opportunity nên cân nhắc, rồi tạo ticket hoặc đưa vào Phần 3 (opportunity, design challenge) |

### Methodology

| Mục | Nội dung |
|---|---|
| Dữ liệu | Hai transcript sạch, I01 (P1) và I02 (P2), mỗi cái 16 lượt. Chỉ lời của participant là dữ liệu |
| Người tham gia | P1 là khách mới (đơn đầu tiên). P2 đang ở đơn thứ ba (I-12). Cả hai đều lịch sự |
| Cách phân tích | Hai bước: **Theme** (AI tự group theme từ dữ liệu, rồi bạn validate) → **Insight** (AI viết insight statement, AI tự phản biện bằng năm câu Challenge, rồi bạn validate) |
| Kiểm tra | Mọi quote đã được kiểm bằng chương trình với `raw/`. Chưa có validator người, nên mọi bước đang "chờ validate" |
| Giới hạn | Hai người, một nguồn duy nhất (phỏng vấn). Chưa đủ để kết luận về khách thật |

**Cách file này được làm.** Mỗi lượt do một AI riêng chạy (subagent chỉ nhận input của lượt đó, tiếng Anh): tự group theme, validate theme, viết insight, phản biện. Kết quả của AI được giữ nguyên ý, dịch sang tiếng Việt. Ví dụ này chạy phần phản biện (Challenge) thành một lượt riêng để thấy rõ nó làm gì. Khi làm nhanh, bạn gộp nó vào cùng lượt với phần viết insight. Người đóng vai **validator**: ở mỗi bước có hộp "Validator" ghi những điều cần duyệt. Chưa có người validate thật, nên mọi bước đang "chờ validate". Mọi quote đã được kiểm bằng chương trình với `raw/`.

## 3. Insight list

Các insight sau khi Challenge và validate:

| Insight | Insight statement | Mã quote | Mức mạnh |
|---|---|---|---|
| IN-02a | Người muốn huỷ đơn khi kế hoạch thay đổi cần tìm thấy chỗ huỷ, để không phải nhắn hỗ trợ | I-03, I-11 | Thấp đến trung bình (hai người, một khách mới và một khách đơn thứ ba) |
| IN-02b | Người đặt đơn cần biết giờ giao bị khoá sau khi đặt, để không chọn giờ với giả định sai | I-10 | Thấp (một người) |
| IN-02c | Người muốn huỷ đơn cần biết hạn chót huỷ trước khi bị tính tiền, để không mất tiền cho đơn không còn cần | I-11, I-04 | Thấp |
| IN-03 | Người đặt món cần món đến gần ước tính, để không phải chờ cả giờ cho bữa tối | I-05, I-13 | Thấp đến trung bình |
| IN-04 | Người đặt món cần thấy giá và phí giao xứng với món, để thấy đáng tiền so với tự đến lấy. Chưa có gì cho thấy giá chặn việc đặt lại: một người vẫn đặt, một người xếp chờ trên giá | I-08, I-15 | Thấp |

**Để riêng, chưa thành insight:** chọn khung giờ vội (I-02, I-07 và cảnh báo I-14): một khách mới, P1 nói sẽ đặt lại.

## 4. Detailed findings and evidence

Phần này giữ toàn bộ chuỗi từ quote đến theme và insight, để mở ra là kiểm lại được từng bước.

### 4.1 Theme · AI nhóm rồi bạn validate

#### Bước 1a · AI tự group theme từ dữ liệu (chưa sửa)

AI chỉ nhận hai transcript và câu hỏi nghiên cứu, nhóm theo nội dung trước khi đặt tên. Chỉ lượt của participant là dữ liệu.

| Theme (AI đặt) | Mã quote | Người |
|---|---|---|
| Khung giờ giao: chọn mà thiếu thông tin rõ | I-02, I-07, I-10, I-14 | P1, P2 |
| Huỷ hoặc đổi đơn: khó tìm, đã quá muộn | I-03, I-04, I-11 | P1, P2 |
| Thời gian chờ dài hơn mong đợi | I-05, I-13 | P1, P2 |
| Giá và phí giao | I-08, I-15, nửa sau của I-13 | P1, P2 |

**Chưa vào theme nào (AI):** I-01 và I-09 (chỉ là bối cảnh), I-06 (lời khen số lượng nhà hàng, một người), I-12 (không chắc đơn đã vào, một người).

#### Bước 1b · Validate theme

Phần này là cách bạn validate bước Theme. Ví dụ chạy nó thành một lượt AI riêng: AI nhận hai transcript và bảng ở bước 1a, soát từng nhóm bằng ba câu hỏi: có lượt của ít nhất hai người không, là pattern hay chỉ là nhãn chủ đề, có lượt nào ghép lệch không. Bạn đồng ý hay sửa.

| Nhóm ở 1a | Quyết định | Lý do (của AI) |
|---|---|---|
| Khung giờ giao | **Chuyển** I-10 ra, thu hẹp và đổi tên | I-10 nói về giờ bị khoá nên hợp với nhóm huỷ hoặc đổi đơn. Phần còn lại (I-02, I-07, I-14) mỏng: I-14 chỉ nói "a warning about the time slot" |
| Huỷ hoặc đổi đơn | **Giữ**, chuyển I-10 vào | Cả hai nói huỷ hoặc đổi bị giới hạn bởi một hạn chót hay một khoá mà họ chỉ biết khi thử |
| Thời gian chờ | **Giữ**, đổi tên (bỏ "hơn mong đợi") | Cả hai nói chờ khoảng một giờ là vấn đề. Chỉ P1 so với ước tính. Nửa sau I-13 ở lại đây vì nó xếp chờ trên giá |
| Giá và phí giao | **Giữ**, thu hẹp, đánh dấu yếu | Cả hai nói giá cao nhưng tác động khác nhau: P1 vẫn đặt, P2 nói "too pricey". Gần như nhãn chủ đề |

**Theme sau khi validate:**

| Theme | Điều nó gom lại | Mã quote | Người |
|---|---|---|---|
| T-01 · Chọn khung giờ cần cẩn thận (mỏng) | Chọn giờ lúc đặt có hậu quả, và người ta nói phải cẩn thận hoặc cảnh báo về nó | I-02, I-07, I-14 | P1, P2 (P2 chỉ qua I-14) |
| T-02 · Huỷ hoặc đổi khó tìm, bị giới hạn bởi hạn chót hoặc khoá | Không thấy cách huỷ, bị nói đã quá muộn, tưởng đổi được giờ mà bị khoá | I-03, I-04, I-10, I-11 | P1, P2 |
| T-03 · Chờ khoảng một giờ là vấn đề | Chờ lâu làm phiền, P1 so với ước tính 30 phút | I-05, I-13 | P1, P2 |
| T-04 · Giá và phí giao bị thấy là cao | Cả hai nói cao, nhưng P1 vẫn đặt, P2 than phiền | I-08, I-15 | P1, P2 |

**Chưa vào theme nào:** I-01, I-09 (bối cảnh), I-06 (lời khen, một người), I-12 (một người, không chắc đơn đã vào). AI không đề xuất lượt nào trong bốn lượt này vào theme.

> **Validator (người duyệt):**
> - I-10 có nên nằm trong T-02 (giờ bị khoá) hay T-01 (chọn giờ với giả định sai)? AI chuyển vào T-02. Xác nhận hoặc chuyển lại.
> - T-01 chỉ có P2 qua một lượt rất ngắn (I-14). Giữ như theme yếu, hay bỏ?
> - I-12 cho thấy P2 đã ở đơn thứ ba. Điều này không đổi theme, nhưng sẽ đổi cách đọc "khách mới" ở bước Insight.
> - Có người tham gia nào không xuất hiện trong theme nào không? Ở đây cả hai đều có mặt.
> - Trạng thái: **chờ validate**.

### 4.2 Insight · AI viết insight statement

**Insight statement là gì.** Một câu viết theo mẫu "[người dùng] cần [nhu cầu] để [mục tiêu]", tức mẫu user need statement của NN/g (https://www.nngroup.com/articles/user-need-statements/). Nhu cầu là điều người dùng cần, chưa phải giải pháp hay tính năng. Mục tiêu gắn với hy vọng, nỗi lo hoặc động cơ của họ, và là điều rút ra từ dữ liệu. **Vì sao AI nên viết theo mẫu:** mỗi ô là một chỗ để kiểm với transcript, nên ô nào AI điền mà không có quote nào làm căn cứ thì bạn thấy ngay; viết tự do thì câu trơn tru nhưng che mất ô còn thiếu; và mọi insight cùng một mẫu thì dễ so sánh và gộp trong hub. Đây là suy luận của chương trình, chưa phải kết quả đo, và mẫu chỉ giúp diễn đạt: điền máy móc vẫn ra câu đúng ngữ pháp mà không có diễn giải nào đứng sau.

#### Bước 2a · AI viết insight

AI nhận hai transcript và bốn theme đã validate, viết một **insight statement** cho mỗi theme, theo mẫu "[người dùng] cần [nhu cầu] để [mục tiêu]". Số người nói và mức mạnh nằm ở dòng riêng, không nằm trong câu. Mọi quote copy nguyên văn.

#### IN-01 · từ T-01

**Insight statement (bản AI):** Khách mới đặt bữa trưa cần chọn đúng khung giờ giao, để có mặt nhận món.

**Mức mạnh (AI):** thấp đến trung bình. 3 lượt, 2 người.

| Mã quote | Quote nguyên văn | Đỡ ý nào |
|---|---|---|
| I-02 | "I ordered at lunch and just tapped the first time slot it showed. I did not think about whether I would be at my desk. It arrived when I was in a meeting and I felt silly." | Chọn giờ mà không kiểm tra, món đến lúc đang họp |
| I-07 | "Probably, but I would pick the time very carefully now." | Cần cẩn thận khi chọn giờ |
| I-14 | "To a colleague, yes, with a warning about the time slot." | P2 coi khung giờ là điều cần cảnh báo (đỡ mỏng) |

**Nguồn này không cho biết (AI):** vấn đề khung giờ có phải lý do ngừng đặt không. Trải nghiệm xấu của P2 về khung giờ là gì. Lỗi chọn giờ phổ biến cỡ nào ngoài hai người này.

#### IN-02 · từ T-02

**Insight statement (bản AI):** Khách mới vừa đổi kế hoạch cần biết cách huỷ hoặc đổi đơn và hạn chót của nó, để không bị tính tiền cho đơn họ không còn cần.

**Mức mạnh (AI):** trung bình. 4 lượt, 2 người.

| Mã quote | Quote nguyên văn | Đỡ ý nào |
|---|---|---|
| I-03 | "I wanted to cancel because my plans changed. I went through the whole order screen and could not find it. Eventually I messaged support." | Kế hoạch đổi, không tìm thấy chỗ huỷ, phải liên hệ hỗ trợ |
| I-04 | "Support was polite. They said it was too late to change it anyway." | Có một giới hạn thời gian khi P1 hỏi |
| I-10 | "When I picked the delivery time, I assumed I could change it later like in other apps. I only learned it was locked when I tried." | Tưởng đổi được giờ, chỉ biết bị khoá khi thử |
| I-11 | "I thought cancelling would be easy. It is not obvious. I would rather the app told me the deadline before it charges me." | Huỷ không rõ ràng, muốn biết hạn chót trước khi bị tính tiền |

**Nguồn này không cho biết (AI):** nút huỷ có tồn tại nhưng bị ẩn, hay không tồn tại. Ai có thật sự bị tính tiền cho đơn không muốn. Vấn đề này có ảnh hưởng đến đặt lại không.

#### IN-03 · từ T-03

**Insight statement (bản AI):** Khách mới cần món đến gần ước tính, để không phải chờ cả giờ rồi tự trách mình.

**Mức mạnh (AI):** trung bình. 2 lượt, 2 người.

| Mã quote | Quote nguyên văn | Đỡ ý nào |
|---|---|---|
| I-05 | "The estimate said 30 minutes and I was still waiting at 60. I felt like I had done something wrong." | Ước tính 30 phút, chờ 60, P1 tự trách |
| I-13 | "Honestly, the waiting time bothered me more than the price. After a long day I do not want to wait an hour for dinner." | Không muốn chờ một giờ cho bữa tối |

**Nguồn này không cho biết (AI):** chờ lâu là thường hay chỉ một lần. Chờ lâu có làm ai ngừng đặt không. Vì sao chờ lâu (nhà hàng, shipper hay khung giờ).

#### IN-04 · từ T-04

**Insight statement (bản AI):** Khách mới cần thấy giá và phí giao xứng với món, để thấy đáng tiền so với tự đến lấy.

**Mức mạnh (AI):** thấp đến trung bình. 2 lượt, 2 người, phản ứng khác nhau.

| Mã quote | Quote nguyên văn | Đỡ ý nào |
|---|---|---|
| I-08 | "A bit expensive with the delivery fee, but the food is good so I keep ordering." | P1 thấy phí hơi cao nhưng vẫn đặt vì món ngon |
| I-15 | "Too pricey for what it is. I can pick up the same meal for half at the restaurant." | P2 so với việc tự đến lấy |

**Nguồn này không cho biết (AI):** giá có làm ai ngừng đặt không. Phần nào của giá là phí giao. Con số "một nửa" của P2 có đúng không.

### 4.3 Challenge · AI tự phản biện

AI nhận hai transcript (dùng tất cả lượt của participant, không chỉ lượt được trích) và bốn insight ở bước 2a, trả lời năm câu: (1) nói quá dữ liệu ở đâu, (2) lượt nào có thể dẫn sai, (3) cách giải thích khác, (4) dữ liệu bị bỏ sót hoặc mâu thuẫn, (5) dữ liệu mới nào sẽ bác bỏ.

| | IN-01 (khung giờ) | IN-02 (huỷ hoặc đổi) | IN-03 (chờ lâu) | IN-04 (giá) |
|---|---|---|---|---|
| 1. Nói quá ở đâu | "Khách mới" chỉ có P1; P2 không phải khách mới (I-12, đơn thứ ba). "Quyết định họ có ở đó không" là một sự việc của P1 (I-02), không phải pattern | Ô người dùng ghi "khách mới" nhưng P2 đang ở đơn thứ ba. "Hạn chót" chỉ P2 nói (I-11). P1 chỉ nói "too late" (I-04) | Ô người dùng ghi "khách mới" nhưng P2 không phải. "Chờ khoảng một giờ" là ca đo được của P1 (30 so với 60), còn P2 nói "an hour" như một điều không muốn | Hai mức khác nhau gộp một: P1 nhẹ ("a bit expensive"), P2 mạnh ("too pricey"). Hai phép so sánh, mỗi phép một người |
| 2. Lượt dẫn sai | I-14 là lời giới thiệu có cảnh báo, không nói cảnh báo về gì. Đọc thành "chọn giờ cẩn thận" là suy ra. I-07 cho thấy P1 định đặt lại | I-10 nói giờ bị khoá, không phải huỷ. "Too late" là lời của hỗ trợ, không phải hạn chót hiển thị. Ba chuyện (khó tìm, hạn chót, khoá giờ) bị gộp thành một nhu cầu | I-05 nói tự trách và ước tính sai, chưa chắc là "đến gần giờ mong đợi". I-13 không nêu giờ mong đợi nào | I-08 nói "keep ordering", ngược với tín hiệu bỏ đi. I-15 chỉ so với tự đến lấy |
| 3. Cách giải thích khác | App chỉ hiện một khung giờ nên P1 bấm theo; có thể là thiếu gợi ý chứ không phải thiếu cẩn thận | P1 đổi kế hoạch có thể là chuyện một lần. P2 có thể sốc vì bị tính tiền chứ không phải thiếu ghi chú hạn chót | Có thể chỉ một lần giao tệ. P1 tự trách có thể do chuyện họp, không do chờ | Giá của P2 có thể là quan điểm chung về giao hàng so với tự đến lấy. P1 bù bằng món ngon |
| 4. Bị bỏ sót hoặc mâu thuẫn | I-06, I-07 (P1 thích và sẽ đặt lại). I-12 (không có thông báo xác nhận đơn đầu) chưa được dùng | I-12 là một nhu cầu khác (xác nhận đơn). I-13 là phàn nàn lớn hơn của P2 | I-12 cũng là một nguồn "chờ". I-14 cho thấy P2 vẫn giới thiệu app dù chờ | I-13: với P2 chờ nặng hơn giá. I-06, I-08 và I-14 cho thấy mặt tích cực |
| 5. Dữ liệu sẽ bác bỏ | Khách chọn giờ cẩn thận mà vẫn không đặt lại. Khách đã bỏ đi mà chưa từng gặp vấn đề giờ | Khách đã bỏ đi mà chưa từng thử huỷ hoặc đổi. Tỷ lệ đặt lại của người huỷ được so với người không huỷ được | Log giao hàng: đơn trễ so với đơn đúng giờ có tỷ lệ đặt lại như nhau thì sai | Khách đã bỏ đi nói giá ổn. Tỷ lệ đặt lại theo mức phí |

**Kết quả cho từng insight (AI):**

| Insight | Kết quả | Lý do |
|---|---|---|
| IN-01 | **Bỏ** (hoặc tách phần "cảnh báo của P2") | Chỉ một khách mới ủng hộ, I-07 cho thấy P1 định đặt lại, và I-14 không nói cảnh báo về gì |
| IN-02 | **Tách** | Khó tìm chỗ huỷ (I-03, I-11), giờ bị khoá mà tưởng đổi được (I-10), và hạn chót chưa được nói rõ (I-11, I-04) là ba nhu cầu khác nhau |
| IN-03 | **Hạ mức** | Đây là tín hiệu xuyên người rõ nhất (I-05, I-13), nhưng P2 không phải khách mới, "một giờ" của P2 chỉ là điều không muốn, và câu chữ hẹp hơn cả hai quote |
| IN-04 | **Hạ mức xuống thấp** | Giá là phàn nàn thật với P2 (I-15), nhẹ với P1 (I-08), nhưng P1 vẫn đặt và P2 xếp chờ trên giá. Không có gì cho thấy giá chặn việc đặt lại |

**Điều làm AI đổi ý:** I-12 cho thấy P2 đang ở đơn thứ ba, nên ô người dùng "khách mới" sai ở IN-02, IN-03, IN-04: chỉ P1 là khách mới. I-07 và I-08 cho thấy P1 sẽ và vẫn đặt lại, mâu thuẫn với mọi cách đọc IN-01 hay IN-04 như một lý do không đặt lại. I-13 cho thấy P2 xếp chờ trên giá. I-10 và I-11 là hai phàn nàn khác nhau, nên cần tách IN-02.

**Ý kiến trái chiều giữ lại:** I-13 (chờ làm phiền P2 hơn giá), I-12 (đơn đầu không có thông báo, không insight nào bao phủ), I-06 và I-07 (P1 thích số lượng nhà hàng và sẽ đặt lại), I-14 (P2 vẫn giới thiệu app), I-08 so với I-15 (hai người nói giá cao ở mức khác nhau, không lấy trung bình).

> **Validator (người duyệt):**
> - Có đồng ý với kết quả bỏ, tách và hạ mức ở mục 4.3 không? Đặc biệt: bỏ IN-01 hay giữ như một ghi chú riêng.
> - Chú ý ô người dùng "khách mới" ở bản AI bước 2a: P2 không phải khách mới, và Challenge bắt đúng lỗi này nhờ đọc lại cả transcript.
> - Mở I-12 và I-07 trong transcript để tự kiểm hai điều Challenge dựa vào.
> - Trạng thái: **chờ validate**.

## 5. Recommendations

Đây là đề xuất để team cân nhắc, chưa phải quyết định. Phần 3 sẽ chấm và chọn.

**Chỗ người dùng đau nhất** (xếp theo dữ liệu hiện có):

| # | Chỗ đau | Insight | Mức tin cậy |
|---|---|---|---|
| 1 | Muốn huỷ hoặc đổi đơn nhưng không tìm thấy chỗ huỷ, và không biết hạn chót trước khi bị tính tiền | IN-02a, IN-02c | Thấp đến trung bình (hai người) |
| 2 | Tưởng giờ giao đổi được sau khi đặt, đến lúc thử mới biết bị khoá | IN-02b | Thấp (một người) |
| 3 | Chờ khoảng một giờ cho bữa tối, lâu hơn ước tính | IN-03 | Thấp đến trung bình |

Giá và phí giao (IN-04) chưa xếp vào đây, vì chưa có gì cho thấy giá chặn việc đặt lại.

**Opportunity nên cân nhắc** (viết thành nhu cầu, chưa phải tính năng):

- **O1:** Người vừa đổi kế hoạch gặp khó khi huỷ hoặc đổi đơn vì không thấy chỗ huỷ và không biết hạn chót (IN-02a, IN-02c).
- **O2:** Người đặt đơn gặp khó khi chọn khung giờ vì tưởng đổi được sau khi đặt (IN-02b).
- **O3:** Người đặt món gặp khó khi chờ lâu vì thời gian giao thực tế lệch ước tính (IN-03).

**Nên research thêm trước khi quyết:**

- Phỏng vấn người đã ngừng đặt: dữ liệu này chưa có ai.
- Xem số liệu (log huỷ đơn, thời gian giao thật) để biết vấn đề phổ biến cỡ nào.
- Hỏi thêm về đơn đầu tiên: người dùng có chắc đơn đã vào không (I-12), chưa insight nào bao phủ.

> Vì mọi insight đều ở mức thấp đến trung bình, đây là đề xuất để team thảo luận, không phải kết luận.

## 6. Limitations

**Dữ liệu này không kết luận được:**

- Vì sao khách mới không đặt lại: không ai là khách đã ngừng đặt. P1 nói "I keep ordering" và P2 đang ở đơn thứ ba. Bộ dữ liệu không có người bỏ đi.
- Vấn đề nào phổ biến cỡ nào: hai người không cho tần suất, và chỉ một người là khách mới.
- Vấn đề nào quan trọng nhất cho việc đặt lại: không có dữ liệu kết quả (đặt lại hay không) để so.
- Trải nghiệm đơn đầu của khách đơn thứ ba: P2 chỉ nhắc đơn đầu thoáng qua (I-12).
- Thời gian giao, phí và giá lấy tại quán thật: tất cả là lời người nói.

**Đi tiếp:** insight đã validate được lưu vào insight hub, và opportunity ở mục 5 là đầu vào cho Phần 3 (opportunity map, design challenge), nơi team chấm và chọn việc đáng giải.

## Appendix · Chỉ mục quote

| Mã quote | Transcript, lượt | Người | Nằm ở |
|---|---|---|---|
| I-01 | I01, lượt 02 | P1 | chưa vào theme (bối cảnh) |
| I-02 | I01, lượt 04 | P1 | T-01, để riêng |
| I-03 | I01, lượt 06 | P1 | T-02, IN-02a |
| I-04 | I01, lượt 08 | P1 | T-02, IN-02c |
| I-05 | I01, lượt 10 | P1 | T-03, IN-03 |
| I-06 | I01, lượt 12 | P1 | chưa vào theme (lời khen) |
| I-07 | I01, lượt 14 | P1 | T-01, để riêng |
| I-08 | I01, lượt 16 | P1 | T-04, IN-04 |
| I-09 | I02, lượt 02 | P2 | chưa vào theme (bối cảnh) |
| I-10 | I02, lượt 04 | P2 | T-02, IN-02b |
| I-11 | I02, lượt 06 | P2 | T-02, IN-02a, IN-02c |
| I-12 | I02, lượt 08 | P2 | chưa vào theme (không chắc đơn đã vào) |
| I-13 | I02, lượt 10 | P2 | T-03, IN-03 |
| I-14 | I02, lượt 12 | P2 | T-01, để riêng |
| I-15 | I02, lượt 14 | P2 | T-04, IN-04 |

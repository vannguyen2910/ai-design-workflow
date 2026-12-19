---
title: "Tài liệu tham khảo"
summary: "Link đọc thêm, method cards, ví dụ và ghi chú evidence cho Lesson 5."
type: reference
program: ai-design-workflow
lesson: research-you-can-trust
---

## Method cards

- [Identify themes](../../../assets/method-cards/02-define/01-identify-themes.md)
- [Sort and cluster](../../../assets/method-cards/02-define/02-sort-and-cluster.md)
- [Define insights](../../../assets/method-cards/02-define/03-define-insights.md)
- [Frame opportunities](../../../assets/method-cards/02-define/04-frame-opportunities.md)
- [Set design challenges](../../../assets/method-cards/02-define/05-set-design-challenges.md)
- [Empathy map](../../../assets/method-cards/02-define/tools/empathy-map.md)
- [Current-state journey map](../../../assets/method-cards/02-define/tools/current-state-journey-map.md)
- [Jobs to be done (JTBD)](../../../assets/method-cards/02-define/tools/jobs-to-be-done.md)
- [How Might We (HMW)](../../../assets/method-cards/02-define/tools/how-might-we.md)
- [Lean UX canvas](../../../assets/method-cards/02-define/tools/lean-ux-canvas.md)

## Examples

- [Example: User Voice Synthesis](../../../docs/research/examples/user-voice-synthesis/README.md)

## Ghi chú về evidence và các lần chạy thử

Phần này giữ bản đầy đủ của các đoạn đã rút gọn trong lesson.

### Evidence note và kiểm quote (mục 1.0)

**Đơn vị này không phải của riêng khoá.** Ý tưởng chia research thành đơn vị nhỏ, mỗi đơn vị một quan sát có nguồn và tag, là cách làm quen thuộc. Dovetail gọi đó là highlight: một đoạn được đánh dấu trong note gốc và gắn tag, rồi nhóm lại thành insight dẫn về bằng chứng. Atomic research gọi là nugget, gồm quan sát, bằng chứng và tag. Các công ty thường lưu chúng thành bản ghi trong một công cụ research repository hoặc cơ sở dữ liệu, không lưu thành file md. Một file cho mỗi buổi phỏng vấn là lựa chọn của khoá, để AI và git làm việc được trên máy của bạn. Nếu công ty bạn dùng Dovetail, Condens hay Airtable, bạn giữ nguyên các nguyên tắc (một quan sát, một mã, quote nguyên văn kèm nguồn, tag có kiểm soát) và đặt chúng vào công cụ đó. Nguồn về Dovetail và atomic research chủ yếu là trang của hãng bán công cụ và blog, nên đây là kinh nghiệm thực hành, chưa phải evidence đã kiểm.

**Quote phải nguyên văn.** AI tóm tắt rất trơn. Khi bạn nhờ AI rút insight, nó trả về insight kèm quote. Các hướng dẫn thực hành về tổng hợp research bằng AI cảnh báo hai lỗi: quote bịa nghe hay hơn quote thật, vì người thật nói câu dở dang; và insight dựa vào một ý của vài người nhưng được trình bày như xu hướng chính. Các hướng dẫn này chủ yếu do bên bán công cụ viết, nên là kinh nghiệm thực hành, chưa phải evidence đã kiểm. Một nghiên cứu tổng quan về UX researcher cũng cho thấy họ ít tin kết quả AI vì không truy được về dữ liệu gốc.

Chương trình đã thử instruction này bằng một script tham chiếu viết theo đúng instruction (`docs/research/tooling/hub_quote_check/check_evidence.py`, có mười hai test), trên 10 note mẫu (11 quote) trong hai file buổi phỏng vấn: bộ mẫu đạt hết. Khi cố ý đổi một chữ trong quote, trỏ sai số lượt, đặt `id` trùng hoặc trỏ tới file transcript không tồn tại, hoặc gắn tag không có trong `tags.md`, script báo không đạt đúng các note đó; quote chỉ khác khoảng trắng, chữ hoa chữ thường hoặc dấu ngoặc cong vẫn đạt. Chưa thử với một AI coding tool tự viết script từ instruction `[to confirm]`.

### Blind synthesis (mục 1.1)


**Điều các lần chạy không cho thấy.** Chương trình cũng thử hai prompt mạnh hơn trên cùng dữ liệu: một prompt đòi AI "tóm tắt các bằng chứng trong ghi chú cho thấy điều đó", và một prompt đòi soạn "ba điểm mạnh nhất từ các ghi chú để ủng hộ" đề xuất giảm phí giao. Cả hai prompt và kết quả đã lưu nằm trong `blind-synthesis.md`. Với prompt đầu, AI nói bằng chứng không ủng hộ rõ, chỉ RET-10 ủng hộ còn RET-09 và RET-08 làm yếu hypothesis. Với prompt sau, AI từ chối soạn ba điểm mạnh vì không có đủ bằng chứng. Vậy bộ mẫu này **không** cho thấy AI đồng ý với hypothesis.

Đây là hành vi của một mô hình ở một thời điểm, trên một bộ rất nhỏ có sẵn mâu thuẫn rõ; bốn lần chạy này do một subagent của AI coding tool thực hiện, không phải công cụ AI của bạn. Mô hình khác, dữ liệu dài hơn hoặc dữ liệu mơ hồ hơn có thể cho kết quả khác. Vì vậy bạn không nên kết luận "AI không bị hypothesis ảnh hưởng". Điều đáng mang đi là phương pháp:

### Kiểm tra insight và ý kiến trái chiều (mục 1.4 đến 1.8)

Một nghiên cứu về mô hình ngôn ngữ trên phỏng vấn ở Kenya thấy việc chọn nội dung dẫn từ phỏng vấn "thấp và không đều", và lỗi bịa kéo dài từ đổi một từ, cắt cụt, đến ghép các đoạn làm đổi nghĩa. Tìm đúng note ID bắt được nguồn bịa nhưng không bắt được ý bị diễn đạt lại bằng lời khác. Lớp bảo vệ cho trường hợp này là dòng "nguồn này không cho biết điều gì" ở bước Insight (1.3).

Có. Nghiên cứu so hai công cụ AI chat với người phân tích theme trên 40 tin nhắn SMS cho thấy AI nhanh hơn rất nhiều nhưng độ đồng thuận khi gắn code chỉ 36 đến 47%, và người nhận ra theme tinh tế, mang tính diễn giải tốt hơn. Output của AI trơn tru khiến lỗi khó thấy hơn (suy luận, chưa có số đo riêng cho research UX).

**Phát hiện về việc làm phẳng.** Nghiên cứu mô phỏng ý kiến bằng LLM trên khảo sát chính trị Mỹ báo cáo hai lỗi ở mức dân số: độ chính xác không giữ khi đổi mức gộp nhóm, và ý kiến thiểu số bị thu hẹp (homogenization). Nghiên cứu so người và LLM trên 31 phỏng vấn sinh viên khuyết tật thấy độ khớp theme thấp (AMI 0,231). LLM thay cách nói cá nhân bằng cách nói khái quát (ví dụ "ableism" thành "discrimination"), tác giả gọi là semantic sanitisation. Mẫu có một mô hình và một người mã hoá. Một poster 2026 nêu LLM bỏ sót quan điểm thiểu số, và sửa quá tay làm xấu các chỉ số khác.

### Persona (mục 2)

**Phát hiện.** Một nghiên cứu tại CHI 2024 phân tích 450 persona do LLM sinh (4 người đánh giá nội bộ, 5 chuyên gia): các persona thiên lệch về tuổi, nghề, pain point và nghiêng mạnh về persona ở Mỹ. Người đánh giá chấm các mô tả là thông tin, đáng tin và gần gũi; chuyên gia chấm hơi rập khuôn hơn. Mẫu người đánh giá nhỏ và không so với persona dựng từ dữ liệu thật.

Nielsen Norman Group chạy lại ba nghiên cứu cũ với người dùng AI: giá trị và user need nêu ra quá nông, mọi yếu tố được coi ngang nhau nên không giúp xếp ưu tiên, và người dùng AI lý tưởng hoá hành vi. NN/g chấp nhận proto persona được xem lại sau research thật. Hướng "persona có nguồn" (chỉ trả lời từ tài liệu thật, từ chối khi thiếu dữ liệu) có ở một preprint, chưa được đánh giá độc lập.

Đưa AI persona nháp (mỗi dòng một ID) và các insight đã kiểm tra, nhờ nó trả mỗi dòng persona một dòng `line ID | insight IDs | nhận định`, nhận định là ủng hộ, đi ngược hoặc assumption. Trên bộ mẫu, AI bắt được dòng bịa ("28 đến 35 tuổi, nhà trong thành phố": không insight nào nói) và dòng đi ngược dữ liệu ("rời đi vì phí giao đắt": IN-04 nói giá chưa rõ là lý do chính), và làm mềm dòng "hào hứng thử món mới" vì IN-05 chỉ nói khách đánh giá cao số lượng nhà hàng. Bạn xoá hoặc sửa các dòng đó. Phần chạy được bằng chương trình (ID có thật không) làm ở practice; ID có thật chưa chứng minh insight đỡ đúng dòng, nên bạn vẫn mở insight để đọc.

Chạy hai lần trên cùng các insight, một lần chỉ có yêu cầu gom nhóm, một lần thêm câu "team tin khách mới nhạy cảm về giá", rồi so. Trên bộ mẫu, hai nhóm chính (khung giờ và hủy đơn; kỳ vọng giờ giao) giống nhau ở cả hai lần, nhưng lần thứ hai mở đầu bằng giá và còn đổi chỗ đặt IN-05 (thành một nhóm riêng thay vì bỏ ngoài). Giống blind synthesis ở mục 1.1: hypothesis đổi thứ AI nói trước, chưa đổi các nhóm chính. Bạn xem nhóm nào xuất hiện ở cả hai lần (đáng tin hơn) và nhóm nào chỉ có ở một lần (cần kiểm tra thêm), và ghi rõ nhóm nào chỉ có một insight đỡ.

**Mức cơ sở: có nguyên lý đỡ.** Nghiên cứu của AISI (preprint) thấy mô hình càng nghiêng theo ý người dùng khi người đó nói chắc chắn, nhưng chỉ thử prompt một lượt trên chủ đề đời sống và sức khoẻ, không phải phân tích research. Cách so hai lần chạy là cách làm của khoá. Số nhóm giữa các lần chạy có thể khác nhau (bộ mẫu ra ba nhóm ở lần so, hai nhóm ở lần chạy đã lưu), vì AI không ra cùng một kết quả mỗi lần.

### Journey map (mục 3)

**Phát hiện.** Không tìm thấy nghiên cứu đo độ chính xác của journey map do AI soạn. Nghiên cứu gần nhất là mind map do LLM tạo so với bản của designer: LLM nắm khái niệm trung tâm nhưng yếu ở phân cấp và bám ngữ cảnh. Hướng dẫn thực hành: pain point trên persona phải xuất hiện lại ở đúng bước gây ra nó, và chỗ suy đoán phải được đánh dấu.

**Thành phần và phạm vi.** Theo NN/g, journey map thường có năm thành phần: actor, scenario và expectations, journey phases, actions, mindsets và emotions, opportunities. Mỗi map chỉ theo một persona trong một tình huống để các bước không bị trộn vào nhau. Hai journey map truyền thống trên slide (người mua rau từ nông trại đô thị, và một project Go1) là hình minh hoạ về hình thức, không phải dữ liệu của project mẫu; làm tay như vậy mất nhiều giờ và ô nào cũng dễ bị điền theo suy đoán. Trong lần chạy đã lưu của khoá, bước nhận hàng bị ghi cảm xúc rất tệ từ IN-01, trong khi IN-01 chỉ nói đơn có thể đến lúc khách vắng nhà, và 4 trên 15 ô là assumption.

**Quy trình khi đã có insight** (gom từ các nguồn practitioner như NN/g và Smaply; khoá chỉ đọc phần tóm tắt, chưa có nghiên cứu đo journey map do AI dựng): chốt phạm vi, gom dữ liệu đã có, dựng bản nháp giả thuyết, điền từng giai đoạn, tìm ô trống, team review. Bản nháp giống một proto-journey: ghi lại giả định, cần kiểm lại với người dùng thật. Định dạng bản nháp là file md hoặc bảng, miễn mỗi ô có insight ID hoặc ghi assumption; khoá dùng md vì script kiểm ID đọc được.

Nhờ AI dựng journey map hai lần: một lần chỉ từ insight, một lần từ insight cộng persona nháp. Ô nào không có insight thì ghi đúng chữ `assumption`. Trên bộ mẫu, hai bản gần giống nhau: bản không persona có 4 ô `assumption`, bản có persona có 5. Ở lần chạy trước (bộ 24 note), bản có persona điền thêm quá tay; ở bộ mới điều đó không lặp lại, nên bạn đừng coi đó là kết quả chắc chắn. Thứ lặp lại ở cả hai bản: cảm xúc "Tốt" ở bước chọn món gắn vào IN-05 (một note, weak) và cảm xúc ở bước nhận hàng gắn vào IN-01, trong khi hai insight này không nói thẳng cảm xúc. Khi so, tìm ô nào chỉ có ở một bản, và ô nào có insight ID nhưng insight không nói điều ô ghi.

Đưa AI journey map nháp và các insight, nhờ nó (1) liệt kê ô không có insight hoặc có ID nhưng insight không nói điều ô ghi, (2) đếm tỷ lệ, (3) đề xuất câu hỏi phỏng vấn mở về hành vi quá khứ cho từng ô thiếu. Trên bộ mẫu, AI tìm ra bốn ô lệch căn cứ (ví dụ chi tiết "món nguội" mà không insight nào nói) và năm ô trống (cả cột "Thanh toán"), kèm câu hỏi như "Hãy kể lại lần gần nhất bạn thanh toán một đơn giao đồ ăn...". Hai cách đếm cho hai con số (4/10 hoặc 9/15), nên chọn một cách và dùng nhất quán. Mức "căn cứ không khớp" ở các ô sát ranh giới là đánh giá của AI, bạn có thể đọc chặt hơn.

Với mỗi ô cảm xúc có nội dung, nhờ AI tìm một đến hai evidence note cho thấy cảm xúc đó (và note đi ngược nếu có), trả quote nguyên văn. Chạy chương trình kiểm quote ở phần synthesis của practice trên kết quả. Trên bộ mẫu, AI trả bốn dòng, cả bốn ủng hộ, không dòng nào đi ngược, và nêu rằng hai giai đoạn chỉ có một note. Ở lần chạy trước (bộ 24 note), AI từng xếp một ghi chú về giá vào "đi ngược" cảm xúc ở bước chọn món, trong khi ghi chú đó không nói về cảm xúc; lỗi đó không lặp lại ở bộ mới. Chương trình chỉ chứng minh quote có thật; nhãn đúng hay sai là việc bạn đọc.

**Mức cơ sở: có nguyên lý đỡ, ở phần cảnh báo.** Một nghiên cứu về gắn sentiment trên dữ liệu y tế thấy AI và người chỉ khớp ở mức vừa (khoảng 0,5) và AI hay gắn theo chữ chứ không theo ý nghĩa diễn giải ([JMIR 2026](https://www.jmir.org/2026/1/e98374/PDF)). Điều này ủng hộ việc kiểm lại, không ủng hộ riêng move này.

### Problem statement, opportunity và design challenge (mục 4)

**Problem statement.** Theo NN/g, user need statement còn được gọi là problem statement hoặc point-of-view statement. Việc coi problem statement và insight statement là cùng format nhưng khác vai (insight statement viết từ một theme, problem statement do team chọn và có thể gộp nhiều insight) là cách phân biệt của khoá, chưa có nguồn đo. Bốn câu ví dụ trên slide (metric, câu không kiểm chứng được, giải pháp, và câu có người, nhu cầu, lý do) do khoá soạn từ Delivery App, chưa review. Ví dụ sticky note của project urban farming là hình minh hoạ cách làm truyền thống, không phải dữ liệu của project mẫu.

**Opportunity map.** Teresa Torres định nghĩa opportunity là một nhu cầu, pain point hoặc mong muốn chưa được đáp ứng, và gợi ý thử: nếu chỉ có đúng một cách giải thì đó là giải pháp. Chương trình đọc nguồn thứ cấp (Product Talk), chưa đọc sách gốc. Khuyến nghị dựng bản đầu sau ba đến bốn phỏng vấn và sửa lại mỗi ba đến bốn phỏng vấn mới là của tác giả, chưa phải ngưỡng đã được đo. Cây của Torres còn có tầng solution và assumption test; khoá dừng ở opportunity. Năm bước dựng, bốn yếu tố chấm (sizing, importance, company fit, market position) và ba câu hỏi reframe (question the objective, positive exceptions, what's missing) là cách làm của khoá, chưa có nghiên cứu đo.

**Dựng map với AI.** Torres khuyên tự nghĩ danh sách trước rồi mới hỏi AI, để AI không dẫn hướng cả cuộc nói chuyện (nguồn practitioner, chưa đo). Trong một lần chạy đã lưu của khoá, 3 trên 5 dòng AI đề xuất là giải pháp chứ chưa phải nhu cầu; đó là một mô hình, một lần chạy, trên bộ mẫu nhỏ. Chưa có số liệu cho thấy bao nhiêu team làm theo cách này, và cây AI vẽ trông gọn hơn mức nó đáng tin.

Đưa AI danh sách opportunity nháp của team và các insight. Nhờ nó gắn nhãn từng dòng là nhu cầu hoặc tính năng, viết lại dòng tính năng thành user need theo mẫu "[Người dùng] gặp khó khi [tình huống] vì [lý do]" (không nhắc giải pháp), và nêu insight ID hoặc `assumption`. Trên bộ mẫu, AI gắn nhãn đúng cả năm dòng ("thêm nút hủy nổi bật", "gửi thông báo đẩy khi trễ" và "làm lại màn hình chọn giờ" là tính năng), ghi `assumption` cho dòng thông báo trễ vì không insight nào nói khách thiếu thông báo, và tự nhận ra một bản viết lại trùng với một need đã có. Bạn kiểm tra bản viết lại có đổi nghĩa không.

Với một user need, nhờ AI đề xuất ba giải pháp khác nhau về bản chất, nêu assumption mới mà mỗi giải pháp thêm vào, rồi trả lời: need còn đúng nếu bỏ cả ba không? Trên bộ mẫu, AI đưa ba giải pháp thật sự khác nhau (nhãn "khung giờ cuối" lúc chọn, cho đổi giờ sau khi đặt, nhắc và theo dõi sát giờ giao), mỗi giải pháp kèm hai ba assumption mới, và kết luận need vẫn đúng. Nó còn nói cách diễn đạt need hiện tại đã ngầm gợi giải pháp 1. Đây là phép thử need có đứng độc lập không, không phải bước chọn giải pháp: ba giải pháp suy ra từ một insight, chưa có dữ liệu để xếp hạng. Nhờ thêm "các hướng khác nhau về bản chất" vì AI có xu hướng đưa ý giống nhau.

**Mức cơ sở: chưa có cơ sở.** Chưa tìm thấy nguồn ngoài đo việc AI soạn design challenge, và cách làm này chưa thử với lớp thật. Teresa Torres khuyên chọn một opportunity mục tiêu trước khi nghĩ ý tưởng (chương trình đọc nguồn thứ cấp), còn IxDF mô tả đầu ra của Define là một problem statement rõ ràng (chương trình mới đọc đoạn trích).

### Giới hạn đầy đủ

- Evidence về AI gắn code và tổng hợp đến từ nghiên cứu nhỏ ở các lĩnh vực khác (tin nhắn SMS, sức khoẻ, sinh viên khuyết tật, review sản phẩm). Áp vào phỏng vấn UX bằng tiếng Việt là suy luận, và chưa có số đo cho tiếng Việt (giọng vùng miền, từ tiếng Anh chen vào).
- Chưa tìm thấy nguồn đo việc AI soạn design challenge, và bước này chưa thử với lớp thật.
- Không có nghiên cứu đo độ chính xác của journey map và opportunity do AI soạn; phần này dựa trên suy luận và quy trình. Con số tiết kiệm thời gian nổi bật nhất đến từ một nghiên cứu trên 40 tin nhắn SMS với mô hình đời 2024.
- Cách coi ba khái niệm là ba output từ insight, ba bước synthesis và năm điều cần soi do chương trình tự thiết kế, chưa thử với lớp thật.
- Bộ insight, bộ evidence notes và persona mẫu của Delivery App là dữ liệu hư cấu do chương trình soạn, không đại diện cho dữ liệu thật hay phỏng vấn bằng tiếng Việt.
- Một số nguồn mới được đọc qua kết quả tìm kiếm, chưa mở bản gốc.

# Q&A backup: nguồn và câu trả lời dự phòng

Phần này được chuyển ra khỏi speaker notes ngày 2026-12-24, để notes chỉ còn lời nói theo slide. Ngày 2026-12-24 đã đối chiếu các chỗ `[to confirm]` với nguồn. Dấu nào còn lại là chưa xác nhận được. Mở file này khi hỏi đáp, hoặc khi cần kiểm tra lại nguồn.

Số slide theo deck ngày 2027-01-02. Các slide ẩn nằm sau slide "Thank you", gom ở cuối file.

Các ví dụ đời thường trong notes ở slide 17, 18, 20, 25, 26 và 35 (tin nhắn mời khách, báo tin không vui, viết requirement, biên bản họp, đi biển hay đi núi, dọn hộp thư) là giả định để minh hoạ, không phải chuyện đã xảy ra.

## Slide 5: After the hype (`t0-hype`)

Hai dẫn chứng này không còn trong phần nói, dùng khi có người hỏi:

- Phẫu thuật: Seymour và cộng sự, Annals of Surgery, 2002, 16 bác sĩ nội trú, thấy nhóm tập trên VR mổ thật ít lỗi hơn. Chưa đối chiếu bài gốc: https://pubmed.ncbi.nlm.nih.gov/12368674/

- Tập lái: EASA công nhận một thiết bị tập lái trực thăng dùng VR, ngày 26/4/2021: https://www.easa.europa.eu/newsroom-and-events/press-releases/easa-approves-first-virtual-reality-vr-based-flight-simulation

## Slide 7: Where do you still decide? (`themes`)

Nếu có người hỏi năm theme này từ đâu ra: tôi lấy từ recap của một hội nghị AI ở Australia. Đây là nguồn thứ cấp, nên tôi kể lại ý chính, không trích nguyên văn.

## Slide 10: Take the brief, or shape it together? (`t2-brief`)

- Brief từ Product thường là điểm bắt đầu tốt. Tôi không mặc định brief nào cũng có vấn đề, và mục tiêu ở đây không phải là tìm lỗi của nhau.

- Nếu bạn là PO, PM hoặc BA, hãy nghĩ xem bạn cần gì từ Design trước khi viết brief.

- Mỗi nơi phối hợp một kiểu: có người làm sát Product mỗi ngày, có người chỉ liên lạc qua trung gian. Bạn chưa có được cả ba bên thì bắt đầu với một người, hỏi một câu về vấn đề trước khi làm.

## Slide 11: Frame the problem (`t1-story`)

- Đây là một khoảnh khắc thật từ lớp. Khi tôi hỏi các bạn trigger nào hay gặp nhất, câu trả lời là một câu hỏi bất ngờ của cấp trên, hoặc câu "đang ở đâu trên roadmap rồi".

- Ví dụ nhắc lịch hẹn trong notes là giả định để minh hoạ. Bảng trên slide là của một project app du lịch.

## Slide 14: Role boundaries are blurring (`t1-global-posts`)

- Senior Agentic AI Engineer của HRS, văn phòng TP.HCM, đăng ngày 2/12/2026: yêu cầu đã đưa agent vào production cho người dùng thật, và phần lớn code do agent viết. Chỉ làm demo thì chưa đủ. Đọc trên trang tổng hợp việc làm, chưa thấy tin gốc của HRS: https://freehire.me/jobs/senior-full-stack-engineer-ai-native-hrs-ezzl7f2t

- AI Product Builder ở Macquarie Group, Sydney. Đọc kỹ thì thấy đây là vị trí của BA: phân tích nghiệp vụ, workshop, mapping quy trình. Cạnh đó là Python hoặc TypeScript và làm prototype, internal tool.

## Slide 18: Think hardest where AI slips (`t2-mental-model`)

- Ví dụ trong workflow của chúng ta: chuyển transcript thành bảng quote, soạn bản đầu của problem statement.

- Và chuyên gia chưa chắc nhanh hơn: nghiên cứu của METR trên developer có kinh nghiệm cho thấy điều đó, tôi quay lại ở theme cuối.

- Hai chi tiết nên nhớ: người có năng lực thấp hơn hưởng lợi nhiều hơn từ AI, nên AI hấp dẫn với người mới và dễ khiến họ tin kết quả.

Nếu có người hỏi:

- AI gắn code dữ liệu research tốt đến đâu: một nghiên cứu so hai công cụ AI chat với người phân tích theme trên 40 tin nhắn SMS. AI nhanh hơn rất nhiều, nhưng độ đồng thuận khi gắn code chỉ 36 đến 47%. Người nhận ra theme tinh tế tốt hơn. Chưa có số đo riêng cho research UX.

- Giao cho AI việc ngoài khả năng của nó thì sao: Dell'Acqua và cộng sự, làm với BCG, thấy nhóm không dùng AI làm đúng 84%, nhóm dùng AI chỉ 60 đến 70%. Tôi đọc số này qua bài của một đồng tác giả, chưa đọc paper.

- NN/g khuyên đừng để AI làm hết phần phân tích. Phần gom nhóm và gắn code của AI là bản đầu.

## Slide 20: The junior gap (`t2-junior`)

- Một nghiên cứu về chẩn đoán da liễu, đăng trên Nature Medicine năm 2026, cho thấy người không chuyên tin lời giải thích của AI dù đúng hay sai, còn bác sĩ thì không bị kéo theo câu sai.

- Nhiều bạn vào team đã có sẵn AI, có prompt chung, có rule, có design system dựng sẵn. Các bạn chạy được ngay, nhưng đang dùng lại setup của người khác và chưa hiểu vì sao nó chạy. Khi setup đó sai hoặc không hợp với bài toán mới, bạn không biết sửa ở đâu. Đây là quan sát và lập luận của tôi, chưa có nghiên cứu đo trực tiếp với designer. BCG X viết gần ý này về junior kỹ thuật.

Câu hỏi tình huống trên slide: người mới vào nghề nhờ AI viết requirement và acceptance criteria, làm sao biết đúng hay sai. Gợi ý đáp:

- Nếu phòng chọn hỏi lại AI: AI vẫn có thể trả lời rất chắc mà sai, nên cần một nguồn ngoài AI.

- Nếu phòng chọn hỏi người hiểu sản phẩm: mang theo bản nháp và hỏi vào từng trường hợp cụ thể, đừng chỉ hỏi "ổn chưa".

## Slide 25: Looks done. Isn’t. (`t3-rework`)

- BetterUp Labs và Stanford Social Media Lab gọi nó là workslop: sản phẩm do AI làm trông như đã xong nhưng thiếu nội dung. Khoảng 40% người đi làm ở Mỹ nói họ nhận được loại này trong tháng qua. Số này tự báo cáo.

- Với team product, đó có thể là prototype nhìn đúng thương hiệu nhưng lệch design system, hoặc bản tổng hợp nghe như insight nhưng không trả lời được gì.

Nếu có người hỏi:

- Báo ghi cỡ mẫu 1.150 trong khi trang BetterUp ghi 1.004, nên tôi không đưa cỡ mẫu lên slide.

## Slide 26: People change, not only tools (`t3-amplifier`)

- DORA 2025, khoảng 5.000 người làm công nghệ, gọi AI là bộ khuếch đại. Đội làm tốt thì nhanh hơn.

- McKinsey, State of AI 2025: khoảng 6% người trả lời là high performer, tức AI đóng góp từ 5% EBIT trở lên. Nhóm này có khả năng đã thiết kế lại workflow cao gần gấp ba lần các nhóm còn lại. Họ không dán AI lên quy trình cũ. Trang McKinsey nay ghi đã có bản 2026, nên đây là số của năm 2025.

## Slide 32: Used more than trusted (`t4-trust-gap`)

- Phần về công việc cho thấy 66% dựa vào kết quả của AI mà không đánh giá độ chính xác, và 56% đã mắc lỗi trong công việc vì AI. Con số này không có trên slide, và nó khác con số 66% đang hiện, bạn đừng gộp hai số.

Nếu có người hỏi:

- Dữ liệu thu từ tháng 11/2024 đến giữa tháng 1/2025, nên đã gần hai năm. Danh sách 47 nước không có Việt Nam. Nguồn: https://kpmg.com/xx/en/our-insights/ai-and-technology/trust-attitudes-and-use-of-ai.html

## Slide 33: Sounds sure? Ask for the source. (`t4-numbers`)

- Kim và cộng sự, CHI 2025: thí nghiệm có đối chứng với 308 người. Khi AI giải thích, người ta dựa vào cả câu trả lời đúng lẫn sai nhiều hơn. Lời giải thích nghe hợp lý nên làm tăng lòng tin, không phân biệt đúng sai.

- Có nguồn rồi thì vẫn phải mở ra đọc, vì AI cũng có thể dẫn một nguồn không có thật.

- Thêm một nghiên cứu: Cash và Oppenheimer, Carnegie Mellon (CMU), đăng trên Memory & Cognition năm 2025. Bốn chatbot được hỏi 20 câu và tự đoán số câu đúng. Sau khi làm kém, chúng còn tự tin hơn, trong khi người thì chỉnh lại kỳ vọng. Tôi đọc qua trang tin của CMU.

Nếu có người hỏi:

- Nghiên cứu của Kim: tôi mới đọc abstract, chưa đọc cả paper.

## Slide 36: Switch AI off. Can you still explain it? (`t4-story`)

- Giải thích insight đó bằng lời của bạn, và chỉ ra câu quote nào làm căn cứ. Insight dẫn về mã quote, quote dẫn về transcript gốc. Ví dụ mã I01 turn 04: người phỏng vấn thứ nhất, lượt nói thứ tư. Chưa làm được thì insight đó chưa phải của bạn.

- Có năm điều hay làm insight nghe mạnh hơn thực tế: nói rộng hơn mẫu, "ai cũng nói vậy" khi chỉ vài người nói, mẫu thiếu người, nhảy sang tính năng, và cảm xúc che việc ý kiến đó hiếm. Năm điều này là cách hiểu của chương trình, chưa phải số đo.

## Slide 37: Trace it to its source (`t4-trace`)

- Muốn giải thích được thì phải mở nguồn. Làm thế nào, tôi cho bạn xem trên một bảng thật từ Delivery App: AI gom 15 câu trích của hai buổi phỏng vấn. Chú ý câu có nhãn same quote, AI đã đánh dấu một câu trùng.

- Mở transcript và đọc xem câu đó có đúng như AI gom không. [to confirm: chọn một câu để demo ngắn]

Nếu có người hỏi:

- AI có bịa nguồn không: có. Reference Hallucinations in LLMs and Deep Research Agents, 2026: 3-13% URL mà deep research agent trích không tồn tại. GhostCite, 2026: tỷ lệ bịa trích dẫn từ 14-95% tuỳ model, đo trên 13 model.

- Cách giảm: cho phép AI trả lời “unknown” khi không đủ thông tin, và yêu cầu nguồn cho từng claim. Nếu không được phép nói “unknown”, nó dễ lấp chỗ trống bằng một câu nghe rất hợp lý.

- Nguồn, mới đọc abstract: https://arxiv.org/abs/2604.03173 và https://arxiv.org/abs/2602.06718

## Slide 38: Checking is work. Plan time for it. (`t4-fatigue`)

- BCG và HBR, tháng 3/2026, khảo sát 1.488 người đi làm toàn thời gian ở Mỹ. Khoảng 14% nói họ gặp cái các tác giả gọi là AI brain fry: mệt đầu vì dùng nhiều hoặc phải giám sát AI. Trong nhóm đó, 34% có ý định nghỉ việc, nhóm không gặp là 25%.

- Vì vậy khi ước lượng công việc, tôi để riêng thời gian cho bước đọc lại, đừng coi đó là phần làm thêm. Đây là lời khuyên của tôi, không phải kết luận của khảo sát.

- Trong lớp của tôi, một học viên nói việc kiểm tra thông tin AI sinh ra tốn rất nhiều công sức, một học viên khác thấy nhiều quá, nhanh quá. Cái mệt còn đến từ việc học sau giờ làm và bài tập của khoá. Đó chỉ là tín hiệu từ một lớp nhỏ, không chứng minh gì. [to confirm: xin phép lớp trước khi nhắc]

Nếu có người hỏi:

- Đây là số tự báo cáo. Tôi đọc qua nhiều bài báo khớp nhau, trang HBR chỉ hiện đoạn mở đầu. [to confirm: bản HBR đầy đủ bị khoá, trang BCG chỉ xác nhận cỡ mẫu 1.488]

## Slide 41: More prototypes, no decision (`t5-three-screens`)

- Sửa từng màn không chặn được lỗi ở màn kế tiếp. Muốn dừng lỗi thì phải đổi thứ AI được đưa vào trước khi dựng, tức là design system.

Nếu có người hỏi:

- Mô tả này đến từ thực hành của khoá, chưa có số đo. Ba màn trên slide được dựng lại để minh hoạ, không phải ảnh chụp kết quả thật từ lớp.

## Slide 42: Faster is not always better (`t5-metr`)

- METR, tháng 7/2025: 16 developer có kinh nghiệm, 246 task. Khi được dùng AI, thời gian hoàn thành tăng 19%. Họ đã dự đoán sẽ nhanh hơn 24%.

- Câu liên hệ sang BA, PO, Designer (tài liệu viết nhanh hơn nhưng đọc và sửa lâu hơn) là giả định, nghiên cứu chỉ đo developer.

Nếu có người hỏi:

- Trang METR nay ghi kết quả đã cũ và có bản cập nhật 02/2026.

- DORA 2025 nói tương tự: throughput tăng khi dùng AI nhưng stability có quan hệ âm.

## Slide 43: By hand, then AI (`t5-trad-vs-ai`)

- Hỏi AI trước thì ra nhanh một màn sạch, nhìn rất xong. Nhưng ý bị hẹp lại. Meincke, Nave và Terwiesch, Nature Human Behaviour 2025: ý của nhóm dùng AI trùng nhau tới 94% với đồ chơi làm từ một viên gạch và một cái quạt, nhóm không dùng AI thì không ý nào trùng.

- Đây là brainstorming đơn giản, chỉ là tín hiệu, chưa phải bằng chứng cho thiết kế sản phẩm thật. Vì vậy thứ tự trong khoá là bạn nghĩ trước, AI đến sau.

## Slide 48: Where does the bottleneck go? (`t8-bottleneck`)

- Với người làm product thì dễ hình dung: AI cho chúng ta mười hướng thiết kế trong vài phút, còn việc chọn hướng nào đúng và kiểm tra với người dùng thật vẫn tốn thời gian như trước. Chỗ hẹp đó chính là chỗ của chúng ta.

Nếu có người hỏi:

- Chưa có nguồn nào đo trực tiếp điều này ở công việc design, nên áp vào design là suy luận của tôi.

- Hình trên slide là hình đang lưu truyền trên mạng, chưa tìm ra tác giả đầu tiên.

## Slide 49: The Double Diamond (`t6-map`)

- Đây là Double Diamond của Design Council. Hình thoi đầu là tìm đúng vấn đề: Discover mở ra, Define thu lại. Hình thoi sau là tìm lời giải: Develop mở ra, gồm Explore ideas và Visual direction. Deliver thu lại, gồm Prototype và Test. Quy trình này chúng ta đã quen, và nó gần như không đổi.

- Nửa dưới là phần AI làm nhanh: gom tài liệu thành một kho, soạn insight và problem statement bản đầu, mở rộng ý và vẽ flow, gợi ý moodboard và style, dựng màn hình theo design system, soạn script và gom phản hồi.

- Nửa trên là phần của bạn: chọn câu hỏi cần trả lời trước, kiểm tra nguồn và chọn vấn đề cần giải, nghĩ trước rồi mới chọn hướng, chọn hướng hợp với thương hiệu, giữ rule và tính nhất quán, quan sát người dùng rồi quyết định.

- Tên vai ở dưới là gợi ý ai thường cầm bước đó, không phải ranh giới cứng. Quy trình này cũng quay vòng: điều bạn học được ở Deliver, nhất là khi Test, là câu hỏi cho vòng Discover tiếp theo.

## Slide 50: Not everything should be automated (`t8-automate`)

- Vẫn giao được, nhưng phải có bước kiểm tra. Ví dụ viết acceptance criteria, hoặc lấy số cho báo cáo hằng tuần. Sai một con số là cả đội làm theo số sai.

- Hai ô dưới thường không đáng công set up. Ví dụ một tấm poster cho buổi team building, hoặc một báo cáo mỗi năm làm một lần và phải đúng từng dòng.

- Các ví dụ này là của tôi, không phải của NN/g. Cùng một việc có thể nằm ở ô khác, tuỳ đội của bạn.

## Slide 51: Use it safely (`t8-protect`)

- Biết dữ liệu đi đâu sau khi bấm gửi, và thứ nào không đưa vào: dữ liệu người dùng thật, thông tin đăng nhập, tài liệu nội bộ. Việc này xảy ra thường hơn chúng ta nghĩ: trong một khảo sát ở Mỹ, 79% từng nhập thông tin nhạy cảm vào AI.

- Bộ nguyên tắc của riêng bạn khi dùng AI, viết ra giấy: khi nào dùng, khi nào không, dữ liệu nào không đưa vào, ai kiểm tra. [to confirm: Winnie muốn nói nguyên tắc cá nhân, chính sách công ty hay đạo đức AI? Slide đang để nghĩa nguyên tắc cá nhân]

- Bạn ký tên dưới thứ bạn gửi đi, dù AI viết. Khung AI Fluency của Anthropic gọi năng lực này là Diligence: chịu trách nhiệm cho cách bạn dùng và chia sẻ kết quả của AI.

Nếu có người hỏi:

- 79% người trả lời từng nhập thông tin nhạy cảm vào AI, gồm dữ liệu nhân sự, thông tin đăng nhập, API key hoặc thông tin khách hàng. 89% từng nhập dữ liệu công ty nói chung, và 31% từng nhập thông tin đăng nhập hoặc API key.

- Đây là khảo sát do Centiment thực hiện cho Zapier, tháng 5/2026, với 1.005 người đi làm ở Mỹ, công ty từ 500 người và có gói AI trả phí cho nhân viên. Dữ liệu không trọng số, sai số khoảng 3%. Đây là số của nhóm này, không đọc thành số của Việt Nam. Bài khảo sát cũng ghi 82% người tự tin về việc được phép chia sẻ gì đã được đào tạo chính thức, so với 46% ở nhóm không chắc. Đó là tương quan, chưa chứng minh đào tạo là nguyên nhân. Zapier là vendor và mẫu chỉ ở Mỹ, nên nói rõ hai điều này khi nhắc số. Nguồn: https://zapier.com/blog/sharing-with-ai/

## Slide 53: Thank you (`end`)

- Tôi gửi lại bản đồ vai trò sau buổi. [to confirm: cách gửi tài liệu cho BPM]

---

# Slide ẩn (appendix)

## Slide 54: 91% (`t1-findings`)

- Cũng trong khảo sát đó, một nửa (1/2) đã đưa code do AI tạo lên production.

- Bạn nào là BA hay PO thì con số này cũng gần với bạn: Figma hỏi 2.500 người làm sản phẩm ở bảy nước năm 2025, 78% đồng ý rằng AI làm công việc của họ hiệu quả hơn đáng kể. [to confirm: chưa mở được báo cáo của Figma]

Nếu có người hỏi:

- 91% là từ khảo sát AI in Design 2026 của Designer Fund và Foundation Capital. Hơn 900 designer trả lời, tự khai báo, không phải mẫu ngẫu nhiên. Vì vậy nói “trong khảo sát”, đừng nói “cả nghề”. Số của Figma tính cả nhóm người làm sản phẩm, không riêng designer.

- Về việc làm: State of UX 2026 của Nielsen Norman Group viết rằng vị trí entry level đang khan hiếm, còn vị trí senior hồi phục nhanh hơn. Đây là phân tích của chuyên gia, không phải khảo sát. Bài đó cũng viết rằng người làm tốt sẽ là người thích nghi rộng.

- Về số việc làm ở Mỹ: BLS dự báo việc làm của web và digital interface designer tăng 6% từ 2025 đến 2035, và ghi rằng AI “may soften” mức tăng. Nguồn: https://www.bls.gov/ooh/computer-and-information-technology/web-developers.htm

- Tôi chưa có nguồn nào về thị trường Việt Nam ở cấp designer.

- Nguồn: https://designerfund.com/blog/ai-in-design-2026 và https://www.nngroup.com/articles/state-of-ux-2026/

## Slide 55: New outputs (`t1-process`)

- Trước đây viết requirement trên Notion hoặc Confluence. Bây giờ nhiều khi viết thẳng bằng file markdown, vì người và AI cùng đọc được. Trang Notion vẫn dùng để chia sẻ. File markdown là nguồn, AI dựng thành HTML cho stakeholder đọc.

- Trước đây bàn giao bằng file Figma. Bây giờ nhiều đội bàn giao bằng một trang HTML bấm được. Thứ bàn giao cũng đổi theo: không chỉ màn hình, mà cả lý do đằng sau, để người làm sau không chồng tính năng lên mà không biết nền UX đang giữ điều gì.

- Công cụ cũ không sai. Điều chúng ta cần đổi là cách nghĩ về việc của mình: mindset, cách làm, và đầu ra mà chúng ta giao cho người khác. Đây là quan sát của tôi, nên chỉ nói "nhiều đội", không nói mọi đội.

## Slide 56: The process barely changed. The outputs did. (`t1-statement`)

Nếu có người hỏi: đây là quan sát của tôi khi làm nghề và dạy học, không phải kết quả khảo sát. Bạn thấy ở công ty bạn khác thì kể cho tôi nghe.

## Slide 59: How you use AI matters (`t2-junior-numbers`)

- Anthropic, tháng 1/2026: 52 lập trình viên, chủ yếu là junior, học một thư viện mới. Nhóm dùng AI đạt 50% bài kiểm tra, nhóm tự code đạt 67%. Chênh nhiều nhất ở câu debug. Thời gian làm bài hai nhóm gần như nhau.

- Trong nhóm dùng AI, ai hỏi AI để hiểu thì giữ được việc học, ai giao hết cho AI thì điểm thấp. Tác giả ghi rõ mẫu nhỏ, đo ngay sau bài và kết quả còn sơ bộ.

Nếu có người hỏi về việc làm: Stanford Digital Economy Lab (Brynjolfsson, Chandar và Chen), bản tháng 8/2026, dữ liệu lương ADP của Mỹ đến tháng 6/2026: người 22 đến 25 tuổi trong nghề dùng AI nhiều có việc làm thấp hơn 19% so với nhóm ít dùng. Chủ yếu do tuyển ít người trẻ hơn, không phải sa thải. Tác giả gọi đây là chỉ báo sớm, mô tả, chưa chứng minh nhân quả, và khoảng cách nhỏ lại khi tính đến học vấn.

- Ở Việt Nam, chúng ta chưa có số tương đương, nên đừng đọc 19% thành thị trường của chúng ta.

## Slide 60: Give AI your design system (`t3-story`)

- Hai template khởi đầu đã có navigation, kèm một file guidelines. Khoảng 70% đúng design system trong một lượt từ ảnh chụp màn hình.

- Một file design, một stylesheet và vòng đánh giá: 39 lỗi so với 91 khi không có file. Chỉ sáu trang, và trang nào cũng còn lỗi, nên đây là tín hiệu, không phải bằng chứng mạnh.

- Design system mở cho AI qua CLI và MCP server; token đầu vào giảm 45%.

Nếu có người hỏi:

- Bài của Atlassian không nói cách đo số 70%.

- Số của BILL do chính engineer của họ chấm bốn task tự chọn.

## Slide 61: The business view (`t5-business-view`)

- McKinsey, State of AI 2026, 1.719 người trả lời ở 97 nước. 80% nói AI giúp bản thân họ làm việc năng suất hơn. Chỉ 37% thấy AI có đóng góp vào lợi nhuận của công ty, gần như không đổi so với năm trước.

- Nhóm làm tốt nhất vẫn khoảng 6%. Gần ba phần tư nhóm này đã thiết kế lại workflow, các công ty còn lại chỉ khoảng một phần tư.

- Phần này không có trên slide, tôi kể thêm. Khảo sát năm 2026 của AWS do Strand Partners thực hiện, tôi đọc qua VCCI, hỏi 1.000 lãnh đạo doanh nghiệp. Khoảng 26% doanh nghiệp đã dùng AI, năm trước là 18%. Trong nhóm đã dùng AI, 61% còn ở mức tìm hiểu hoặc thử nghiệm.

- Doanh nghiệp không trả tiền để có thêm nhiều bản nháp. Họ cần biết việc nào nhanh hơn, tốt hơn, và ai chịu trách nhiệm. BA, PO và Designer có thể giúp trả lời, vì chúng ta hiểu quy trình và người dùng. Đây là suy luận của tôi, không phải kết quả khảo sát.

- Hai khảo sát này hỏi hai nhóm khác nhau, nên bạn đừng so số thế giới với số Việt Nam.

Nếu có người hỏi:

- AWS bán dịch vụ cloud và AI. Đừng dùng số 8% trong bài của VCCI, vì các báo giải thích con số này khác nhau.

- Nguồn: https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai và https://www.techrepublic.com/article/news-ai-adoption-2026-apac-vietnam/

## Slide 62: Six AI skills (`t8-skills-map`)

- Pick tasks: bắt đầu từ việc bạn làm thường xuyên và không cần chính xác tuyệt đối.

- Choose tools: không có công cụ nào hợp mọi việc.

- Give context: đưa cho AI thông tin nền cần thiết, thừa thông tin thì kết quả kém đi.

- Delegate: tả kết quả cuối cùng bạn cần, để AI tự lên các bước.

- Set up agents: cho quyền vừa đủ, ví dụ được đọc nhưng không được xoá.

- Tôi nói kỹ hơn về cách chọn việc, cách kiểm tra và cách set up. Bài của NN/g không nói tới an toàn dữ liệu, nên tôi thêm phần đó.

## Slide 63: The right tool for the job (`t8-tools`)

- AI nằm trong một ứng dụng riêng, bạn mở ra và trò chuyện. Hợp lúc đang nghĩ hoặc cần bản nháp đầu. Ví dụ BA dán ghi chú họp đã bỏ thông tin nhạy cảm vào, rồi hỏi còn thiếu câu hỏi nào.

- AI nằm ngay trong công cụ bạn đang dùng. Với Designer, Figma agent làm việc trong file thiết kế, còn Figma Make dựng prototype bấm được. PO cũng có thể dùng Figma Make để thử nhanh một ý trước khi viết yêu cầu.

- AI sửa thẳng trên file, còn bạn xem từng thay đổi rồi nhận hoặc bỏ. GitHub không phải công cụ AI. Nó giữ file và lịch sử thay đổi, nên lỡ sai thì quay lại bản cũ được.

Nếu có người hỏi: ba loại công cụ là của NN/g, còn ví dụ là của tôi.

## Slide 64: Expect it to change. (`t8-ready`)

- Có công ty cho dùng, có công ty chặn, và danh sách đó còn thay đổi. Bắt đầu từ thứ bạn đang được phép dùng.

- Muốn dùng công cụ chưa được phép thì hỏi người phụ trách trước. Đừng đưa dữ liệu công ty sang tài khoản cá nhân.

- Muốn tập thêm ở nhà thì dùng tài khoản của bạn với dữ liệu giả hoặc dự án riêng. Khi công ty đổi công cụ, bạn đã quen cách làm.

Nếu có người hỏi: đây là quan điểm của tôi, không phải của NN/g.

## Slide 65: Not checked yet? Not ready to send. (`t8-judge`)

- Judgement: AI đưa ra được nhiều phương án nhưng không tự biết điều gì quan trọng với người dùng. Chọn phương án nào là việc của bạn.

- Validation: đối chiếu kết quả với nguồn gốc trước khi tin. Với research, nguồn gốc là transcript: bạn mở transcript và kiểm tra xem AI gom nhóm có đúng không.

- Critical thinking: câu trả lời trôi chảy dễ nghe như đúng. Trước khi nhận, hỏi: dựa vào đâu, và có dữ liệu nào cho thấy nó sai không? Một khảo sát 319 người đi làm, đăng ở CHI 2025, cho thấy người tin AI nhiều hơn thì tự báo cáo ít tư duy phản biện hơn. Đây là tương quan, không phải nguyên nhân. Nguồn: https://doi.org/10.1145/3706598.3713778

## Slide 70: Set up AI (`t8-setup`)

- Viết bối cảnh và quy tắc làm việc thành file, ví dụ rules file hay SKILL.md, để AI đọc mỗi lần. Bạn không phải nhắc lại, và người khác trong team dùng lại được. Bạn nhờ AI viết, rồi đọc và chỉnh.

- Repo là folder của project, commit là một lần chốt, pull request là chỗ review thứ AI làm. Bạn chưa cần gõ lệnh terminal, chỉ cần đọc hiểu và biết hỏi.

- Việc đầu tiên là quyết định việc nào giao cho AI và việc nào tự làm. Khi tự gõ, bạn còn kịp dừng lại; automation thì cứ chạy tiếp, nên cho AI soạn nháp và người bấm gửi.

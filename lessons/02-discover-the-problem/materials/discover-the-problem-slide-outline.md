---
title: "Discover the Problem"
lesson_file: "discover-the-problem-lesson.md"
level: ""
slide_count: 88
duration: "90 min"
status: draft
built_deck: "https://claude.ai/artifact/5imC8V6rhuh6XrztMw32F6"
last_synced: 2026-12-10
---

## Session metadata

| Field           | Value                                                                                                                                    |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Program         | AI Design Workflow                                                                                                                       |
| Track / session | Buổi 2 của series, 90 phút, online, 7 đến 8 người (designer, PO, PM); sau đó là chuỗi practice ở nhà, rồi buổi practice trên lớp |
| Stage           | Discover                                                                                                                                 |
| Prior session   | Buổi 1: Set Up Your AI Workspace                                                                                                     |
| Next session    | Practice 2                                                                                                                               |
| Timing note      | Ingest data (bốn bước, kiểm bản sạch) thêm khoảng 8 phút, năm slide cách dùng AI của Break the brief (một sơ đồ chuỗi, ba cách dùng và một slide ví dụ assumption) thêm khoảng 8 phút. Đã bớt khoảng 16 phút ở Understand our users: sáu slide nền tảng phỏng vấn (User interview, Research plan, một trang research plan, Interview fundamentals, Avoid and probe, Pilot with a colleague) và ba slide method recap của Break the brief chuyển sang Appendix, không xoá. Lớp cần ôn thì mở lại từ Appendix. Hai câu Quick check (sau Principles for AI và trước Q&A) thêm khoảng 5 phút, chưa bớt phần nào để bù. Evidence notes và blind synthesis đã chuyển sang Lesson 3. Phần Research plan (2026-12-10) thêm năm slide; bảy slide của Break the brief chuyển sang Appendix để bù, chưa đo thời lượng thật `[to confirm]` |
| Running example | App giao đồ ăn                                                                                                                           |

---

## Slides

### COVER
- Year: 2026 · UX Level Up
- Stage: Discover
- Title: Discover\n*the problem*
- Subtitle: Understand your users through evidence, not assumptions.
- Author: AI Design Workflow
- Right panel photo: Hai người ngồi đối diện nhau bên bàn tròn, một người đang kể chuyện
- Speaker notes:
  - Chào lớp. Buổi này mở stage Discover: bạn học cách kiểm tra một brief trước khi thiết kế. AI soạn nháp, bạn kiểm tra, bạn quyết định.
  - Sau buổi học, bạn có thể:
    - Chỉ ra Discover nằm ở đâu trong Double Diamond, AI giúp được gì và chưa giúp được gì ở stage này.
    - Viết một principle riêng của sản phẩm và giải thích vì sao chuẩn phải đặt trước khi AI chạy.
    - Mô tả ba việc của Break the brief (scope, assumption, research question), file mỗi việc tạo ra và phần bạn kiểm tra.
    - Giải thích vì sao AI không được đóng vai PO hay user.
    - Nêu bốn thói quen của một buổi phỏng vấn tốt và vai trò của AI khi chuẩn bị phỏng vấn.
  - Ví dụ xuyên suốt cả buổi: team app giao đồ ăn nhận brief “cải thiện onboarding”. Mỗi bước mình sẽ quay lại ví dụ này.
  - Sau buổi học có chuỗi practice ở nhà, làm trên project của bạn. Buổi này chỉ để biết cần làm gì.

  > Bạn mong mang gì ra khỏi buổi này để dùng ngay trong project của mình?
- 🎨 Visual hint: Cover layout, cố định. Panel trái trắng với dòng năm, nhãn stage, title (accent ở dòng 2) và subtitle. Panel phải là ảnh thật trên nền purple.

---


## 1. Opening

---

### NUMBERED · Agenda
- Kicker: Roadmap
- Title: What we’ll cover\n*today*
- On-slide:
  - 01 · Context Library
  - 02 · Break the brief
  - 03 · Research plan
  - 04 · Understand our users
  - 05 · Ingest data
  - 06 · Principles for AI
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là lộ trình của buổi hôm nay, gồm sáu phần. Mỗi phần trả lời một câu hỏi.
  - 1. Context Library
    - Vì sao đây là bước đầu tiên, team đang có tài liệu nào và mỗi nguồn còn thiếu gì.
    - Cách gom chúng thành context library, và phải làm gì khi project chưa có gì.
  - 2. Break the brief
    - Ba việc để kiểm tra một brief: scope, assumption và research question. Mỗi việc tạo ra một file.
  - 3. Research plan
    - Mỗi research question chọn cách trả lời riêng, và ba cách dùng AI để lập plan.
  - 4. Understand our users
    - Đi từ research question đến câu hỏi phỏng vấn, rồi chuẩn bị plan và script với AI, kèm các quy tắc dữ liệu. Phần nền tảng phỏng vấn nằm ở Appendix.
  - 5. Ingest data
    - Đi từ recording đến transcript sạch. Chúng ta ẩn danh trên máy trước, nhờ AI làm sạch sau, rồi chạy chương trình để chắc rằng AI không đổi lời người nói.
  - 6. Principles for AI
    - AI sẽ đối chiếu theo chuẩn nào, ai viết chuẩn đó và viết lúc nào.
  - Thứ tự này đi từ điều đã biết đến điều cần học. Vì vậy chúng ta bắt đầu từ những gì đang có, kiểm tra brief, lập plan, hỏi người thật, đưa điều nghe được về library, rồi đặt chuẩn cho AI trước khi nó phân tích. Cuối buổi có phần Q&A và một slide practice cho chuỗi việc làm ở nhà.

  > trong sáu phần này, phần nào bạn đang làm nhiều nhất trong công việc hiện tại?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink.

---

### MILESTONE · Activity
- Title: What does AI know about your product?
- On-slide:
  - Sub: If you asked AI for help with your product today, what would it need to know first?
- Kiểu thảo luận: Câu hỏi mở
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Designer hay product đều trả lời được câu này. Bạn gõ vào chat hoặc bật mic.
  - Câu trả lời hay gặp:
    - Sản phẩm làm gì, cho ai.
    - Business đang muốn gì, đo bằng số nào.
    - Ràng buộc: kỹ thuật, pháp lý, hạn chót.
    - Những gì team đã biết về người dùng.
    - Design system và những quyết định đã thống nhất.
  - Hỏi tiếp: những thứ đó đang nằm ở đâu? Trong tài liệu, trong chat, hay trong đầu một người?
  - Chúng ta giữ danh sách này để so lại khi gom tài liệu. Giờ vào phần một: cho AI những gì team đã biết, trước khi đi hỏi người thật.

  > nếu hôm nay bạn nhờ AI giúp một việc cho sản phẩm của mình, AI cần biết những gì trước?
- 🎨 Visual hint: Nền tím như slide Activity; line-art trắng hai người đang trò chuyện, hai bong bóng có ký hiệu theo nội dung; tiêu đề lớn và một câu căn giữa.

---


## 2. Feed: cho AI những gì team đã biết

---

### SECTION DIVIDER · Feed
- Num: 01
- Kicker: Part one
- Title: Feed AI what the team already knows
- On-slide:
  - Sub: Context library
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đầu tiên là Context Library. Chúng ta sẽ cùng tìm hiểu:
    - Vì sao Context Library là bước đầu tiên khi xây dựng AI design workflow.
    - Team đã có sẵn những tài liệu, dữ liệu và nguồn thông tin nào? Mỗi nguồn có điểm mạnh và giới hạn gì?
    - Làm thế nào để tập hợp, sắp xếp và cung cấp context cho AI theo cách có thể kiểm tra lại?
    - Nếu bắt đầu một project hoàn toàn mới, chưa có tài liệu hay dữ liệu gì, chúng ta nên bắt đầu từ đâu?
  - Câu hỏi cho lớp: Mọi người đã nghe khái niệm context library chưa?
  - Câu hỏi cho lớp: Theo bạn, nó gồm những gì?
  - Câu hỏi cho lớp: Team bạn đang có tài liệu nào có thể đưa cho AI, ví dụ?
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### NUMBERED · Why this is the first step
- Kicker: Why
- Title: Why this is\n*the first step*
- On-slide:
  - 01 · AI only knows what you give it: without context, AI fills the gaps with answers that merely sound plausible
  - 02 · The least effort: no meetings to book, AI can read the documents your team already has
  - 03 · Reused in every later step: principles, break the brief and ingest all draw on the library, so you only build it once
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Vì sao chúng ta bắt đầu bằng việc đưa cho AI những gì team đã biết? Có ba lý do.
  - 1. AI only knows what you give it
    - AI cần context để đưa ra câu trả lời có cơ sở. Thiếu thông tin, AI sẽ tự lấp khoảng trống bằng những câu nghe hợp lý nhưng chưa chắc đúng.
    - Đây cũng là điều chúng ta đã thấy qua ví dụ hallucination ở Lesson 1.
  - 2. The least effort
    - Đây là bước dễ bắt đầu nhất. Chúng ta chưa cần phỏng vấn hay hẹn gặp ai, chỉ cần bắt đầu với tài liệu và thông tin team đang có.
  - 3. Reused in every later step
    - Principles, Break the brief và Ingest đều dùng dữ liệu từ Context Library. Chúng ta chỉ cần tổ chức nguồn context một lần rồi dùng tiếp trong workflow.
- 🎨 Visual hint: TYPOGRAPHIC. Trái: tiêu đề; phải: ba hàng đánh số, mỗi hàng một hình line-art, đường kẻ mảnh giữa các hàng.

---

### FEATURE GRID · Existing documents
- Kicker: Inside the team
- Title: Start with\n*what the team already has*
- On-slide:
  - PRD and specs: what the team has decided
  - Support tickets and chats: problems customers reported
  - Reviews and forums: what customers say unprompted
  - Past research: what the team has looked into before
  - Analytics: what customers actually do
  - Meeting and decision notes: what the team has discussed
  - AI can read all of these, many files at once.
- Ví dụ: có (Delivery App: review nói không đổi được khung giờ sau khi thanh toán)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói vì sao chúng ta bắt đầu từ những gì team đang có. Vậy cụ thể, team thường có sẵn những nguồn nào? Có sáu loại tài liệu hay gặp. Với mỗi loại, chúng ta nhìn bốn điều: nó cho biết gì, ví dụ trong Delivery App, chỗ cần cẩn thận, và AI giúp được gì.
  - 1. PRD and specs
    - Cho biết những gì team đã thống nhất và quyết định về sản phẩm: mục tiêu, phạm vi, người dùng chính, tính năng nào làm trước.
    - Ví dụ Delivery App: PRD ghi người dùng đặt món trong ba bước. Đó là điều team mong muốn, chưa phải điều người dùng thật sự làm.
    - Cẩn thận: PRD viết theo kế hoạch nên hay lệch so với sản phẩm đang chạy. Hỏi xem bản nào là bản mới nhất.
    - AI giúp: rút ra danh sách mục tiêu, giả định và quyết định đã ghi, để chúng ta đưa vào assumptions map.
  - 2. Support tickets and chats
    - Ghi lại những vấn đề khách hàng đã phản ánh, bằng lời của họ, ngay lúc họ đang gặp vấn đề.
    - Ví dụ: nhiều ticket cùng nói đơn đến muộn nhưng app vẫn báo đang giao. Một chỗ đau lặp lại như vậy là tín hiệu đáng tìm hiểu thêm.
    - Cẩn thận: chỉ những người chịu liên hệ mới xuất hiện, người bỏ đi lặng lẽ thì không có. Ticket cũng hay chứa tên và số điện thoại, nên cần ẩn thông tin cá nhân trước khi đưa vào AI.
    - AI giúp: gom ticket theo chủ đề và đếm tần suất.
  - 3. Reviews and forums
    - Là những gì khách hàng chủ động chia sẻ về trải nghiệm của họ, không ai hỏi. Vì vậy nó hay lộ ra điều team chưa nghĩ tới.
    - Ví dụ: một review nói không đổi được khung giờ giao sau khi đã thanh toán, hoặc một bài trên forum so sánh Delivery App với app khác.
    - Cẩn thận: người rất hài lòng hoặc rất bực mới hay viết review, nên giọng thường cực đoan. Xem đây là tín hiệu, không phải ý kiến của số đông.
    - AI giúp: đọc hàng trăm review, gom chủ đề và giữ lại câu trích nguyên văn để chúng ta kiểm tra.
  - 4. Past research
    - Cho thấy những gì team đã từng tìm hiểu và ghi nhận: báo cáo interview, survey, usability test.
    - Ví dụ: báo cáo năm ngoái về người dùng đặt món cho cả nhóm. Nếu đã có câu trả lời, chúng ta không cần hỏi lại từ đầu.
    - Cẩn thận: xem ngày làm, số người và cách làm. Bối cảnh có thể đã đổi, nên dùng như điểm xuất phát chứ chưa phải kết luận.
    - AI giúp: tóm tắt những gì đã biết và chỉ ra chỗ còn trống.
  - 5. Analytics
    - Là dữ liệu về cách khách hàng thực sự dùng sản phẩm: bao nhiêu người bỏ giỏ hàng, rời ở bước nào.
    - Ví dụ: nhiều người rời ở màn hình thanh toán. Số liệu cho chúng ta biết chuyện đó xảy ra.
    - Cẩn thận: analytics cho biết cái gì xảy ra, không cho biết vì sao. Phần vì sao là việc của interview.
    - AI giúp: đọc bảng dữ liệu export và nêu chỗ bất thường. Con số vẫn do chúng ta kiểm lại.
  - 6. Meeting and decision notes
    - Lưu lại những gì team đã thảo luận và thống nhất trong quá trình làm việc: bàn gì, chọn hướng nào, bỏ phương án nào.
    - Ví dụ: ghi chú họp cho biết team đã bỏ tính năng hẹn giờ giao vì tốn công. Biết trước thì chúng ta không đề xuất lại một ý đã bị loại.
    - Cẩn thận: ghi chú thường thiếu lý do, và mỗi người nhớ một kiểu. Chỗ nào không rõ thì ghi lại để hỏi.
    - AI giúp: rút ra các quyết định cùng lý do đã ghi.
  - Có một cách gom sáu nguồn này cho dễ nhớ. PRD, past research và meeting notes cho biết team nghĩ gì. Tickets và reviews cho biết khách hàng nói gì. Analytics cho biết khách hàng làm gì. Nếu ba nhóm này nói khác nhau thì đó chính là chỗ đáng tìm hiểu.
  - AI có thể đọc nhiều tài liệu cùng lúc, giúp chúng ta nhìn lại những thông tin vốn nằm rải rác ở nhiều nơi.
  - Tất nhiên, tài liệu chỉ cho biết những gì đã được ghi nhận. Với những điều chưa có câu trả lời, chúng ta sẽ hỏi trực tiếp người dùng ở phần Understand Our Users.

  > với project của bạn, nguồn nào đang có sẵn, và các file này nên đưa vào AI ở định dạng file nào?
- 🎨 Visual hint: Lưới 3 cột, 2 hàng; mỗi ô có đường kẻ đậm phía trên, icon Material Symbols tím, tiêu đề đậm và một dòng mô tả; một dòng chốt bên dưới.

---

### NUMBERED · Existing sources
- Kicker: Sources
- Title: What each source shows,\n*and what it misses*
- On-slide:
  - 01 · Support tickets and chats: shows problems of people who are stuck right now; watch out for: only people who chose to get in touch
  - 02 · Reviews and forums: shows customers in their own words; watch out for: usually people who love it or are really annoyed
  - 03 · Sales and CS calls: shows what customers need and can’t find yet; watch out for: many haven’t bought, so they aren’t users yet
  - 04 · Analytics: shows customer behaviour; watch out for: doesn’t tell you why
  - 05 · PRD and past research: shows what the team currently believes; check the source before treating it as fact
- Trạng thái: đang ẩn trên deck
- Ví dụ: có (GitLab: thư viện research thử hypothesis trên bốn nguồn)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta vừa xem team thường có những tài liệu nào. Giờ xem mỗi nguồn cho biết điều gì, và nên cẩn thận ở điểm nào.
  - 1. Support tickets and chats
    - Đến từ những người đang gặp vấn đề, nên tín hiệu thường khá rõ.
    - Nhưng chúng ta chỉ nghe được từ những người chủ động liên hệ.
  - 2. Reviews and forums
    - Là điều khách hàng tự chia sẻ, bằng lời của chính họ.
    - Có điều, người viết thường là người rất thích hoặc rất bực.
  - 3. Sales and CS calls
    - Giúp chúng ta biết khách đang cần gì mà chưa tìm thấy.
    - Nhưng nhiều cuộc gọi đến từ người chưa mua, tức là chưa phải user.
  - 4. Analytics
    - Cho thấy khách đang làm gì, nhưng không giải thích được vì sao họ làm vậy.
  - 5. PRD and past research
    - Phản ánh những gì team đang tin. Trước khi coi đó là sự thật, chúng ta mở nguồn gốc ra kiểm tra lại.
  - Một ví dụ thực tế: thư viện research của GitLab cho phép thử một hypothesis trên bốn nguồn, gồm báo cáo research nội bộ, trích dẫn từ khách hàng, cuộc gọi của sales và ticket support.
  - (tùy chọn) Đối thủ cũng là một nguồn có sẵn, phần này nằm ở Appendix.
  - Lưu ý: các nhận xét về điểm cần cẩn thận ở mỗi nguồn lấy từ hướng dẫn thực hành của các hãng công cụ. Đây là kinh nghiệm chung, chưa phải số đo.

  > ngay hôm nay bạn lấy được nguồn nào cho project của mình, và với nguồn đó bạn cần cẩn thận điều gì?
- 🎨 Visual hint: Bảng dạng hàng, ba cột (Nguồn, Cho thấy, Cần lưu ý), đường kẻ mảnh giữa các hàng; năm hàng cùng một kiểu.

---

### IMAGE · Context comes in many formats
- Kicker: None
- Title: None (slide chỉ có hình)
- On-slide:
  - Năm ảnh, không chữ: bản PRD in ra giấy, support ticket, tường sticky note sau buổi họp, hai dashboard
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Context không chỉ là tài liệu viết. Trên slide có bản PRD in ra giấy, một support ticket, bức tường sticky note sau buổi họp và hai dashboard.
  - Chúng ta đưa được tất cả những thứ này cho AI: chụp ảnh, xuất file hoặc chép chữ. Dữ liệu thật thì ẩn danh trước khi đưa.
  - Nguồn ảnh (Wikimedia Commons): `Product Requirements Document.jpg` (CC BY-SA 4.0), `Ticket zoom with text module.png` (AGPL), `Wikipedia-Affinity.jpg` (CC BY-SA 3.0), `Matomo-v5-3-1-screenshot.png` (GPL), `Reading metrics dashboard in Superset.png` (CC BY-SA 4.0).

  > team bạn đang có thông tin nào nằm ở dạng không phải văn bản?
- 🎨 Visual hint: REAL. Collage năm ảnh, hiện lần lượt theo click; ảnh PRD lớn bên trái, bốn ảnh còn lại xếp lưới 2×2. Ảnh: ../assets/context-formats/.

---

### PROCESS · Build the context library
- Kicker: How
- Title: Bring your sources together in a\n*context library*
- On-slide:
  - Anonymise first: on your own machine, following the data rules
  - Convert to markdown: one file per document, one ID per ticket
  - Add a file header: source type, date, author and caveats for using it
  - Put it in the folder: a context folder with an index file; usage rules live in AGENTS.md
  - Ví dụ bên phải: một file header mẫu (tickets-2026-10.md): source, date, author, caveat
- Ví dụ: có (khung bên phải)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta vừa xem mỗi nguồn cho thấy gì và còn thiếu gì. Giờ làm sao đưa mấy nguồn đó cho AI mà sau này vẫn kiểm tra lại được?
  - 1. Anonymise first
    - Chúng ta ẩn danh ngay trên máy, theo data rules ở Lesson 1.
    - Ticket và ghi chú cuộc gọi thường có tên và email nằm lẫn trong nội dung. Nếu nhờ AI chuyển định dạng trước thì AI đã đọc hết tên và email rồi.
  - 2. Convert to markdown
    - Mỗi tài liệu chuyển thành một file markdown: PRD một file, mỗi báo cáo research một file.
    - Với nguồn nhiều dòng như ticket, mỗi đợt xuất gom vào một file, ticket nào cũng có ID. Nội dung giữ nguyên văn, không tóm tắt.
  - 3. Add a file header
    - Đầu mỗi file ghi vài dòng: loại nguồn, ngày, người viết và điều cần lưu ý. Như ví dụ bên phải, ticket chỉ đến từ những người đã chủ động liên hệ.
  - 4. Put it in the folder
    - Bỏ hết file vào folder context, thêm một file mục lục cho AI đọc trước.
    - Quy tắc dùng tài liệu thì ghi trong AGENTS.md, chẳng hạn chỗ nào thiếu thì ghi “chưa có nguồn”.
    - Context library là cả folder này, chứa mọi file về context của sản phẩm.
    - Ở Lesson 1, chúng ta đã gặp grounding, tức là gắn câu trả lời của AI với tài liệu được cung cấp. Context library là nơi chứa các tài liệu đó.
  - Còn nếu project mới chưa có gì để gom thì sao? Slide sau sẽ nói tới.

  > Nguồn nào trong project của bạn cần ẩn danh trước khi đưa cho AI?
- 🎨 Visual hint: Card bước line-art và ví dụ (steps-with-example). Bốn card trắng bên trái, mỗi card một hình line-art, tên bước và một mô tả, mũi tên xuống giữa các card, mỗi card một click. Bên phải khung ví dụ file header, hiện sau card cuối.
---

### PROCESS · Starting from scratch
- Kicker: What if you have nothing yet?
- Title: A new project:\n*where to start*
- On-slide:
  - 01 · Write down what the team believes: put it in one file and label every line as assumed
  - 02 · Gather public sources: competitors, reviews of similar apps, forums, industry reports; note the source on every line
  - 03 · Ask stakeholders quickly: product, business, support; save the answers to a file
  - Where there is no source yet, write “no source yet”. That’s where you need to ask people.
- Ví dụ: có (case mẫu Delivery App trong practice)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Với project mới hoàn toàn, chưa có tài liệu nào để gom, chúng ta làm ba việc theo thứ tự.
  - 1. Write down what the team believes
    - Chúng ta gom các giả định hiện có vào một file, mỗi dòng gắn nhãn assumed.
    - File này sẽ là đầu vào cho phần assumption ở Break the brief.
  - 2. Gather public sources
    - Gom các nguồn công khai như đối thủ, review của app tương tự, diễn đàn và báo cáo ngành.
    - Mỗi dòng đều ghi rõ nguồn.
  - 3. Ask stakeholders quickly
    - Hỏi nhanh qua vài cuộc trao đổi ngắn với product, business và support, rồi ghi câu trả lời vào file.
  - Chỗ nào chưa có nguồn thì chúng ta ghi “chưa có nguồn”. Library còn trống cũng là một kết quả hợp lệ, vì nó cho biết việc tiếp theo là đi phỏng vấn.
  - (tùy chọn) Nếu chưa có tài liệu thật để thử, chúng ta dùng case mẫu Delivery App trong practice.
  - Giờ sang phần hai, Break the brief.

  > project hiện tại của bạn đã có gì trong library, và phần nào còn là “chưa có nguồn”?
- 🎨 Visual hint: PROCESS. Ba bước nối nhau bằng mũi tên, mỗi bước một hình line-art; khung viền ink chứa câu chốt ở dưới.

---

### RECAP · Feed
- Kicker: Recap · Feed
- Title: Feed AI what\n*the team knows*
- On-slide:
  - AI only knows what you give it, so start from what the team already has.
  - Bring the sources into one context library: hide names, convert to markdown, add a header, put it in a folder.
  - A new project with nothing yet: write down what the team believes, gather public sources, ask stakeholders.
  - Khung dưới (tím nhạt): Your turn · type it in chat · Which source in your project is still “no source yet”?
- Ví dụ: None.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng ở đây một chút trước khi sang phần Break the brief. Phần Feed có ba ý cần mang đi.
  - 1. AI chỉ biết những gì bạn đưa cho nó, nên chúng ta bắt đầu từ những gì team đã có.
  - 2. Chúng ta gom nguồn vào một context library: ẩn danh, chuyển sang markdown, thêm file header, rồi bỏ vào một folder.
  - 3. Project mới chưa có gì thì viết ra điều team đang tin, gom nguồn công khai, rồi hỏi nhanh stakeholder.
  - Chỗ này dành cho câu hỏi của bạn. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > trong project của bạn, nguồn nào vẫn đang là “chưa có nguồn”?
- 🎨 Visual hint: LIST. Nền trắng. Ba hàng khung viền ink, mỗi hàng một icon line-art bên trái, hiện mỗi click một hàng; khung Your turn tô tím nhạt ở dưới hiện cuối.

---

## 3. Break the brief

---

### SECTION DIVIDER · Break the brief
- Num: 02
- Kicker: Part three
- Title: Break the\n*brief*
- On-slide:
  - Sub: Check the brief before you accept it
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phần hai cho thấy AI làm được nhiều việc ở Discover, nhưng kết quả chỉ đáng tin khi có chuẩn. Phần ba dùng chuẩn đó để kiểm tra chính cái brief.
  - Brief là điểm xuất phát, chưa phải sự thật. Nó thường là một giải pháp đã được đặt tên, ví dụ “cải thiện onboarding”, thay vì một vấn đề. Vì vậy phần này đi qua ba việc theo thứ tự:
    - Scope giúp chúng ta thống nhất thế nào là thành công.
    - Challenge assumptions giúp tách điều đang tin khỏi điều đã có bằng chứng.
    - Research questions biến những điều chưa biết thành câu hỏi điều tra được.
  - Mỗi việc tạo ra một file trong hub, để AI đọc được và người khác kiểm tra được.
  - Trong ba việc này có ba cách dùng AI, là những việc AI làm tốt hơn người ở bước này. Phần method chúng ta chỉ nhắc nhanh, còn thời gian chủ yếu dành cho ba cách dùng đó.
  - Câu hỏi cho lớp: Bạn đã từng nhận một brief mà giải pháp đã được đặt tên sẵn chưa?
  - Câu hỏi cho lớp: Theo bạn, brief và problem khác nhau ở đâu?
  - Câu hỏi cho lớp: Brief gần nhất bạn nhận viết gì?

  > Lần gần nhất chúng ta nhận một brief, chúng ta đã hỏi lại điều gì?
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### DIAGRAM · Three ways to use AI in a chain
- Kicker: Overview
- Title: What to do before accepting a brief
- On-slide:
  - The business brief goes through Brief to problem, Challenge the scope, Find assumptions in documents, then becomes a research question
  - Each step produces something you save to the hub, and that becomes the input for the next step
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi nhận brief, chúng ta kiểm tra nó qua ba việc, và việc nào cũng có AI hỗ trợ. Thứ tự đi từ điều quan sát được đến điều cần học.
  - 1. Brief to problem
    - AI tách brief thành mục tiêu, vấn đề, giải pháp, assumption và ràng buộc.
    - Sau đó AI viết lại phần giải pháp thành một câu vấn đề.
  - 2. Challenge the scope
    - Sau khi có scope nháp, AI chỉ ra những chỗ scope dễ sai.
    - Chúng ta mang các câu hỏi đó đi hỏi người thật.
  - 3. Find assumptions in documents
    - AI liệt kê những điều brief đang tin, kèm quote.
    - AI đối chiếu với research có sẵn, để chúng ta xếp theo mức cần kiểm chứng.
  - 4. Research question
    - Đây là kết quả cuối cùng. Các assumption ưu tiên được viết thành câu hỏi để đi hỏi user.
- 🎨 Visual hint: DIAGRAM. Ba box line-art nối bằng mũi tên ngang, ba box cùng một kiểu, hiện từng box theo click; brief đi vào từ trên, research question đi ra ở dưới.

---

### NUMBERED · Scope in the brief
- Kicker: Definition
- Title: Scope\n*in a brief*
- On-slide:
  - What: a brief can be a product brief or a design brief; it doesn’t always come from the business. Scope is what we clarify from that brief. It covers the question to answer, the decision, outcome, metric, what we believe and the agreement status
  - Why: agree on what success looks like before designing. A brief often arrives with a solution built in. Scope shows what’s missing or unconfirmed
  - When: do it first, before anything else in Break the brief. Before challenging assumptions and writing research questions
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi tách brief, chúng ta xem scope là gì và nó dính với brief thế nào đã.
  - 1. WHAT
    - Brief có thể là product brief hoặc design brief, nên không phải lúc nào cũng đến từ business. Scope là những gì chúng ta làm rõ từ brief đó, để mọi người hiểu việc này giống nhau.
    - Trong scope có câu hỏi cần trả lời, quyết định sẽ dựa vào câu trả lời đó, outcome, metric, những điều chúng ta đang tin và agreement status.
  - 2. WHY
    - Chúng ta thống nhất thế nào là thành công trước khi thiết kế.
    - Brief thường đưa sẵn giải pháp. Có làm scope thì mới thấy phần nào đang thiếu hoặc chưa ai xác nhận.
  - 3. WHEN
    - Trong phần Break the brief, scope là việc làm đầu tiên.
    - Làm xong scope rồi mới challenge assumption và viết research question.
- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When; hình line-art tờ brief được khoanh một phần ở góc phải tiêu đề.

---

### COMPARE · Cách dùng AI 1: brief to problem
- Kicker: What AI does
- Title: Rip the brief
- On-slide:
  - AI sorts each line of the brief into one of five types. Example from the sample Delivery App brief.
  - Goal: “This quarter’s goal: lift the share of new customers placing a second order within 30 days from 41% to 50%.”
  - Problem: “New customers often don’t understand how the app works, so they leave.”
  - Solution: “Proposed solution: add a four-step onboarding to introduce the app to new customers.”
  - Assumption: “Price is the main reason they leave.”
  - Constraint: “No price changes this quarter.”
  - The solution line, rewritten as a problem: “New customers don’t yet understand how the app works”.
- Ví dụ: có (brief mẫu của Delivery App)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ở phần method chúng ta đã nói, có brief nghe như đang nêu vấn đề nhưng thật ra đã đưa sẵn giải pháp. Có team bây giờ cũng không nhận brief một chiều nữa, mà cùng business define vấn đề.
  - Ở slide này, chúng ta nhờ AI tách brief ra năm layer để tham khảo.
  - 1. Goal
    - Mục tiêu là điều business muốn đạt, như tăng tỷ lệ khách đặt đơn thứ hai.
  - 2. Problem
    - Vấn đề là điều đang xảy ra với khách, như việc khách mới không hiểu cách app hoạt động nên bỏ đi.
  - 3. Solution
    - Giải pháp là cách làm đã được đưa sẵn, như màn hình onboarding bốn bước.
  - 4. Assumption
    - Assumption là điều team đang tin mà chưa có evidence, ví dụ brief cho rằng giá là lý do chính.
    - Câu này đọc lên cũng giống một vấn đề, nên chúng ta xem lại cách AI xếp.
  - 5. Constraint
    - Ràng buộc là giới hạn mà thiết kế phải theo, như việc quý này không đổi giá.
  - Tiếp theo, với dòng đang nêu giải pháp, AI viết lại thành câu vấn đề và không nhắc đến giải pháp nữa. Ví dụ, “Thêm onboarding bốn bước” trở thành “New customers don’t yet understand how the app works”.
  - AI cũng chỉ ra điều mà giải pháp đó đang ngầm tin, ở đây là khách rời đi vì không hiểu app, chứ không phải vì giá.
  - Cuối cùng, chúng ta đọc lại từng câu AI viết xem nghĩa có bị đổi không, rồi mới viết scope dựa trên câu vấn đề.
- 🎨 Visual hint: TABLE. Năm hàng, hai cột (Loại, Brief ghi), hiện từng hàng theo click; hình line-art nhỏ ở góc phải tiêu đề.

---

### NUMBERED · Five questions for business
- Kicker: Scope
- Title: Key *questions*
- On-slide:
  - To write the scope, we ask the business five questions.
  - 01 · Outcome: What result does the business want?
  - 02 · Success metric: How will we measure success?
  - 03 · Baseline: What’s the current figure?
  - 04 · Constraints: What time, budget or regulatory limits apply?
  - 05 · Timeline and decider: When is it needed, and who decides?
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Muốn viết được scope, chúng ta cần câu trả lời từ business. Mọi việc sau đó đều dựa vào bản scope này. Ví dụ, câu hỏi cần trả lời của app giao đồ ăn là “vì sao new customer không đặt lại sau đơn đầu tiên, và những gì có thể giữ họ lại?”.
  - Câu hỏi có hai tầng. Tầng cao nói về vision và mission, tức là sản phẩm tồn tại để giải quyết việc gì cho người dùng. Tầng thấp hơn là những câu gửi cho business, gồm năm câu trên slide.
  - 1. Outcome
    - Chúng ta hỏi business muốn đạt kết quả gì. Không hỏi thì mỗi người hiểu mục tiêu một kiểu, và team dễ thiết kế cho điều mình tự đoán.
    - Ví dụ, “giữ khách quay lại” khác “tăng doanh thu”.
  - 2. Success metric
    - Đây là cách đo thành công. Có con số thì cả nhóm biết khi nào xong và có chuẩn để đối chiếu.
    - Ví dụ: tỷ lệ khách đặt đơn thứ hai trong 30 ngày.
  - 3. Baseline
    - Đây là con số hiện tại. Không có điểm xuất phát thì “tăng lên 50%” không có nghĩa gì.
    - Nếu business chưa biết, chúng ta ghi là assumed và nêu ai cần xác nhận. Hoặc có những baseline chúng ta tự đo được.
  - 4. Constraints
    - Đây là ràng buộc về thời gian, ngân sách và quy định. Hỏi sớm để loại các hướng không khả thi, thay vì làm ra giải pháp rồi bị loại ở cuối.
    - Ví dụ: quý này không đổi giá.
  - 5. Timeline and decider
    - Timeline cho biết cần khi nào, và thời hạn quyết định chúng ta làm được bao nhiêu.
    - Decider là người xác nhận scope. Không biết ai quyết thì scope còn pending, và mọi việc sau dựa trên một thứ chưa ai đồng ý.
- 🎨 Visual hint: SCHEMATIC. Năm card line-art cùng cấp: hình ở trên, số tím, tên mục, một câu hỏi.
---

### IMAGE · A scope example
- Kicker: Example
- Title: A sample *scope*
- On-slide:
  - Ảnh một trang scope từ case Travel Buddy trong hub
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta vừa xem năm câu hỏi cho business. Đây là một bản scope đã viết, lấy từ case Travel Buddy và đang hiển thị trong hub. 
  - 1. Business question
    - Câu này viết bằng lời của business, không phải lời của chúng ta.
  - 2. Outcome và success metric
    - Mỗi cái một dòng.
  - 3. Người xác nhận, ngày và trạng thái
    - Nằm ở cuối trang.
  - Tình huống này gần với mức no access, tức là chưa gặp được PO và business. Dù vậy, một scope có nhãn assumed vẫn tốt hơn một brief giấu assumption.

  > trong trang scope này, bạn sẽ hỏi lại business dòng nào đầu tiên?
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

---

### STATEMENT · AI prepares, people answer
- Kicker: A note on analysing scope
- Title: Don’t let AI\n*answer for stakeholders.*
- On-slide:
  - Scope states what success looks like and who confirms it. Ask AI to draft questions and challenge the scope, but the answers must come from stakeholders, such as the PO, BA or business.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta vừa xem cách hỏi business để viết scope, tức là bản ghi thế nào là thành công và ai xác nhận điều đó. Trước khi nhờ AI phản biện scope, có một lưu ý: đừng để AI trả lời thay stakeholder, ví dụ PO, BA hay business.
  - AI giúp soạn câu hỏi, soạn nháp ghi chú và gợi ý điều cần hỏi thêm.
  - Còn câu trả lời về mục tiêu, metric và ràng buộc phải đến từ chính các stakeholder của chúng ta.
  - Lý do là các nghiên cứu về AI trả lời thay cho thấy AI hay chọn những câu trả lời dễ nghe (nguồn 6). Với stakeholder, AI còn bịa ra dữ kiện business và metric nghe rất hợp lý.
  - Ví dụ, chúng ta nhờ AI đóng vai một stakeholder của app giao đồ ăn. Nó trả lời rất tự tin rằng mục tiêu tỷ lệ đặt đơn thứ hai là 60%. Con số này không nằm trong tài liệu nào của team. (Hoặc nó có thể lấy con số từ các product khác.)
  - Nếu ghi nó vào scope như một câu trả lời, thì mọi bước sau đều dựa trên một con số bịa.
  - Vì vậy chúng ta không để ai trả lời thay stakeholder hay user. Câu trả lời mô phỏng (simulator) không phải evidence.
- 🎨 Visual hint: TYPOGRAPHIC. Tiêu đề lớn, một dòng ngắn bên dưới, không thêm gì khác. Nền đen, chữ trắng.

---

### NUMBERED · Cách dùng AI 2: challenge the scope
- Trạng thái deck: slide này đang bị ẩn trong deck (ghi nhận 2026-11-30). Giữ trong outline cho tới khi xác nhận ẩn tạm hay bỏ hẳn `[to confirm]`
- Kicker: AI use 2
- Title: Challenge\n*the scope*
- On-slide:
  - Example: AI challenging the sample Delivery App scope
  - 01 · “New customer” has no definition
  - 02 · No one has confirmed the scope, yet there’s a timeline
  - 03 · The cancellation guardrail could pass just because the cancel button is hidden
  - Each line comes with a question for real people
- Ví dụ: có (scope mẫu của Delivery App)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Vậy AI có thể làm gì? Chúng ta đưa AI bản scope nháp và nhờ nó đóng vai người phản biện, không phải đóng vai PO. Với mỗi chỗ scope có thể sai, AI nêu ai sẽ phản đối, dấu hiệu sớm, và một câu hỏi để hỏi người thật.
  - Trên scope mẫu, AI chỉ ra ba chỗ.
  - 1. “New customer” chưa có định nghĩa
    - AI không biết “new customer” ở công ty chúng ta nghĩa là gì, nên câu hỏi là: khi nói new customer, anh chị tính những ai?
  - 2. Chưa ai xác nhận scope mà đã có timeline
    - Agreement status còn pending mà đã lên kế hoạch cho sáu tuần.
  - 3. Guardrail về huỷ đơn có thể đạt chỉ vì nút huỷ bị ẩn
    - Guardrail là chỉ số không được xấu đi khi chúng ta tăng chỉ số chính. Ở đây là tỷ lệ huỷ đơn không được tăng.
    - Ẩn nút huỷ thì tỷ lệ huỷ giảm, nhưng khách bị kẹt chứ không hài lòng hơn.
  - Đây là danh sách giả thuyết để chúng ta đem đi hỏi, chưa phải sự thật về business. Vì vậy chúng ta chọn hai câu đáng hỏi nhất và ghi vào scope thành việc cần xác nhận.

  > với scope của bạn, người phản đối chắc chắn sẽ hỏi câu nào trước?
- 🎨 Visual hint: NUMBERED. Ba hàng ngang nền trắng viền ink: số tím, chỗ scope dễ sai, câu hỏi cho người thật; ngăn cách bằng đường kẻ. Hình line-art nhỏ ở góc phải tiêu đề.

---

### PROCESS · Cách dùng AI 3: mine assumptions
- Kicker: AI use 3
- Title: Find assumptions\n*in documents*
- On-slide:
  - Trái: bốn card bước (hình line-art nhỏ, tên bước, một câu mô tả), hiện từng card theo click
  - 01 · Give it documents: brief, PRD or past research, with numbered lines
  - 02 · AI returns assumptions: grouped by type, each with a quote and its location
  - 03 · Check: open each location: does it match the document and the scope?
  - 04 · Cross-check: AI checks the context library: validated or needs evidence
  - Phải: ảnh file assumptions-map.md của Travel Buddy (`../assets/example-assumptions.png`), chú thích “Travel Buddy’s assumptions-map.md: type, Importance, Evidence and source.”
- Ví dụ: có (brief mẫu: 18 dòng, 17 dòng đạt; ảnh Travel Buddy; xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cách dùng AI 2 đã giúp chúng ta rà lại bản scope. Giờ đến cách dùng AI 3: xem brief và các tài liệu có sẵn còn đang tin điều gì mà chưa nói ra. Giả định nguy hiểm nhất thường nằm sau câu nói về giải pháp. Ví dụ, “Onboarding sẽ giữ chân khách” đang ngầm nói rằng khách rời đi vì không hiểu app.
  - 1. Give it documents
    - Chúng ta đưa AI brief, PRD hoặc research cũ. Với brief ngắn như bản mẫu của Delivery App, chúng ta đánh số dòng để AI chỉ đúng chỗ.
    - Với tài liệu dài, chúng ta nhờ AI ghi vị trí theo đề mục hoặc số trang.
  - 2. AI returns assumptions
    - AI chia theo loại assumption, dựa trên tài liệu chúng ta đưa.
    - Mỗi assumption kèm vị trí trong tài liệu và quote chép nguyên văn. Ảnh bên phải là bảng assumption của dự án mẫu Travel Buddy, lưu thành file assumptions-map.md. Mỗi dòng theo mẫu “We believe that…”.
  - 3. Check
    - Chúng ta mở đúng chỗ AI ghi và đối chiếu bằng mắt xem assumption có nói đúng với tài liệu không, và có lệch ra khỏi scope không.
    - Ví dụ, AI ghi “Quý này không đổi giá” ở dòng 2, nhưng câu đó nằm ở dòng 6. Vậy dòng này không đạt. Trên brief mẫu có 17 trong 18 dòng đạt.
  - 4. Cross-check
    - Chúng ta nhờ AI đối chiếu các assumption với research có sẵn trong context library, rồi chấm Importance và Evidence cho từng dòng, kèm nguồn evidence hoặc “None”.
    - Ví dụ dòng 1 trong ảnh, người địa phương sẵn sàng làm hướng dẫn viên: Importance 5, Evidence 1, nguồn “None” vì chưa phỏng vấn người địa phương nào. Quan trọng cao mà evidence thấp thì đây là chỗ cần kiểm chứng trước.
    - Với cái cần thêm evidence, AI có thể làm thêm desk research, và chúng ta kiểm lại nguồn trước khi tin.

  > assumption nào trong project của bạn đang phải ghi “None” ở cột nguồn?
- 🎨 Visual hint: SCHEMATIC. Bốn card bước line-art bên trái (khuôn steps-with-example), hiện từng card theo click; ảnh ví dụ bên phải.

---

### TABLE · Kiểm tra assumption
- Kicker: Example
- Title: Check the\n*assumptions*
- On-slide:
  - Four Delivery App assumptions, three check results
  - A four-column table: Assumption, Type, Evidence, Validation
  - Customers struggle to pick or change a delivery slot | Problem | picked the wrong slot, order arrived mid-meeting (R01, I01 turn 04); couldn’t change the slot after ordering (F02, I02 turn 04) | Passed
  - Price is the main reason customers leave | Problem | too pricey, half the price at the restaurant (F07); against: the wait bothers more than the price (I02 turn 10) | Failed
  - New customers turn on push notifications and read them | User | “Send a push notification to prompt a reorder” (B04); no source from users yet | Not yet tested, needs user interview
  - The reorder rate rises 9 points in one quarter | Business | “from 41% to 50%” (B01); no source for the one-quarter timeframe | Not yet tested, ask stakeholders
  - Source code key: B brief, R review, F forum, I01 and I02 interview transcript
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Giờ chúng ta xem bước 2, 3 và 4 trên bốn assumption của Delivery App. Mỗi cái có loại (user, business, problem hoặc solution), evidence và một trong ba kết quả kiểm tra. Một assumption có thể có nhiều evidence từ các nguồn khác nhau. Mã ở cuối mỗi evidence cho biết nguồn: B là dòng của brief, R là review công khai, F là bài trên diễn đàn, I01, I02 là transcript phỏng vấn, kèm số lượt.
  - Ba kết quả kiểm tra là Passed, Failed và Not yet tested. Passed là có evidence ủng hộ và không có gì đi ngược. Failed là evidence đi ngược, hoặc AI trích sai nguồn. Not yet tested là chưa có nguồn nào ngoài brief, nên chúng ta cần thêm một buổi hỏi stakeholder hoặc một buổi phỏng vấn user.
  - 1. Khách gặp vấn đề ở bước chọn hoặc đổi khung giờ giao (problem)
    - Có hai nguồn nói chọn nhầm khung giờ: một review và một lượt phỏng vấn (R01, I01 turn 04). Có thêm một bài diễn đàn và một lượt phỏng vấn nói không đổi được khung giờ (F02, I02 turn 04).
    - Không nguồn nào đi ngược, nên Passed.
  - 2. Giá là lý do chính khiến khách rời đi (problem)
    - Brief nói thẳng điều này, và trên diễn đàn có người chê giá cao (F07).
    - Nhưng một lượt phỏng vấn nói thời gian chờ làm phiền hơn giá (I02 turn 10), đi ngược. Dòng này Failed.
  - 3. Khách mới bật thông báo đẩy và sẽ đọc nó (user)
    - Brief không nói điều này, nhưng giải pháp ở B04 chỉ chạy được nếu nó đúng. Đây là assumption ngầm trong giải pháp, và chưa có nguồn nào từ người dùng.
    - Chúng ta cần user interview.
  - 4. Tỷ lệ đặt lại tăng 9 điểm trong một quý (business)
    - Nằm ngầm trong mục tiêu ở B01, từ 41% lên 50%. Chưa có nguồn nào nói 9 điểm làm được trong một quý.
    - Chúng ta cần hỏi stakeholder.
  - Evidence trong project của chúng ta có thể đến từ user interview, testing report hay ticket hỗ trợ, và mã ID cho biết nguồn nào.
  - Chúng ta thường có rất nhiều assumption chưa kiểm chứng hoặc không đạt, và không kiểm chứng hết được. Slide sau trả lời: cái nào làm trước, cái nào làm sau, và AI giúp ở bước đó thế nào.

  > trong project của bạn, assumption nào đang ở trạng thái chưa kiểm chứng?
- 🎨 Visual hint: TABLE. Bốn hàng, bốn cột, hiện từng hàng theo click; mỗi ô Evidence có hai đến ba dòng, mỗi dòng kèm mã nguồn trong ngoặc; nhãn Kiểm tra có ba kiểu viền (liền, nét đứt, chấm); chú thích mã nguồn ở dưới bảng.
- Ghi chú đồng bộ: slide này thay slide “Cách dùng AI 4: Kiểm tra evidence trong hub” (2026-11-29), vì bước 4 Cross-check đã nằm trong slide Cách dùng AI 3. Cột Type và ba kết quả kiểm tra là cách phân loại của deck, kết quả đã lưu của brief mẫu không ghi loại cho các dòng này `[to confirm]`

---

### DIAGRAM · Assumption map
- Kicker: Traditional Assumption Map
- Title: Assumption *map*
- On-slide:
  - You can’t work through every unvalidated assumption
  - AI proposes the order, you decide what comes first
  - Two axes: Importance (more, less) and Evidence (weak, strong)
  - 01 · High importance, weak evidence: test first
  - 02 · High importance, strong evidence: check early
  - 03 · Low importance, weak evidence: watch later
  - 04 · Low importance, strong evidence: safe to proceed
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta vừa có ba kết quả kiểm tra: đạt, không đạt và chưa kiểm chứng. Assumption chưa kiểm chứng cần thêm việc, như một buổi hỏi stakeholder hoặc phỏng vấn user. Chỉ vài cái thì chúng ta làm hết. Nhưng thường có rất nhiều assumption chưa kiểm chứng hoặc không đạt, mà thời gian có hạn. Vì vậy câu hỏi tiếp theo là cái nào làm trước, cái nào làm sau.
  - Đây là cách làm truyền thống (traditional) từ trước đến nay: team tự xếp từng assumption lên bản đồ hai trục, thường bằng một buổi workshop với sticky note. Chúng ta vẫn dùng bản đồ này, nhưng để AI đề xuất vị trí trước.
  - AI giúp ở đúng chỗ này. Chúng ta đưa AI danh sách assumption chưa kiểm chứng và không đạt, kèm scope và quyết định sắp tới. AI đề xuất mức quan trọng (nếu sai thì ảnh hưởng thế nào tới quyết định), mức evidence đang có, thứ tự nên làm, và cách kiểm chứng phù hợp: hỏi stakeholder hay phỏng vấn user. Chúng ta xem lại rồi quyết.
  - Bản đồ giả định xếp mỗi giả định theo hai trục: mức quan trọng và mức bằng chứng đang có.
  - 1. Ô 01: Test first
    - Quan trọng cao mà bằng chứng yếu, nên chúng ta kiểm chứng trước khi thiết kế.
    - Đây là chỗ để chọn ba giả định hàng đầu.
  - 2. Ô 02: Check early
    - Quan trọng cao và bằng chứng mạnh, nên chúng ta kiểm tra nhanh trước khi cam kết.
  - 3. Ô 03: Watch later
    - Quan trọng thấp, bằng chứng yếu. Chúng ta theo dõi sau, lúc này chưa cần nghiên cứu.
  - 4. Ô 04: Safe to proceed
    - Quan trọng thấp, bằng chứng mạnh. An toàn để đi tiếp.
  - Vị trí do chúng ta quyết, vì mức quan trọng và bằng chứng phụ thuộc vào bối cảnh mà AI không có. AI đề xuất và nêu lý do, rồi hỏi lại bằng chứng.
  - Lưu ý, ở slide này bằng chứng yếu nằm bên trái. Một số bản ma trận đảo trục, như ví dụ ở Appendix, nên chúng ta luôn đọc nhãn trục trước khi đọc vị trí.

  > trong project của bạn, giả định nào nằm ở ô 01, và vì sao bạn chắc rằng bằng chứng của nó còn yếu?
- 🎨 Visual hint: SCHEMATIC. Ma trận 2×2 bên trái, ảnh tay đang xếp sticky note bên phải (../assets/slide-photos/).

---

### MILESTONE · Discussion: Cho AI đóng vai người dùng
- Title: Let AI play the user?
- On-slide:
  - Sub: Someone says: “We have AI now, so let it play the user and skip interviews.” Do you agree?
- Kiểu thảo luận: Phản biện
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta đã có danh sách assumption quan trọng mà evidence còn ít. Trước khi bàn cách kiểm chứng, chúng ta nghe thử một ý kiến.
  - Có người nói: “Có AI rồi, cho AI đóng vai người dùng là đủ, khỏi phỏng vấn.” Bạn đồng ý thì gõ A, không đồng ý thì gõ B. Rồi mời mỗi bên một bạn nói lý do.
  - Bên đồng ý hay nói:
    - Nhanh, rẻ, không phải hẹn ai.
    - Dùng để chạy thử câu hỏi thì được.
  - Bên không đồng ý hay nói:
    - AI trả lời nghe rất hợp lý, nhưng đó là câu trả lời trung bình, không phải chuyện của một người thật.
    - Assumption đang thiếu evidence. AI đoán thì vẫn là đoán.
  - Hai bên đều có ý đúng. AI giúp chuẩn bị và chạy thử câu hỏi, còn evidence phải đến từ người thật, giống slide “Đừng để AI trả lời thay stakeholder”. Tiếp theo, chúng ta viết assumption thành research question.

  > bạn đồng ý hay không đồng ý, và vì sao?
- 🎨 Visual hint: Nền tím như slide Activity; line-art trắng hai người đang trò chuyện, hai bong bóng có ký hiệu theo nội dung; tiêu đề lớn và một câu căn giữa.

---

### FORMULA · Research question formula
- Kicker: Formula
- Title: Write a *research question*
- On-slide:
  - What do we need to understand about [behaviour, problem, context] to [make a decision]?
  - Example: the assumption “Customers abandon orders because they can’t change the delivery slot” becomes the research question “What do customers do and think when they need to move a delivery slot, and what makes them give up?”
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Research question là câu hỏi chúng ta cần trả lời để xác nhận hoặc bác một giả định. Giờ chúng ta xem cách viết. Công thức có hai chỗ trống: điều cần hiểu về hành vi, vấn đề hay bối cảnh, và quyết định mà câu trả lời sẽ phục vụ.
  - 1. Assumption
    - Ví dụ, giả định “Customers abandon orders because they can’t change the delivery slot”.
  - 2. Research question
    - Giả định đó trở thành câu hỏi về việc khách làm gì và nghĩ gì ở đúng thời điểm đó.
    - Câu hỏi không chứa sẵn đáp án, và cũng không trả lời được bằng có hoặc không.
  - Có hai điều chúng ta cần giữ. Một là hỏi về hành vi và bối cảnh, không hỏi ý kiến. Hai là mỗi research question gắn với một giả định và một quyết định.
  - Slide sau cho thấy các kiểu câu chưa tốt và cách viết lại từ đúng giả định này.

  > nếu viết giả định hàng đầu của bạn thành câu hỏi theo công thức này, câu đó sẽ ra sao?
- 🎨 Visual hint: TYPOGRAPHIC. Công thức lớn ở giữa, hai chỗ trống đánh dấu bằng ngoặc vuông; ví dụ bên dưới. Nền tím, chữ trắng, hai card trắng.

---

### COMPARE · Research questions: chưa tốt và viết lại
- Kicker: Example
- Title: Weak and *rewritten*
- On-slide:
  - One assumption about delivery slots, four common question types
  - A three-column table: Question type, Weak, Rewritten
  - Yes/no: “Do customers abandon orders because they can’t change the slot?” becomes “What do customers do when they need to move a delivery slot, and what makes them give up?”
  - Preference test: “Do customers prefer a blue or a green change-time button?” becomes “What do customers usually base their delivery slot choice on?”
  - Hypothetical: “If there were a change-slot button, would customers use it?” becomes “The last time customers needed to change a slot, what did they do?”
  - Fishing for feedback: “What do customers think of the app?” becomes “What difficulties do customers have when choosing a delivery slot?”
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Có công thức rồi, giờ chúng ta xem bốn kiểu câu hay gặp mà chưa tốt và cách viết lại, đều từ assumption về khung giờ giao.
  - 1. Yes/no
    - Người trả lời chỉ gật hoặc lắc, và chúng ta không biết vì sao.
    - Viết lại thành câu hỏi về việc khách làm gì.
  - 2. Preference test
    - Câu hỏi về nút xanh hay xanh lá không nói gì về việc khách có bỏ đơn hay không.
    - Viết lại thành câu hỏi về điều khách dựa vào khi chọn.
  - 3. Hypothetical
    - Khách nói “có” với một tính năng chưa tồn tại, nhưng điều đó không đo được hành vi thật.
    - Viết lại thành lần gần nhất họ gặp tình huống đó.
  - 4. Fishing for feedback
    - “Nghĩ gì về app” quá rộng, câu trả lời lan ra mọi hướng.
    - Viết lại thành một bước cụ thể.
  - AI soạn research question cho từng assumption hàng đầu bằng prompt trung tính. Bạn cắt câu dẫn dắt hoặc câu hỏi sở thích, sửa câu quá rộng hay quá hẹp, rồi quyết danh sách. Mỗi câu còn phải gắn với đúng một assumption và một quyết định, và chúng ta biết tìm câu trả lời ở đâu: file, desk research, phỏng vấn hay data. Danh sách này là đầu vào của research plan và phỏng vấn.

  > trong research question nháp của bạn, câu nào thuộc một trong bốn kiểu chưa tốt này?
- 🎨 Visual hint: TABLE. Bốn hàng, ba cột, hiện từng hàng theo click; cột Chưa tốt chữ xám, cột Viết lại chữ đậm hơn.


---

### STATEMENT · Takeaway: AI viết câu hỏi, chúng ta kiểm tra
- Kicker: Takeaway
- Title: AI writes the questions,\n*you check them*
- On-slide:
  - Know the format, know good from weak, and trace every interview question back to a research question and an assumption.
  - Chuỗi ba khối nối bằng mũi tên ngược: Interview question ← Research question ← Assumption (hiện theo click)
- Ví dụ: có (khung giờ giao của Delivery App, xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta vừa xem bốn kiểu research question chưa tốt. Điều cần mang về cho cả phần này là: dù AI viết câu hỏi, chúng ta vẫn phải biết câu hỏi đúng trông như thế nào thì mới biết AI làm đúng hay sai.
  - 1. Biết cách viết
    - Chúng ta nhớ công thức: điều cần hiểu về hành vi, vấn đề hay bối cảnh, và quyết định mà câu trả lời phục vụ.
    - Chúng ta nhận ra bốn kiểu viết sai: yes/no, hỏi sở thích, hỏi giả định, hỏi chung chung. AI vẫn hay viết ra những kiểu này, nên đây là chỗ chúng ta cắt và sửa.
  - 2. Biết đi ngược lại
    - Mỗi interview question phải đi ngược về được một research question, và mỗi research question phải đi ngược về được một assumption. Ví dụ, câu “Lần gần nhất bạn cần đổi khung giờ giao, bạn đã làm gì?” thuộc câu hỏi về việc khách làm gì khi đổi khung giờ, và câu đó bắt nguồn từ giả định khách bỏ đơn vì không đổi được khung giờ.
    - Câu nào đi ngược không được thì AI đang tự thêm câu, hoặc chúng ta đã bỏ sót một bước. Ngược lại, assumption quan trọng mà chưa có câu hỏi nào thì AI đã bỏ sót.
  - Chỗ nào đứt thì sửa trước khi đi tiếp sang phỏng vấn.
  - Chỗ này dành cho câu hỏi của bạn về phần Break the brief. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > lấy một interview question trong danh sách nháp của bạn, nó đi ngược về research question và assumption nào?
- 🎨 Visual hint: STATEMENT. Nền tím đậm, tiêu đề lớn, một câu hỗ trợ, ba khối trắng nối bằng mũi tên.

---

## 4. Research plan

---

### SECTION DIVIDER · Research plan
- Kicker: None
- Title: Research\n*plan*
- On-slide:
  - Num: 03
  - Sub: Every open question gets its own way to answer it
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta đã có research question. Trước khi hẹn bất kỳ ai, chúng ta lập research plan cho cả giai đoạn Discover.
  - Ý chính của phần này là mỗi câu hỏi chọn cách trả lời riêng. Phỏng vấn là một trong các cách, không phải lựa chọn mặc định.
  - Có một tip nhỏ về research plan:
    - Research plan cho chúng ta biết, để hoàn thành một project hay một task thì nên dùng method nào.
    - Có plan rồi thì AI cũng lập kế hoạch tốt hơn.
    - Khi bạn làm research, AI còn có thể dựa vào plan để nhắc bước tiếp theo.
  - Câu hỏi cho lớp: Mọi người đã từng viết research plan chưa?
  - Câu hỏi cho lớp: Theo bạn, research plan dùng để làm gì?

  > lần gần nhất team bạn cần tìm hiểu một điều, ai chọn method và chọn dựa trên gì?
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### TABLE · Match the question to a source
- Kicker: Pick the source
- Title: Match the question *to a source*
- On-slide:
  - A three-column table: You need to know, Look here first, It won’t tell you
  - What the team already knows | Context library: past research, tickets, reviews | What nobody wrote down
  - What the market and rivals do | Desk research, competitor analysis | Your own users
  - What users do, and how much | Analytics, logs, tickets | Why
  - Why, and in what context | Interview, observation | How many people
  - How many hit it or think it | Survey, once you know what to ask | What you don’t know to ask
  - Limits, and who decides | Stakeholders | How users behave
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Mỗi research question hỏi một loại điều khác nhau, nên nguồn trả lời cũng khác nhau. Chúng ta đọc từng ô: cần biết gì, xem ở đâu trước, và nguồn đó không trả lời được gì.
  - Điều người ta làm là evidence mạnh hơn điều người ta nói. Sơ đồ này là tổng hợp của khoá, dựa trên hai trục của NN/g: nói và làm, vì sao và bao nhiêu.

  > trong project của bạn, câu nào đang được đem đi phỏng vấn mà thật ra analytics đã trả lời được?
- 🎨 Visual hint: DIAGRAM. Bản đồ hai trục (say / do, why / how many) gồm Interview, Observation, Survey, Analytics; cột trái là ba nguồn xem trước hoặc hỏi.

---

### PROCESS · Three ways to use AI on the plan
- Kicker: Three ways to use AI
- Title: AI drafts the options, *you choose*
- On-slide:
  - 01 · What do we already know? AI: checks each question against the context library and cites source IDs. You: open every ID.
  - 02 · Pick a method per question. AI: proposes two different methods and what each one cannot answer. You: choose one and estimate the effort.
  - 03 · Challenge the plan. AI: finds rows where no result would change the decision. You: cut rows and set the order.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - 1. Đã có gì rồi
    - AI đối chiếu từng research question với context library, kèm ID nguồn và quote. Chỗ chưa có nguồn thì ghi “chưa có nguồn”. Chúng ta mở từng ID để kiểm.
  - 2. Chọn method cho từng câu
    - AI đề xuất hai method khác loại và nói mỗi cái không trả lời được gì. Chúng ta chọn một và ước lượng công sức.
  - 3. Phản biện plan
    - AI tìm những dòng mà kết quả nào cũng ra cùng một quyết định. Chúng ta cắt dòng và xếp thứ tự, rồi thống nhất với stakeholder.

  > trong ba cách này, cách nào giúp bạn tiết kiệm nhiều nhất?
- 🎨 Visual hint: DIAGRAM. Đen trắng. Ba cột đi từ trái sang phải, nối bằng mũi tên; hai làn “AI does” và “You do” cắt ngang ba cột; hiện từng cột theo click.

---

### SPLIT · Prompt to pick a method
- Kicker: Prompt
- Title: One question *at a time*
- On-slide:
  - Prompt: For this research question: [paste one question]. Propose two different kinds of method. For each: what it answers, what it cannot, who or what data it needs, and the effort. At least one is not an interview. Do not suggest running both.
  - Skip “write a research plan”: a broad prompt tends to return a template.
  - Watch the default: AI often suggests interviews even when behaviour data fits better.
  - Give it context first: brief, scope and what is already in the library.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là prompt cho cách dùng thứ hai. Chúng ta đưa từng research question vào, không nhờ AI viết cả research plan.
  - AI hay gợi ý phỏng vấn cả khi câu hỏi cần dữ liệu hành vi. NN/g ghi nhận điều này từ kinh nghiệm của tác giả, không phải từ một nghiên cứu đo lường.

  > nếu bạn chỉ được chạy một method cho câu hỏi quan trọng nhất, bạn chọn gì?
- 🎨 Visual hint: Prompt vẽ thành ô chat (khung trắng bo góc, hàng icon bên dưới) ở bên trái, ba ghi chú bên phải.

---

### TABLE · Delivery App research plan
- Kicker: Example
- Title: Delivery App *research plan*
- On-slide:
  - A four-column table: Research question, Already have, Method, Changes the decision if
  - What do customers do when they need to move a slot? | R01, F02; I01 turn 04; I02 turn 04 | Support tickets and change or cancel events, then interviews | Most cancellations are not about the slot
  - Where does price sit in why they don’t order again? | I01 turn 16; I02 turns 10 and 14, in conflict | Interview customers who stopped; survey once reasons are listed | Price ranks below waiting time
  - When do customers order again? | No source yet | Analytics on when the second order happens | Day 7 is not when they come back
  - Also in the plan: Assumption · Decision · Who or data · Effort and date · Status
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Khung giờ giao đã có review, diễn đàn và hai transcript. Chúng ta xem ticket và event trước, rồi mới phỏng vấn.
  - Về giá, các nguồn đang nói ngược nhau, nên chúng ta phỏng vấn những khách đã dừng.
  - Thời điểm đặt lại chưa có nguồn. Dòng này không cần phỏng vấn ai, chỉ cần analytics. Analytics cho biết thời điểm, nhưng chưa cho biết gửi nhắc có tác dụng không; muốn biết phải thử có nhóm đối chứng.

  > trong plan của chúng ta, câu nào trả lời được mà không cần phỏng vấn ai?
- 🎨 Visual hint: TABLE. Ba hàng, hiện từng hàng theo click.

---

### IMAGE · A project timeline example
- Kicker: Example project timeline · Discovery stage
- Title: None (ảnh gần full bleed, nhãn nhỏ ở góc dưới)
- On-slide:
  - Hình: bảng timeline giai đoạn Discovery của một project: các method, ngày dự kiến, ngày bắt đầu, status
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cột Effort and date của research plan gom lại thành một timeline cho cả project. Đây là một ví dụ từ một project thật.
  - 1. Goal của giai đoạn
    - Một câu nói chúng ta cần biết gì trước khi định nghĩa bất cứ điều gì.
  - 2. Các method
    - Mỗi dòng một method, ví dụ desk research, Lean UX Canvas, competitor analysis, phỏng vấn chuyên gia và khảo sát.
  - 3. Các cột Planned, Started, Done và Status
    - Planned là kế hoạch đặt trước. Ngày bắt đầu và ngày xong ghi khi làm, còn status cho biết việc đang ở đâu.
    - Có việc chạy song song, như 1.4 và 1.5.
  - 4. Phần bên dưới
    - Là chi tiết của từng method, ví dụ 1.1 Desk research có checklist các việc cần làm.
  - Có khung này trước, cả nhóm biết chúng ta làm gì, theo thứ tự nào và đang ở đâu. Nếu business đã ấn định thời hạn, chúng ta ghi nó là constraint trong scope.

  > trong project của bạn, giai đoạn Discovery cần bao nhiêu tuần, và việc nào chạy song song được?
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; nhãn nhỏ ở góc dưới; chữ trong ảnh giữ nguyên tiếng Anh. Ảnh: assets/project-timeline-example.png.

---

### IMAGE · An evaluate-only plan example
- Kicker: Example project plan · Evaluate experience only
- Title: None (ảnh gần full bleed, nhãn nhỏ ở góc dưới)
- On-slide:
  - Hình: bảng 13 phase của một project chỉ đánh giá trải nghiệm: phase, ngày bắt đầu, ngày kết thúc, status
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ví dụ trước là một project đi từ đầu đến cuối. Còn nếu việc của chúng ta chỉ là đánh giá trải nghiệm của một sản phẩm đang có thì plan trông thế nào?
  - Đây là plan thật cho một case study về app giao đồ ăn, hiện vẫn là bản nháp, nên ngày và status còn thay đổi.
  - 1. Scope hẹp hơn
    - Chỉ có Evaluate experience: chụp lại app, vẽ user flow, task analysis, heuristic evaluation, cognitive walkthrough và usability test.
    - Không có phần tìm vấn đề từ đầu hay thiết kế giải pháp mới.
  - 2. Cách đọc bảng
    - Mỗi dòng là một phase, có ngày bắt đầu, ngày kết thúc và status.
    - Phase 2 là viết research plan. Nghĩa là research plan nằm bên trong plan của cả project.
  - 3. Việc chạy song song
    - Phase 9 và 10 gối lên các phase khác, để vừa research vừa viết.

  > việc của bạn đang là cả vòng, hay chỉ một đoạn như thế này?
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; nhãn nhỏ ở góc dưới; chữ trong ảnh giữ nguyên tiếng Anh. Ảnh: assets/project-timeline-evaluate-example.png. Nguồn: https://vannguyen2910.github.io/ai-design-workflow-template/project/food-deliver-app-public/index.html#/submission-timeline (chụp 2026-12-11, chỉ giữ cột Phase, Start, End, Status).

---

### RECAP · Research plan
- Kicker: Recap · Research plan
- Title: One question,\n*one way to answer it*
- On-slide:
  - Match each research question to its own source. Interview is one option, not the default.
  - AI drafts the options and challenges the plan. You choose the method and cut the rows.
  - Roll the plan up into a project timeline so the whole team sees the order and the status.
  - Khung dưới (tím nhạt): Your turn · type it in chat · Which question in your plan could you answer without interviews?
- Ví dụ: None.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng ở đây trước khi sang phần Understand our users. Phần Research plan có ba ý.
  - 1. Mỗi research question có cách trả lời riêng. Phỏng vấn là một lựa chọn, không phải mặc định.
  - 2. AI soạn các phương án và phản biện plan, còn chúng ta chọn method và cắt dòng.
  - 3. Chúng ta gom plan thành timeline cho cả project, để cả nhóm thấy thứ tự và trạng thái.
  - Chỗ này dành cho câu hỏi của bạn. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > trong plan của bạn, câu nào có thể trả lời mà không cần phỏng vấn?
- 🎨 Visual hint: LIST. Nền trắng. Ba hàng khung viền ink, mỗi hàng một icon line-art bên trái, hiện mỗi click một hàng; khung Your turn tô tím nhạt ở dưới hiện cuối.

---

## 5. Understand our users

---

### SECTION DIVIDER · Understand our users
- Num: 04
- Kicker: Part five
- Title: Understand\n*our users*
- On-slide:
  - Sub: From research question to interview
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta chuyển sang phần Understand our users, đi từ research question đến cuộc phỏng vấn.
  - Phần này đi qua ba việc:
    - Đầu tiên, chúng ta tách một research question thành các câu hỏi phỏng vấn.
    - Tiếp theo, chúng ta lên interview plan và script với AI, rồi thống nhất lại AI làm gì ở bước này và chúng ta kiểm tra gì.
    - Cuối cùng là quy tắc dữ liệu trước khi đưa transcript cho AI.
  - Phần nền tảng phỏng vấn (user interview, interview plan, thói quen khi phỏng vấn, chạy thử) nằm ở Appendix, khi nào lớp cần ôn thì chúng ta mở ra.
  - Phần này đi tiếp ngay từ phần trước, vì mỗi interview question phải xuất phát từ một research question.
  - Câu hỏi cho lớp: Đã ai từng phỏng vấn người dùng chưa?
  - Câu hỏi cho lớp: Theo bạn, interview question khác research question ở đâu?

  > Chúng ta đã có research question nào để mang vào phỏng vấn chưa?
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### PROCESS · From research question to interview questions
- Kicker: From plan to guide
- Title: From research question to *interview questions*
- On-slide:
  - Research question: “What do customers do and think when they need to move a delivery slot?”
  - “Tell me about the last time you wanted to change a delivery time.” (an open question that invites a story)
  - “What did you do then?” (dig into the actions)
  - “What happened next?” (dig into the outcome)
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Research question đã quyết ở phần trước. Giờ từ đó, chúng ta viết câu hỏi phỏng vấn thế nào? Một research question được tách thành năm đến tám câu hỏi phỏng vấn.
  - Lấy ví dụ app giao đồ ăn với research question: khách làm gì và nghĩ gì khi cần dời khung giờ giao. Đây là ba câu mẫu.
  - 1. “Tell me about the last time you wanted to change a delivery time”
    - Là câu mở, mời một câu chuyện cụ thể thay vì ý kiến chung.
  - 2. “What did you do then?”
    - Giúp hỏi sâu vào hành động, vì điều họ làm quan trọng hơn điều họ nói sẽ làm.
  - 3. “What happened next?”
    - Giúp hỏi sâu vào kết quả và cảm giác, và chúng ta ghi lại cả những chỗ họ im lặng.
  - Câu nào không có “nghe này” hay “giả sử bạn” là câu hỏi về quá khứ thật. Còn câu hỏi về tương lai như “bạn có muốn đổi giờ giao dễ hơn không?” chỉ nhận được câu trả lời lịch sự.
  - Chúng ta có một phép thử cho mọi câu hỏi trong guide: câu này xuất phát từ research question nào? Nếu không xuất phát từ câu nào thì bỏ. Đây cũng là ý “tìm lại được nguồn” ở phần takeaway: interview question xuất phát từ research question, còn research question xuất phát từ giả định.

  > trong guide gần nhất của bạn, câu hỏi nào không xuất phát từ research question nào?
- 🎨 Visual hint: SCHEMATIC. Hàng card nối nhau bằng mũi tên; card cuối tô purple.

---

### PROCESS · Plan with AI
- Kicker: How to
- Title: Planning *with AI*
- On-slide:
  - Interview plan: AI suggests the goal wording, participant profile and screener questions
  - Interview questions: AI drafts 8 to 10 open questions; you cut at least half and fix leading ones
  - Interview script: AI drafts the opening, questions, follow-ups and close; you trial-run it
  - Ví dụ bên phải: research question "why do users move their delivery slot after ordering?" với ba câu AI soạn, hai câu Keep, một câu Cut: leading
  - Câu chốt: AI drafts all three steps. You are still the moderator.
- Ví dụ: có (khung bên phải)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Tách được câu hỏi phỏng vấn rồi, trước khi đi phỏng vấn chúng ta chuẩn bị plan và script với AI thế nào?
  - 1. Interview plan
    - AI gợi ý cách viết goal, profile người tham gia và câu hỏi lọc.
    - Bạn quyết goal, vì chỉ bạn biết team đang cần quyết định chuyện gì.
  - 2. Interview questions
    - AI soạn 8 đến 10 câu mở từ một research question.
    - Bạn cắt ít nhất một nửa và sửa những câu dẫn dắt.
  - 3. Interview script
    - AI soạn lời mở, câu hỏi, nhánh follow-up và lời kết. Nhánh dạng “nếu user nói X thì hỏi Y” giúp giữ mạch trò chuyện mà không phải đọc script như đọc bài.
    - Bạn chạy thử một lượt trước buổi phỏng vấn. (Tùy chọn: nhờ AI dựng một trang nhỏ từ script, gồm câu hỏi theo thứ tự, ô ghi chú và timer, rồi dùng lại cho các round sau.)
  - Ví dụ bên phải: AI soạn từ research question về việc dời khung giờ giao. Câu một và câu ba giữ. Câu hai là câu dẫn dắt, vì nó gợi sẵn câu trả lời, nên cắt.
  - Cả ba bước AI chỉ ra bản nháp. Chúng ta vẫn là moderator, còn công cụ chỉ giữ cấu trúc.

  > Trong ba bước này, bước nào bạn đang làm tay lâu nhất?
- 🎨 Visual hint: Card bước line-art và ví dụ (steps-with-example). Ba card trắng bên trái (Interview plan, Interview questions, Interview script) hiện theo click, bên phải khung ví dụ câu hỏi AI soạn, câu chốt hiện cuối.
---

### IMAGE · Research plan example
- Kicker: Example research plan
- Title: None (ảnh gần full bleed, nhãn nhỏ ở góc dưới)
- On-slide:
  - Hình: Interview plan của một project khác (phỏng vấn mentor): mục Who to interview và bảng Dimension, Aim, Why
  - Nhãn: Example research plan · Interview plan
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là ví dụ một research plan, dạng interview plan cho các buổi phỏng vấn mentor.
  - Chúng ta nhìn hai phần. Phần trên là Who to interview, tức ai sẽ được phỏng vấn. Phần dưới là bảng Dimension, Aim, Why: mỗi dòng cho biết chúng ta muốn tìm hiểu khía cạnh nào, nhằm mục đích gì và vì sao.
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; nhãn nhỏ ở góc dưới; chữ trong ảnh giữ nguyên. Ảnh: assets/research-plan-example.png.

---

### IMAGE · Interview script example
- Kicker: Example interview script
- Title: None (ảnh gần full bleed, nhãn nhỏ ở góc dưới)
- On-slide:
  - Hình: Interview script của cùng project mentor: lời mở, ghi chú cho moderator, phần A và B với câu hỏi và probe
  - Nhãn: Example interview script
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là ví dụ cho bước thứ ba: một interview script.
  - Trên slide có lời mở đầu, ghi chú cho moderator, rồi phần A và B với câu hỏi và probe.
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; nhãn nhỏ ở góc dưới. Ảnh: assets/interview-script-example.png.

---

### STATEMENT · AI drafts, you validate
- Kicker: AI in this step
- Title: AI drafts, *you validate*
- On-slide:
  - AI drafts: research plan and goal wording; interview questions from one research question; interview script with follow-ups
  - You validate: is it in the right format?; does each question link to a research question or an assumption?; no link? cut it, or fix the research question first
  - Câu chốt: You can only validate what you know. That is why we learn the method first.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta vừa đi qua research question, interview question và cách nhờ AI soạn plan, script. Giờ gom lại: ở bước này AI làm gì, còn chúng ta làm gì?
  - 1. AI drafts
    - AI soạn research plan, câu hỏi phỏng vấn và script rất nhanh.
    - Nhưng đó mới là bản nháp.
  - 2. You validate
    - Bạn kiểm tra nó có đúng format chúng ta đã học không. Ví dụ câu hỏi có mở và không dẫn dắt không.
    - Bạn kiểm tra từng câu có link được về một research question hoặc một assumption không. Câu nào không link được thì cắt, hoặc quay lại sửa research question.
  - Muốn validate được thì bạn phải biết format đúng trông thế nào, và research question nào đứng sau từng câu hỏi. Vì vậy chúng ta học method trước, rồi mới nhờ AI.

  > Gần đây AI soạn cho bạn một câu hỏi nào mà bạn không chỉ ra được research question đứng sau?
- 🎨 Visual hint: Hai card trắng ngang hàng, mỗi card một hình line-art, tiêu đề và ba gạch đầu dòng chấm purple (AI drafts, You validate), hiện theo click; câu chốt dưới đường kẻ.
---

### MILESTONE · Discussion: Đưa gì cho AI
- Title: What goes to AI?
- On-slide:
  - Sub: The user interviews are done. What will we give AI?
- Kiểu thảo luận: Câu hỏi mở
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Giả sử chúng ta đã phỏng vấn user xong. Bạn gõ câu trả lời vào chat hoặc bật mic.
  - Câu trả lời hay gặp:
    - Recording hoặc transcript.
    - Ghi chú trong buổi phỏng vấn.
    - Research question và interview guide, để AI biết chúng ta đang tìm gì.
  - Chúng ta xem buổi phỏng vấn cho ra những gì ở slide tiếp theo: recording và transcript.

  > phỏng vấn user xong rồi, chúng ta sẽ đưa cho AI những gì?
- 🎨 Visual hint: Nền tím như slide Activity; line-art trắng hai người đang trò chuyện, hai bong bóng có ký hiệu theo nội dung; tiêu đề lớn và một câu căn giữa.

---

### DIAGRAM · Recording and transcript
- Kicker: Outcome
- Title: Recording and *transcript*
- On-slide:
  - The raw material for every later step: what real users say and do
  - Hai dải, bốn cột (cột đầu chỉ có icon): Session, What context it gives us, With AI
  - User interview | What real people say: their goals, habits and pain points, in their own words | AI pulls quotes to use as evidence
  - User testing | What real people do: where they hesitate, get stuck or give up in the product | AI pulls quotes and moments of friction to use as evidence
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta đã có research plan và script để chạy với user. Vậy output của các session đó là gì? Câu trả lời là recording và transcript. Ở phần này chúng ta chỉ nói về hai loại session với user.
  - 1. User interview
    - Cho chúng ta biết người dùng nói gì: mục tiêu, thói quen và điều khiến họ khó chịu, bằng lời của chính họ.
    - AI trích quote để làm evidence.
  - 2. User testing
    - Cho chúng ta biết người dùng làm gì: họ chần chừ, bị kẹt hay bỏ cuộc ở đâu trong sản phẩm.
    - AI trích quote và những lúc họ gặp khó, để làm evidence.
  - Cột With AI là suy luận của khoá, chưa đo.
  - Họp leader, all-hands, business meeting và design meeting thì sao? Các buổi này vẫn nên ghi lại, nhưng chúng thuộc context library chúng ta đã nói ở đầu buổi, không thuộc phần hiểu người dùng này.
  - Vì sao ghi lại, thay vì chỉ ghi chép?
    - Recording giữ nguyên lời người nói. Ghi chép chỉ giữ phần chúng ta nhớ, và quote thật là nền cho evidence note ở bước sau.
    - Moderator tập trung nghe. Cách phổ biến là vừa ghi âm, vừa ghi ngắn các mốc quan trọng kèm thời điểm để tìm lại.
    - Transcript cần cấu trúc mới dùng lại được. Một thư mục transcript chưa phải bộ nhớ của team, nên mỗi bản cần ngày, nguồn và người tham gia.
  - Giới hạn: AI phiên âm vẫn sai, nhất là khi nhiều người nói chồng, giọng nặng hoặc có thuật ngữ, và có thể gán lời cho nhầm người. Vì vậy phần Ingest có bước AI làm sạch rồi kiểm bằng chương trình.
  - Về pháp lý, nhiều nơi chỉ cần một bên đồng ý nhưng có nơi cần tất cả mọi người, và tính năng nhận diện giọng có thể thu dữ liệu sinh trắc. Nguyên tắc của lớp là xin đồng ý rõ ràng trước khi ghi, như lời mở trong script mẫu. Đây là thông tin chung, không phải tư vấn pháp lý.

  > buổi phỏng vấn hoặc test gần nhất của bạn đã được ghi lại chưa, và bản ghi đó nằm ở đâu?
- 🎨 Visual hint: SCHEMATIC. Hai dải ngang, mỗi dải có hình line-art nhỏ (hai bong bóng thoại, cửa sổ trình duyệt có con trỏ), hiện từng dải theo click. Họp leader và họp business, design thuộc context library, không đưa vào slide này.
- Nguồn: hướng dẫn của người làm nghề (Product Talk, 18F, Harvard user research guide), blog của hãng bán công cụ phiên âm (Rev, GoTranscript, Granola, Tana) và ghi chú của hãng luật (Littler, Proskauer, Bloomberg Law). Chưa có nghiên cứu chính thức; ý truyền vision, mission từ cấp cao xuống là suy luận của khoá `[to confirm]`

---

### IMAGE · Recording and transcript example
- Kicker: Example
- Title: What a recording and *transcript* look like
- On-slide:
  - Trái, Recording: audio and video files (`../assets/example-recording-folder.png`, đã che tên học viên)
  - Phải, Transcript: a markdown file with date and source (`../assets/example-transcript.png`, đã ẩn danh)
- Ví dụ: có (hình)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Còn đây là recording và transcript thật từ các buổi mentoring, đã che tên học viên.
  - 1. Recording: audio and video files
    - Bên trái là thứ chúng ta có ngay sau buổi: một folder gồm file audio và file video.
  - 2. Transcript: a markdown file with date and source
    - Bên phải là transcript đã lưu thành file markdown. Đầu file ghi tiêu đề, buổi, ngày và nguồn.
    - Phần ghi chú nói rõ chữ nào máy nghe nhầm và nhãn người nói đã được gộp lại thế nào.
    - Các buổi nằm chung một folder transcripts, đặt tên theo số buổi và ngày.

  > transcript của chúng ta đang nằm ở đâu, và sáu tháng sau có tìm lại được không?
- 🎨 Visual hint: IMAGE. Ảnh folder ghi hình bên trái, ảnh transcript lớn hơn bên phải; mỗi click hiện một ảnh.

---

### NUMBERED · Data rules before AI
- Kicker: Before giving it to AI
- Title: Rules for user *data*
- On-slide:
  - 01 · What did the participant agree to, including using AI to process their data?
  - 02 · Anonymised on your own machine? Rename people to P1, P2 before giving it to AI
  - 03 · Where does the original with real names live? By default: outside the project folder, AI only sees the P1, P2 version. To keep it inside: make sure your company allows processing data that isn’t anonymised
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Recording và transcript là nguyên liệu của mọi bước sau. Phỏng vấn xong, chúng ta rất muốn dán ngay cho AI tóm tắt. Trước khi làm vậy, chúng ta trả lời ba câu.
  - 1. What did the participant agree to?
    - Participant đã đồng ý gì, kể cả việc dùng AI để xử lý dữ liệu của họ?
    - Nếu lúc xin phép chúng ta chưa nói đến AI thì dừng ở đây.
  - 2. Anonymised on your own machine?
    - Chúng ta đổi tên thành participant code như P1, P2 ngay trên máy, trước khi đưa cho AI.
    - Không đưa tên, số điện thoại và địa chỉ cho AI.
  - 3. Where does the original with real names live?
    - Mặc định là ngoài folder của project, tức ngoài vùng AI đọc được, và AI chỉ thấy bản đã gắn P1, P2.
    - Chúng ta chỉ để bản gốc trong root folder của project khi công ty cho phép công cụ xử lý dữ liệu chưa ẩn danh, vì công cụ AI coding và agent đọc toàn bộ folder đó. Chưa chắc thì để ngoài.
  - 4. Rule
    - Chúng ta tự ẩn danh trên máy, không nhờ AI làm giúp, vì làm vậy là AI đã đọc dữ liệu gốc rồi.
    - Dùng công cụ AI đã chọn ở Lesson 1. Nếu chưa chắc ở câu nào, hỏi lead trước.
- 🎨 Visual hint: DIAGRAM. Nền trắng. Luồng ba ô: đồng ý → ẩn danh trên máy → AI; bản gốc tên thật ở ô viền đứt bên dưới; cả sơ đồ canh giữa.

---

### RECAP · Understand our users
- Kicker: Recap · Understand our users
- Title: From research question\n*to interview*
- On-slide:
  - Every interview question traces back to a research question and an assumption.
  - AI drafts the plan, questions and script. You validate, trial-run, and stay the moderator.
  - Recording and transcript are the raw material. Check consent and hide names before any AI sees them.
  - Khung dưới (tím nhạt): Your turn · type it in chat · Which interview question can you not trace back yet?
- Ví dụ: None.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng ở đây trước khi sang phần Ingest data. Phần Understand our users có ba ý.
  - 1. Mỗi interview question phải đi ngược về được một research question và một assumption.
  - 2. AI soạn plan, câu hỏi và script, còn chúng ta kiểm tra, chạy thử và giữ vai moderator.
  - 3. Recording và transcript là nguyên liệu cho mọi bước sau. Trước khi đưa cho AI, chúng ta kiểm tra người tham gia đã đồng ý chưa và ẩn danh trên máy.
  - Chỗ này dành cho câu hỏi của bạn. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > interview question nào của bạn chưa đi ngược về được research question?
- 🎨 Visual hint: LIST. Nền trắng. Ba hàng khung viền ink, mỗi hàng một icon line-art bên trái, hiện mỗi click một hàng; khung Your turn tô tím nhạt ở dưới hiện cuối.

---

### SECTION DIVIDER · Ingest data
- Num: 05
- Kicker: Part five
- Title: Ingest\n*data*
- On-slide:
  - Sub: From recording to a cleaned-up transcript
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta sang phần Ingest data, đi từ recording đến transcript sạch.
  - Phần này gồm bốn việc theo đúng thứ tự: phiên âm, ẩn danh trên máy, AI làm sạch, rồi kiểm tra bằng chương trình.
  - Đầu ra là một file transcript sạch cho mỗi buổi phỏng vấn, có mã và số lượt. Còn việc viết evidence note và rút insight từ các file này thuộc về Lesson 3.
  - Đây cũng là lần đầu chúng ta áp dụng quy tắc ở buổi 1: bản gốc không bị sửa, mỗi nguồn một mã, và lời người nói được giữ nguyên văn.
  - Câu hỏi cho lớp: Mọi người đã nghe chữ ingest data chưa?
  - Câu hỏi cho lớp: Theo bạn, vì sao không đưa thẳng bản phiên âm thô cho AI phân tích?

  > Trước buổi practice trên lớp, chúng ta sẽ có bao nhiêu transcript?
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### PROCESS · Four ingest steps
- Kicker: Ingest data
- Title: Four steps, in order
- On-slide:
  - Recording (Approved tool): The original with real names
  - Anonymize (You): The P1, P2 version, not yet through AI
  - Clean up (AI): The clean version with turn numbers
  - Review (Script): List of passes and fails
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Giờ xem bốn việc này đi theo thứ tự nào, và vì sao lại theo thứ tự đó.
  - 1. Recording (approved tool)
    - Phiên âm bằng công cụ phiên âm mà công ty cho phép.
    - Kết quả là bản gốc có tên thật, nằm ngoài vùng AI đọc.
  - 2. Anonymize (AI and you)
    - Chúng ta tự làm trên máy bằng find and replace rồi đọc lại.
    - Kết quả là bản P1, P2 chưa qua AI.
  - 3. Clean up (AI)
    - AI bỏ chữ đệm đã khai báo, sửa dấu câu, tách lượt và đánh số.
    - Kết quả là bản sạch.
    - AI chỉ thấy dữ liệu từ bước 3, và chỉ thấy bản đã ẩn danh. Bản gốc có tên thật luôn nằm ngoài vùng AI đọc.
  - 4. Review (script)
    - Chương trình so bản sạch với bản đã ẩn danh và ra danh sách pass và fail.
  - Vì sao ẩn danh phải đứng trước? Như đã nói ở phần dữ liệu, chúng ta không nhờ AI ẩn danh giúp, vì làm vậy là AI đã đọc dữ liệu gốc rồi. Nếu công ty chúng ta có công cụ được duyệt để xử lý dữ liệu chưa ẩn danh, chúng ta theo quy định công ty, còn mặc định của khoá là ẩn danh trên máy trước.
  - Vì sao cần bước kiểm tra? Làm sạch là việc nhỏ nên chúng ta dễ bỏ qua phần kiểm tra. Nhưng nếu AI gọt một câu cho gọn, lời người nói đã bị đổi trước khi chúng ta trích nó ở Lesson 3.

  > trong quy trình hiện tại, chúng ta đưa recording hoặc transcript cho AI ở bước nào, và lúc đó đã ẩn danh chưa?
- 🎨 Visual hint: SCHEMATIC. Bốn card nối nhau bằng mũi tên, mỗi card một hình line-art, canh giữa theo chiều dọc.

---

### COMPARE · What AI may change
- Kicker: Ingest data
- Title: What AI may and may not change
- On-slide:
  - May change: remove filler words declared in advance (um, uh and the Vietnamese equivalents); fix punctuation and capitals; split into turns, with speaker and turn number
  - Must not change: add, remove or swap any other word; merge or cut ideas, or rephrase a sentence to tidy it; anything possibly misheard: mark it [?], we replay the recording and decide
  - Potential skill: package these two rules as a transcript clean-up skill; write it once, use it for every interview
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Giờ xem trong transcript, AI được đổi gì và không được đổi gì.
  - 1. May change
    - AI chỉ đổi chữ đệm mà chúng ta khai báo trước, dấu câu, chữ hoa, cách tách lượt và số lượt.
  - 2. Must not change
    - Mọi chữ khác đều giữ nguyên. Gộp hai ý, cắt bớt cho gọn hay sửa ngữ pháp của lời nói đều là đổi dữ liệu.
    - Ví dụ, participant nói “I did not think about whether I would be at my desk”. Nếu AI “làm cho gọn” thành “I didn’t think about being at my desk” thì câu đó đã khác lời họ nói. Lesson 3 trích quote từ chính bản sạch này, nên khi đó quote không còn nguyên văn.
    - Công cụ phiên âm có thể nghe nhầm tên riêng, từ chuyên ngành hoặc từ tiếng Anh xen trong câu tiếng Việt. Gặp những chỗ đó, AI không tự sửa mà đánh dấu [?]. Chúng ta nghe lại recording, sửa ở bản đã ẩn danh trước, rồi sửa đúng chỗ đó ở bản sạch.
    - Làm sạch cũng không gắn chủ đề và không tóm tắt. Gắn chủ đề là đã bắt đầu tổng hợp, nên chúng ta để việc đó cho Lesson 3.
  - 3. Potential skill
    - Làm sạch lặp lại ở mọi buổi phỏng vấn, nên hợp để gói thành skill, như chúng ta đã học ở Lesson 1: làm tay vài lần, ghi lại bước nào chạy tốt, rồi viết thành một file skill.
    - Skill này gồm danh sách chữ đệm đã khai báo, hai cột được đổi và không được đổi, và quy tắc đánh dấu [?]. Chúng ta viết một lần, lần sau chỉ gọi lại.

  > trong transcript của chúng ta, câu nào AI dễ muốn gọt nhất?
- 🎨 Visual hint: TWO CARDS. Hai line-art feature card Được đổi và Không được đổi, cùng nền trắng, hình line-art đen, bullet bên dưới; một dòng potential skill dưới tiêu đề.

---

### STATEMENT · Next lesson: Synthesize the problem
- Kicker: Next lesson
- Title: Synthesize *the problem*
- On-slide:
  - Trái: ảnh Venn Delta Lake MERGE (`../assets/delta-merge-venn.png`), chú thích “Delta Lake MERGE, a sketch of the idea. Source: THE BRICK LEARNING, Medium.”
  - Phải: Each new interview either strengthens an insight we already have, or opens a new one.
- Ví dụ: có (hình; xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta đã có transcript sạch, đánh số lượt, nằm trong hub. Giờ mở sang Lesson 3, Synthesize the problem: từ transcript sạch đến evidence và insight.
  - Quay lại hình MERGE trên slide. Ở Lesson 3, mỗi đoạn quote mới cũng đi vào đúng hai nhánh này.
    - Khớp với một insight đã có thì quote đó củng cố insight, chúng ta cập nhật độ chắc chắn của nó.
    - Không khớp insight nào thì quote đó mở ra một insight mới, hoặc là một tín hiệu cần xem lại.
  - Mỗi quote đều ghi mã transcript và số lượt, ví dụ I01, turn 04, nên chúng ta kiểm tra lại được AI ghép quote vào insight có đúng không.
  - AI đề xuất cách ghép, chúng ta là người quyết định insight nào đủ chắc để đi tiếp.

  > từ các buổi phỏng vấn bạn đã làm, điều nào bạn nghe lặp lại nhiều lần nhất?
- 🎨 Visual hint: IMAGE. Ảnh Venn bên trái, một câu message lớn bên phải; câu hiện theo click.

---

### IMAGE · Transcript before and after cleaning
- Kicker: Example
- Title: A transcript before and after *cleaning*
- On-slide:
  - Trái, Before: anonymised, not yet cleaned. Lượt 01 đến 04 của `assets/starter-files/course-case/transcript-before-clean/I01-before-clean.txt`, timestamp và chữ đệm gạch ngang
  - Phải, After: the clean version with turn numbers. Lượt 01 đến 04 của `assets/starter-files/course-case/raw/I01.txt`
  - Cuối slide: Fictional sample data. Only timestamps and filler words are removed; the speaker’s words are unchanged.
- Ví dụ: có (trên slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói AI được đổi gì và không được đổi gì. Slide này cho thấy đúng bốn lượt đầu của một buổi phỏng vấn, trước và sau khi làm sạch. Đây là dữ liệu mẫu hư cấu của khoá, về app giao đồ ăn.
  - 1. Before: anonymised, not yet cleaned
    - Bên trái là bản đã ẩn danh trên máy, xuất từ công cụ phiên âm.
    - Mỗi lượt còn timestamp và chữ đệm, người tham gia đã mang tên P1.
  - 2. After: clean, with turn numbers
    - Bên phải là bản sạch. Timestamp được thay bằng số lượt, chữ đệm Um và Uh đã bỏ, chữ đứng sau được viết hoa lại.
    - Mọi chữ còn lại giữ nguyên.
    - Số lượt là thứ chúng ta dùng ở Lesson 3 để chỉ đúng chỗ một quote được lấy ra.

  > so hai bên, có chữ nào bị đổi ngoài chữ đệm không?
- 🎨 Visual hint: SPLIT. Hai khung chữ mono đặt cạnh nhau; mỗi click hiện một khung, click cuối hiện dòng chốt.

---

### IMAGE · A real transcript, raw and cleaned
- Kicker: Example
- Title: A real transcript, *raw* and cleaned
- On-slide:
  - Trái: ảnh file .vtt gốc từ một recording (`../assets/real-transcript-raw-vtt.png`), nhãn “Raw: auto-generated .vtt from a recording”
  - Phải: ảnh bản đã chỉnh của cùng buổi, tên mentee được che (`../assets/real-transcript-clean.png`), nhãn “Cleaned version (names hidden)”
- Ví dụ: có (hình; xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là một transcript thật, từ một buổi recording, trước và sau khi chỉnh. Tên mentee trong ảnh bên phải đã được che.
  - 1. Raw: auto-generated .vtt
    - Đây là file xuất thẳng từ công cụ phiên âm. Mỗi đoạn có số cue, timestamp và một khối chữ.
    - Chữ nghe nhầm hiện ngay ở đây, ví dụ “sortting” hay “migation” bị gạch chân đỏ, và tên riêng hay thuật ngữ tiếng Anh xen trong câu tiếng Việt là chỗ hay sai nhất. Những chỗ như vậy là lý do chúng ta đánh dấu [?] và nghe lại recording, không tự đoán.
  - 2. Cleaned: dễ đọc hơn
    - Bên phải dễ đọc hơn nhiều: chia theo phần, bỏ số cue, timestamp gọn lại.
    - Nhưng bản này đã được chỉnh nhiều hơn mức quy tắc của chúng ta cho phép. Câu được gộp và diễn đạt lại, nên nếu trích quote từ đây thì không còn nguyên lời người nói.
  - Quy tắc của chúng ta hẹp hơn: AI chỉ bỏ chữ đệm đã khai báo, sửa dấu câu, tách lượt và đánh số. Mọi chữ khác giữ nguyên, và tên người đã được ẩn danh thành P1, P2 trước khi AI chạm vào. Trong ảnh này chúng ta phải che tên bằng tay, vì bản gốc chưa ẩn danh.

  > nếu bạn trích một câu từ bản bên phải, câu đó có còn là lời người nói không?
- 🎨 Visual hint: IMAGE. Hai ảnh chụp đặt cạnh nhau, mỗi click hiện một ảnh.

---

### SPLIT · Skill to clean a transcript
- Kicker: Ingest data
- Title: A skill for cleaning a *transcript*
- On-slide:
  - Trái: ảnh skill vietnamese-transcript-cleaner (ducpt, MIT), chú thích “Example skill: vietnamese-transcript-cleaner (ducpt, MIT).”
  - Steps in order: normalize the file first, then clean the language paragraph by paragraph.
  - [?] instead of fixing: unclear spots are marked, not guessed. We replay the recording.
  - A script for the mechanical part: a bundled script merges the cues, so AI only handles the language.
  - Ours adds a closed filler list and numbered turns. Run it on one transcript, run the check program, then ask your AI assistant to **create a skill**.
- Ví dụ: có (ảnh skill mẫu của tác giả khác)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta đã biết AI được chạm vào những gì. Giờ xem một skill làm sạch transcript trông như thế nào, để chúng ta biết một prompt đã được đóng gói gồm những phần gì.
  - 1. Skill mẫu
    - Ảnh bên trái là skill vietnamese-transcript-cleaner của một tác giả khác (giấy phép MIT), dùng làm ví dụ để xem cấu trúc. Chúng ta không dùng nguyên bản này cho dữ liệu của mình.
    - Phần đầu có tên, mô tả khi nào dùng, giấy phép. Phần thân chia thành các bước.
  - 2. Steps in order
    - Bước 1 là chuẩn hoá file, bước 2 là làm sạch ngôn ngữ từng đoạn: thêm dấu khi chắc nghĩa, thêm dấu câu, bỏ chữ đệm không mang nghĩa.
  - 3. [?] instead of fixing
    - Chỗ thật sự không rõ thì skill đánh dấu [?] thay vì đoán. Đây cũng là nguyên tắc của chúng ta: nghi nghe sai thì đánh dấu rồi nghe lại recording.
  - 4. A script for the mechanical part
    - Skill có kèm một script để gộp các dòng phụ đề thành đoạn. Phần máy làm được thì để script làm, AI chỉ lo phần ngôn ngữ.
  - Skill của chúng ta còn cần thêm hai thứ mà bản mẫu chưa có: danh sách chữ đệm đóng, để AI chỉ bỏ đúng những chữ trong đó, và mỗi lượt nằm trên một dòng có số, vì Lesson 3 trích quote bằng mã transcript và số lượt.
  - Chúng ta chạy trước rồi mới đóng gói: chạy trên một transcript, chạy chương trình kiểm tra, sửa cho tới khi không còn lượt không đạt, rồi mới nhờ công cụ AI tạo thành skill. Nếu công cụ không có skill, chúng ta lưu prompt thành file để dán lại.

  > danh sách chữ đệm của chúng ta gồm những chữ nào, cả tiếng Việt và tiếng Anh?
- 🎨 Visual hint: SPLIT. Trái: ảnh skill mẫu; phải: ba ý hiện theo click; một câu chốt bên dưới.

---

### COMPARE · The check program
- Kicker: Ingest data
- Title: A program compares the two versions
- On-slide:
  - The anonymised version and the cleaned-up version, compared turn by turn
  - Ask an AI coding tool to write the script from instructions, with the filler list and the name list
  - What does the program report? Turn 02 passed; turn 04 passed; turn 08 failed: a word was changed; turn 11 failed: the name Lan is still there
  - It proves: AI changed no word other than the declared fillers; no name on the list remains
  - It doesn’t prove: all indirect identifiers are gone; the transcription matches the recording
- Trạng thái: đã xoá trên deck, giữ lại ở đây để tham khảo
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói về cách viết prompt. Slide này trả lời: làm sao biết AI không đổi lời người nói?
  - Câu chuyện của slide đi theo bốn nhịp: so sánh cái gì, ai làm việc so sánh, kết quả trông thế nào, và kết quả đó nói được gì.
  - Hai khối trên cùng là hai bản của cùng một buổi phỏng vấn: bản đã ẩn danh trước khi qua AI, và bản AI vừa làm sạch. Mũi tên “so từng lượt” là việc của chương trình.
  - Chúng ta nhờ công cụ AI coding viết một script nhỏ theo instruction trong check-clean-instruction.md, kèm danh sách chữ đệm đã khai báo và danh sách tên cần chắc chắn đã bị xoá, rồi chạy nó. Script ghép từng lượt của bản sạch với dòng tương ứng của bản đã ẩn danh và kiểm tra: số lượt tăng đều, người nói giống nhau, dãy chữ giống hệt sau khi bỏ khác biệt về dấu câu, chữ hoa, khoảng trắng và chữ đệm đã khai báo, không còn [?], và không còn tên nào trong danh sách.
  - Kết quả là danh sách từng lượt, như card “Chương trình báo gì?”. Trong ví dụ, lượt 08 không đạt vì chữ bị đổi, kiểu “I did not” thành “I didn’t” như ở slide trước, và lượt 11 không đạt vì còn tên Lan. Lượt không đạt thì chúng ta mở hai bản ở đúng lượt đó, sửa, rồi chạy lại cho tới khi không còn lượt nào không đạt.
  - Đây là phép so khớp chuỗi do chương trình làm, không phải một AI khác đánh giá. Lý do là một AI duyệt giúp có thể bỏ qua chỗ bị đổi theo đúng cách mà AI đầu tiên đã đổi nó. Đây là suy luận, không phải kết quả đo.
  - Script tham chiếu có mười test và đạt trên bản mẫu I01 (16 lượt). Chúng ta chưa thử với một công cụ AI tự viết script từ instruction.
  - Phép kiểm tra này không thay được việc của chúng ta. Chúng ta vẫn đọc lại bản ẩn danh để tìm thông tin định danh gián tiếp như nơi làm, chức danh, chi tiết hiếm, và nghe lại recording ở những câu sẽ trích.
  - Bản sạch đã qua kiểm là thứ chúng ta đưa vào hub, và Lesson 3 bắt đầu từ đó.

  > Trong transcript của chúng ta, ngoài tên riêng thì chi tiết nào có thể làm lộ người tham gia?
- 🎨 Visual hint: SCHEMATIC. Hàng trên: hai card transcript nối bằng mũi tên; hàng dưới: card kết quả và card chứng minh.

---


### IMAGE · Check program output
- Kicker: Ingest data
- Title: The check *program*
- On-slide:
  - Trái, A correct clean version: output of running `docs/research/tooling/hub_quote_check/check_clean.py` on sample I01, turns 01 to 06 and a combined line for 07 to 16, all OK
  - Phải, After deliberately editing one sentence in turn 04: turn 04 reports `NOT OK turn 04: words differ at word 15: draft 'did not think', clean 'didn't think about'`
  - Cuối slide: The sentence changed for the test: “I did not think about whether I would be at my desk.” became “I didn’t think about being at my desk.”
- Ví dụ: có (trên slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Làm sạch xong, chúng ta cho một chương trình so từng lượt của bản sạch với bản đã ẩn danh. Slide này cho thấy kết quả thật khi chạy trên buổi phỏng vấn mẫu I01, dữ liệu hư cấu của khoá.
  - 1. A correct clean version
    - Bên trái là bản sạch đúng: cả 16 lượt đều OK.
  - 2. After deliberately editing one sentence in turn 04
    - Bên phải là cùng bản đó sau khi chúng ta cố ý sửa một câu ở lượt 04 cho gọn.
    - Chương trình báo NOT OK, chỉ ra lượt nào, chữ thứ mấy và hai bên khác nhau ra sao. 15 lượt còn lại vẫn OK.
  - 3. The sentence changed for the test
    - Câu gốc là “I did not think about whether I would be at my desk”, và bị gọt thành “I didn’t think about being at my desk”.
    - Gặp một dòng NOT OK, chúng ta mở đúng lượt đó, so với bản đã ẩn danh rồi sửa.
    - Cả 16 lượt OK cũng chưa chứng minh bản phiên âm khớp recording, nên chỗ nghi ngờ vẫn phải nghe lại.

  > một câu bị gọt như vậy, đọc bằng mắt thì chúng ta có nhận ra không?
- 🎨 Visual hint: SPLIT. Hai khung chữ mono; dòng NOT OK tô purple; mỗi click hiện một khung, click cuối hiện câu đã sửa.

---

### RECAP · Ingest data
- Kicker: Recap · Ingest data
- Title: Four steps\n*in order*
- On-slide:
  - Record, hide names on your machine, AI cleans up, a program checks the result.
  - AI may only remove declared fillers, fix punctuation and split turns. Anything unclear is marked [?].
  - Run it once and check it, then package the cleaning as a skill to reuse.
  - Khung dưới (tím nhạt): Your turn · type it in chat · Which of the four steps do you skip today?
- Ví dụ: None.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng ở đây trước khi sang phần Principles for AI. Phần Ingest data có ba ý.
  - 1. Bốn việc theo thứ tự: ghi lại, ẩn danh trên máy, AI làm sạch, rồi chương trình kiểm tra.
  - 2. AI chỉ được bỏ chữ đệm đã khai báo, sửa dấu câu và tách lượt. Chỗ nào nghe không rõ thì đánh dấu [?] rồi nghe lại recording.
  - 3. Chạy một lần và kiểm tra xong thì chúng ta mới đóng gói bước làm sạch thành skill để dùng lại.
  - Chỗ này dành cho câu hỏi của bạn. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > trong bốn bước này, bước nào hiện giờ bạn hay bỏ qua?
- 🎨 Visual hint: LIST. Nền trắng. Ba hàng khung viền ink, mỗi hàng một icon line-art bên trái, hiện mỗi click một hàng; khung Your turn tô tím nhạt ở dưới hiện cuối.

---

## 6. Principles for AI

---

### MILESTONE · Discussion: Ai quyết định
- Title: Who decides?
- On-slide:
  - Sub: At your company, when two people pick two different directions, who decides, and on what basis?
- Kiểu thảo luận: So với thực tế
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi sang phần Principles, chúng ta nghe vài bạn kể. Designer, PM hay dev đều có chuyện để kể. Bạn nào muốn nói thì bật mic hoặc gõ vào chat.
  - Câu trả lời hay gặp:
    - Người có chức cao nhất quyết.
    - Ai thuyết phục hơn thì thắng.
    - Xem data, hoặc chạy A/B test.
    - Không ai quyết, chuyện cứ kéo dài.
  - Nếu lớp còn hứng, hỏi tiếp: lần đó, nếu team có sẵn một câu chuẩn mà ai cũng đã đồng ý, chuyện có xong nhanh hơn không?
  - Câu chuẩn đó chính là principle. Con người còn cần nó để chọn, thì AI càng cần, vì AI không biết team ưu tiên điều gì. Đó là phần tiếp theo: Principles cho AI.

  > ở công ty bạn, khi hai người chọn hai hướng khác nhau, ai quyết định và dựa vào đâu?
- 🎨 Visual hint: Nền tím như slide Activity; line-art trắng hai người đang trò chuyện, hai bong bóng có ký hiệu theo nội dung; tiêu đề lớn và một câu căn giữa.

---

### SECTION DIVIDER · Principles for AI
- Num: 06
- Kicker: Part two
- Title: Principles for AI
- On-slide:
  - Sub: Set the standard before AI runs
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đến đây chúng ta đã có tài liệu, scope và transcript sạch. Bước tiếp theo ở Lesson 3 là nhờ AI phân tích chúng, còn xác định vấn đề cần giải quyết vẫn là việc của team product. Muốn kiểm tra được AI, chúng ta cần một chuẩn để đối chiếu.
  - Phần này trả lời ba câu: chuẩn đó là gì, ai viết, và viết lúc nào. Nói ngắn gọn thì team product là người viết, và viết trước khi AI chạy.
  - Câu hỏi cho lớp: Mọi người đã nghe tới design principles chưa?
  - Câu hỏi cho lớp: Theo bạn, principles cho AI dùng để làm gì?
  - Câu hỏi cho lớp: Team bạn đang dựa vào chuẩn nào để nói một output là đạt, ví dụ?

  > Khi chúng ta nhờ AI đánh giá một màn hình, AI đang so với chuẩn nào?
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### COMPARE · Principles first
- Kicker: Rules
- Title: Principles first,\n*then use AI to keep later research consistent*
- On-slide:
  - Trái, Without principles: run 1 gives ten findings, nine of them “make it clearer”; run 2 gives a completely different set; no one knows which set is right
  - Phải, With principles: every finding ties to a principle; run it again and the results are close; checking a finding takes a few dozen seconds
  - Cuối slide: Once you have a standard, use it to check the brief itself. Part three: Break the brief
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Nếu chúng ta nhờ AI làm research mà chưa có principles thì chuyện gì xảy ra?
  - 1. Without principles
    - Thử hình dung chúng ta nhờ AI đánh giá cùng một màn hình thanh toán hai lần, nhưng không đưa principle hay tiêu chuẩn thiết kế nào.
    - Lần đầu, AI đưa ra 10 findings, trong đó có 9 ý chỉ xoay quanh việc “làm cho rõ ràng hơn”. Lần thứ hai, kết quả lại khác hẳn. Vậy chúng ta nên tin lần nào?
  - 2. With principles
    - Nếu đưa file principles.md trước, AI có một bộ tiêu chuẩn nhất quán để dựa vào, nên kết quả giữa các lần chạy gần nhau hơn.
    - Mỗi khi kiểm tra một finding, chúng ta hỏi: finding này đang vi phạm principle nào? Với feature mới thì hỏi feature đó thoả hay đi ngược các principles đã đặt.
    - Nếu không gắn được finding với principle nào, có thể đó chỉ là nhận xét chung chung, chưa đủ cơ sở để ưu tiên. Kiểm tra từng finding cũng nhanh hơn, vài chục giây thay vì vài phút đánh giá lại từ đầu.
    - Bộ principles này không chỉ dùng một lần. Team có thể dùng nó làm chuẩn tham chiếu cho các hoạt động research và đánh giá experience về sau.
- 🎨 Visual hint: DIAGRAM. Hai card cùng kiểu: màn hình đưa vào AI hai lần, không có principles thì hai kết quả lệch, có principles.md thì khớp; ba ý chữ bên dưới.

---

### NUMBERED · AI principles
- Kicker: Definition
- Title: AI\n*principles*
- On-slide:
  - What: a rule for choosing when every direction sounds reasonable, true only for the product being designed; a good principle is specific and ordered by priority
  - Why: AI and people check against the same standard, not gut feel; “Simple and easy to use” is true of every product, so it helps you choose nothing
  - When: written before AI runs any step; saved as a markdown file AI can work from
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - 1. WHAT
    - Principle là quy tắc giúp chúng ta chọn khi mọi direction đều hợp lý, và nó chỉ đúng với sản phẩm này. “Đơn giản và dễ dùng” đúng với gần như mọi sản phẩm nên không giúp chọn gì.
    - “Đổi ý phải dễ hơn cam kết” thì giúp, vì nó đảo ngược được quyết định “không đổi được khung giờ giao sau khi thanh toán”.
  - 2. WHY
    - AI và chúng ta cùng đối chiếu theo một chuẩn, thay vì dựa vào cảm giác hay kiến thức riêng của mỗi người.
  - 3. WHEN
    - Chúng ta viết trước khi AI chạy bất kỳ bước nào, rồi lưu thành file markdown để AI dựa vào.
  - Một principle tốt có ba đặc điểm. Nó cụ thể, tức là kiểm tra được bằng một câu hỏi có hoặc không. Nó có thứ tự ưu tiên, nói rõ cái nào thắng khi có nhiều ý kiến trái chiều. Và số lượng ít: khoảng ba đến năm cái cho một case, tối đa bảy đến mười cái cho mỗi loại. Càng nhiều principles thì product và decision của chúng ta càng kém linh hoạt.
  - Principle khác design system ở chỗ design system là thành phần và quy tắc hình thức, còn principle là cách chọn khi hai hướng đều hợp lệ.
  - Slide tiếp theo cho thấy các loại AI principles phổ biến.
- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When, mỗi cột hai dòng; kicker Định nghĩa, tiêu đề có accent ở dòng 2.

---

### COMPARE · Two kinds of standard
- Kicker: Framework
- Title: *Standard* for AI
- On-slide:
  - Trái, Design principles: design rules specific to your product, written and agreed by you and your team
  - Phải, Business principles: constraints and priorities the design must not break (mission, brand values, compliance, KPIs, guardrails)
  - Mỗi card có hai ví dụ mẫu bằng tiếng Anh
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Biết principle là gì rồi, giờ đến hai loại chuẩn mà chúng ta cho AI.
  - 1. Design principles
    - Là các principle riêng của sản phẩm, do chúng ta và team viết và thống nhất.
    - Trong đó có service principles: những gì sản phẩm hứa với người dùng về cách phục vụ họ. Hai ví dụ trên slide, “Be open about your actions and decisions” và “Help me know what to expect and when”, là hai service principle. Ở slide ví dụ sau, chúng ta sẽ thấy file service-principles.md của Travel Buddy.
  - 2. Business principles
    - Là những ràng buộc và ưu tiên của business mà thiết kế không được vi phạm, như mission, brand value, compliance, KPI và guardrail.
    - Chúng ta lấy business principle từ high level business hoặc PRD, vision và mission của product.
  - Hai loại này đôi lúc conflict với nhau, ví dụ thanh toán đơn hàng dễ hơn thì tỷ lệ huỷ đơn có thể tăng. Ở những conflict như vậy, chúng ta cho AI chỉ ra, rồi chính chúng ta kiểm tra lại.
- 🎨 Visual hint: SCHEMATIC. Hai cột; cột trái trơn, cột phải nền ink với chữ trắng.

---

### NUMBERED · Design principles at large companies
- Kicker: Reference
- Title: Design principles at *large companies*
- On-slide:
  - 1 · Clear and simple: Apple “Clarity” · Google “Simplicity is powerful” · IBM “Carefully considered”
  - 2 · Focused: Apple “Deference to content” · Microsoft “Built for focus”
  - 3 · Consistent: Apple “Consistency” · IBM “Uniquely unified” · Airbnb “Unified”
  - 4 · Inclusive: Microsoft “One for all, all for one” · Airbnb “Universal” · Google “Design for the world”
  - 5 · Trustworthy: Google “Be worthy of people’s trust” · Atlassian “Build trust in every interaction”
- Ví dụ: có (xem on-slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta đã chia chuẩn thành design principles và business principles. Giờ xem các công ty lớn đã công bố những design principles nào, để có chỗ tham khảo khi tự viết.
  - Năm chủ đề lặp lại nhiều nhất nằm ở đây. Phần giải thích là cách hiểu của khoá, còn câu trong ngoặc kép là lời công ty công bố. Câu “Với AI” là cách khoá gắn principle vào output của AI, chưa phải kết quả đo.
  - 1. Clear and simple
    - Người dùng nhìn vào là hiểu màn hình này cho họ làm gì, không phải đọc những thứ thừa.
    - Với AI: làm tiêu chí để AI chỉ ra màn hình thừa chữ, thừa bước.
  - 2. Focused
    - Mỗi màn hình phục vụ một việc chính, và giao diện nhường chỗ cho nội dung.
    - Với AI: AI kiểm mỗi màn hình có một việc chính không và gợi ý bỏ phần phụ.
  - 3. Consistent
    - Cùng một hành động thì trông và hoạt động giống nhau ở mọi nơi, nên người dùng không phải học lại.
    - Với AI: AI so các màn hình với pattern đã có, đánh dấu chỗ cùng hành động mà làm khác nhau.
  - 4. Inclusive
    - Thiết kế dùng được cho nhiều người khác nhau, kể cả khi họ khác về khả năng, ngôn ngữ hay thiết bị.
    - Với AI: AI thêm các trường hợp ít gặp (ngôn ngữ, thiết bị, khả năng) khi soạn hoặc kiểm thiết kế.
  - 5. Trustworthy
    - Người dùng tin được rằng sản phẩm nói đúng, giữ an toàn dữ liệu và làm đúng điều đã hứa.
    - Với AI: AI chỉ ra chỗ nói quá, thiếu thông tin hoặc đòi dữ liệu không cần thiết.
  - Ở slide AI principles, chúng ta đã thấy “đơn giản và dễ dùng” đúng với gần như mọi sản phẩm nên không giúp chọn gì. Năm chủ đề này cũng vậy: nhiều công ty cùng có, nên chúng chỉ là điểm xuất phát. Principle của chúng ta phải cụ thể cho sản phẩm và có thứ tự ưu tiên, đủ để chọn giữa hai hướng đều hợp lý.
- 🎨 Visual hint: TYPOGRAPHIC. Năm hàng đánh số, mỗi hàng một nhóm và lời các công ty.

---

### NUMBERED · How large companies decide
- Kicker: Reference
- Title: How large companies *make decisions*
- On-slide:
  - 1 · Start with the customer: Amazon “Customer Obsession” · Google “Focus on the user” · Shopify “Build what most merchants need”
  - 2 · Do less, do it well: Google “One thing really, really well” · Amazon “Invent and Simplify”
  - 3 · Fast, but reversible: Amazon “Bias for Action” · Google “Fast is better than slow”
  - 4 · Data informs, judgment decides: Shopify “Data informed, not data driven” · Netflix “Judgment”
  - 5 · High quality bar: Amazon “Insist on the Highest Standards” · Shopify “Great UX and polish”
- Ví dụ: có (xem on-slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Còn đây là phần tham khảo: các business principles mà công ty lớn đang hướng tới.
  - Năm chủ đề lặp lại nhiều nhất nằm ở đây. Phần giải thích là cách hiểu của khoá, còn câu trong ngoặc kép là lời công ty công bố. Các câu “Với AI” là cách chúng ta gắn mỗi principle vào output của AI khi viết vào prompt hoặc rules file. Đây là suy luận của khoá, chưa phải kết quả đo.
  - 1. Start with the customer
    - Bắt đầu từ vấn đề của khách hàng rồi mới đi ngược về giải pháp.
    - Với AI: khi principle này nằm trong prompt, AI phải bắt đầu từ vấn đề của khách và nêu nguồn. Brief thành vấn đề hay research question gắn với một hành vi khách có thật, thay vì nhảy sang tính năng.
  - 2. Do less, do it well
    - Chọn ít việc hơn và làm cho thật tốt, thay vì cứ thêm tính năng.
    - Với AI: principle này cho AI mindset cải thiện những gì đang có, hơn là nghĩ thêm nhiều problem hay solution mới. Khi phản biện scope hay gợi ý hướng làm, AI ưu tiên chỉ ra chỗ scope quá rộng và chỗ đang hỏng cần sửa.
  - 3. Fast, but reversible
    - Với quyết định đảo ngược được, chúng ta làm nhanh. Với quyết định khó đảo ngược, chúng ta cân nhắc kỹ.
    - Với AI: principle này giúp AI phân loại quyết định đảo ngược được hay không. Việc đảo ngược được thì AI đề xuất thử nhanh. Việc khó đảo ngược thì AI nêu rủi ro và đưa thành câu hỏi để hỏi người thật trước. Nó ảnh hưởng tới cách AI phản biện scope và đánh dấu việc cần xác nhận.
  - 4. Data informs, judgment decides
    - Dữ liệu giúp hiểu tình hình, còn người vẫn là bên đưa ra quyết định.
    - Với AI: AI đưa bằng chứng và nói rõ chỗ dữ liệu còn thiếu, nhưng không tự quyết. Output của AI là danh sách giả thuyết kèm nguồn để chúng ta quyết, và chỗ chưa có nguồn thì ghi “chưa có nguồn”.
  - 5. High quality bar
    - Đặt chuẩn chất lượng cao và không phát hành thứ chưa đạt chuẩn.
    - Với AI: principle này là tiêu chí để kiểm bản AI soạn. Nội dung nào không có nguồn hoặc chưa đạt chuẩn thì bị đánh dấu để sửa, chứ không đi thẳng vào hub.
  - Phần lớn trong số này là giá trị văn hoá và leadership, chỉ Shopify viết thẳng thành quy tắc ra quyết định sản phẩm. Vì vậy chúng ta không nên chép nguyên văn principle của công ty khác vào project, mà chọn điều chúng ta cần rồi viết lại cho sản phẩm.
- 🎨 Visual hint: TYPOGRAPHIC. Năm hàng đánh số, cùng kiểu với slide trước.

---

### IMAGE · Product principles at Box
- Kicker: Example
- Title: Product principles *at Box*
- On-slide:
  - Hình bảng bảy product principle của Box, có cột Versus
  - Nguồn: Hustle Badger, https://www.hustlebadger.com/what-do-product-teams-do/product-principles/
- Ví dụ: có (hình)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là product principles của Box, lấy từ bài tổng hợp của Hustle Badger.
  - Điểm đáng học là mỗi principle đi kèm cột Versus, nói rõ điều gì bị xếp sau. Ví dụ, bảo vệ dữ liệu khách hàng được đặt trên việc tập trung kiếm doanh thu, và sự đơn giản được đặt trên việc có thật nhiều tính năng.
  - Nhờ viết như vậy, khi hai hướng đều hợp lý, team biết nên chọn hướng nào. Đây cũng là điều chúng ta đã nói ở slide AI principles: một principle tốt có thứ tự ưu tiên.
  - Lưu ý: chúng ta lấy nội dung từ bài của Hustle Badger và chưa kiểm tra với trang của Box xem hiện nay còn dùng bản này hay không.

  > nếu thêm cột Versus cho một principle của sản phẩm bạn đang làm, bạn sẽ ghi gì?
- 🎨 Visual hint: IMAGE. Một hình lớn ở giữa, dòng nguồn bên dưới.

---

### IMAGE · Product principles at Airbnb
- Kicker: Example
- Title: Product principles *at Airbnb*
- On-slide:
  - Hình bảng năm product principle của Airbnb, có cột Explainer
  - Nguồn: Hustle Badger, https://www.hustlebadger.com/what-do-product-teams-do/product-principles/
- Ví dụ: có (hình)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là product principles của Airbnb, cũng lấy từ bài tổng hợp của Hustle Badger. Bản này viết theo kiểu khác: mỗi principle đi kèm phần giải thích cách làm.
  - Chúng ta xem hai ví dụ. “Start with the ideal end state” là bắt đầu từ trải nghiệm tốt nhất có thể hình dung rồi đi ngược về. “Metrics chase strategy” là đi từ vấn đề đến chiến lược trước, rồi mới dùng metric để xem chiến lược có hiệu quả không.
  - Một principle hợp với công ty này vẫn có thể không hợp với sản phẩm khác. Ví dụ, “Stack the bricks” khuyên gom lại phát hành một lần thay vì cải tiến từng chút, trong khi nhiều team lại chọn làm ngược lại.
  - Lưu ý: chúng ta lấy nội dung từ bài của Hustle Badger và chưa kiểm tra với trang của Airbnb xem hiện nay còn dùng bản này hay không.

  > trong hai cách viết, kèm cột Versus hay kèm phần giải thích, cách nào giúp team của bạn chọn nhanh hơn?
- 🎨 Visual hint: IMAGE. Một hình lớn ở giữa, dòng nguồn bên dưới.

---

### IMAGE · Principles as markdown files
- Kicker: Example
- Title: Principles saved as *markdown files*
- On-slide:
  - Trái: ảnh file business-principles.md (`../assets/example-principles-business.png`)
  - Phải: ảnh file service-principles.md (`../assets/example-principles-service.png`)
- Ví dụ: có (hình)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là hai file principles của dự án mẫu Travel Buddy, mỗi file là một file markdown trong folder standards.
  - 1. Business principles
    - Bên trái là business principles: quyết định sản phẩm làm gì, thu tiền cho cái gì và từ chối cái gì.
  - 2. Service principles
    - Bên phải là service principles: những gì sản phẩm hứa với người đi du lịch và người địa phương.
  - Chúng ta chú ý ba điểm ở cả hai file.
    - Mỗi principle đi kèm một câu hỏi có hoặc không, nên AI và chúng ta kiểm tra được.
    - Bảng có thứ tự. Phần hướng dẫn trong file ghi: khi hai principle va nhau, cái nằm trên thắng, trừ khi product owner quyết khác.
    - Hai file này còn là bản nháp đề xuất, product owner chưa đồng ý.

  > principle nào của sản phẩm bạn đang làm viết được thành câu hỏi có hoặc không?
- 🎨 Visual hint: IMAGE. Hai ảnh chụp đặt cạnh nhau, tên file ở trên; mỗi click hiện một ảnh.

---

### IMAGE · AI responsibility
- Kicker: AI responsibility
- Title: AI helps us make more. *We’re still responsible for what we ship.*
- On-slide:
  - Ảnh nền: A yellow measuring tape stretched across a pale wall (`../assets/ai-responsibility-measure.jpg`)
  - Cuối slide: Inspired by Dan Saffer, UX Planet
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi vào principles của sản phẩm, có một điều áp dụng cho chính cách chúng ta dùng AI.
  - AI giúp chúng ta làm được nhiều việc hơn, nhưng sản phẩm đến tay người dùng vẫn là trách nhiệm của team. Ví dụ, AI tóm tắt sai một buổi phỏng vấn và chúng ta thiết kế theo bản tóm tắt đó, thì người chịu trách nhiệm vẫn là chúng ta.
  - Ý này lấy cảm hứng từ bài của Dan Saffer trên UX Planet về nguyên tắc dùng AI trong design. Design principles và business principles sẽ nói ngay sau, ở đây chỉ cần nhớ một dòng này.

  > output nào của AI bạn từng dùng trong project mà chưa đọc lại?
- 🎨 Visual hint: IMAGE. Ảnh thước dây phủ kín slide, chữ nằm ở khoảng trống phía trên bên trái.

---

### NUMBERED · What AI does with principles
- Kicker: Where AI helps
- Title: What AI can do with *your principles*
- On-slide:
  - 01 · Write principles. AI does: drafts principles from research and scope, vision, mission, or how AI understands our product; points out principles that conflict. You do: choose and decide each principle
  - 02 · Cross-check. AI does: checks findings against principles. You do: double-check, because AI often pins the wrong principle on a finding
  - 03 · Review. AI does: scores AI output against a rubric built from the principles. You do: write observable criteria and run a few rounds before you trust it
- Trạng thái: đang ẩn trên deck
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Khi đã có principles, AI làm được nhiều việc hơn là chỉ đọc. Slide này trả lời ở từng bước, AI làm phần nào và chúng ta làm phần nào.
  - 1. Write principles
    - AI soạn nháp từ research và scope, rồi chỉ ra hai principle đang mâu thuẫn nhau.
    - Chúng ta có thể nhờ AI chấm lại theo bốn tiêu chí của một principle tốt, sau đó tự chọn và quyết từng cái.
  - 2. Cross-check
    - AI cross-check finding với principle, ví dụ so finding “khách không tìm thấy nút đổi khung giờ” với principle “đổi ý phải dễ hơn cam kết”.
    - Chúng ta kiểm tra lại, vì AI dễ gán sai principle cho finding.
  - 3. Review
    - AI chấm output của chính nó hoặc của AI khác theo rubric viết từ bộ principles.
    - Chúng ta viết tiêu chí sao cho quan sát được, và chạy thử vài vòng trước khi tin.
  - Lưu ý: AI rất giỏi biến principle thành những nhận xét nghe chắc chắn, như “vi phạm nhất quán”, mà không hỏi sự không nhất quán đó có giải quyết một vấn đề thật hay không. Principle giúp AI bám chuẩn, còn quyết định vẫn là của chúng ta.
  - 

  > trong những việc này, việc nào bạn đang tự làm tay mỗi lần?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink. Nền tím, chữ trắng, card trắng.

---

### DIAGRAM · Principles to rules and skill
- Kicker: Package it
- Title: From *principles.md* to rules and a skill
- On-slide:
  - principles.md becomes a Rules file (loaded at the start of every step) and a Skill (loaded only when the task needs it), used in every later research step
- Trạng thái: đang ẩn trên deck
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - AI làm được gì với principles thì chúng ta đã xem. Vậy làm sao để AI dùng lại bộ principles mà chúng ta không phải dán lại mỗi lần?
  - 1. principles.md
    - Đây là file gốc. Chúng ta đóng gói nó theo hai cách, và dùng cả hai cùng nhau.
  - 2. Rules file
    - Là file ngắn, được nạp ở đầu mỗi bước, chứa những điều luôn đúng như principle và ràng buộc business.
    - Chúng ta giữ file dưới khoảng 200 dòng và viết đủ cụ thể để kiểm chứng được.
  - 3. Skill
    - Là một thư mục gói một quy trình lặp lại, ví dụ “đối chiếu một flow với principles.md”.
    - Tên và mô tả của skill luôn có sẵn, còn nội dung đầy đủ chỉ được nạp khi cần, nên không chiếm chỗ khi không dùng.
  - 4. Every later research step
    - Cả hai đều phục vụ các bước research về sau. Cách chọn khá đơn giản: điều luôn đúng đặt vào rules file, còn việc lặp lại nhiều bước làm thành skill.
  - Khi viết, chúng ta lưu ý ba điều. Câu chữ phải đủ cụ thể để kiểm chứng, ví dụ “đổi ý phải dễ hơn cam kết” thì kiểm tra được, còn “dễ dùng” thì không. Không để hai quy tắc mâu thuẫn nhau. Và rà lại định kỳ để bỏ những quy tắc đã cũ.
  - Tất nhiên, rules file chỉ là ngữ cảnh cho AI chứ không phải ràng buộc cứng, nên chúng ta vẫn kiểm tra output ở các bước sau.
  - Khi đã có bộ nguyên tắc, chúng ta dùng nó để kiểm tra chính cái brief trước khi chấp nhận. Phần ba là Break the brief.

  > bộ principles của bạn nên là rules luôn được nạp, hay là skill chỉ nạp khi cần đối chiếu?
- 🎨 Visual hint: SCHEMATIC. Diagram line-art đen trắng, accent purple ở phần được nhấn.

### IMAGE · Rules file and skill example
- Kicker: Example
- Title: What a rules file and a skill *look like*
- On-slide:
  - Trái, Rules file: CLAUDE.md (`../../01-design-process-with-ai/assets/example-claude-md.webp`)
  - Phải, Skill: một folder có SKILL.md (`../../01-design-process-with-ai/assets/example-skill-md.webp`)
- Trạng thái: đang ẩn trên deck
- Ví dụ: có (hình)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói principles.md được đóng gói thành rules file và skill. Slide này cho thấy hai thứ đó ngoài thực tế.
  - 1. Rules file: CLAUDE.md
    - Đây là một file CLAUDE.md đặt ở gốc folder, chứa loại điều luôn đúng. Ví dụ: sửa lesson thì phải kiểm tra slide outline.
    - Công cụ AI load file này ở đầu mỗi session.
  - 2. Skill: a folder with a SKILL.md
    - Đây là skill competitor-research. Mỗi skill là một folder có file SKILL.md, đầu file ghi name và description, bên dưới là các bước làm.
    - Tên và mô tả luôn có sẵn, còn nội dung đầy đủ chỉ load khi cần đến.

  > điều nào trong principles của bạn nên nằm trong rules file, và việc nào nên thành skill?
- 🎨 Visual hint: IMAGE. Hai ảnh chụp đặt cạnh nhau, tên loại ở trên; mỗi click hiện một ảnh.

---

### RECAP · Principles for AI
- Kicker: Recap · Principles for AI
- Title: Standards\n*before AI runs*
- On-slide:
  - A principle is a specific, prioritised rule for choosing when every direction sounds reasonable.
  - Two kinds: design principles and business principles, saved as principles.md for AI to work from.
  - With principles, findings tie to a standard and runs stay close. We are still responsible for what we ship.
  - Khung dưới (tím nhạt): Your turn · type it in chat · Which principle would you write first?
- Ví dụ: None.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng ở đây trước khi sang phần quiz nhỏ. Phần Principles có ba ý.
  - 1. Principle là quy tắc cụ thể, có thứ tự ưu tiên, giúp chúng ta chọn khi hướng nào cũng nghe hợp lý.
  - 2. Có hai loại là design principles và business principles. Chúng ta lưu thành principles.md để AI dựa vào.
  - 3. Có principles thì finding gắn được với một chuẩn, và kết quả giữa các lần chạy gần nhau hơn. Nhưng sản phẩm đến tay người dùng vẫn là trách nhiệm của chúng ta.
  - Chỗ này dành cho câu hỏi của bạn. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > principle nào bạn sẽ viết đầu tiên cho project của mình?
- 🎨 Visual hint: LIST. Nền trắng. Ba hàng khung viền ink, mỗi hàng một icon line-art bên trái, hiện mỗi click một hàng; khung Your turn tô tím nhạt ở dưới hiện cuối.

---

## 7. Hub, Q&A, practice and close

---

### DIAGRAM · The hub
- Kicker: Overview
- Title: What goes into the *hub*
- On-slide:
  - Five things you take away from this session.
  - 01 · Principles: a set of design and business principles
  - 02 · Scope: business question, outcome and metric
  - 03 · Assumption map: top assumptions to explore
  - 04 · Research questions: each question tied to one assumption
  - 05 · Clean transcripts: anonymised, with IDs and turn numbers
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là năm thứ chúng ta mang từ buổi 2 vào hub, và chúng là đầu vào của chuỗi việc ở nhà.
  - 1. Principles
    - Bộ nguyên tắc design và business, viết trước khi AI chạy.
  - 2. Scope
    - Gồm câu hỏi cần trả lời, outcome, metric và agreement status.
  - 3. Assumption map
    - Gồm ba giả định hàng đầu và mức bằng chứng của chúng.
  - 4. Research questions
    - Các câu hỏi điều tra được, mỗi câu gắn với một giả định và một quyết định.
  - 5. Clean transcripts
    - Mỗi buổi phỏng vấn là một file đã ẩn danh, có mã I01 và số lượt.
    - Kèm kết quả kiểm tra cho thấy bản sạch không còn lượt không đạt.
  - Mỗi file đều có nguồn hoặc nhãn “chưa có nguồn”. Điều gì chưa kiểm chứng thì chúng ta ghi rõ, để người sau không coi giả định là sự thật.
  - Hub mặc định là private và nằm trong case folder. Xuất bản lên GitHub là tuỳ chọn.
  - Lesson 3 bắt đầu từ các file này, và phần đi từ transcript sạch đến evidence notes và insight (synthesis) sẽ học ở đó.

  > trước Lesson 3, bạn muốn file nào trong hub của mình đầy đủ nhất?
- 🎨 Visual hint: SCHEMATIC. Năm card cùng chiều ngang và cùng kiểu, không card nào được nhấn.

---

### MILESTONE · Quick check cuối buổi
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước phần Q&A, chúng ta ôn lại cả buổi bằng hai câu hỏi. Quiz này cũng không chấm điểm.
  - Mỗi người gõ đáp án vào chat.
- 🎨 Visual hint: Nền tím; line-art trắng hai người đang trò chuyện phía trên tiêu đề.

---

### NUMBERED · Quick check Discover
- Kicker: Quick check
- Title: In Discover, which tasks *should go to AI?*
- On-slide:
  - A · Find assumptions in documents, with quotes
  - B · Play the user when you haven’t interviewed anyone
  - C · Clean up an anonymised transcript
  - D · Guess business constraints when there are no documents
  - E · Check whether an assumption already has evidence in the hub
  - Hiện sau một click: Answer: A, C, E. AI only does well with the documents you give it. To understand users, you still need to ask real people.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Câu hỏi cho lớp (2 phút): trong Discover, bạn sẽ giao cho AI những việc nào? Câu này có hơn một đáp án đúng, nên mỗi người gõ các chữ cái vào chat.
  - Đáp án hiện ở lần click kế tiếp: A, C và E.
    - A, C và E đều làm trên tài liệu chúng ta đưa vào, nên chúng ta mở nguồn ra kiểm tra lại được.
    - B sai vì câu AI trả lời khi đóng vai user không phải evidence.
    - D sai vì khi không có tài liệu, AI sẽ lấp chỗ trống bằng những câu nghe có vẻ hợp lý.
- 🎨 Visual hint: TYPOGRAPHIC. Năm lựa chọn chữ cái tím, ngăn bằng đường kẻ mảnh; khung đáp án ở dưới hiện sau một click.

---

### NUMBERED · Quick check principles
- Kicker: Quick check
- Title: What do product principles *help you do?*
- On-slide:
  - A · AI and the team check output against the same standard
  - B · You have a basis for choosing when several directions sound reasonable
  - C · You no longer need a design system because principles cover the UI
  - D · AI will stop producing wrong findings
  - E · When two principles conflict, AI decides for the team
  - Hiện sau một click: Answer: A, B. Principles help you choose a direction, while components and visual rules still live in the design system.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Câu này có hơn một đáp án đúng, nên mỗi người gõ các chữ cái vào chat. Cho lớp khoảng 1 phút.
  - Đáp án hiện ở lần click kế tiếp, đó là A và B.
    - A đúng vì AI và cả team cùng đối chiếu output theo một chuẩn.
    - B đúng vì khi nhiều direction đều ổn, principles cho chúng ta lý do để chọn.
    - C sai vì design system mới là nơi lo component và quy tắc hình thức, còn principles là cách chọn khi hai hướng đều hợp lệ.
    - D sai vì AI vẫn dễ gán sai principle, nên chúng ta vẫn kiểm tra lại.
    - E sai vì chỗ xung đột do team quyết, AI chỉ nêu nó ra.

  > set principles cho product giúp chúng ta làm được gì?
- 🎨 Visual hint: TYPOGRAPHIC. Năm lựa chọn chữ cái tím, ngăn bằng đường kẻ mảnh; khung đáp án ở dưới hiện sau một click.

---

### Q&A · Q&A
- Title: Q&A
- On-slide:
  - What would you like to ask about: Break the brief · Real user interviews
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta có năm phút cho phần Q&A. Hai slide tiếp theo là practice và takeaway.
  - 1. Break the brief
    - Câu hỏi về cách kiểm tra brief rơi vào nhóm này. Nếu lớp im lặng, chúng ta gợi: không gặp được business thì scope viết thế nào? Chúng ta ghi mọi outcome và metric là assumed, và nêu người cần xác nhận.
  - 2. Real user interviews
    - Câu hỏi về phỏng vấn user thật rơi vào nhóm này. Nếu lớp im lặng, chúng ta gợi: chưa tiếp cận được user thật thì sao? Chúng ta dùng project mẫu app giao đồ ăn, và tập phỏng vấn theo cặp ở buổi practice.
  - Câu quá riêng thì chúng ta hẹn ở buổi practice trên lớp. Chuỗi việc ở nhà mới là nơi bắt tay vào làm, còn buổi này giúp chúng ta biết cần làm gì.

  > trước khi bắt đầu làm ở nhà, bạn muốn hỏi điều gì về project của bạn?
- 🎨 Visual hint: TWO CARDS. Nửa tím chữ trắng với tiêu đề Q&A, và các card chủ đề cần hỏi.

---

### PRACTICE · Understand your users
- Kicker: Practice
- Title: Understand your users
- On-slide:
  - Bốn card, mỗi card có nhãn Homework hoặc In class:
  - Break the brief (Homework): add documents to the context library; set up principles; decide the business question and scope; list assumptions and research questions
  - Prepare for interviews (Homework): use AI to prepare the research plan and interview script; interview users
  - User interview (In class): keep interviewing users; capture raw transcripts
  - Ingest data (In class): clean up transcripts with AI; package potential skills into a skill
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Practice 2 có bốn việc. Hai việc đầu bạn làm ở nhà, hai việc sau bạn làm trên lớp.
  - 1. Break the brief (Homework)
    - Bạn bổ sung tài liệu vào context library, rồi đặt nguyên tắc.
    - Sau đó bạn chốt câu hỏi cần trả lời và scope, rồi liệt kê assumption và research question.
  - 2. Prepare for interviews (Homework)
    - Bạn dùng AI soạn research plan và interview script, rồi sửa lại.
    - Sau đó bạn bắt đầu phỏng vấn user. Phỏng vấn cần hẹn lịch và xin consent, nên bạn hẹn người ngay hôm nay.
  - 3. User interview (In class)
    - Bạn tiếp tục phỏng vấn user và capture raw transcript.
    - Chưa có user thật thì hai bạn vào breakout room phỏng vấn nhau, còn thời gian thì swap sang bạn khác. Bạn cùng lớp chưa chắc là user thật, nên bạn ghi rõ đó là buổi tập.
  - 4. Ingest data (In class)
    - Bạn ẩn danh transcript trước khi đưa cho AI, nhờ AI làm sạch, rồi chạy chương trình kiểm tra.
    - Cuối cùng bạn đóng gói cách làm thành skill. Từ transcript sạch đến insight là việc của Lesson 3.

  > bạn sẽ hẹn phỏng vấn ai, và có hẹn được trong tuần này không?
- 🎨 Visual hint: FOUR CARDS. Bốn card viền ink cùng cấp, mỗi card một nhãn pill: Homework (viền ink, nền trắng) hoặc In class (nền purple, chữ trắng), gạch đầu dòng chấm purple.

---

### END · Takeaway
- Kicker: Takeaway
- Title: Set the standard first, check the brief, trace everything to its source.
- On-slide:
  - Sign: Winnie Nguyen
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta mang về ba điều: đặt chuẩn trước, kiểm tra brief trước khi nhận, và mọi thứ đều tìm lại được nguồn.
  - Cụ thể, interview question xuất phát từ research question, còn research question xuất phát từ giả định. Ba điều này đi đúng thứ tự của buổi học: nguyên tắc, brief, rồi phỏng vấn.
  - Tiếp theo là chuỗi practice ở nhà, sau đó là buổi practice trên lớp và buổi 3.
  - Nguyên tắc làm việc của chúng ta là AI soạn nháp, còn bạn kiểm tra rồi quyết định.
- 🎨 Visual hint: TYPOGRAPHIC. Nền paper-deeper, câu takeaway lớn, chữ ký ở cuối.

---


## Appendix. Outside the 90 minutes

---

### SECTION DIVIDER · Appendix
- Num: A
- Kicker: Appendix
- Title: Appendix
- On-slide:
  - Sub: Beyond the 90-minute session
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là phần phụ lục, nằm ngoài 90 phút của buổi học. Chúng ta dùng khi còn thời gian hoặc khi lớp hỏi thêm.
  - Phụ lục có ba chủ đề:
    - Competitor analysis, gồm method và một ví dụ từ case Travel Buddy.
    - Nền tảng phỏng vấn, gồm user interview, research plan, thói quen khi phỏng vấn, avoid và probe, và chạy thử với đồng nghiệp. Phần này dùng khi lớp cần ôn.
    - Method recap của Break the brief, gồm bốn loại assumption, ví dụ đi từ sản phẩm đến assumption, và research question tốt và chưa tốt.
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### NUMBERED · What AI does in Discover (moved from part one)
- Kicker: What AI can do in Discover
- Title: Discover
- On-slide:
  - Sub: AI drafts, you check
  - Transcribe interviews and usability tests
  - Translate and localise research transcripts
  - Summarise an interview into key points
  - Tag excerpts against an existing codebook
  - Group notes into a first-pass affinity map
  - Find the team’s past research
  - Draft an interview guide
  - Clean and summarise open-ended survey answers
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ở Discover, AI soạn nháp được những việc nào? Tất cả đều theo cùng một nhịp, AI soạn nháp trước rồi chúng ta kiểm tra. Ví dụ, AI tóm tắt một buổi phỏng vấn với khách app giao đồ ăn, và chúng ta đối chiếu từng quote với transcript.
  - 1. Transcribe interviews and usability tests
    - Chúng ta kiểm tra lại tên riêng, thuật ngữ và con số.
  - 2. Translate and localise research transcripts
    - Khi AI dịch, chúng ta mở nguồn gốc ra đối chiếu.
  - 3. Summarise an interview into key points
    - Chúng ta đối chiếu từng quote với transcript, vì bản tóm tắt hay thêm những chi tiết không có thật.
  - 4. Tag excerpts against an existing codebook
    - Khi AI tag theo codebook, người xem lại các trường hợp mơ hồ.
  - 5. Group notes into a first-pass affinity map
    - AI tìm liên hệ về nghĩa, còn chúng ta sắp xếp lại và đặt tên nhóm.
  - 6. Find the team’s past research
    - Khi AI trích research cũ của team, chúng ta cũng mở nguồn gốc ra đối chiếu.
  - 7. Draft an interview guide
    - Chúng ta loại câu hỏi dẫn dắt và sắp xếp theo mức rủi ro.
  - 8. Clean and summarise open-ended survey answers
    - Chúng ta lấy mẫu kiểm tra xem có bỏ sót ý kiến thiểu số không.
  - AI chưa làm được hai việc: biết điều không có trong tài liệu, vì nó sẽ lấp chỗ trống bằng điều nghe hợp lý, và thay người thật trả lời. Phần lớn danh sách này là ước tính từ catalogue task, chưa phải số đo trên designer Việt Nam.

  > trong các việc này, việc nào trong project của bạn đang tốn tay nhiều giờ nhất?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink.

---

### NUMBERED · Competitor analysis
- Kicker: Appendix
- Title: Competitor\n*analysis*
- On-slide:
  - What: two to four competitors, direct and indirect; record patterns, not screenshots
  - Why: answer an assumption, don’t list features; it shows what they do, not why users choose them
  - When: after research questions, when you need more hypotheses; AI describes first, you cross-check
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là phần phụ lục, ngoài 90 phút của buổi học. Chúng ta dùng khi có thêm thời gian, hoặc khi lớp hỏi về đối thủ. Khi research question đã rõ, xem đối thủ giúp chúng ta có thêm giả thuyết.
  - 1. WHAT
    - Chúng ta chọn hai đến bốn đối thủ, trộn trực tiếp và gián tiếp (khác loại sản phẩm nhưng cùng giải quyết một việc cho user), gồm cả đối thủ tốt hơn sản phẩm đang xét.
    - Chúng ta ghi pattern, không ghi ảnh chụp. Pattern có giá trị khi thấy ở nhiều nguồn.
  - 2. WHY
    - Mục đích là trả lời một giả định, không phải liệt kê đối thủ có gì.
    - Cách này chỉ cho biết đối thủ làm gì, không cho biết vì sao user chọn họ. Đây là competitive review của chuyên gia, khác với competitive testing cùng user.
  - 3. WHEN
    - Sau research question, khi cần thêm giả thuyết. Trước đó chúng ta quyết phạm vi: một journey và tối đa sáu tiêu chí.
    - AI mô tả trước rồi mới đánh giá, còn chúng ta đối chiếu với ảnh gốc.
  - Kết luận rút ra là giả thuyết để hỏi trong phỏng vấn. Testing sẽ làm sau, khi đã có prototype.

  > bạn đã từng ra quyết định thiết kế chỉ dựa trên đối thủ chưa?
- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When, mỗi cột hai dòng; kicker Định nghĩa, tiêu đề có accent ở dòng 2.

---

### IMAGE · Competitor analysis example
- Kicker: Example
- Title: Competitor *analysis*
- On-slide:
  - Ảnh bảng đối thủ trong hub Travel Buddy: bảng đối thủ theo vai trò và bảng bằng chứng theo tiêu chí
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là bảng đối thủ trong hub Travel Buddy, do AI điền rồi chúng ta đối chiếu.
  - Ảnh có hai bảng: bảng đối thủ theo vai trò (trực tiếp hay gián tiếp) và bảng bằng chứng theo tiêu chí. Mỗi ô đều ghi tên file ảnh nguồn.
  - Chúng ta thử tưởng tượng một lỗi hay gặp với app giao đồ ăn: nhờ AI điền bảng so sánh luồng chọn khung giờ giao của ba app từ ảnh chụp. Bảng trả ra rất gọn, nhưng có một ô ghi một tính năng mà ảnh không hề có. Vì bảng gọn tạo cảm giác chắc chắn, chúng ta cần mở ảnh gốc cho hai ba tiêu chí quan trọng nhất và ghi lại tỷ lệ ô sai.
  - Chúng ta có thể dùng lại bộ principles đã viết làm tiêu chí. Kết quả được đưa vào bản phân tích đối thủ, và sau này ghép với điều user nói và làm.
  - Đối thủ cho biết họ làm gì, nhưng không cho biết vì sao user chọn họ. Câu trả lời đó nằm ở người dùng thật. Khi cần biết user nói và làm gì, chúng ta quay lại phần bốn, từ research question đến cuộc phỏng vấn.

  > trong bảng đối thủ của project bạn, bạn sẽ mở ảnh gốc để kiểm tra ô nào đầu tiên?
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

---

---

### NUMBERED · User interview
- Kicker: Definition
- Title: User\n*interview*
- On-slide:
  - What: a one-on-one conversation about users’ behaviour and beliefs; ask about real experiences, not opinions
  - Why: explains what analytics can’t; turns assumptions into evidence; shows the reasons behind behaviour, not just numbers
  - When: after you have research questions, before designing solutions; repeat after every round to update the assumption map
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Khi đã có research question, bước tiếp theo là hỏi người thật. Phỏng vấn user là cuộc trò chuyện 1:1 về hành vi và niềm tin của họ.
  - 1. WHAT
    - Chúng ta hỏi về trải nghiệm thật, không hỏi ý kiến. Chúng ta có interview guide, nhưng đi theo câu chuyện của người dùng.
    - Mục tiêu là hiểu thực tế của user, không phải để user xác nhận ý tưởng của chúng ta. Khi người phỏng vấn bắt đầu trình bày giải pháp hoặc hỏi “có dùng cái này không?”, buổi đó không còn là user research nữa.
  - 2. WHY
    - Analytics cho biết khách bỏ ở bước nào, nhưng chỉ phỏng vấn mới cho biết họ đang nghĩ gì ở bước đó. Phỏng vấn biến assumption thành evidence.
    - Survey dùng khi chúng ta đã biết cần hỏi gì và cần con số trên nhiều người, nên không thay được phỏng vấn trong việc tìm ra điều chưa biết.
  - 3. WHEN
    - Sau khi có research question và trước khi thiết kế giải pháp.
    - Chúng ta lặp lại sau mỗi vòng để cập nhật assumption map.

  > lần gần nhất bạn nói chuyện với một người dùng thật là khi nào, và bạn đã hỏi gì?
- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When, mỗi cột hai dòng; kicker Định nghĩa, tiêu đề có accent ở dòng 2.

---

### NUMBERED · Research plan
- Kicker: Preparation
- Title: Research *plan*
- On-slide:
  - 01 · Who are the users? Described by behaviour and context, not just demographics
  - 02 · What is the goal? What you need to learn to make a design decision, in one sentence
  - 03 · What is the measure? An observable or measurable sign that you have your answer
  - 04 · Which question does it answer? The research question guiding the interview, and the riskiest assumption
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi viết câu hỏi, chúng ta cần một research plan dài một trang. Plan này trả lời bốn câu.
  - 1. Who are the users?
    - Chúng ta mô tả theo hành vi và bối cảnh, ví dụ khách đã đặt một đơn và chưa đặt lại, thay vì chỉ ghi tuổi và giới tính.
  - 2. What is the goal?
    - Đó là một câu nói rõ điều cần học để ra quyết định thiết kế.
  - 3. What is the measure?
    - Đó là dấu hiệu cho biết chúng ta đã có câu trả lời.
  - 4. Which question does it answer?
    - Đó là research question và giả định rủi ro nhất.
  - AI giúp rõ nhất ở khâu chuẩn bị này, ví dụ gợi ý cách diễn đạt mục tiêu, hỏi ngược “điều gì thay đổi nếu biết câu trả lời”, và gợi ý profile cùng câu hỏi lọc. Còn chúng ta quyết định mục tiêu, tuyển người thật và xin phép họ.

  > nếu phỏng vấn xong mà không đổi được quyết định thiết kế nào, plan của bạn đang thiếu phần nào?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink.

---

### IMAGE · A one-page research plan
- Kicker: Example
- Title: One page *research plan*
- On-slide:
  - Ảnh mẫu research plan một trang, sáu mục: project overview, research goals, methods, research questions, tools, recruiting
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Plan trả lời bốn câu thì trông thế nào? Đây là một mẫu research plan dài một trang. Chúng ta dùng nguyên mẫu này làm ví dụ và không cần chép lại.
  - Mẫu có sáu mục, chúng ta đọc theo số.
  - 1. Project overview
    - Cho biết dự án này về gì và đang ở giai đoạn nào.
  - 2. Research goals
    - Là điều cần đạt trong đợt nghiên cứu này.
  - 3. Methods
    - Nói phương pháp nào giúp đạt mục tiêu, và vì sao chọn nó.
  - 4. Research questions
    - Là các câu hỏi cần tìm câu trả lời, lấy từ assumption ở phần trước.
  - 5. Tools
    - Là công cụ cần chuẩn bị.
  - 6. Recruiting
    - Ghi ai phụ trách, ngân sách bao nhiêu, tìm người ở đâu và họ nhận được gì.
  - Chúng ta chú ý hai mục dễ bị bỏ quên là Tools và Recruiting. Nếu hỏi sớm hai mục này, lịch phỏng vấn sẽ đỡ bị trễ.

  > trước khi đi phỏng vấn, bạn sẽ hỏi lại product mục nào trong mẫu này?
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

---

### NUMBERED · Interview fundamentals
- Kicker: During the interview
- Title: Interview *fundamentals*
- On-slide:
  - 01 · Ask open questions
  - 02 · Follow the story
  - 03 · Be curious, don’t lead
  - 04 · Listen and watch
  - Golden rule: understand their world; don’t validate your solution
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Một buổi phỏng vấn tốt có bốn thói quen, và một quy tắc bao trùm tất cả.
  - 1. Ask open questions
    - “Kể lại lần gần nhất…” mời được một câu chuyện, còn câu đóng chỉ cho dữ liệu không dùng được.
  - 2. Follow the story
    - Khi user nói điều bất ngờ, chúng ta dừng lại và đi theo, kể cả khi điều đó nằm ngoài script. Script là lưới an toàn, không phải khuôn.
    - Nếu cả buổi chỉ đi theo đúng thứ tự câu hỏi thì script đã biến thành bảng khảo sát. Chúng ta giữ vai moderator, còn công cụ chỉ giữ cấu trúc.
  - 3. Be curious, don’t lead
    - Chúng ta giữ sự tò mò như lần đầu, kể cả khi đã nghe năm lần giống nhau.
  - 4. Listen and watch
    - Chúng ta nghe nhiều hơn nói. Nếu người phỏng vấn nói quá khoảng 20% thời gian thì có điều gì đó chưa ổn.
    - Quan sát cũng là một phần của việc nghe. Khi user nói “ổn” nhưng dừng năm giây trước khi bấm, khoảng dừng đó mới là insight.
  - Golden rule: hiểu thế giới của họ, đừng đi xác nhận giải pháp của chúng ta.

  > khi đang phỏng vấn, bạn thấy thói quen nào trong bốn thói quen này khó giữ nhất?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink.

---

### COMPARE · Avoid and probe
- Kicker: Technique
- Title: Ask for a story, then *dig deeper*
- On-slide:
  - Trái, Avoid: hypothetical behaviour, questions with the answer built in, closed questions asking for a number
  - Phải, Probe: “Tell me about the last time you ordered food.”; “What happened next?”; “Why did that matter to you?”; “Can you show me how you did it?”
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cột trái là ba câu nên tránh, còn cột phải là bốn câu mồi để xin một câu chuyện rồi hỏi sâu. Các câu trên là ví dụ minh hoạ cho case app giao đồ ăn.
  - 1. Avoid
    - “Có dùng tính năng đổi khung giờ không?” hỏi về hành vi giả định, và dẫn người trả lời về phía tính năng.
    - “Có thấy bước chọn giờ khó hiểu không?” đặt sẵn đáp án vào miệng họ.
    - “Bao lâu một lần?” là câu đóng, cho chúng ta con số mà không cho lý do.
  - 2. Probe
    - Chuỗi này đi theo một nhịp: xin một lần cụ thể gần nhất, hỏi chuyện gì xảy ra sau đó, hỏi vì sao điều đó quan trọng, rồi xin họ chỉ cho xem.
    - Đi theo nhịp này, câu trả lời chúng ta nhận được là chuyện thật chứ không phải ý kiến.

  > bạn hay hỏi câu avoid nào, và bạn có thể viết lại thành câu xin câu chuyện thế nào? (2 phút)
- 🎨 Visual hint: SCHEMATIC. Hai cột; cột trái trơn, cột phải nền ink với chữ trắng.

---

### PROCESS · Pilot with a colleague
- Kicker: Before booking real people
- Title: Pilot it *with a colleague*
- On-slide:
  - 01 · AI drafts ten questions from one research question, with follow-up branches
  - 02 · You cut to five: drop duplicates, fix leading questions
  - 03 · Try it on a colleague: ask, listen back and fix before booking customers
  - Before the real session: say three things and ask permission (recording, internal use only, not shared outside)
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - AI đã giúp soạn plan, câu hỏi và script. Vậy vì sao chúng ta vẫn phải chạy thử trước khi hẹn người thật, và nói gì với người tham gia?
  - 1. AI drafts ten questions
    - AI soạn mười câu từ một research question, kèm các nhánh follow-up dạng “nếu user nói X thì hỏi Y”.
  - 2. You cut to five
    - Chúng ta cắt còn năm câu, bằng cách bỏ câu lặp ý và đổi những câu đang hướng người trả lời tới đáp án mong muốn.
  - 3. Try it on a colleague
    - Chúng ta thử với một đồng nghiệp: nghe họ trả lời, ghi lại chỗ họ khựng lại hoặc hiểu sai câu hỏi, rồi sửa guide.
    - Chạy thử là bước bắt buộc vì AI yếu ở khâu thử với người thật. Chúng ta giữ vai moderator, còn công cụ chỉ giữ cấu trúc. Chỉ khi thử xong chúng ta mới hẹn khách thật, vì với khách thật chúng ta chỉ có một lần.
  - Before the real session
    - Trước buổi thật chúng ta nói rõ ba điều là ghi hình, dùng nội bộ và không chia sẻ ra ngoài, rồi xin phép. Nếu người tham gia từ chối ghi hình, chúng ta ghi chú tay. Nếu công ty có chính sách riêng thì chúng ta làm theo chính sách đó.

  > trước buổi phỏng vấn thật, bạn có thể chạy thử câu hỏi với ai?
- 🎨 Visual hint: SCHEMATIC. Hàng card nối nhau bằng mũi tên; card cuối tô purple.

---

### NUMBERED · Four assumption types
- Kicker: Definition
- Title: Four types of *assumption*
- On-slide:
  - User: “New customers are office workers who often order food after work.”
  - Problem: “Customers abandon orders because they can’t change the delivery slot.”
  - Solution: “Letting people change the slot after ordering will keep them.”
  - Business: “Customers will pay extra to choose their delivery slot.”
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Giả định là gì thì chúng ta đã biết. Một brief thường trộn nhiều loại giả định, và mỗi loại cần một cách kiểm chứng khác nhau. Các câu trên slide là ví dụ minh hoạ cho app giao đồ ăn, chưa phải dữ liệu của case.
  - 1. User
    - Là điều chúng ta tin về việc người dùng là ai và họ đang ở bối cảnh nào.
  - 2. Problem
    - Là điều chúng ta tin về vấn đề, rằng nó có thật và đủ cấp bách.
  - 3. Solution
    - Là điều chúng ta tin về giải pháp, rằng nó sẽ hiệu quả.
  - 4. Business
    - Là điều chúng ta tin về thị trường, giá hoặc quy định.
  - Khi liệt kê giả định cho dự án thật, việc gắn loại cho từng cái giúp chúng ta thấy team đang dồn vào một loại, thường là Solution, và bỏ quên User hay Problem.

  > trong brief gần nhất của bạn, loại giả định nào xuất hiện nhiều nhất, và loại nào bị bỏ quên?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink.

---

### IMAGE · From product to assumption
- Kicker: Example
- Title: From product to *assumption*
- On-slide:
  - Ảnh màn hình sản phẩm Travel Buddy và giả định rút ra từ màn hình đó
  - Hai ô kèm theo: bằng chứng (chưa có dữ liệu) và mức quan trọng (cao)
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là một giả định đi từ màn hình sản phẩm đến công thức, trên case app du lịch Travel Buddy.
  - Chúng ta đọc từ màn hình bên trái sang giả định bên phải. Đầu tiên là một màn hình có thật, từ đó chúng ta nhìn ra điều team đang tin về nó, rồi viết theo công thức. Đây là kiểu giả định về hành vi tin tưởng: khách tin ai hơn.
  - Hai ô nhỏ bên dưới là hai thứ cần ghi kèm mỗi giả định:
    - Bằng chứng cho biết hiện đang có gì. Ở đây chưa có dữ liệu nào cho thấy khách tin tip hơn mô tả.
    - Mức quan trọng cho biết nếu giả định sai thì thiết kế đổ vỡ đến đâu. Ở đây là cao.
  - Chính hai thứ này quyết định giả định nằm ở đâu trên bản đồ giả định. Dấu hiệu trong ví dụ chỉ là gợi ý của khoá, chúng ta thay bằng dấu hiệu mà team thật sự theo dõi được.

  > Trong sản phẩm của chúng ta, màn hình nào đang chứa một niềm tin chưa ai kiểm chứng?
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

---

### COMPARE · Weak and strong research questions
- Kicker: Technique
- Title: Strong and weak *research questions*
- On-slide:
  - Trái, Weak: “Do users like our product?”; “Which features do users want?”; “Why don’t users trust us?”
  - Phải, Strong: “What moment in the first order stops customers coming back, and what do they believe at that point?”; “How do customers cope when they need to move a delivery slot, and what unmet need does that show?”; “What signals do customers look for before they place an order?”
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide này đặt hai cột cạnh nhau. Các câu strong là ví dụ minh hoạ cho case app giao đồ ăn.
  - 1. Weak
    - “Do users like our product?” là câu hỏi về sở thích, và chỉ trả lời được có hoặc không.
    - “Which features do users want?” đang nhờ người dùng làm việc của team.
    - “Why don’t users trust us?” đã coi như họ không tin, nên là câu dẫn dắt.
  - 2. Strong
    - Ba câu strong hỏi về hành vi và khoảnh khắc cụ thể: họ làm gì, vào lúc nào, và tin điều gì. Vì vậy câu trả lời chúng ta nhận được là chuyện thật, không phải ý kiến.
  - Chúng ta có một phép thử nhanh. Câu này có trả lời được bằng một chữ có hoặc không không? Nó đang nói về sản phẩm thay vì người dùng không? Nó có thiếu một giả định để gắn vào không? Nếu một trong ba câu trả lời là có, chúng ta viết lại.

  > hãy chọn một câu weak bạn từng viết hoặc từng nghe. Bạn sẽ viết lại thành câu strong thế nào? (2 phút)
- 🎨 Visual hint: SCHEMATIC. Hai cột; cột trái trơn, cột phải nền ink với chữ trắng.

### DIAGRAM · Three tasks before accepting a brief
- Trạng thái deck: slide này không còn trong deck từ 2026-11-28 (deck đi thẳng từ divider Break the brief sang Three ways to use AI in a chain). Giữ trong outline cho tới khi xác nhận bỏ có chủ ý hay không `[to confirm]`
- Kicker: Overview
- Title: What to do *before accepting a brief*
- On-slide:
  - Scope, ra file Scope
  - Challenge assumptions, ra file Assumption map
  - Research questions, ra file Research questions
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là ba việc để kiểm tra brief trước khi thiết kế. Ví dụ xuyên suốt của chúng ta là team app giao đồ ăn nhận brief “cải thiện onboarding”.
  - Thứ tự đi từ điều quan sát được đến điều cần học:
    - Scope quyết câu hỏi cần trả lời và thế nào là thành công.
    - Challenge assumptions liệt kê những điều team đang tin và xếp theo mức cần kiểm chứng.
    - Research questions biến các giả định hàng đầu thành câu hỏi để hỏi user.
  - Việc nào cũng đi theo cùng một nhịp ba pha: chúng ta nhắc lại method, AI soạn nháp theo method đó, rồi chúng ta kiểm tra từng dòng và quyết định. Mỗi việc ra một file trong hub, như hàng chip tím ở phía dưới slide.
  - Cả ba việc đều bắt đầu từ các file context chúng ta đã chuẩn bị ở Practice 1. Hôm nay chúng ta demo challenge assumptions và research questions. Vì ba việc nối nhau, chúng ta nên làm đúng thứ tự.

  > Chúng ta đang làm bước nào rồi, dù chưa gọi tên?
- 🎨 Visual hint: SCHEMATIC. Diagram line-art đen trắng, accent purple ở phần được nhấn.

---

### NUMBERED · Three access levels
- Kicker: Business access
- Title: Three levels of *access*
- On-slide:
  - 1 · Full: you can meet the PO and business (agreed)
  - 2 · Limited: indirect access (pending)
  - 3 · No access: build the scope from PRDs and public information (not available)
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Scope viết được ở cả ba mức access. Điểm khác nhau là ai trả lời và scope mang trạng thái nào. Ở mức nào thì gửi câu hỏi bằng văn bản vẫn là đường chính, còn buổi họp chỉ là phần thêm.
  - 1. Full access
    - Chúng ta gặp được PO và business. Chúng ta gửi câu hỏi, họp nếu được mời, và chia sẻ lại bản scope nháp. Status là agreed.
  - 2. Limited access
    - Chúng ta chỉ tiếp cận gián tiếp, qua lead, PM hoặc account manager. Chúng ta gửi câu hỏi và danh sách điều đang tin kèm ngày cần trả lời, rồi xin chỉnh sửa thay vì xin họp.
    - Status là pending cho đến khi có trả lời. Ví dụ, bạn chỉ nói chuyện được với PM: bạn gửi câu hỏi qua PM kèm một ngày cần trả lời và ghi pending vào scope. Nếu không có trả lời, chúng ta đi tiếp với assumption đã gắn nhãn.
  - 3. No access
    - Chúng ta dựng scope từ PRD, thông tin công khai và dữ liệu nhìn thấy được, và ghi mọi outcome, metric là assumed. Status là not available.
  - Không có access là một vị thế yếu hơn. Quy trình này chỉ giảm nhẹ chứ không che đi điều đó.

  > với project của bạn, bạn đang ở access level nào?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink.

---

### IMAGE · A scope example as a file
- Kicker: Example scope · Markdown file
- Title: Travel Buddy
- On-slide:
  - Hình: File scope.md của Travel Buddy: bảng thuộc tính, câu hỏi cần trả lời, outcome và success metric, trạng thái assumed
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là bản scope chúng ta xem trong hub, nhưng dưới dạng file markdown tên scope.md.
  - Nếu team có hub thì chúng ta nhập vào hub. Nếu không có, một file markdown trong thư mục dự án làm được đúng việc đó, và AI đọc được trực tiếp. Điều quan trọng là scope có chỗ ghi người xác nhận và trạng thái, còn dùng công cụ nào thì không quan trọng.
  - 1. Bảng thuộc tính ở đầu file
    - Gồm Type, Title, Stage, Status, Summary và Supports.
    - Status ở đây cho biết đây là bản nháp vì chưa ai xác nhận.
  - 2. Câu hướng dẫn và câu hỏi cần trả lời
    - Sau bảng là một câu hướng dẫn cho người viết.
    - Câu hỏi cần trả lời đi kèm nguồn trích. Ở đây là câu hỏi của đề tài thesis, ghi rõ lấy từ file nào.
  - 3. Mục tiêu trong một dòng
    - Tiếp theo là mục tiêu, viết trong một dòng.
  - 4. Outcome và success metric
    - Metric và baseline ghi “unknown”, người xác nhận ghi “chưa có” và status là “assumed”. Chưa có số thì chúng ta không bịa số.
  - Khi không gặp được PO và business, chúng ta viết thành assumptions và ghi rõ như vậy.

  > nếu project của bạn chỉ có một file như thế này, ai sẽ là người xác nhận nó?
- 🎨 Visual hint: IMAGE. Một ảnh gần full bleed, nhãn nhỏ ở góc dưới.

---

### NUMBERED · Challenge assumptions
- Kicker: Definition
- Title: Challenge\n*assumptions*
- On-slide:
  - What: something you believe about users, the problem or the product, without evidence yet
  - Why: every brief holds assumptions, the problem is the hidden ones; know what to test first; avoid designing on what sounds right but has no source
  - When: after shaping the scope, before research questions; before designing to the brief; before committing to a big feature; when the team disagrees
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Scope đã cho chúng ta biết thế nào là thành công. Bước tiếp theo là kiểm tra những điều team đang tin về cách đạt được nó.
  - 1. WHAT
    - Giả định là điều chúng ta đang tin về người dùng, vấn đề, giải pháp hoặc business mà chưa có bằng chứng.
    - Ví dụ với app giao đồ ăn: “khách bỏ đơn vì không đổi được khung giờ giao”.
  - 2. WHY
    - Brief nào hay conversation nào cũng chứa giả định. Vấn đề nằm ở những giả định mà chúng ta không biết mình đang có.
    - Biết cái cần test trước khi tốn công research, và tránh thiết kế theo điều nghe có vẻ đúng nhưng không có nguồn.
  - 3. WHEN
    - Sau khi quyết scope, trước khi viết research question.
    - Dừng lại kiểm tra giả định trước khi thiết kế theo brief, trước khi cam kết một tính năng lớn, và khi team bất đồng ý kiến.
  - Về chia việc, AI liệt kê giả định theo công thức, gắn loại, tìm giả định ẩn và hỏi lại bằng chứng của từng cái (“dựa vào file nào? Nếu không có, ghi unknown”). AI đề xuất vị trí trên ma trận và nêu lý do. Chúng ta quyết, vì mức quan trọng và bằng chứng phụ thuộc vào bối cảnh mà AI không có, rồi sửa ít nhất hai giả định cho cụ thể với project.
  - Việc cập nhật bản đồ (Confirmed, Unconfirmed, Unknown) chúng ta làm ở nhà, sau khi phỏng vấn.

  > trong project của bạn, điều nào nghe rất hợp lý nhưng chúng ta chưa từng thấy bằng chứng?
- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When, mỗi cột hai dòng; kicker Định nghĩa, tiêu đề có accent ở dòng 2.

---

### IMAGE · Assumptions on a 2x2
- Kicker: Traditional example
- Title: Assumptions on a *traditional 2x2 matrix*
- On-slide:
  - Ảnh ma trận 2x2 thật, của một học viên
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Giờ xem cách xếp giả định lên ma trận Importance × Evidence, qua một ví dụ thật của một học viên. Đây là cách traditional hồi trước: team tự dán sticky lên ma trận, chưa có AI đề xuất vị trí.
  - 1. Trục dọc
    - Là mức quan trọng, càng ở trên càng quan trọng.
  - 2. Trục ngang
    - Là bằng chứng, strong evidence nằm bên trái và weak evidence nằm bên phải.
  - 3. Sticky note
    - Mỗi sticky là một giả định, màu của sticky cho biết mức risk.
  - Trên ma trận này, quan trọng cao mà bằng chứng thấp nằm ở góc trên bên phải, nên đó là chỗ phải kiểm chứng trước. Chúng ta chọn ba giả định hàng đầu ở góc đó để đưa vào research question. Vì một số bản ma trận đảo trục ngang khiến góc này nằm bên trái, chúng ta đọc nhãn trục trước khi đọc vị trí.
  - AI có thể đề xuất vị trí và nêu lý do, nhưng chúng ta quyết, vì mức quan trọng và bằng chứng phụ thuộc vào bối cảnh AI không có.
  - Cách xếp này còn dùng được cho những việc ưu tiên khác, chỉ cần đổi trục. Ví dụ, khi muốn biết nên làm gì trước, chúng ta xếp theo impact và effort, còn việc nào bằng chứng yếu thì nên kiểm chứng trước khi làm. Sau vài lần làm tay, chúng ta có thể gói các trục và cách xếp thành một skill: AI tìm bằng chứng, còn chúng ta chấm mức quan trọng, impact và effort.

  > trong project của bạn, bạn sẽ đặt giả định nào vào góc cần kiểm chứng trước?
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

---

### DIAGRAM · From assumption to interview guide
- Kicker: Framework
- Title: From assumption to *interview guide*
- On-slide:
  - Assumption, then Research question, then 5 to 8 interview questions
- Ví dụ: có (Delivery App, xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Bây giờ chúng ta biến mỗi assumption thành câu hỏi để đi tìm câu trả lời. Sơ đồ này là bản đồ của cả phần: một giả định dẫn đến một research question, và một research question tách ra thành 5 đến 8 interview question. Mỗi tầng trả lời một câu khác nhau, ví dụ trong Delivery App.
  - 1. Assumption
    - Là điều chúng ta tin: “khách bỏ đơn vì không đổi được khung giờ giao”.
  - 2. Research question
    - Là điều nhóm cần học để xác nhận hoặc bác giả định đó: “khách làm gì và nghĩ gì khi cần dời khung giờ giao?”.
  - 3. Interview question
    - Là câu mồi đặt cho người tham gia, được viết sau ở bước research plan: “Kể cho tôi nghe lần gần nhất bạn muốn đổi giờ giao của một đơn đã đặt.”
    - Chúng ta không bao giờ hỏi thẳng người dùng bằng research question. Họ kể chuyện của họ, và câu trả lời nằm trong những câu chuyện đó.
  - Nếu một interview question không xuất phát từ research question nào thì đó là câu thừa. Còn nếu một research question không có assumption phía trên thì đó là câu hỏi lan man.

  > trong project của bạn, có interview question nào mà bạn không biết nó đang kiểm chứng giả định nào không?
- 🎨 Visual hint: SCHEMATIC. Sơ đồ cây line-art đen trắng, accent purple ở phần được nhấn: Assumption, Research question chính, Q1 đến Q7.

---

### NUMBERED · Research question
- Kicker: Definition
- Title: Research\n*Question*
- On-slide:
  - What: a question the team needs users or stakeholders to answer, to confirm or reject an assumption; for example “What do customers do and think when they need to move a delivery slot?”
  - Why: keeps interviews focused on what we need to learn; each question ties to one assumption and one decision
  - When: after picking the top three assumptions; before writing the interview guide
- Ví dụ: có (Delivery App)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trong chuỗi từ assumption đến interview guide, research question là tầng giữa.
  - 1. WHAT
    - Research question là câu hỏi nhóm cần trả lời từ user hoặc stakeholder, để xác nhận hoặc bác một assumption.
    - Ví dụ, assumption “khách bỏ đơn vì không đổi được khung giờ giao” thành “khách làm gì và nghĩ gì khi cần dời khung giờ giao?”. Đây là câu của nhóm, không đặt thẳng cho người tham gia.
  - 2. WHY
    - Nó giữ buổi phỏng vấn bám vào điều cần học.
    - Mỗi research question gắn với một assumption và một quyết định, nên câu trả lời dùng được ngay.
  - 3. WHEN
    - Chúng ta viết sau khi chọn ba assumption hàng đầu.
    - Và viết trước khi viết interview guide.
  - 

  > assumption hàng đầu trong project của bạn sẽ thành câu hỏi nào?
- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When, mỗi cột hai dòng; kicker Định nghĩa, tiêu đề có accent ở dòng 2.

---

### MILESTONE · Quick check
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng lại một chút để xem còn nhớ gì từ phần Principles. Quiz này không chấm điểm, nên chọn sai cũng không sao.
  - Mỗi người gõ đáp án vào chat. Slide này và câu hỏi kế tiếp mất khoảng 2 đến 3 phút.
- 🎨 Visual hint: Nền tím; line-art trắng hai người đang trò chuyện (một bong bóng có tia sáng, một bong bóng có đường rối) phía trên tiêu đề.

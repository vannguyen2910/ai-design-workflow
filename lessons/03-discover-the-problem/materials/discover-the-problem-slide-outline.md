---
title: "Break the Brief"
lesson_file: "discover-the-problem-lesson.md"
level: ""
slide_count: 82
duration: "90 min"
status: draft
built_deck: "https://claude.ai/artifact/5imC8V6rhuh6XrztMw32F6"
last_synced: 2026-12-13
---

## Session metadata

| Field           | Value                                                                                                                                    |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Program         | AI Design Workflow                                                                                                                       |
| Track / session | Lesson 3, thứ 5 17/12, 90 phút, online, 7 đến 8 người (designer, PO, PM); Lesson 4 vào Chủ nhật 20/12 |
| Stage           | Discover                                                                                                                                 |
| Prior session   | Lesson 2: AI Agent                                                                                                     |
| Next session    | Lesson 4: Ingest Data & AI Principles |
| Timing note | Tuần 2 tách thành hai lesson (2026-12-12). Understand our users ở Lesson 3 (2026-12-13), Principles for AI và ingest data ở Lesson 4. Chưa đo thời lượng thật `[to confirm]` |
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
  - Chào lớp. Buổi này mở stage Discover: chúng ta kiểm tra một brief trước khi thiết kế, lập research plan và chuẩn bị phỏng vấn người dùng.
  - AI soạn nháp, bạn kiểm tra rồi quyết định.
  - Sau buổi học, bạn có thể:
    - Làm ba việc của Break the brief: scope, assumption và research question.
    - Lập research plan, mỗi research question một cách trả lời.
    - Chuẩn bị câu hỏi phỏng vấn và xử lý dữ liệu phỏng vấn an toàn.
    - Giải thích vì sao AI không được đóng vai PO hay user.
  - Ví dụ xuyên suốt là app giao đồ ăn, kèm một PRD của Uber.

  > Bạn muốn mang gì ra khỏi buổi này để dùng ngay trong project của mình?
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
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là lộ trình của Lesson 3. Bốn phần, mỗi phần trả lời một câu hỏi.
  - 1. Context library
    - Vì sao bắt đầu từ đây, team đang có tài liệu nào, cách làm khi project chưa có gì.
  - 2. Break the brief
    - Kiểm tra brief qua scope, assumption và research question. Mỗi việc ra một file.
  - 3. Research plan
    - Mỗi research question một cách trả lời, kèm ba cách dùng AI để lập plan.
  - 4. Understand our users
    - Từ research question đến câu hỏi phỏng vấn, script và quy tắc dữ liệu.
  - Ingest data và principles cho AI để đến Chủ nhật. Cuối buổi có Q&A và slide homework.
  - Buổi này dài, nên chỉ dừng hỏi cả lớp ở các slide sau, các câu hỏi khác đọc lướt:
    - What does AI know about your product?
    - What’s next?
    - What is an assumption?
    - Demo time
    - Quick check về assumption
    - Three assumptions, three questions
    - Match the question to a source
    - Planning with AI
    - Rules for user data
    - Quick check và Q&A

  > Trong bốn phần này, bạn đang làm phần nào nhiều nhất?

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
  > Nếu hôm nay bạn nhờ AI giúp một việc cho sản phẩm của mình, AI cần biết những gì trước?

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
  - Đầu tiên là context library. Phần này trả lời ba câu:
    - Team đã có sẵn nguồn nào?
    - Sắp xếp thế nào để AI đọc được và chúng ta kiểm tra lại được?
    - Project mới chưa có gì thì bắt đầu từ đâu?

  > Muốn AI dùng lại thông tin bạn đã tìm hiểu trước đó thì bạn làm gì?

  - Gợi ý khi lớp trả lời:
    - Ghi thông tin đó vào file notes.
    - Mở session mới và đưa file notes cho AI.
    - Kéo dài mãi một session thì tốn token.

- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### NUMBERED · Why this is the first step
- Kicker: Why
- Title: Why this is\n*the first step*
- On-slide:
  - AI only knows what you give it: without context, it guesses
  - The least effort: the documents already exist
  - Reused later: build it once
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Vì sao bắt đầu bằng việc đưa cho AI những gì team đã biết?
  - 1. AI only knows what you give it
    - Thiếu context thì AI lấp chỗ trống bằng câu nghe hợp lý nhưng chưa chắc đúng.
    - Giống ví dụ hallucination ở Lesson 1.
  - 2. The least effort
    - Chưa cần phỏng vấn hay hẹn ai, dùng luôn tài liệu team đang có.
  - 3. Reused later
    - Làm một lần, các bước sau dùng lại.

- 🎨 Visual hint: TYPOGRAPHIC. Trái: tiêu đề; phải: ba hàng đánh số, mỗi hàng một hình line-art, đường kẻ mảnh giữa các hàng.

---

### FEATURE GRID · Existing documents
- Kicker: Inside the team
- Title: Start with\n*what the team already has*
- On-slide:
  - PRD and specs: team decisions
  - Support tickets and chats: reported problems
  - Reviews and forums: unprompted opinions
  - Past research: earlier findings
  - Analytics: real behaviour
  - Meeting notes: open discussions
- Ví dụ: có (Delivery App: review nói không đổi được khung giờ sau khi thanh toán)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi đi hỏi người dùng, xem team đã có gì. Nhiều câu trả lời đã nằm sẵn, chỉ là rải rác. Sáu nguồn:
    - PRD and specs: team đã quyết định gì.
    - Support tickets and chats: khách đã phản ánh gì.
    - Reviews and forums: khách tự nói gì khi không ai hỏi.
    - Past research: team đã từng tìm hiểu gì.
    - Analytics: khách thực sự làm gì.
    - Meeting and decision notes: team đã bàn và chọn hướng nào.
  - Cách nhớ:
    - PRD, past research, meeting notes: team nghĩ gì.
    - Tickets, reviews: khách nói gì.
    - Analytics: khách làm gì.
    - Chỗ ba nhóm nói khác nhau là chỗ đáng tìm hiểu.

  > Với project của bạn, nguồn nào đang có sẵn?

- 🎨 Visual hint: Lưới 3 cột, 2 hàng; mỗi ô có đường kẻ đậm phía trên, icon Material Symbols tím, tiêu đề đậm và một dòng mô tả; một dòng chốt bên dưới.

---

### MILESTONE · Discussion: Nguồn đang có sẵn
- Title: Discussion
- On-slide: In your product or project, which sources do you usually already have? What formats do they come in?
- Speaker notes:
  > Bình thường thì product hay project của bạn, nguồn nào đang có sẵn?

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
  - Context có thể nằm ở nhiều định dạng khác nhau, không chỉ là tài liệu viết.
    - Trên slide: PRD in giấy, support ticket, tường sticky note và hai dashboard.
    - Tất cả đều đưa cho AI được: chụp ảnh, xuất file hoặc chép chữ.
    - Dữ liệu thật thì ẩn danh trước.

  > Team bạn có thông tin nào không nằm ở dạng văn bản?

  - Nguồn ảnh (Wikimedia Commons, ảnh đã thu nhỏ và cắt khi hiển thị):
    - Product Requirements Document.jpg (CC BY-SA 4.0): https://commons.wikimedia.org/wiki/File:Product_Requirements_Document.jpg
    - Ticket zoom with text module.png (AGPL): https://commons.wikimedia.org/wiki/File:Ticket_zoom_with_text_module.png
    - Wikipedia-Affinity.jpg (CC BY-SA 3.0): https://commons.wikimedia.org/wiki/File:Wikipedia-Affinity.jpg
    - Matomo-v5-3-1-screenshot.png (GPL): https://commons.wikimedia.org/wiki/File:Matomo-v5-3-1-screenshot.png
    - Reading metrics dashboard in Superset.png (CC BY-SA 4.0): https://commons.wikimedia.org/wiki/File:Reading_metrics_dashboard_in_Superset.png

- 🎨 Visual hint: REAL. Collage năm ảnh, hiện lần lượt theo click; ảnh PRD lớn bên trái, bốn ảnh còn lại xếp lưới 2×2. Ảnh: ../assets/context-formats/.

---

### NUMBERED · What is the context library for
- Kicker: Why a library
- Title: What is the *context library* for?
- On-slide:
  - Ask: “What do users complain about most?” AI answers from your files, not from a guess.
  - Check: Each answer names the file it came from. Open it and verify.
  - Reuse: Brief, assumptions and principles all start from the same folder.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta đã thấy context nằm ở nhiều định dạng. Vậy gom chúng vào một context library cho AI để làm gì?
  - 1. Ask
    - Chúng ta hỏi và AI trả lời dựa trên tài liệu của team, ví dụ user phàn nàn nhiều nhất về điều gì.
  - 2. Check
    - Mỗi câu trả lời chỉ ra file nguồn, nên chúng ta mở ra kiểm lại được.
  - 3. Reuse
    - Các bước sau như Break the brief, assumption và principles đều dùng lại cùng một folder.
  - Slide sau nói cách dựng library.
  - Câu hỏi cho lớp: nếu có library ngay hôm nay, bạn sẽ hỏi nó câu gì đầu tiên?

---

### PROCESS · Build the context library
- Kicker: How
- Title: Bring your sources together in a\n*context library*
- On-slide:
  - Anonymise first
  - Convert to markdown
  - Add a file header
  - One folder with an index
  - Ví dụ bên phải: một file header mẫu (tickets-2026-10.md): source, date, author, caveat
- Ví dụ: có (khung bên phải)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Làm sao đưa mấy nguồn đó cho AI mà sau này vẫn kiểm tra lại được?
  - 1. Anonymise first
    - Ẩn danh ngay trên máy, theo data rules ở Lesson 2.
    - Ticket và ghi chú cuộc gọi hay lẫn tên, email. Nhờ AI chuyển định dạng trước là AI đã đọc hết.
  - 2. Convert to markdown
    - Mỗi tài liệu một file. Ticket thì gom mỗi đợt xuất một file, ticket nào cũng có ID.
    - Giữ nguyên văn, không tóm tắt.
  - 3. Add a file header
    - Loại nguồn, ngày, người viết, điều cần lưu ý.
    - Ví dụ bên phải: ticket chỉ đến từ người đã chủ động liên hệ.
  - 4. Put it in the folder
    - Folder context có thêm một file mục lục cho AI đọc trước.
    - Quy tắc dùng tài liệu ghi trong AGENTS.md, ví dụ chỗ thiếu ghi “chưa có nguồn”.
    - Context library là cả folder này. AI trả lời dựa trên đó, chính là grounding ở Lesson 1.

  > Nguồn nào trong project của bạn cần ẩn danh trước khi đưa cho AI?

- 🎨 Visual hint: Card bước line-art và ví dụ (steps-with-example). Bốn card trắng bên trái, mỗi card một hình line-art, tên bước và một mô tả, mũi tên xuống giữa các card, mỗi card một click. Bên phải khung ví dụ file header, hiện sau card cuối.
---

### PROCESS · Starting from scratch
- Kicker: What if you have nothing yet?
- Title: A new project:\n*where to start*
- On-slide:
  - 01 · Write team beliefs: mark each one assumed
  - 02 · Gather public sources: note every source
  - 03 · Ask stakeholders: save the answers
  - No source? Write “no source yet”.
- Ví dụ: có (case mẫu Delivery App trong practice)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Project mới, chưa có gì để gom: làm ba việc.
  - 1. Write down what the team believes
    - Ghi các giả định vào một file, mỗi dòng gắn nhãn assumed.
    - File này là đầu vào cho phần assumption.
  - 2. Gather public sources
    - Đối thủ, review app tương tự, diễn đàn, báo cáo ngành. Dòng nào cũng ghi nguồn.
  - 3. Ask stakeholders quickly
    - Trao đổi ngắn với product, business, support rồi ghi lại.
  - Chốt lại:
    - Chỗ chưa có nguồn thì ghi “chưa có nguồn”. Library còn trống cũng hợp lệ, việc tiếp theo là đi phỏng vấn.
    - Chưa có tài liệu thật để thử thì dùng case Delivery App trong practice.

  > Nếu mở một project mới, giả định đầu tiên bạn ghi xuống là gì?

- 🎨 Visual hint: PROCESS. Ba bước nối nhau bằng mũi tên, mỗi bước một hình line-art; khung viền ink chứa câu chốt ở dưới.

---

### IMAGE · Context library from public sources
- Kicker: Example · Public sources
- Title: A context library *built from public sources*
- On-slide:
  - One folder, one file per topic: the tree on the right is the library
  - Source codes on claims: (I1), (I2) point to a source table at the end of the file
  - Limits written down: which sources were only read as search snippets, and which still need checking
- Ảnh: `assets/example-context-library.webp`.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ví dụ cho bước Gather public sources: một context library gom từ nguồn công khai.
  - 1. Cây thư mục
    - Mỗi chủ đề một file, cần gì mở đúng file đó, AI cũng đọc đúng phần cần.
  - 2. Mã nguồn
    - Mỗi nhận định đi kèm mã như I1, I2. Cuối file có bảng nguồn để kiểm lại.
  - 3. Giới hạn
    - File ghi rõ nguồn nào mới đọc qua đoạn trích tìm kiếm, số nào còn phải đối chiếu bản gốc.

  > Nếu gom một file như vậy, chủ đề đầu tiên của bạn là gì?

- 🎨 Visual hint: Ba ý bên trái hiện theo click, ảnh chụp library bên phải.

---

### IMAGE · Inside one library file
- Kicker: Example · Inside one file
- Title: What the file says *about itself*
- On-slide:
  - Phóng to phần đầu file: At the top: date, scope, status, and how far each source was read
  - Phóng to phần Short Answer: In the findings: a source code, and how strong the evidence is
- Ảnh: cắt từ `assets/example-context-library.webp`.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Giờ chúng ta phóng to phần nội dung của file.
  - 1. Phần đầu file ghi ngày nghiên cứu, phạm vi, trạng thái và cách đọc. Đọc đoạn in đậm: phần lớn nguồn chỉ được đọc qua kết quả tìm kiếm. File nói rõ điều đó ngay từ đầu.
  - 2. Phần Short Answer: mỗi phát hiện kèm mã nguồn như I1, I2, I5, và nói luôn evidence mạnh tới đâu. Phát hiện thứ nhất ghi là chưa có nghiên cứu nào đo, nên đó là suy luận.
  - Khi AI đọc library này, các ghi chú như vậy giúp nó không nói chắc hơn nguồn.

  > trong file này, bạn sẽ kiểm lại điều gì trước khi đưa lên slide?
- 🎨 Visual hint: Hai khung ảnh phóng to, hiện lần lượt theo click.

---

### MILESTONE · Demo: a new project
- Title: Demo: a new project
- On-slide:
  - Duong takes one request with no research and builds the assumption list live.
- Ví dụ: demo trực tiếp
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chuyển lời: mời Dương demo trên một project mới, chưa có research.
  - Dương đi đúng bốn bước:
    - Đọc yêu cầu, viết điều phải đúng.
    - Xếp theo mức quan trọng.
    - Tìm tín hiệu bên ngoài, ghi rõ nguồn.
    - Chọn ba assumption đầu để đi hỏi người thật.
  - Trong lúc xem, để ý dòng nào AI đoán mà chưa có nguồn.

  > Trong danh sách vừa demo, bạn sẽ hỏi user điều nào trước?

- 🎨 Visual hint: DISCUSSION. Nền tím, line-art người đứng trình bày, tiêu đề và một câu.

---

### RECAP · Feed
- Kicker: Recap · Feed
- Title: Feed AI what\n*the team knows*
- On-slide:
  - Start from what the team has.
  - One context library, names hidden.
  - New project: beliefs, public sources, stakeholders.
  - Khung dưới (tím nhạt): Your turn · What is still “no source yet”?
- Ví dụ: None.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Dừng một chút trước khi sang Break the brief. Có ba ý cần mang đi.
  - 1. AI chỉ biết cái bạn đưa
    - Chúng ta bắt đầu từ những gì team đã có.
  - 2. Context library
    - Gom nguồn vào một folder: ẩn danh, chuyển sang markdown, thêm header.
  - 3. Project mới
    - Viết ra điều team đang tin, gom nguồn công khai, hỏi nhanh stakeholder.
  - Chuyển lời: mời Duong chia sẻ nhanh ví dụ context library.

  > Trong project của bạn, nguồn nào vẫn đang “chưa có nguồn”?

- 🎨 Visual hint: LIST. Nền trắng. Ba hàng khung viền ink, mỗi hàng một icon line-art bên trái, hiện mỗi click một hàng; khung Your turn tô tím nhạt ở dưới hiện cuối.

---

## 3. Break the brief

---

### SECTION DIVIDER · Break the brief
- Num: 02
- Kicker: Part three
- Title: Break the\n*brief*
- On-slide:
  - Sub: Design brief, product brief, outcome or any request: check it first
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Công việc thường bắt đầu từ một brief: design brief, product brief, product outcome hay bất cứ yêu cầu nào.
    - Nhiều brief đã đặt sẵn giải pháp, ví dụ “cải thiện onboarding”, chứ chưa phải vấn đề.

  > Khi làm một product, xuất phát điểm của bạn là từ đâu?

- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### DIAGRAM · Three ways to use AI in a chain
- Kicker: Overview
- Title: What to do before accepting a brief or request
- On-slide:
  - The brief or request goes through Brief to problem, Challenge the scope, Find assumptions in documents, then becomes a research question
  - Outputs under the boxes: Problem statement, Checked scope, Top 3 assumptions; the end label is Research questions → Research plan
  - Each step produces something you save to the hub, and that becomes the input for the next step
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi nhận brief, kiểm tra nó, việc nào cũng có AI hỗ trợ. Đi từ điều quan sát được đến điều cần học.
  - Hiện brief trước (đầu vào), rồi research plan (đầu ra). Sau đó hiện từng bước ở giữa.
  - 1. Brief to problem
    - AI tách brief thành mục tiêu, vấn đề, giải pháp, assumption, ràng buộc.
    - Rồi viết lại phần giải pháp thành câu vấn đề.
  - 2. Challenge the scope
    - AI chỉ ra chỗ scope nháp dễ sai, chúng ta đem đi hỏi người thật.
  - 3. Find assumptions in documents
    - AI liệt kê điều brief đang tin, kèm quote.
    - Đối chiếu với research có sẵn để xếp mức cần kiểm chứng.
  - 4. Research question
    - Kết quả cuối: assumption ưu tiên thành câu hỏi để hỏi user.

- 🎨 Visual hint: DIAGRAM. Ba box line-art nối bằng mũi tên ngang, ba box cùng một kiểu; click 1 hiện brief (đi vào từ trên), click 2 hiện research plan (đi ra ở dưới), rồi hiện từng box theo click.

---

### NUMBERED · Scope in the brief
- Kicker: Definition
- Title: Scope\n*in a brief*
- On-slide:
  - What: what we clarify from any brief: question, decision, outcome, metric, beliefs, agreement
  - Why: agree on success before designing. A brief often arrives as a solution. Scoping shows what is missing or not yet confirmed.
  - When: as the first step of Break the brief, before you challenge assumptions and write research questions.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  > Mọi người biết brief là gì không?

  - 1. WHAT
    - Brief có thể là product brief hoặc design brief, không phải lúc nào cũng đến từ business.
    - Scope là phần chúng ta làm rõ từ brief: câu hỏi cần trả lời, quyết định, outcome, metric, điều đang tin, agreement status.
  - 2. WHY
    - Thống nhất thế nào là thành công trước khi thiết kế.
    - Như PRD vừa xem, brief hay đến dưới dạng giải pháp. Làm scope mới thấy chỗ nào còn thiếu hoặc chưa ai xác nhận.
  - 3. WHEN
    - Đây là việc đầu tiên trong Break the brief, trước khi challenge assumption và viết research question.

- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When; hình line-art tờ brief được khoanh một phần ở góc phải tiêu đề.

---

### EXAMPLE · A brief as it arrives
- Kicker: Example · Uber PRD
- Title: A brief as it arrives
- On-slide:
  - It can come from: Strategy · Outcome · Request
  - Ảnh bên phải: PRD ví dụ “Uber Ride descriptor PRD” (`../assets/uber-ride-descriptor-prd.png`): context, goal 5%, use case, requirements
- Ví dụ: có (PRD ví dụ của Uber, nguồn [to confirm])
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là một PRD ví dụ của Uber về dòng mô tả chuyến đi trên màn hình chấm điểm tài xế. Nguồn: [to confirm].
  - 1. Nguồn
    - Brief có thể đến từ strategy doc, product outcome hoặc business request.
  - 2. Đọc theo từng mục
    - Context: research cho thấy nhiều khách bỏ qua bước chấm vì không nhớ đang chấm tài xế nào.
    - Goals & success metrics: thêm 5% khách chấm tài xế khi gặp màn hình này.
    - Use case: Travis đi tối thứ Sáu, thứ Tư mới mở lại app, không nhận ra tài xế nên bấm “Skip”.
    - Requirements: thêm một dòng mô tả dưới câu hỏi chấm điểm, ví dụ “Your ride from Friday evening”. API dùng lại đúng mô tả đang có trong email biên lai.
  - 3. Cách đọc
    - Đọc lướt một lượt như lúc mới nhận việc.
    - Để ý chỗ nào là mục tiêu, chỗ nào đã đưa sẵn cách làm.

  > Trong brief này, câu nào chưa có evidence?

- 🎨 Visual hint: EXAMPLE. Ảnh PRD bên phải, ba nguồn brief bên trái.

---

### COMPARE · Cách dùng AI 1: brief to problem
- Kicker: What AI does
- Title: AI takes the brief apart
- On-slide:
  - You paste the PRD. AI sorts its sentences into five types and quotes each one.
  - AI sorts into | Quoted from the Uber PRD
  - Goal | “a 5% increase in riders rating drivers”
  - Problem | “riders often skip rating their driver”
  - Solution | “a new snippet of descriptor text”
  - Assumption | “any “nudge” … will have an important, compounding impact”
  - Constraint | “no need to build any new logic here”
  - Then AI rewrites the solution as a problem: “Riders can’t remember which ride they are rating”. You check every line.
- Ví dụ: có (Uber Ride descriptor PRD)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Brief có thể đến từ strategy doc, product outcome hoặc một business request. Có brief nghe như nêu vấn đề nhưng đã đưa sẵn giải pháp, nên chúng ta dán PRD Uber vào và nhờ AI làm hai việc.
    - Xếp từng câu vào năm loại, kèm nguyên văn
    - Viết lại câu giải pháp thành một vấn đề
  - Prompt mẫu: “Xếp các câu trong brief này vào goal, problem, solution, assumption, constraint, trích nguyên văn. Sau đó viết lại solution thành một problem.”
  - Chúng ta đọc lại từng dòng, vì AI có thể xếp sai loại.
  - 1. Goal
    - Điều business muốn đạt: thêm 5% khách chấm điểm tài xế ở màn hình kết thúc chuyến.
  - 2. Problem
    - Điều đang xảy ra: khách hay bỏ qua vì không nhớ đang chấm tài xế nào.
    - PRD nói có user research nhưng không dẫn số liệu.
  - 3. Solution
    - Cách làm đã đưa sẵn: thêm một dòng mô tả chuyến đi dưới câu hỏi chấm điểm.
  - 4. Assumption
    - Điều team tin mà chưa có evidence: nhắc khách một chút là đủ tạo tác động lớn cho business.
  - 5. Constraint
    - Giới hạn phải theo: không xây logic mới, dùng lại dòng mô tả có sẵn trong email hoá đơn.
  - 6. Viết lại
    - AI viết dòng giải pháp thành vấn đề: “Riders can’t remember which ride they are rating”.
    - Giải pháp này đang ngầm tin rằng biết là chuyến nào thì khách sẽ nhớ ra tài xế.
    - Đọc lại từng câu AI viết, rồi mới viết scope.
  - Nguyên văn trong PRD
    - Goals: “Drive a 5% increase in riders rating drivers when faced with this ride-completion rating screen.”
    - Context: “many riders often skip rating their driver on this screen because they can’t remember which driver they’re rating”
    - Front-end: “Display a new snippet of descriptor text below the current rating prompt”
    - Context: “any “nudge” we can give users to rate drivers will have an important, compounding impact on the business.”
    - API: “no need to build any new logic here”

- 🎨 Visual hint: TABLE. Năm hàng, hai cột (Loại, Brief ghi), hiện từng hàng theo click; hình line-art nhỏ ở góc phải tiêu đề.

---

### TABLE · From brief to scope
- Kicker: Brief to scope
- Title: What the brief *leaves open*
- On-slide:
  - The brief is what arrives. The scope is what we agree to do. We check the brief against five questions.
  - Outcome | More riders rate their driver | In the brief
  - Success metric | “a 5% increase in riders rating drivers” | In the brief
  - Baseline | Not in the PRD | Ask the business
  - Constraints | “no need to build any new logic here” | In the brief
  - Timeline and decider | Not in the PRD | Ask the business
  - What is missing becomes our questions for the business.
- Ví dụ: có (Uber Ride descriptor PRD)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta đã có brief. Brief là thứ được gửi tới, còn scope là phần chúng ta thống nhất sẽ làm. Muốn đi từ brief sang scope, chúng ta đối chiếu brief với năm câu.
    - Câu nào brief đã trả lời thì đưa vào scope, và vẫn hỏi lại xem còn đúng không
    - Câu nào brief bỏ trống thì thành câu hỏi gửi business
  - Với PRD Uber, chúng ta thiếu baseline, timeline và người quyết. PRD có ghi contact là PM và engineer, nhưng không nói ai chốt scope.
  - Câu hỏi cho lớp: brief gần nhất của bạn thiếu câu nào trong năm câu này?

---

### STATEMENT · AI prepares, people answer
- Kicker: A note on analysing scope
- Title: Don’t let AI\n*answer for stakeholders.*
- On-slide:
  - Scope states what success looks like and who confirms it. Ask AI to draft questions and challenge the scope, but the answers must come from stakeholders, such as the PO, BA or business.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Một lưu ý trước khi viết scope: đừng để AI trả lời thay stakeholder (PO, BA, business).
    - AI soạn câu hỏi, nháp ghi chú, gợi ý cần hỏi thêm gì.
    - Mục tiêu, metric, ràng buộc phải đến từ stakeholder thật.
    - Nghiên cứu cho thấy AI trả lời thay hay chọn câu dễ nghe (nguồn 6), còn bịa dữ kiện nghe rất hợp lý.
  - Ví dụ:
    - AI đóng vai stakeholder, nói mục tiêu đặt đơn thứ hai là 60%. Con số không có trong tài liệu nào của team, có thể lấy từ product khác.
    - Ghi vào scope là mọi bước sau dựa trên số bịa.
    - Câu trả lời mô phỏng không phải evidence.

- 🎨 Visual hint: TYPOGRAPHIC. Tiêu đề lớn, một dòng ngắn bên dưới, không thêm gì khác. Nền đen, chữ trắng.

---

### NUMBERED · Five questions for business
- Kicker: Scope
- Title: What’s *missing* in the brief?
- On-slide:
  - Whatever the brief doesn’t say, we clarify with stakeholders.
  - 01 · Outcome: What result does the business want?
  - 02 · Success metric: How will we measure success?
  - 03 · Baseline: What’s the current figure?
  - 04 · Constraints: What time, budget or regulatory limits apply?
  - 05 · Timeline and decider: When is it needed, and who decides?
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Lúc đối chiếu PRD, câu nào bỏ trống thì thành câu gửi business. Giờ xem kỹ từng câu, vì mọi việc sau đều dựa vào scope.
    - Ví dụ business question: “vì sao new customer không đặt lại sau đơn đầu tiên, và những gì có thể giữ họ lại?”.
    - Tầng cao là vision, mission: sản phẩm giải quyết việc gì cho người dùng.
    - Tầng thấp là năm câu gửi business.
  - 1. Outcome
    - Business muốn kết quả gì. Không hỏi thì mỗi người hiểu một kiểu.
    - “Giữ khách quay lại” khác “tăng doanh thu”.
  - 2. Success metric
    - Cách đo, ví dụ tỷ lệ khách đặt đơn thứ hai trong 30 ngày.
  - 3. Baseline
    - Con số hiện tại. Không có thì “tăng lên 50%” không có nghĩa.
    - Business chưa biết thì ghi assumed, nêu ai xác nhận, hoặc tự đo.
  - 4. Constraints
    - Thời gian, ngân sách, quy định. Hỏi sớm để loại hướng không khả thi.
    - Ví dụ: quý này không đổi giá.
  - 5. Timeline and decider
    - Timeline quyết định chúng ta làm được bao nhiêu.
    - Decider xác nhận scope. Không biết ai quyết thì scope còn pending.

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
  - Một bản scope đã viết, từ case Travel Buddy, hiển thị trong hub.
  - 1. Business question
    - Viết bằng lời của business.
  - 2. Outcome và success metric
    - Mỗi cái một dòng.
  - 3. Người xác nhận, ngày, trạng thái
    - Cuối trang.
    - Case này gần với mức no access, chưa gặp được PO và business. Scope có nhãn assumed vẫn tốt hơn brief giấu assumption.

  > Bạn sẽ hỏi lại business dòng nào đầu tiên?

- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

---

### MILESTONE · Discussion: What’s next?
- Kicker: (không có)
- Title: You have the brief and the scope. What’s next?
- On-slide:
  - Write down the first thing you would do on Monday morning.
- Ví dụ: None.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đến đây chúng ta đã có brief và đã hỏi lại scope. Bước tiếp theo là gì?
  - Cho cả lớp 1 phút, mỗi người gõ vào chat việc đầu tiên mình sẽ làm.
  - Thường sẽ có: phỏng vấn người dùng, xem đối thủ, vẽ wireframe, lên plan.
  - Câu dẫn: việc nào ở trên cũng đang dựa vào vài điều chúng ta tin là đúng nhưng chưa kiểm. Trước khi làm, chúng ta viết những điều đó ra. Chúng được gọi là assumption.

  > Có brief và scope trong tay rồi, bạn làm gì tiếp theo?

- 🎨 Visual hint: Activity, nền tím #4a24c4. Line-art brief, scope, mũi tên và dấu hỏi.

---

### DIAGRAM · What is an assumption
- Kicker: Definition
- Title: What is an *assumption*?
- On-slide:
  - Trái: tảng băng. Phần nổi là brief (“Send a push to prompt a reorder”), phần chìm là các niềm tin ngầm: they allow notifications; they forget to reorder; a reminder brings them back
  - Something we believe is true but have not proven yet.
  - User: “New customers turn on push notifications.”
  - Problem: “Customers struggle to change a delivery slot.”
  - Solution: “A reminder will bring them back.”
  - Business: “The reorder rate can rise 9 points in a quarter.”
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Có brief và scope rồi, chúng ta xem trong đó có những assumption nào. Assumption là điều chúng ta đang tin là đúng nhưng chưa có bằng chứng.
  - Tảng băng
    - Brief chỉ nói “nhắc khách đặt lại”.
    - Muốn có tác dụng thì khách phải bật thông báo, đang quên đặt, và được nhắc thì quay lại. Cả ba chưa ai kiểm.
    - Một trong ba câu sai thì push vẫn gửi được, nhưng khách không quay lại.
  - Cách nhận ra: đọc từng câu và hỏi “sao mình biết?”. Trả lời được bằng dữ liệu hay lời user thì đó là fact. Trả lời bằng “chắc là”, “ai cũng vậy” thì đó là assumption.
  - 1. User
    - Người dùng là ai, đang ở bối cảnh nào.
    - Ví dụ: khách mới bật thông báo. Kiểm bằng số liệu tỉ lệ bật.
  - 2. Problem
    - Vấn đề có thật và đủ gấp.
    - Ví dụ: khách khó đổi khung giờ giao. Kiểm bằng phỏng vấn hoặc ticket.
  - 3. Solution
    - Giải pháp sẽ hiệu quả.
    - Ví dụ: được nhắc thì khách quay lại. Kiểm bằng thử nhỏ trước khi làm thật.
  - 4. Business
    - Thị trường, giá, quy định.
    - Ví dụ: tỉ lệ đặt lại tăng được 9 điểm trong một quý. Kiểm bằng số liệu cũ, rồi hỏi người chốt mục tiêu.
  - Lưu ý
    - Ví dụ trên slide thuộc app giao đồ ăn, chưa phải dữ liệu case.
    - Gắn loại giúp thấy team dồn vào một loại, thường là Solution.

  > Trong brief gần nhất của bạn, loại nào bị bỏ quên?

- 🎨 Visual hint: SCHEMATIC. Tảng băng line-art bên trái, bốn hàng card bên phải hiện theo click.

---

### DIAGRAM · Where assumptions come from
- Kicker: Where it starts
- Title: Where do assumptions *come from?*
- On-slide:
  - Brief · “Send a reorder push” · We believe: Customers forget to reorder
  - Outcome · “Raise the reorder rate” · We believe: We can change the cause
  - CEO or PO · “Add loyalty” · We believe: Customers leave for deals
  - Complaint · “I can’t change my slot” · We believe: Many customers hit this
  - The assumption is what must be true.
- Ví dụ: có (trên slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Assumption hiếm khi được nói thẳng ra. Nó thường nằm sau một thứ khiến team bắt đầu làm việc, ở đây gọi là trigger. Muốn tìm thì chúng ta hỏi: yêu cầu này chỉ đúng nếu điều gì đúng?
  - 1. Brief
    - Lại là push nhắc đặt lại: nó chỉ có tác dụng nếu khách thật sự quên.
    - Nếu khách không đặt lại vì giá hay vì giao trễ, nhắc bao nhiêu lần cũng không giúp.
  - 2. Product outcome
    - Outcome nói kết quả mong muốn, ví dụ “Tăng tỉ lệ đặt lại”.
    - Phía sau là niềm tin rằng lý do tỉ lệ thấp là thứ team đổi được.
    - Nếu khách bỏ đi vì chuyển chỗ ở, ngoài vùng giao, thì thiết kế không kéo họ lại được.
  - 3. Yêu cầu từ CEO hay PO
    - Ví dụ “Làm chương trình khách hàng thân thiết”.
    - Yêu cầu này ngầm tin khách đi vì chỗ khác ưu đãi hơn.
    - Đừng cãi ngay, cũng đừng làm ngay. Bạn hỏi: anh chị thấy điều gì mà nghĩ tới hướng này? Câu trả lời cho biết đã có evidence hay mới là cảm giác.
  - 4. Phàn nàn hoặc quan sát
    - Ví dụ một khách nói “Tôi không đổi được khung giờ”.
    - Chuyện này có thật với người đó. Niềm tin ngầm là nhiều người khác cũng gặp.
    - Trước khi sửa, chúng ta xem thêm: có bao nhiêu ticket, review hay transcript nhắc đến nó.
  - Lưu ý
    - Ghi assumption thì ghi luôn trigger, để người khác biết nó dựa vào đâu.
    - Trigger chưa phải evidence.
    - Cách viết: “Chúng ta tin rằng … vì … (trigger)”.
    - Ví dụ trên slide thuộc app giao đồ ăn, chưa phải dữ liệu case.

  > Assumption gần nhất của bạn bắt đầu từ trigger nào?

- 🎨 Visual hint: CARDS. Bốn card line-art cùng cấp, mỗi card một trigger, hiện theo click.

---

### STATEMENT · Too many assumptions
- Kicker: Too many assumptions
- Title: 30 to 40 assumptions. *Now what?*
- On-slide:
  - How do you decide what to do with each one?
  - Photo: Ragesoss, Wikimedia Commons, CC BY 3.0
- Ví dụ: Ảnh bức tường dán nhiều sticky note.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Sau khi đào assumption, con số thường không dừng ở năm hay mười. Giả sử chúng ta có 30 đến 40 cái.
  - Không đủ thời gian để kiểm hết.
  - Cũng không nên chọn theo cảm tính, hay theo người nói to nhất.
  - Cần một cách để cả team biết cái nào làm trước, cái nào để sau.
  - Câu hỏi cho lớp: Nếu trước mặt bạn là bức tường này, bạn bắt đầu từ đâu?

- 🎨 Visual hint: IMAGE. Chữ bên trái, ảnh sticky note lớn bên phải; câu hỏi hiện theo click.

---

### DIAGRAM · Assumption map
- Kicker: Traditional Assumption Map
- Title: Assumption *map*
- On-slide:
  - You can’t work through every unvalidated assumption
  - The team writes each assumption on a sticky note and places it on the map
  - You can’t test them all, so you decide what comes first
  - Two axes: Importance (more, less) and Evidence (weak, strong)
  - 01 · High importance, weak evidence: test first
  - 02 · High importance, strong evidence: check early
  - 03 · Low importance, weak evidence: watch later
  - 04 · Low importance, strong evidence: safe to proceed
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Assumption thì nhiều mà thời gian có hạn, kiểm cái nào trước? Cách traditional: workshop, mỗi assumption một sticky note, xếp lên bản đồ hai trục: mức quan trọng và bằng chứng.
  - 1. Test first
    - Quan trọng cao, bằng chứng yếu. Kiểm trước khi thiết kế, chọn ba cái hàng đầu ở đây.
  - 2. Check early
    - Quan trọng cao, bằng chứng mạnh. Kiểm nhanh trước khi cam kết.
  - 3. Watch later
    - Quan trọng thấp, bằng chứng yếu. Theo dõi sau.
  - 4. Safe to proceed
    - Quan trọng thấp, bằng chứng mạnh. Đi tiếp.
    - Vị trí do team quyết theo bối cảnh project.
    - Có bản đảo trục (xem Appendix), nên đọc nhãn trục trước.

  > Giả định nào của bạn nằm ở ô 01, và vì sao bằng chứng còn yếu?

- 🎨 Visual hint: SCHEMATIC. Ma trận 2×2 bên trái, ảnh tay đang xếp sticky note bên phải (../assets/slide-photos/).

---

### DIAGRAM · Assumption map with Delivery App
- Kicker: Example
- Title: Delivery App on the *map*
- On-slide:
  - 2x2 cùng trục với slide trước: Importance (More/Less) × Evidence (trái yếu, phải mạnh)
  - 01 · Test first: “Customers abandon orders because they can’t change the delivery slot”, “Price is the main reason customers leave”, “A day-7 reminder brings customers back”
  - 03 · Watch later: “New customers turn on push notifications”
  - 02 · Check early và 04 · Safe to proceed: trống
  - Illustrative placement · Map method after David J. Bland, Testing Business Ideas
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Vài assumption của Delivery App trên bản đồ vừa học.
  - 1. Test first
    - Đổi khung giờ: mới vài người nói, evidence còn ít.
    - Giá: có người nói thế, có người nói ngược.
    - Nhắc vào ngày thứ 7: lấy từ giải pháp trong brief, chưa có nguồn.
  - 2. Watch later
    - Thông báo đẩy chưa kiểm, nhưng sai thì đổi kênh nhắc được.
    - Mức tăng 9 điểm là câu hỏi cho stakeholder, hỏi thẳng nên không đặt lên bản đồ.
    - Vị trí là minh hoạ. Team chấm mức quan trọng, AI chỉ đề xuất và nêu lý do.
    - Theo David J. Bland, Testing Business Ideas.

  > Bạn có đặt assumption nào ở chỗ khác không, vì sao?

- 🎨 Visual hint: SCHEMATIC. Ma trận 2x2, ô Test first tô tím nhạt, note hiện theo click.

---

### PROCESS · Assumptions in a new project
- Kicker: New project
- Title: No evidence yet? *Work it anyway*
- On-slide:
  - Start from the request · What must be true?
  - Sort by importance · Evidence is weak everywhere.
  - Borrow signals · Not from your users.
  - Ask real users · Start with the top 3.
  - “No source yet” tells you what to research.
- Ví dụ: có (trên slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Project mới chưa có research, chưa có data, vẫn làm assumption được.
  - 1. Viết điều phải đúng
    - Từ yêu cầu bạn nhận, ghi những điều phải đúng thì giải pháp mới có tác dụng.
  - 2. Xếp theo mức quan trọng
    - Evidence ở đâu cũng yếu, nên xét mức quan trọng trước.
  - 3. Mượn tín hiệu bên ngoài
    - Review, đối thủ, dữ liệu công khai. Ghi rõ đó không phải user của chúng ta.
  - 4. Ba assumption đầu
    - Viết thành research question để đi hỏi người thật.
  - Kết quả
    - Project mới đa số dòng ghi “no source yet”. Đó là kết quả đúng, vì nó cho biết cần research gì.

  > Nếu project của bạn chưa có gì, điều đầu tiên phải đúng là gì?

- 🎨 Visual hint: CARDS. Bốn card line-art theo thứ tự, hiện theo click.

---

### PROCESS · Cách dùng AI 3: mine assumptions
- Kicker: AI use 3
- Title: Find assumptions\n*in documents*
- On-slide:
  - 01 · Give it documents: numbered brief, PRD or research
  - 02 · AI returns assumptions: with quote and location
  - 03 · Check: open each location
  - 04 · Cross-check: validated or needs evidence
  - Phải: ảnh file assumptions-map.md của Travel Buddy (`../assets/example-assumptions.png`), chú thích “Example: assumptions-map.md”
- Ví dụ: có (brief mẫu: 18 dòng, 17 dòng đạt; ảnh Travel Buddy; xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cách dùng AI 3: xem brief và tài liệu có sẵn còn đang tin điều gì mà chưa nói ra.
    - Giả định nguy hiểm thường nằm sau câu nói về giải pháp.
    - “Onboarding sẽ giữ chân khách” đang ngầm nói khách rời đi vì không hiểu app.
  - 1. Give it documents
    - Đưa brief, PRD hoặc research cũ. Brief ngắn thì đánh số dòng, tài liệu dài thì nhờ AI ghi đề mục hoặc số trang.
  - 2. AI returns assumptions
    - Chia theo loại, kèm vị trí và quote nguyên văn.
    - Ảnh bên phải: bảng của Travel Buddy, file assumptions-map.md, mỗi dòng theo mẫu “We believe that…”.
  - 3. Check
    - Mở đúng chỗ AI ghi, đối chiếu bằng mắt, xem có lệch scope không.
    - Ví dụ: AI ghi “Quý này không đổi giá” ở dòng 2, thật ra ở dòng 6, nên không đạt. Brief mẫu đạt 17 trên 18 dòng.
  - 4. Cross-check
    - AI đối chiếu với research trong context library, chấm Importance và Evidence, kèm nguồn hoặc “None”.
    - Ví dụ dòng 1: người địa phương sẵn sàng làm hướng dẫn viên. Importance 5, Evidence 1, “None” vì chưa phỏng vấn ai. Đây là chỗ kiểm trước.
    - Cần thêm evidence thì AI làm desk research, chúng ta kiểm lại nguồn.

  > Assumption nào của bạn đang phải ghi “None” ở cột nguồn?

- 🎨 Visual hint: SCHEMATIC. Bốn card bước line-art bên trái (khuôn steps-with-example), hiện từng card theo click; ảnh ví dụ bên phải.

---

### IMAGE · Assumption test methods
- Kicker: New project, no evidence yet: every assumption gets a “Test with” method
- On-slide:
  - Ảnh bảng assumption của một project nền tảng mentoring (`../assets/example-assumption-test-methods.png`): assumption, group, importance, evidence, source of score, test with
- Ví dụ: có (project mentoring)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Hai tình huống, hai slide. Slide này là project mới: chưa có research, Evidence thấp, chỗ không có nguồn ghi “None”. Việc cần làm là chọn cách đi lấy evidence. Ví dụ từ một project nền tảng mentoring.
  - 1. Hai cột điểm
    - Importance cao, Evidence thấp thì kiểm trước: A1, A3, A8, A10 đều Importance 5, Evidence 1.
  - 2. Source of score
    - Vì sao chấm vậy, kèm nguồn. Ô còn gắn nhãn chờ kiểm thì mở nguồn ra đọc.
  - 3. Test with
    - Trải nghiệm và lý do, như A5 mentee cần gì: phỏng vấn.
    - Cần biết nhiều người nghĩ gì, như A4 chi phí, A12 trả tiền: thêm survey. Survey chỉ cho biết người ta nói gì, chưa chắc sẽ trả thật.
    - Giải pháp, như A9 về AI: concept test và usability test.
    - Một assumption có thể cần hai method. Chọn method trả lời được điều chưa biết rồi mới ước lượng công sức.

  > Assumption nào của bạn Importance cao mà Evidence thấp, và bạn kiểm bằng cách nào?

- 🎨 Visual hint: Ảnh chụp bảng, chiếm gần hết slide, chú thích ở góc dưới.

---

### TABLE · Kiểm tra assumption
- Kicker: Example · Evidence already in the context library
- Title: Check the\n*assumptions*
- On-slide:
  - Five assumptions, checked against what we already have.
  - Assumption | Type | Evidence | Validation
  - Customers struggle to change a slot | Problem | “Couldn’t change the slot” (I02) | Passed
  - Price makes customers leave | Problem | I02: the wait bothers more | Failed
  - Push notifications get read | User | No user source | Not tested → interview
  - A day-7 reminder works | Solution | No source for day 7 | Not tested → analytics
  - Reorder rate +9 points | Business | No source for timing | Not tested → stakeholders
  - B: brief · R: review · F: forum · I: interview
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Tình huống còn lại: Delivery App đã có context library, nên đối chiếu trước, khỏi tìm lại từ đầu. Năm assumption, mỗi cái có loại, evidence và kết quả.
  - Mã nguồn:
    - B: dòng của brief. R: review công khai. F: diễn đàn. I01, I02: transcript phỏng vấn, kèm số lượt.
  - Ba kết quả:
    - Passed: có evidence ủng hộ, không gì đi ngược.
    - Failed: evidence đi ngược, hoặc AI trích sai nguồn.
    - Not yet tested: chưa có nguồn nào ngoài brief, cần hỏi stakeholder hoặc user.
  - 1. Khách gặp vấn đề khi chọn hoặc đổi khung giờ (problem)
    - Chọn nhầm: R01, I01 turn 04. Không đổi được: F02, I02 turn 04.
    - Passed.
  - 2. Giá là lý do chính khiến khách rời đi (problem)
    - Brief nói thẳng, F07 chê giá cao.
    - I02 turn 10 nói thời gian chờ phiền hơn giá. Failed.
  - 3. Khách mới bật thông báo đẩy và sẽ đọc (user)
    - Giải pháp B04 chỉ chạy nếu điều này đúng, chưa có nguồn từ người dùng.
    - Cần user interview.
  - 4. Nhắc vào ngày thứ 7 khiến khách quay lại (solution)
    - B04 đề xuất, chưa nguồn nào nói vì sao ngày đó.
    - Xem analytics về thời điểm đặt đơn thứ hai, rồi thử với nhóm đối chứng.
  - 5. Tỷ lệ đặt lại tăng 9 điểm trong một quý (business)
    - Ngầm trong B01, 41% lên 50%, chưa nguồn nào nói làm được.
    - Hỏi stakeholder.
    - Evidence của project có thể đến từ user interview, testing report, ticket hỗ trợ, mã ID cho biết nguồn.

  > Assumption nào trong project của bạn đang chưa kiểm chứng?

- 🎨 Visual hint: TABLE. Bốn hàng, bốn cột, hiện từng hàng theo click; mỗi ô Evidence có hai đến ba dòng, mỗi dòng kèm mã nguồn trong ngoặc; nhãn Kiểm tra có ba kiểu viền (liền, nét đứt, chấm); chú thích mã nguồn ở dưới bảng.
- Ghi chú đồng bộ: slide này thay slide “Cách dùng AI 4: Kiểm tra evidence trong hub” (2026-11-29), vì bước 4 Cross-check đã nằm trong slide Cách dùng AI 3. Cột Type và ba kết quả kiểm tra là cách phân loại của deck, kết quả đã lưu của brief mẫu không ghi loại cho các dòng này `[to confirm]`

---

### NUMBERED · Quick check Assumption
- Kicker: Quick check
- Title: AI lists your assumptions. *Which statements are right?*
- On-slide:
  - A · An assumption is something we believe but cannot yet back with evidence
  - B · If AI quotes the brief word for word, the assumption is proven
  - C · AI playing the user can confirm that an assumption is true
  - D · Test first where importance is high and evidence is weak
  - E · Open each source AI cites and check the quote is there
  - Hiện sau một click: Answer: A, D, E. A quote shows what the brief says, not that it is true. Evidence comes from real people.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Câu hỏi cho lớp: AI vừa đưa bạn một danh sách assumption. Câu nào dưới đây đúng? Có hơn một đáp án, gõ các chữ cái vào chat.
  - Đáp án hiện ở lần click kế tiếp: A, D và E.
    - A đúng: đó là định nghĩa assumption.
    - B sai: quote đúng chỉ cho thấy brief có viết câu đó, chưa cho thấy điều đó đúng.
    - C sai: AI đóng vai user trả lời thì không phải evidence.
    - D đúng: quan trọng cao, evidence yếu thì kiểm trước.
    - E đúng: mở đúng chỗ AI ghi và đối chiếu bằng mắt.

- 🎨 Visual hint: TYPOGRAPHIC. Cùng khuôn với Quick check cuối buổi; khung đáp án hiện sau một click.

---

### DIAGRAM · From assumption to research question
- Kicker: Assumption to question
- Title: Each assumption hides *something we don’t know*
- On-slide:
  - We believe “Customers forget to reorder” → We don’t know yet: What happens between one order and the next
  - We believe “They skip orders because of the time slot” → We don’t know yet: What they do when no slot fits
  - We believe “Price is the main reason” → We don’t know yet: What makes them choose somewhere else
  - What we don’t know yet becomes the research question.
- Ví dụ: có (trên slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đã biết assumption nào rủi ro nhất thì việc tiếp theo là xác định chỗ chúng ta chưa biết.
  - 1. “Khách quên đặt lại”
    - Chúng ta chưa biết từ đơn này đến đơn sau chuyện gì xảy ra.
  - 2. “Khách bỏ đơn vì khung giờ”
    - Chưa biết khi không có khung giờ hợp thì khách làm gì.
  - 3. “Giá là lý do chính”
    - Chưa biết điều gì khiến khách chọn chỗ khác.
  - Ví dụ trên slide thuộc app giao đồ ăn, chưa phải dữ liệu case.

- 🎨 Visual hint: Ba hàng hai cột, mỗi hàng hiện theo click.

---

### COMPARE · What is a research question
- Kicker: Definition
- Title: What is a *research question*?
- On-slide:
  - What we need to learn to know whether an assumption holds.
  - The assumption · We believe: “Customers forget to reorder.”
  - The research question · We need to learn: “What happens between one order and the next?”
  - What we do next · The answer decides: They forget: a reminder may help. Something else: a push won’t fix it.
  - Not “Do you forget to reorder?” A yes or no tells us little about what really happens.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Research question là câu hỏi nêu điều chúng ta cần tìm hiểu để biết một assumption có đúng hay không. Nó hỏi về hành vi và bối cảnh, không hỏi ý kiến đồng ý hay không.
  - Điều chưa biết ở slide trước, viết thành câu hỏi, chính là research question.
  - Đi từ trái sang:
    - Assumption là câu chúng ta đang tin: khách quên đặt lại.
    - Research question hỏi điều cần học: từ đơn này đến đơn sau, chuyện gì xảy ra. Câu hỏi không nhắc chữ “quên”, nên câu trả lời có thể là quên, mà cũng có thể là giá, giờ giao hay đã đặt chỗ khác.
    - Câu trả lời quyết định việc tiếp theo. Khách quên thì nhắc có thể giúp, lý do khác thì gửi push không giải quyết được.
  - Sao không hỏi “Bạn có hay quên đặt lại không?”
    - Câu đó chỉ cho có hoặc không, và người ta dễ gật theo.
  - Research question là câu của team. Câu hỏi phỏng vấn viết sau, từ research question.
  - Câu hỏi cho lớp: Assumption hàng đầu của bạn khiến bạn cần học điều gì?

- 🎨 Visual hint: ba card line-art nối bằng mũi tên, hiện theo click; không card nào tô đậm.

---

### FORMULA · Research question formula
- Kicker: Formula
- Title: Write a *research question*
- On-slide:
  - What do we need to understand about [behaviour, problem, context] to [make a decision]?
  - Example: the assumption “Customers forget to reorder.” becomes the research question “What happens between one order and the next?”
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Công thức có hai chỗ trống: điều cần hiểu (hành vi, vấn đề, bối cảnh) và quyết định mà câu trả lời phục vụ.
  - 1. Assumption
    - “Customers forget to reorder”.
  - 2. Research question
    - Thành câu hỏi: từ đơn này đến đơn sau, chuyện gì xảy ra.
    - Không chứa sẵn đáp án, không trả lời được bằng có hoặc không.
  - Điều cần giữ:
    - Mỗi câu gắn một assumption và một quyết định.

  > Viết assumption hàng đầu của bạn theo công thức này thì câu đó ra sao?

- 🎨 Visual hint: TYPOGRAPHIC. Công thức lớn ở giữa, hai chỗ trống đánh dấu bằng ngoặc vuông; ví dụ bên dưới. Nền tím, chữ trắng, hai card trắng.

---

### COMPARE · Research questions: chưa tốt và viết lại
- Kicker: Example
- Title: Weak and *rewritten*
- On-slide:
  - Type | Weak | Rewritten
  - Yes/no | “Do they drop orders over slots?” | “What makes them give up?”
  - Preference | “Blue or green button?” | “How do they choose a slot?”
  - Hypothetical | “Would you use a change button?” | “What did you do last time?”
  - Fishing | “What do you think of the app?” | “What is hard about picking a slot?”
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Bốn kiểu câu chưa tốt, đều từ assumption về khung giờ giao.
  - 1. Yes/no
    - Chỉ gật hoặc lắc, không biết vì sao. Hỏi khách làm gì.
  - 2. Preference test
    - Nút xanh hay xanh lá không nói gì về bỏ đơn. Hỏi khách dựa vào gì khi chọn.
  - 3. Hypothetical
    - “Có” với tính năng chưa tồn tại không đo được hành vi. Hỏi lần gần nhất họ gặp.
  - 4. Fishing for feedback
    - “Nghĩ gì về app” quá rộng. Hỏi một bước cụ thể.

  > Câu nháp nào của bạn thuộc một trong bốn kiểu này?

- 🎨 Visual hint: TABLE. Bốn hàng, ba cột, hiện từng hàng theo click; cột Chưa tốt chữ xám, cột Viết lại chữ đậm hơn.


---

### TYPOGRAPHIC · AI writes the questions, you check them

- Kicker: Takeaway
- Title: AI writes the questions, *you check them*
- On-slide:
  - Know the format, know good from weak, and trace every interview question back to a research question and an assumption.
  - Interview question → Research question → Assumption
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta vừa xem research question weak và strong. Điều cần mang về cho cả phần này là: dù AI viết câu hỏi, chúng ta vẫn phải biết câu hỏi đúng trông như thế nào thì mới biết AI làm đúng hay sai.
  - 1. Biết cách viết
    - Công thức và bốn kiểu yếu vừa xem là thước đo. AI vẫn hay viết ra những kiểu này, nên đây là chỗ chúng ta cắt và sửa.
  - 2. Biết đi ngược lại
    - Mỗi interview question phải đi ngược về được một research question, và mỗi research question phải đi ngược về được một assumption. Ví dụ, câu “Lần gần nhất bạn cần đổi khung giờ giao, bạn đã làm gì?” thuộc câu hỏi về việc khách làm gì khi đổi khung giờ, và câu đó bắt nguồn từ giả định khách bỏ đơn vì không đổi được khung giờ.
    - Câu nào đi ngược không được thì AI đang tự thêm câu, hoặc chúng ta đã bỏ sót một bước. Ngược lại, assumption quan trọng mà chưa có câu hỏi nào thì AI đã bỏ sót.
  - Chỗ nào đứt thì sửa trước khi đi tiếp sang phỏng vấn.
  - Chỗ này dành cho câu hỏi của bạn về phần Break the brief. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > Lấy một interview question trong danh sách nháp của bạn, nó đi ngược về research question và assumption nào?

---

### IMAGE · A traditional research question board

- Kicker: Example research questions
- Title: A *traditional* research board
- On-slide: ảnh board Miro, phóng gần hết bề ngang
- Credit: Katja @ Urban Farming
- Speaker notes:
  - Trước khi có AI, team viết research question trên board Miro. Đề bài: tương lai của urban farming.
  - 1. Challenge và câu hỏi
    - Đề bài, câu hỏi cần trả lời, giả thuyết muốn kiểm.
  - 2. Evidence và stakeholder
    - Bằng chứng đã có, người liên quan, hướng research tiếp.
  - 3. Framing theo IDEO
    - Viết lại thành design question, kèm bối cảnh và vài giải pháp.

  > Câu hỏi nào trong board đủ cụ thể để đem đi research ngay?

- 🎨 Visual hint: REAL. Board research question làm trên Miro, ảnh chỉ nằm trên deck.

---

### IMAGE · A closer look at the research board

- Kicker: Example research questions
- Title: A closer *look*
- On-slide: ba phần cắt từ board: challenge và bảy câu hỏi, năm giả thuyết, framing theo IDEO
- Credit: Katja @ Urban Farming
- Speaker notes:
  - Phóng to ba phần của board ở slide trước.
  - 1. Challenge và research questions
    - Đề bài đi trước, bên dưới là bảy câu hỏi cần trả lời.
  - 2. Research hypotheses
    - Năm giả thuyết team muốn xác nhận hoặc bác bỏ.
  - 3. Framing theo IDEO
    - Câu hỏi được viết lại thành design question, kèm bối cảnh và năm giải pháp có thể.
  - Câu hỏi cho lớp: trong bảy câu hỏi này, bạn sẽ research câu nào trước?
- 🎨 Visual hint: REAL. Ba ảnh cắt, chỉ nằm trên deck.

---

### PROCESS · Let AI draft the research questions
- Kicker: How to use
- Title: Research questions *with AI*
- On-slide:
  - Give the context: Top 3 assumptions, scope, decisions
  - Let AI draft: One question each, no weak forms
  - You check: One to one, no built-in answer
  - Ví dụ bên phải: “What do customers do when the slot doesn’t fit, and what makes them give up?” Keep · “Do customers drop orders because they can’t change the slot?” Cut: yes/no · “Would they use a change-slot button?” Cut: hypothetical
- Ví dụ: có (khung bên phải)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đến đây chúng ta đã biết research question tốt trông thế nào. Phần soạn nháp có thể nhờ AI.
  - 1. Give the context
    - Đưa ba assumption hàng đầu, scope và quyết định mà mỗi assumption ảnh hưởng tới.
  - 2. Let AI draft
    - Mỗi assumption một câu. Dặn AI không viết kiểu yes/no, sở thích, giả định, và không tự trả lời.
  - 3. You check
    - Mỗi câu gắn với một assumption và một quyết định.
    - Cách hỏi không giả định sẵn điều chúng ta muốn tìm.
    - AI viết nháp, team quyết danh sách cuối.
  - Ví dụ bên phải:
    - Câu đầu giữ lại vì hỏi về việc khách làm.
    - Câu hai chỉ cho có hoặc không. Câu ba hỏi chuyện chưa xảy ra.
  - Prompt đầy đủ để copy
    - Here are our top 3 assumptions, the scope and the decision each one affects: [paste]
    - For each, write one research question: what we need to learn about behaviour, problem or context to make that decision.
    - No yes/no, preference or hypothetical questions. Do not answer them.
    - Return a table: Assumption | Research question | Decision.

  > Trong prompt của bạn, ô “decision” sẽ ghi gì?

- 🎨 Visual hint: Cùng khuôn slide “Planning with AI”: ba card bước bên trái hiện theo click, khung ví dụ bên phải.

---

### TABLE · Three assumptions, three research questions
- Kicker: Output
- Title: Three assumptions, *three questions*
- On-slide:
  - Assumption | Research question | Decision
  - Can’t change the slot | What do they do to move it? | Build change-slot?
  - Price drives churn | Where does price sit? | Which problem to fix first
  - A day-7 reminder works | When do they reorder? | Which day to send
  - This list feeds the research plan.
- Ví dụ: có (Delivery App)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đầu ra của Break the brief: mỗi assumption có một research question và một quyết định.
  - 1. Đổi khung giờ
    - Khách làm gì, nghĩ gì. Quyết định có làm luồng đổi khung giờ không.
  - 2. Giá
    - Giá đứng ở đâu trong các lý do. Quyết định sửa gì trước.
  - 3. Thời điểm đặt lại
    - Khách quay lại lúc nào. Quyết định ngày gửi nhắc. Xem analytics, không cần phỏng vấn.
    - Đây là đầu vào của research plan: mỗi câu chọn một nguồn và một cách trả lời.
  - Nguyên văn ba dòng
    - “Customers abandon orders because they can’t change the delivery slot.” → “What do customers do and think when they need to move a delivery slot?”
    - “Price is the main reason customers leave.” → “Where does price sit in why they don’t order again?”
    - “A day-7 reminder brings customers back.” → “When do customers order again?”

  > Câu nào bạn nghĩ không cần phỏng vấn?

- 🎨 Visual hint: TABLE trong khung chat UI: tin nhắn yêu cầu ở trên, bảng ba hàng là câu trả lời, hiện theo click.

---

## 4. Research plan

---

### DIAGRAM · Recap: Break the brief
- Kicker: Recap · Break the brief
- Title: From a brief to *research questions*
- On-slide:
  - Rewrite as a problem, challenge the scope.
  - Check assumptions, test the risky ones.
  - Turn the top ones into questions.
  - Your turn · type it in chat: Which assumption would hurt most if wrong?
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Dừng lại trước khi sang Research plan. Ba ý của Break the brief.
  - 1. Viết lại brief
    - Thành vấn đề, rồi nhờ AI phản biện scope trước khi nhận.
  - 2. Assumption
    - Liệt kê, đối chiếu với cái đã có, kiểm trước cái quan trọng mà evidence yếu.
    - Project cũ xem context library trước, project mới thì chưa có gì để đối chiếu.
  - 3. Research question
    - Assumption hàng đầu thành câu hỏi, là đầu vào phần tiếp theo.

  > Assumption nào trong project của bạn sai thì thiệt hại nhất?

- 🎨 Visual hint: Ba thẻ ý chính và một thẻ “Your turn”, cùng khuôn slide recap của Research plan.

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
  - Đã có research question. Trước khi hẹn ai, lập research plan cho cả giai đoạn Discover.
    - Mỗi câu hỏi chọn cách trả lời riêng. Phỏng vấn chỉ là một cách, không phải mặc định.
  - Vì sao nên có plan:
    - Biết project hay task nên dùng method nào.
    - AI lập kế hoạch tốt hơn.
    - Khi research, AI dựa vào plan để nhắc bước tiếp theo.

  > Mọi người đã từng viết research plan chưa?

- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### TABLE · Match the question to a source
- Kicker: Pick the source
- Title: Match the question *to a source*
- On-slide:
  - Check first: Team knowledge → context library · Market → desk research · Limits → stakeholders
  - What people say | What people do | Why | How many
  - Interview: Why, in context. Not: how many
  - Observation: Actions, in context. Not: how many
  - Analytics: What, how often. Not: why
  - Survey: How many agree. Not: the unknown
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ba research question hỏi ba loại điều khác nhau, nên nguồn trả lời cũng khác.
    - Team đã biết gì: context library, rẻ nhất.
    - Ngành và đối thủ làm gì: desk research, competitor analysis.
    - User đang làm gì, mức nào: analytics, log, ticket.
    - Vì sao, bối cảnh nào: interview, observation.
    - Bao nhiêu người: survey, khi đã biết cần hỏi gì.
    - Giới hạn, ai quyết: stakeholder.
  - Chốt:
    - Sơ đồ là tổng hợp của khoá, dựa trên hai trục của NN/g: nói và làm, vì sao và bao nhiêu.

  > Câu nào đang đem đi phỏng vấn mà analytics đã trả lời được?

- 🎨 Visual hint: DIAGRAM. Bản đồ hai trục (say / do, why / how many) gồm Interview, Observation, Survey, Analytics; cột trái là ba nguồn xem trước hoặc hỏi.

---

### IMAGE · A traditional project timeline

- Kicker: Example project plan
- Title: A *traditional* project timeline
- On-slide: ảnh board bốn tháng và ba ý bên dưới
  - Activities: grouped into Discovery, Define and Solution Discovery
  - Timeline: Done or a due date, with the time between steps
  - Assignee and task: who owns each activity and what they do
- Speaker notes:
  - Cách truyền thống: kế hoạch bốn tháng, từ tháng 3 tới tháng 7, trên một board.
  - 1. Activities
    - Ba giai đoạn: Discovery, Define, Solution Discovery.
  - 2. Timeline
    - Mỗi việc ghi Done hoặc ngày cần xong, giữa hai mốc ghi khoảng thời gian.
  - 3. Assignee và task
    - Mỗi việc có người phụ trách, một số ghi thêm task.

  > Nhìn board, việc nào bạn biết ngay ai làm và khi nào xong?

- 🎨 Visual hint: REAL. Board kế hoạch dự án, ảnh chỉ nằm trên deck.

---

### PROCESS · Three ways to use AI on the plan
- Kicker: Three ways to use AI
- Title: AI drafts the options, *you choose*
- On-slide:
  - 01 · What do we know? AI: cites sources. You: open every ID
  - 02 · Method per question. AI: offers two. You: choose one
  - 03 · Challenge the plan. AI: flags useless rows. You: cut them
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ba cách dùng AI khi lập research plan, đi từ trái sang phải. Làn trên là việc AI làm, làn dưới là việc chúng ta làm.
  - 1. Đã có gì rồi
    - AI đối chiếu từng research question với context library, kèm ID nguồn và quote. Chỗ thiếu ghi “chưa có nguồn”.
    - Chúng ta mở từng ID để kiểm.
  - 2. Chọn method
    - AI đề xuất hai method khác loại, nói mỗi cái không trả lời được gì.
    - Chúng ta chọn một và ước lượng công sức.
  - 3. Phản biện plan
    - AI tìm dòng mà kết quả nào cũng ra cùng một quyết định.
    - Chúng ta cắt dòng, xếp thứ tự, thống nhất với stakeholder.

  > Cách nào giúp bạn tiết kiệm nhiều nhất?

- 🎨 Visual hint: DIAGRAM. Đen trắng. Ba cột đi từ trái sang phải, nối bằng mũi tên; hai làn “AI does” và “You do” cắt ngang ba cột; hiện từng cột theo click.

---

### SPLIT · Prompt to pick a method
- Kicker: How to use AI
- Title: Plan research *with your timeline*
- On-slide:
  - Bên trái, bốn bước hiện theo click: Give context (Brief, scope and what you know) · Add your timeline (Phases, decision date, who has time) · Ask one question (Not “write a research plan”) · Choose the method (Watch the interview default)
  - Bên phải, khung prompt:
  - Our research question: [paste]
  - Our project timeline: [phases, decision date, release date, who has time]
  - Propose two different methods that fit this timeline: what each answers, what it can’t, data or people needed, effort.
  - At least one is not an interview. Say what won’t be done before the decision date.
  - Nhãn dưới khung: Example: research plan prompt
- Ví dụ: có (prompt trên slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là cách dùng thứ hai: đưa từng research question vào, không nhờ AI viết cả plan.
  - Thói quen nên có: cho AI biết timeline của product và project. Có ngày chốt quyết định thì AI mới đề xuất method vừa thời gian.
    - 1. Context: brief, scope, những gì library đã có.
    - 2. Timeline: các giai đoạn, ngày chốt quyết định, ngày release, ai có thời gian.
    - 3. Hỏi từng research question. Prompt chung chung thường ra bản theo khuôn.
    - 4. Tự chọn method. AI hay gợi ý phỏng vấn cả khi câu hỏi cần dữ liệu hành vi. NN/g ghi nhận điều này từ kinh nghiệm của tác giả, không phải từ nghiên cứu đo lường.
  - Prompt đầy đủ để copy: theo slide, thêm “Do not suggest running both.”

  > Trong project của bạn, mốc nào làm một method trở nên không kịp?

- 🎨 Visual hint: Ô chat (khung trắng bo góc, hàng icon bên dưới) ở bên trái, bốn dòng cách làm ngăn bằng đường kẻ ở bên phải.

---

### IMAGE · A project timeline example
- Kicker: Example project timeline · Discovery stage
- Title: None (ảnh gần full bleed, nhãn nhỏ ở góc dưới)
- On-slide:
  - Hình: bảng timeline giai đoạn Discovery của một project: các method, ngày dự kiến, ngày bắt đầu, status
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cột Effort and date gom lại thành timeline cho cả project. Ví dụ từ một project thật.
  - 1. Goal của giai đoạn
    - Một câu: cần biết gì trước khi định nghĩa bất cứ điều gì.
  - 2. Các method
    - Mỗi dòng một method: desk research, Lean UX Canvas, competitor analysis, phỏng vấn chuyên gia, khảo sát.
  - 3. Planned, Started, Done, Status
    - Planned đặt trước, ngày bắt đầu và xong ghi khi làm.
    - Có việc chạy song song, như 1.4 và 1.5.
  - 4. Phần bên dưới
    - Chi tiết từng method, ví dụ checklist của 1.1 Desk research.
    - Business đã ấn định thời hạn thì ghi là constraint trong scope.

  > Discovery của bạn cần bao nhiêu tuần, việc nào chạy song song được?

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
  - Nếu chỉ đánh giá trải nghiệm một sản phẩm đang có thì plan trông thế nào? Plan thật cho case study app giao đồ ăn, còn là bản nháp.
  - 1. Scope hẹp hơn
    - Chỉ Evaluate experience: chụp app, user flow, task analysis, heuristic evaluation, cognitive walkthrough, usability test.
    - Không tìm vấn đề từ đầu, không thiết kế giải pháp mới.
  - 2. Cách đọc bảng
    - Mỗi dòng một phase, có ngày bắt đầu, kết thúc, status.
    - Phase 2 là viết research plan, tức research plan nằm trong plan của project.
  - 3. Việc song song
    - Phase 9 và 10 gối lên các phase khác, vừa research vừa viết.

  > Việc của bạn là cả vòng, hay chỉ một đoạn như thế này?

- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; nhãn nhỏ ở góc dưới; chữ trong ảnh giữ nguyên tiếng Anh. Ảnh: assets/project-timeline-evaluate-example.png. Nguồn: https://vannguyen2910.github.io/ai-design-workflow-template/project/food-deliver-app-public/index.html#/submission-timeline (chụp 2026-12-11, chỉ giữ cột Phase, Start, End, Status).

---

### IMAGE · Example: A smaller plan evaluate only

- Kicker: Example · Research plan
- Title: A smaller plan *evaluate only*
- On-slide: Hình: A submission timeline with phases, start, end and status
- Speaker notes:
  - Ví dụ nhỏ hơn: project chỉ đánh giá trải nghiệm đang có.
    - Chỉ cần phase, ngày bắt đầu, ngày kết thúc, status.

  > Project của bạn gần với ví dụ nào hơn?

- 🎨 Visual hint: REAL. Một ảnh lớn dưới tiêu đề. Ảnh: `assets/project-timeline-evaluate-example.png`.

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

### DIAGRAM · From problem to research plan
- Kicker: System map · Uber PRD
- Title: From problem to *research plan*
- On-slide:
  - Problem · From the PRD · Riders skip rating: they can’t remember the driver
  - Assumption · What must be true? · A ride descriptor helps them remember
  - Research question · What must we learn? · What do they remember when asked to rate?
  - Research plan · How do we find out? · Interview riders who pressed Skip
  - Mũi tên quay lại: The answer goes back to the assumption: keep, change or drop it.
- Ví dụ: có (chính là slide này)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là cả chuỗi trên một hình, đi bằng PRD Uber ở đầu buổi.
  - 1. Problem
    - Lấy từ PRD, mục Context: khách bỏ qua chấm điểm vì không nhớ tài xế.
    - Outcome phía sau vấn đề này: thêm 5% khách chấm điểm tài xế.
  - 2. Assumption
    - Điều gì phải đúng thì giải pháp mới chạy: dòng mô tả chuyến đi giúp khách nhớ lại.
  - 3. Research question
    - Điều chúng ta cần biết: lúc được hỏi, khách còn nhớ gì về chuyến đi.
  - 4. Research plan
    - Phỏng vấn khách vừa bấm Skip, hỏi họ nhớ gì và vì sao bỏ qua.
    - Phỏng vấn cho biết lý do, chưa cho biết dòng mô tả có tăng được 5% không. Muốn biết phải thử có nhóm đối chứng.
  - Mũi tên quay lại: có câu trả lời thì cập nhật assumption, giữ, sửa hoặc bỏ.

  > Vấn đề trong brief của bạn đang dựa trên assumption nào?

- 🎨 Visual hint: DIAGRAM. Bốn ô ngang, mũi tên nối, hiện từng ô theo click; mũi tên quay lại hiện cuối.

---

### RECAP · Research plan
- Kicker: Recap · Research plan
- Title: One question,\n*one way to answer it*
- On-slide:
  - Interview is only one option. Dòng phụ: Also: analytics and logs · support tickets · survey · desk research
  - AI drafts, you choose.
  - Roll the plan into a timeline.
  - Khung dưới (tím nhạt): Your turn · type it in chat · Which question needs no interview?
- Ví dụ: None.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Dừng lại trước khi sang Understand our users. Ba ý của Research plan.
  - 1. Mỗi câu một cách trả lời
    - Phỏng vấn chỉ là một lựa chọn, không phải mặc định.
    - Còn analytics và log, ticket support, survey, desk research. Chọn method theo câu hỏi.
  - 2. AI soạn, chúng ta quyết
    - AI đưa phương án và phản biện, chúng ta chọn method, cắt dòng.
  - 3. Timeline
    - Gom plan thành timeline để cả nhóm thấy thứ tự và trạng thái.

  > Câu nào trong plan của bạn trả lời được mà không cần phỏng vấn?

- 🎨 Visual hint: LIST. Nền trắng. Ba hàng khung viền ink, mỗi hàng một icon line-art bên trái, hiện mỗi click một hàng; khung Your turn tô tím nhạt ở dưới hiện cuối.

---

## 5. Understand our users

---

### SECTION DIVIDER · Understand our users
- Num: 04
- Kicker: Part four
- Title: Understand\n*our users*
- On-slide:
  - Sub: From research question to interview
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phần Understand our users đi từ research question đến cuộc phỏng vấn. Mỗi interview question phải xuất phát từ một research question.
    - Tách một research question thành câu hỏi phỏng vấn.
    - Lên interview plan và script với AI, AI làm gì và chúng ta kiểm gì.
    - Quy tắc dữ liệu trước khi đưa transcript cho AI.
    - Nền tảng phỏng vấn nằm ở Appendix, lớp cần ôn thì mở.

  > Đã ai từng phỏng vấn người dùng chưa?

- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### PROCESS · From research question to interview questions
- Kicker: From plan to guide
- Title: From research question to *interview questions*
- On-slide:
  - Research question: “What do they do when they need to move a slot?”
  - “Tell me about the last time you changed a delivery time.” (a story)
  - “What did you do then?” (actions)
  - “What happened next?” (outcome)
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là ví dụ cho bước tách vừa nói, với research question: khách làm gì, nghĩ gì khi cần dời khung giờ giao.
  - 1. “Tell me about the last time you wanted to change a delivery time”
    - Câu mở, mời kể chuyện cụ thể.
  - 2. “What did you do then?”
    - Đào vào hành động. Điều họ làm quan trọng hơn điều họ nói sẽ làm.
  - 3. “What happened next?”
    - Đào vào kết quả và cảm giác, ghi cả chỗ họ im lặng.
    - Hỏi về quá khứ thật. “Bạn có muốn đổi giờ giao dễ hơn không?” chỉ nhận câu trả lời lịch sự.
  - Research question đầy đủ
    - “What do customers do and think when they need to move a delivery slot?”

  > Câu phỏng vấn gần nhất của bạn hỏi về chuyện đã xảy ra hay chuyện sẽ làm?

- 🎨 Visual hint: SCHEMATIC. Hàng card nối nhau bằng mũi tên; card cuối tô purple.

---

### IMAGE · A traditional research plan
- Kicker: Example research plan
- Title: A *traditional* research plan
- On-slide:
  - Bốn card ảnh: 1 · Timeline and tasks; 2 · Participant list (thông tin cá nhân làm mờ); 3 · Assumptions and how to test; 4 · User test flow
  - Nhãn: Credit: Winnie Nguyen
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi dùng AI, research plan là một board gom mọi thứ. Đây là plan thật từ một project đã làm.
  - 1. Timeline and tasks
    - Mốc release và việc cần làm, từ tuyển người tới tổng hợp.
  - 2. Participant list
    - Ai được mời, nguồn nào, đã liên hệ và phỏng vấn chưa. Thông tin cá nhân đã làm mờ.
  - 3. Assumptions and how to test
    - Mỗi assumption kèm cách kiểm: usability testing hoặc qualitative discovery.
  - 4. User test flow
    - Tình huống, task, bước mong đợi, câu hỏi từng bước.
    - Mục tiêu: hiểu content curation giúp đạt outcome thế nào. Plan của bạn không cần to vậy.

  > Plan của bạn đang thiếu phần nào?

---

### PROCESS · Plan with AI
- Kicker: How to
- Title: Planning *with AI*
- On-slide:
  - Interview plan: AI drafts goal, profile, screener
  - Interview questions: AI drafts 8 to 10, you cut half
  - Interview script: AI drafts, you trial-run
  - Ví dụ bên phải: “Tell me about the last time you changed a slot.” Keep · “Aren’t slots too rigid?” Cut: leading
- Ví dụ: có (khung bên phải)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi đi phỏng vấn, chuẩn bị plan và script với AI.
  - 1. Interview plan
    - AI gợi ý goal, profile người tham gia, câu hỏi lọc.
    - Bạn quyết goal, vì chỉ bạn biết team cần quyết định gì.
  - 2. Interview questions
    - AI soạn 8 đến 10 câu mở từ một research question.
    - Bạn cắt ít nhất một nửa, sửa câu dẫn dắt.
  - 3. Interview script
    - Lời mở, câu hỏi, nhánh follow-up “nếu user nói X thì hỏi Y”, lời kết.
    - Bạn chạy thử một lượt.
    - (Tùy chọn) AI dựng trang nhỏ từ script: câu hỏi, ô ghi chú, timer.
  - Ví dụ bên phải:
    - Thuộc research question “why do users move their delivery slot after ordering?”. Câu hai gợi sẵn đáp án nên cắt.
    - “Tell me about the last time you changed a slot.” giữ lại. “Aren’t slots too rigid?” cắt vì gợi sẵn đáp án.
    - Khi cắt, sửa luôn câu dẫn dắt, ví dụ thành “What happened just before you changed it?”.
    - AI chỉ ra bản nháp, chúng ta vẫn là moderator.

  > Bước nào bạn đang làm tay lâu nhất?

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
  - Ví dụ một interview plan cho phỏng vấn mentor.
  - 1. Who to interview
    - Ai sẽ được phỏng vấn.
  - 2. Bảng Dimension, Aim, Why
    - Tìm hiểu khía cạnh nào, mục đích gì, vì sao.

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
  - Ví dụ cho bước ba: một interview script.
    - Lời mở đầu.
    - Ghi chú cho moderator.
    - Phần A và B với câu hỏi và probe.

- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; nhãn nhỏ ở góc dưới. Ảnh: assets/interview-script-example.png.

---

### MILESTONE · Discussion: Đưa gì cho AI
- Title: What goes to AI?
- On-slide:
  - Sub: The user interviews are done. What will we give AI?
- Kiểu thảo luận: Câu hỏi mở
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Giả sử đã phỏng vấn xong. Bạn gõ vào chat hoặc bật mic.
  - Câu trả lời hay gặp:
    - Recording hoặc transcript.
    - Ghi chú trong buổi.
    - Research question và interview guide, để AI biết chúng ta đang tìm gì.
    - Slide sau xem recording và transcript.

  > Phỏng vấn xong, chúng ta sẽ đưa gì cho AI?

- 🎨 Visual hint: Nền tím như slide Activity; line-art trắng hai người đang trò chuyện, hai bong bóng có ký hiệu theo nội dung; tiêu đề lớn và một câu căn giữa.

---

### DIAGRAM · Recording and transcript
- Kicker: Outcome
- Title: Recording and *transcript*
- On-slide:
  - The raw material for every later step.
  - Session | Context it gives | With AI
  - User interview | What people say | Pulls quotes
  - User testing | What people do | Flags friction
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Output của các session với user là recording và transcript. Ở đây chỉ nói hai loại session.
  - 1. User interview
    - Người dùng nói gì: mục tiêu, thói quen, điều khó chịu. AI trích quote làm evidence.
  - 2. User testing
    - Người dùng làm gì: chần chừ, kẹt, bỏ cuộc ở đâu. AI trích quote và lúc gặp khó.
    - Cột With AI là suy luận của khoá, chưa đo.
    - Họp leader, all-hands, business và design meeting vẫn nên ghi, nhưng thuộc context library.
  - Vì sao ghi âm, không chỉ ghi chép:
    - Recording giữ nguyên lời, ghi chép chỉ giữ phần chúng ta nhớ.
    - Moderator tập trung nghe, chỉ ghi mốc kèm thời điểm.
    - Mỗi transcript cần ngày, nguồn, người tham gia thì mới dùng lại được.
  - Giới hạn và pháp lý:
    - AI phiên âm vẫn sai khi nói chồng, giọng nặng, thuật ngữ, có thể gán nhầm người. Vì vậy Ingest có bước làm sạch và kiểm bằng chương trình.
    - Có nơi cần một bên đồng ý, có nơi cần tất cả. Nhận diện giọng có thể thu dữ liệu sinh trắc.
    - Lớp xin đồng ý rõ ràng trước khi ghi. Đây là thông tin chung, không phải tư vấn pháp lý.

  > Bản ghi buổi phỏng vấn hoặc test gần nhất của bạn đang nằm ở đâu?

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
  - Recording và transcript thật từ các buổi mentoring, đã che tên học viên.
  - 1. Recording: audio and video files
    - Folder file audio và video, có ngay sau buổi.
  - 2. Transcript: markdown file with date and source
    - Đầu file ghi tiêu đề, buổi, ngày, nguồn.
    - Ghi chú chữ nào máy nghe nhầm, nhãn người nói gộp lại thế nào.
    - Cùng folder transcripts, đặt tên theo số buổi và ngày.

  > Transcript của chúng ta nằm ở đâu, sáu tháng sau có tìm lại được không?

- 🎨 Visual hint: IMAGE. Ảnh folder ghi hình bên trái, ảnh transcript lớn hơn bên phải; mỗi click hiện một ảnh.

---

### NUMBERED · Data rules before AI
- Kicker: Before giving it to AI
- Title: Rules for user *data*
- On-slide:
  - 01 · Consent, including AI use. No? Stop here.
  - 02 · Anonymise on your machine → AI sees P1, P2 only
  - 03 · Keep real names outside the project
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phỏng vấn xong rất muốn dán ngay cho AI. Trước đó trả lời ba câu.
  - 1. What did the participant agree to?
    - Đã đồng ý gì, kể cả việc dùng AI xử lý dữ liệu.
    - Lúc xin phép chưa nói đến AI thì dừng ở đây.
  - 2. Anonymised on your own machine?
    - Đổi tên thành P1, P2 ngay trên máy.
    - Không đưa tên, số điện thoại, địa chỉ cho AI.
  - 3. Where does the original with real names live?
    - Mặc định ngoài folder project, chỗ AI không đọc được.
    - Chỉ để trong root folder khi công ty cho phép công cụ xử lý dữ liệu chưa ẩn danh, vì công cụ AI coding và agent đọc cả folder. Chưa chắc thì để ngoài.
  - 4. Rule
    - Tự ẩn danh trên máy, không nhờ AI, vì vậy là AI đã đọc dữ liệu gốc.
    - Dùng công cụ AI đã chọn ở Lesson 1. Chưa chắc thì hỏi lead.

- 🎨 Visual hint: DIAGRAM. Nền trắng. Luồng ba ô: đồng ý → ẩn danh trên máy → AI; bản gốc tên thật ở ô viền đứt bên dưới; cả sơ đồ canh giữa.

---

### RECAP · Understand our users
- Kicker: Recap · Understand our users
- Title: From research question\n*to interview*
- On-slide:
  - Every question traces to an assumption.
  - AI drafts, you moderate.
  - Check consent, hide names.
  - Khung dưới (tím nhạt): Your turn · type it in chat · Which question can’t you trace?
- Ví dụ: None.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Dừng trước khi sang quiz cuối buổi. Transcript sẽ ingest ở buổi Chủ nhật. Ba ý của Understand our users.
  - 1. Câu hỏi có gốc
    - Mỗi interview question đi ngược về được research question và assumption.
  - 2. AI soạn, chúng ta kiểm
    - Plan, câu hỏi, script. Chúng ta chạy thử và giữ vai moderator.
  - 3. Dữ liệu
    - Recording và transcript là nguyên liệu cho mọi bước sau. Kiểm sự đồng ý và ẩn danh trên máy trước khi đưa AI.

  > Interview question nào của bạn chưa đi ngược về được research question?

- 🎨 Visual hint: LIST. Nền trắng. Ba hàng khung viền ink, mỗi hàng một icon line-art bên trái, hiện mỗi click một hàng; khung Your turn tô tím nhạt ở dưới hiện cuối.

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
  - Đây là năm thứ chúng ta mang từ tuần 2 vào hub, và chúng là đầu vào của chuỗi việc ở nhà.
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
  - Lesson 5 bắt đầu từ các file này, và phần đi từ transcript sạch đến evidence notes và insight (synthesis) sẽ học ở đó.

  > trước Lesson 5, bạn muốn file nào trong hub của mình đầy đủ nhất?
- 🎨 Visual hint: SCHEMATIC. Năm card cùng chiều ngang và cùng kiểu, không card nào được nhấn.

---

### MILESTONE · Quick check cuối buổi
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ôn lại buổi học bằng một câu hỏi, không chấm điểm.
    - Mỗi người gõ đáp án vào chat.

- 🎨 Visual hint: Nền tím; line-art trắng hai người đang trò chuyện phía trên tiêu đề.

---

### NUMBERED · Quick check Discover
- Kicker: Quick check
- Title: In Discover, which tasks *should go to AI?*
- On-slide:
  - A · Find assumptions hidden in the brief and meeting notes
  - B · Answer interview questions as if it were your user
  - C · Suggest two ways to answer a research question
  - D · Fill in deadlines and limits nobody has written down
  - E · Check each assumption against the transcripts and data in the hub
  - Hiện sau một click: Answer: A, C, E. B needs real users. D needs real documents.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Câu hỏi cho lớp (2 phút): Trong Discover, bạn sẽ giao cho AI những việc nào? Có hơn một đáp án đúng, gõ các chữ cái vào chat.
  - Đáp án hiện ở lần click kế tiếp: A, C và E.
    - A, C, E: AI làm trên brief, ghi chú họp, transcript và data chúng ta đưa vào, nên mở nguồn kiểm lại được.
    - B sai: câu AI trả lời khi đóng vai user không phải evidence.
    - D sai: deadline và giới hạn chưa ai ghi ra thì AI chỉ đoán một câu nghe hợp lý. Chúng ta hỏi người biết.
  - Chốt lại
    - AI chỉ làm tốt trên tài liệu chúng ta đưa vào. Muốn hiểu user thì vẫn phải hỏi người thật.

- 🎨 Visual hint: TYPOGRAPHIC. Năm lựa chọn chữ cái tím, ngăn bằng đường kẻ mảnh; khung đáp án ở dưới hiện sau một click.

---

### Q&A · Q&A
- Title: Q&A
- On-slide:
  - What would you like to ask about: Break the brief · Real user interviews
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Năm phút Q&A. Slide tiếp theo là homework. Nếu lớp im lặng thì gợi theo hai nhóm.
  - 1. Break the brief
    - Không gặp được business thì scope viết thế nào? Ghi outcome, metric là assumed, nêu người cần xác nhận.
  - 2. Real user interviews
    - Chưa tiếp cận được user thật? Dùng project mẫu app giao đồ ăn, phỏng vấn thử một bạn cùng lớp.
    - Người trả lời nói chung chung? Hỏi về lần gần nhất họ làm việc đó.
    - Câu quá riêng thì hẹn buổi practice.

  > Trước khi làm ở nhà, bạn muốn hỏi gì về project của bạn?

- 🎨 Visual hint: TWO CARDS. Nửa tím chữ trắng với tiêu đề Q&A, và các card chủ đề cần hỏi.

---

### PRACTICE · Get ready for Sunday
- Kicker: Homework · due Saturday 19/12, 20:00
- Title: Get ready for Sunday
- On-slide:
  - Context library (Homework): add your project files, anonymised
  - Break the brief (Homework): scope, assumption map, research questions
  - Research plan (Homework): one method per question, timeline, draft questions
  - User interview (Homework): interview one person. Ask to record
  - Finished work goes on your hub
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Bốn việc làm ở nhà, nộp trước 20:00 thứ 7 19/12.
  - 1. Context library (Homework)
    - Đưa tài liệu project vào, mỗi nguồn một file, ẩn danh trước, ghi nguồn.
  - 2. Break the brief (Homework)
    - Viết scope, lập assumption map, đối chiếu với library.
    - Chọn ba assumption đầu, viết thành research question.
  - 3. Research plan and interview prep (Homework)
    - Mỗi research question: method và quyết định mà câu trả lời phục vụ.
    - Thêm effort, ngày dự kiến, status, gom thành timeline.
    - Viết nháp câu hỏi phỏng vấn cho việc thứ tư.
  - 4. User interview (Homework)
    - Phỏng vấn thử một người, xin phép ghi âm, giữ transcript gốc.
    - Chưa hẹn được thì phỏng vấn bạn cùng lớp, ghi rõ là buổi tập. Insight đó còn là assumption.
    - Nháp để file .md cũng được. Bản xong đưa lên hub cho stakeholder xem.
    - Chủ nhật xem lại buổi phỏng vấn và học ingest transcript.

  > Trong bốn việc, việc nào bạn thấy khó nhất?

- 🎨 Visual hint: FOUR CARDS. Bốn card viền ink cùng cấp, mỗi card một nhãn pill Homework, dưới có một dòng nhắc việc trên lớp Chủ nhật.

---

### IMAGE · Example: Finished work on the hub

- Kicker: Example · Showcase on the hub
- Title: Finished work, *on the hub*
- On-slide: Hình: The hub Work page with five Discover documents and their status
- Speaker notes:
    - Đây là trang Work của Travel Buddy, lọc theo Discover.
    - Stakeholder thấy từng tài liệu, tóm tắt, trạng thái nháp hay đã kiểm chứng.

  > Stakeholder của bạn cần xem tài liệu nào đầu tiên?

- 🎨 Visual hint: REAL. Một ảnh lớn dưới tiêu đề. Ảnh: `assets/example-hub-work.webp`.

---

### IMAGE · Example: One file per source

- Kicker: Example · Context library
- Title: One file *per source*
- On-slide: Hình: A research file and the folder tree of a context library
- Speaker notes:
  - Ví dụ cho card Context library: mỗi nguồn một file, đặt tên để mở đúng file khi cần.
    - Trong file có ngày, phạm vi, mã nguồn nên người khác kiểm lại được.

  > Tài liệu đầu tiên bạn đưa vào library là gì?

- 🎨 Visual hint: REAL. Một ảnh lớn dưới tiêu đề. Ảnh: `assets/example-context-library.webp`.

---

### IMAGE · Example: Thirteen assumptions each with a test

- Kicker: Example · Break the brief
- Title: Thirteen assumptions *each with a test*
- On-slide: Hình: An assumption list with group, importance, evidence, source of score and test method
- Speaker notes:
  - Ví dụ dài hơn, từ project nền tảng mentoring.
    - Cột cuối ghi cách test từng assumption, nên đi thẳng sang research plan.

  > Dòng nào quan trọng cao mà evidence thấp nhất?

- 🎨 Visual hint: REAL. Một ảnh lớn dưới tiêu đề. Ảnh: `assets/example-assumption-test-methods.png`.

---

### IMAGE · Example: An assumption map on the hub

- Kicker: Example · Showcase on the hub
- Title: An assumption map *stakeholders can read*
- On-slide: Hình: The assumption map as a table on the hub
- Speaker notes:
  - Mở Assumptions map, stakeholder đọc được:
    - Từng điều team đang tin.
    - Điểm quan trọng, điểm evidence, nguồn.
    - Nên không cần hỏi lại vì sao chọn câu đó để research.

  > Nếu stakeholder chỉ đọc bảng này, họ sẽ hỏi bạn điều gì?

- 🎨 Visual hint: REAL. Một ảnh lớn dưới tiêu đề. Ảnh: `assets/example-hub-assumptions.webp`.

---

### IMAGE · Example: Who to interview and why

- Kicker: Example · Research plan
- Title: Who to interview *and why*
- On-slide: Hình: An interview plan with target participants linked to research questions
- Speaker notes:
  - Kế hoạch phỏng vấn mentor:
    - Cần gặp ai, bao nhiêu người.
    - Mỗi tiêu chí phục vụ research question nào.
    - Tài liệu đang là Draft, ghi rõ ngay đầu trang.

  > Bạn sẽ không mời ai phỏng vấn, và vì sao?

- 🎨 Visual hint: REAL. Một ảnh lớn dưới tiêu đề. Ảnh: `assets/research-plan-example.png`.

---

### IMAGE · Example: Methods, dates and status

- Kicker: Example · Research plan
- Title: Methods, dates *and status*
- On-slide: Hình: A project timeline with methods, planned dates, start dates and status
- Speaker notes:
  - Mỗi dòng là một method, có ngày dự kiến, ngày bắt đầu, ngày xong và status.
    - Bài của bạn nhỏ hơn cũng được, miễn mỗi research question có method và quyết định đi kèm.

  > Method nào trong plan của bạn làm được mà không cần hẹn ai?

- 🎨 Visual hint: REAL. Một ảnh lớn dưới tiêu đề. Ảnh: `assets/project-timeline-example.png`.

---

### IMAGE · Example: A script before the call

- Kicker: Example · Interview prep
- Title: A script *before the call*
- On-slide: Hình: An interview script with opening, consent and grouped questions
- Speaker notes:
  - Script mở đầu bằng consent, rồi đến các nhóm câu hỏi.

  > Câu nào trong nháp của bạn đang gợi sẵn câu trả lời?

- 🎨 Visual hint: REAL. Một ảnh lớn dưới tiêu đề. Ảnh: `assets/interview-script-example.png`.

### END · Takeaway
- Kicker: Takeaway
- Title: Check the brief, plan the research, trace everything to its source.
- On-slide:
  - Sign: Winnie Nguyen
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ba điều mang về:
    - Kiểm tra brief trước khi nhận.
    - Mỗi research question một cách trả lời riêng.
    - Mọi thứ đều tìm lại được nguồn.
  - Nhắc lại homework. Chủ nhật xem lại buổi phỏng vấn thử, ingest data và đặt chuẩn cho AI.
    - AI soạn nháp, bạn kiểm tra rồi quyết định.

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
  - Phụ lục nằm ngoài 90 phút, dùng khi còn thời gian hoặc lớp hỏi thêm.
    - AI làm được gì ở Discover.
    - Competitor analysis, ví dụ từ Travel Buddy.
    - Scope: bản file markdown và ba mức access.
    - Nền tảng phỏng vấn: bốn cách tìm hiểu user, user interview, research plan, thói quen, avoid và probe, chạy thử.

- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### NUMBERED · Cách dùng AI 2: challenge the scope
- Trạng thái deck: nằm trong Appendix và để ẩn (Winnie comment 2026-12-14: skip và chuyển vào appendix).
- Kicker: AI use 2
- Title: Challenge\n*the scope*
- On-slide:
  - AI challenges | Ask real people
  - “New customer” is undefined | Who counts as new?
  - No one confirmed the scope | Who else must agree?
  - The cancel guardrail can be gamed | Happy, or can’t find cancel?
  - AI plays the critic. Real people answer.
- Ví dụ: có (scope mẫu của Delivery App)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - AI đóng vai người phản biện, không đóng vai PO. Mỗi chỗ scope có thể sai, AI nêu: ai phản đối, dấu hiệu sớm, một câu để hỏi người thật. Trên scope mẫu có ba chỗ.
  - 1. “New customer” chưa có định nghĩa
    - Hỏi: khi nói new customer, anh chị tính những ai?
  - 2. Chưa ai xác nhận scope mà đã có timeline
    - Status còn pending mà đã lên kế hoạch sáu tuần.
  - 3. Guardrail huỷ đơn
    - Guardrail là chỉ số không được xấu đi: tỷ lệ huỷ đơn không được tăng.
    - Ẩn nút huỷ thì tỷ lệ giảm, nhưng khách bị kẹt.
    - Đây là giả thuyết để đem đi hỏi. Chọn hai câu đáng hỏi nhất, ghi vào scope.

  > Với scope của bạn, người phản đối sẽ hỏi câu nào trước?

- 🎨 Visual hint: NUMBERED. Ba hàng ngang nền trắng viền ink: số tím, chỗ scope dễ sai, câu hỏi cho người thật; ngăn cách bằng đường kẻ. Hình line-art nhỏ ở góc phải tiêu đề.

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
  - Ở Discover, AI soạn nháp, chúng ta kiểm tra.
  - 1. Transcribe
    - Kiểm tên riêng, thuật ngữ, con số.
  - 2. Translate and localise
    - Mở nguồn gốc đối chiếu.
  - 3. Summarise an interview
    - Đối chiếu từng quote với transcript, bản tóm tắt hay thêm chi tiết không có thật.
  - 4. Tag against a codebook
    - Người xem lại trường hợp mơ hồ.
  - 5. Affinity map
    - AI tìm liên hệ nghĩa, chúng ta sắp xếp và đặt tên nhóm.
  - 6. Past research
    - Mở nguồn gốc đối chiếu.
  - 7. Interview guide
    - Loại câu dẫn dắt, xếp theo mức rủi ro.
  - 8. Survey answers
    - Lấy mẫu xem có bỏ sót ý thiểu số không.
  - AI chưa làm được:
    - Biết điều không có trong tài liệu, nó lấp bằng điều nghe hợp lý.
    - Thay người thật trả lời.
    - Phần lớn danh sách là ước tính từ catalogue task, chưa đo trên designer Việt Nam.

  > Việc nào trong project của bạn đang tốn tay nhiều giờ nhất?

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
  - Bản scope trong hub, dạng file scope.md. Có hub thì nhập vào, không có thì file markdown làm được đúng việc đó và AI đọc được. Quan trọng là có người xác nhận và trạng thái.
  - 1. Bảng thuộc tính
    - Type, Title, Stage, Status, Summary, Supports.
    - Status: bản nháp vì chưa ai xác nhận.
  - 2. Hướng dẫn và business question
    - Business question kèm nguồn trích, ở đây là câu hỏi đề tài thesis, ghi rõ file nào.
  - 3. Mục tiêu
    - Viết trong một dòng.
  - 4. Outcome và success metric
    - Metric, baseline ghi “unknown”, người xác nhận “chưa có”, status “assumed”. Không bịa số.
    - Không gặp được PO và business thì viết thành assumptions và ghi rõ.

  > Project chỉ có một file thế này thì ai sẽ xác nhận?

- 🎨 Visual hint: IMAGE. Một ảnh gần full bleed, nhãn nhỏ ở góc dưới.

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
  - Ở cả ba mức access đều viết được scope, khác ở ai trả lời và trạng thái. Câu hỏi bằng văn bản là đường chính, họp là phần thêm.
  - 1. Full access
    - Gặp được PO và business: gửi câu hỏi, họp nếu được mời, chia sẻ bản nháp. Status agreed.
  - 2. Limited access
    - Qua lead, PM, account manager: gửi câu hỏi, danh sách điều đang tin, ngày cần trả lời, xin chỉnh sửa thay vì xin họp.
    - Status pending đến khi có trả lời. Không có thì đi tiếp với assumption đã gắn nhãn.
  - 3. No access
    - Dựng scope từ PRD, thông tin công khai, dữ liệu thấy được. Outcome, metric ghi assumed. Status not available.
    - Không có access là vị thế yếu hơn, quy trình này chỉ giảm nhẹ.

  > Project của bạn đang ở access level nào?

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
  - Phụ lục. Research question đã rõ thì xem đối thủ để có thêm giả thuyết.
  - 1. WHAT
    - Hai đến bốn đối thủ, trộn trực tiếp và gián tiếp (khác loại sản phẩm nhưng giải quyết cùng việc), gồm cả đối thủ tốt hơn sản phẩm đang xét.
    - Ghi pattern, không ghi ảnh chụp. Pattern đáng giá khi thấy ở nhiều nguồn.
  - 2. WHY
    - Để trả lời một giả định, không liệt kê đối thủ có gì.
    - Chỉ biết họ làm gì, không biết vì sao user chọn. Đây là competitive review của chuyên gia, khác competitive testing cùng user.
  - 3. WHEN
    - Sau research question. Chốt phạm vi trước: một journey, tối đa sáu tiêu chí.
    - AI mô tả trước rồi mới đánh giá, chúng ta đối chiếu ảnh gốc.
    - Kết luận là giả thuyết để hỏi trong phỏng vấn. Testing làm sau, khi có prototype.

  > Bạn từng ra quyết định thiết kế chỉ dựa trên đối thủ chưa?

- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When, mỗi cột hai dòng; kicker Định nghĩa, tiêu đề có accent ở dòng 2.

---

### IMAGE · Competitor analysis example
- Kicker: Example
- Title: Competitor *analysis*
- On-slide:
  - Ảnh bảng đối thủ trong hub Travel Buddy: bảng đối thủ theo vai trò và bảng bằng chứng theo tiêu chí
  - Ảnh so sánh theo màn hình: Explore, Search bar, Filters, Sort và Search results giữa các nền tảng. File ảnh: assets/example-competitor-screen-map.webp
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Bảng đối thủ trong hub Travel Buddy, AI điền rồi chúng ta đối chiếu.
    - Hai bảng: đối thủ theo vai trò (trực tiếp, gián tiếp) và bằng chứng theo tiêu chí.
    - Mỗi ô ghi tên file ảnh nguồn.
  - Ảnh thứ hai là cách làm truyền thống của cùng việc này:
    - Chúng ta chụp màn hình từng nền tảng, xếp thành hàng, mỗi cột là một màn như Home, Search, Filters và Sort, rồi dán sticky note nhận xét lên từng ảnh.
    - Bên trái, sticky note được gom theo chức năng: Explore, Search bar, Filters, Sort và Search results. Nhìn một nhóm là thấy các nền tảng xử lý chức năng đó khác nhau chỗ nào.
    - Làm tay thế này cho cái nhìn rất rõ, nhưng tốn nhiều thời gian chụp, xếp và ghi, và ô nào cũng dễ ghi theo trí nhớ thay vì theo ảnh.
    - Bảng ở ảnh đầu làm cùng việc đó. Khác ở chỗ AI điền bản nháp, còn chúng ta đối chiếu với ảnh gốc.
  - Lỗi hay gặp:
    - AI điền bảng so sánh luồng chọn khung giờ của ba app, rất gọn, nhưng một ô ghi tính năng ảnh không có.
    - Mở ảnh gốc cho hai ba tiêu chí quan trọng nhất, ghi tỷ lệ ô sai.
    - Dùng lại bộ principles làm tiêu chí, ghép với điều user nói và làm.
    - Vì sao user chọn đối thủ thì phải hỏi người dùng thật, quay lại phần bốn.

  > Bạn sẽ mở ảnh gốc kiểm tra ô nào đầu tiên?

- 🎨 Visual hint: REAL. Hai ảnh, hiện lần lượt theo click, mỗi ảnh gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

---

---

### IMAGE · A one-page research plan
- Kicker: Example
- Title: One page *research plan*
- On-slide:
  - Ảnh mẫu research plan một trang, sáu mục: project overview, research goals, methods, research questions, tools, recruiting
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Mẫu research plan một trang, không cần chép lại. Sáu mục:
  - 1. Project overview
    - Dự án về gì, đang ở giai đoạn nào.
  - 2. Research goals
    - Cần đạt gì trong đợt này.
  - 3. Methods
    - Phương pháp nào, vì sao.
  - 4. Research questions
    - Lấy từ assumption ở phần trước.
  - 5. Tools
    - Công cụ cần chuẩn bị.
  - 6. Recruiting
    - Ai phụ trách, ngân sách, tìm người ở đâu, họ nhận gì.
    - Tools và Recruiting hay bị quên, hỏi sớm thì lịch đỡ trễ.

  > Trước khi phỏng vấn, bạn sẽ hỏi lại product mục nào?

- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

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
  - Phỏng vấn user là trò chuyện 1:1 về hành vi và niềm tin.
  - 1. WHAT
    - Hỏi trải nghiệm thật, không hỏi ý kiến. Có guide nhưng đi theo câu chuyện của họ.
    - Để hiểu thực tế, không phải xin xác nhận ý tưởng. Bắt đầu trình bày giải pháp là hết user research.
  - 2. WHY
    - Analytics cho biết khách bỏ ở bước nào, phỏng vấn cho biết họ nghĩ gì ở đó. Biến assumption thành evidence.
    - Survey dùng khi đã biết cần hỏi gì, không thay được phỏng vấn để tìm điều chưa biết.
  - 3. WHEN
    - Sau research question, trước khi thiết kế. Lặp mỗi vòng để cập nhật assumption map.

  > Lần gần nhất bạn nói chuyện với người dùng thật, bạn đã hỏi gì?

- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When, mỗi cột hai dòng; kicker Định nghĩa, tiêu đề có accent ở dòng 2.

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
  - Bốn thói quen và một quy tắc bao trùm.
  - 1. Ask open questions
    - “Kể lại lần gần nhất…” mời được câu chuyện, câu đóng thì không.
  - 2. Follow the story
    - User nói điều bất ngờ thì dừng lại đi theo. Script là lưới an toàn, không phải khuôn.
  - 3. Be curious, don’t lead
    - Giữ tò mò như lần đầu, kể cả đã nghe năm lần.
  - 4. Listen and watch
    - Người phỏng vấn nói quá khoảng 20% thời gian là chưa ổn.
    - Nói “ổn” nhưng dừng năm giây trước khi bấm, khoảng dừng đó là insight.
  - Golden rule: hiểu thế giới của họ, đừng xác nhận giải pháp của chúng ta.

  > Thói quen nào khó giữ nhất?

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
  - Cột trái là ba câu nên tránh, cột phải là bốn câu mồi. Ví dụ minh hoạ cho app giao đồ ăn.
  - 1. Avoid
    - “Có dùng tính năng đổi khung giờ không?”: hành vi giả định, dẫn về tính năng.
    - “Có thấy bước chọn giờ khó hiểu không?”: đặt sẵn đáp án.
    - “Bao lâu một lần?”: câu đóng, có số mà không có lý do.
  - 2. Probe
    - Xin một lần cụ thể, hỏi chuyện gì xảy ra, vì sao quan trọng, rồi xin chỉ cho xem.
    - Vậy sẽ nhận chuyện thật, không phải ý kiến.

  > Bạn hay hỏi câu avoid nào, viết lại thành câu xin câu chuyện thế nào? (2 phút)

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
  - Vì sao phải chạy thử trước khi hẹn người thật?
  - 1. AI drafts ten questions
    - Từ một research question, kèm nhánh “nếu user nói X thì hỏi Y”.
  - 2. You cut to five
    - Bỏ câu lặp, đổi câu đang hướng tới đáp án mong muốn.
  - 3. Try it on a colleague
    - Ghi chỗ họ khựng hoặc hiểu sai, sửa guide.
    - Bắt buộc, vì AI yếu ở khâu thử với người thật, và với khách thật chỉ có một lần.
  - Before the real session
    - Nói rõ ghi hình, dùng nội bộ, không chia sẻ ra ngoài, rồi xin phép.
    - Từ chối thì ghi tay. Công ty có chính sách riêng thì theo.

  > Bạn có thể chạy thử câu hỏi với ai?

- 🎨 Visual hint: SCHEMATIC. Hàng card nối nhau bằng mũi tên; card cuối tô purple.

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
  - Cả ba việc đều bắt đầu từ các file context chúng ta đã chuẩn bị ở bài về nhà của Lesson 1. Hôm nay chúng ta demo challenge assumptions và research questions. Vì ba việc nối nhau, chúng ta nên làm đúng thứ tự.

  > Chúng ta đang làm bước nào rồi, dù chưa gọi tên?
- 🎨 Visual hint: SCHEMATIC. Diagram line-art đen trắng, accent purple ở phần được nhấn.

---

### NUMBERED · Interview is one of four ways
- Kicker: Research methods
- Title: Interview is one of four ways
- On-slide:
  - Interview: what people say, and why. Use when you need reasons
  - Observation: what people do, in their own context. Use when workarounds matter
  - Analytics and tickets: what people do, and how often. Use when data already exists
  - Survey: how many people think so. Use when you know the options
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Nhìn nhanh bốn cách hiểu user, hôm nay chỉ học sâu interview.
  - 1. Interview
    - Người ta kể gì và vì sao. Ví dụ: lần gần nhất phải dời giờ giao.
  - 2. Observation
    - Làm gì trong bối cảnh thật, thấy cả cách họ xoay xở.
  - 3. Analytics và tickets
    - Làm gì, bao nhiêu lần. Ví dụ số đơn huỷ sau khi trễ giờ.
  - 4. Survey
    - Bao nhiêu người nghĩ vậy, khi đã biết lựa chọn để hỏi.
    - Điều người ta làm là evidence mạnh hơn điều người ta nói.
    - Nguồn: NN/g, “When to Use Which User-Experience Research Methods”.

  > Research question của bạn cần cách nào?

- 🎨 Visual hint: FOUR CARDS. Bốn card ngang hàng, mỗi card một icon và một dòng “Use when…” màu purple.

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
  - Trước khi viết câu hỏi, cần research plan một trang trả lời bốn câu.
  - 1. Who are the users?
    - Theo hành vi và bối cảnh, ví dụ đã đặt một đơn và chưa đặt lại, không chỉ tuổi giới tính.
  - 2. What is the goal?
    - Một câu: cần học gì để ra quyết định thiết kế.
  - 3. What is the measure?
    - Dấu hiệu đã có câu trả lời.
  - 4. Which question does it answer?
    - Research question và giả định rủi ro nhất.
    - AI giúp diễn đạt mục tiêu, hỏi ngược “biết câu trả lời thì điều gì đổi”, gợi ý profile và câu lọc.
    - Chúng ta quyết mục tiêu, tuyển người thật, xin phép.

  > Phỏng vấn xong mà không đổi được quyết định nào thì plan thiếu phần nào?

- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink.

---

### IMAGE · Assumptions on a 2x2
- Kicker: Traditional example
- Title: Assumptions on a *traditional 2x2 matrix*
- On-slide:
  - Ảnh ma trận 2x2 thật, của một học viên
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Một ví dụ thật của học viên: ma trận Importance × Evidence, team tự dán sticky, chưa có AI.
  - 1. Trục dọc
    - Mức quan trọng, càng cao càng quan trọng.
  - 2. Trục ngang
    - Bằng chứng: strong bên trái, weak bên phải.
  - 3. Sticky note
    - Mỗi sticky một giả định, màu là mức risk.
    - Góc trên bên phải cần kiểm trước, chọn ba cái đưa vào research question.
    - AI đề xuất vị trí, chúng ta quyết.
    - Đổi trục là dùng cho việc khác, ví dụ impact và effort. Làm tay vài lần rồi có thể gói thành skill.

  > Bạn sẽ đặt giả định nào vào góc cần kiểm chứng trước?

- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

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

---

### IMAGE · Research questions from a real plan
- Kicker: Example research questions
- Title: From a *real* research plan
- On-slide: ảnh bảng research question, tiêu đề và dòng T1.1
- Speaker notes:
  - Đây là bảng research question của một project nền tảng mentoring.
  - Đọc dòng T1.1 theo cột:
    - Question: điều team cần học, viết thành câu hỏi mở.
    - Planned method: cách đi tìm câu trả lời.
    - Evidence so far: chưa có thì ghi “None yet”.
    - Assumptions: câu hỏi này kiểm những assumption nào.
    - Status: còn mở hay đã trả lời.
  - Câu T1.1 đang gộp hai điều: expert cần gì, và service design đáp ứng được phần nào.

  > Bạn sẽ tách câu T1.1 thành hai câu thế nào?

- 🎨 Visual hint: REAL. Ảnh chụp bảng research question (`assets/example-research-questions-table.png`), phóng gần hết bề ngang.

---

### IMAGE · Example: An assumption map with evidence

- Kicker: Example · Break the brief
- Title: An assumption map *with evidence*
- On-slide: Hình: A table of assumptions with type, importance, evidence score and source of evidence
- Speaker notes:
  - Ví dụ cho card Break the brief, lấy từ project mẫu Travel Buddy.
  - Mỗi dòng là một điều team đang tin, kèm mức quan trọng, mức evidence và nguồn.
  - Câu hỏi cho lớp: trong bảng này, bạn sẽ chọn dòng nào để hỏi trước?
- 🎨 Visual hint: REAL. Một ảnh lớn dưới tiêu đề. Ảnh: `assets/example-assumptions.png`.

---

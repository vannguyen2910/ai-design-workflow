---
title: "AI Prototyping"
lesson_file: "ai-prototyping-lesson.md"
level: ""
slide_count: 74
duration: "90 min"
status: draft
built_deck: "https://claude.ai/artifact/XeNWGZiasHHRgF1Sai5bak"
last_synced: 2026-12-11
---

## Session metadata

| Field | Value |
|---|---|
| Program | AI Design Workflow |
| Track / session | Buổi theory tuần 5 (Lesson 5), 90 phút, online, 7 đến 8 người (designer, PO, PM); Practice 5 ngay sau đó |
| Stage | Develop |
| Prior session | Lesson 4 và Practice 4: Explore Ideas |
| Next session | Practice 5: Build prototype main flow |
| Running example | Một delivery app hư cấu (màn hình "Chọn thời gian giao" ở activity); học viên làm trên một project cụ thể ở Practice 5 |

**Deck:** đã build tại https://claude.ai/artifact/XeNWGZiasHHRgF1Sai5bak (56 slide). File này được đồng bộ ngược từ deck; nội dung on-slide trích từ chính slide.

---

## Slides

### 1 · Cover · Systematic AI Prototyping
- Kicker: 2026 · UX Level Up
- Title: Systematic\nAI *Prototyping*
- On-slide:
  - Develop
  - Building AI prototypes with a design system and rules
- Ví dụ: Không cần.
- Speaker notes:

- 🎨 Visual hint: Ảnh: `https://images.unsplash.com/photo-1600132806608-231446b2e7af?auto=format&amp;fit=crop&amp;w=1400&amp;q=80`
---


### 2 · AGENDA · Today's session
- Kicker: Agenda
- Title: Today's\n*session*
- On-slide:
  - 01
  - The Aim
  - 02
  - One View
  - 03
  - Design system into code
  - 04
  - Rules for AI
  - 05
  - Build and check
  - 06
  - Share prototype
- Ví dụ: Không cần.
- Speaker notes:

  - Hôm nay có sáu phần. Giữa chừng chúng ta dừng lại đoán, chọn và bỏ phiếu bằng chat.

  - Việc dựng prototype dành cho buổi practice.

  - Phần nặng nhất là One View, vì nó đặt tên cho những gì chúng ta sẽ đưa cho AI.
- 🎨 Visual hint: Typographic / layout chữ
---


### 3 · MILESTONE · Looked fine, was wrong
- Title: Looked fine, was wrong
- On-slide:
  - When did AI last build you a screen that looked fine but was wrong?
- Ví dụ: Không cần.
- Speaker notes:

  - Tôi kể trước một lần của mình thật ngắn, rồi mỗi bạn nói tên và một câu.

  - Chúng ta ghi các kiểu lỗi lên bảng: màu lệch, component lạ, điều hướng khác nhau, nội dung bịa.

  - Bạn nào chưa gặp thì nói điều bạn sợ nhất khi AI dựng giao diện.

  - Hỏi thêm về tuần 4: ai đã có hướng đã chọn và flow rồi?

  - Giữ bảng này để cuối buổi quay lại. Các lỗi đó có chung một gốc, và phần The Aim sẽ chỉ ra.

  > Câu hỏi cho lớp: Lần gần nhất AI dựng cho bạn một màn hình trông ổn nhưng sai là khi nào?
- 🎨 Visual hint: Nền tím; line-art trắng hai người đang trò chuyện (một bong bóng có tia sáng, một bong bóng có đường rối) phía trên tiêu đề, một câu căn giữa bên dưới.
---


### 4 · SECTION DIVIDER · The Aim
- Kicker: 01
- Title: The *Aim*
- On-slide:
  - Why screens drift apart
- Ví dụ: Không cần.
- Speaker notes:

  - Các lỗi trên bảng có chung một gốc: AI không có gì cố định để bám.

  - Để thấy rõ, bạn sắp tự tìm lỗi trên ba màn hình.
  - Câu hỏi cho lớp: Bạn đã gặp cảnh mỗi màn hình AI dựng ra một kiểu chưa?
  - Câu hỏi cho lớp: Theo bạn, vì sao các màn hình lại lệch nhau?
- 🎨 Visual hint: Typographic / layout chữ
---


### 5 · DIAGRAM · AI guesses, screen by screen

- Kicker: Without a design system
- Title: AI guesses, screen by screen
- On-slide:
  - Colours drift
  - New buttons
  - Menu and names change
  - Fix screen by screen
- Speaker notes:

- Đây là bốn lỗi hay gặp khi dựng prototype bằng AI mà chưa có design system. Bạn đối chiếu với bảng lỗi chúng ta vừa ghi.
1. Colours drift
- Mỗi màn AI chọn một sắc độ khác.
2. New buttons
- Cùng một việc mà nút mỗi màn một kiểu.
3. Menu and names change
- “Orders” thành “Purchases”, menu có lúc mất. AI không nhớ lần trước đã đặt tên gì.
4. Fix screen by screen
- Muốn đổi một thứ thì phải sửa tay từng màn, dựng thêm là lệch thêm.
- Đây là quan sát từ thực hành, không phải kết quả đo.

> Câu hỏi cho lớp: Prototype của bạn đang gặp lỗi nào trong bốn lỗi này?

- 🎨 Visual hint: Bốn card line-art

---


### 6 · NUMBERED · By the end, you can

- Kicker: The goal
- Title: By the end, you can
- On-slide:
  - Know why AI screens stop matching each other
  - Break your design into reusable pieces
  - Tell AI what to follow before it builds
  - Set up the base first, then build screens
  - Spot what went wrong and where to fix it
  - Share your prototype with your team
- Speaker notes:

- Sáu việc bạn làm được sau buổi này, theo đúng thứ tự buổi học.
1. Hiểu vì sao các màn AI dựng ra càng làm càng lệch nhau.
2. Tách thiết kế thành những mảnh dùng lại được, và thấy mình đang thiếu mảnh nào.
3. Dặn AI trước khi nó dựng: được dùng gì, phải theo gì.
4. Chuẩn bị nền trước, rồi mới dựng màn hình.
5. Thấy một màn sai ở đâu và nên sửa ở chỗ nào.
6. Gửi prototype cho team theo cách hợp với tình huống.

> Câu hỏi cho lớp: Trong sáu việc này, bạn cần việc nào nhất?

- 🎨 Visual hint: Nền tím, sáu card

---


### 7 · COMPARE · What a prototype is, and isn't
- Kicker: Limits
- Title: What a prototype is, *and isn't*
- On-slide:
  - A prototype is
  - A reference for developers
  - Something to test with users
  - A prototype is not
  - Production code, unless it meets code standards
  - Proof the design is right
- Ví dụ: Không cần.
- Speaker notes:

  - Trước khi bắt đầu, chúng ta chốt xem prototype là gì.

  - Bạn bấm qua năm màn, đặt được một đơn giả. Vậy người dùng có hiểu màn chọn giờ giao không? Chưa biết.

  - Prototype là bản tham chiếu cho developer và thứ để test. Buổi test ở tuần 6 mới cho biết thiết kế có ổn không.

  - Khi chuyển cho người khác, gửi kèm link chạy được, rules file và danh sách điều chưa làm.

  - Ví dụ thật: KNOWN-GAPS.md của Urban Farm ghi chưa dựng sửa số lượng trong giỏ, chưa có trường hợp thanh toán lỗi.

  - Mức hoàn thiện để đem đi test sẽ chốt ở Practice 5. Plan ghi prototype “có thể là final design” [to confirm].

  > Câu hỏi cho lớp: Stakeholder xem prototype chạy mượt rồi bảo “xong rồi, code thôi”, bạn trả lời sao?
- 🎨 Visual hint: Typographic / layout chữ

---


### 8 · DIAGRAM · Screens drift without a base
- Kicker: Recap · The Aim
- Title: Screens drift *without a base*
- On-slide:
  - Without a design system, AI guesses screen by screen: colours, buttons and names drift apart.
  - Break the design into reusable pieces, and tell AI what to follow before it builds.
  - A prototype is something to test with users. It is not production code, and not proof the design is right.
  - Your turn · type it in chat: What question should your prototype answer?
- Ví dụ: Không cần.
- Speaker notes:

  - Chúng ta dừng ở đây trước khi sang phần One View. Phần The Aim có ba ý.

  1. Chưa có design system thì AI đoán từng màn, nên màu, nút và tên gọi lệch dần.

  2. Cách chữa là tách thiết kế thành những mảnh dùng lại được, rồi dặn AI phải theo gì trước khi nó dựng.

  3. Prototype là thứ để test với người dùng. Nó không phải code production, cũng không chứng minh thiết kế đúng.

  - Chỗ này dành cho câu hỏi của bạn. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > Câu hỏi cho lớp: prototype của bạn sẽ trả lời câu hỏi nào?

- 🎨 Visual hint: Recap: ba card hàng ngang có line-art nhỏ, một ô tím nhạt cho câu hỏi gõ vào chat. Bốn click.

---


### 9 · SECTION DIVIDER · One View
- Kicker: 02
- Title: One *View*
- On-slide:
  - One baseline every prototype starts from
- Ví dụ: Không cần.
- Speaker notes:

  - AI cần thứ gì cố định để bám. Phần này đặt tên cho thứ đó.

  - Chúng ta đi từ token lên component, template, page, rồi xem chưa có design system thì lấy từ đâu.
  - Câu hỏi cho lớp: Mọi người đã nghe tới design token chưa?
  - Câu hỏi cho lớp: Theo bạn, token, component và template khác nhau ở đâu?
  - Câu hỏi cho lớp: Team bạn đang có design system nào không?
- 🎨 Visual hint: Typographic / layout chữ
---


### 10 · DIAGRAM · What is One View?

- Kicker: Definition
- Title: What is One View?
- On-slide:
  - One shared base for every prototype
  - Same folders, components and content voice
  - Fix it once here, build pages from it
- Speaker notes:

- Mở delivery app: chỗ này ghi “Orders”, chỗ kia ghi “Purchases”. Đó là lệch content voice.
1. One View
- Là nền chuẩn mọi prototype xuất phát từ đó: chung folder, component, content voice. Bên trong có ba layer.
- Hàng Page viền nét đứt vì nó không phải layer thứ tư. Page là chỗ ba layer ghép lại thành màn có nội dung thật, chúng ta sẽ gặp lại ở slide Page.
2. Các page
- Lấy Grab làm ví dụ: trang chủ, trang danh mục và trang kết quả tìm là ba page khác nhau trên cùng một nền, nên sửa ở nền một lần.
- Content voice là cách đặt nhãn, viết thông báo và dùng thuật ngữ cho nhất quán. Nó nằm trong rules file.
- One View là nền, còn The Second View là prototype thật.

> Câu hỏi cho lớp: Product của bạn có bao nhiêu cách gọi cho cùng một thứ?

- 🎨 Visual hint: Khối One View ba layer và hàng Page viền nét đứt ở trên, ba page Grab dựng lên từ đó (Home, Category, Search; `assets/grab/`).

---


### 11 · DIAGRAM · Three layers of a design system
- Kicker: The map
- Title: Three layers of a\n*design system*
- On-slide:
  - A design system has three layers you reuse: tokens, components, templates
  - Each layer is defined once and reused on every screen; a screen only changes what differs
  - This set is the input to a prototype, not the output of design work
  - Template
  - reusable layouts, including the shell
  - Component
  - buttons, inputs, choice cards
  - Token
  - colour, type size, spacing
  - Design
  - system
- Ví dụ: Không cần.
- Speaker notes:

  - Trên delivery app: màu nút là token, nút là component, trang danh sách nhà hàng là template, thanh trên và menu dưới là shell.

  - Shell là template gốc bao mọi màn, các template theo loại màn nằm trong nó.

  - Design system thường bắt đầu với token và component. Template thuộc về từng product nên bạn tự định nghĩa.

  - Layer thấp cố định trước vì nhiều thứ phụ thuộc vào. Đây là suy luận từ cấu trúc, chưa có nghiên cứu đo.

  - Search hay navigation lặp ở nhiều màn là experience pattern ghép từ component, không phải layer thứ tư.

  Nếu có người hỏi từ khác: Carbon nói UI shell, Material nói layout scaffold, Polaris tách template và composition (nguồn 4 và 6). Không có chuẩn ngành.

  > Câu hỏi cho lớp: Design system của bạn đang thiếu layer nào?
- 🎨 Visual hint: Có diagram SVG line-art, ba bậc: Token, Component, Template
---


### 12 · DIAGRAM · What is a token?
- Kicker: Definition
- Title: What is a *token*?
- On-slide:
  - Named design values: colour, type size, spacing
  - The lowest layer: change a token and every use of it changes
  - No raw values such as hand-typed colour codes
- Ví dụ: Không cần.
- Speaker notes:

  - Nhìn màn Cart: màu nút, cỡ chữ tiêu đề, khoảng cách giữa hai món. Cả ba đều là giá trị có tên.

  - Màu nút không nên là một mã màu viết tay ở từng màn. Nó là token color-primary.

  - Token là layer thấp nhất. Đổi một token thì mọi nơi dùng nó đổi theo, và đây là layer duy nhất tự cập nhật.

  - Quy tắc 2 trong rules file bắt AI chỉ dùng token, thiếu token nào thì báo. Nhờ vậy AI không tự bịa mã màu.

  > Câu hỏi cho lớp: Design system của bạn đã có token nào?
- 🎨 Visual hint: Mockup Cart cạnh ba chip token: color-primary, text-title, space-16.
---


### 13 · DIAGRAM · What is a component?
- Kicker: Definition
- Title: What is a *component*?
- On-slide:
  - Reusable interface parts: buttons, inputs, choice cards
  - Built from tokens, with the states it needs, such as disabled, loading or error
  - The inventory lists every component; add a missing one first
- Ví dụ: Không cần.
- Speaker notes:

  - Ba nhóm trên slide đều lấy từ Grab: nút, ô nhập và thẻ lựa chọn. “Place order” và “Add to Basket” là cùng một component nút với hai nhãn.

  - Component dựng từ token, nên đổi token là component đổi theo.

  - Mỗi component ghi đủ những trạng thái nó cần, ví dụ nút bị khoá, đang tải, báo lỗi. Thiếu trạng thái thì đến lúc người dùng gặp chúng ta mới biết.

  - Component inventory liệt kê mọi component. AI chỉ được dùng những gì có trong đó, thiếu thì thêm vào trước.

  > Câu hỏi cho lớp: Component nào trong product của bạn hay bị làm lại ở từng màn?
- 🎨 Visual hint: Ba khung Button, Input, Choice card, mỗi khung hai ảnh cắt từ Grab (`assets/grab/btn-*`, `inp-*`, `chc-*`). Chú thích: Each one is built once and used on every screen.
---


### 14 · DIAGRAM · What is a template?
- Kicker: Definition
- Title: What is a *template*?
- On-slide:
  - The layout for one type of page (e.g. list, detail, settings)
  - A hundred screens usually have only about ten truly different layouts
  - Pick templates from the flow: the main screen of each page type
  - Two or three templates are enough for one flow
- Ví dụ: Không cần.
- Speaker notes:

  - Một màn là danh mục Coffee - Tea - Juice, một màn là kết quả tìm “Matcha”. Nội dung khác nhau, nhưng mỗi quán đều hiện cùng một bố cục: ảnh quán, tên và đánh giá, ưu đãi, rồi một hàng ba món. Bộ lọc nằm trên danh sách cũng giống nhau. Bố cục đó là template. Travel Buddy cũng vậy với danh sách ở màn Discover và màn Plan.

  - Template quyết nội dung của một loại trang đặt ở đâu. Slide kế là cái khung bao quanh mọi template.

  - Cả trăm màn hình thường chỉ có khoảng mười layout khác nhau. Một flow thì hai đến ba template là đủ.

  - Một màn hình, một template. Không có template hợp thì AI phải dừng và hỏi.

  - Hai màn bên phải đã có nội dung thật, đó là hai page. Lát nữa chúng ta tách template và page ra.

  Nếu có người hỏi chọn template thế nào: nhìn flow, màn chính của mỗi loại trang thành một template.

  > Câu hỏi cho lớp: Flow của bạn có mấy kiểu trang?
- 🎨 Visual hint: Hai màn Grab (`assets/grab/04-browse-by-category.jpg`, `06-search-results.jpg`), khung nét đứt quanh một khối quán. Chú thích: Two sets of content, one restaurant card layout.
---


### 15 · DIAGRAM · Shell
- Kicker: Definition
- Title: The root template: *shell*
- On-slide:
  - The frame repeated on every screen, also called shared layout
  - Header, menu, content area
  - Five decisions: header, side nav, nav items, primary button, narrow screens
  - Source: Carbon Design System
- Ví dụ: Không cần.
- Speaker notes:

  - Hai màn Grab khác nội dung, nhưng thanh “Deliver now” ở trên và menu dưới đứng y chỗ. Phần lặp đó là shell. Dự án demo Travel Buddy của khoá cũng vậy, màn nào cũng có thanh tab ở đáy.

  - Shell là template gốc bao mọi màn hình. Chúng ta quyết một lần năm thứ: header, side nav, mục điều hướng, vị trí nút chính, màn hình hẹp.

  - Không cố định thì AI hay tự thêm hoặc đổi điều hướng ở từng màn.

  Nếu có người hỏi shell có phải component không: nó là một nhóm component đặt cố định. Carbon Design System gọi là UI shell và tách thành header và panel. Product nhỏ vẫn cần, ít nhất để quyết có điều hướng hay không.

  > Câu hỏi cho lớp: Product của bạn đang có mấy kiểu điều hướng?
- 🎨 Visual hint: Hai màn Grab Food (`assets/grab/02-food-section.jpg`, `04-browse-by-category.jpg`), khung nét đứt quanh header và menu dưới. Chú thích: Dashed frames are the shell: both screens have them.
---


### 16 · DIAGRAM · What is a page?
- Kicker: Definition
- Title: What is a *page*?
- On-slide:
  - A template filled with real content
  - Here it is not a fourth layer: it is where the three layers are tested
  - Real content breaks things: long names, missing photos, no results
  - When a page breaks, fix the layer below, then the page
  - Token, Component, Template, Page: bốn khung hiện theo bốn click
  - Each one is built from the one before; the page adds real names and prices
- Ví dụ: Không cần.
- Speaker notes:

  - Bốn khung đi từ nhỏ đến lớn, cùng lấy từ Grab.

  1. Token: màu, cỡ chữ, khoảng cách. Giá trị trong khung Token là ví dụ minh hoạ.

  2. Component: nút, ô nhập, thẻ lựa chọn, dựng từ token.

  3. Template: ô tìm, bộ lọc, khối quán đặt đúng chỗ, tất cả còn trống.

  4. Page: cùng bố cục đó, nhưng có tên quán, giá và ưu đãi thật.

  - Brad Frost tính page là một tầng riêng. Ở khoá này, page không phải layer thứ tư. Chúng ta không dựng thêm gì mới, page là chỗ để thử ba layer với nội dung thật.

  - Nội dung thật hay làm vỡ giao diện: tên quán dài quá bị cắt, quán chưa có ảnh, tìm không ra kết quả nào. Ở khung Page, tên quán đã bị cắt bằng dấu ba chấm.

  - Page vỡ thì sửa ở layer bên dưới, rồi mới dựng lại page. Sửa riêng một page thì page khác vẫn lỗi.

  > Câu hỏi cho lớp: Nội dung thật nào trong product của bạn hay làm vỡ layout?
- 🎨 Visual hint: Bốn khung cùng cỡ: Token (ô màu, cỡ chữ, khoảng cách), Component (`assets/grab/btn-*`, `inp-*`, `chc-*`), Template (khối xám), Page (`assets/grab/06-search-results.jpg`).
---


### 17 · DIAGRAM · Urban Farm: three layers

- Kicker: Real project · Urban Farm
- Title: Urban Farm: three layers
- On-slide:
  - Token: bốn màu từ tokens.css
  - Component: một nút, nhiều cỡ và kiểu
  - Template: Cart và Check out
- Speaker notes:

- Ba layer vừa học, trên một dự án thật.
1. Token: các giá trị màu trong tokens.css, đổi một chỗ là đổi hết.
2. Component: một nút với vài cỡ và kiểu, các màn dùng chung.
3. Template: Cart và Check out chung một bố cục trang. Còn hai ảnh chụp là hai page.
- Bốn nút vẽ lại theo biến thể trong Figma, hai màn chụp từ prototype ngày 2026-12-08.

> Câu hỏi cho lớp: Trên hai màn này, chỗ nào giống nhau?

- 🎨 Visual hint: Ba cột

---


### 18 · DIAGRAM · One View, three layers
- Kicker: Recap · One View
- Title: One View, *three layers*
- On-slide:
  - Tokens, components and templates are each defined once and reused on every screen.
  - The shell is the root template. A page is a template filled with real content, not a fourth layer.
  - Wrong on every screen: fix the token. Wrong on one screen: fix that screen.
  - Your turn · type it in chat: Which layer is missing in your design system?
- Ví dụ: Không cần.
- Speaker notes:

  - Chúng ta dừng ở đây trước khi sang phần đưa design system vào code. Phần One View có ba ý.

  1. Token, component và template, mỗi layer định nghĩa một lần rồi dùng lại ở mọi màn.

  2. Shell là template gốc. Page là template đã đổ nội dung thật vào, không phải layer thứ tư.

  3. Sai ở mọi màn thì sửa ở token. Sai ở một màn thì sửa ngay màn đó.

  - Chỗ này dành cho câu hỏi của bạn. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > Câu hỏi cho lớp: design system của bạn đang thiếu layer nào?

- 🎨 Visual hint: Recap: ba card hàng ngang có line-art nhỏ, một ô tím nhạt cho câu hỏi gõ vào chat. Bốn click.

---


### 19 · MILESTONE · Quick check
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  - Thử xem bạn còn giữ được gì. Không chấm điểm, chọn sai cũng không sao.

  - Bạn gõ một chữ cái vào chat.
- 🎨 Visual hint: TYPOGRAPHIC. Nền tím; line-art trắng hai người đang trò chuyện phía trên tiêu đề.


### 20 · NUMBERED · Quick check 1
- Kicker: Quick check
- Title: The AI prototype has the wrong brand colour on every screen. *Which layer do you fix?*
- On-slide:
  - A · Each screen
  - B · Token
  - C · Root template (shell)
  - D · Page-type template
  - E · The last build prompt
  - Hiện sau một click: Answer: B. Brand colour lives in tokens.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  - Bạn gõ chữ cái vào chat, xong chúng ta mới click hiện đáp án B.

  - Màu brand sai ở mọi màn nên sửa ở token.

  - A là sửa thấp quá, màn dựng sau lại sai.

  - C và D là bố cục, không phải chỗ giữ màu. E không đổi gì trong hệ thống.
- 🎨 Visual hint: TYPOGRAPHIC. Năm lựa chọn chữ cái tím, ngăn bằng đường kẻ mảnh; khung đáp án ở dưới hiện sau một click.

---


### 21 · SECTION DIVIDER · Design system
- Kicker: 03
- Title: Design *system*
- On-slide:
  - From Figma or an open kit into code
- Ví dụ: Không cần.
- Speaker notes:

  - Chúng ta đã gọi tên được token, component, template và shell.

  - Giờ đưa chúng vào code. Có file Figma thì đi đường Figma, chưa có thì bắt đầu từ một open kit.
  - Câu hỏi cho lớp: Mọi người đã từng đưa design system từ Figma vào code chưa?
  - Câu hỏi cho lớp: Theo bạn, open kit là gì, dùng khi nào?
- 🎨 Visual hint: Typographic / layout chữ
---


### 22 · DIAGRAM · You check, AI sets up
- Kicker: Setup · who does what
- Title: You check, *AI sets up*
- On-slide:
  - You: Name tokens and components in Figma. Export. Compare the preview with Figma. Say what is wrong.
  - AI tool: Does the technical setup, turns your colours and parts into web code, builds the preview page and checks it.
  - Engineer, later: Gets it ready for a real product: versions, automatic checks and release.
  - For a prototype, the first two columns are enough.
- Speaker notes:

  1. Việc của bạn là giá trị và tên trong Figma, và kiểm bằng mắt.

  2. Phần kỹ thuật giao cho công cụ AI. Nó báo lỗi mà bạn không hiểu thì hỏi lại: nghĩa là gì, bạn cần quyết gì.

  3. Khi design system dùng cho sản phẩm thật thì cần engineer: đóng gói, phiên bản, test tự động, Code Connect.

  4. Làm prototype thì hai cột đầu là đủ.

  > Câu hỏi cho lớp: Team bạn có engineer nào có thể xem giúp phần này không?
- 🎨 Visual hint: Ba card line-art: người so hai bản, cửa sổ có tia sáng, hộp package. Hiện theo click.
---


### 23 · DIAGRAM · Build it in one go
- Kicker: How to
- Title: Build it *in one go*
- On-slide:
  - 01 Connect your AI tool to Figma. Once only. This is called Figma MCP
  - 02 Copy your design system link. In Figma, right-click the frame, copy link to selection
  - 03 Paste the prompt. Put your link in the [brackets], then send
  - 04 Check, then say “next”. Compare each part with Figma before moving on
  - Prompt: I am a designer and I don’t code. Here is our design system in Figma: [paste the link]
  - Build it as web pages I can open in my browser, in two parts: 1. Colours, text styles and spacing 2. Buttons, inputs and cards
  - After each part, show me the page, tell me what to compare with Figma, and wait. Use only what is in my file. If something is missing, ask me.
  - Can’t connect Figma? Attach screenshots of the frames instead, and check colours more carefully.
- Ví dụ: Prompt mẫu nằm trên slide.
- Speaker notes:

  - Đây là prompt mẫu để dựng design system từ file Figma, viết bằng lời thường.

  1. Kết nối công cụ AI với Figma làm một lần, qua Figma MCP. Kẹt ở bước này thì hỏi chính công cụ AI từng bước.

  2. Copy link đúng frame design system, không phải link cả file.

  3. Prompt chia hai phần: màu, chữ, khoảng cách (token); nút, ô nhập, thẻ (component). Shell và template làm sau, từ concept page ở phần Build.

  - Sau mỗi phần, bạn đặt trang đó cạnh Figma và so bằng mắt: màu, chữ, khoảng cách, nút ở các trạng thái. Sai thì nói bằng lời thường, ví dụ “nút này bo góc nhiều hơn Figma”.

  - Không kết nối được với Figma thì đính ảnh chụp các frame. Lúc đó AI phải đoán mã màu, nên export Variables ra file JSON sẽ chính xác hơn.

  - Đừng mong một lần là đúng ngay. Chỗ dừng là để bạn sửa trước khi phần sau làm theo chỗ sai.

  > Câu hỏi cho lớp: File Figma của bạn đã có frame nào gom design system chưa?
- 🎨 Visual hint: Khuôn How to của Lesson 1: trái là bốn bước đánh số, phải là khung Prompt viền đậm, dưới trái là đường dự phòng. Khung Prompt hiện cùng bước 03.
---


### 24 · DIAGRAM · From Figma to code in four steps
- Kicker: Or step by step · no coding needed
- Title: From Figma to code in *four steps*
- On-slide:
  - 01 Export: Save your Figma colour and spacing settings as files (Export modes).
  - 02 Build tokens: Ask the AI tool to turn those files into colours and spacing.
  - 03 Components: One at a time, each with a preview page.
  - 04 Later: Shell and templates come from your concept pages.
- Speaker notes:

  - Bạn không cần viết code. Bạn cần biết giao việc gì và kiểm cái gì.

  1. Trong Figma, mở bảng Variables, chuột phải vào collection, chọn Export modes. Bạn nhận file JSON, lưu vào folder tokens trong dự án. Mode có từ gói Professional trở lên [to confirm cho gói bạn đang dùng].

  2. Công cụ AI đọc các file đó và tạo file CSS, tức là file giữ màu, chữ và khoảng cách của giao diện. Màu sai thì sửa ở Figma rồi export lại, đừng sửa CSS.

  3. Mỗi lần một component, có trang xem thử để đặt cạnh Figma.

  4. Shell và template chưa dựng ở đây. Chúng ta tách chúng từ concept page ở phần Build.

  Nếu có người hỏi “đưa luôn file .fig cho AI được không?”: không nên. Đó là định dạng riêng của Figma, và Figma khuyên không đưa nó cho công cụ bên thứ ba vì có thể đọc sai. Đưa file JSON cho token, link từng frame cho component.

  > Câu hỏi cho lớp: Màu và spacing trong file Figma của bạn đã là Variables chưa?
- 🎨 Visual hint: Bốn card line-art: export, token, component, màn hình. Hiện theo bốn click.
---


### 25 · DIAGRAM · The path to your design system
- Kicker: No Figma file? Start from an open kit
- Title: The path to *your design system*
- On-slide:
  - Open kit
  - Change tokens
  - Keep what you need
  - Write the rule
  - Prototype
  - A component is missing: back to step three
- Speaker notes:

  1. Lấy một bộ mã nguồn mở làm nền.

  2. Đổi token cho ra giao diện của mình.

  3. Giữ những component journey cần.

  4. Viết rule: chỉ dùng cái đã có.

  5. Dựng prototype và test.

  6. Thiếu component thì quay lại bước ba, đừng để AI tự vẽ cái mới.

  > Câu hỏi cho lớp: Bước nào team bạn hay bỏ qua?
- 🎨 Visual hint: Năm card line-art theo hàng ngang, mũi tên giữa các bước, nét đứt quay lại bước ba.
---


### 26 · DIAGRAM · Start from an open design system (skip)
- Kicker: No design system yet?
- Title: Start from an *open one*
- On-slide:
  - Pick one: shadcn/ui, Mantine, Material UI or Ant Design
  - Make it yours: change colour, type, spacing and radius tokens
  - Keep it small: only the components your journey needs
- Speaker notes:

  - Team chưa có design system thì đừng viết component từ đầu.

  1. Chọn một bộ mã nguồn mở. shadcn/ui chép code về repo nên bạn tự bảo trì; ba bộ còn lại cài như thư viện. Đừng trộn hai bộ.

  2. Đổi token: màu, chữ, khoảng cách, bo góc.

  3. Chỉ giữ component mà journey cần.

  - Bốn bộ này license MIT. License của code không đồng nghĩa được dùng thương hiệu của họ [to confirm].

  - Thiếu giờ thì lướt slide này và slide sau.

  > Câu hỏi cho lớp: Journey của bạn cần mấy component?
- 🎨 Visual hint: Ba card line-art, hiện theo ba click.
---


### 27 · DIAGRAM · Found a repo: check, then try
- Kicker: Example · Ant Design
- Title: Found a repo? *Check, then try*
- On-slide:
  - 1. Read the repo: license MIT, latest release, still active
  - 2. Try the components on ant.design
- Speaker notes:

  1. Đọc repo trước: license, bản phát hành gần nhất, còn ai bảo trì không. Ant Design license MIT, ngày chụp 2026-12-08 bản mới nhất là 6.7.3.

  2. Mở trang component, tìm đúng những cái journey cần. Chưa cần tải code về.

  - Không cần fork cả repo. Fork thì bạn phải tự bảo trì cả một thư viện.

  > Câu hỏi cho lớp: Nếu repo này một năm không ai cập nhật, bạn có dùng không?
- 🎨 Visual hint: Hai ảnh chụp thật ngày 2026-12-08 (assets/ant-design/ant-repo.png, ant-components.png).
---


### 28 · DIAGRAM · Install it, change the tokens
- Kicker: Example · Ant Design
- Title: Install it, *change the tokens*
- On-slide:
  - 1. Install, do not fork: update by raising the version
  - 2. Change tokens: one theme object, every component follows
- Speaker notes:

  1. Cài bằng một lệnh, không chép code. Sau này nâng phiên bản là xong.

  2. Đổi token trong một chỗ. Hai thẻ này dùng đúng cùng component, chỉ khác bốn giá trị.


  - Đổi màu xong phải kiểm tra lại contrast.

  - Trang tài liệu của Ant có mục riêng cho AI agent (design.md, LLMs.txt), đưa cho công cụ AI đọc được.

  > Câu hỏi cho lớp: Brand của bạn cần đổi token nào trước?
- 🎨 Visual hint: Ảnh render thật trước và sau khi đổi token (assets/ant-design/ant-demo.png, dựng từ demo.html), ở giữa slide.
---


### 29 · DIAGRAM · One design system, many repos (skip)
- Kicker: Many teams
- Title: One design system, *many repos*
- On-slide:
  - design-system: tokens, components, rules, skills
  - Versioned release: Team A and B use v1.2.0, Team C uses v1.1.0
  - Changes go back as a pull request
  - One team, one repo? Keep it in the project.
- Speaker notes:

  1. Design system là một repo riêng: token, component, rule và skill.

  2. Nó phát hành theo phiên bản. Mỗi team cài một phiên bản cụ thể, không chép tay.

  3. Cần component mới thì dựng tạm, mở issue, gửi pull request, rồi nâng phiên bản. Phải có một người chốt.

  4. Một team làm hết trong một repo thì giữ design system ngay trong dự án.

  - Token đăng nhập để lấy package private không được commit.

  > Câu hỏi cho lớp: Ở team bạn, ai được quyền đổi một component dùng chung?
- 🎨 Visual hint: Sơ đồ: một repo design system, ba repo team, mũi tên phát hành đi xuống, nét đứt pull request đi ngược lên.
---


### 30 · DIAGRAM · Figma to code, checked by you
- Kicker: Recap · Design system into code
- Title: Figma to code, *checked by you*
- On-slide:
  - You name tokens and components in Figma and compare the result by eye. AI does the technical setup.
  - Build in parts and stop after each one: tokens first, then components, each next to Figma.
  - Many teams: one design system, versioned releases, changes come back as pull requests.
  - Your turn · type it in chat: Are your colours and spacing Variables in Figma yet?
- Ví dụ: Không cần.
- Speaker notes:

  - Chúng ta dừng ở đây trước khi sang phần Rules cho AI. Phần đưa design system vào code có ba ý.

  1. Bạn đặt tên token và component trong Figma rồi kiểm bằng mắt. Phần kỹ thuật giao cho công cụ AI.

  2. Chúng ta dựng từng phần và dừng sau mỗi phần: token trước, rồi component, mỗi phần đặt cạnh Figma. Shell và template để sau, làm từ concept page.

  3. Nhiều team dùng chung thì design system là một repo riêng, phát hành theo phiên bản, và thay đổi quay về qua pull request. Một team một repo thì giữ ngay trong dự án.

  - Chỗ này dành cho câu hỏi của bạn. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > Câu hỏi cho lớp: màu và spacing trong file Figma của bạn đã là Variables chưa?

- 🎨 Visual hint: Recap: ba card hàng ngang có line-art nhỏ, một ô tím nhạt cho câu hỏi gõ vào chat. Bốn click.

---


### 31 · SECTION DIVIDER · Rules for AI
- Kicker: 04
- Title: *Rules* for AI
- On-slide:
  - Scope, folder, rules and skills
- Ví dụ: Không cần.
- Speaker notes:

  - Có design system rồi, chưa dựng vội.

  - Chúng ta chốt dựng journey nào, folder ra sao, rồi set up rules và skill. Lần thứ mười và người thứ hai trong team cũng phải dựng đúng.
  - Câu hỏi cho lớp: Mọi người đã viết file rules hay skill cho AI bao giờ chưa?
  - Câu hỏi cho lớp: Theo bạn, rules dùng để làm gì?
  - Câu hỏi cho lớp: Có điều gì bạn phải nhắc AI đi nhắc lại, ví dụ?
- 🎨 Visual hint: Typographic / layout chữ
---


### 32 · DIAGRAM · From shell to journey
- Kicker: Scope
- Title: From shell to journey
- On-slide:
  - One shell, one journey
  - From the start to the goal
  - Not the whole product
  - One shell, one journey
  - Start
  - End
  - Open app
  - Pick dishes
  - Choose delivery time
  - Payment
  - Order placed
- Ví dụ: Không cần.
- Speaker notes:

  - Buổi practice chỉ làm một shell và một journey, chưa phải cả product.

  - Journey là đường chính khi mọi thứ suôn sẻ, từ Open app đến Order placed. Rẽ nhánh và trạng thái lỗi thêm sau.

  - Dựng từ dưới lên: token, component, shell, template, rồi journey.

  - Mỗi màn dùng một template, nằm trong shell và đi kèm flow context.

  - Flow lấy từ user flow hoặc process map ở tuần 4, kèm flow narrative nếu bạn đã viết. AI không tự nghĩ ra flow.

  - Muốn mở rộng thì thêm journey, giữ shell. Journey thứ hai thường ít tốn công hơn, theo lesson Scaling the Prototype. Đây là quan sát, chưa có số đo.

  > Câu hỏi cho lớp: Đường chính của product bạn có mấy màn, và phần nào phải nằm trong shell?
- 🎨 Visual hint: Có diagram SVG line-art
---


### 33 · DIAGRAM · A real project folder
- Kicker: Real project · Urban Farm
- Title: A real project folder
- On-slide:
  - One folder per job: rules, design system, templates, patterns (4 ô)
- Ví dụ: Urban Farm, dự án thật.
- Speaker notes:

  - Đây là folder prototype thật của Urban Farm, app đặt rau củ. Cây thư mục đã rút gọn.

  - AGENTS.md để AI đọc trước. rules/ là cách dựng, design-system/ là token và component.

  - templates/ là bố cục trang, patterns/ là cách màn hình phản ứng.

  - KNOWN-GAPS.md ghi những gì chưa làm, để người xem không tưởng prototype đã đủ.

  > Câu hỏi cho lớp: Folder prototype của bạn đang có chỗ nào để ghi rules?
- 🎨 Visual hint: Cây thư mục thật (rút gọn) bên phải, bốn ô folder line-art bên trái.
---


### 34 · MILESTONE · Keep or drop?
- Title: Keep or drop?
- On-slide:
  - AI builds a screen nicer than your team's design system. Do you keep it, or make it redo the work?
- Ví dụ: Không cần.
- Speaker notes:

  - Chuyện này gặp thật: AI tự thêm một kiểu card trông hay hơn cái team đang dùng.

  - Bạn gõ “keep” hoặc “drop” vào chat, kèm một lý do.

  - Câu trả lời hay gặp: giữ nếu đem đi test ý tưởng, bỏ nếu developer sẽ dựa vào đó, hoặc đưa vào design system trước rồi mới giữ.

  - Phần này nói về cách giữ AI làm đúng quyết định đó ở mọi lần dựng.

  > Câu hỏi cho lớp: Nếu giữ, ai là người thêm nó vào hệ thống?
- 🎨 Visual hint: Điểm dừng thảo luận. Nền tím, line-art hai màn hình.
---


### 35 · NUMBERED · Which rules to set up
- Kicker: Rules file
- Title: Which rules to set up
- On-slide:
  - From the start: Scope, Tokens, Components, Done
  - Second screen: Layout, Data and content
  - Clickable: States
  - Before testing: Accessibility
- Ví dụ: Urban Farm.
- Speaker notes:

  - Rules là những điều AI phải theo mỗi lần dựng. Làm prototype thì viết rule nào, và viết lúc nào? Slide kế là một file rules thật.

  1. Ngay từ đầu: Scope, Tokens, Components, Done. Mới làm thì bốn rule này là đủ.

  2. Có màn thứ hai: Layout và Data and content, để các màn không lệch nhau.

  3. Bấm được rồi: States.

  4. Trước khi cho người khác dùng thử: Accessibility, theo WCAG 2.1 AA.

  - Tám rule này lấy từ prototype Urban Farm.

  - Khi làm với công cụ AI: sửa một layer mỗi lần, chỉ đính kèm file cần, lưu trước khi đổi cấu trúc.

  > Câu hỏi cho lớp: Rule nào trong bốn rule đầu bạn chưa từng dặn AI?
- 🎨 Visual hint: Bốn card line-art, mỗi card một giai đoạn, hiện theo bốn click.
---


### 36 · DIAGRAM · A real rules file
- Kicker: Real project · Urban Farm
- Title: A real rules file
- On-slide:
  - AGENTS.md is a short index
  - Each rule file has Do, Don’t and a Check
- Ví dụ: Urban Farm, dự án thật.
- Speaker notes:

  - Bên trái là AGENTS.md: bốn điều luôn đúng. Phần dưới của file chỉ đường sang từng rule file.

  - Bên phải là rules/tokens.md, rút gọn. Có Do, Don’t và một lệnh Check để biết rule có được giữ hay không.

  - Tách nhỏ như vậy thì AI chỉ đọc file cần cho việc đang làm.

  > Câu hỏi cho lớp: Rule nào của bạn kiểm tra được bằng một bước cụ thể?
- 🎨 Visual hint: Hai khung file chữ mono cùng cỡ: AGENTS.md và rules/tokens.md.
---


### 37 · STATEMENT · Rules you rewrite are yours
- Kicker: Principle
- Title: Rules you\n*rewrite* are yours
- On-slide:
  - Rules borrowed from others aren't yours yet
  - rules.md
  - Show an error when something goes wrong
  - Show each error under its field, and say how to fix it
- Ví dụ: Không cần.
- Speaker notes:

  - Tám rule trong danh sách là bản khởi đầu, rút từ một dự án khác với dự án của bạn.

  - Dựng một lần, bạn sẽ thấy dòng nào AI vẫn vi phạm, dòng nào còn thiếu.

  - Viết lại bằng lời của bạn. Dòng mới thêm đặt ở đầu danh sách.

  - Đổi token hoặc thêm component thì cập nhật cả design-system notes và rules file trong cùng lượt. Rủi ro lệch nhau do một agency kể, chưa phải kết quả đo.

  - Dòng nào chưa bắt được gì thì đánh dấu, chưa xoá. Xem lại sau journey thứ hai.

  > Câu hỏi cho lớp: Thiếu component thì rules file nên bảo AI làm gì: tạo cái gần giống nhất, hay dừng và hỏi?
- 🎨 Visual hint: Có diagram SVG line-art. Nền tím, chữ trắng.
---


### 38 · DIAGRAM · Template or pattern?
- Kicker: Pattern
- Title: Template or *pattern*?
- On-slide:
  - Same screen, two different questions
  - Template: Where does each thing go?
  - Pattern: choose a time. How does the user pick a slot, and what if none fits?
  - A template is a layout. A pattern solves a user task, on one screen or several.
- Ví dụ: Không cần.
- Speaker notes:

  - Template và pattern hay bị lẫn, nên chúng ta nhìn cùng một việc là chọn giờ giao.

  1. Template trả lời “đặt ở đâu”: phần đầu trang, danh sách lựa chọn, tổng tiền, nút.

  2. Pattern trả lời “người dùng làm xong việc này thế nào”: có những lựa chọn nào, cái nào chọn sẵn, và khi hết khung giờ hợp, họ làm gì.

  3. Một pattern có thể đi qua nhiều màn, và dùng được trên nhiều template.

  - GOV.UK Design System gọi pattern là cách làm tốt đã dùng được cho một việc của người dùng.

  > Câu hỏi cho lớp: Trong app của bạn, việc nào của người dùng lặp lại ở nhiều màn?
- 🎨 Visual hint: Hai card: khung khối xám (template) và ảnh Grab chọn khung giờ (`assets/grab/pat-time.jpg`). Ba click.
---


### 39 · DIAGRAM · Turn patterns into design laws
- Kicker: Use case
- Title: Turn patterns into *design laws*
- On-slide:
  - An example shows AI what a pattern looks like. A decision tells it when to use it.
  - Delivery App · Choosing a delivery time
  - 01
  - When
  - There are more than 5 time slots
  - 02
  - Use
  - A scrolling list
  - 03
  - Because
  - Chips stack up on small screens
  - 04
  - Not for
  - Choosing the delivery day
- Ví dụ: Delivery App, màn Chọn thời gian giao: khi có hơn 5 khung giờ, dùng danh sách cuộn.
- Speaker notes:

  - Chỉ đưa HTML mẫu thì AI biết danh sách khung giờ trông thế nào, chưa biết khi nào dùng. Không chắc là AI quay về default.

  - Viết thành một dòng bốn phần thì AI có lý do để chọn.

  1. When: có hơn 5 khung giờ.

  2. Use: danh sách cuộn.

  3. Because: chip bị chồng trên màn nhỏ.

  4. Not for: chọn ngày giao.

  - Thấy AI lặp một lỗi thì ghi vào rules file ngay. Ví dụ: chữ trắng trên nền vàng.

  - Nguồn: lời kể của người dùng trên Reddit [11], chưa phải nghiên cứu đo.

  - Nếu có người hỏi khác gì rules: rules giữ giới hạn chung, dòng này nói khi nào chọn pattern nào.

  > Câu hỏi cho lớp: Viết vào chat một dòng bốn phần cho một màn trong dự án của bạn?
- 🎨 Visual hint: TYPOGRAPHIC. Tiêu đề, câu mô tả và một thẻ bốn dòng: When, Use, Because, Not for.
---


### 40 · DIAGRAM · A real pattern file
- Kicker: Real project · Urban Farm
- Title: A real pattern file
- On-slide:
  - The same four parts, written for one real screen
- Ví dụ: Urban Farm, dự án thật.
- Speaker notes:

  - File thật cho màn chọn cách nhận hàng, đúng bốn phần vừa học.

  - When: mở Delivery type từ Check out. Use: chọn cách nhận, rồi quầy hoặc địa chỉ, rồi ngày giờ.

  - Because: tự đến lấy và giao hàng cần thông tin khác nhau. Not for: đổi lịch subscription.

  - Phần dưới của file còn ghi bảng state và những điều chưa biết.

  > Câu hỏi cho lớp: Pattern của bạn thiếu phần nào trong bốn phần?
- 🎨 Visual hint: Ảnh bốn dòng đầu của patterns/delivery-choice.md.
---


### 41 · NUMBERED · Which skills to build
- Kicker: Skills
- Title: Which skills to build
- On-slide:
  - Set up design system
  - Build a screen (start here)
  - Write a pattern
  - Review the prototype (start here)
  - A rule is always true. A skill is steps you run again and again.
- Ví dụ: Urban Farm.
- Speaker notes:

  - Skill dành cho việc bạn làm lại nhiều lần theo cùng các bước.

  1. Set up design system: chạy lúc bắt đầu dự án.

  2. Build a screen: chọn template, đọc pattern, dựng, tự kiểm tra.

  3. Write a pattern: khi một cách tương tác lặp lại.

  4. Review the prototype: chạy trước khi gửi link.

  - Mới làm thì viết hai skill: Build a screen và Review the prototype.

  - Bốn skill này là đề xuất của khoá, chưa thử với lớp thật.

  > Câu hỏi cho lớp: Việc nào bạn đã dặn AI lại từ đầu hơn hai lần?
- 🎨 Visual hint: Trái: bốn card skill có line-art; phải: các bước của Build a screen; dưới: một câu phân biệt.
---


### 42 · DIAGRAM · Which skills to build
- Kicker: Example
- Title: Which skills to build
- On-slide:
  - Design system: ds-audit, ds-extract-tokens, ds-wrap-component, ds-docs-page
  - Prototype: prototype-setup, prototype-screen, prototype-verify, prototype-test-prep
- Ví dụ: Không cần.
- Speaker notes:

  - Đây là một ví dụ về bộ skill cho một prototype. Bạn không cần viết đủ tám cái ngay từ đầu.

  1. Nhóm ds- lo design system: kiểm kê, lấy token, thêm component, làm trang tài liệu.

  2. Nhóm prototype- lo việc làm prototype: dựng folder, thêm màn hình, kiểm tra, chuẩn bị usability test.

  - Mới làm thì bắt đầu với prototype-screen và prototype-verify, tương ứng Build a screen và Review the prototype ở slide trước.

  > Câu hỏi cho lớp: Trong tám skill này, việc nào bạn đang làm tay nhiều nhất?
- 🎨 Visual hint: Hai ảnh bảng, hiện theo hai click.
---


### 43 · DIAGRAM · Tell AI what to follow
- Kicker: Recap · Rules for AI
- Title: Tell AI *what to follow*
- On-slide:
  - Rules hold the limits that are always true. Keep the ones you would still defend.
  - A pattern is a decision: when, use, because, not for. An example alone does not tell AI when.
  - A skill is steps you run again and again. Start with Build a screen and Review the prototype.
  - Your turn · type it in chat: Which job have you told AI more than twice?
- Ví dụ: Không cần.
- Speaker notes:

  - Chúng ta dừng ở đây trước khi sang phần Build and check. Phần Rules cho AI có ba ý.

  1. Rules giữ những giới hạn luôn đúng. Chúng ta chỉ giữ những rule còn bảo vệ được.

  2. Pattern viết thành một quyết định bốn phần: when, use, because, not for. Chỉ đưa HTML mẫu thì AI chưa biết khi nào dùng.

  3. Skill là các bước chúng ta lặp lại. Mới làm thì bắt đầu với hai skill: Build a screen và Review the prototype.

  - Chỗ này dành cho câu hỏi của bạn. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > Câu hỏi cho lớp: việc nào bạn đã dặn AI lại từ đầu hơn hai lần?

- 🎨 Visual hint: Recap: ba card hàng ngang có line-art nhỏ, một ô tím nhạt cho câu hỏi gõ vào chat. Bốn click.

---


### 44 · SECTION DIVIDER · Build and check
- Kicker: 05
- Title: Build and check
- On-slide:
  - From One View to a real prototype
- Ví dụ: Không cần.
- Speaker notes:

  - Rules và skill đã có, giờ dựng prototype thật, kiểm tra và sửa.

  - Dựng hai lượt: One View từ concept page, rồi Second View từ One View và flow. Mỗi lượt đều có bước kiểm.
  - Câu hỏi cho lớp: Mọi người đã từng dựng prototype với AI chưa?
  - Câu hỏi cho lớp: Theo bạn, kiểm một prototype AI dựng thì kiểm những gì?
- 🎨 Visual hint: Typographic / layout chữ

---


### 45 · PROCESS · Build twice: One View, then Second View
- Kicker: Process
- Title: Build twice: One View, then Second View
- On-slide:
  - One View, from concept pages: 01 Break down, 02 Build the parts, 03 Check the pages
  - Second View, from One View and your flow: 01 Plan screens, 02 Build the journey, 03 Check and fix
- Ví dụ: Không cần.
- Speaker notes:

  - Dựng prototype là dựng hai lượt, mỗi lượt một đầu vào.

  1. Lượt một dựng One View từ concept page: các trang bạn đã thiết kế trong Figma hoặc có ảnh chụp. AI tách ra, bạn duyệt, rồi AI dựng từng bộ phận.

  2. Lượt hai dựng Second View, tức prototype thật: lấy One View, thêm flow và requirement, rồi dựng từng màn của journey.

  - Rules và skill đã set up từ phần trước, cả hai lượt đều dùng.

  - Thứ tự này là phương pháp của khoá, chưa có nguồn chính thức nào quy định và chưa có nghiên cứu đo hiệu quả.

  > Câu hỏi cho lớp: Team bạn đang có concept page ở đâu, Figma hay ảnh chụp?

- 🎨 Visual hint: Nền đen, hai hàng: tên lượt bên trái, ba card trắng bên phải.

---


### 46 · IMAGE · Start from concept pages
- Kicker: One View · input
- Title: Start from concept pages
- On-slide:
  - From Figma or screenshots. Urban Farm: 11 screens
  - Ảnh: 11 màn concept của Urban Farm
- Ví dụ: Không cần.
- Speaker notes:

  - Đầu vào của One View là các trang concept: bạn đã thiết kế xem app trông ra sao, chưa cần chạy được.

  - Đây là 11 màn của Urban Farm, app đặt rau củ: trang chủ, khám phá, chi tiết túi rau, giỏ, thanh toán, giao hàng, tài khoản, hoạt động.

  - Concept có thể là frame trong Figma, hoặc ảnh chụp từng màn. Có Figma thì AI đọc được màu và component. Chỉ có ảnh thì AI phải đoán, bạn nhớ dặn nó đánh dấu giá trị đoán.

  - Đưa ảnh thì đưa từng màn, đừng dồn tất cả vào một ảnh như slide này. Ảnh quá to thì AI dễ bỏ sót chi tiết.

  - Chưa cần đủ cả app. Bắt đầu với các màn chính của journey, thường năm đến mười màn là đủ để thấy chỗ lặp.

  > Câu hỏi cho lớp: Trong 11 màn này, bạn thấy thứ gì lặp lại?

- 🎨 Visual hint: Ảnh `assets/urban-farm/concept-pages.webp` full width.

---


### 47 · NUMBERED · Ask AI to break them down
- Kicker: How to
- Title: Ask AI to break them down
- On-slide:
  - 01 Attach the pages; 02 Ask for a breakdown, no code yet; 03 Correct the list; 04 Then build
  - Prompt: "Here are the concept pages of our app. I don’t code. Don’t build yet. Break them down for me: 1. Colours, text styles and spacing 2. Components that repeat 3. The shell: what stays on every screen 4. Templates: group pages with the same layout. Tell me what looks inconsistent or missing, and ask me."
- Ví dụ: Không cần.
- Speaker notes:

  - Đừng bảo AI “dựng app này” ngay. Xin nó đọc các trang và tách ra trước.

  1. Đính các trang, mỗi màn một frame hoặc một ảnh.

  2. Dán prompt. Ý chính: chưa dựng, hãy liệt kê token, component, shell và template.

  3. Đọc danh sách và sửa. Hay gặp nhất: AI tạo mỗi trang một template. Một app cỡ này thường chỉ cần hai đến bốn template, bạn bảo nó gộp lại.

  4. Duyệt xong mới cho dựng. Sửa một dòng trong danh sách rẻ hơn sửa mười một màn.

  - Câu cuối của prompt quan trọng: concept thường có chỗ không khớp nhau. AI nên hỏi, đừng tự chọn.

  > Câu hỏi cho lớp: Concept của bạn có chỗ nào hai màn làm khác nhau không?

- 🎨 Visual hint: Layout How to: bên trái bốn bước đánh số, bên phải khung Prompt.

---


### 48 · DIAGRAM · 11 pages, one shell, a few templates
- Kicker: One View · breakdown
- Title: 11 pages, one shell, a few templates
- On-slide:
  - Browse (Main, Explore, Activities), Summary (Cart, Check out, Success), Form (Delivery type, Payment), You decide (Curated details, Account, Subscription)
  - Shell: one for all pages, a header plus an optional bottom area
- Ví dụ: Không cần.
- Speaker notes:

  - Đây là bản phân rã gợi ý cho Urban Farm. Của bạn sẽ khác, quan trọng là nhìn theo bố cục, đừng nhìn theo nội dung.

  1. Browse: trang chủ, khám phá, hoạt động. Người dùng lướt xem.

  2. Summary: giỏ, thanh toán, đặt thành công. Đọc thông tin rồi làm một bước tiếp.

  3. Form: cách giao và cách trả tiền. Chọn hoặc nhập rồi gửi.

  4. Chi tiết túi rau, tài khoản, gói đăng ký chưa rõ thuộc nhóm nào. AI nên hỏi và bạn quyết: gộp vào template có sẵn hay thêm template mới.

  5. Shell chỉ có một: thanh đầu trang, cộng phần đáy tuỳ màn.

  - Prototype thật của Urban Farm có một shell và ba template tên Browse, Summary, Form. Browse hiện còn là bản nháp, chưa màn nào dùng. Cách xếp các màn vào nhóm ở đây là đề xuất để dạy.

  > Câu hỏi cho lớp: Bạn sẽ xếp màn chi tiết túi rau vào đâu?

- 🎨 Visual hint: Bốn card nhóm chứa ảnh cắt từng màn (nhóm "You decide" viền đứt), một thanh Shell ở dưới.

---


### 49 · DIAGRAM · Build from the bottom up
- Kicker: One View · build
- Title: Build from the bottom up
- On-slide:
  - 01 Parts: tokens and components; 02 Shell; 03 Templates; 04 Pages
  - Stop after each step. Check, then say “next”.
- Ví dụ: Không cần.
- Speaker notes:

  - Nhìn trang để tách thì đi từ trên xuống. Còn dựng thì đi từ dưới lên.

  1. Token và component trước. Phần này đã làm ở phần Design system, giờ bổ sung component concept cần mà chưa có.

  2. Shell: một khung trống, xem ở cả độ rộng điện thoại và máy tính.

  3. Template: mỗi kiểu trang một khung, bên trong là chỗ trống.

  4. Page: đổ nội dung thật vào template rồi đặt cạnh concept. Lệch thì sửa ở bộ phận bên dưới, đừng vá riêng trang đó.

  - Prompt cho cả bốn bước: “Build in this order: tokens, components, shell, templates, pages. Stop after each one. Show me the page next to my concept and wait.”

  > Câu hỏi cho lớp: Nếu một page lệch concept, bạn sửa ở đâu trước?

- 🎨 Visual hint: Bốn card line-art ngang hàng, một dòng nhắc ở dưới.

---


### 50 · DIAGRAM · One View is ready when…
- Kicker: One View · check
- Title: One View is ready when…
- On-slide:
  - Same parts; Real content; All states; One place to look
- Ví dụ: Không cần.
- Speaker notes:

  - Trước khi sang Second View, kiểm bốn điều.

  1. Trang nào cũng ráp từ cùng bộ phận. Trang trông giống ảnh mà dùng nút riêng thì chưa đạt.

  2. Thử nội dung thật: tên dài, giá thật, sản phẩm thiếu ảnh.

  3. Concept thường chỉ vẽ đường thuận. Giỏ trống, đang tải, thanh toán lỗi phải thêm vào template.

  4. Có một trang xem được hết token, component và template. Trong khoá, đó là design-system.html.

  - Xong bốn điều này thì lượt hai nhanh hơn nhiều, vì AI chỉ còn việc ráp.

  > Câu hỏi cho lớp: Concept của bạn đang thiếu trạng thái nào?

- 🎨 Visual hint: Bốn card line-art ngang hàng.

---


### 51 · DIAGRAM · The Second View
- Kicker: The real prototype
- Title: The *Second View*
- On-slide:
  - A real prototype, built from One View
  - Fix it in One View, then let the rules carry it across
  - Only the token layer updates by itself
  - Everything else takes a prompt with rules
  - One View
  - The Second View
  - Token
  - Component
  - Template
  - Token changed
  - The real prototype
  - rebuilt
  - with a prompt
  - automatic
  - rules
- Ví dụ: Không cần.
- Speaker notes:

  - One View xong rồi thì tới lượt dựng thứ hai.

  - Đổi màu chính trong token thì nút ở cả năm màn đổi theo. Đổi tên một mục menu trong shell thì AI không tự biết.

  - The Second View là prototype thật chạy trong trình duyệt. One View cho biết thế nào là đúng, còn đây là nơi áp vào flow của bạn.

  - Chỉ token tự cập nhật, vì trang design-system.html và các màn cùng dùng tokens.css (theo lesson Scaling the Prototype).

  - Component và template cần một prompt có quy tắc: sửa ở nguồn, dựng lại phần bị ảnh hưởng, rồi review.

  - Nhiều demo nói “tự động cập nhật” mà không nói layer nào. Thứ chúng ta cần là cập nhật tin được.

  Nếu có người hỏi sửa thẳng ở prototype được không: được, nhưng lỗi dễ quay lại.

  > Câu hỏi cho lớp: Trong prototype của bạn, thay đổi nào sẽ phải đi qua prompt?
- 🎨 Visual hint: Có diagram SVG line-art

---


### 52 · IMAGE · Build prototype from a flow

- Kicker: Feed the build · 1
- Title: Build prototype from a *flow*
- On-slide:
  - Ảnh process map Travel Buddy
  - Steps and actors
  - Decisions
  - Gaps
  - Prompt mẫu
- Speaker notes:

- Dựng Second View thì AI cần biết đi đâu trước. User flow hoặc process map đã làm ở buổi 4 cho nó điều đó.
1. Đây là process map của Travel Buddy: mỗi cột là một actor, mỗi ô là một bước.
2. Steps and actors: ai làm gì, theo thứ tự nào. Từ đó AI biết cần những màn nào.
3. Decisions: nhánh “có” và “không” đều phải dựng, không chỉ đường thuận.
4. Gaps: ô màu cam là bước chưa có nguồn. Dặn AI hỏi lại, đừng tự nghĩ ra.
5. Prompt: dựng từng đoạn của map, đừng dựng cả map một lượt.
- Đưa cho AI bản markdown hoặc bảng đã kiểm tra, kèm ảnh sơ đồ nếu cần. Chữ thì AI đọc chắc hơn ảnh.

> Câu hỏi cho lớp: Flow của bạn có nhánh nào chưa vẽ?

- 🎨 Visual hint: Ảnh assets/process-map-flow.png, ba card và prompt vẽ thành ô chat

---


### 53 · IMAGE · Or build from a PRD

- Kicker: Feed the build · 2
- Title: Or build from a *PRD*
- On-slide:
  - Ảnh PRD markdown cho tab Plan của Travel Buddy
  - Save it as .md
  - Acceptance criteria
  - Open questions
  - Prompt mẫu
- Speaker notes:

- Cách thứ hai: dựng từ PRD. Ví dụ này là PRD cho tab Plan của Travel Buddy.
1. Một file: tóm tắt, vấn đề, người dùng, user story, rồi bảng requirement kèm tiêu chí nghiệm thu.
2. Save it as .md: PRD đang nằm trong Word, Google Docs hay slide thì chuyển sang file markdown trong project. AI đọc được, và bạn sửa một chỗ.
3. Acceptance criteria: mỗi requirement có tiêu chí đi kèm. Dựng xong thì đi từng dòng để kiểm tra.
4. Chỗ chưa biết ghi [to confirm]. PRD này cũng ghi rõ mục tiêu 80% chưa ai xác nhận.
5. Prompt: dựng phần Must have trước, và dặn AI hỏi lại chỗ chưa xác nhận.

> Câu hỏi cho lớp: PRD của bạn có dòng nào kiểm tra được bằng đúng hoặc sai?

- 🎨 Visual hint: Ảnh assets/plan-prd.png, ba card và prompt vẽ thành ô chat

---


### 54 · DIAGRAM · Requirements tied to elements (skip)
- Kicker: Use case
- Title: Requirements tied to *elements*
- On-slide:
  - Each requirement has an ID: R1, R2, R3
  - Each element carries the ID of the requirement it meets
  - A requirement with no element is a gap
  - The reviewer decides: add it or drop the requirement
  - Screen
  - Payment
  - Code field
  - R1
  - Order summary
  - Payment
  - R2
  - Requirement
  - R1 Discount code
  - R2 One-tap payment
  - R3 Delivery fee
  - gap
- Ví dụ: Không cần.
- Speaker notes:

  - Màn Payment trông đủ: có ô mã giảm giá, có nút trả tiền. Phí vận chuyển ở đâu?

  - Element nào thể hiện requirement nào thì mang ID đó. R3 không element nào mang, nên lòi ra chỗ hở.

  - Element không có ID thì hỏi: nó ở đây để làm gì?

  - AI gắn ID và liệt kê chỗ hở. Bạn quyết bổ sung hay bỏ requirement.

  - Requirement rút từ problem brief và hướng đã chọn [to confirm]. Đây là cách một số designer đang làm, chưa phải chuẩn ngành và chưa có nguồn công khai [to confirm].

  Slide tuỳ chọn: trễ giờ thì cắt slide này đầu tiên.

  > Câu hỏi cho lớp: Màn quan trọng nhất của bạn bắt buộc phải có gì? Gõ một requirement vào chat.
- 🎨 Visual hint: Có diagram SVG line-art

---


### 55 · DIAGRAM · Start building with two prompts
- Kicker: One View ready · build the Second View
- Title: Start building with *two prompts*
- On-slide:
  - 1. Plan first: ask for a Screen plan, no code yet; use the existing shell and templates
  - 2. Then screen by screen: build screen 1 from the plan, stop to check before screen 2
- Speaker notes:

  - Có One View rồi thì cũng đừng bảo AI “làm cả journey” ngay.

  1. Prompt đầu chỉ xin Screen plan, chưa viết code. Bạn sửa plan ở đây vì sửa chữ rẻ hơn sửa màn. Màn nào không có template hợp cũng lộ ra từ lúc này.

  2. Prompt thứ hai dựng một màn rồi dừng. Màn đó ổn thì mới dựng màn tiếp.

  - Chỗ trong ngoặc vuông là bạn điền: journey, người dùng, câu hỏi muốn kiểm.

  > Câu hỏi cho lớp: Journey của bạn viết trong một câu là gì?
- 🎨 Visual hint: Hai hàng: trái là line-art và tên bước, phải là prompt vẽ thành ô chat. Hai click.

---


### 56 · IMAGE · Design in Figma, built as prototype

- Kicker: Real project · Urban Farm
- Title: Design in Figma, built as prototype
- On-slide:
  - Figma
  - Prototype
  - What stayed the same? What changed? Which change would you keep?
- Speaker notes:

- Cùng màn Delivery type: bên trái là thiết kế Figma, bên phải là prototype chạy được.
1. Figma
- Bạn nhìn thứ tự các khối và các lựa chọn.
2. Prototype
- Bản này có thêm tiêu đề lớn, thẻ bọc từng khối, phí giao €3,90, ba quầy khác nhau, và dùng radio thay cho checkbox ở danh sách quầy.
3. Câu hỏi
- Chỗ khác nào là cố ý, chỗ nào AI tự thêm? Muốn biết thì đối chiếu với pattern và rules file. Sai thật thì câu tiếp theo là sửa ở đâu.

> Câu hỏi cho lớp: Trong các chỗ khác, bạn giữ chỗ nào?

- 🎨 Visual hint: Hai ảnh màn Delivery type

---


### 57 · DIAGRAM · Orange buttons everywhere. Where do you fix it?

- Kicker: Scenario
- Title: Orange buttons everywhere. Where do you fix it?
- On-slide:
  - Token
  - Component
  - Screen
- Speaker notes:

- Năm màn cùng cam. Phản xạ đầu tiên thường là bảo AI sửa từng màn, rồi màn thứ sáu dựng ra vẫn cam.
- Trước khi sửa, bạn hỏi: lỗi này có sai ở nhiều hơn một màn không? Sửa ở layer rộng nhất mà lỗi còn đúng.
1. Token
- Link và icon cũng cam nghĩa là màu chính đang sai.
2. Component
- Chỉ nút cam thì lỗi nằm trong nút. Đổi token lúc này là đổi nhầm cả những chỗ đang đúng.
3. Màn hình
- Chỉ một màn cam thì sửa màn đó thôi.
- Lỗi bố cục thì hỏi tương tự với template: cả shell hay một loại màn. Màn không dẫn đi đâu thì sửa ở flow.
- Sửa thấp quá (fix too low) thì lỗi quay lại. Đẩy cao quá (push too high) thì hệ thống đầy thứ chỉ một màn cần.
Nguồn: layer ladder của lesson Scaling the Prototype, gốc có bốn bậc. Gộp shell vào template là cách xếp của chương trình.

> Câu hỏi cho lớp: Lỗi nào bạn từng phải nhắc AI sửa hơn một lần?

- 🎨 Visual hint: Năm điện thoại line-art, ba card

---


### 58 · COMPARE · Figma is green, the build is dark
- Kicker: Real project · Urban Farm
- Title: Figma is green, the build is dark
- On-slide:
  - Every screen has the dark button. Where do you fix it?
  - Component: the wrapper never asks for the primary colour
- Ví dụ: Urban Farm, dự án thật.
- Speaker notes:

  - Figma vẽ nút Check out màu xanh. Bản dựng ra nút màu tối, và màn nào cũng vậy.

  - Cho lớp chọn trước: sửa ở token, component hay từng màn?

  1. Component: Btn trong design-system/components/actions.js truyền variant contained mà không truyền màu, nên thư viện lấy màu tối mặc định.

  - Ví dụ về token trong cùng dự án: tokens.css làm màu xanh của Figma đậm hơn để đạt WCAG AA, chỉ sửa một chỗ.

  - Ảnh chụp ngày 2026-12-08.

  > Câu hỏi cho lớp: Nếu chỉ sửa màn Cart thì chuyện gì xảy ra ở Check out?
- 🎨 Visual hint: Hai nút Check out, Figma và prototype; đáp án hiện sau một click.

---


### 59 · MILESTONE · Who catches it?

- Kicker: (không có)
- Title: Who catches it?
- On-slide:
  - AI reads your rules and still misses one. How do you find out before your users do?
- Speaker notes:

- Rules file viết rồi mà AI vẫn sót, chuyện này gặp thường.
- Bạn gõ vào chat cách mình đang phát hiện lỗi: tự mở từng màn, nhờ đồng nghiệp, hay chưa kiểm.
- Trang sau là một cách để máy kiểm thay chúng ta.

> Câu hỏi cho lớp: Lỗi nào bạn chỉ phát hiện khi người khác đã xem prototype?

- 🎨 Visual hint: Nền tím, line-art

---


### 60 · DIAGRAM · What is a hook?
- Kicker: Advanced
- Title: What is a *hook*?
- On-slide:
  - A check that runs every time AI finishes a task
  - A rules file is only a reminder; a hook runs even if no one remembers
  - For clear pass-or-fail rules, like missing states or hand-typed colours
  - When
  - AI finishes the delivery time screen
  - Hook runs
  - Loading, empty and error states there? Any hand-typed colours?
  - Result
  - Flags errors before you even open the screen
- Ví dụ: Delivery App, màn Chọn thời gian giao; AI dựng xong thì hook kiểm tra state và token.
- Speaker notes:

  - Rules file là lời nhắc, AI đọc rồi vẫn có thể sót. Hook là bước kiểm tra tự chạy.

  - Ví dụ: AI dựng xong màn Choose delivery time, hook soát state loading, empty, error và mã màu viết tay.

  - Ba thời điểm: trước khi AI làm thì chặn (sửa file token); sau mỗi lần sửa thì kiểm (tương phản, vùng chạm 44 px, một h1); xong lượt thì báo phần chưa làm.

  - Hook chỉ bắt được lỗi đúng sai rõ. Dễ dùng hay không vẫn cần người xem, và người dùng thật ở Lesson 6.

  - Hook chạy lệnh trên máy bạn. Nhờ developer cài, cho security xem lệnh trước khi dùng.

  - Phần này nâng cao. Cách cài khác nhau theo công cụ; ghép hook với design system là đề xuất của khoá, chưa đo.

  > Câu hỏi cho lớp: Quy tắc nào bạn muốn máy tự kiểm thay vì nhờ AI nhớ?
- 🎨 Visual hint: SCHEMATIC. Trái: tiêu đề và ba dòng; phải: ba thẻ dọc nối bằng mũi tên.

---


### 61 · DIAGRAM · The system map
- Kicker: Recap
- Title: The system *map*
- On-slide:
  - Question
  - One View: Token, Component, Template + shell
  - Flow + requirements
  - Rules + skill
  - AI build
  - Hook (advanced)
  - The Second View
  - Review, share, test
  - Fix at the widest layer
- Ví dụ: Không cần.
- Speaker notes:

  - Đây là cả buổi trong một hình, từ câu hỏi đến vòng sửa.

  1. Câu hỏi đi trước: nó quyết định bạn cần gì ở ba đầu vào. Ba đầu vào là One View, flow kèm requirement, và rules kèm skill.

  2. AI lắp ráp từ ba đầu vào đó và cho ra The Second View. Hook là phần nâng cao, kiểm mỗi lần dựng.

  3. Bạn review, chia sẻ và cho người dùng test.

  4. Lỗi quay về layer rộng nhất mà nó còn đúng, không vá ở từng màn. Lỗi chỉ của một màn thì sửa ở màn đó.

  - Hình này là cách khoá xếp lại, chưa phải chuẩn ngành.

  > Câu hỏi cho lớp: Trong team bạn, ô nào đang trống?
- 🎨 Visual hint: Sơ đồ quan hệ, hiện theo bốn click; đường nét đứt là vòng sửa.

---


### 62 · DIAGRAM · One View, then Second View
- Kicker: Recap · Build and check
- Title: One View, then *Second View*
- On-slide:
  - One View comes from concept pages: AI breaks them down first, then you build bottom up and stop after each step.
  - The Second View is built from One View and your flow, one screen at a time.
  - Fix at the widest layer where the error is still true. Only tokens update by themselves.
  - Your turn · type it in chat: Which of your screens would share a template?
- Ví dụ: Không cần.
- Speaker notes:

  - Chúng ta dừng ở đây trước khi sang quiz. Phần Build and check có ba ý.

  1. One View dựng từ concept page. AI tách ra trước, chúng ta duyệt, rồi dựng từ dưới lên và dừng sau mỗi bước.

  2. The Second View dựng từ One View và flow, mỗi lần một màn.

  3. Lỗi sửa ở layer rộng nhất mà nó còn đúng. Chỉ token tự cập nhật, còn component và template cần một prompt có quy tắc. Hook chỉ bắt được lỗi có đúng sai rõ.

  - Chỗ này dành cho câu hỏi của bạn. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > Câu hỏi cho lớp: những màn nào trong prototype của bạn dùng chung một template?

- 🎨 Visual hint: Recap: ba card hàng ngang có line-art nhỏ, một ô tím nhạt cho câu hỏi gõ vào chat. Bốn click.

---


### 63 · MILESTONE · Quick check
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  - Chúng ta dừng một chút xem còn nhớ gì từ phần vừa học.

  - Không chấm điểm, chọn sai cũng không sao. Gõ đáp án vào chat.
- 🎨 Visual hint: TYPOGRAPHIC. Nền tím; line-art trắng hai người đang trò chuyện phía trên tiêu đề.

---


### 64 · NUMBERED · Quick check 2
- Kicker: Quick check
- Title: Which job suits *a hook?*
- On-slide:
  - A · Catching hand-typed colours outside the tokens
  - B · Judging whether a screen is easy to use
  - C · Choosing which flow to build first
  - D · Deciding whether to add a new component
  - E · Explaining the rationale to stakeholders
  - Hiện sau một click: Answer: A. Hooks suit clear pass-or-fail errors. Usability still needs your judgement.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  - Mỗi người gõ một chữ cái vào chat.

  - Click: đáp án A.

  - A máy kiểm được mỗi khi AI làm xong một việc.

  - Bốn việc còn lại cần bạn phán đoán.

  > Câu hỏi cho lớp: Việc nào hợp để giao cho hook?
- 🎨 Visual hint: TYPOGRAPHIC. Năm lựa chọn chữ cái tím, ngăn bằng đường kẻ mảnh; khung đáp án ở dưới hiện sau một click.

---


### 65 · SECTION DIVIDER · Share prototype
- Kicker: 06
- Title: Share *prototype*
- On-slide:
  - Getting the prototype to your team
- Ví dụ: Không cần.
- Speaker notes:

  - Prototype chạy được rồi thì đưa đến người cần xem.

  - Có ba cách, mỗi cách hợp một tình huống.
  - Câu hỏi cho lớp: Bạn thường gửi prototype cho team bằng cách nào?
  - Câu hỏi cho lớp: Theo bạn, gửi một đường link thì cần lưu ý gì?
- 🎨 Visual hint: TYPOGRAPHIC. Section divider nền vàng, số 05 lớn.
---


### 66 · COMPARE · Code prototypes aren't Figma
- Kicker: Why it matters
- Title: Code prototypes *aren't Figma*
- On-slide:
  - With Figma you send a file link and viewers comment straight away
  - A code prototype needs a link stakeholders can open
  - How you share decides which version is the latest
  - Figma
  - Design
  - Link
  - View, comment
  - Prototype code
  - Code
  - Share?
  - View, feedback
- Ví dụ: Figma gửi link và comment ngay; prototype code cần một đường dẫn để mở.
- Speaker notes:

  - Figma: gửi link, người xem comment ngay.

  - Prototype code không có sẵn bước đó, nên chúng ta phải chọn cách chia sẻ.

  - Nếu có người hỏi sao không gửi file Figma: stakeholder cần xem prototype chạy được.

  > Câu hỏi cho lớp: Bạn thường chia sẻ prototype cho ai?
- 🎨 Visual hint: TWO CARDS. So sánh Figma và Prototype code.
---


### 67 · COMPARE · Three ways to share a prototype
- Kicker: Compare
- Title: Three ways to *share a prototype*
- On-slide:
  - Option 1
  - Send an HTML file
  - Hard to track the latest version
  - Everyone keeps their own copy
  - Option 2
  - Live site
  - One single link
  - Host on GitHub, send to stakeholders
  - Option 3 · optional
  - Prototype hub
  - One place for all the product's prototypes
- Ví dụ: prototype.html gửi qua Slack, so với một link GitHub Pages.
- Speaker notes:

  1. Gửi file HTML: dễ nhất, khó theo dõi.

  2. Live site: mặc định nên dùng.

  3. Prototype hub: chỉ cần khi nhiều prototype đến mức khó tìm.

  > Câu hỏi cho lớp: Cách bạn đang dùng có cho biết bản nào mới nhất không?
- 🎨 Visual hint: SCHEMATIC. Ba card line-art xếp từ đơn giản đến đầy đủ. Nền đen, chữ trắng, card trắng.
---


### 68 · MILESTONE · Send the link?
- Title: Send the link?
- On-slide:
  - The prototype holds real customer data. A stakeholder needs to see it now. Do you send the link?
- Ví dụ: Không cần.
- Speaker notes:

  - Ví dụ: màn Orders của Delivery App đang hiện tên, số điện thoại và địa chỉ của khách thật.

  - Bạn gõ “send” hoặc “don’t” vào chat, kèm một lý do.

  - Link public thì ai có link cũng mở được, và link dễ bị chuyển tiếp.

  - Cách làm nên theo: thay bằng dữ liệu giả hoặc đã ẩn danh rồi mới gửi. Đã lỡ đưa lên thì gỡ site và báo người phụ trách dữ liệu.

  - Chuyện thật: hãng bảo mật RedAccess nói trong khoảng 380.000 app public do AI dựng, khoảng 5.000 app lộ dữ liệu nhạy cảm của công ty. Đây là số của chính hãng, không tả cách đo, và các nền tảng phản đối.

  - Một nghiên cứu preprint kiểm 200 web app vibe-code đã deploy, 182 app có ít nhất một lỗ hổng. Cả hai nguồn đều không đo prototype HTML tĩnh.

  > Câu hỏi cho lớp: Công ty bạn cho ai quyết định chuyện này?
- 🎨 Visual hint: Điểm dừng thảo luận. Nền tím, line-art màn hình và link.
---


### 69 · DIAGRAM · Prototype hub
- Kicker: Option 3
- Title: Prototype *hub*
- On-slide:
  - One place for all the product's prototypes
  - Each prototype has a link, an update date and an owner
  - Use it when there are many prototypes and they're hard to find
  - Prototype hub
  - Onboarding
  - link · date · owner
  - Checkout
  - link · date · owner
  - Dashboard
  - link · date · owner
  - Prototype
  - Prototype
  - Prototype
- Ví dụ: Hub liệt kê Onboarding, Checkout, Dashboard; mỗi dòng có link, ngày cập nhật và người phụ trách.
- Speaker notes:

  - Hub là một trang liệt kê mọi prototype, để team khỏi hỏi “link ở đâu”.

  - Tuỳ chọn. Vài prototype thì live site là đủ.

  - Có thể là một trang của One shared brain hoặc hub riêng [to confirm].

  - Hết phần nội dung, chúng ta sang hỏi đáp.

  - Nếu thiếu giờ, bạn có thể lướt qua slide này.

  > Câu hỏi cho lớp: Product của bạn đang có bao nhiêu prototype?
- 🎨 Visual hint: SCHEMATIC. Một thẻ hub liệt kê các prototype.

---


### 70 · DIAGRAM · One link everyone can open
- Kicker: Recap · Share prototype
- Title: One link *everyone can open*
- On-slide:
  - A code prototype is not a Figma file. It needs its own way to reach your team.
  - Sending an HTML file is easy but hard to track. A live site is the default. A hub only when prototypes pile up.
  - A public page opens for anyone with the link. Check the file list and keep only fake data before you push.
  - Your turn · type it in chat: Where would your team find the latest version today?
- Ví dụ: Không cần.
- Speaker notes:

  - Chúng ta dừng ở đây trước khi sang phần Q&A và Practice. Phần Share prototype có ba ý.

  1. Prototype viết bằng code không có link chia sẻ sẵn như Figma, nên cần một cách gửi riêng.

  2. Gửi file HTML thì dễ nhưng khó biết bản nào mới nhất. Live site là mặc định. Prototype hub chỉ cần khi có nhiều prototype đến mức khó tìm.

  3. Trang public thì ai có link cũng mở được. Trước khi push, chúng ta đọc lại danh sách file và chỉ để dữ liệu giả.

  - Chỗ này dành cho câu hỏi của bạn. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > Câu hỏi cho lớp: hiện giờ team bạn tìm bản prototype mới nhất ở đâu?

- 🎨 Visual hint: Recap: ba card hàng ngang có line-art nhỏ, một ô tím nhạt cho câu hỏi gõ vào chat. Bốn click.

---


### 71 · STATEMENT · Q&A
- Kicker: Your questions on
- Title: Q&A
- On-slide:
  - Designing your system
  - Writing rules for AI
  - Building an AI prototype
- Ví dụ: Không cần.
- Speaker notes:

  - Bắt đầu với những câu đã ghi trong chat suốt buổi.

  - Ưu tiên câu về design system và dữ liệu công ty.

  - State, accessibility, principle audit: làm ở Practice 5.

  - Số liệu hiệu quả: nói thẳng là chưa có số đo độc lập.

  > Câu hỏi cho lớp: Câu hỏi đầu tiên là gì?
- 🎨 Visual hint: Typographic / layout chữ. Nửa trái nền tím, chữ trắng; nửa phải trắng.
---


### 72 · PRACTICE · Build the prototype
- Kicker: Practice
- Title: Build the prototype
- On-slide:
  - Prepare (Homework)
  - A design system in Figma (yours or an existing one)
  - Choose a flow and the question it answers
  - Concept design in Figma or AI-generated (up to 5 screens)
  - Build one view (Homework)
  - Build the design system in code
  - Build the shell and templates
  - Experience pattern (optional)
  - Write a rules file (optional)
  - Build prototype (In class)
  - Build the journey prototype
  - Package promising skills and processes
  - Publish the prototype to GitHub
- Ví dụ: Không cần.
- Speaker notes:

  - Ở Practice 5, bạn dùng ba layer và các rule trên flow của chính mình.

  1. Prepare (ở nhà).

  2. Build one view (ở nhà): design system bằng code, shell và template.

  3. Build prototype (trên lớp). Bước cuối là publish lên GitHub.

  - Mang theo: design system trong Figma (token, component kèm trạng thái); hướng đã chọn; user flow hoặc process map tuần 4; nội dung thật; một AI coding tool công ty cho phép.

  - Design system công ty có thể mật, không chắc thì dùng bản của giảng viên. Chưa có design system cũng dùng bộ của team hoặc giảng viên.

  - Check A ở Step 3, B ở Step 4, C ở Screen plan của Step 6, D ở Step 7, E ở Step 8.

  - Output: tokens.css, components.css, components.html, project-rules.md, file shell và template, file màn hình, work/prototype/index.md, _personal/learning-log.md, link GitHub Pages.

  - Design system chưa đúng thì sửa trước, nếu không màn nào cũng sai theo.
- 🎨 Visual hint: Typographic / layout chữ
---


### 73 · DIAGRAM · Share file HTML
- Kicker: Option 1
- Title: Share *file HTML*
- On-slide:
  - Send a file by Slack, email or Drive
  - Each place holds a different version
  - No way to know which one a viewer has open
  - Only for a quick draft with one person
  - prototype.html
  - Slack
  - Email
  - Drive
  - v1
  - v2
  - v3_final
- Ví dụ: prototype.html, prototype_v2.html và prototype_final.html nằm rải rác ở Slack, email và Drive.
- Speaker notes:

  - File HTML mở ngay trên trình duyệt, nhanh nhất.

  - Sau vài vòng sửa: prototype.html, v2, final nằm rải rác ở Slack, email, Drive.

  - Chỉ dùng cho bản nháp với một người xem.

  - File quá giới hạn gửi thì chuyển sang live site.

  - Nếu thiếu giờ, bạn có thể lướt qua slide này.

  > Câu hỏi cho lớp: Bạn từng mở nhầm phiên bản chưa?
- 🎨 Visual hint: SCHEMATIC. Trái: ba dòng; phải: file prototype.html và các bản v1, v2, v3_final.
---


### 74 · PROCESS · Live site on GitHub
- Kicker: Option 2
- Title: Live site *on GitHub*
- On-slide:
  - Every viewer uses the same prototype link
  - No real data or secret keys; check who can open it
  - Update the prototype by pushing changes to the same repo
  - 01
  - Push
  - The prototype to a GitHub repo
  - 02
  - Publish GitHub Pages
  - The repo becomes a website with one link
  - 03
  - Share
  - Send the link to stakeholders
  - 04
  - Stakeholder opens the link
  - Always sees the latest version
- Ví dụ: Push, bật GitHub Pages, gửi một link cho stakeholder.
- Speaker notes:

  1. Push prototype lên repo.

  2. Bật GitHub Pages.

  3. Gửi link.

  4. Link giữ nguyên, push bản mới là mọi người thấy bản mới.

  - Cách thao tác nằm ở tài liệu practice [to confirm].

  - Repo public thì prototype và dữ liệu đều public. Chỉ dùng dữ liệu giả hoặc đã ẩn danh, và kiểm tra ai mở được site.

  - Public hay private tuỳ chính sách công ty [to confirm]. GitHub Pages với repo private có thể cần gói trả phí [to confirm].

  - Vercel hay Netlify cũng được, nguyên tắc giống nhau.

  > Câu hỏi cho lớp: Bạn đã có tài khoản GitHub chưa?
- 🎨 Visual hint: SCHEMATIC. Bốn bước nối nhau từ Push đến Stakeholder mở link.
---

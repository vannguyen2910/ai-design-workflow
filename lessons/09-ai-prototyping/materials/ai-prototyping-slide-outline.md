---
title: "Design System in Code"
lesson_file: "ai-prototyping-lesson.md"
level: ""
slide_count: 58
duration: "90 min"
status: draft
built_deck: "https://claude.ai/artifact/XeNWGZiasHHRgF1Sai5bak"
last_synced: 2026-12-27
---

## Session metadata

| Field | Value |
|---|---|
| Program | AI Design Workflow |
| Track / session | Lesson 9, online, 90 phút; 7 đến 8 người (designer, PO, PM) |
| Stage | Develop |
| Prior session | Lesson 8: Visual Direction |
| Next session | Lesson 10: Build the Prototype |
| Running example | Một delivery app hư cấu (màn hình "Chọn thời gian giao" ở activity); học viên làm trên project của mình |

**Deck:** https://claude.ai/artifact/XeNWGZiasHHRgF1Sai5bak. File này được đồng bộ ngược từ deck; nội dung on-slide trích từ chính slide.

---

## Slides

---

### 1 · Cover · Design System in Code
- Kicker: 2026 · UX Level Up
- Title: Design System\n*in Code*
- On-slide:
  - Lesson 9 · Develop
  - Put your design system into code, set rules for AI, and build One View
- Ví dụ: Không cần.
- Speaker notes:

  Chào cả nhóm, đây là Lesson 9.

  - Hôm nay chúng ta đưa design system vào code, viết rules cho AI và dựng One View.

  - Journey prototype dành cho Lesson 10.
- 🎨 Visual hint: Ảnh bên phải: bốn robot AI làm việc trên laptop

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
  - Build One View
- Ví dụ: Không cần.
- Speaker notes:

  - Hôm nay có năm phần. Giữa chừng chúng ta dừng lại đoán, chọn và bỏ phiếu bằng chat.

  - Dựng journey prototype dành cho Lesson 10.

  - Phần nặng nhất là One View, vì nó đặt tên cho những gì chúng ta sẽ đưa cho AI.
- 🎨 Visual hint: Typographic / layout chữ

---

### 3 · MILESTONE · Looks fine, is wrong
- Title: Looks fine, is wrong
- On-slide:
  - When did AI last build you a screen that looked fine but was wrong?
- Ví dụ: Không cần.
- Speaker notes:

  - Tôi kể trước một lần của mình thật ngắn, rồi mỗi bạn nói tên và một câu.

  - Chúng ta ghi các kiểu lỗi lên bảng: màu lệch, component lạ, điều hướng khác nhau, nội dung bịa.

  - Bạn nào chưa gặp thì nói điều bạn sợ nhất khi AI dựng giao diện.

  - Hỏi thêm về Lesson 7: ai đã có hướng đã chọn và flow rồi?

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
- 🎨 Visual hint: Typographic / layout chữ

---

### 5 · DIAGRAM · Common problems
- Kicker: Without a design system
- Title: Common problems
- On-slide:
  - Colours drift
  - Each screen picks its own shade
  - New buttons
  - Same job, another shape every time
  - Menu and names change
  - “Orders” becomes “Purchases”
  - Fix screen by screen
  - One change, repeated by hand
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
- 🎨 Visual hint: Bốn card line-art

---

### 6 · NUMBERED · Goals
- Kicker: The goal
- Title: Goals
- On-slide:
  - 01
  - Know why AI screens stop matching each other
  - 02
  - Break your design into reusable pieces
  - 03
  - Tell AI what to follow before it builds
  - 04
  - Set up the base first, then build screens
  - 05
  - Spot what went wrong and where to fix it
- Speaker notes:

  - Năm việc bạn làm được sau buổi này, theo đúng thứ tự buổi học.

  1. Hiểu vì sao các màn AI dựng ra càng làm càng lệch nhau.

  2. Tách thiết kế thành những mảnh dùng lại được, và thấy mình đang thiếu mảnh nào.

  3. Dặn AI trước khi nó dựng: được dùng gì, phải theo gì.

  4. Chuẩn bị nền trước, rồi mới dựng màn hình.

  5. Thấy một màn sai ở đâu và nên sửa ở chỗ nào.
- 🎨 Visual hint: Nền tím, năm card

---

### 7 · COMPARE · Prototype limits
- Kicker: Limits
- Title: Prototype *limits*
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
  - Bạn bấm qua năm màn, đi được đến màn cuối. Vậy người dùng có hiểu từng màn không? Chưa biết.
  - Prototype là bản tham chiếu cho developer và thứ để test. Buổi test ở Lesson 11 mới cho biết thiết kế có ổn không.
  - Khi chuyển cho người khác, gửi kèm link chạy được, rules file (file ghi những điều AI phải theo) và danh sách điều chưa làm.
  - Ví dụ, danh sách điều chưa làm có thể là file KNOWN-GAPS.md, ghi nút nào chưa bấm được và trường hợp lỗi nào chưa dựng.
  - Mức hoàn thiện để đem đi test sẽ chốt ở Lesson 10. Plan ghi prototype “có thể là final design” [to confirm].
- 🎨 Visual hint: Typographic / layout chữ

---

### 8 · DIAGRAM · Why a base
- Kicker: Recap · The Aim
- Title: Why a *base*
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
- 🎨 Visual hint: Typographic / layout chữ

---

### 10 · DIAGRAM · One View
- Kicker: Definition
- Title: One View
- On-slide:
  - One shared base for every prototype
  - Same folders, components and content voice
  - Fix it once here, build pages from it
  - Home page
  - Category page
  - Search page
  - Page
  - Template
  - Component
  - Token
  - Ảnh: Grab home page
  - Ảnh: Grab category page
  - Ảnh: Grab search page
- Speaker notes:

  - Mở delivery app: chỗ này ghi “Orders”, chỗ kia ghi “Purchases”. Đó là lệch content voice.

  1. One View

  - Là nền chuẩn mọi prototype xuất phát từ đó: chung folder, component, content voice. Bên trong có ba layer.

  - Hàng Page viền nét đứt vì nó không phải layer thứ tư. Page là chỗ ba layer ghép lại thành màn có nội dung thật, chúng ta sẽ gặp lại ở slide Page.

  2. Các page

  - Lấy Grab làm ví dụ: trang chủ, trang danh mục và trang kết quả tìm là ba page khác nhau trên cùng một nền, nên sửa ở nền một lần.

  - Content voice là cách đặt nhãn, viết thông báo và dùng thuật ngữ cho nhất quán. Nó nằm trong rules file.

  - One View là nền, còn The Second View là prototype thật.
- 🎨 Visual hint: Khối One View ba layer và hàng Page viền nét đứt ở trên, ba page Grab dựng lên từ đó (Home, Category, Search; `assets/grab/`).

---

### 11 · DIAGRAM · Three layers
- Kicker: The map
- Title: Three *layers*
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

### 12 · DIAGRAM · Token
- Kicker: Definition
- Title: Token
- On-slide:
  - Named design values: colour, type size, spacing
  - The lowest layer: change a token and every use of it changes
  - No raw values such as hand-typed colour codes
  - Cart
  - Beef pho
  - 65,000đ
  - Iced tea
  - 5,000đ
  - Continue
  - color-primary
  - Aa
  - text-title
  - space-16
- Ví dụ: Không cần.
- Speaker notes:

  - Nhìn màn Cart: màu nút, cỡ chữ tiêu đề, khoảng cách giữa hai món. Cả ba đều là giá trị có tên.

  - Màu nút không nên là một mã màu viết tay ở từng màn. Nó là token color-primary.

  - Token là layer thấp nhất. Đổi một token thì mọi nơi dùng nó đổi theo, và đây là layer duy nhất tự cập nhật.

  - Quy tắc 2 trong rules file bắt AI chỉ dùng token, thiếu token nào thì báo. Nhờ vậy AI không tự bịa mã màu.
- 🎨 Visual hint: Mockup Cart cạnh ba chip token: color-primary, text-title, space-16.

---

### 13 · DIAGRAM · Component
- Kicker: Definition
- Title: Component
- On-slide:
  - Reusable interface parts: buttons, inputs, choice cards
  - Built from tokens, with the states it needs, such as disabled, loading or error
  - The inventory lists every component; add a missing one first
  - Button
  - Input
  - Choice card
  - Each one is built once and used on every screen
  - Ảnh: Grab button: Place order
  - Ảnh: Grab button: Add to Basket
  - Ảnh: Grab search field
  - Ảnh: Grab card number field
  - Ảnh: Grab delivery options: standard selected, saver
  - Ảnh: Grab drink sizes: 500ml selected, 700ml
- Ví dụ: Không cần.
- Speaker notes:

  - Ba nhóm trên slide đều lấy từ Grab: nút, ô nhập và thẻ lựa chọn. “Place order” và “Add to Basket” là cùng một component nút với hai nhãn.

  - Component dựng từ token, nên đổi token là component đổi theo.

  - Mỗi component ghi đủ những trạng thái nó cần, ví dụ nút bị khoá, đang tải, báo lỗi. Thiếu trạng thái thì đến lúc người dùng gặp chúng ta mới biết.

  - Component inventory là danh sách mọi component đang có. AI chỉ được dùng những gì có trong đó, thiếu thì thêm vào trước.
- 🎨 Visual hint: Ba khung Button, Input, Choice card, mỗi khung hai ảnh cắt từ Grab (`assets/grab/btn-*`, `inp-*`, `chc-*`). Chú thích: Each one is built once and used on every screen.

---

### 14 · DIAGRAM · Template
- Kicker: Definition
- Title: *Template*
- On-slide:
  - The layout for one type of page (e.g. list, detail, settings)
  - A hundred screens usually have only about ten truly different layouts
  - Pick templates from the flow: the main screen of each page type
  - Two or three templates are enough for one flow
- Ví dụ: Không cần.
- Speaker notes:

  - Danh mục Coffee - Tea - Juice và kết quả tìm “Matcha” khác nội dung, nhưng quán nào cũng hiện cùng bố cục: ảnh, tên và đánh giá, ưu đãi, hàng ba món. Đó là template.

  - Template quyết nội dung của một loại trang đặt ở đâu.

  - Cả trăm màn thường chỉ có khoảng mười layout. Một flow thì hai đến ba template là đủ.

  - Một màn, một template. Không có template hợp thì AI phải dừng và hỏi.

  - Hai màn có nội dung thật là hai page.
- 🎨 Visual hint: Hai màn Grab (`assets/grab/04-browse-by-category.jpg`, `06-search-results.jpg`), khung nét đứt quanh một khối quán. Chú thích: Two sets of content, one restaurant card layout.

---

### 15 · DIAGRAM · Shell
- Kicker: Definition
- Title: Shell
- On-slide:
  - The frame repeated on every screen, also called shared layout
  - Header, menu, content area
  - Five decisions: header, side nav, nav items, primary button, narrow screens
  - Dashed frames are the shell: both screens have them
  - Ảnh: Grab Food home screen
  - Ảnh: Grab category screen
- Ví dụ: Không cần.
- Speaker notes:
  - Hai màn Grab khác nội dung, nhưng thanh “Deliver now” ở trên và menu dưới đứng y chỗ. Phần lặp đó là shell. Nhiều app khác cũng vậy, màn nào cũng có thanh tab ở đáy.
  - Shell là template gốc bao mọi màn hình. Chúng ta quyết một lần năm thứ: header, side nav, mục điều hướng, vị trí nút chính, màn hình hẹp.
  - Không cố định thì AI hay tự thêm hoặc đổi điều hướng ở từng màn.
  - Nếu có người hỏi shell có phải component không: nó là một nhóm component đặt cố định. Carbon Design System gọi là UI shell và tách thành header và panel. Product nhỏ vẫn cần, ít nhất để quyết có điều hướng hay không.
- 🎨 Visual hint: Hai màn Grab Food (`assets/grab/02-food-section.jpg`, `04-browse-by-category.jpg`), khung nét đứt quanh header và menu dưới. Chú thích: Dashed frames are the shell: both screens have them.

---

### 16 · DIAGRAM · Page
- Kicker: Definition
- Title: Page
- On-slide:
  - A template filled with real content
  - Here it is not a fourth layer: it is where the three layers are tested
  - Real content breaks things: long names, missing photos, no results
  - When a page breaks, fix the layer below, then the page
  - Token
  - Colour
  - Type size
  - Aa
  - Aa
  - Aa
  - Spacing
  - Component
  - Button
  - Input
  - Choice card
  - Template
  - Each one is built from the one before; the page adds real names and prices
  - Ảnh: Grab button: Place order
  - Ảnh: Grab button: Add to Basket
  - Ảnh: Grab search field
  - Ảnh: Grab card number field
  - Ảnh: Grab delivery options
  - Ảnh: Grab drink sizes
  - Ảnh: Grab search results for Matcha with real restaurant names and prices
- Ví dụ: Không cần.
- Speaker notes:

  - Bốn khung đi từ nhỏ đến lớn, cùng lấy từ Grab.

  1. Token: màu, cỡ chữ, khoảng cách. Giá trị trong khung là ví dụ minh hoạ.

  2. Component: dựng từ token.

  3. Template: các khối đặt đúng chỗ, còn trống.

  4. Page: cùng bố cục, có tên quán, giá, ưu đãi thật.

  - Page không phải layer thứ tư, dù Brad Frost tính là một tầng riêng. Nó là chỗ thử ba layer với nội dung thật.

  - Nội dung thật hay làm vỡ giao diện, ví dụ tên quán dài bị cắt.

  - Page vỡ thì sửa ở layer bên dưới, rồi dựng lại page.
- 🎨 Visual hint: Bốn khung cùng cỡ: Token (ô màu, cỡ chữ, khoảng cách), Component (`assets/grab/btn-*`, `inp-*`, `chc-*`), Template (khối xám), Page (`assets/grab/06-search-results.jpg`).

---

### 17 · DIAGRAM · Layers in practice
- Kicker: Real project · Urban Farm
- Title: Layers in practice
- On-slide:
  - Token
  - Component
  - Page
  - --primary-main #00a76f
  - --primary-dark #007867
  - --error-main #ff5630
  - --warning-main #ffab00
  - Large
  - Medium
  - Small
  - Outlined
  - Ảnh: Cart screen
  - Ảnh: Check out screen
- Speaker notes:
  - Ba layer vừa học, trên một dự án thật. Bạn không cần biết app này bán gì, chỉ cần nhìn chỗ các màn dùng chung.
  - 1. Token: các giá trị màu trong tokens.css, đổi một chỗ là đổi hết.
  - 2. Component: một nút với vài cỡ và kiểu, các màn dùng chung.
  - 3. Template: hai màn này chung một bố cục trang. Còn mỗi ảnh chụp là một page.
    - Bốn nút vẽ lại theo biến thể trong Figma, hai màn chụp từ prototype ngày 2026-12-08.
- 🎨 Visual hint: Ba cột

---

### 18 · DIAGRAM · One View
- Kicker: Recap · One View
- Title: One *View*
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

---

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

### 21 · DIAGRAM · Whole process
- Kicker: Real project · Urban Farm
- Title: Whole process
- On-slide:
  - 03 · Design system
  - Put it in code
  - Tokens and components
  - Button
  - Button
  - 04 · Rules
  - Set the limits
  - What AI must follow
  - AGENTS.md
  - 1. Scope
  - 2. Tokens
  - 3. Components
  - 4. Done
  - 05 · Break down
  - Read the concept
  - Before any code
  - ↓
  - Shell · templates · parts
  - 05 · Build and check
  - One View
  - Pages from shared parts
  - Check after each step. Fix the layer below, not just one screen.
  - Ảnh: Urban Farm concept screens
  - Ảnh: Cart page
  - Ảnh: Check out page
- Ví dụ: Urban Farm, dự án thật.
- Speaker notes:
  - Trước khi vào từng bước, chúng ta nhìn trọn đường đi trên một dự án mẫu. Ba phần còn lại của buổi đi đúng theo bốn ô này.
  - 1. Design system: đưa token và component vào code, từ Figma hoặc từ một open kit.
  - 2. Rules: ghi cho AI biết dựng đến đâu, được dùng gì, và thế nào là xong.
  - 3. Break down: đưa các trang concept để AI tách ra shell, template và bộ phận. Lúc này danh sách token và component dùng để kiểm xem phần đã làm còn thiếu gì.
  - 4. Build and check: dựng shell, template rồi page, và đặt từng trang cạnh concept. Ra được One View thì Lesson 10 mới dựng tiếp prototype.
    - Đây là thứ tự của khoá. Hình chỉ để minh hoạ, bạn không cần đọc kỹ nội dung từng màn.
- 🎨 Visual hint: Bốn card theo thứ tự, ảnh Urban Farm. Năm click.

---

### 22 · SECTION DIVIDER · Design system
- Kicker: 03
- Title: Design *system*
- On-slide:
  - From Figma or an open kit into code
- Ví dụ: Không cần.
- Speaker notes:

  - Đây là ô 1 trong Whole process: Design system. One View đã rõ, phần này ra token và component chạy được trong code.

  - Chúng ta đã gọi tên được token, component, template và shell.

  - Giờ đưa chúng vào code. Có file Figma thì đi đường Figma, chưa có thì bắt đầu từ một open kit.
- 🎨 Visual hint: Typographic / layout chữ

---

### 23 · DIAGRAM · Who does what
- Kicker: Setup · who does what
- Title: Who does *what*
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

### 24 · DIAGRAM · One prompt
- Kicker: How to
- Title: One *prompt*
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

  1. Kết nối công cụ AI với Figma một lần, qua Figma MCP. Kẹt thì hỏi chính công cụ AI.

  2. Copy link đúng frame design system, không phải cả file.

  3. Prompt chia hai phần: token, rồi component. Shell và template làm ở phần Build.

  - Sau mỗi phần, bạn đặt trang cạnh Figma và so bằng mắt. Sai thì nói bằng lời thường, ví dụ “nút này bo góc nhiều hơn Figma”.

  - Không kết nối được thì đính ảnh chụp frame. AI phải đoán mã màu, nên export Variables ra JSON sẽ chính xác hơn.
- 🎨 Visual hint: Trái là bốn card bước line-art, có mũi tên; phải là prompt dạng ô chat, hiện cùng bước 3; câu dự phòng dưới ô chat.

---

### 25 · DIAGRAM · Figma to code
- Kicker: Or step by step · no coding needed
- Title: Figma to *code*
- On-slide:
  - 01 Export: Save your Figma colour and spacing settings as files (Export modes).
  - 02 Build tokens: Ask the AI tool to turn those files into colours and spacing.
  - 03 Components: One at a time, each with a preview page.
  - 04 Later: Shell and templates come from your concept pages.
- Speaker notes:

  - Bạn không cần viết code, chỉ cần biết giao gì và kiểm gì.

  1. Trong Figma, mở bảng Variables, chuột phải vào collection, chọn Export modes, lưu JSON vào folder tokens. Mode có từ gói Professional trở lên [to confirm cho gói bạn đang dùng].

  2. AI đọc file đó và tạo file CSS. Màu sai thì sửa ở Figma rồi export lại, đừng sửa CSS.

  3. Mỗi lần một component, đặt cạnh Figma.

  4. Shell và template tách từ concept page ở phần Build.

  Nếu có người hỏi về file .fig: không nên đưa, AI có thể đọc sai. Đưa JSON cho token, link frame cho component.
- 🎨 Visual hint: Bốn card line-art: export, token, component, màn hình. Hiện theo bốn click.

---

### 26 · DIAGRAM · Open kit path
- Kicker: No Figma file? Start from an open kit
- Title: Open kit path
- On-slide:
  - Open kit
  - Ant, Mantine, MUI…
  - Change tokens
  - colour, type, radius
  - Keep what you need
  - only for the journey
  - Write the rule
  - use only what exists
  - Prototype
  - build and test
  - a component is missing
- Speaker notes:

  1. Lấy một bộ mã nguồn mở làm nền.

  2. Đổi token cho ra giao diện của mình.

  3. Giữ những component journey cần. Journey là đường chính, từ lúc bắt đầu đến khi người dùng đạt mục tiêu.

  4. Viết rule: chỉ dùng cái đã có.

  5. Dựng prototype và test.

  6. Thiếu component thì quay lại bước ba, đừng để AI tự vẽ cái mới.
- 🎨 Visual hint: Năm card line-art theo hàng ngang, mũi tên giữa các bước, nét đứt quay lại bước ba.

---

### 27 · DIAGRAM · Open kits (skip)
- Kicker: No design system yet?
- Title: Open *kits*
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
- 🎨 Visual hint: Ba card line-art, hiện theo ba click.

---

### 28 · NUMBERED · Repo walkthrough
- Kicker: Example · Material UI
- Title: Repo walkthrough
- On-slide:
  - github.com/mui/material-ui
  - Open it live and click through
  - packages · the components
  - docs · the website
  - .claude/skills · rules for AI agents
  - Ảnh: The mui/material-ui repository on GitHub: folder list, About with MIT license, latest release v9.6.0
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - 1. Mở link, chúng ta cùng xem một repo design system thật gồm những gì. Ảnh chụp ngày 2026-12-19, bản mới nhất lúc đó là v9.6.0, license MIT [to confirm trên trang repo].
  - 2. Chỉ ba chỗ: packages là các component, docs là trang tài liệu, .claude/skills là skill cho AI agent, liên quan tới phần Rules for AI lát nữa.
    - Không cần fork cả repo. Bạn cài như một thư viện, muốn nâng phiên bản thì tăng số version.

  > Nhìn danh sách folder này, bạn thấy phần nào team bạn cũng nên có?

---

### 29 · DIAGRAM · Check the repo
- Kicker: Example · Ant Design
- Title: Check the repo
- On-slide:
  - 1. Read the repo
  - License MIT, latest release, still active
  - 2. Try the components
  - Find the ones your journey needs on ant.design
  - Ảnh: The ant-design repository on GitHub with About, License and latest release 6.7.3
  - Ảnh: Ant Design components overview page
- Speaker notes:

  1. Đọc repo trước: license, bản phát hành gần nhất, còn ai bảo trì không. Ant Design license MIT, ngày chụp 2026-12-08 bản mới nhất là 6.7.3.

  2. Mở trang component, tìm đúng những cái journey cần. Chưa cần tải code về.

  - Không cần fork cả repo. Fork thì bạn phải tự bảo trì cả một thư viện.
- 🎨 Visual hint: Hai ảnh chụp thật ngày 2026-12-08 (assets/ant-design/ant-repo.png, ant-components.png).

---

### 30 · DIAGRAM · Change tokens
- Kicker: Example · Ant Design
- Title: Change *tokens*
- On-slide:
  - 1. Install, do not fork: update by raising the version
  - 2. Change tokens: one theme object, every component follows
- Speaker notes:

  1. Cài bằng một lệnh, không chép code. Sau này nâng phiên bản là xong.

  2. Đổi token trong một chỗ. Hai thẻ này dùng đúng cùng component, chỉ khác bốn giá trị.

  - Đổi màu xong phải kiểm tra lại contrast.

  - Trang tài liệu của Ant có mục riêng cho AI agent (design.md, LLMs.txt), đưa cho công cụ AI đọc được.
- 🎨 Visual hint: Ảnh render thật trước và sau khi đổi token (assets/ant-design/ant-demo.png, dựng từ demo.html), ở giữa slide.

---

### 31 · DIAGRAM · Shared system (skip)
- Kicker: Many teams
- Title: Shared *system*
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
- 🎨 Visual hint: Sơ đồ: một repo design system, ba repo team, mũi tên phát hành đi xuống, nét đứt pull request đi ngược lên.

---

### 32 · DIAGRAM · Design system
- Kicker: Recap · Design system into code
- Title: Design *system*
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

### 33 · SECTION DIVIDER · Rules for AI
- Kicker: 04
- Title: *Rules* for AI
- On-slide:
  - Scope, folder, rules and skills
- Ví dụ: Không cần.
- Speaker notes:

  - Đây là ô 2 trong Whole process: Rules. Token và component đã vào code, phần này ra file rules và skill để AI làm theo.

  - Có design system rồi, chưa dựng vội.

  - Chúng ta chốt dựng journey nào, folder ra sao, rồi set up rules và skill. Lần thứ mười và người thứ hai trong team cũng phải dựng đúng.
- 🎨 Visual hint: Typographic / layout chữ

---

### 34 · DIAGRAM · Scope
- Status: Ẩn trên deck.
- Status: Ẩn trên deck
- Kicker: Scope
- Title: Scope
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

  - Bài thực hành chỉ làm một shell và một journey, chưa phải cả product.

  - Journey là đường chính khi mọi thứ suôn sẻ, từ Open app đến Order placed. Rẽ nhánh và trạng thái lỗi thêm sau.

  - Dựng từ dưới lên: token, component, shell, template, rồi journey.

  - Mỗi màn dùng một template, nằm trong shell và đi kèm flow context.

  - Flow lấy từ user flow hoặc process map ở Lesson 7, kèm flow narrative nếu bạn đã viết. AI không tự nghĩ ra flow.

  - Muốn mở rộng thì thêm journey, giữ shell. Journey thứ hai thường ít tốn công hơn, theo lesson Scaling the Prototype. Đây là quan sát, chưa có số đo.

  > Câu hỏi cho lớp: Đường chính của product bạn có mấy màn, và phần nào phải nằm trong shell?
- 🎨 Visual hint: Có diagram SVG line-art

---

### 35 · DIAGRAM · Project folder
- Kicker: Real project · Urban Farm
- Title: Project folder
- On-slide:
  - One folder per job: rules, design system, templates, patterns (4 ô)
- Ví dụ: Urban Farm, dự án thật.
- Speaker notes:
  - Đây là folder của một prototype thật, đã rút gọn. Bạn chỉ cần nhìn cách chia: mỗi folder lo một việc.
  - AGENTS.md để AI đọc trước. rules/ là cách dựng, design-system/ là token và component.
  - templates/ là bố cục trang, patterns/ là cách giải một việc của người dùng, ví dụ chọn giờ giao. Phần này đọc thêm trong lesson.
  - Ngoài ra còn các folder data, screens, research dùng trong dự án thật.
- 🎨 Visual hint: Cây thư mục thật (rút gọn) bên phải, bốn ô folder line-art bên trái.

---

### 36 · MILESTONE · Keep or drop?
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

### 37 · NUMBERED · Core rules
- Kicker: Rules file
- Title: Core rules
- On-slide:
  - From the start
  - Scope
  - Build only the flow you will test
  - Tokens
  - No invented colours or spacing
  - Components
  - Use only what already exists
  - Done
  - Check, and write what is not built
  - Second screen
  - Layout
  - Every screen shares one frame
  - Data and content
  - Prices, dates and words stay the same
  - Clickable
  - States
  - Empty, loading and error are covered
  - Before testing
  - Accessibility
  - Readable, and works with a keyboard
- Ví dụ: Urban Farm.
- Speaker notes:
  - Rules là những điều AI phải theo mỗi lần dựng. Làm prototype thì viết rule nào, và viết lúc nào? Slide kế là một file rules thật.
  - 1. Ngay từ đầu: Scope, Tokens, Components, Done. Mới làm thì bốn rule này là đủ.
  - 2. Có màn thứ hai: Layout và Data and content, để các màn không lệch nhau.
  - 3. Bấm được rồi: States.
  - 4. Trước khi cho người khác dùng thử: Accessibility, theo WCAG 2.1 AA.
    - Tám rule này lấy từ một prototype thật.
    - Khi làm với công cụ AI: sửa một layer mỗi lần, chỉ đính kèm file cần, lưu trước khi đổi cấu trúc.

  > Rule nào trong bốn rule đầu bạn chưa từng dặn AI?
- 🎨 Visual hint: Bốn card line-art, mỗi card một giai đoạn, hiện theo bốn click.

---

### 38 · DIAGRAM · Rules file
- Kicker: Real project · Urban Farm
- Title: Rules file
- On-slide:
  - AGENTS.md
  - ## Always
  - 1. Colour, spacing, radius and type: only variables from `design-system/tokens/tokens.css`.
  - 2. Only library components, used through `design-system/components/`.
  - AGENTS.md is a short index
  - rules/tokens.md
  - ## Do
  - - Take colour, spacing, radius and type only from `design-system/tokens/tokens.css`.
  - ## Check
  - - `node design-system/tests/check.js` exits without output.
  - Each rule file ends with a Check
- Ví dụ: Urban Farm, dự án thật.
- Speaker notes:

  - Bên trái là AGENTS.md, trích hai trong bốn điều luôn đúng. Phần dưới của file chỉ đường sang từng rule file.

  - Bên phải là rules/tokens.md, rút gọn còn Do và Check. File thật còn có Don’t. Check là một lệnh cho biết rule có được giữ hay không.

  - Tách nhỏ như vậy thì AI chỉ đọc file cần cho việc đang làm.
- 🎨 Visual hint: Hai khung file chữ mono cùng cỡ: AGENTS.md và rules/tokens.md.

---

### 39 · STATEMENT · Own your rules
- Kicker: Principle
- Title: Own your *rules*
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
- 🎨 Visual hint: Có diagram SVG line-art. Nền tím, chữ trắng.

---

### 40 · DIAGRAM · Template vs pattern
- Status: Ẩn trên deck.
- Status: Ẩn trên deck
- Kicker: Pattern
- Title: Template vs *pattern*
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

### 41 · DIAGRAM · Design laws
- Status: Ẩn trên deck.
- Status: Ẩn trên deck
- Kicker: Use case
- Title: Design *laws*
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

### 42 · DIAGRAM · Pattern file
- Status: Ẩn trên deck.
- Status: Ẩn trên deck
- Kicker: Real project · Urban Farm
- Title: Pattern file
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

### 43 · NUMBERED · Core skills
- Kicker: Skills
- Title: Core skills
- On-slide:
  - Set up design system: Token and component files from Figma
  - Build a screen: Pick a template, read the pattern, build, check
  - Write a pattern: A When, Use, Because, Not for file
  - Review the prototype: A list of problems and known gaps
  - Set up the prototype: Folder, rules and shell ready
  - Connect the flow: Every button goes to the next screen
  - Add the states: Empty, loading and error
  - Prepare the test: Tasks, test data and known gaps
  - A rule is always true. A skill is steps you run again and again.
- Ví dụ: Urban Farm.
- Speaker notes:

  - Skill dành cho việc bạn làm lại nhiều lần theo cùng các bước.

  1. Set up design system: lúc bắt đầu dự án.

  2. Build a screen: chọn template, đọc pattern, dựng, tự kiểm.

  3. Write a pattern: khi một cách tương tác lặp lại.

  4. Review the prototype: trước khi gửi link.

  - Bốn skill bên phải dành cho việc build prototype: dựng folder, rules và shell; gắn link giữa các màn theo flow; thêm trạng thái trống, đang tải, lỗi; chuẩn bị test.

  - Mới làm thì viết hai skill: Build a screen và Review the prototype.

  - Tám skill này là đề xuất của khoá, chưa thử với lớp thật.
- 🎨 Visual hint: Hai cột, mỗi cột bốn card ngang có line-art; bốn card trái hiện từng click, bốn card phải hiện cùng lúc ở click thứ năm; dưới: một câu phân biệt.

---

### 44 · DIAGRAM · Skill examples
- Status: Ẩn trên deck.
- Status: Ẩn trên deck
- Kicker: Example
- Title: Skill examples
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

### 45 · DIAGRAM · Rules for AI
- Kicker: Recap · Rules for AI
- Title: Rules for *AI*
- On-slide:
  - Rules hold the limits that are always true. Keep the ones you would still defend.
  - One folder per job, and a short index file tells AI what to read.
  - A skill is steps you run again and again. Start with Build a screen and Review the prototype.
  - Your turn · type it in chat: Which job have you told AI more than twice?
- Ví dụ: Không cần.
- Speaker notes:

  Chúng ta dừng ở đây trước khi sang phần Build and check. Phần Rules cho AI có ba ý.

  1. Rules giữ những giới hạn luôn đúng. Chúng ta chỉ giữ những rule còn bảo vệ được.

  2. Mỗi việc một folder, và một file index ngắn chỉ cho AI đọc gì.

  3. Skill là các bước chúng ta lặp lại. Mới làm thì bắt đầu với hai skill: Build a screen và Review the prototype.

  Chỗ này dành cho câu hỏi của bạn. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > Câu hỏi cho lớp: việc nào bạn đã dặn AI lại từ đầu hơn hai lần?
- 🎨 Visual hint: Recap: ba card hàng ngang có line-art nhỏ, một ô tím nhạt cho câu hỏi gõ vào chat. Bốn click.

---

### 46 · SECTION DIVIDER · Build One View
- Kicker: 05
- Title: Build One View
- On-slide:
  - From concept pages to a base you can build on
- Ví dụ: Không cần.
- Speaker notes:

  - Đây là ô 3 và ô 4 trong Whole process: Break down, rồi Build and check. Rules đã có, phần này ra One View.

  - Second View, tức prototype thật, chúng ta dựng ở Lesson 10: thêm flow và requirement lên One View.

  - Rules và skill đã có, giờ chúng ta dựng nền chuẩn.

  - One View dựng từ concept page: AI tách ra trước, rồi dựng từ dưới lên, mỗi bước đều có bước kiểm.
- 🎨 Visual hint: Typographic / layout chữ

---

### 47 · PROCESS · Two builds
- Status: Ẩn trên deck.
- Kicker: Process
- Title: Two builds
- On-slide:
  - One View
  - from concept pages
  - 01
  - Break down
  - AI lists shell, templates, components
  - 02
  - Build the parts
  - Tokens, components, shell, templates
  - 03
  - Check the pages
  - Put each page next to its concept
  - Second View
  - from One View and your flow
  - 01
  - Plan screens
  - Flow and requirements in, no code yet
  - 02
  - Build the journey
  - One screen at a time, same parts
  - 03
  - Check and fix
  - Fix at the widest layer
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

### 48 · IMAGE · Concept pages
- Kicker: One View · input
- Title: Concept pages
- On-slide:
  - From Figma or screenshots. Urban Farm: 11 screens
  - Ảnh: 11 màn concept của Urban Farm
- Ví dụ: Không cần.
- Speaker notes:
  - Đầu vào của One View là trang concept: thiết kế cho thấy app trông ra sao, chưa cần chạy được.
  - Đây là 11 màn của một app mẫu. Bạn không cần hiểu từng màn, chỉ cần thấy đầu vào trông ra sao.
  - Concept là frame Figma hoặc ảnh chụp. Có Figma thì AI đọc được màu và component. Chỉ có ảnh thì AI phải đoán, bạn dặn nó đánh dấu giá trị đoán.
  - Đưa từng màn, đừng dồn vào một ảnh như slide này.
  - Chưa cần đủ cả app. Bài tập làm tối đa năm màn chính của journey, đủ để thấy chỗ lặp.
- 🎨 Visual hint: Ảnh `assets/urban-farm/concept-pages.webp` full width.

---

### 49 · NUMBERED · Break down
- Kicker: How to
- Title: Break down
- On-slide:
  - Attach the pages
  - Figma frames or screenshots, one per screen
  - Ask for a breakdown
  - No code yet
  - Correct the list
  - Merge, rename, answer its questions
  - Then build
  - Next slides: bottom up
  - Here are the concept pages of our app. I don’t code.
  - Don’t build yet. Break them down for me: 1. Colours, text styles and spacing 2. Components that repeat 3. The shell: what stays on every screen 4. Templates: group pages with the same layout
  - Tell me what looks inconsistent or missing, and ask me.
- Ví dụ: Không cần.
- Speaker notes:

  - Bạn đã có token và component từ phần Design system. Ở đây dùng danh sách này để xem còn thiếu gì, không dựng lại.

  - Đừng bảo AI “dựng app này” ngay. Xin nó đọc các trang và tách ra trước.

  1. Đính các trang, mỗi màn một frame hoặc một ảnh.

  2. Dán prompt. Ý chính: chưa dựng, hãy liệt kê token, component, shell và template.

  3. Đọc danh sách và sửa. Hay gặp nhất: AI tạo mỗi trang một template. Một app cỡ này thường chỉ cần hai đến bốn template, bạn bảo nó gộp lại.

  4. Duyệt xong mới cho dựng. Sửa một dòng trong danh sách rẻ hơn sửa mười một màn.

  - Câu cuối của prompt quan trọng: concept thường có chỗ không khớp nhau, ví dụ cùng một nút mà hai kiểu. AI nên hỏi, đừng tự chọn.
- 🎨 Visual hint: Trái là bốn card bước line-art, có mũi tên; phải là prompt dạng ô chat, hiện cùng bước 2.

---

### 50 · DIAGRAM · Page breakdown
- Kicker: One View · breakdown
- Title: Page breakdown
- On-slide:
  - Browse
  - Look around
  - Summary
  - Read, then one step
  - Form
  - Choose, then submit
  - You decide
  - Detail? Settings?
  - Shell
  - One for all pages: a header, plus an optional bottom area (tab bar or buttons)
  - Ảnh: Urban Farm main screen
  - Ảnh: Urban Farm explore screen
  - Ảnh: Urban Farm activities screen
  - Ảnh: Urban Farm cart screen
  - Ảnh: Urban Farm checkout screen
  - Ảnh: Urban Farm success screen
  - Ảnh: Urban Farm delivery screen
  - Ảnh: Urban Farm payment screen
  - Ảnh: Urban Farm curated screen
  - Ảnh: Urban Farm account screen
  - Ảnh: Urban Farm subscription screen
- Ví dụ: Không cần.
- Speaker notes:
  - Đây là một cách phân rã mẫu. Bạn không cần hiểu app này, chỉ cần nhìn bố cục: màn nào trông giống nhau thì xếp chung một nhóm.
  - 1. Browse: các màn để lướt xem.
  - 2. Summary: các màn đọc rồi làm một bước.
  - 3. Form: các màn chọn hoặc điền rồi gửi.
  - 4. You decide: vài màn chưa rõ nhóm. AI nên hỏi, bạn quyết.
  - 5. Shell chỉ có một: thanh đầu trang, cộng thanh tab hoặc nút ở đáy.
    - Cách xếp ở đây là đề xuất để dạy. App của bạn sẽ xếp khác.

  > Trong app của bạn, hai màn nào có bố cục giống nhau?
- 🎨 Visual hint: Bốn card nhóm chứa ảnh cắt từng màn (nhóm "You decide" viền đứt), một thanh Shell ở dưới.

---

### 51 · DIAGRAM · Bottom up
- Kicker: One View · build
- Title: Bottom up
- On-slide:
  - 01 Parts
  - Tokens and components, from your design system
  - 02 Shell
  - The frame every page shares
  - 03 Templates
  - One layout per type of page
  - 04 Pages
  - Real names and prices, next to the concept
  - Stop after each step. Check, then say “next”.
- Ví dụ: Không cần.
- Speaker notes:

  - Nhìn trang để tách thì đi từ trên xuống. Còn dựng thì đi từ dưới lên.

  1. Token và component trước. Phần này bạn đã làm ở phần Design system, giờ chỉ bổ sung component concept cần mà chưa có.

  2. Shell: một khung trống, xem ở cả độ rộng điện thoại và máy tính.

  3. Template: mỗi kiểu trang một khung, bên trong là chỗ trống.

  4. Page: đổ nội dung thật vào template rồi đặt cạnh concept. Lệch thì sửa ở bộ phận bên dưới, đừng vá riêng trang đó.

  5. Prompt cho cả bốn bước: “Build in this order: tokens, components, shell, templates, pages. Stop after each one. Show me the page next to my concept and wait.”
- 🎨 Visual hint: Bốn card line-art ngang hàng, một dòng nhắc ở dưới.

---

### 52 · DIAGRAM · Ready check
- Kicker: One View · check
- Title: Ready check
- On-slide:
  - Same parts
  - Every concept page is rebuilt from shared parts
  - Real content
  - Long names, real prices, missing photos
  - All states
  - Empty, loading and error, even if the concept has none
  - One place to look
  - One page shows tokens, components and templates
- Ví dụ: Không cần.
- Speaker notes:

  - Trước khi sang Second View, kiểm bốn điều.

  1. Trang nào cũng ráp từ cùng bộ phận. Trang trông giống ảnh mà dùng nút riêng thì chưa đạt.

  2. Thử nội dung thật: tên dài, giá thật, sản phẩm thiếu ảnh.

  3. Concept thường chỉ vẽ đường thuận. Giỏ trống, đang tải, thanh toán lỗi phải thêm vào template.

  4. Có một trang xem được hết token, component và template. Trong khoá, đó là design-system.html.

  - Xong bốn điều này thì lượt hai nhanh hơn nhiều, vì AI chỉ còn việc ráp.
- 🎨 Visual hint: Bốn card line-art ngang hàng.

---

### 53 · NUMBERED · Ask AI what to reuse
- Kicker: Use case
- Title: Ask AI what to reuse
- On-slide:
  - Ask
  - After the prototype, ask which templates are reusable
  - Read
  - Each one comes with what it is for and where it appeared
  - Add
  - Keep the ones that repeat and add them to Templates
  - Ảnh: AI chat answer listing reusable page templates (page, summary, form, browse) with what each is used for and where it appeared in the prototype, followed by section blocks such as HeroCard and TileCard
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Prototype xong rồi, đừng đóng lại ngay. Hỏi AI một câu: trong những gì vừa làm, có pattern nào đáng dùng lại để thêm vào Templates?
  - Hình bên phải là một câu trả lời thật. AI liệt kê template trang (page, summary, form, browse). Mỗi template có hai cột: dùng cho việc gì, và đã xuất hiện ở đâu trong prototype. Bên dưới là các block nhỏ hơn như HeroCard, TileCard.
  - Ba bước:
  - Hỏi: yêu cầu AI liệt kê template có thể dùng lại.
  - Đọc: xem cột "dùng cho" và "ví dụ" để kiểm AI có gom đúng không.
  - Thêm: chỉ giữ cái nào lặp lại ở nhiều chỗ, rồi thêm vào Templates.

  > trong prototype của bạn, có màn nào bạn đã làm hai lần mà chưa có template?

---

### 54 · DIAGRAM · Build One View
- Kicker: Recap · Build One View
- Title: Build One *View*
- On-slide:
  - AI breaks your concept pages down first, and you fix the list.
  - Build tokens, components, shell, templates, then pages.
  - One View is ready when every page uses the same parts.
  - Your turn · type it in chat: Which of your screens would share a template?
- Ví dụ: Không cần.
- Speaker notes:

  Chúng ta dừng ở đây trước khi sang Q&A. Phần Build One View có ba ý.

  1. AI tách concept page ra trước, chúng ta duyệt danh sách rồi mới cho dựng.

  2. Dựng từ dưới lên: token, component, shell, template, page. Dừng sau mỗi bước.

  3. One View xong khi mọi trang ráp từ cùng bộ phận.

  > Câu hỏi cho lớp: Những màn nào trong prototype của bạn dùng chung một template?

- 🎨 Visual hint: Recap: ba card hàng ngang có line-art nhỏ, một ô tím nhạt cho câu hỏi gõ vào chat. Bốn click.

---

### 55 · NUMBERED · Live demo
- Title: Live demo
- On-slide: (không có)
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Bây giờ chúng ta xem trực tiếp trên folder demo, theo ba bước.
  - 1. Design system: token và component nằm ở đâu trong folder, và công cụ AI dùng chúng ra sao.
  - 2. Template: bố cục trang dựng từ các component đó.
  - 3. Prototype: ráp template với nội dung thật rồi bấm thử.
    - Bạn để ý thứ tự: bước sau chỉ dùng lại những gì bước trước đã có.

---

### 56 · STATEMENT · Q&A
- Kicker: Your questions on
- Title: Q&A
- On-slide:
  - Designing your system
  - Writing rules for AI
  - Building One View
- Ví dụ: Không cần.
- Speaker notes:

  - Mở lại bảng lỗi đầu buổi: lỗi nào giờ đã có chỗ chặn, chặn bằng token, rules hay bước kiểm?

  - Bắt đầu với những câu đã ghi trong chat suốt buổi.

  - Ưu tiên câu về design system và dữ liệu công ty.

  - State và accessibility của prototype: chúng ta nói ở Lesson 10 và Lesson 11.

  - Số liệu hiệu quả: nói thẳng là chưa có số đo độc lập.

  > Câu hỏi cho lớp: Câu hỏi đầu tiên là gì?
- 🎨 Visual hint: Typographic / layout chữ. Nửa trái nền tím, chữ trắng; nửa phải trắng.

---

### 57 · PRACTICE · Build One View
- Kicker: Practice
- Title: Build One View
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
- Ví dụ: Không cần.
- Speaker notes:

  Đây là bài về nhà, làm trước Lesson 10.

  1. Prepare: design system, một flow và concept design tối đa 5 màn.

  2. Build one view: design system bằng code, shell và template.

  - Design system công ty có thể mật, không chắc thì dùng bản của giảng viên.

  - Design system chưa đúng thì sửa trước, nếu không màn nào cũng sai theo.
- 🎨 Visual hint: Typographic / layout chữ

---

### 58 · END
- Kicker: Takeaway
- Title: Set the base first, then let AI build on it
- On-slide:
  - Next session: Build the Prototype
  - UX Level Up
- Speaker notes:

  Cảm ơn cả lớp.

  - Bạn chuẩn bị design system và dựng One View trước Lesson 10.

  - Đầu Lesson 10 chúng ta chữa bài đó.

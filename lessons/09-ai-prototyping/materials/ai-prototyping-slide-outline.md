---
title: "Design System in Code"
lesson_file: "ai-prototyping-lesson.md"
level: ""
slide_count: 52
duration: "90 min"
status: draft
built_deck: "https://claude.ai/artifact/XeNWGZiasHHRgF1Sai5bak"
last_synced: 2026-12-31
---

## Session metadata

| Field | Value |
|---|---|
| Program | AI Design Workflow |
| Track / session | Lesson 9, online, Thứ 5 07/01/2027, 90 phút; 7 đến 8 người (designer, PO, PM) |
| Stage | Develop |
| Prior session | Lesson 8: Visual Direction |
| Next session | Lesson 10: Build the Prototype |
| Phạm vi | Buổi này chỉ build design system: token, component, rules và một pattern. Lesson 10 mới build prototype dựa trên design system đó |
| Running example | Một app có màn danh sách, màn chi tiết và màn đã lưu. Ví dụ thật lấy từ một project mẫu (Urban Farming) và Ant Design; học viên làm trên project riêng |
| Chia giờ `[to confirm]` | Nghỉ 5 phút trước recap phần 3. Các phần còn lại chưa ước tính lại, chưa dạy thử với lớp |

**Deck:** https://claude.ai/artifact/XeNWGZiasHHRgF1Sai5bak (phiên bản 1798726288-05b9). File này được đồng bộ ngược từ deck; nội dung on-slide trích từ chính slide.

---

## Slides

### COVER · Design System in Code
- Slide: 1 (`cover`)
- Kicker: 2026 · UX Level Up
- Title: Design System in Code
- On-slide:
  - Lesson 9 · Develop
  - Build a design system that AI can use
  - [Class hub](https://vannguyen2910.github.io/ai-design-workflow/)
  - [Workspace template](https://github.com/vannguyen2910/ai-design-workflow-template)
  - Ảnh: Four AI robots working on laptops
- Speaker notes:
  - Trước giờ dạy, bấm mở sẵn các tab này. Link nằm ngay trên slide, ở góc phải.
  1. Slide này: Class hub và Workspace template.
  2. Slide 3: trang design system và prototype.
  3. Slide Check the repo: repo Ant Design và trang component.
  4. Slide Live demo: folder project mẫu trên GitHub.
  5. Trên máy: file Figma có design system, một file .fig đã lưu sẵn, và công cụ AI đã mở folder project mẫu để làm demo.
  - Bắt đầu buổi học:
  - Chào cả nhóm, đây là Lesson 9.
  - Ở Lesson 8, bạn đã có key screens. Hôm nay chúng ta chỉ làm một việc: build design system bằng code để AI dùng được.
  - Cuối buổi bạn biết cách build token và component, và viết rules để AI dùng đúng.
  - Lesson 10 chúng ta mới build prototype dựa trên design system này.
- 🎨 Visual hint: Chữ bên trái, một ảnh bên phải.

---

### DIAGRAM · After Lessons 7 and 8 we have
- Slide: 2 (`recap`)
- Kicker: Recap
- Title: After Lessons 7 and 8 we have
- On-slide:
  - 01
  - Direction and flow
  - One solution, told step by step
  - 02
  - Visual direction
  - Colour, type and shape, with reasons
  - 03
  - Key screens
  - Five to seven screens in one style
  - Choose
  - Pay
  - Pick up
  - Aa
  - Start weekly bag
  - Ảnh: Six mobile screens of one app sharing one visual style
- Speaker notes:
  - **Ý chính:** Lesson 9 dùng tiếp ba thứ bạn đã làm ở Lesson 7 và 8.
  1. Direction and flow: từ Lesson 7, bạn có một solution đã chọn và flow narrative.
  2. Visual direction: từ Lesson 8, bạn có một trang ghi colour, type, shape và lý do chọn.
  3. Key screens: bạn có 5 đến 7 màn hình tĩnh theo cùng một style.
  - Bạn nào chưa làm xong thì cứ dùng bản đang có, phần còn thiếu bổ sung trong homework.
  - **Chuyển slide:** Có ba thứ này rồi, hết buổi hôm nay bạn sẽ có thêm gì?
- 🎨 Visual hint: Card hoặc hình line-art nền trắng, hiện dần theo click.

---

### IMAGE · You leave with a design system
- Slide: 3 (`goal`)
- Kicker: After today
- Title: You leave with a design system
- On-slide:
  - Ảnh: A design system page with menu, buttons and cards for tokens and components
  - Today: your design system
  - Ảnh: A phone screen with a photo card, size choices and a tab bar
  - Lesson 10: prototype
  - Tokens
  - Colours, type, spacing
  - Components
  - Buttons, inputs, cards
  - Rules
  - One file AI reads first
  - [Design system page](https://vannguyen2910.github.io/ai-design-workflow-template/project/urban-farming/work/prototype/design-system/docs/design-system.html)
  - [Prototype](https://vannguyen2910.github.io/ai-design-workflow-template/project/urban-farming/work/prototype/e2e-high-level-flow/urban-farm/screens/home.html)
- Speaker notes:
  - **Ý chính:** Lesson 9 chỉ build design system. Sang Lesson 10, chúng ta mới build prototype dựa trên design system đó.
  1. Bên trái là thứ bạn làm trong bài này: một design system bằng code, có một trang để xem màu, nút và card.
  2. Bên phải là thứ bạn làm ở Lesson 10: các màn hình của prototype, dựng từ chính những màu, nút và card đó.
  - Mở hai link ở góc phải, bấm lướt qua cho lớp thấy đồ thật. Bạn không cần hiểu app này làm gì.
  3. Design system của bạn có ba phần: token, component và một file rules để AI đọc trước khi làm.
  - Làm chắc design system trước thì ở Lesson 10 bạn đỡ phải sửa lại từng màn.
  - **Chuyển slide:** Chúng ta làm design system theo thứ tự nào?
- 🎨 Visual hint: Ảnh chụp thật, nhãn ngắn, hiện dần theo click.

---

### AGENDA · Today's session
- Slide: 4 (`agenda`)
- Kicker: Agenda
- Title: Today's session
- On-slide:
  - 01
  - See what changes
  - Know what you will make
  - 02
  - Plan the design system
  - Choose one, know what you need
  - 03
  - Build the design system
  - Tokens and components in code
  - 04
  - Write rules and patterns
  - So AI uses it correctly
- Speaker notes:
  - **Ý chính:** Buổi này có bốn phần, cả bốn đều để có một design system mà AI dùng được.
  1. See what changes: xem design system giúp được gì khi AI là người dựng màn hình.
  2. Plan the design system: chọn một design system có sẵn, và xem bạn cần gì từ đó.
  3. Build the design system: nhờ AI dựng token và component thành code.
  4. Write rules and patterns: viết hướng dẫn để AI dùng design system đúng cách, rồi xem demo.
  - Hôm nay chưa build prototype. Phần đó để dành cho Lesson 10.
  - Suốt buổi chúng ta dùng chung một ví dụ: một app có màn danh sách, màn chi tiết và màn đã lưu.
- 🎨 Visual hint: Card hoặc hình line-art nền trắng, hiện dần theo click.

---

### SECTION DIVIDER · See what changes
- Slide: 5 (`divider-01`)
- Kicker: 01
- Title: See what changes
- On-slide:
  - Design systems before and with AI
- Speaker notes:
  - **Ý chính:** Phần 1 trả lời câu hỏi: AI đã dựng được màn hình rồi, chúng ta còn cần design system không?
  - Chúng ta bắt đầu từ kinh nghiệm của lớp, sau đó xem ví dụ và nghiên cứu.
- 🎨 Visual hint: Nền vàng, số phần lớn ở góc trái trên, tiêu đề ở giữa.

---

### DISCUSSION · Built a prototype with AI?
- Slide: 6 (`discuss-your-tools`)
- Title: Built a prototype with AI?
- On-slide:
  - Which tool did you use? What was easy, and what was hard?
- Speaker notes:
  - **Ý chính:** Bắt đầu từ kinh nghiệm của lớp, vừa biết ai dùng công cụ gì, vừa gom các khó khăn hay gặp.
  - **Câu hỏi cho lớp:** Bạn đã từng build prototype bằng AI chưa?
  - Bạn gõ “rồi” hoặc “chưa” vào chat.
  - Ai đã làm thì gõ tên công cụ, một điều thấy tiện và một điều thấy khó. Mời một hoặc hai bạn kể thêm.
  - Ai chưa làm thì gõ điều khiến bạn chưa thử.
  - Tôi kể một lần của tôi: màn hình trông ổn nhưng nhìn kỹ mới thấy sai.
  - Ghi hai cột lên bảng. Cột công cụ dùng ở cuối phần 1. Cột lỗi dùng ở cuối buổi, ví dụ sai màu, nút mỗi màn một kiểu, menu khác nhau.
  - **Số liệu:** Trong khảo sát 2025 của Stack Overflow, 31.476 developer kể họ khó chịu điều gì khi dùng AI. Câu được chọn nhiều nhất, 66%, là kết quả “gần đúng nhưng chưa đúng”.
  - **Chuyển slide:** Giờ chúng ta xem vì sao có những lỗi đó.
- 🎨 Visual hint: Nền tím, line-art, một câu hỏi.

---

### COMPARE · With and without a design system
- Slide: 7 (`same-request`)
- Kicker: One request, two results
- Title: With and without a design system
- On-slide:
  - “Add a list page, a detail page and a saved page.”
  - Without a design system
  - With a design system
- Speaker notes:
  - **Ý chính:** Cùng một yêu cầu, có design system thì các màn giống nhau hơn.
  - Yêu cầu gửi cho AI là: thêm một màn danh sách, một màn chi tiết và một màn đã lưu.
  1. Không có design system: AI tự chọn màu và kiểu nút cho từng màn. Xem riêng từng màn thì ổn, đặt cạnh nhau mới thấy lệch.
  2. Có design system: nội dung ba màn khác nhau, còn màu, nút và menu thì giống nhau vì AI dùng lại cái có sẵn.
  - Đây là hình minh hoạ. Cuối buổi chúng ta gửi lại đúng yêu cầu này trong phần demo.
  - **Chuyển slide:** Vậy cách làm việc với design system thay đổi thế nào khi có thêm AI?
- 🎨 Visual hint: Các cột đặt cạnh nhau, hiện dần theo click.

---

### COMPARE · Traditional vs AI
- Slide: 8 (`then-now`)
- Kicker: Design system
- Title: Traditional vs AI
- On-slide:
  - Traditional
  - With AI
  - Who uses the system
  - Designers and developers
  - Designers, developers and AI
  - Where it lives
  - A Figma library and documents
  - Code, plus a rules file
  - A new screen
  - Designer draws it, developer builds it
  - AI builds it, designer checks it
  - The prototype
  - Linked frames
  - Pages that run in a browser
  - Your main work
  - Draw screen after screen
  - Decide the components, check the result
  - Same in both: tokens, components and clear names.
- Speaker notes:
  - **Ý chính:** Trước đây design system dành cho người đọc, giờ AI cũng phải đọc được.
  1. Người dùng: ngoài designer và developer, giờ có thêm AI.
  2. Nơi lưu: ngoài thư viện Figma, design system cần có trong code và có một file rules để AI đọc.
  3. Màn hình mới: AI dựng bản đầu tiên, designer kiểm tra và yêu cầu sửa.
  4. Prototype: trước là các frame gắn link, giờ là trang chạy được trên trình duyệt.
  5. Việc chính của bạn: quyết định dùng component nào và kiểm tra kết quả.
  6. Phần không đổi: vẫn là token, component và cách đặt tên rõ ràng.
  - **Số liệu:** UX Tools khảo sát 1.478 designer và builder vào tháng 3 và 4/2026. 43,8% dành hơn nửa thời gian dựng sản phẩm cho code do AI tạo, còn 37,7% chưa dùng cách này.
  - Như vậy bạn nào chưa làm bao giờ cũng không phải là người duy nhất.
  - **Chuyển slide:** AI cần đọc design system. Vậy đưa cho AI ở dạng nào thì nó làm đúng nhất?
- 🎨 Visual hint: Các cột đặt cạnh nhau, hiện dần theo click.

---

### COMPARE · How AI follows a design system
- Slide: 9 (`evidence`)
- Kicker: Research
- Title: How AI follows a design system
- On-slide:
  - Research found
  - 95%
  - AI followed the design system best when it built from ready-made components
  - Highest of three ways tested, on six interfaces
  - Cha et al., CHI EA 2026
  - Our suggestion
  - Build the design system first. Then ask AI for screens.
- Speaker notes:
  - **Ý chính:** Đưa component dựng sẵn thì AI làm đúng design system hơn là chỉ đưa tài liệu hướng dẫn.
  1. Research found: nhóm Cha và cộng sự (CHI EA 2026) thử ba cách đưa design system cho AI, trên sáu giao diện.
  - Cách một là đưa cả tài liệu hướng dẫn. Cách hai là chỉ đưa phần liên quan. Cách ba là đưa component dựng sẵn.
  - Cách ba đúng design system nhiều nhất, khoảng 95%.
  - Nghiên cứu này nhỏ, phần thử với người chỉ có chín người làm nghề. Con số 95% không áp dụng cho mọi dự án.
  2. Our suggestion: khoá này dựng design system trước, rồi mới nhờ AI dựng màn hình. Đây là đề xuất của khoá, dựa trên kết quả ở trên.
  - **Chuyển slide:** Đó là thứ tự làm. Vậy nên dùng công cụ nào?
- 🎨 Visual hint: Các cột đặt cạnh nhau, hiện dần theo click.

---

### COMPARE · Ways to build an AI prototype
- Slide: 10 (`ways-to-build`)
- Kicker: No standard tool yet
- Title: Ways to build an AI prototype
- On-slide:
  - Code
  - Claude Code, Cursor
  - Design canvas
  - Claude Design, Figma Make
  - App builder
  - Lovable, v0
  - Same mindset: design system first
- Speaker notes:
  - **Ý chính:** Hiện chưa có công cụ nào là chuẩn chung để làm AI prototype. Bạn chọn cách hợp với bạn, còn thứ tự làm việc thì giống nhau.
  - Nhắc lại các công cụ lớp kể ở đầu buổi và xếp vào ba cách.
  1. Code: bạn mở folder của project và nhờ AI sửa thẳng vào file, rồi lưu lên GitHub. Cách này kiểm soát được nhiều nhất, nhưng phải quen với folder và file.
  2. Design canvas: bạn nhìn và chỉnh màn hình trực tiếp, gần với cách designer vẫn làm. Một số công cụ loại này kết nối với GitHub để đọc design system và chuyển kết quả sang code.
  3. App builder: bạn chat và có ngay một app chạy trên trình duyệt. Cách này dễ bắt đầu vì không phải cài gì.
  4. Same mindset: cách nào cũng cần design system và rules trước, sau đó mới dựng màn hình và tự kiểm tra bằng mắt. Đổi công cụ thì vẫn mang theo được những thứ này.
  - **Số liệu:** khảo sát AI in Design 2026 hỏi 906 designer vào tháng 3/2026. 49% đã tìm được vài công cụ nhưng vẫn đang tìm thêm, 37% đã có bộ công cụ rõ ràng. Nguồn: stateofaidesign.com. Người trả lời có thể dùng AI nhiều hơn designer bình thường.
  - Chưa biết chọn cách nào thì bắt đầu với công cụ bạn đang có. Nếu team đã có repo trên GitHub, hỏi developer xem họ đang dùng gì.
  - Prompt trong buổi này viết cho công cụ mở được folder. Dùng cách khác thì bạn tải cùng những file đó lên, hoặc kết nối repo GitHub nếu công cụ cho phép.
  - **Chuyển slide:** Chúng ta tóm lại phần 1 trước khi bắt tay vào làm.
- 🎨 Visual hint: Các cột đặt cạnh nhau, hiện dần theo click.

---

### RECAP · What changes
- Slide: 11 (`recap-change`)
- Kicker: Recap
- Title: What changes
- On-slide:
  - AI is a new user of your design system, so the system has to live in code.
  - AI builds the first version. You decide the components and check the result.
  - Today we build the design system. In Lesson 10 we build the prototype from it.
  - Your turn · type it in chat
  - Does your team have a design system in code, in Figma, or not yet?
- Speaker notes:
  - **Ý chính:** Phần 1 có ba điều cần nhớ.
  1. AI cũng dùng design system, vì vậy design system cần có trong code.
  2. AI dựng bản đầu tiên. Bạn chọn component và kiểm tra kết quả.
  3. Hôm nay làm design system. Lesson 10 mới build prototype từ design system đó.
  - **Câu hỏi cho lớp:** Design system của team bạn đang ở trong code, trong Figma, hay chưa có?
  - Bạn nào chưa có thì cứ yên tâm, phần 3 có cách làm riêng cho bạn.
  - **Chuyển slide:** Giờ chúng ta sang phần 2, xem design system của bạn cần có những gì.
- 🎨 Visual hint: Ba hàng icon line-art và khung "Your turn".

---

### SECTION DIVIDER · Plan the design system
- Slide: 12 (`divider-02`)
- Kicker: 02
- Title: Plan the design system
- On-slide:
  - Pick what you need from a design system
- Speaker notes:
  - **Ý chính:** Phần 2 giúp bạn chọn một design system và xem bạn cần gì từ đó, chưa dựng gì cả.
  - Đầu vào là một design system có sẵn và key screens của Lesson 8.
  - Sang phần 3, prompt sẽ yêu cầu AI liệt kê những thứ cần dựng cho bạn duyệt trước.
- 🎨 Visual hint: Nền vàng, số phần lớn ở góc trái trên, tiêu đề ở giữa.

---

### DIAGRAM · Find tokens and components
- Slide: 13 (`find-parts`)
- Kicker: One key screen
- Title: Find tokens and components
- On-slide:
  - Token
  - A named value, such as this purple
  - Component
  - A piece you use again, such as this card
- Speaker notes:
  - **Ý chính:** Trên một màn hình, chúng ta tìm hai thứ là token và component.
  - Trước mỗi lần bấm, cho lớp nhìn hình và đoán.
  1. Token là một giá trị có tên, ví dụ màu tím của nút.
  2. Component là một phần giao diện được dùng nhiều lần, ví dụ card. Trên màn này có hai card giống nhau.
  - Trong khoá này, design system gồm token và component. Màn hình thì sang Lesson 10 chúng ta mới dựng.
  - **Chuyển slide:** Chúng ta xem kỹ từng thứ, bắt đầu với token.
- 🎨 Visual hint: Card hoặc hình line-art nền trắng, hiện dần theo click.

---

### DEFINITION · Token
- Slide: 14 (`token-what`)
- Kicker: Definition
- Title: Token
- On-slide:
  - Named design values: colour, type size, spacing
  - Change a token once and every use of it changes
  - No hand-typed colour codes on each screen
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
  - [Token page](https://vannguyen2910.github.io/ai-design-workflow-template/project/urban-farming/work/prototype/design-system/docs/design-system.html#token-colour)
- Speaker notes:
  - **Ý chính:** Token là giá trị thiết kế được đặt tên, để sửa một chỗ thì mọi nơi cập nhật theo.
  - Nhìn vào hình: màu nút có tên là color-primary, cỡ chữ tiêu đề là text-title, khoảng cách là space-16.
  - Ví dụ công ty đổi màu thương hiệu. Có token thì bạn đổi giá trị color-primary một lần. Không có token thì phải tìm và sửa trên từng màn, rất dễ sót.
  - Mở link Token page để lớp thấy mỗi màu có một tên và một mã màu.
  - **Chuyển slide:** Token là từng giá trị riêng. Ghép nhiều token lại thì có component.
- 🎨 Visual hint: Định nghĩa bên trái, hình minh hoạ bên phải.

---

### DEFINITION · Component
- Slide: 15 (`component-what`)
- Kicker: Definition
- Title: Component
- On-slide:
  - Reusable interface pieces: buttons, inputs, choice cards
  - Built from tokens, with the states it needs, such as disabled, loading or error
  - You only build the components your key screens need
  - Button
  - Ảnh: Grab button: Place order
  - Ảnh: Grab button: Add to Basket
  - Input
  - Ảnh: Grab search field
  - Ảnh: Grab card number field
  - Choice card
  - Ảnh: Grab delivery options: standard selected, saver
  - Ảnh: Grab drink sizes: 500ml selected, 700ml
  - Each one is built once and used on every screen
  - [Button page](https://vannguyen2910.github.io/ai-design-workflow-template/project/urban-farming/work/prototype/design-system/docs/design-system.html#btn)
- Speaker notes:
  - **Ý chính:** Component là phần giao diện dựng một lần rồi dùng lại ở nhiều màn.
  - Trên hình có ba loại: button, input và choice card. Hai nút khác chữ nhưng vẫn là cùng một component.
  - Component lấy màu và cỡ chữ từ token, nên đổi token thì component cũng đổi theo.
  - Mỗi component có nhiều state, ví dụ nút bị khoá, đang tải hoặc báo lỗi. Bạn nào là product owner sẽ thấy quen, vì đây là những trường hợp hay ghi trong acceptance criteria.
  - Mở link Button page để xem các kiểu nút và state.
  - **Số liệu:** Sparkbox cho 8 developer dựng cùng một trang form theo hai cách. Dùng design system có sẵn thì nhanh hơn 47% so với code từ đầu. Đây là một thử nghiệm nhỏ.
  - **Chuyển slide:** Biết token và component là gì rồi, chúng ta lấy chúng ở đâu?
- 🎨 Visual hint: Định nghĩa bên trái, hình minh hoạ bên phải.

---

### NUMBERED · Start from a design system
- Slide: 16 (`ov-concepts`)
- Kicker: What you can use
- Title: Start from a design system
- On-slide:
  - Your own Figma file
  - Your team already built its tokens and components
  - A Figma kit you download
  - Ready to design with, but the code is still missing
  - A kit with Figma and code
  - Best choice if you don’t have a design system yet
  - Then your key screens show which tokens and components you need.
- Speaker notes:
  - **Ý chính:** Chúng ta bắt đầu từ một design system có sẵn, không vẽ lại từ đầu.
  - Hỏi nhanh trước khi bấm: team bạn đang dùng design system nào?
  1. Team đã có file Figma riêng, với màu, chữ và component. Bạn dùng luôn file đó.
  2. Bạn tải một bộ Figma có sẵn về. Bộ này giúp thiết kế nhanh, nhưng nếu không có code đi kèm thì phần 3 vẫn phải nhờ AI dựng code.
  3. Có những bộ đã có cả Figma lẫn code. Nếu bạn chưa có design system, nên chọn loại này vì component đã có người viết code và kiểm thử.
  4. Chọn được bộ rồi, bạn mở key screens của Lesson 8 để xem project cần những token và component nào.
  - **Chuyển slide:** Vậy bộ nào có cả Figma và code?
- 🎨 Visual hint: Card hoặc hình line-art nền trắng, hiện dần theo click.

---

### TABLE · Kits with Figma and code
- Slide: 17 (`ds-kits`)
- Kicker: No design system yet?
- Title: Kits with Figma and code
- On-slide:
  - Design system
  - Figma file
  - Code
  - Carbon
  - [Official file by IBM](https://carbondesignsystem.com/designing/kits/figma/)
  - [React, Apache 2.0](https://github.com/carbon-design-system/carbon)
  - Ant Design
  - [Free file by the community](https://www.figma.com/community/file/831698976089873405)
  - [React, MIT](https://github.com/ant-design/ant-design)
  - Material UI
  - [Official free version](https://mui.com/material-ui/design-resources/material-ui-for-figma/)
  - [React, MIT](https://github.com/mui/material-ui)
  - shadcn/ui
  - [Free files by the community](https://ui.shadcn.com/docs/figma)
  - [React, MIT](https://github.com/shadcn-ui/ui)
  - Pick the one closest to your visual direction.
- Speaker notes:
  - **Ý chính:** Bốn bộ này đều có file Figma và code mã nguồn mở, bạn chọn một bộ.
  - Mỗi ô trên slide là một link. Mở thử một file Figma và một repo để lớp thấy cùng một nút ở hai nơi.
  1. Carbon của IBM: file Figma do chính IBM làm, hợp với phần mềm cho doanh nghiệp.
  2. Ant Design: có nhiều component cho form và bảng dữ liệu. File Figma do cộng đồng làm, trang Ant Design có dẫn link. Phần 3 sẽ dùng bộ này làm ví dụ.
  3. Material UI: theo phong cách Material của Google. Bản Figma miễn phí không có variables, bản trả phí mới có.
  4. shadcn/ui: giao diện đơn giản nên dễ đổi style. Các file Figma miễn phí do cộng đồng đóng góp.
  5. Chọn bộ gần với visual direction của bạn nhất thì phải sửa ít nhất.
  - File Figma và code có thể lệch phiên bản, nhất là file do cộng đồng làm. Bạn so thử vài component trước khi dùng.
  - Thông tin xem ngày 29/12/2026. Bộ nào hợp với loại sản phẩm nào là gợi ý của khoá học, không phải kết quả nghiên cứu.
  - **Chuyển slide:** Chọn được bộ rồi, vì sao chưa nhờ AI dựng luôn?
- 🎨 Visual hint: Bảng ngắn, hiện từng hàng theo click.

---

### NUMBERED · Why plan the design system
- Slide: 18 (`why-list`)
- Kicker: Before you build
- Title: Why plan the design system
- On-slide:
  - See what repeats
  - One button on many screens is one component, built once
  - Agree on names
  - You, your team and AI use the same words
  - Decide before building
  - Two cards do the same job? Keep one
- Speaker notes:
  - **Ý chính:** Một design system có rất nhiều component, còn bạn chỉ cần một phần. Lập danh sách trước để biết cần gì và không dựng trùng.
  1. See what repeats: màn danh sách và màn đã lưu đều có card. Ghi vào danh sách thì đó là một component. Không ghi, AI dễ làm thành hai card khác nhau.
  2. Agree on names: bạn gọi là card, người khác gọi là box, AI dễ hiểu thành hai thứ. Danh sách giúp mọi người dùng chung một tên.
  3. Decide before building: có hai card gần giống nhau thì giữ một hay giữ cả hai? Quyết định trên danh sách nhanh hơn là dựng xong rồi sửa từng màn.
  - **Số liệu:** Trong thử nghiệm của Figma, designer có design system xong việc nhanh hơn 34%. Figma nói đây là mức cao nhất có thể đạt được, vì design system trong thử nghiệm rất khớp với bài làm.
  - **Chuyển slide:** Sang phần 3, prompt sẽ yêu cầu AI đưa danh sách này trước khi dựng. Giờ có một câu hỏi nhanh cho lớp.
- 🎨 Visual hint: Card hoặc hình line-art nền trắng, hiện dần theo click.

---

### QUICK CHECK · Quick check
- Slide: 19 (`quiz-opener`)
- Title: Quick check
- On-slide: Chỉ có tiêu đề.
- Speaker notes:
  - Có một câu hỏi nhanh để xem lại phần vừa học, không chấm điểm.
  - Bạn gõ một chữ cái vào chat.
- 🎨 Visual hint: Theo khuôn quick check; đáp án hiện sau khi lớp trả lời.

---

### QUICK CHECK · The AI prototype has the wrong brand colour on every screen. What do you fix?
- Slide: 20 (`quiz-1`)
- Kicker: Quick check
- Title: The AI prototype has the wrong brand colour on every screen. What do you fix?
- On-slide:
  - A
  - Each screen
  - B
  - Token
  - C
  - One component
  - D
  - One key screen
  - E
  - The last build prompt
  - Answer: B
  - Brand colour lives in tokens.
- Speaker notes:
  - **Ý chính:** Lỗi xuất hiện ở mọi màn thì sửa ở token hoặc component dùng chung.
  - Đọc câu hỏi: màu thương hiệu bị sai ở mọi màn, bạn sửa ở đâu?
  - Chờ lớp gõ đáp án vào chat rồi mới bấm.
  1. Đáp án là B, token. Màu thương hiệu nằm ở token nên sửa một lần là các màn cập nhật theo.
  - Chọn A thì phải sửa từng màn, và màn dựng sau vẫn sai.
  - Chọn C hoặc D thì chỉ sửa được một component hoặc một màn.
  - Chọn E thì token vẫn giữ giá trị sai.
- 🎨 Visual hint: Theo khuôn quick check; đáp án hiện sau khi lớp trả lời.

---

### RECAP · Plan the design system
- Slide: 21 (`recap-one-view`)
- Kicker: Recap
- Title: Plan the design system
- On-slide:
  - Start from a design system. Take only what your key screens need.
  - AI lists what you need before it builds. You merge, rename and correct the list.
  - If something is wrong on every screen, fix the token or component, not each screen.
  - Your turn · type it in chat
  - Which design system will you start from?
- Speaker notes:
  - **Ý chính:** Phần 2 có ba điều cần nhớ.
  1. Bắt đầu từ một design system có sẵn, rồi chỉ lấy những token và component mà key screens cần.
  2. Trước khi dựng, AI liệt kê những thứ cần làm. Bạn gộp, đổi tên và sửa danh sách đó.
  3. Nếu lỗi có ở mọi màn, sửa token hoặc component.
  - **Câu hỏi cho lớp:** Bạn sẽ bắt đầu từ design system nào?
  - **Chuyển slide:** Chọn được design system rồi, sang phần 3 chúng ta nhờ AI dựng thành code.
- 🎨 Visual hint: Ba hàng icon line-art và khung "Your turn".

---

### SECTION DIVIDER · Build the design system
- Slide: 22 (`divider-setup`)
- Kicker: 03
- Title: Build the design system
- On-slide:
  - Tokens and components in code
- Speaker notes:
  - **Ý chính:** Phần 3 nhờ AI dựng token và component chạy được trong code.
  - Đầu vào là design system bạn chọn ở phần 2, cùng key screens và visual direction của Lesson 8.
  - Kết quả là folder design-system cho AI dùng, và trang design-system.html cho bạn xem.
  - Bạn không cần biết code. Việc của bạn là xem kết quả và nói chỗ nào chưa đúng.
- 🎨 Visual hint: Nền vàng, số phần lớn ở góc trái trên, tiêu đề ở giữa.

---

### TABLE · Three ways to start
- Slide: 23 (`choose-path`)
- Kicker: Build the design system
- Title: Three ways to start
- On-slide:
  - What you have
  - What you do
  - Figma, paid plan
  - Connect with Figma MCP
  - Figma, free plan
  - Save a .fig file and give it to AI
  - No design system yet
  - Reuse an open repo and change its tokens
  - Same result: tokens and components in code.
- Speaker notes:
  - **Ý chính:** Có ba cách dựng design system, bạn chọn theo thứ bạn đang có.
  - Hỏi nhanh trước khi bấm: bạn có design system trong Figma chưa, và đang dùng gói free hay trả phí?
  1. Có Figma, gói trả phí: kết nối AI với Figma qua Figma MCP.
  2. Có Figma, gói free: lưu file .fig rồi đưa cho AI. Theo tài liệu của Figma (xem tháng 12/2026), gói free chỉ gọi được MCP 20 lượt mỗi tháng nên rất dễ hết.
  3. Chưa có design system: dùng repo của bộ bạn đã chọn ở phần 2, rồi đổi token theo visual direction của bạn.
  4. Cả ba cách đều cho ra token và component trong code.
  - Cách nào nhiều bạn dùng thì dừng lại kỹ hơn. Hai cách còn lại chỉ cần xem prompt và kết quả.
  - **Chuyển slide:** Chúng ta bắt đầu với cách thứ nhất, Figma MCP.
- 🎨 Visual hint: Bảng ngắn, hiện từng hàng theo click.

---

### PROCESS · Build design system with MCP
- Slide: 24 (`ds-prompt`)
- Kicker: How to
- Title: Build design system with MCP
- On-slide:
  - Connect AI to Figma
  - Once only. This is called Figma MCP
  - Copy your design system link
  - In Figma, right-click the frame, copy link to selection
  - Paste the prompt
  - In a folder with your key screens
  - Check, then say “next”
  - Open design-system.html, compare with Figma
  - I am a designer and I don’t code. Read my key screens in this folder first. List the tokens and components my key screens need, and wait for my ok.
  - Our design system is in Figma: [paste the link]
  - Then build only that list, in a design-system folder:
  - 1. Colours, text styles and spacing
  - 2. Components, with their states
  - I can’t read code. Show it all on design-system.html.
  - Stop after each step. I check the page, then say “next”. If something is not in Figma, ask me.
  - Can’t connect Figma? Attach screenshots of the frames instead, and check colours more carefully.
- Speaker notes:
  - **Ý chính:** Cách một: AI đọc thẳng design system trong Figma rồi dựng từng bước cho bạn kiểm tra.
  1. Kết nối công cụ AI với Figma, chỉ làm một lần. Nếu bị kẹt, bạn hỏi chính công cụ AI đó.
  2. Trong Figma, copy link đúng frame design system, đừng lấy link cả file.
  3. Tạo một folder, bỏ key screens của Lesson 8 vào, rồi dán prompt kèm link Figma.
  - AI liệt kê token và component cần dùng. Bạn gộp những thứ trùng nhau, sửa tên rồi mới đồng ý cho dựng.
  4. AI làm token trước, component sau, và dừng lại sau mỗi bước. Bạn mở design-system.html và so với Figma. Đúng thì gõ “next”.
  - Nếu chưa đúng, bạn nói bằng lời bình thường, ví dụ “góc nút tròn hơn bản Figma”.
  5. Không kết nối được thì đính kèm ảnh chụp frame. Lúc này AI phải đoán mã màu nên bạn cần kiểm tra màu kỹ hơn.
  - **Chuyển slide:** Nếu bạn dùng Figma gói free thì sao?
- 🎨 Visual hint: Các bước có hình line-art và mũi tên; slide có prompt thì prompt nằm trong ô chat bên phải.

---

### PROCESS · Build design system with .fig
- Slide: 25 (`ds-pipeline`)
- Kicker: How to · Figma free plan
- Title: Build design system with .fig
- On-slide:
  - Save a local copy
  - In Figma: File, then Save local copy
  - Put it in your project folder
  - Next to your key screens
  - Paste the prompt
  - AI has to be able to open the folder
  - Check the list, then build
  - Open design-system.html, compare with Figma
  - I am a designer and I don’t code. Read my key screens and design-system.fig in this folder.
  - If you need to install something, tell me what it is and wait for my ok.
  - List the tokens and components my key screens need, and which ones you found in the .fig file. If you can’t read something, say so. Don’t guess.
  - When I say ok, build only that list in a design-system folder: tokens first, then components. Show them on one page, design-system.html. Stop after each step until I say “next”.
  - .fig is Figma’s own format and may be read wrong. Check by eye.
  - [Sample .fig file](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/urban-farming/work/prototype/assets/Urban%20Farm.fig)
- Speaker notes:
  - **Ý chính:** Cách hai: lưu file .fig về máy rồi nhờ AI đọc, bạn kiểm tra kỹ hơn vì AI có thể đọc sai.
  1. Trong Figma, chọn File rồi Save local copy để có file .fig.
  - Mở link Sample .fig file nếu muốn dùng file có sẵn để làm mẫu.
  2. Bỏ file .fig vào cùng folder với key screens, thêm ảnh chụp các frame chính để so.
  3. Dán prompt vào công cụ AI mở được folder. Công cụ chat thông thường không đọc được .fig.
  4. AI liệt kê token và component cần dùng, và cho biết đã tìm thấy cái nào trong file .fig. Bạn so với Figma, đúng rồi mới cho dựng.
  - Dựng xong bước nào thì mở design-system.html xem bước đó, ổn thì gõ “next”.
  5. Figma khuyên không đưa file .fig cho công cụ bên ngoài vì có thể đọc sai. Cách này phù hợp để làm bài tập.
  - Nếu là file của công ty, bạn hỏi trước khi đưa cho công cụ AI.
  - **Chuyển slide:** Hai cách vừa rồi đều bắt đầu từ Figma. Chúng ta xem kết quả.
- 🎨 Visual hint: Các bước có hình line-art và mũi tên; slide có prompt thì prompt nằm trong ô chat bên phải.

---

### IMAGE · Built from the Figma file
- Slide: 26 (`ds-figma-result`)
- Kicker: Example
- Title: Built from the Figma file
- On-slide:
  - Ảnh: Colours: Each value has a name
  - Colours
  - Each value has a name
  - Ảnh: Text styles: One size for each job
  - Text styles
  - One size for each job
  - Ảnh: Components: With empty, filled and error states
  - Components
  - With empty, filled and error states
- Speaker notes:
  - **Ý chính:** Kết quả là một trang để bạn kiểm tra bằng mắt: màu, chữ và component.
  1. Colours: mỗi màu có tên và mã. Bạn đặt cạnh Figma rồi so từng màu.
  - Màu xanh chính ở đây đậm hơn bản Figma. Đây là thay đổi có chủ ý để chữ trắng trên nút dễ đọc hơn.
  2. Text styles: chữ hiện đúng cỡ thật, bạn dễ thấy cỡ nào quá to hoặc quá nhỏ.
  3. Components: ô nhập có ba state là trống, đã điền và báo lỗi. Thiếu state nào thì nhờ AI thêm rồi mới gõ “next”.
  - **Chuyển slide:** Còn nếu bạn chưa có design system trong Figma thì sao?
- 🎨 Visual hint: Ảnh chụp thật, nhãn ngắn, hiện dần theo click.

---

### PROCESS · Reuse a design system repo
- Slide: 27 (`ds-flow`)
- Kicker: No design system yet?
- Title: Reuse a design system repo
- On-slide:
  - Open repo
  - closest to your visual direction
  - Change tokens
  - from your visual direction
  - Keep what you need
  - only what your key screens need
  - Write the rule
  - use only what exists
  - Build screens
  - in Lesson 10
  - a component is missing
- Speaker notes:
  - **Ý chính:** Cách ba: lấy một design system có sẵn, đổi token cho đúng style của bạn.
  1. Mở repo của bộ bạn đã chọn ở phần 2, ví dụ Ant Design hoặc Material UI.
  2. Đổi token: màu, chữ, độ bo góc và khoảng cách.
  3. Chỉ giữ những component mà key screens của bạn cần.
  4. Viết rule để AI chỉ dùng những component này. Phần 4 nói kỹ cách viết.
  5. Sang Lesson 10 mới dựng màn hình.
  6. Nếu thiếu component thì quay lại bước ba để thêm, đừng để AI tự vẽ cái mới trên màn.
  - **Chuyển slide:** Chúng ta đi thử với Ant Design, bắt đầu từ việc kiểm tra repo.
- 🎨 Visual hint: Các bước có hình line-art và mũi tên; slide có prompt thì prompt nằm trong ô chat bên phải.

---

### IMAGE · Check the repo
- Slide: 28 (`ds-ant-find`)
- Kicker: Example · Ant Design
- Title: Check the repo
- On-slide:
  - 1. Read the repo
  - License MIT, latest release, still active
  - Ảnh: The ant-design repository on GitHub with About, License and latest release 6.7.3
  - 2. Try the components
  - Find the ones your flow needs on ant.design
  - Ảnh: Ant Design components overview page
  - [Ant Design repo](https://github.com/ant-design/ant-design)
  - [Components](https://ant.design/components/overview/)
- Speaker notes:
  - **Ý chính:** Trước khi dùng một repo, kiểm tra hai thứ: có được phép dùng không, và có đủ component không.
  1. Trên trang GitHub, xem license và lần cập nhật gần nhất. Ant Design dùng license MIT, bản mới nhất vào ngày chụp 2026-12-08 là 6.7.3.
  2. Trên trang Components, tìm những component mà key screens của bạn cần, ví dụ nút, ô nhập và card.
  - Mở hai link ở góc phải và làm mẫu hai bước này cho lớp.
  - Bạn không cần tải hay sao chép cả repo về.
  - **Chuyển slide:** Repo dùng được thì chúng ta đưa link cho AI.
- 🎨 Visual hint: Ảnh chụp thật, nhãn ngắn, hiện dần theo click.

---

### PROCESS · Build design system from a repo
- Slide: 29 (`ds-repo-howto`)
- Kicker: How to · No design system yet
- Title: Build design system from a repo
- On-slide:
  - Copy the repo link
  - From its page on GitHub
  - Open your project folder
  - With key screens and visual direction
  - Paste the prompt
  - AI has to be able to open the folder
  - Compare, then fix the tokens
  - Open design-system.html to see them
  - I am a designer and I don’t code. Read my key screens and visual direction in this folder first. List the tokens and components my key screens need, and wait for my ok.
  - Reuse this public design system. Install it as a package, don’t copy the repo:
  - github.com/ant-design/ant-design
  - Change only its tokens to match my visual direction. Save it in a design-system folder, and show the components on that list on one page, design-system.html.
  - Check text contrast. If a component is missing, ask me.
  - Another repo? Change the link, and check its licence first.
  - [Ant Design repo](https://github.com/ant-design/ant-design)
- Speaker notes:
  - **Ý chính:** AI cài design system có sẵn, đổi token theo visual direction, rồi dựng những component bạn cần.
  1. Copy link repo trên GitHub. Mở link ở góc phải để chỉ cho lớp chỗ copy.
  2. Mở folder của project, trong đó có key screens và visual direction của Lesson 8.
  3. Dán prompt. AI liệt kê token và component cần dùng, bạn duyệt xong thì AI làm tiếp ba việc: cài repo như một package, chỉ đổi token, và báo lại nếu thiếu component.
  4. Mở design-system.html và so với visual direction của bạn.
  - Nếu màu hoặc góc bo chưa đúng, nhờ AI sửa token, đừng sửa từng nút.
  5. Muốn dùng repo khác thì thay link trong prompt và kiểm tra license trước.
  - **Chuyển slide:** Chúng ta xem kết quả chạy thử với Ant Design.
- 🎨 Visual hint: Các bước có hình line-art và mũi tên; slide có prompt thì prompt nằm trong ô chat bên phải.

---

### IMAGE · Same components, new tokens
- Slide: 30 (`ds-repo-result`)
- Kicker: Example · Ant Design
- Title: Same components, new tokens
- On-slide:
  - Ảnh: Tabs, search and a card in the default blue theme
  - Original
  - The repo as it comes
  - Ảnh: The same components with a green button and round corners
  - Your tokens
  - Button text is hard to read, 3.1:1
  - Ảnh: The same components with a dark green button
  - After the check
  - Darker button, 9.5:1
- Speaker notes:
  - **Ý chính:** Chỉ đổi token là giao diện đã khác hẳn, nhưng phải kiểm tra chữ có dễ đọc không.
  1. Original: repo để nguyên, nút màu xanh dương.
  2. Your tokens: cùng component, đổi màu và độ bo góc theo visual direction. Chữ trắng trên nút xanh lá khó đọc, tỉ lệ tương phản chỉ 3,1:1.
  3. After the check: dùng màu đậm hơn trong cùng bảng màu, tỉ lệ tăng lên 9,5:1. Chữ cỡ này cần ít nhất 4,5:1 theo WCAG AA.
  - **Số liệu:** WebAIM kiểm tra một triệu trang chủ trong năm 2026, 83,9% có chữ không đủ tương phản. Đây là lỗi rất phổ biến, nên prompt có sẵn câu “Check the text contrast”.
  - **Chuyển slide:** Cả ba cách đều tạo ra một trang để bạn kiểm tra. Chúng ta xem kỹ trang đó.
- 🎨 Visual hint: Ảnh chụp thật, nhãn ngắn, hiện dần theo click.

---

### IMAGE · Your design system page
- Slide: 31 (`ds-page`)
- Kicker: Example
- Title: Your design system page
- On-slide:
  - Ảnh: A design-system folder with components, docs, library, tests and tokens
  - AI works with these files
  - Ảnh: A component page: a list of components on the left, a product card with a New label on the right
  - You open design-system.html to check
  - Tokens
  - Colours, text and spacing
  - Components
  - One entry for each component
  - States
  - Default, disabled, error
  - [Design system page](https://vannguyen2910.github.io/ai-design-workflow-template/project/urban-farming/work/prototype/design-system/docs/design-system.html)
  - [Folder](https://github.com/vannguyen2910/ai-design-workflow-template/tree/main/project/urban-farming/work/prototype/design-system)
- Speaker notes:
  - **Ý chính:** AI dùng folder code, còn bạn kiểm tra trên trang design-system.html.
  1. Bên trái là folder design-system. AI lấy component từ đây, bạn không cần đọc các file này.
  2. Bên phải là trang design-system.html. Bạn mở bằng trình duyệt và bấm vào từng component để xem.
  - Mở hai link ở góc phải để lớp thấy folder và trang web là hai cách xem cùng một design system.
  3. Trang này cần có đủ token, component bạn đã duyệt, và các state. Thiếu phần nào thì nhờ AI bổ sung.
  - Product owner và developer cũng góp ý được trên trang này mà không cần mở code.
  - **Chuyển slide:** Một project thì như vậy là đủ. Nếu nhiều team dùng chung thì sao?
- 🎨 Visual hint: Ảnh chụp thật, nhãn ngắn, hiện dần theo click.

---

### DIAGRAM · Shared system
- Slide: 32 (`ds-shared`)
- Kicker: Many teams
- Title: Shared system
- On-slide:
  - design-system
  - tokens · components · rules · skills
  - versioned release
  - Team A
  - own repo · uses v1.2.0
  - Team B
  - own repo · uses v1.2.0
  - Team C
  - own repo · uses v1.1.0
  - changes go back as a pull request
  - One team, one repo? Keep it in the project.
  - [Releases](https://github.com/ant-design/ant-design/releases)
  - [Pull requests](https://github.com/ant-design/ant-design/pulls)
- Speaker notes:
  - **Ý chính:** Khi nhiều team dùng chung, design system nên nằm ở một nơi riêng và có version.
  1. Design system nằm trong một repo chung, tức là một folder trên mạng có lưu lịch sử thay đổi.
  2. Mỗi lần cập nhật thì có một version mới. Từng team tự chọn lúc nào chuyển sang version đó.
  3. Team nào cần thêm component thì gửi đề xuất về repo chung, gọi là pull request. Có người duyệt rồi mới thêm vào.
  - Mở hai link ở góc phải để xem danh sách version và đề xuất thật của Ant Design.
  4. Nếu chỉ có một team và một project, bạn để design system ngay trong project là đủ.
  - **Chuyển slide:** Chúng ta nghỉ một chút, rồi quay lại tóm tắt phần 3.
- 🎨 Visual hint: Card hoặc hình line-art nền trắng, hiện dần theo click.

---

### MILESTONE · Break 5 min
- Slide: 33 (`break-time`)
- Title: Break 5 min
- On-slide:
  - Grab some water, see you soon.
- Speaker notes:
  - Lớp nghỉ 5 phút. Bật đồng hồ đếm giờ để mọi người cùng thấy.
  - Trong lúc nghỉ, mở sẵn file AGENTS.md và folder rules cho phần 4.
  - **Chuyển slide:** Quay lại, chúng ta tóm tắt phần 3 trước khi viết rules.
- 🎨 Visual hint: Nền vàng, đồng hồ line-art.

---

### RECAP · Build the design system
- Slide: 34 (`recap-setup`)
- Kicker: Recap
- Title: Build the design system
- On-slide:
  - AI does the technical setup. You compare each component by eye.
  - Tokens first, then components. Check each one on the design system page.
  - No design system yet? Start from one open repo and change its tokens.
  - Your turn · type it in chat
  - Which of the three ways fits your project?
- Speaker notes:
  - **Ý chính:** Phần 3 có ba điều cần nhớ.
  1. AI làm phần kỹ thuật. Bạn xem từng component và nói chỗ cần sửa.
  2. Làm token trước, component sau. Xong bước nào thì mở design-system.html kiểm tra bước đó.
  3. Chưa có design system thì dùng một repo mã nguồn mở và đổi token.
  - **Câu hỏi cho lớp:** Trong ba cách, cách nào phù hợp với project của bạn?
  - **Chuyển slide:** Đã có token và component. Làm sao để AI dùng đúng chúng ở mọi màn?
- 🎨 Visual hint: Ba hàng icon line-art và khung "Your turn".

---

### SECTION DIVIDER · Write rules and patterns
- Slide: 35 (`divider-rules`)
- Kicker: 04
- Title: Write rules and patterns
- On-slide:
  - So AI uses your design system correctly
- Speaker notes:
  - **Ý chính:** Phần 4 viết hướng dẫn để AI dùng design system đúng cách.
  - Đầu vào là folder design-system vừa làm ở phần 3.
  - Kết quả là một file rules và một file pattern. Sau đó chúng ta xem demo.
  - **Số liệu:** Vercel cho AI dựng sáu trang, ba trang có file hướng dẫn thiết kế và ba trang không có. Tổng số lỗi là 39 so với 91. Thử nghiệm này rất nhỏ, và trang nào cũng vẫn còn lỗi cần sửa.
  - Như vậy file hướng dẫn giúp giảm lỗi, nhưng bạn vẫn phải kiểm tra.
- 🎨 Visual hint: Nền vàng, số phần lớn ở góc trái trên, tiêu đề ở giữa.

---

### NUMBERED · Five rules to start
- Slide: 36 (`which-rules`)
- Kicker: Rules file
- Title: Five rules to start
- On-slide:
  - Scope
  - Build only the flow you will test
  - Tokens
  - Never invent a colour or a spacing
  - Components
  - Use what exists. Ask if one is missing
  - Layout
  - Same type of screen, same layout
  - Done
  - Check, then say what is not built
  - [AGENTS.md](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/urban-farming/work/prototype/AGENTS.md)
  - [Rules folder](https://github.com/vannguyen2910/ai-design-workflow-template/tree/main/project/urban-farming/work/prototype/rules)
- Speaker notes:
  - **Ý chính:** Rules là những điều AI phải theo ở mọi màn. Bắt đầu với năm rule ngắn là đủ.
  1. Scope: chỉ dựng flow bạn sẽ test. Nhờ làm màn danh sách thì AI không tự thêm màn cài đặt.
  2. Tokens: không tự thêm màu hoặc khoảng cách mới.
  3. Components: dùng component có sẵn, nếu thiếu thì hỏi.
  4. Layout: màn cùng kiểu thì dùng cùng layout. Màn đã lưu làm theo màn danh sách.
  5. Done: kiểm tra trước khi báo xong, và nói rõ phần nào chưa làm.
  - Mở link AGENTS.md rồi Rules folder để lớp xem file thật. Project mẫu này lớn nên file dài hơn, bạn chưa cần viết nhiều như vậy.
  - **Số liệu:** Một nghiên cứu năm 2026 về AGENTS.md (arXiv 2602.11988) cho thấy AI làm theo hướng dẫn trong file khá tốt. Tuy nhiên file này thường không giúp AI hoàn thành nhiều việc hơn, còn chi phí chạy tăng hơn 20%.
  - Nghiên cứu đó thử trên việc sửa code, chưa thử trên giao diện. Điều chúng ta rút ra là viết ngắn, chỉ ghi quy định riêng của project.
  - **Chuyển slide:** Năm rule này áp dụng cho mọi màn. Còn những tình huống riêng thì sao?
- 🎨 Visual hint: Card hoặc hình line-art nền trắng, hiện dần theo click.

---

### COMPARE · Rules and patterns
- Slide: 37 (`rules-patterns`)
- Kicker: Rules file
- Title: Rules and patterns
- On-slide:
  - Rules
  - Always true, on every screen
  - Use only our tokens
  - Use only our components
  - Build only this flow
  - Check before you say done
  - Same type of screen, same layout
  - Pattern
  - One way to solve one user task
  - When
  - A list has no items
  - Use
  - One message, one button
  - Because
  - People need a next step
  - Not for
  - Loading or errors
  - [Pattern example](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/urban-farming/work/prototype/patterns/browse-and-search.md)
- Speaker notes:
  - **Ý chính:** Rule áp dụng cho mọi màn. Pattern chỉ cách xử lý một tình huống cụ thể.
  1. Rules: ví dụ “chỉ dùng màu trong design system”. Màn nào cũng phải theo.
  2. Pattern: ví dụ màn đã lưu khi người dùng chưa lưu gì. Rule không nói lúc này phải hiện gì.
  3. Pattern trả lời bằng bốn dòng:
  - When: khi danh sách chưa có gì.
  - Use: một câu thông báo và một nút.
  - Because: người dùng cần biết làm gì tiếp theo.
  - Not for: lúc đang tải hoặc bị lỗi.
  - Bạn nào là product owner sẽ thấy cách viết này gần với acceptance criteria, không cần biết code vẫn viết được.
  - Mở link Pattern example để xem một pattern thật.
  - Figma cũng khuyên viết nhiều file ngắn và ghi rõ khi nào dùng, nên mỗi pattern là một file riêng.
  - **Câu hỏi cho lớp:** Trong sản phẩm của bạn, tình huống nào hay lặp lại ở nhiều màn?
  - **Chuyển slide:** Bạn giữ câu trả lời đó, chúng ta sẽ viết nó thành pattern đầu tiên.
- 🎨 Visual hint: Các cột đặt cạnh nhau, hiện dần theo click.

---

### PROCESS · Write rules and patterns
- Slide: 38 (`ov-rules`)
- Kicker: How to
- Title: Write rules and patterns
- On-slide:
  - Look at your design system
  - What must AI never change?
  - Write one pattern
  - When, Use, Because, Not for
  - Paste the prompt
  - AI saves the rules and your pattern
  - Test them
  - Ask for a screen with an empty list
  - Read design-system first. Write AGENTS.md with five short rules:
  - 1. Scope: build only the flow we test
  - 2. Tokens: use only values in design-system
  - 3. Components: use what exists, ask if one is missing
  - 4. Layout: same type of screen, same layout
  - 5. Done: check, then say what is not built
  - Save my pattern in a patterns folder and point to it from AGENTS.md: [paste When, Use, Because, Not for]
  - Then test it: build one test screen, a list with no items. Tell me which rules and which pattern you used.
  - Wrong result? Fix the rule, not only the screen.
- Speaker notes:
  - **Ý chính:** Bạn viết bốn dòng pattern, AI lưu rules và pattern thành file, rồi bạn cho AI làm thử.
  1. Mở trang design-system.html và hỏi: AI không được tự đổi những gì? Thường là màu, khoảng cách và component.
  2. Viết một pattern bốn dòng cho tình huống bạn vừa nghĩ tới. Nếu chưa có, dùng ví dụ danh sách trống.
  3. Dán prompt và thay phần trong ngoặc bằng bốn dòng đó. AI tạo file AGENTS.md và một file pattern.
  4. Nhờ AI dựng một màn thử, là danh sách trống, rồi xem nó có làm theo pattern không. Màn này chỉ để kiểm tra rules, chưa phải prototype.
  5. Nếu chưa đúng, sửa câu trong rule rồi cho dựng lại. Chỉ sửa màn đó thì lần sau AI vẫn làm sai.
  - **Chuyển slide:** Chúng ta xem các file này sau khi AI làm xong.
- 🎨 Visual hint: Các bước có hình line-art và mũi tên; slide có prompt thì prompt nằm trong ô chat bên phải.

---

### IMAGE · Rules and patterns example
- Slide: 39 (`ov-rules-result`)
- Kicker: Outcome
- Title: Rules and patterns example
- On-slide:
  - Ảnh: AGENTS.md with five rules and a link to one pattern
  - AGENTS.md
  - Five rules, one link to the pattern
  - Ảnh: empty-list.md with When, Use, Because and Not for
  - empty-list.md
  - One pattern, four lines
  - Ảnh: A Saved screen with one message and one button
  - The screen AI builds
  - One message, one button
- Speaker notes:
  - **Ý chính:** Sau prompt, bạn có một file rules, một file pattern và một màn thử.
  1. AGENTS.md: năm rule, mỗi rule một dòng. Dòng cuối chỉ AI tới file pattern.
  2. empty-list.md: bốn dòng When, Use, Because và Not for.
  3. Màn đã lưu khi chưa có gì: có một câu thông báo và một nút, đúng như pattern yêu cầu.
  - Chỉ cho lớp thấy màu và nút ở màn này lấy đúng từ design system.
  - **Chuyển slide:** Đây là bản ngắn nhất. Chúng ta xem thêm vài file dài hơn từ một project mẫu.
- 🎨 Visual hint: Ảnh chụp thật, nhãn ngắn, hiện dần theo click.

---

### IMAGE · Rule examples
- Slide: 40 (`rules-examples`)
- Kicker: Sample prototype
- Title: Rule examples
- On-slide:
  - [Rules folder](https://github.com/vannguyen2910/ai-design-workflow-template/tree/main/project/urban-farming/work/prototype/rules)
  - tokens.md
  - Ảnh: tokens.md: applies when, why, do, don't and check
  - states.md
  - Ảnh: states.md: applies when, why, do, don't and check
- Speaker notes:
  - **Ý chính:** Khi project lớn hơn, mỗi rule có thể tách thành một file riêng với năm mục giống nhau.
  - Năm mục là Applies when, Why, Do, Don’t và Check. Bạn chỉ cần nhìn cấu trúc, không cần hiểu phần code.
  1. tokens.md: ở mục Do có một ví dụ đúng và một ví dụ sai. AI dễ làm theo hơn khi thấy cả hai.
  2. states.md: ở mục Why ghi lại một lỗi từng gặp, form cho gửi khi ô bắt buộc còn trống. Bạn cũng có thể viết rule từ lỗi mà AI vừa làm sai.
  - Mở link Rules folder nếu lớp muốn xem thêm.
  - **Chuyển slide:** File states.md nhắc AI đọc folder patterns trước. Trong folder đó có gì?
- 🎨 Visual hint: Ảnh chụp thật, nhãn ngắn, hiện dần theo click.

---

### IMAGE · Browse and search
- Slide: 41 (`pattern-search`)
- Kicker: Pattern example
- Title: Browse and search
- On-slide:
  - [browse-and-search.md](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/urban-farming/work/prototype/patterns/browse-and-search.md)
  - What the file says
  - Ảnh: browse-and-search.md: When, Use, Because, Not for
  - On the screen
  - Ảnh: Search field with filters under it
  - The file names the components, so AI knows which ones to use.
- Speaker notes:
  - **Ý chính:** Mỗi pattern nói về một tình huống. Ví dụ đầu tiên là tìm kiếm.
  - Bạn không cần hiểu project này, chỉ cần so file bên trái với màn hình bên phải.
  1. File có bốn dòng: khi nào dùng, dùng gì, vì sao, và không dùng cho việc gì.
  2. File ghi dùng ô search và các nút filter. Màn hình có đúng hai thứ đó.
  3. SearchField và Toggle là tên component trong design system, nên AI biết phải lấy component nào.
  - Mở link ở góc phải để lớp xem trọn file.
  - **Chuyển slide:** Ví dụ tiếp theo là đổi số lượng trong giỏ hàng.
- 🎨 Visual hint: Ảnh chụp thật, nhãn ngắn, hiện dần theo click.

---

### IMAGE · Edit quantity
- Slide: 42 (`pattern-cart`)
- Kicker: Pattern example
- Title: Edit quantity
- On-slide:
  - [edit-quantity.md](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/urban-farming/work/prototype/patterns/edit-quantity.md)
  - What the file says
  - Ảnh: edit-quantity.md: When, Use, Because, Not for
  - On the screen
  - Ảnh: Two items, each with a stepper
  - At the minimum, minus is off. Removing an item is a separate action.
- Speaker notes:
  - **Ý chính:** Đổi số lượng và xoá món là hai việc khác nhau. Danh sách nào có số lượng cũng dùng được pattern này.
  1. File ghi dùng nút cộng và trừ cho từng món, còn xoá thì dùng một nút riêng. Dòng Because giải thích vì sao.
  2. Giỏ hàng trên màn hình là một ví dụ: món nào cũng có nút cộng và trừ giống nhau.
  3. Khi số lượng ở mức thấp nhất thì nút trừ bị khoá, nên người dùng không xoá nhầm món.
  - Nếu không ghi điều này, mỗi lần dựng AI có thể làm một kiểu.
  - **Chuyển slide:** Ví dụ cuối là lúc người dùng gửi đi mà còn thiếu thông tin.
- 🎨 Visual hint: Ảnh chụp thật, nhãn ngắn, hiện dần theo click.

---

### IMAGE · Submit and confirm
- Slide: 43 (`pattern-payment`)
- Kicker: Pattern example
- Title: Submit and confirm
- On-slide:
  - [submit-a-form.md](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/urban-farming/work/prototype/patterns/submit-a-form.md)
  - What the file says
  - Ảnh: submit-a-form.md: When, Use, Because, Not for
  - On the screen
  - Ảnh: Empty card fields, each with its error message
  - Missing details? Nothing is sent, and the error sits under the field.
- Speaker notes:
  - **Ý chính:** Pattern này nói rõ phải làm gì khi người dùng gửi đi mà thông tin còn thiếu hoặc sai.
  1. Đọc dòng Because: không được gửi gì đi khi thông tin còn thiếu hoặc sai.
  2. Màn hình thanh toán là một ví dụ: ô nào còn trống thì lỗi hiện ngay dưới ô đó.
  3. Lỗi nói rõ cần điền gì, ví dụ số thẻ có 13 đến 19 chữ số.
  - Đặt hàng, đăng ký hay lưu cài đặt đều dùng được pattern này.
  - Bạn nào là product owner có thể viết những dòng này, vì nó gần giống acceptance criteria.
  - **Chuyển slide:** Có rules và patterns rồi, nhưng nếu AI làm khác mà lại đẹp hơn thì sao?
- 🎨 Visual hint: Ảnh chụp thật, nhãn ngắn, hiện dần theo click.

---

### DISCUSSION · Keep or drop?
- Slide: 44 (`discuss-keep-drop`)
- Title: Keep or drop?
- On-slide:
  - AI builds a screen nicer than your team's design system. Do you keep it, or make it redo the work?
- Speaker notes:
  - **Ý chính:** Khi AI làm khác design system, team cần quyết định rồi ghi lại.
  - Ví dụ AI tự thêm một kiểu card mới, trông đẹp hơn card team đang dùng.
  - **Câu hỏi cho lớp:** Bạn giữ hay bỏ card đó, và vì sao?
  - Bạn gõ “keep” hoặc “drop” vào chat, kèm một lý do.
  - Gợi ý khi lớp trả lời xong: có thể giữ nếu chỉ để test ý tưởng. Nếu developer sẽ dùng tiếp thì nên bỏ, hoặc thêm card đó vào design system trước.
  - Quyết định xong thì ghi vào file rules để lần sau AI làm đúng ngay.
  - **Chuyển slide:** Vậy khi nào design system đủ tốt để dùng cho Lesson 10?
- 🎨 Visual hint: Nền tím, line-art, một câu hỏi.

---

### NUMBERED · Ready check
- Slide: 45 (`ov-done`)
- Kicker: Before Lesson 10
- Title: Ready check
- On-slide:
  - Enough components
  - Everything your key screens need is there
  - Real content
  - Long names, real numbers, missing photos
  - All states
  - Empty, loading and error, even if your screens have none
  - One place to look
  - One page shows every token and component
- Speaker notes:
  - **Ý chính:** Trước Lesson 10, bạn kiểm tra design system theo bốn điểm.
  1. Enough components: mở key screens của Lesson 8, xem nút, card và ô nhập nào cũng đã có trong design system chưa.
  2. Real content: thử component với tên dài, số thật và trường hợp thiếu ảnh.
  3. All states: xem đủ lúc trống, đang tải và báo lỗi. Bản thiết kế thường thiếu ba trường hợp này.
  4. One place to look: có một trang xem được mọi token và component.
  - **Chuyển slide:** Design system đủ bốn điểm này thì Lesson 10 sẽ dùng nó như thế nào? Chúng ta xem trước.
- 🎨 Visual hint: Card hoặc hình line-art nền trắng, hiện dần theo click.

---

### DEMO · Live demo
- Slide: 46 (`demo`)
- Title: Live demo
- On-slide:
  - [Project folder](https://github.com/vannguyen2910/ai-design-workflow-template/tree/main/project/urban-farming/work/prototype)
  - [Prototype](https://vannguyen2910.github.io/ai-design-workflow-template/project/urban-farming/work/prototype/e2e-high-level-flow/urban-farm/screens/home.html)
- Speaker notes:
  - **Ý chính:** Đây là phần xem trước Lesson 10. Gửi lại đúng yêu cầu ở đầu buổi, lần này AI đã có design system và rules.
  - Lớp chỉ xem, chưa cần làm theo. Ở Lesson 10 chúng ta mới build từng bước.
  1. Mở link Project folder, chỉ nhanh design system và file rules nằm ở đâu.
  2. Gửi yêu cầu: “Add a list page, a detail page and a saved page.”
  3. Trong lúc chờ, cho lớp xem AI đọc file nào và dùng lại component nào.
  4. Đặt ba màn cạnh nhau và so màu, nút, menu.
  - Nếu công cụ chạy chậm hoặc bị lỗi, chuyển sang slide kế để xem kết quả có sẵn.
- 🎨 Visual hint: Nền trắng, icon màn hình có nút play.

---

### IMAGE · Three pages, same components
- Slide: 47 (`demo-result`)
- Kicker: Preview of Lesson 10
- Title: Three pages, same components
- On-slide:
  - “Add a list page, a detail page and a saved page.”
  - Ảnh: List page with tile cards
  - List page
  - List layout, tile cards
  - Ảnh: Detail page
  - Detail page
  - Detail layout
  - Ảnh: Saved page with row cards
  - Saved page
  - Same list layout, row cards
  - [Prototype](https://vannguyen2910.github.io/ai-design-workflow-template/project/urban-farming/work/prototype/e2e-high-level-flow/urban-farm/screens/home.html)
- Speaker notes:
  - **Ý chính:** Ba màn có nội dung khác nhau nhưng dùng chung component và layout.
  - Nếu demo chạy được thì so với kết quả vừa có. Nếu không thì dùng ba ảnh này, dựng sẵn từ một project mẫu.
  1. List page: dùng layout danh sách, mỗi mục là một card có ảnh.
  2. Detail page: dùng layout chi tiết, ảnh ở trên và thông tin ở dưới.
  3. Saved page: dùng lại layout danh sách, chỉ khác kiểu card và nội dung.
  - Mở link Prototype để bấm thử các màn thật. List page và Saved page trong ảnh chưa có trên link này.
  - Nhắc lại hình đầu buổi: cùng yêu cầu này, khi không có design system thì ba màn có ba kiểu khác nhau.
  - **Chuyển slide:** Chúng ta tóm lại phần 4.
- 🎨 Visual hint: Ảnh chụp thật, nhãn ngắn, hiện dần theo click.

---

### RECAP · Write rules and patterns
- Slide: 48 (`recap-build`)
- Kicker: Recap
- Title: Write rules and patterns
- On-slide:
  - Five rules are always on. Every screen follows them.
  - A pattern solves one task in four lines: When, Use, Because, Not for.
  - The design system is ready when it has everything your key screens need.
  - Your turn · type it in chat
  - Which task in your product needs a pattern first?
- Speaker notes:
  - **Ý chính:** Phần 4 có ba điều cần nhớ.
  1. Năm rule áp dụng cho mọi màn.
  2. Mỗi pattern xử lý một tình huống, viết bằng bốn dòng When, Use, Because và Not for.
  3. Design system sẵn sàng khi có đủ những gì key screens cần.
  - **Câu hỏi cho lớp:** Trong sản phẩm của bạn, tình huống nào cần có pattern đầu tiên?
  - **Chuyển slide:** Chúng ta ghép cả bốn phần lại để xem bạn có gì.
- 🎨 Visual hint: Ba hàng icon line-art và khung "Your turn".

---

### DIAGRAM · Your design system
- Slide: 49 (`summary`)
- Kicker: Summary
- Title: Your design system
- On-slide:
  - Tokens and components
  - Built in code today
  - Rules and patterns
  - Five rules and one pattern
  - Prototype
  - Built from it, in Lesson 10
- Speaker notes:
  - **Ý chính:** Hôm nay chúng ta build design system. Lesson 10 mới build prototype dựa trên nó.
  1. Tokens and components: chọn ở phần 2, dựng bằng code ở phần 3.
  2. Rules and patterns: năm rule và một pattern, viết ở phần 4, để AI dùng design system đúng cách.
  3. Prototype: ở Lesson 10, bạn đưa design system, key screens và flow cho AI để dựng màn hình.
  - **Chuyển slide:** Bạn có câu hỏi nào về các bước vừa rồi không?
- 🎨 Visual hint: Card hoặc hình line-art nền trắng, hiện dần theo click.

---

### Q&A · Q&A
- Slide: 50 (`qa`)
- Kicker: Your questions on
- Title: Q&A
- On-slide:
  - Your design system
  - Writing rules for AI
  - Your homework
- Speaker notes:
  - Mở lại bảng lỗi ở đầu buổi. Với từng lỗi, hỏi lớp nên sửa bằng token, component hay rule.
  - Trả lời trước những câu đã ghi trong chat, ưu tiên câu về design system và dữ liệu công ty.
  - Câu hỏi về dựng màn hình thì ghi lại cho Lesson 10. State và accessibility của prototype sẽ học ở Lesson 10 và Lesson 11.
  - Nếu lớp hỏi các số liệu có chắc không: phần lớn là thử nghiệm nhỏ hoặc do chính công ty công bố. Chúng cho thấy hướng nên làm, chưa đủ để dự đoán kết quả cho project của bạn.
  - **Câu hỏi cho lớp:** Bước nào bạn thấy khó nhất khi tự làm ở nhà?
- 🎨 Visual hint: Card hoặc hình line-art nền trắng, hiện dần theo click.

---

### PRACTICE · Build your design system
- Slide: 51 (`practice`)
- Kicker: Practice
- Title: Build your design system
- On-slide:
  - Homework
  - Prepare
  - Key screens and visual direction from Lesson 8
  - A design system in Figma, or a kit with code
  - Homework
  - Build
  - Pick a design system, check what you need from it
  - Build tokens and components in code
  - Check every component on one page
  - Write five rules and one pattern
  - [Practice sheet](https://vannguyen2910.github.io/ai-design-workflow/lessons/ai-prototyping/practice/)
  - [Workspace template](https://github.com/vannguyen2910/ai-design-workflow-template)
- Speaker notes:
  - **Ý chính:** Homework chỉ build design system cho project của bạn, xong trước Lesson 10. Chưa cần dựng màn hình.
  1. Prepare: mở key screens và visual direction của Lesson 8. Nếu chưa có design system trong Figma thì chọn một bộ có cả Figma và code.
  2. Build: chọn design system, duyệt danh sách những gì cần, dựng token và component, kiểm tra trên một trang, rồi viết năm rule và một pattern.
  - Làm tất cả trong cùng một folder, vì prompt sau cần đọc file của bước trước. Prompt có sẵn trên slide.
  - Giữ folder này lại, Lesson 10 chúng ta build prototype ngay trong đó.
  - Mở hai link ở góc phải: Practice sheet là đề bài, Workspace template là folder mẫu để tải về.
  - Design system của công ty có thể là thông tin mật. Nếu không chắc, dùng bản của giảng viên.
  - Bị kẹt ở bước nào thì ghi lại và mang câu hỏi tới Lesson 10.
- 🎨 Visual hint: Card hoặc hình line-art nền trắng, hiện dần theo click.

---

### END · Set the base first, then let AI build on it
- Slide: 52 (`end`)
- Kicker: Takeaway
- Title: Set the base first, then let AI build on it
- On-slide:
  - Next session: Build the Prototype
  - UX Level Up
- Speaker notes:
  - Điều cần nhớ của buổi này: dựng design system và rules trước, rồi mới nhờ AI dựng màn hình.
  - Bạn làm xong design system trước Lesson 10. Đầu buổi sau chúng ta xem bài, rồi build prototype dựa trên design system đó.
  - Cảm ơn cả lớp.
- 🎨 Visual hint: Nền tối, một câu takeaway.

---

## Appendix

Các slide ẩn, nằm sau slide cuối của deck. Sáu slide về key screens (`divider-03`, `template-what`, `message-anchor`, `ov-build`, `ov-build-result`, `recap-screens`) để dành cho Lesson 10.

- `one-view-what`
- `four-layers`
- `shell-what`
- `page-what`
- `uf-layers`
- `whole-process`
- `inputs-map`
- `ds-pipeline-roles`
- `ds-starter`
- `ds-mui-repo`
- `ds-direction`
- `ds-ant-theme`
- `scope`
- `uf-rules`
- `rewrite-rules`
- `pattern-what`
- `rules-as-decisions`
- `uf-pattern`
- `which-skills`
- `skills-example`
- `recap-rules`
- `divider-04`
- `build-process`
- `ov-reuse`
- `the-aim`
- `four-problems`
- `prototype-limits`
- `uf-folder`
- `ov-concepts-screens`
- `activity-looked-fine`
- `ov-breakdown`
- `parts-list`
- `patterns-examples`
- `divider-03`
- `template-what`
- `message-anchor`
- `ov-build`
- `ov-build-result`
- `recap-screens`
- `ov-parts`

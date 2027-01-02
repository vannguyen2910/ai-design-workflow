---
title: "Build the Prototype"
lesson_file: "build-prototype-lesson.md"
level: ""
slide_count: 29
duration: "90 min"
status: draft
built_deck: "https://claude.ai/artifact/LgfijAcJGCY6MWqRqFScL4"
last_synced: 2027-01-01
---

## Session metadata

| Field | Value |
|---|---|
| Program | AI Design Workflow |
| Track / session | Lesson 10, online, 90 phút; 7 đến 8 người (designer, PO, PM) |
| Stage | Develop |
| Prior session | Lesson 9: Design System in Code |
| Next session | Lesson 11: Audit & Test Plan |
| Running example | Delivery app hư cấu; học viên làm trên project của mình |
| Chia giờ `[to confirm]` | chữa bài Lesson 9 20, Second View và share 30, practice 35, hỏi đáp và close 5 |

---

## Slides

---

### 1 · COVER · Build the Prototype Journey
- Kicker: 2026 · UX Level Up
- Title: Build the Prototype Journey
- On-slide:
  - Lesson 10 · Develop
  - Build screens from One View and your flow, fix at the right layer, then share it
  - Ảnh: Four AI robots working on laptops

- Speaker notes:
  - Chào cả nhóm, đây là Lesson 10.
  - Đầu giờ chúng ta chữa bài của Lesson 9.
  - Sau đó là cách dựng The Second View và share prototype.
  - Cuối buổi bạn dựng prototype ngay trên lớp.

---

### 2 · RECAP · After Lesson 9
- Kicker: Recap
- Title: After Lesson 9 we have
- On-slide:
  - 01
  - Design system in code
  - Tokens and components you checked in the browser
  - 02
  - One View
  - Shell, templates and pages built from your concept
  - 03
  - A flow and a question
  - What the prototype has to answer

- Speaker notes:
  - Ở Lesson 9 chúng ta đưa design system vào code, viết rules cho AI và dựng One View.
  - 1. Design system in code
    - Token và component đã được bạn mở trên trình duyệt để kiểm.
  - 2. One View
    - Shell, template và page ráp từ cùng bộ phận.
  - 3. A flow and a question
    - Flow bạn chọn và câu hỏi prototype cần trả lời.

  > One View của bạn đã có chưa, và chỗ nào còn lệch concept?

---

### 3 · HOMEWORK REVIEW
- Kicker: Homework review
- Title: Review, then improve
- On-slide:
  - Where we work
  - Your homework from Lesson 9
  - 01
  - Open your One View
  - Tokens, components and pages in the browser
  - 02
  - Compare with the concept
  - Which page looks different, and why?
  - 03
  - Note what you will fix
  - Fix it before you build the journey

- Speaker notes:
  - Đầu giờ chúng ta chữa bài về nhà của Lesson 9.
  - 1. Open your One View
    - Bạn mở trang xem token, component và template.
  - 2. Compare with the concept
    - Chúng ta xem một vài bài và góp ý cho nhau. Chỗ nên soi trước là trang nhìn giống concept nhưng dùng nút riêng.
  - 3. Note what you will fix
    - Bạn sửa trước khi dựng journey, vì One View sai thì màn nào cũng sai theo.

  > Chỗ nào trong One View khiến bạn mất nhiều thời gian nhất?

---

### 4 · AGENDA
- Kicker: Roadmap
- Title: What’s in today’s session
- On-slide:
  - 01
  - The Second View
  - Build screen by screen and fix at the right layer
  - 02
  - Share prototype
  - Three ways to get it to your team
  - 03
  - Practice
  - Build in class, finish and publish at home

- Speaker notes:
  - Sau phần chữa bài, buổi hôm nay có ba phần.
  - 1. The Second View
    - Dựng từng màn từ One View và flow, rồi tìm đúng layer để sửa.
  - 2. Share prototype
    - File HTML, live site và prototype hub.
  - 3. Practice
    - Trên lớp dựng journey prototype, ở nhà hoàn thiện và publish.

---

### 5 · SECTION DIVIDER · The Second View
- Title: The Second View
- On-slide:
  - 01
  - From One View and your flow to a real prototype
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phần 1: từ One View và flow dựng ra prototype thật.
  - Mỗi lần một màn, dựng xong thì kiểm, sai thì sửa ở đúng layer.

  > Theo bạn, kiểm một prototype AI dựng thì kiểm những gì?

---

### 6 · DIAGRAM · The Second View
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
  - Shell + templates
  - Token changed
  - Real prototype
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

### 7 · IMAGE · Build prototype from a flow
- Kicker: Feed the build · 1
- Title: Build prototype from a flow
- On-slide:
  - Build the screens for “Getting started” in this process map. Cover both branches. Ask before you add a step.
  - Ảnh: Travel Buddy process map: steps by actor, a decision with yes and no branches, steps with no source marked orange
- Speaker notes:
  - Dựng Second View thì AI cần biết đi đâu trước. User flow hoặc process map đã làm ở Lesson 7 cho nó điều đó.
  - 1. Đây là một process map mẫu: mỗi cột là một actor, mỗi ô là một bước. Bạn không cần đọc nội dung từng ô, chỉ cần nhìn cấu trúc.
    - Steps and actors: ai làm gì, theo thứ tự nào. Từ đó AI biết cần những màn nào.
    - Decisions: nhánh “có” và “không” đều phải dựng, không chỉ đường thuận.
    - Gaps: ô màu cam là bước chưa có nguồn. Dặn AI hỏi lại, đừng tự nghĩ ra.
  - 2. Prompt: dựng từng đoạn của map, đừng dựng cả map một lượt.
    - Đưa cho AI bản markdown hoặc bảng đã kiểm tra, kèm ảnh sơ đồ nếu cần. Chữ thì AI đọc chắc hơn ảnh.

  > Flow của bạn có nhánh nào chưa vẽ?
- 🎨 Visual hint: Ảnh assets/process-map-flow.png bên trái, prompt vẽ thành ô chat bên phải. Hai click.

---

### 8 · IMAGE · Or build from a PRD
- Kicker: Feed the build · 2
- Title: Or build from a PRD
- On-slide:
  - Save it as .md
  - Move the PRD out of slides and docs into a markdown file in the project
  - Acceptance criteria
  - Each requirement has lines you can check
  - Open questions
  - Mark them [to confirm] so AI does not guess
  - Build the “Plan” tab from this PRD. Start with the Must have requirements. Check each screen against its acceptance criteria. Ask about anything not confirmed.
  - Ảnh: Travel Buddy Plan PRD in markdown: summary, problem, users, user stories and a table of must-have requirements with acceptance criteria
- Speaker notes:
  - Cách thứ hai: dựng từ PRD. Đây là một PRD mẫu, bạn chỉ cần nhìn xem nó có những phần nào.
  - 1. Một file: tóm tắt, vấn đề, người dùng, user story, rồi bảng requirement kèm tiêu chí nghiệm thu.
  - 2. Save it as .md: PRD đang nằm trong Word, Google Docs hay slide thì chuyển sang file markdown trong project. AI đọc được, và bạn sửa một chỗ.
  - 3. Acceptance criteria: mỗi requirement có tiêu chí đi kèm. Dựng xong thì đi từng dòng để kiểm tra.
  - 4. Chỗ chưa biết ghi [to confirm], ví dụ một con số mục tiêu chưa ai xác nhận.
  - 5. Prompt: dựng phần Must have trước, và dặn AI hỏi lại chỗ chưa xác nhận.

  > PRD của bạn có dòng nào kiểm tra được bằng đúng hoặc sai?
- 🎨 Visual hint: Ảnh assets/plan-prd.png, ba card và prompt vẽ thành ô chat

---

### 9 · DIAGRAM · Start building with two prompts
- Kicker: One View ready · build the Second View
- Title: Start building with two prompts
- On-slide:
  - 1. Plan first
  - You edit the Screen plan before anything is built
  - I want to prototype one journey: [journey]. User: [who]. Question to test: [question].
  - Use the existing shell and templates. Don’t write code yet. Give me a Screen plan: each screen’s goal, template, components and states.
  - 2. Then screen by screen
  - Check one screen, then ask for the next
  - Build screen 1 from the Screen plan. Use only the existing shell, templates and components. Stop so I can check it before screen 2.
- Speaker notes:

  - Có One View rồi thì cũng đừng bảo AI “làm cả journey” ngay.

  1. Prompt đầu chỉ xin Screen plan, chưa viết code. Bạn sửa plan ở đây vì sửa chữ rẻ hơn sửa màn. Màn nào không có template hợp cũng lộ ra từ lúc này.

  2. Prompt thứ hai dựng một màn rồi dừng. Màn đó ổn thì mới dựng màn tiếp.

  - Chỗ trong ngoặc vuông là bạn điền: journey, người dùng, câu hỏi muốn kiểm.

  > Câu hỏi cho lớp: Journey của bạn viết trong một câu là gì?
- 🎨 Visual hint: Hai hàng: trái là line-art và tên bước, phải là prompt vẽ thành ô chat. Hai click.

---

### 10 · IMAGE · Design in Figma, built as prototype

- Kicker: Real project · Urban Farm
- Title: Design in Figma, built as prototype
- On-slide:
  - Figma
  - Prototype
  - What stayed the same? What changed? Which change would you keep?
- Speaker notes:
  - Cùng một màn: bên trái là thiết kế Figma, bên phải là prototype chạy được. Bạn không cần hiểu app này, chỉ cần so hai bên.
  - 1. Figma
    - Bạn nhìn thứ tự các khối và các lựa chọn.
  - 2. Prototype
    - Bố cục và thứ tự các khối gần giống thiết kế.
    - Danh sách điểm lấy hàng dùng radio thay cho checkbox, vì ở đây bạn chỉ chọn một điểm.
    - Ba điểm lấy hàng có ba tên khác nhau, còn Figma lặp một tên ba lần.
    - Màu của nút chọn chuyển sang xanh, và bản đồ là bản vẽ đơn giản.
  - 3. Câu hỏi
    - Chỗ khác nào là cố ý, chỗ nào AI tự thêm? Muốn biết thì đối chiếu với pattern và rules file. Sai thật thì câu tiếp theo là sửa ở đâu.

  > Trong các chỗ khác, bạn giữ chỗ nào?
- 🎨 Visual hint: Hai ảnh màn Delivery type

---

### 11 · DIAGRAM · Orange buttons everywhere. Where do you fix it?
- Kicker: Scenario
- Title: Orange buttons everywhere. Where do you fix it?
- On-slide:
  - Links and icons are orange too
  - Token
  - Change once, every screen follows
  - Only buttons are orange
  - Component
  - Every button follows
  - Only one screen is orange
  - Screen
  - Fix that screen only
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

### 12 · MILESTONE · Who catches it?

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

### 13 · DIAGRAM · What is a hook?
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
  - Ví dụ: AI vừa dựng xong một màn, hook soát state loading, empty, error và mã màu viết tay.
  - Ba thời điểm: trước khi AI làm thì chặn (sửa file token); sau mỗi lần sửa thì kiểm (tương phản, vùng chạm 44 px, một h1); xong lượt thì báo phần chưa làm.
  - Hook chỉ bắt được lỗi đúng sai rõ. Dễ dùng hay không vẫn cần người xem, và người dùng thật ở Lesson 11.
  - Hook chạy lệnh trên máy bạn. Nhờ developer cài, cho security xem lệnh trước khi dùng.
  - Phần này nâng cao. Cách cài khác nhau theo công cụ; ghép hook với design system là đề xuất của khoá, chưa đo.

  > Quy tắc nào bạn muốn máy tự kiểm thay vì nhờ AI nhớ?
- 🎨 Visual hint: SCHEMATIC. Trái: tiêu đề và ba dòng; phải: ba thẻ dọc nối bằng mũi tên.

---

### 14 · DIAGRAM · The system map
- Kicker: Recap
- Title: The system map
- On-slide:
  - Question
  - What should it answer?
  - One View
  - Token
  - Component
  - Template + shell
  - Flow + requirements
  - Screens, states, R1 R2
  - Rules + skill
  - Limits and steps
  - AI build
  - Assembles, doesn't invent
  - Hook
  - Advanced: checks builds
  - The Second View
  - The real prototype
  - Review, share, test
  - You and your users
  - Fix at the widest layer
- Ví dụ: Không cần.
- Speaker notes:
  - Đây là cả hệ thống trong một hình, từ câu hỏi đến vòng sửa.
  - 1. Câu hỏi đi trước: nó quyết định bạn cần gì ở ba đầu vào. Ba đầu vào là One View, flow kèm requirement, và rules kèm skill.
  - 2. AI lắp ráp từ ba đầu vào đó và cho ra The Second View. Hook là phần nâng cao, kiểm mỗi lần dựng.
  - 3. Bạn review, chia sẻ và cho người dùng test.
  - 4. Lỗi quay về layer rộng nhất mà nó còn đúng, không vá ở từng màn. Lỗi chỉ của một màn thì sửa ở màn đó.
    - Hình này là cách khoá xếp lại, chưa phải chuẩn ngành.

  > Trong team bạn, ô nào đang trống?
- 🎨 Visual hint: Sơ đồ quan hệ, hiện theo bốn click; đường nét đứt là vòng sửa.

---

### 15 · DIAGRAM · Build, then fix
- Kicker: Recap · The Second View
- Title: Build, then fix
- On-slide:
  - The Second View is built from One View and your flow, one screen at a time.
  - Ask for a screen plan first, fix it, then build screen by screen.
  - Fix at the widest layer where the error is still true. Only tokens update by themselves.
  - Your turn · type it in chat: Which error would you fix at the token layer?
- Ví dụ: Không cần.
- Speaker notes:
  - Chúng ta dừng ở đây trước khi sang quiz. Phần The Second View có ba ý.
  - 1. The Second View dựng từ One View và flow, mỗi lần một màn.
  - 2. Xin Screen plan trước, sửa kế hoạch rồi mới dựng từng màn.
  - 3. Lỗi sửa ở layer rộng nhất mà nó còn đúng. Chỉ token tự cập nhật, còn component và template cần một prompt có quy tắc.

  > Lỗi nào trong prototype của bạn nên sửa ở token?
- 🎨 Visual hint: Recap: ba card hàng ngang có line-art nhỏ, một ô tím nhạt cho câu hỏi gõ vào chat. Bốn click.

---

### 16 · MILESTONE · Quick check
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  - Chúng ta dừng một chút xem còn nhớ gì từ phần vừa học.

  - Không chấm điểm, chọn sai cũng không sao. Gõ đáp án vào chat.
- 🎨 Visual hint: TYPOGRAPHIC. Nền tím; line-art trắng hai người đang trò chuyện phía trên tiêu đề.

---

### 17 · NUMBERED · Quick check 2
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

### 18 · SECTION DIVIDER · Share prototype
- Title: Share prototype
- On-slide:
  - 02
  - Getting the prototype to your team
- Ví dụ: Không cần.
- Speaker notes:

  - Prototype chạy được rồi thì đưa đến người cần xem.

  - Có ba cách, mỗi cách hợp một tình huống.
  - Câu hỏi cho lớp: Bạn thường gửi prototype cho team bằng cách nào?
  - Câu hỏi cho lớp: Theo bạn, gửi một đường link thì cần lưu ý gì?
- 🎨 Visual hint: TYPOGRAPHIC. Section divider nền vàng, số 02 lớn.

---

### 19 · COMPARE · Code prototypes aren't Figma
- Status: Ẩn trên deck.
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

### 20 · COMPARE · Three ways to share a prototype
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

### 21 · MILESTONE · Send the link?
- Status: Ẩn trên deck.
- Title: Send the link?
- On-slide:
  - The prototype holds real customer data. A stakeholder needs to see it now. Do you send the link?
- Ví dụ: Không cần.
- Speaker notes:
  - Ví dụ: một màn trong prototype đang hiện tên, số điện thoại và địa chỉ của khách thật.
  - Bạn gõ “send” hoặc “don’t” vào chat, kèm một lý do.
  - Link public thì ai có link cũng mở được, và link dễ bị chuyển tiếp.
  - Cách làm nên theo: thay bằng dữ liệu giả hoặc đã ẩn danh rồi mới gửi. Đã lỡ đưa lên thì gỡ site và báo người phụ trách dữ liệu.
  - Chuyện thật: hãng bảo mật RedAccess nói trong khoảng 380.000 app public do AI dựng, khoảng 5.000 app lộ dữ liệu nhạy cảm của công ty. Đây là số của chính hãng, không tả cách đo, và các nền tảng phản đối.
  - Một nghiên cứu preprint kiểm 200 web app vibe-code đã deploy, 182 app có ít nhất một lỗ hổng. Cả hai nguồn đều không đo prototype HTML tĩnh.

  > Công ty bạn cho ai quyết định chuyện này?
- 🎨 Visual hint: Điểm dừng thảo luận. Nền tím, line-art màn hình và link.

---

### 22 · DIAGRAM · Prototype hub
- Kicker: (không có)
- Title: Prototype *hub*
- On-slide:
  - One place for all the product's prototypes
  - Each prototype has a link, an update date and an owner
  - Use it when there are many prototypes and they're hard to find
  - Prototype hub
  - 4 of 6 ready
  - Onboarding: link · date · owner · Ready
  - Checkout: link · date · owner · Ready
  - Dashboard: link · date · owner · Ready
  - Search: link · date · owner · Ready
  - Settings: link · date · owner · Draft
  - Payment: link · date · owner · Draft
- Ví dụ: Hub có sáu thẻ, bốn thẻ Ready và hai thẻ Draft; mỗi thẻ có link, ngày cập nhật và người phụ trách. Tên thẻ và trạng thái là minh hoạ.
- Speaker notes:

  - Hub là một trang liệt kê mọi prototype, để team khỏi hỏi “link ở đâu”.

  - Tuỳ chọn. Vài prototype thì live site là đủ.

  - Có thể là một trang của One shared brain hoặc hub riêng [to confirm].

  - Hết phần nội dung, chúng ta sang hỏi đáp.

  - Nếu thiếu giờ, bạn có thể lướt qua slide này.

  > Câu hỏi cho lớp: Product của bạn đang có bao nhiêu prototype?
- 🎨 Visual hint: SCHEMATIC. Trái: tiêu đề và ba dòng; phải: trang hub dạng lưới sáu thẻ.

---

### 23 · IMAGE · Hub example
- Kicker: (không có)
- Title: Hub example
- On-slide:
  - Ảnh: Prototype hub: a grid of banker scenarios, each card with a description and a Ready status
- Speaker notes:
  - Đây là ví dụ một prototype hub: mỗi thẻ là một tình huống của người dùng.
  - Trên thẻ có tên, mô tả ngắn và trạng thái. Nhìn vào là biết cái nào xem được.
  - Thẻ có nhiều scenario thì bấm vào để chọn.

  > Trong hub của bạn, mỗi thẻ cần ghi gì?
- 🎨 Visual hint: Một ảnh chụp prototype hub chiếm gần cả slide.

---

### 24 · DIAGRAM · One link everyone can open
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

### 25 · STATEMENT · Q&A
- Kicker: Your questions on
- Title: Q&A
- On-slide:
  - Building the prototype
  - Fixing at the right layer
  - Sharing it
- Ví dụ: Không cần.
- Speaker notes:
  - Bắt đầu với những câu đã ghi trong chat suốt buổi.
  - Ưu tiên câu về sửa lỗi và dữ liệu công ty.
  - Accessibility và kiểm thử: chúng ta làm kỹ ở Lesson 11.

  > Câu hỏi đầu tiên là gì?
- 🎨 Visual hint: Typographic / layout chữ. Nửa trái nền tím, chữ trắng; nửa phải trắng.

---

### 26 · PRACTICE · In class and homework
- Kicker: Practice
- Title: Build the prototype
- On-slide:
  - In class
  - Build prototype
  - Build the journey prototype, one screen at a time
  - Fix repeated errors at the token, component or template
  - Package promising skills and processes
  - Homework
  - Finish and publish
  - Finish the remaining screens
  - Publish the prototype to GitHub
  - Share the link in chat before Lesson 11
- Ví dụ: Không cần.
- Speaker notes:
  - Bài thực hành có hai phần.
  - 1. Build prototype (trên lớp): dựng journey prototype từ One View và flow, mỗi lần một màn.
  - 2. Finish and publish (ở nhà): dựng nốt, publish lên GitHub và gửi link trước Lesson 11.
    - Chỉ dùng dữ liệu giả hoặc đã ẩn danh.

  > Flow của bạn có bao nhiêu màn?
- 🎨 Visual hint: Typographic / layout chữ

---

### 27 · END
- Kicker: Takeaway
- Title: Fix at the widest layer where the error is still true
- On-slide:
  - Next session: Audit & Test Plan
  - UX Level Up

- Speaker notes:
  - Cảm ơn cả lớp.
  - Bạn hoàn thiện và publish prototype trước Lesson 11.
  - Lesson 11 chúng ta audit prototype đó và viết test plan.

---

### 28 · DIAGRAM · Share file HTML
- Status: Ẩn trên deck.
- Kicker: Option 1
- Title: Share an HTML file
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

### 29 · PROCESS · Live site on GitHub
- Status: Ẩn trên deck.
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

## Không có trong deck hiện tại

---

### DIAGRAM · Requirements tied to elements (skip)
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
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

### COMPARE · Figma is green, the build is dark
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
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

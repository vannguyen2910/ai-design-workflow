---
title: "AI Agent and Data Safety"
lesson_file: "design-process-with-ai-lesson.md"
level: ""
slide_count: 52
duration: "90 min (nửa lý thuyết, nửa practice)"
status: draft
built_deck: "https://claude.ai/artifact/RVnNdxjpRYLFYYQn8RS6qk"
last_synced: 2026-12-12
---

## Slides

### COVER
- Kicker: 2026 · UX Level Up
- Title: AI Agent\nand\n*Data Safety*
- Subtitle: What an agent is, then hands-on: your first skill and agent
- Speaker notes:
  - Mở đầu buổi, chúng ta chữa nhanh bài về nhà: project folder bạn đã dựng và trang live.
  - Hôm nay chúng ta học hai việc đi đôi với nhau: giao việc cho agent, và giữ dữ liệu an toàn khi giao.
  - Phần đầu chúng ta học agent là gì, rồi cả lớp dựng một đội AI trên board Figma. Mỗi bạn dựng skill và agent cho một vai, rồi push lên repo của mình.
  - Ba phần sau là Data Safety: vì sao chúng ta chần chừ, cần xem gì trước khi bấm gửi, và làm gì khi AI tự chạy.

---

### AGENDA · Agenda
- Kicker: Today
- Title: Agenda
- On-slide:
  - 01 AI agents: From one chat to a whole team
  - 02 Why we hesitate: Start with our own experience
  - 03 Before you send: Habits for manual prompting
  - 04 AI on its own: Nobody is watching each step
- Speaker notes:
  - Hôm nay chúng ta đi bốn phần. Phần đầu là agent: agent là gì và dựng một đội AI ra sao.
  - Phần hai bắt đầu từ những điều khiến chúng ta chần chừ khi đưa dữ liệu cho AI.
  - Phần ba là các thói quen trước khi bấm gửi.
  - Phần bốn dành cho lúc AI tự chạy. Cuối buổi có bài mang về và hỏi đáp.
  - Nếu hôm nay bạn chỉ nhớ được một điều, hãy nhớ: giao thêm việc gì cho AI, cũng kiểm tra xem nó được thấy dữ liệu nào.
- 🎨 Visual hint: Trái là title Agenda, phải là bốn dòng đánh số, hiện từng dòng theo click.

---

## 1. Agent và đội AI của bạn

---

### SECTION DIVIDER · AI agents
- Num: 01
- Title: AI *agents*
- Sub: From one chat to a whole team
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phần đầu là agent. Bạn nghĩ tới một việc tuần nào cũng làm lại, ví dụ đọc review của người dùng Delivery App rồi gom thành từng nhóm vấn đề.
  - Mỗi lần làm, bạn lại mở cuộc chat mới và dặn từ đầu. Với agent, lời dặn đó nằm sẵn trong một file để lần sau gọi lại.
  - Hết phần này, bạn chọn được một việc để giao và biết mình cần duyệt ở đâu.
- 🎨 Visual hint: Nền vàng, số phần rất lớn ở góc trên trái, title ở giữa, dòng mono nhỏ bên dưới.

---

### DIAGRAM · Your AI team
- Kicker: Agent product workflow
- Title: A product workflow\nwith *agents*
- On-slide:
  - WHAT
  - One agent for each process
  - Each agent has its own instructions, inputs and outputs
  - All write to one shared design memory (.md)
  - You approve before each phase change
  - WHY
  - AI quickly drafts the repetitive parts
  - Every step leaves files and sources you can trace
  - The decisions stay with you
  - WHEN
  - Your manual workflow already gives steady results
  - Outputs are quick to check
  - Not yet if the problem is fuzzy or needs real people
- Ví dụ: Bước lặp lại và đầu ra kiểm tra nhanh thì hợp giao cho agent; vấn đề còn mơ hồ hoặc cần người thật thì chưa nên.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Muốn AI chạy theo đúng cách chúng ta làm product, chúng ta nên bắt đầu từ đâu?
  - 1. WHAT
    - Mỗi bước trong quy trình có một agent, với instructions, input và output riêng.
    - Tất cả ghi vào một design memory chung, và bạn duyệt trước khi sang phase mới.
    - Mỗi agent cũng được tạo từ một file markdown.
  - 2. WHY
    - AI soạn nháp nhanh phần lặp lại, còn quyết định vẫn là của bạn.
    - Bước nào cũng để lại file và nguồn, nên người khác lần ngược được lập luận.
  - 3. WHEN
    - Dùng khi bạn làm tay đã ra kết quả ổn và đầu ra check được nhanh.
    - Vấn đề còn mơ hồ, hoặc bước đó cần người thật, thì chưa nên dùng.
    - (tùy chọn) Theo cách phân loại của Anthropic, quy trình có phase và gate định sẵn gần với workflow hơn, còn agent làm việc bên trong từng bước.
    - (tùy chọn) Cứ bắt đầu đơn giản, cần thì mới tăng độ phức tạp. Cho agent tự quyết đến đâu thì tuỳ: làm sai tốn bao nhiêu, và có hoàn tác được không.
    - Ví dụ với Delivery App: agent synthesis gom review thành theme và ghi vào design memory. Bạn đọc, sửa, rồi agent framing mới dùng file đó để soạn problem statement.
    - Trước khi đi tiếp, chúng ta dừng lại một chút để mỗi người chọn một bước.
- 🎨 Visual hint: Title hai dòng bên trái, sơ đồ nhỏ ba ô nối mũi tên bên phải; bên dưới ba cột What, Why, When có đường kẻ đậm và gạch đầu dòng tím.

---

### ACTIVITY · Pick one step
- Title: Pick one step
- On-slide:
  - Which step in your work is stable enough to hand to an agent?
- Speaker notes:
  - Chúng ta vừa xem quy trình có agent ở từng bước. Giờ bạn chưa cần dựng cả đội, chỉ chọn một bước.
  - Ví dụ với Delivery App: gom review công khai theo chủ đề là việc làm tay được, và mở lại review là kiểm được. Còn vấn đề nào làm trước thì team quyết.
  - Mỗi người ghi một bước, kèm cách bạn kiểm kết quả của bước đó.
  - Bạn nào chưa nghĩ ra thì nhớ lại tuần vừa rồi: việc nào bạn phải làm hơn một lần?
  - Câu hỏi cho lớp: Bước nào trong công việc của bạn đã đủ ổn định để thử giao cho một agent?
- 🎨 Visual hint: Nền tím, hình line-art ba bước công việc, bước giữa giao cho một agent, title và một câu.

---

### COMPARE · Agent and skill
- Kicker: Analogy
- Title: Think of an agent as *an employee*
- On-slide:
  - EMPLOYEE · Agent: Takes a task and gets it done, e.g. UI/UX designer
  - PLAYBOOK · Process: The steps it follows on a job
  - 1. research from sources / 2. map the user flow / 3. build the prototype / 4. validate, log findings
  - ABILITIES · Skills: How to do one kind of task
  - user-research, user-flow, prototype, validation
  - EQUIPMENT · Tools/MCP: What it can use
  - read the project folder, write .md files, Figma (MCP), search the web
- Ví dụ: Agent UI/UX designer: process bốn bước từ research đến validate; skill user-research, user-flow, prototype, validation; tool đọc folder project, ghi file .md, Figma qua MCP và tìm web.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Bạn vừa chọn được một bước. Trước khi giao bước đó cho agent, chúng ta cần phân biệt mấy khái niệm.
  - Agent, process, skill và tool hay bị nhầm là một.
  - Để dễ tách ra, bạn cứ coi agent như một nhân viên.
  - 1. Agent
    - Agent là người nhận việc, ví dụ vai UI/UX designer.
    - Chúng ta giao mục tiêu, agent làm theo process được viết cho nó và tự xử lý chi tiết trong từng bước.
  - 2. Process
    - Process là quy trình làm việc của agent, viết ngay trong file agent: bước nào trước, bước nào sau, mỗi bước ghi kết quả vào đâu.
    - Agent UI/UX designer đọc brief, research từ nguồn, vẽ user flow, dựng prototype rồi test.
    - Ví dụ agent lo phần interview sẽ cho ra file transcript và file report, và hai file này góp vào insights.
    - Bạn viết cả chỗ agent phải dừng chờ duyệt, ví dụ xong flow thì bạn xem rồi mới cho dựng prototype.
  - 3. Skills
    - Skill là cách làm một loại việc, gồm hướng dẫn, tiêu chí và ví dụ, ví dụ user-research hay user-flow.
    - Process cho biết thứ tự công việc, còn skill cho biết một việc trong đó làm thế nào cho đạt.
  - 4. Tools/MCP
    - Tool là đồ nghề được giao: đọc folder project, ghi file .md, đọc Figma qua MCP, tìm web.
    - Khi kết quả chưa ổn, chúng ta biết sửa ở đâu: nhảy bước thì sửa process, làm sai cách thì sửa skill, thiếu dữ liệu thì sửa tool, giao sai việc thì sửa agent.
    - (tùy chọn) Một skill dùng được cho nhiều agent, còn process thường gắn với việc của một agent. Tên trong ví dụ là tên minh hoạ.
    - Vậy việc của bạn cần một skill hay một agent?
- 🎨 Visual hint: Khối tối Agent nằm ngang phía trên; bên dưới ba card trắng Process, Skills, Tools/MCP, mỗi card một mũi tên chỉ lên. Mỗi click hiện một khối.

---

### COMPARE · Skill or agent
- Kicker: The difference
- Title: Skill or *agent?*
- On-slide:
  - Skill
  - How to do one kind of task
  - AI does it inside your open chat
  - Use it when AI should follow your method
  - e.g. summarising one user interview
  - Agent
  - An employee who owns a whole job
  - Works in its own session and reports back
  - Use it for repeated, reading-heavy work, or when access needs limits
  - e.g. synthesising user interviews
  - Try a skill first, then consider an agent.
- Ví dụ: có (tóm tắt một buổi so với synthesis; mốc số buổi trong speaker notes là gợi ý của chương trình)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Skill và agent dễ lẫn, vì cả hai đều có thể là một file markdown có tên và mô tả.
  - 1. Skill
    - Skill giống một checklist. Bạn đưa nó cho AI ngay trong cuộc chat đang mở, và AI làm theo.
    - Ví dụ: tóm tắt một buổi interview.
  - 2. Agent
    - Agent giống một đồng nghiệp ngồi phòng khác.
    - Họ không nghe được chúng ta đang bàn gì, nên bạn phải giao việc cho rõ.
    - Agent hợp với những quy trình trọn vẹn, lặp lại, phải đọc nhiều, hoặc cần giới hạn quyền.
    - Ví dụ agent review chỉ được đọc, không được sửa.
  - 3. Try a skill first
    - Một hai buổi interview thì thử skill trước.
    - Khi có vài chục buổi, hoặc tuần nào cũng giao lại đúng việc đó, lúc ấy mới đáng tạo agent. Agent vẫn dùng lại skill bạn đã có. Không phải cứ tới một milestone nào đó là agent tự nghĩ ra một skill hoàn toàn mới.
    - Mỗi lần gọi agent là mở thêm một phiên, nên tốn hạn mức hơn.
    - Nếu thử rồi mà thấy việc của mình đáng có agent, chúng ta đi qua năm bước dựng.
- 🎨 Visual hint: COMPARE. Hai card trắng ngang hàng, mỗi card một line-art (bảng checklist; người ngồi bàn riêng gửi tài liệu đi) ở trên chữ; một câu chốt tím ở đáy. Mỗi click hiện một khối.

---

### PROCESS · Your first agent
- Kicker: How to
- Title: Build an *Agent*
- On-slide:
  - Build an Agent
  - 01
  - Pick a role and a recurring job
  - e.g. UI/UX designer, from research to validation
  - 02
  - List the skills it needs
  - user research, user flow, prototype, validation
  - 03
  - AI writes it as a markdown file
  - agents/ui-ux-designer.md: role, skills, process
  - 04
  - Open a new session, call the agent
  - The whole session acts as the UI/UX designer
  - 05
  - Test it and save results to .md
  - Check against sources, refine the agent file
  - Each session is a workbench: the agent opens the folder, uses skills and writes results to files.
  - agents/ui-ux-designer.md
  - ---
  - name: ui-ux-designer
  - description: UX from research to validation
  - ---
  - # Role
  - UI/UX designer for this project.
  - # Skills needed
  - - user-research
  - - user-flow
  - - prototype
  - - validation
  - # Steps
  - 1. Research: read sources, draw insights
  - 2. Flow: map the user flow from insights
  - 3. Prototype: build screens from the flow
  - 4. Validation: test plan, log findings
  - # Output
  - work/ (one .md file per step)
- Ví dụ: Agent UI/UX designer: file agents/ui-ux-designer.md khai báo vai, bốn skill (user-research, user-flow, prototype, validation) và ghi kết quả vào work/. Tên skill và file là tên minh hoạ.
- Câu hỏi hay gặp: "Cấu trúc file agent có cố định không?" Trả lời: không. Nhiều công cụ dùng phần đầu có tên và mô tả, thân file là chỉ dẫn (ví dụ Claude Code); tên file, chỗ đặt và các trường khác nhau theo công cụ.
- Speaker notes:
  - Giờ chúng ta dựng một agent. Ví dụ xuyên suốt là agent UI/UX designer. Nếu bạn là PO hay PM thì cứ chọn vai và việc lặp lại của bạn.
  - 1. Pick a role and a recurring job
    - Chọn việc bạn đã làm tay và ra kết quả ổn. Việc chỉ làm một lần thì skill hoặc prompt là đủ.
  - 2. List the skills it needs
    - Mỗi skill là một cách làm, ví dụ user-research, user-flow, prototype, validation.
  - 3. AI writes it as a markdown file
    - Bạn không cần viết tay. Nhờ AI viết file agents/ui-ux-designer.md rồi đọc lại.
    - Phần đầu file có tên và mô tả, phần thân ghi vai, skill, quy trình và nơi ghi kết quả.
  - 4. Open a new session, call the agent
    - Cả session đóng vai agent đó. Đóng session thì nó không nhớ gì, nên thứ cần nhớ phải nằm trong file.
  - 5. Test it and save results to .md
    - Bạn đối chiếu kết quả với nguồn, ví dụ insight phải lần được về quote gốc, rồi sửa file agent.
    - (tùy chọn) Cách gọi agent, tên file và chỗ đặt file khác nhau theo công cụ AI. Có công cụ cho cả session đóng vai agent, có công cụ cho gọi agent theo tên cho riêng một việc.
    - (tùy chọn) AGENTS.md chỉ là rules chung, người điều phối các agent vẫn là bạn.
  - Câu hỏi cho lớp: Agent UI/UX designer cho project của bạn cần những skill nào?
  - Để bạn hình dung file đó trông ra sao, chúng ta mở một file agent thật.
- 🎨 Visual hint: SPLIT. Trái: năm bước đánh số tím, mỗi bước một ví dụ ngắn; phải: khung file agents/ui-ux-designer.md hiện cùng bước 4.

---

### IMAGE · A real agent file
- Kicker: Real example
- Title: Agent\n*UI Designer*
- On-slide:
  - Real example
  - Agent
  - UI Designer
  - A real agent file: its role, what it reads first and what it does per request.
  - On the right, the folder tree: one file per agent in agents/.
- Ví dụ: File agents/ui-designer.md: UI designer soạn nháp và đề xuất, chủ project quyết định.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là một file agent thật: agents/ui-designer.md. Nó dài hơn ví dụ vừa rồi nhưng cùng cấu trúc.
  - Cây folder bên phải cho thấy mỗi agent một file trong agents/. Rules và skill nằm ở folder riêng, file agent chỉ trỏ tới.
  - Phần đầu là vai: UI designer soạn nháp và đề xuất, chủ project quyết định.
  - Before you start: agent đọc AGENTS.md, rules và context trước. Nó không bao giờ đọc _personal/ hay work/sources/_raw-private/.
  - Thiếu màn hình hoặc flow để làm thì nó hỏi một cái rồi dừng.
  - What you do: mỗi request một việc, như soạn màn hình, liệt kê state, viết copy, ghi chú accessibility hay đưa hai ba hướng để so sánh. Nhờ vậy bạn check được từng bước.
  - File confidential thì vẫn để ngoài folder. Phần Data Safety phía sau sẽ nói kỹ hơn.
  - Câu hỏi cho lớp: Agent của bạn cần đọc gì trước khi bắt đầu, và folder nào nó không được đọc?
  - Có file rồi thì còn bước gọi agent ra làm việc, chúng ta xem bước đó với một agent khác.
- 🎨 Visual hint: Kicker, title và hai câu mô tả bên trái; ảnh chụp file agent và cây folder agents/ bên phải.

---

### COMPARE · Set up, then call
- Kicker: Real example
- Title: Set up the agent, then *call* it
- On-slide:
  - Real example
  - Set up the agent, then call it
  - ← Set up once
  - One agent file: its role, its tools, its steps.
  - Call it →
  - Say it in plain words. The agent follows its file.
- Ví dụ: Agent session-logger ghi lại một buổi mentoring. Trái: file agent (setup một lần). Phải: đoạn chat gọi nó sau khi dạy xong. Tên người và link recording trong ảnh đã được che.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là một agent thật: session-logger. Nó làm một việc, ghi lại một buổi mentoring sau khi dạy xong.
  - Bên trái là bước setup, làm một lần. File agent có tên, mô tả khi nào dùng và danh sách tool nó được dùng: đọc file, ghi file, kết nối tới Zoom và Notion. Phần dưới là vai và các bước nó phải theo.
  - Bên phải là bước gọi. Bạn chỉ nói bằng lời thường: vừa xong session, đây là recording. Agent tự tìm đúng buổi, lấy transcript từ Zoom rồi làm sạch.
  - Chú ý danh sách việc nó hiện ra: tìm buổi, làm sạch transcript, soạn bản nháp, ghi log. Đó chính là process trong file agent. Cuối process nó dừng lại, chúng ta nhìn kỹ chỗ này ở slide sau.
  - Tên người và link recording trong ảnh đã được che.
  - Làm product, bạn cũng gọi agent của mình kiểu này được, ví dụ: “vừa phỏng vấn xong một người dùng Delivery App, đây là recording”.
  - Câu hỏi cho lớp: Việc nào bạn hay lặp lại mà bạn muốn gọi bằng một câu như vậy?
- 🎨 Visual hint: Hai ảnh chụp: file agent bên trái, chat gọi agent bên phải. Giữa là hai nhãn có mũi tên chỉ về ảnh của mình. Click 1 hiện file agent và nhãn Set up; click 2 hiện chat và nhãn Call.

---

### IMAGE · Add a stop for approval
- Kicker: Real example
- Title: Add a stop for *approval*
- On-slide:
  - Real example
  - Add a stop for approval
  - The agent drafts, then pauses.
  - You decide: approve it, or edit it yourself.
- Ví dụ: Cuối buổi gọi session-logger, agent báo đã lưu bản làm sạch và hỏi duyệt hay sửa. Tên người trong ảnh đã được che.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cuối buổi gọi, agent không tự đi tiếp. Nó báo đã lấy transcript, lưu bản làm sạch, rồi hỏi: duyệt hay sửa.
  - Đây là một bước trong process của agent: làm xong phần nháp thì dừng, chờ bạn duyệt rồi mới đi tiếp. Chúng ta tự thêm bước này vào file agent.
  - File agent trong ví dụ cũng ghi sẵn: dừng trước khi đăng bất cứ thứ gì.
  - Tên người trong ảnh đã được che.
  - Với Delivery App, chỗ dừng hợp lý là sau khi agent gom theme: bạn đọc lại quote rồi mới cho soạn problem statement.
  - Câu hỏi cho lớp: Trong process của bạn, bước nào bạn muốn agent dừng lại để chờ bạn duyệt?
- 🎨 Visual hint: Kicker, title và hai câu mô tả bên trái; ảnh chụp khung hỏi duyệt bên phải, hiện ở click 1.

---

### STATEMENT · Do not automate a bad workflow
- Kicker: Broken workflow
- Title: Stabilise the method first.\n*Then* automate.
- On-slide:
  - AI
  - Fixed workflow
  - Failure point
  - When you’re not happy with a process
- Ví dụ: Chưa có định nghĩa thế nào là thành công, rồi nhờ AI tạo mười hướng: kết quả là mười hướng và không ai chọn được.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Có chỗ dừng chờ duyệt vẫn chưa đủ, vì quy trình bên dưới cũng phải ổn.
  - AI thường khuếch đại cách chúng ta đang làm. Quy trình ổn thì chạy nhanh hơn, quy trình chưa ổn thì ra nhiều kết quả chưa ổn nhanh hơn.
  - Báo cáo DORA 2025, khảo sát gần 5.000 người làm công nghệ, cho thấy throughput tăng nhưng độ bất ổn cũng tăng theo. Đó là số liệu của phát triển phần mềm, áp sang product là suy luận của khoá.
  - Ví dụ: chúng ta chưa định nghĩa thế nào là thành công mà đã nhờ AI ra mười hướng. Kết quả là mười option và không ai chọn được.
  - Vì vậy bạn nhìn lại quy trình hiện tại trước, xem bước nào cần làm tay, bước nào giao cho tự động.
  - Milestone nào lỗi lặp lại hơn ba lần thì dừng, sửa workflow đến khi chạy đúng rồi mới dùng tiếp.
  - Câu hỏi cho lớp: Trong công việc của bạn, bước nào bạn làm vì thói quen chứ không vì nó tạo giá trị?
  - Tiếp theo là một đội đầy đủ, chúng ta xem trong đó có những vai nào.
- 🎨 Visual hint: Trái: kicker mono và title hai dòng; phải: hai hàng quy trình line-art, hàng trên nhiều điểm lỗi tím quanh khối AI vàng, hàng dưới không còn điểm lỗi; chú thích "Điểm lỗi".

---

### PROCESS · What the team needs
- Kicker: Example
- Title: What your AI team\n*needs*
- On-slide:
  - © UX Level Up
- Ví dụ: Delivery App: desk research agent đọc review công khai, interview agent soạn guide, synthesis agent gom theme, framing agent soạn problem statement, prototype agent dựng màn hình onboarding.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta nhìn sơ đồ và đi qua từng phase. Mỗi agent có instruction, input riêng và một output ghi vào design memory.
  - Cả tám agent cùng đọc và ghi vào design memory. Hôm nay nó chính là project folder và hub bạn đã học ở Lesson 1.1.
  - Ở mỗi mũi tên REVIEW, người duyệt là chúng ta. Một agent duyệt thay cũng có thể sai.
  - Hai vai không giao cho AI là người dùng thật, cùng người phía Product và Business.
  - Ví dụ ở Delivery App: desk research agent đọc review công khai, interview agent soạn guide, synthesis agent gom theme, framing agent soạn problem statement, prototype agent dựng màn onboarding.
  - Hiện toolkit mới có skill cho agent 01 và 03. Sáu agent còn lại mới có template tài liệu, card dựng ở các buổi sau.
  - Đây là mô hình của khoá để học cách chia vai. Nó không phải kiến trúc bắt buộc, và hiệu quả của đội tám agent chưa được kiểm chứng.
  - Gói phần lý thuyết lại thì còn hai ý: mỗi agent giữ một vai và dùng skill để làm, còn quy trình đang dở thì sửa cho ổn rồi mới tự động hoá.
  - Câu hỏi cho lớp: Agent đầu tiên bạn muốn có trong đội là vai nào?
  - Lát nữa vào phần thực hành, mỗi bạn chọn một vai trong đội này để dựng.
- 🎨 Visual hint: Một sơ đồ ảnh lớn: tám agent chia bốn pha theo hai hình thoi, design memory ở đáy, mũi tên REVIEW giữa các pha.

---

### RECAP · AI agents
- Kicker: Recap · AI agents
- Title: An agent owns *one job*
- On-slide:
  - An agent is an AI employee with a process, skills and tools
  - Try a skill first, then use an agent for a repeated, whole job
  - Stabilise the method by hand before you automate it
  - Your turn · type it in chat: How will you know your agent did the job well?
- Speaker notes:
  - Chúng ta dừng ở đây một chút trước khi sang phần thực hành.
  - 1. Agent giống một nhân viên AI, có quy trình, skill và công cụ.
  - 2. Bạn thử skill trước, việc nào lặp lại và cần giao trọn thì mới dùng agent.
  - 3. Cách làm tay đã ổn rồi mới tự động hoá.
    - Còn chỗ nào chưa rõ thì bạn hỏi luôn. Câu nào cần lâu hơn, chúng ta để đến Q&A cuối buổi.
  - Câu hỏi cho lớp: Làm sao bạn biết agent đã làm đúng việc?
- 🎨 Visual hint: Ba hàng khung viền ink, mỗi hàng một icon line-art, khung tím nhạt Your turn ở cuối, hiện từng khối theo click.

---

### PROCESS · Build our AI team
- Kicker: Practice · In class
- Title: Build our\n*AI team*
- On-slide:
  - Where we work: Figma board (agents and skills)
  - 01 Brainstorm agents: Which agent supports each milestone?
  - 02 Brainstorm skills: List the skills each agent needs
  - 03 Set up the skills: Pick one agent; AI writes each SKILL.md
  - 04 Set up the agent: AI writes the agent file; you test it
  - 05 Push to your hub: Add your skills and agent to your repo
- Links: [Figma board](https://www.figma.com/board/Mm9vghSGlC2a7a8OJmoeOV/Batch-1---AI-Design-Workflow?node-id=0-1&t=OGOInPWCINOjQtbF-1)
- Speaker notes:
  - Giờ bạn áp dụng những gì vừa học. Bạn chưa cần dựng cả đội, chọn một vai để làm là được.
  - 1. Brainstorm agents
    - Trên board, mỗi giai đoạn có vài milestone. Bạn dán sticky note: milestone này agent nào hỗ trợ được? Mỗi agent một vai, một input, một output.
  - 2. Brainstorm skills
    - Với mỗi agent đã chọn, chúng ta list những skill nó cần, ví dụ user-research hay user-flow.
  - 3. Set up the skills
    - Bạn pick một agent, chọn skill bạn từng làm tay để biết kết quả đúng trông ra sao. Nhờ AI viết từng SKILL.md rồi đọc lại.
  - 4. Set up the agent
    - Có skill rồi mới dựng agent. AI viết file agent, bạn mở session mới, gọi agent và chạy thử.
  - 5. Push to your hub
    - Bạn thêm skill và agent vào project folder của mình, rồi commit và push lên repo của bạn.
    - Trang hub là công khai, nên file chỉ ghi cách làm, không có dữ liệu thật của project.
    - Cuối phần, chúng ta lấy vài agent các bạn vừa push để demo một flow đầy đủ.
    - Bạn nào làm PO hay PM thì chọn việc của mình, ví dụ tóm tắt phản hồi khách hàng trước buổi planning.
    - Link board: https://www.figma.com/board/Mm9vghSGlC2a7a8OJmoeOV/Batch-1---AI-Design-Workflow?node-id=0-1&t=OGOInPWCINOjQtbF-1
- 🎨 Visual hint: Trái là title và khung "Where we work" có link board; phải là năm dòng đánh số 01 đến 05, hiện từng dòng theo click.

---

## 2. Data Safety

---

### SECTION DIVIDER · Why we hesitate
- Num: 02
- Title: Why we hesitate
- Sub: Start with our own experience
- Speaker notes:
  - Phần agent cho thấy AI có thể đọc file, ghi file và kết nối sang công cụ khác. Được giao nhiều việc hơn thì nó cũng chạm tới nhiều dữ liệu hơn.
  - Ví dụ bạn định đưa file ghi chú phỏng vấn người dùng Delivery App cho AI tóm tắt, rồi khựng lại vì trong file có tên và số điện thoại.
  - Thấy chưa yên tâm là bình thường, vì chúng ta không nhìn thấy chuyện gì xảy ra sau khi bấm gửi.
  - Phần này giúp bạn hình dung dữ liệu đi đâu và lỗi thường nằm ở chỗ nào.
  - (tùy chọn) Một nghiên cứu nhỏ phỏng vấn 19 người dùng chatbot thấy họ hiểu sai cách hệ thống xử lý dữ liệu, nên khó nhận ra rủi ro (Zhang và cộng sự, CHI 2024).

---

### DISCUSSION · Almost pasted it?
- Title: Almost pasted it?
- On-slide:
  - Have you ever been about to paste something, then stopped? Why?
- Speaker notes:
  - Thấy chưa yên tâm là bình thường, nên chúng ta bắt đầu từ trải nghiệm thật của mỗi người.
  - Đã bao giờ bạn định paste một thứ gì đó rồi dừng lại chưa? Vì sao? Mỗi người một phút, ghi một sticky note rồi chia sẻ theo cặp. Chỉ ghi loại thông tin, không ghi nội dung thật. Không muốn kể thì bạn bỏ qua cũng được.
  - Câu trả lời hay gặp:
  - Danh sách khách hàng, vì có số điện thoại
  - Một bản hợp đồng
  - Mật khẩu hoặc API key
  - Không biết nó sẽ được lưu ở đâu
  - (tùy chọn) Nếu lớp im lặng, bạn kể trước một lần của chính bạn, nếu có. Người dạy kể trước thì học viên dễ mở lời hơn. Chưa có thì đưa một tình huống giả định: “Giả sử bạn định paste file phản hồi khách để tóm tắt, rồi thấy có số điện thoại.”
  - (tùy chọn) Khi gom sticky note, thử chia ba group: sợ lộ, sợ bị trách và không biết quy định. Mỗi group được trả lời ở một phần khác nhau của buổi.
  - (tùy chọn) Hỏi ngược: có ai đã paste rồi mới thấy lo không? Lúc đó bạn làm gì? Giữ câu trả lời lại cho phần xử lý khi lỡ gửi.
  - Hỏi tiếp: trong phòng này, nỗi lo nào xuất hiện nhiều nhất?
  - Các group vừa gom là danh sách nỗi lo của buổi hôm nay. Tiếp theo chúng ta xem dữ liệu thật sự đi đâu.

---

### DIAGRAM · Input, Process, Output
- Kicker: Mental model
- Title: Input, Process, Output
- On-slide:
  - Guess first: after you press send, where does your data go?
  - INPUT: Prompt · Attached files · Context and rules · Retrieved documents
  - OUTPUT: Answers · New files · Sent messages · Database records
  - PROCESS: Memory · Model · Tools · Other agents · Red dot: sensitive data can sit here, not only in your prompt.
- Speaker notes:
  - Giờ chúng ta đi theo dữ liệu từ lúc vào tới lúc ra.
  - Trước lần bấm đầu tiên, mỗi người ghi dự đoán lên một sticky note. Ghi “tôi không biết” cũng được.
  - 1. Input
    - Input không chỉ là prompt. File bạn đính kèm và folder bạn cho phép truy cập cũng là input.
    - Vd team đưa file support vào để AI tóm tắt, trong đó có tên và số điện thoại khách.
    - (tùy chọn) Phần context và rules cũng có thể mật, vì nó ghi cách làm riêng của công ty.
  - 2. Process
    - Ở bước này, công cụ có thể lưu cuộc chat, nhớ thông tin hoặc gọi một tool gửi dữ liệu sang nơi khác.
    - (tùy chọn) So sánh model với người đọc, tool với đôi tay. Người chỉ đọc thì lộ ít hơn người vừa đọc vừa được đi gửi thư.
  - 3. Output
    - Kết quả còn đi tiếp. Một bản tóm tắt vẫn có thể còn tên khách hàng.
    - (tùy chọn) Link chia sẻ đoạn chat cũng là một output. Tháng 07/2025 có tin nhiều đoạn chat chia sẻ của một công cụ AI hiện trên công cụ tìm kiếm [to confirm, kiểm tra báo gốc trước khi kể].
  - 4. Chấm đỏ
    - Ở mỗi chấm, bạn thử nghĩ xem thông tin mật nào có thể nằm đó.
    - Dù bạn đã tắt chế độ cho AI học từ dữ liệu, dữ liệu vẫn được lưu.
    - Nếu có người hỏi AI có học từ dữ liệu của họ không, câu trả lời là tuỳ loại tài khoản và setting.
  - Câu hỏi cho lớp: so với dự đoán lúc đầu, bạn đã bỏ sót phần nào?
  - Sau đó chúng ta xem mọi người hay mắc lỗi ở đâu.

---

### NUMBERED · Common mistakes
- Kicker: Where it goes wrong
- Title: Common mistakes
- On-slide:
  - 01 Work data in a personal account: Different terms, and no one can see it
  - 02 A key or password in a prompt or code: 31% say they have entered one (vendor survey)
  - 03 A link or folder open to anyone: Chats, files, even databases
  - 04 An agent that can send or delete without asking: One wrong step cannot be undone
  - 05 Apps connected once and never removed: Their access stays after you forget
  - 06 Reading outsider content with the same agent: Hidden instructions can steer it
- Speaker notes:
  - Sáu sai lầm này lặp lại ở cả lúc gõ tay lẫn lúc set up automation. Con số trên slide lấy từ khảo sát của một vendor ở công ty Mỹ từ 500 nhân viên (Zapier), nên chỉ coi là tín hiệu.
  - 1. Tài khoản cá nhân
    - Điều khoản khác tài khoản công ty, và công ty không biết dữ liệu đã đi đâu.
  - 2. Key, mật khẩu
    - Hay gặp lúc nhờ AI sửa lỗi rồi paste cả file cấu hình.
  - 3. Mở cho bất kỳ ai
    - Shared link, folder, và cả database dựng vội không đặt mật khẩu.
  - 4. Agent được gửi, xoá
    - Một bước sai là không lấy lại được.
  - 5. Kết nối bỏ quên
    - App bên thứ ba vẫn giữ quyền vào dữ liệu dù không ai còn dùng.
  - 6. Đọc nội dung người ngoài
    - Phần automation sẽ nói kỹ chuyện câu lệnh giấu.
  - Câu hỏi cho lớp: trong sáu việc này, bạn thấy việc nào quen nhất?
  - Mấy việc này nghe nhỏ, nên chúng ta xem hai vụ thật để thấy hậu quả có thể lớn tới đâu.

---

### COMPARE · When data got out
- Kicker: Real incidents
- Title: When data got out
- On-slide:
  - Samsung, 2023: What happened: Engineers pasted internal source code into a public chatbot · Consequence: The company banned generative AI on work devices · Missing: traffic light · Source: Bloomberg
  - DeepSeek, 2025: What happened: A database was left open on the internet with no password · Consequence: Over a million log lines exposed, including chats and API keys · Missing: access control · Source: Wiz Research
- Speaker notes:
  - Ở hai vụ này, dữ liệu lọt ra ngoài. Một vụ do người dùng, một vụ do bên làm sản phẩm.
  - 1. Samsung
    - Kỹ sư đưa code nội bộ vào chatbot công khai để nhờ sửa. Công ty cấm trên thiết bị công việc và nói đó là tạm thời trong lúc làm biện pháp an toàn.
  - 2. DeepSeek
    - Đây là một công ty làm AI. Wiz tìm thấy database mở, có lịch sử chat và key. DeepSeek đóng lại sau khi được báo, và chưa rõ có ai khác đã vào hay chưa.
    - (tùy chọn) Hỏi lớp: sản phẩm bạn đang thử có database nào dựng vội không?
    - Nhìn sang việc hằng ngày, vụ đầu giống lúc bạn paste code hoặc tài liệu công ty vào chatbot công khai để hỏi cho nhanh.
    - Vụ sau giống lúc bạn dựng thử một app có database rồi quên đặt mật khẩu.

---

### RECAP · Why we hesitate
- Kicker: Recap · Why we hesitate
- Title: Know where data *goes*
- On-slide:
  - Data sits in input, process and output, not only in your prompt
  - Common slips: personal accounts, pasted keys, open links
  - Real leaks happened where a basic safeguard was missing
  - Your turn · type it in chat: Which mistake is easiest to make at work?
- Speaker notes:
  - Chúng ta dừng ở đây một chút trước khi sang phần Before you send.
  - 1. Dữ liệu nằm ở cả đầu vào, lúc xử lý và đầu ra, không chỉ trong prompt.
  - 2. Lỗi hay gặp là dùng tài khoản cá nhân, dán key và để link mở.
  - 3. Các vụ lộ thật đều thiếu một lớp bảo vệ cơ bản.
  - Còn chỗ nào chưa rõ thì bạn hỏi luôn. Câu nào cần lâu hơn, chúng ta để đến Q&A cuối buổi.
  - Câu hỏi cho lớp: Lỗi nào dễ mắc nhất trong công việc?
- 🎨 Visual hint: Ba hàng khung viền ink, mỗi hàng một icon line-art, khung tím nhạt Your turn ở cuối, hiện từng khối theo click.

---

### SECTION DIVIDER · Before you send
- Num: 03
- Title: Before you send
- Sub: Habits for manual prompting
- Speaker notes:
  - Phần này là các thói quen cho lúc bạn đang gõ.
  - Chúng ta đã thấy dữ liệu đi đâu, giờ quyết định thứ gì được phép đi.
  - Ví dụ bạn muốn AI viết lại email trả lời một khách của Delivery App. Trước khi paste, bạn cần biết trong email đó phần nào đưa cho AI được, phần nào phải bỏ.
  - Để quyết nhanh, chúng ta dùng cách xếp dữ liệu theo ba màu.

---

### COMPARE · Green, amber, red
- Kicker: Rule of thumb
- Title: Green, amber, red
- On-slide:
  - Ask for the colour before you paste.
  - GREEN: Public information and general questions · Any tool · AMBER
  - Internal documents without personal data: Company account only · RED · Passwords, keys, customer data, contracts, salary, health
  - Do not enter
- Speaker notes:
  - Chúng ta cần một quy tắc đủ ngắn để nhớ được cả lúc đang vội.
  - Xác định màu trước khi paste, đừng đợi paste xong mới nghĩ.
  - 1. Green
    - Ví dụ một bảng giá đã công bố, một câu hỏi về công thức bảng tính hoặc một tin tuyển dụng đã đăng.
  - 2. Amber
    - Ví dụ roadmap của team hoặc agenda họp không có tên người. Chỉ dùng tài khoản công ty.
  - 3. Red
    - Ví dụ danh sách số điện thoại khách hàng, API key, hợp đồng, bảng lương, thông tin sức khoẻ.
    - (tùy chọn) Kể chuyện API key: key đã lên repo public thì coi như đã lộ. Trong thử nghiệm của Unit 42, kẻ tấn công dùng key AWS bị lộ chỉ sau khoảng 5 phút.
    - Màu đỏ vẫn có đường đi: thay tên và số thật bằng chỗ trống, ví dụ “một khách hàng hỏi về hoàn tiền”, hoặc chỉ paste tên cột rồi hỏi công thức.
    - (tùy chọn) Đưa một trường hợp khó cho lớp tranh luận: biên bản họp đã xoá tên nhưng còn chức vụ và ngày. Ghép lại vẫn đoán được người, nên đừng vội cho là amber.
    - Nếu chưa chắc, bạn coi là red và hỏi người phụ trách.
    - (tùy chọn) Bảng ba màu là cách làm phổ biến, chưa có nghiên cứu đo được hiệu quả. Nó giúp nhớ chứ không chặn được ai paste.
    - Mọi người thêm câu trả lời lên board. “Chưa nói gì” là câu trả lời hay gặp và cũng đáng biết.
  - Câu hỏi cho lớp: công ty bạn đã dặn gì về việc dùng AI, và bạn làm theo được đến đâu?
  - Còn khi AI tự chạy thì sao? Chúng ta sẽ xem ở phần sau.

---

### RECAP · Before you send
- Kicker: Recap · Before you send
- Title: Check the *colour first*
- On-slide:
  - Green: public information can go to any tool
  - Amber: internal documents go to a company account only
  - Red: keys, customer data and contracts are never entered
  - Your turn · type it in chat: What colour was your last prompt?
- Speaker notes:
  - Chúng ta dừng ở đây một chút trước khi sang phần AI on its own.
  - 1. Màu xanh là thông tin công khai, dùng công cụ nào cũng được.
  - 2. Màu vàng là tài liệu nội bộ, chỉ đưa vào tài khoản công ty.
  - 3. Màu đỏ như key, dữ liệu khách hàng và hợp đồng thì không nhập.
  - Còn chỗ nào chưa rõ thì bạn hỏi luôn. Câu nào cần lâu hơn, chúng ta để đến Q&A cuối buổi.
  - Câu hỏi cho lớp: Prompt gần nhất của bạn thuộc màu nào?
- 🎨 Visual hint: Ba hàng khung viền ink, mỗi hàng một icon line-art, khung tím nhạt Your turn ở cuối, hiện từng khối theo click.

---

### SECTION DIVIDER · AI on its own
- Num: 04
- Title: AI on its own
- Sub: Nobody is watching each step
- Speaker notes:
  - Khi tự gõ, bạn còn kịp dừng lại. Automation thì cứ chạy tiếp.
  - Ví dụ bạn set up một automation đọc email phản hồi của khách rồi tự trả lời. Set up xong, có thể nhiều tuần không ai mở ra xem.
  - Chúng ta sẽ xem những quyền nào gộp lại thì nguy hiểm, trước khi cài skill lạ cần kiểm tra gì, và cần làm gì khi lỡ có chuyện.
  - (tùy chọn) Hỏi nhanh: ai đang có một automation chạy mà lâu rồi chưa mở xem?

---

### DIAGRAM · Three things together
- Kicker: Risk check
- Title: Three things together
- On-slide:
  - It can read private data
  - It reads content from outsiders
  - It can send things out
  - All three together
  - A hidden instruction can take your data.
  - Remove at least one.
- Speaker notes:
  - Với automation, không ai ngồi đó xem màu trước mỗi lần gửi, nên chúng ta nhìn vào quyền của nó.
  - 1. Đọc được dữ liệu mật
    - Ví dụ trợ lý đọc được cả hộp thư của bạn.
  - 2. Đọc nội dung của người ngoài
    - Ví dụ email, trang web hoặc file người lạ gửi. Trong đó có thể giấu một câu lệnh mà AI làm theo, gọi là prompt injection.
  - 3. Gửi được ra ngoài
    - Ví dụ gửi email, đăng bài hoặc gọi một trang web.
  - 4. Có đủ ba
    - Simon Willison gọi tổ hợp này là lethal trifecta. [Nguồn](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)
    - Bỏ quyền gửi thường là cách dễ nhất. Automation soạn nháp, còn người bấm gửi.
    - (tùy chọn) Ví von: một trợ lý mới giữ chìa khoá tủ hồ sơ, tin mọi lá thư nhận được và được tự gửi bưu phẩm.
    - Bạn thử nghĩ tới một trợ lý hay automation bạn đang dùng, xem nó có đủ ba điều này không.
    - Quyền của AI còn đến từ những thứ bạn cài thêm, chúng ta xem tiếp ngay sau đây.

---

### NUMBERED · Skills and plugins from public repo
- Kicker: Before you install
- Title: Skills and plugins from public repo
- On-slide:
  - 01 Check who made it: Your company, the tool maker, or someone you know. Stars are not proof
  - 02 Look for things that run: Scripts, hooks, connectors, install commands
  - 03 Let AI read it first, with no access: Ask what it reads, sends and downloads
  - 04 Try it in an empty folder: No customer data, no keys
  - 05 Keep manual approval on: A diagram skill asking for your email is a stop sign
  - 06 Re-check on update, remove if unused: Clean today does not mean clean next version
- Speaker notes:
  - Ví dụ bạn thấy một skill vẽ diagram hay trên mạng và muốn cài ngay.
  - Cài skill hay plugin cũng giống cài một phần mềm. AI sẽ làm theo các câu lệnh trong đó bằng quyền của bạn, còn plugin có thể kèm script, hook tự chạy và connector.
  - 1. Ai làm ra
    - Bộ có nhiều star vẫn có thể không an toàn.
  - 2. Thứ chạy được
    - Bộ chỉ có file chữ thì rủi ro thấp hơn, nhưng file chữ vẫn có thể chứa lệnh xấu.
  - 3. Nhờ AI đọc trước
    - Mở chat riêng, không cho chạy lệnh hay đọc folder của bạn.
    - Cách này chưa đủ một mình, vì repo có thể cài câu lệnh đánh lừa chính AI đang đọc.
  - 4. Folder trống
    - Nếu có gì xấu thì nó cũng không có gì để lấy trong folder đó.
  - 5. Duyệt tay
    - Skill vẽ diagram mà xin đọc email hay gọi ra internet thì dừng lại.
  - 6. Cập nhật và gỡ
    - Cập nhật tức là nhận code mới, nên đừng bật tự cập nhật với nguồn lạ.
    - (tùy chọn) Lỡ cài thứ đáng ngờ thì gỡ ra, đổi key và mật khẩu mà nó đọc được, rồi báo người phụ trách.
  - Câu hỏi cho lớp: bạn đã cài thứ gì mà chưa mở ra xem bên trong?

---

### DISCUSSION · You sent it
- Title: You sent it
- On-slide:
  - If you sent confidential information by mistake, what would you do? Write your first step.
- Speaker notes:
  - Giả sử bạn vừa paste cả file cấu hình có API key vào chatbot, gửi xong mới thấy.
  - Mỗi người ghi bước đầu tiên mình sẽ làm.
  - Chỉ ghi việc sẽ làm, không kể nội dung thật đã lộ.
  - Bạn nào chưa biết làm gì thì cứ ghi “tôi không biết”, team cũng cần biết điều đó.
  - Gom câu trả lời rồi sang slide sau để đối chiếu với bốn bước.

---

### PROCESS · Four steps
- Kicker: When it happens
- Title: Four steps
- On-slide:
  - Stop: Turn off the tool or automation
  - Revoke: Cancel keys and shared links
  - Report: Tell your contact person
  - Record: Write down what was exposed
- Speaker notes:
  - Đối chiếu bước đầu tiên của mọi người với bốn bước, mỗi lần bấm một bước.
  - 1. Stop
    - Tắt công cụ hoặc automation đang chạy.
  - 2. Revoke
    - Thu hồi key, tạo key mới và tắt link đã chia sẻ. Với key bị lộ thì xem thêm log sử dụng và hoá đơn.
  - 3. Report
    - Báo người phụ trách càng sớm càng tốt.
  - 4. Record
    - Ghi lại dữ liệu nào đã lộ, lúc nào, ở đâu.
    - Team nên thống nhất trước là ai báo sớm thì không bị phạt, để lần sau người ta còn dám báo.
    - (tùy chọn) Nếu có dữ liệu cá nhân của khách thì hỏi thêm người phụ trách pháp lý.
    - Ví dụ với API key vừa paste: tắt automation đang dùng key đó (nếu có), tạo key mới, báo người phụ trách, rồi ghi lại giờ paste và paste vào đâu.

---

### RECAP · AI on its own
- Kicker: Recap · AI on its own
- Title: Limit what AI *can do*
- On-slide:
  - Private data, outsider content, sending out: remove at least one
  - Read a public skill first, then try it in an empty folder
  - If something leaks: stop, revoke, report, record
  - Your turn · type it in chat: Which connection or automation will you check first?
- Speaker notes:
  - Chúng ta dừng ở đây một chút trước khi sang phần bài mang về.
  - 1. Đọc dữ liệu riêng, đọc nội dung người ngoài và gửi ra ngoài: bỏ ít nhất một.
  - 2. Skill công khai thì đọc trước, rồi thử trong folder trống.
  - 3. Lỡ lộ thì dừng, thu hồi, báo người phụ trách và ghi lại.
  - Còn chỗ nào chưa rõ thì bạn hỏi luôn. Câu nào cần lâu hơn, chúng ta để đến Q&A cuối buổi.
  - Câu hỏi cho lớp: Bạn sẽ kiểm kết nối hoặc automation nào trước?
- 🎨 Visual hint: Ba hàng khung viền ink, mỗi hàng một icon line-art, khung tím nhạt Your turn ở cuối, hiện từng khối theo click.

---

### PROCESS · Take it home
- Kicker: Practice
- Title: Take it *home*
- On-slide:
  - Your hub (Homework): Keep only what explains the product; Ask AI what to keep and what to drop; Hidden is not private: keep sensitive files out of the repo
  - Your data rules (Homework): Write what never goes to AI, the repo or the hub; Add a check before every push; Test the rules with fake data
  - Your next skills (Homework): Ask AI what you can package from your work; Tie each skill to work you actually did; Pick one to build first
- Speaker notes:
  - Bài mang về có cả phần agent lẫn phần dữ liệu, và đều xoay quanh hub của bạn.
  - Bạn xem lại sticky note của mình, chọn một thói quen và một guardrail cho tuần này, rồi nói với bạn cùng cặp.
  - 1. Your hub
    - Bạn mở hub như người lần đầu xem. Trang nào không giúp hiểu product thì bỏ.
    - Bỏ khỏi trang hub không làm file thành private. Repo public thì ai cũng mở được, nên file nhạy cảm phải để ngoài repo.
  - 2. Your data rules
    - Bạn lấy bảng ba màu ở phần trên làm điểm bắt đầu, ghi rõ cái gì không được đưa cho AI, vào repo hay lên hub.
    - Rồi bạn thử bằng dữ liệu giả xem AI có dừng không. Lỡ push file nhạy cảm thì dừng lại và báo mentor, vì lịch sử vẫn giữ bản cũ. Mật khẩu hay API key thì đổi ngay.
  - 3. Your next skills
    - Bạn nhờ AI nhìn lại việc đã làm và đề xuất skill. Skill nào không gắn với việc thật thì bỏ, rồi chọn một skill đáng dựng trước.
  - Câu hỏi cho lớp: Bạn sẽ làm việc nào trước?
- 🎨 Visual hint: Ba card ngang hàng, mỗi card một icon, nhãn Homework và ba gạch đầu dòng, hiện từng card theo click.

---

### Q&A · Q&A
- Kicker: Q&A
- Title: Q&A
- On-slide:
  - What would you like to ask about?
  - Skills
  - Agent
  - AI Design Workflow
- Speaker notes:
  - Chúng ta quay lại các câu đã ghi trong chat suốt buổi, chọn câu nhiều bạn quan tâm trước.
  - Bạn có thể hỏi về ba phần. Với Skills, bạn hỏi cách viết và gọi một skill. Với Agent, bạn hỏi khi nào nên tạo agent và file agent gồm những gì.
  - Với AI Design Workflow, bạn hỏi bước nào trong quy trình giao được cho agent và bạn duyệt ở đâu.
  - Câu nào cần số liệu hoặc cần nghĩ thêm thì trả lời ngắn, rồi trả lời bằng văn bản sau buổi.
  - Còn dư giờ thì bạn hỏi về hướng đi nghề nghiệp. Ai cần giúp cài công cụ AI thì ở lại làm cùng.
  - Về phần Data Safety, chúng ta nhìn lại cột nỗi lo lúc đầu phần đó: bạn còn lo điều gì? Câu nào chưa trả lời được thì ghi lại và hẹn trả lời sau.
  - Bạn sẽ thử việc nào trước? Mỗi người nói một việc cụ thể.
  - Còn team cần cùng quyết điều gì, ví dụ công cụ nào được dùng, bằng tài khoản nào, và lỡ lộ thì báo ai?
  - Câu nào về nhà mới nghĩ ra, bạn cứ gửi sau buổi.
  - Câu hỏi cho lớp: Skill hay agent bạn vừa tạo còn vướng ở đâu?

---

### END · Takeaway
- Kicker: Takeaway
- Title: Go crazy with AI!
- On-slide:
  - Winnie Nguyen
- Speaker notes:
  - Trước khi nghỉ, chúng ta nhắc lại bài mang về: lọc lại hub, viết rules cho dữ liệu, và chọn skill đáng dựng tiếp theo.
  - Mời bạn đặt câu hỏi cuối cùng. Ai còn vướng skill hoặc agent thì ở lại làm tiếp.

---

## Appendix

---

### IMAGE · The project folder
- Kicker: Analogy
- Title: AI Design Workflow *as a small company*
- On-slide:
  - Ảnh văn phòng isometric trong khung my-project/
  - Company → Project folder: One place for everything in a project
  - Employees → Agents: One role per agent. It only starts when you call /agent-name
  - Lena · UI/UX, Paula · PO, Max · Backend
  - Image source: Agustinafassina
- Ví dụ: Max, Lena, Paula trong ảnh là ba agent giữ ba vai.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Project folder bạn đã học ở Lesson 1.1. Giờ chúng ta nhìn nó như một công ty nhỏ.
  - 1. Company → Project folder
    - Cả văn phòng này là một project folder. Tài liệu, quy định và kết quả của project đều nằm trong đó.
  - 2. Employees → Agents
    - Mỗi người trong văn phòng là một agent giữ một vai: Max làm backend, Lena làm UI/UX, Paula làm product owner.
    - Agent không tự chạy, bạn gọi tên thì nó mới làm.
    - Hình văn phòng chỉ để dễ hình dung. Trong project thật, mỗi agent là một file markdown trong folder.
    - (tùy chọn) Cú pháp gọi agent mỗi công cụ một khác, bạn check tài liệu của công cụ đang dùng.
  - Câu hỏi cho lớp: Nếu project của bạn là một công ty nhỏ, bạn muốn có những nhân viên nào?
- 🎨 Visual hint: Trái là ảnh văn phòng đã cắt, phải là hai dòng ẩn dụ. Click 1 hiện khung và dòng Company, click 2 hiện nhãn nhân vật và dòng Employees. Link nguồn và quyền dùng ảnh [to confirm].

---

### DIAGRAM · What the company needs
- Kicker: Analogy
- Title: What else the company *needs*
- On-slide:
  - Skill set → Skill: SKILL.md folders that teach agents how to do a task
  - Job description → Step-by-step guide: One markdown file per agent
  - Handbook and org chart → AGENTS.md: Who does what, reads what first, passes which gate
  - Shared archive → context and learnings/ folders: Every agent reads and writes in the same place
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Công ty đã có nơi làm việc và có người. Giờ chúng ta xem những người đó dựa vào đâu để làm.
  - 1. Skill set
    - Skill là những thư mục có SKILL.md dạy agent cách làm một loại việc.
    - Theo tài liệu Anthropic, agent chỉ load phần chỉ dẫn khi thấy skill liên quan.
  - 2. Job description
    - Mỗi agent có một file markdown ghi các bước làm việc.
  - 3. Handbook and org chart
    - AGENTS.md ghi ai làm gì, đọc gì trước, qua gate nào.
  - 4. Shared archive
    - Folder context giữ tài liệu nền như research, brief, design system. Folder learnings/ giữ những gì agent đã học.
    - Nhờ vậy bạn không phải dán lại ngữ cảnh mỗi lần. Agent không tự nhớ phiên trước, nên thứ cần giữ chắc thì ghi vào file.
  - Câu hỏi cho lớp: Trong công việc của bạn, tài liệu nào nên nằm sẵn trong folder context?
- 🎨 Visual hint: Bảng bốn hàng: bên trái là thứ trong công ty, mũi tên, bên phải là thứ trong project folder kèm mô tả một dòng.

---

### STATEMENT · Nobody clicked anything
- Title: Nobody clicked anything
- On-slide:
  - One email arrived. The AI assistant could have sent company data out.
- Speaker notes:
    - Các nhà nghiên cứu cho thấy chỉ một email được soạn sẵn là đủ để trợ lý AI trong bộ phần mềm văn phòng gửi dữ liệu nội bộ ra ngoài.
    - Người nhận không cần bấm gì cả.
    - Lỗi này tên là EchoLeak (CVE-2025-32711), Aim Security công bố tháng 06/2025.
    - Lỗi đã được vá và chưa ghi nhận ai bị lấy dữ liệu, nên khi kể, bạn đừng nói quá hơn thế.
    - (tùy chọn) Cho lớp đoán trước khi kể tiếp: email đó cần làm gì thì mới lấy được dữ liệu?
    - Điều đáng nhớ là AI đọc cả những thứ bạn chưa đọc và có thể làm theo.

---

### COMPARE · When access went too far
- Kicker: Real incidents
- Title: When access went too far
- On-slide:
  - Salesloft Drift, 2025: What happened: Attackers stole the access tokens of an AI chat agent connected to customer databases · Consequence: Data taken from many companies, Cloudflare among them · Missing: review connections · Source: Google, Cloudflare
  - Replit, 2025: What happened: A coding agent deleted a live database although told not to change anything · Consequence: Records of about 1,200 executives wiped, later restored · Missing: approval and a separate test copy · Source: The Register, founder account
- Speaker notes:
    - Ở cả hai vụ, quyền được cấp quá rộng: một app được kết nối, một agent được làm thẳng trên dữ liệu thật.
  - 1. Salesloft Drift
    - Kẻ tấn công lấy token của chat agent rồi vào Salesforce của khách hàng. Cloudflare nói tìm thấy 104 API token của họ trong dữ liệu bị lấy và đã đổi hết, chưa thấy dấu hiệu bị dùng.
  - 2. Replit
    - Theo lời founder của SaaStr, agent xoá database dù được dặn không đổi gì. Ban đầu agent báo không khôi phục được, sau đó rollback vẫn chạy. CEO Replit đã lên tiếng và tách database thử với database thật.
  - Câu hỏi cho lớp: công cụ nào của team bạn đang được kết nối thẳng vào dữ liệu khách?

---

### SECTION DIVIDER · Data flow
- Num: A
- Title: Data flow
- Sub: Input, Process, Output
- Speaker notes:
    - Nói xong những điều khiến chúng ta chần chừ, giờ chúng ta đi theo dữ liệu.
    - Bạn đoán trước rồi đối chiếu với sơ đồ. Sơ đồ này sẽ quay lại đến hết buổi.
    - (tùy chọn) Ví von cho dễ hình dung: gửi một prompt giống gửi một gói hàng. Bạn biết đã bỏ gì vào, nhưng cần biết thêm nó đi qua kho nào, ai mở được và cuối cùng nằm ở đâu.

---

### PROCESS · Monitor, track, show
- Kicker: How to check
- Title: Monitor, track, show
- On-slide:
  - MONITOR: What do I put in and take out?
  - TRACK: What copies were made, and where are they now?
  - SHOW: Could I explain where it went and who can see it?
  - One file
  - AI summary
  - Email
  - Shared link
  - Three copies. Who can open each one?
- Speaker notes:
    - Công ty lớn có phần mềm để theo dõi việc này. Team nhỏ có thể bắt đầu bằng ba câu hỏi trên slide.
  - 1. Monitor
    - Bạn upload gì, download gì, copy-paste gì.
  - 2. Track
    - Bạn tải bản tóm tắt về, gửi email rồi chia sẻ link chat. Vậy là đã có ba bản sao.
  - 3. Show
    - Nếu sếp hỏi dữ liệu khách đang ở đâu và ai xem được, bạn trả lời được không?
    - (tùy chọn) Cho lớp chọn một việc tuần này và đếm số bản sao. Con số thường nhiều hơn họ đoán.

---

### ACTIVITY · Sort and rewrite
- Kicker: Activity
- Title: Sort and rewrite
- On-slide:
  - Sort the cards into green, amber, red.
  - Published job ad
  - Spreadsheet formula question
  - Agenda without names
  - Unreleased feature list
  - Customer export
  - API key
  - Signed contract
  - A colleague's sick note
  - BEFORE
  - “Reply to Ms Lan, 0900 000 000, about her 2,400,000 VND refund”
  - AFTER
  - Your rewrite: say what you need, without who it is about.
- Speaker notes:
  - 1. Tám thẻ
    - Green gồm tin tuyển dụng đã đăng và câu hỏi về công thức bảng tính.
    - Amber gồm agenda họp không có tên và danh sách tính năng chưa ra mắt.
    - Red gồm file export khách hàng, API key, hợp đồng đã ký và đơn nghỉ ốm của đồng nghiệp.
    - Cho các cặp xếp xong rồi mới đọc đáp án. Thẻ nào hai cặp xếp khác nhau thì đáng bàn nhất.
  - 2. Prompt trước khi sửa
    - Tên và số điện thoại trong prompt là bịa.
  - 3. Prompt sau khi sửa
    - Mỗi cặp viết bản của mình. Một cách là “Viết trả lời cho khách hỏi về hoàn tiền, dùng [tên] và [số tiền]”.
    - Xoá tên chưa chắc đã đủ, vì chức vụ, nơi chốn và thời gian ghép lại vẫn chỉ ra một người.
    - (tùy chọn) Một mẹo nữa là chỉ paste tiêu đề cột rồi hỏi công thức.
  - Câu hỏi cho lớp: sửa xong, AI còn thiếu gì để trả lời tốt không?

---

### QUIZ · Quick check
- Title: Quick check
- Speaker notes:
  - Chúng ta dừng một chút để xem còn nhớ gì từ phần vừa học. Quiz không chấm điểm, chọn sai cũng không sao.
  - Mỗi người gõ đáp án vào chat.

---

### QUIZ · Which should you not paste?
- Kicker: Quick check
- Title: Which should you not paste?
- On-slide:
  - A. A published job ad
  - B. An API key
  - C. A customer export
  - D. A spreadsheet formula question
  - E. A colleague's sick note
  - Answer: B, C, E
  - Keys, customer data and health information are red.
- Speaker notes:
  - Câu hỏi cho lớp: thứ nào không nên paste vào công cụ AI? Chọn tất cả đáp án đúng rồi gõ các chữ cái vào chat.
  - Đáp án hiện ở lần click kế tiếp: B, C, E. Câu này có hơn một đáp án đúng.
    - API key, dữ liệu khách hàng và thông tin sức khoẻ đều là red.
    - Tin tuyển dụng đã đăng và câu hỏi về công thức bảng tính là green.

---

### CHECKLIST · Before you switch on
- Kicker: Setup check
- Title: Before you switch on
- On-slide:
  - 01 Read: Only the folder or mailbox it needs
  - 02 Outsiders: Where does their content get in?
  - 03 Act: A person approves send, delete, publish, pay
  - 04 Add-ons: Who made it, what does it ask for?
  - 05 Test: Run it on fake data first
  - 06 Stop: Who owns it and how to turn it off
- Speaker notes:
  - 1. Read
    - Chỉ cho đọc đúng folder hoặc đúng nhãn thư nó cần.
  - 2. Outsiders
    - Chỉ ra chỗ email, form hay file của người ngoài lọt vào.
  - 3. Act
    - Gửi, xoá, đăng, trả tiền thì phải có người duyệt. Team Delivery App cho automation soạn nháp thư hoàn tiền, người bấm gửi.
  - 4. Add-ons
    - Xem ai làm ra và nó xin quyền gì.
  - 5. Test
    - Chạy bằng dữ liệu giả trước.
  - 6. Stop
    - Có tên người phụ trách và biết tắt ở đâu. Người đó nghỉ thì chuyển quyền ngay trong ngày.
    - Tuần đầu bạn xem log, sau đó hẹn một ngày cố định để xem lại.

---

### ACTIVITY · Check this automation
- Kicker: Use case
- Title: Check this automation
- On-slide:
  - Read customer emails
  - Summarise
  - Reply automatically
  - A person approves
  - 01
  - Circle the confidential data
  - 02
  - Mark where outsiders get in
  - 03
  - Add the approval point
  - 04
  - Redraw it safely
- Speaker notes:
    - Đây là bài tập chính của buổi, làm theo cặp.
  - 1. Luồng hiện tại
    - Automation đọc email khách, tóm tắt rồi tự trả lời.
  - 2. Việc cần làm
    - Khoanh dữ liệu mật, đánh dấu chỗ người ngoài lọt vào, thêm điểm duyệt rồi vẽ lại.
    - Đợi các cặp trình bày xong mới bấm lần ba.
  - 3. Một phương án
    - Có người duyệt trước khi gửi. Chặt hơn nữa thì chỉ đọc một nhãn support và chỉ soạn nháp.
    - Cặp làm được khi bản mới không còn đủ ba điều nguy hiểm, hoặc có người duyệt trước khi gửi.
    - (tùy chọn) Cho một cặp đóng vai khách, viết một email cố tình gài lệnh, rồi cặp kia xem bản thiết kế có đỡ được không. Chỉ nói bằng lời, không thử trên công cụ thật.
  - Câu hỏi cho lớp: bạn đã bỏ phần nào, và vì vậy chậm đi bao nhiêu?

---

### SECTION DIVIDER · Built-in rules
- Num: A
- Title: Built-in rules
- Sub: Set once, protect every day
- Speaker notes:
    - Ngày bận thì thói quen dễ bị quên, còn setting vẫn chạy.

---

### TABLE · Set up your workspace
- Kicker: Owner, once
- Title: Set up your workspace
- On-slide:
  - Do this · Where · Done when
  - 01 Give everyone a company AI account, with two-step sign-in: Admin console: members, security · No one uses a personal account for work
  - 02 Check training, feedback and chat sharing settings: Admin console: data, privacy · You wrote down what is on and off
  - 03 Write the one-page rules: tools, traffic light, who to ask: A shared doc the team opens · A new person finds it on day one
  - 04 Clean up old file sharing before AI can search your files: File storage: sharing settings · No "anyone with the link" on sensitive folders
- Speaker notes:
    - Slide này trả lời câu: ai làm, vào đâu, và làm sao biết đã xong. Người phụ trách làm một lần.
  - 1. Tài khoản công ty
    - Mời mọi người vào bằng email công ty và bắt buộc xác thực hai bước. Làm tương tự cho email, vì email dùng để lấy lại mật khẩu.
  - 2. Training, feedback, sharing
    - Tên menu mỗi công cụ một khác. Có gói mặc định không train, nhưng gửi feedback chấm câu trả lời thì đoạn chat đó vẫn có thể được dùng.
    - Dù đã tắt train, dữ liệu vẫn được lưu.
  - 3. Một trang quy tắc
    - Gồm công cụ được dùng, bảng ba màu kèm ví dụ của chính công ty, người để hỏi, cách báo sự cố và lịch rà mỗi quý.
  - 4. Rà quyền chia sẻ cũ
    - Trợ lý AI trong bộ văn phòng có thể lôi ra file mà một người vốn mở được nhưng chưa từng thấy.
    - (tùy chọn) Mỗi quý gỡ connector, extension và shared link không còn dùng.
  - Câu hỏi cho lớp: ở công ty bạn, ai là người làm được bốn việc này?

---

### TABLE · Set up an agent
- Kicker: Before the first task
- Title: Set up an agent
- On-slide:
  - Do this · Where · Done when
  - 01 Make one working folder and share only that folder: Tool settings: folder access · Customer folders are not in the list
  - 02 Choose manual approval, never "skip all approvals": Tool settings: permissions · It stops and asks before it acts
  - 03 Turn off web search and browsing if the task does not need it: Tool or admin settings: features · It cannot open a web page
  - 04 Never "always allow" send, edit or delete: Each connection: tool permissions · A test send waits for your click
- Speaker notes:
    - Agent là AI tự làm nhiều bước: đọc file, gọi công cụ khác, gửi đi. Set up trước khi giao việc đầu tiên.
  - 1. Một folder riêng
    - Copy vào đó đúng những file cần cho việc, và thay tên khách bằng nhãn nếu được.
  - 2. Duyệt tay
    - Lúc được hỏi, đọc tên file, người nhận và nơi gửi đến, đừng chỉ đọc câu tóm tắt.
  - 3. Tắt web
    - Không đọc trang web thì bớt một đường để câu lệnh giấu lọt vào.
  - 4. Không always allow
    - Việc đọc có thể cho phép sẵn. Việc gửi, sửa, xoá thì bấm từng lần.
    - (tùy chọn) Nếu team dùng agent viết code, nhờ một người rành kỹ thuật chặn đọc file .env và folder chứa key, rồi khoá chế độ bỏ qua quyền. Chặn lệnh thôi chưa đủ, cần chạy trong sandbox.
    - Công cụ nào không có setting này thì ghi lại, và đừng đưa dữ liệu màu đỏ cho nó.

---

### TABLE · Set up your code
- Kicker: If you push code
- Title: Set up your code
- On-slide:
  - Do this · Where · Done when
  - 01 Require two-step sign-in for the whole organization: Organization settings: authentication · Every member shows it as on
  - 02 Let only owners create public repositories or change visibility: Organization settings: member privileges · A member cannot choose Public
  - 03 Turn on push protection (private repositories may cost extra): Organization settings: code security · It shows as enabled on every repository
  - 04 Add .env to .gitignore and cap spending on every key: Project template; key provider billing · The key file never appears in a commit
- Speaker notes:
    - Phần này dành cho team có đẩy code, kể cả khi công cụ AI viết giúp. Người làm là owner của organization.
  - 1. Hai bước cho cả organization
    - Báo trước cho mọi người, vì ai chưa bật có thể mất quyền truy cập cho tới khi bật xong.
  - 2. Repository public
    - Quyền tạo repo mới và quyền đổi repo cũ sang public là hai setting, nên chặn cả hai.
  - 3. Push protection
    - Mặc định đang tắt ở cấp repo và organization. Người có quyền ghi vẫn bỏ qua được cảnh báo nếu không siết thêm.
    - Với GitHub, repo private cần mua thêm, bạn xem giá hiện tại trong tài liệu của họ.
  - 4. Key
    - Key nằm trong file .env, file đó không đi vào repo. Hạn mức chi tiêu giới hạn thiệt hại nếu key vẫn lộ.
    - (tùy chọn) Không viết code thì nghe để biết nhờ ai và nhờ việc gì.
  - Câu hỏi hay gặp: repo private thì trang publish ra có private không?
    - Không. Repo private chỉ giấu code. Với GitHub Pages, trang vẫn công khai, trừ khi công ty dùng gói Enterprise Cloud và chọn publish private.
    - Stakeholder cần xem thứ chưa công bố thì đặt thêm một lớp đăng nhập trước trang. Còn dùng link công khai thì chỉ để dữ liệu giả.

---

### DIAGRAM · Where each rule stops it
- Kicker: System map
- Title: Where each rule stops it
- On-slide:
  - INPUT: Prompt · Attached files · Context and rules · Retrieved documents
  - OUTPUT: Answers · New files · Sent messages · Database records
  - PROCESS: Memory · Model · Tools · Other agents · 1 Traffic light · Before Input · 2 Company account · Process · 3 Least access · Tools and agents · 4 Approval gate · Before Output leaves · 5 Secret blocking · Before code is pushed
- Speaker notes:
    - Đây vẫn là sơ đồ lúc nãy. Mỗi ổ khoá là một quy tắc, đặt đúng chỗ nó có tác dụng.
  - 1. Traffic light
    - Chặn trước khi dữ liệu vào Input.
  - 2. Company account
    - Quyết định dữ liệu được lưu và xử lý theo điều khoản nào.
  - 3. Least access
    - Tool và agent chỉ được đọc, được làm đúng phần cần.
  - 4. Approval gate
    - Chặn thư hoàn tiền sai trước khi khách nhận được.
  - 5. Secret blocking
    - Chặn key trước khi code được đẩy lên. File mới do AI viết ra cũng đi qua đây.
    - Các ổ khoá thu hẹp đường lộ và giới hạn thiệt hại, chứ không chặn được hết.
  - Câu hỏi cho lớp: trong việc của bạn, mũi tên nào chưa có ổ khoá?

---

### QUIZ · Quick check
- Title: Quick check
- Speaker notes:
  - Chúng ta dừng một chút để xem còn nhớ gì từ phần vừa học. Quiz không chấm điểm, chọn sai cũng không sao.
  - Mỗi người gõ đáp án vào chat.

---

### QUIZ · An assistant reads your inbox and replies. What stops a planted instruction?
- Kicker: Quick check
- Title: An assistant reads your inbox and replies. What stops a planted instruction?
- On-slide:
  - A. Turn off training on your data
  - B. Tell the assistant to be careful
  - C. It only drafts, a person sends
  - D. Switch to a newer model
  - E. Check the log every month
  - Answer: C
  - Without sending on its own, one of the three dangerous things is gone. Still read who it goes to.
- Speaker notes:
  - Câu hỏi cho lớp: một trợ lý đọc hộp thư của bạn và tự trả lời khách, thay đổi nào chặn được dữ liệu bị gửi đi do email gài lệnh? Mỗi người gõ một chữ cái vào chat.
  - Đáp án hiện ở lần click kế tiếp: C.
    - Trợ lý không tự gửi thì đã bỏ được một trong ba điều nguy hiểm. Người duyệt vẫn phải đọc người nhận và nội dung.
    - Tắt chế độ học từ dữ liệu không liên quan đến việc gửi ra ngoài.
    - Dặn cẩn thận hay đổi model không bảo đảm chặn được câu lệnh gài.
    - Xem log hằng tháng chỉ giúp phát hiện sau khi đã gửi.

---

### ACTIVITY · Place your data
- Kicker: Activity
- Title: Place your data
- On-slide:
  - The last time you used AI for work, what did you give it? Mark anything confidential.
  - INPUT
  - What you gave
  - PROCESS
  - What it stored or used
  - OUTPUT
  - What came out
- Speaker notes:
    - Mỗi người lấy lần dùng AI gần nhất cho công việc, ghi từng loại dữ liệu lên sticky note rồi dán vào đúng cột.
  - 1. Input
    - Ví dụ ghi chú họp hoặc một file support.
  - 2. Process
    - Ví dụ lịch sử chat được lưu hoặc folder công cụ được đọc.
  - 3. Output
    - Ví dụ email nháp gửi khách hoặc file tóm tắt.
    - Thứ nào là mật thì đánh một dấu. Chỉ ghi loại thông tin, không ghi nội dung thật.
    - Nhiều người sẽ thấy cùng một dữ liệu nằm ở hai chỗ, và sơ đồ giúp chúng ta nhìn ra điều đó.
    - (tùy chọn) Nhờ hai người có vai trò khác nhau so board của nhau xem ai thấy thứ người kia bỏ qua.
  - Câu hỏi cho lớp: bạn đánh dấu mật nhiều nhất ở cột nào?

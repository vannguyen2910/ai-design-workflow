---
title: "Build Your First Agent"
lesson_file: "your-first-agent-lesson.md"
level: ""
slide_count: 15
duration: "90 min (nửa lý thuyết, nửa practice)"
status: draft
built_deck: "https://claude.ai/artifact/RVnNdxjpRYLFYYQn8RS6qk"
last_synced: 2026-12-03
---

## Slides

### COVER
- Kicker: 2026 · UX Level Up
- Title: Build Your\nFirst\n*Agent*
- Subtitle: What an agent is, then hands-on: your first skill and agent
- Speaker notes:
  - Đầu buổi, chúng ta chữa nhanh bài về nhà dựng project folder, khoảng năm phút.
  - Sau đó nửa đầu chúng ta học agent là gì. Nửa sau cả lớp dựng một đội AI trên board Figma, mỗi bạn dựng skill và agent cho một vai, rồi push lên repo chung batch-1.

---

## 1. Agent và đội AI của bạn

---

### SECTION DIVIDER · An AI team
- Num: 01
- Title: What is an agent,\n*and how do agents team up?*
- Sub: From one chat to a whole team
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Agent dùng ba thứ đã học ở Lesson 1.1: file và folder, rules, và skill cùng connector.
  - Phần này đi from one chat to a whole team: agent là gì, rồi cách dựng một đội AI cho product design. Nửa sau buổi, bạn tự dựng một skill và một agent.
  - Công việc thật có nhiều bước, nhiều file và nhiều vai.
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
  - Vậy nếu muốn tuỳ chỉnh theo workflow làm product, chúng ta nên làm gì?
  - Ba câu hỏi:
    - What: workflow làm product theo kiểu one agent for each process, có instructions, inputs và outputs riêng, cùng ghi vào một design memory. Chúng ta duyệt trước mỗi lần chuyển phase
    - Why: AI soạn nháp nhanh phần lặp lại, còn the decisions stay with you. Mỗi bước để lại file và nguồn, nên người khác lần ngược được lập luận. Nối lại nguyên tắc đã học ở buổi 0 (intro): AI soạn nháp, chúng ta kiểm tra rồi quyết định
    - When: chỉ khi workflow đã ổn. Workflow phải ổn trước khi giao cho agent, slide “Ổn định cách làm trước” phía sau nói kỹ hơn. Bước càng lặp lại và đầu ra càng kiểm tra nhanh thì càng hợp giao cho agent
  - Nói cho chính xác: theo cách phân loại của Anthropic, quy trình có phase và gate định sẵn như thế này gần với workflow hơn, còn agent làm việc bên trong từng bước.
  - Chưa nên dùng khi vấn đề còn mơ hồ, hoặc khi bước đó cần người thật: user, hoặc người phía Product và Business.
  - Nguyên tắc thực dụng: bắt đầu đơn giản, tăng độ phức tạp khi cần, và chọn mức tự chủ theo chi phí khi sai và khả năng hoàn tác.
  - Câu hỏi cho lớp: Bước nào trong công việc của chúng ta đã đủ ổn định để thử giao cho một agent?
- 🎨 Visual hint: Title hai dòng bên trái, sơ đồ nhỏ ba ô nối mũi tên bên phải; bên dưới ba cột What, Why, When có đường kẻ đậm và gạch đầu dòng tím.

---

### COMPARE · Agent and skill
- Kicker: Analogy
- Title: Think of an agent as *an employee*
- On-slide:
  - Think of an agent as an employee
  - ABILITIES
  - Skills
  - How to do one kind of task
  - user-research
  - user-flow
  - prototype
  - validation
  - EMPLOYEE
  - Agent
  - Takes a task and decides the steps
  - e.g. UI/UX designer
  - EQUIPMENT
  - Tools/MCP
  - What it can do
  - read the project folder
  - write .md files
  - Figma (MCP)
  - search the web
- Ví dụ: Agent UI/UX designer: skill user-research, user-flow, prototype, validation; tool cho phép đọc folder project, ghi file .md, nối Figma qua MCP và tìm web.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide này tách ba thứ hay bị gộp làm một: agent, skill và tool. Cách nhớ: think of an agent as an employee, skill là abilities nhân viên đó được dạy, tool là equipment được giao.
  - Agent là người nhận việc và tự quyết các bước làm để đạt mục tiêu. Agent trả lời câu hỏi: ai làm.
  - Skill là cách làm một loại việc: quy trình, tiêu chí và ví dụ. Skill trả lời câu hỏi: làm thế nào.
  - Tool là những gì làm được: đọc file, tìm web, kết nối Figma qua MCP. Tool thực thi và trả kết quả. Tool trả lời câu hỏi: có gì trong tay.
  - Ví dụ với agent UI/UX designer, cùng agent ở slide “Agent đầu tiên”: skill là user-research, user-flow, prototype, validation; tool là đọc folder project, ghi file .md, Figma qua MCP và tìm web. Một agent dùng nhiều skill, và mỗi skill vẫn dùng lại được cho agent khác. Tên skill và tool trong ví dụ là tên minh hoạ.
  - Ví dụ trong Delivery App: agent tổng hợp research. Skill synthesis dạy nó gom ghi chú thành các nhóm, ghi nguồn cho từng ý, và đánh dấu chỗ chưa chắc. Tool cho nó đọc folder ghi chú và ghi ra một file kết quả. Thiếu một trong ba thì kết quả khác hẳn: có tool mà không có skill thì nó làm theo thói quen của AI, có skill mà không có tool thì nó biết cách nhưng không với tới dữ liệu.
  - Quan hệ giữa ba thứ: một tool phục vụ nhiều skill, và một skill dùng được cho nhiều agent. Chúng ta viết skill một lần rồi dùng lại, không phải viết lại cho từng agent.
  - Trong deck này skill chỉ là chỉ dẫn viết bằng chữ, nên bạn tự viết và tự đọc lại được, không cần biết code.
  - Khi kết quả chưa ổn, ba thứ này giúp chúng ta biết sửa ở đâu: làm sai cách thì sửa skill, không với tới dữ liệu thì sửa tool hoặc kết nối, giao sai việc hoặc sai mức tự quyết thì sửa agent.
  - Skill và connector đã học ở Lesson 1.1; slide này đặt chúng cạnh agent để thấy ai làm, làm thế nào, và có gì trong tay.
  - Câu hỏi cho lớp: Với một việc chúng ta hay làm, đâu là agent, skill và tool của việc đó?
- 🎨 Visual hint: Ba khối ngang: trái Skills (kỹ năng), giữa khối tối Agent (nhân viên), phải Tools/MCP (công cụ), nối bằng mũi tên; chú thích nhỏ bên dưới mỗi khối.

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
  - Hai thứ này dễ lẫn vì đều có thể là file markdown có tên và mô tả.
  - Skill giống một checklist. Chúng ta đưa checklist cho AI ngay trong cuộc chat, và AI làm theo.
  - Agent giống như nhờ một đồng nghiệp sang phòng khác làm. Người đó không nghe được chúng ta đang bàn gì, nên phải giao việc cho rõ.
  - Agent vẫn dùng được skill. Ví dụ agent làm synthesis interview có thể dùng skill trích quote.
  - Một hai buổi interview thì cứ try a skill first. Khi có vài chục buổi, hoặc tuần nào cũng giao lại đúng việc đó, thì mới đáng tạo agent.
  - Ví dụ when access needs limits: agent review chỉ được đọc file, không được sửa.
  - Agent chạy thêm một phiên nên tốn hạn mức hơn. Cách chạy thì mỗi công cụ AI một khác.
  - Câu hỏi cho lớp: Với một việc bạn làm hằng tuần, bạn sẽ làm skill hay agent, và vì sao?
- 🎨 Visual hint: COMPARE. Hai card trắng ngang hàng, mỗi card một line-art (bảng checklist; người ngồi bàn riêng gửi tài liệu đi) ở trên chữ; một câu chốt tím ở đáy. Mỗi click hiện một khối.

---

### DIAGRAM · The project folder
- Kicker: Analogy
- Title: Project folder *as a small company*
- On-slide:
  - Analogy
  - Project folder as a small company
  - Company
  - →
  - Project folder
  - One place for everything in a project
  - EMPLOYEES
  - →
  - Agent
  - One role per agent. It only starts when you call /agent-name
  - Skill set
  - →
  - Skill
  - SKILL.md folders that teach agents how to do a task
  - Job description
  - →
  - Step-by-step guide
  - One markdown file per agent
  - Handbook and org chart
  - →
  - AGENTS.md
  - Who does what, reads what first, passes which gate
  - Shared archive
  - →
  - context and learnings/ folders
  - Every agent reads and writes in the same place
- Ví dụ: Delivery App: mỗi agent là một nhân viên có vai và kỹ năng riêng, project folder là văn phòng chung.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Project folder đã học ở Lesson 1.1. Slide này dùng nó as a small company, với agent, skill và rules đã học.
  - Khi mở AI agent trong folder này, agent đọc được cả folder thay vì chỉ một đoạn chúng ta dán vào chat.
  - Cái lợi là chúng ta không phải dán lại ngữ cảnh mỗi lần. Ngữ cảnh nằm sẵn trong folder, và mọi agent dùng chung một bản.
  - Hình dung project folder như một công ty nhỏ: mỗi agent là một nhân viên có vai và kỹ năng riêng, folder là văn phòng chung nơi mọi người đọc và ghi tài liệu
  - One role per agent, và nhân viên này không tự chạy. Agent chỉ vào việc khi chúng ta gọi tên nó, ví dụ /tên-agent. Cú pháp gọi tuỳ công cụ: trong Claude Code, claude --agent tên-agent mở cả session ở vai agent đó, @agent-tên-agent gọi agent cho một việc, còn /tên thường dùng để gọi skill hoặc command. Một số công cụ còn tự giao việc cho agent dựa trên phần mô tả, nên kiểm tra công cụ chúng ta dùng trước khi dạy lớp một cú pháp.
  - Nhắc lại skill (Lesson 1.1): skill là một thư mục dạy agent cách làm một loại việc, tối thiểu có SKILL.md (tên, mô tả, chỉ dẫn); agent chỉ load chỉ dẫn khi thấy skill liên quan (theo tài liệu Anthropic)
  - Trong folder thường có bốn nhóm:
    - File hướng dẫn chung như AGENTS.md: ai làm gì, đọc gì trước, qua gate nào
    - Mô tả từng agent và các skill, mỗi thứ là một file markdown
    - Folder context: tài liệu nền của project như research, brief, design system
    - Thư mục learnings/: nơi agent ghi lại điều đã học để lần sau đọc lại
  - Giới hạn của phép ví von: nhân viên này không tự nhớ phiên trước. Một số công cụ có memory riêng, nhưng thứ chúng ta cần giữ chắc thì ghi vào file
  - Câu hỏi cho lớp: Nếu project của chúng ta là một công ty nhỏ, chúng ta muốn có những nhân viên agent nào?
- 🎨 Visual hint: Bảng sáu hàng ẩn dụ: bên trái là thứ trong công ty, mũi tên, bên phải là thứ trong project folder kèm mô tả một dòng.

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
  - Ví dụ xuyên suốt slide này là một agent UI/UX designer. Agent này giữ cả vai: nó biết làm user research, user flow, prototype và validation. Đây chỉ là một ví dụ: bạn nào là PO hay PM thì chọn vai và việc lặp lại của chính mình. Nếu việc chỉ có một vài bước hoặc chỉ làm một lần thì dùng skill hoặc prompt là đủ.
  - Năm bước:
    - Pick a role and a recurring job: vai là UI/UX designer, việc là đi từ research đến validation cho một project. Chọn việc chúng ta đã làm tay và ra kết quả ổn. Slide “Ổn định cách làm trước” nói lý do
    - List the skills it needs: mỗi skill là một cách làm, ví dụ user-research, user-flow, prototype, validation. Mỗi skill là một folder có SKILL.md như ở Lesson 1.1, và một skill dùng lại được cho agent khác
    - Viết thành một file markdown, để trong một folder agents/, tên file là tên agent, ví dụ agents/ui-ux-designer.md. File này mô tả công việc, liệt kê skill cần dùng và ghi quy trình các bước. Đây là chỗ chúng ta đóng gói cả công việc thành một file
    - Open a new session, call the agent theo tên. Cả session đó đóng vai UI/UX designer và làm việc theo file agent: đọc folder project, dùng từng skill, ghi kết quả ra file
    - Chạy thử trên project, để agent ghi kết quả vào file .md ở folder work, rồi đối chiếu với nguồn và chỉnh file agent
  - Each session is a workbench, một bàn làm việc. Bàn làm việc có folder project, các skill, các tool; agent ngồi vào bàn đó, làm theo file của nó và để kết quả lại trên bàn dưới dạng file. Đóng session thì agent không nhớ gì, nên mọi thứ cần nhớ phải nằm trong file.
  - Không cần viết tay: chúng ta nhờ công cụ AI viết file agent, rồi đọc lại và chạy thử.
  - File bên phải là ví dụ một agent. Phần đầu file ghi tên và mô tả: mô tả nói agent làm gì và dùng khi nào. Phần thân ghi vai, skill cần dùng, quy trình và nơi ghi kết quả. Nhiều công cụ dùng cấu trúc tương tự; ví dụ Claude Code đọc agent từ file markdown có phần đầu name và description, thân file là chỉ dẫn của agent. Định dạng, tên file, chỗ đặt file và các trường khác nhau theo công cụ, có công cụ không dùng markdown, nên kiểm tra tài liệu của công cụ chúng ta dùng. Tên skill và tên file là tên minh hoạ.
  - Cách gọi agent cũng tuỳ công cụ. Trong Claude Code, claude --agent ui-ux-designer mở cả session ở vai agent đó, còn @agent-ui-ux-designer gọi agent cho một việc. Gõ /tên thường dùng để gọi skill hoặc command chứ không phải agent, nên kiểm tra tài liệu công cụ trước khi dạy lớp một cú pháp.
  - Bước chạy thử là chỗ chúng ta kiểm tra: kết quả của từng skill phải đối chiếu được với nguồn, ví dụ insight của user research phải truy được về quote gốc.
  - Trong toolkit của khoá, Competitor Analysis là một skill theo cách này; card của nó ghi trạng thái bản nháp vì chưa thử với lớp thật. AGENTS.md không điều phối các agent, nó chỉ là quy tắc chung mà công cụ đọc mỗi lần mở folder; người điều phối vẫn là chúng ta.
  - Câu hỏi cho lớp: Nếu chúng ta có một agent UI/UX designer cho project của mình, nó cần những skill nào?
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
  - Slide trước dùng agent UI/UX designer làm ví dụ ngắn. Đây là một file agent thật của mình: agents/ui-designer.md. File thật dài hơn ví dụ, nhưng cấu trúc giống nhau.
  - Bên phải ảnh là cây folder. Folder agents/ có mỗi agent một file: design-qa-reviewer, handoff-reader, ui-designer, user-researcher, cùng một README. Cạnh đó là rules/, skills/, project/, toolkit/ và file AGENTS.md. Luật và skill nằm ở folder riêng, file agent chỉ trỏ tới.
  - Trong file:
    - Phần đầu là vai: UI designer làm việc cho chủ của một project; soạn nháp và đề xuất, chủ project quyết định
    - Before you start: bốn việc đọc trước. Đọc AGENTS.md và các file rules; đọc các file context như product-and-users, design-system-notes, accessibility-rules, glossary; đọc điều chủ project chỉ tới (quyết định, opportunity, flow, màn đã có) và nếu chưa có thì hỏi một màn hoặc một flow để thiết kế rồi dừng; không bao giờ đọc _personal/ hay work/sources/_raw-private/
    - What you do (one per request): mỗi request một việc, gồm soạn màn hình, liệt kê các state, viết copy, ghi chú accessibility, và đưa ra hai hoặc ba hướng để so sánh
  - Ba điểm cần nhớ: agent không làm hết trong một lượt mà làm một việc mỗi request, nên chúng ta kiểm tra được từng bước; luật nằm ở rules, nhắc lại Lesson 1.1; và có folder agent không được đọc, nên file confidential vẫn phải để ngoài folder, nhắc lại Data Safety.
  - Câu hỏi cho lớp: Agent của chúng ta cần đọc gì trước khi bắt đầu, và folder nào nó không được đọc?
- 🎨 Visual hint: Kicker, title và hai câu mô tả bên trái; ảnh chụp file agent và cây folder agents/ bên phải.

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
  - AI thường khuếch đại cách làm hiện tại, nên chúng ta stabilise the method first, then automate. Quy trình tốt có thể chạy nhanh hơn, còn quy trình chưa ổn thì tạo ra nhiều kết quả chưa ổn hơn, cũng trong thời gian ngắn hơn.
  - Báo cáo DORA 2025 ghi nhận throughput tăng nhưng độ bất ổn cũng tăng (khảo sát gần 5.000 người làm công nghệ, 2025). Số liệu này từ phát triển phần mềm, còn áp vào công việc làm product là suy luận của mình.
  - Ví dụ: chúng ta chưa có định nghĩa thế nào là thành công của 1 qui trình, rồi nhờ AI tạo mười hướng.
  - Kết quả là mười option cho workflow và không ai chọn được.
  - Nên hãy dành thời gian suy nghĩ quy trình làm product hiện tại của chúng ta như thế nào.
  - Cái nào cần manual, cái nào cần automate.
  - Nếu chúng ta đã có quy trình rồi thì nếu mà ở milestone nào bị lỗi lặp lại trên 3 lần thì hãy dừng lại, và chỉnh sửa workflow cho đến khi nó chạy thật sự đúng, rồi mới apply tiếp tục trong công việc của mình.
  - Câu hỏi cho lớp: Trong công việc của chúng ta, có bước nào chúng ta làm vì thói quen chứ không vì nó tạo giá trị?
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
  - Mình chiếu sơ đồ và đi qua từng phase, khoảng 40 giây mỗi phase. Mỗi agent có một instruction, một input riêng và một output ghi vào design memory.
  - Design memory là record dùng chung cho cả tám agent. Hôm nay nó chính là project folder và hub.
  - Chúng ta duyệt ở mỗi mũi tên REVIEW. Không agent nào duyệt thay, vì một agent duyệt cũng có thể sai.
  - Có hai vai mình không giao cho AI: người dùng thật, và người phía Product và Business.
  - Ví dụ ở Delivery App: desk research agent đọc review công khai, interview agent soạn guide, synthesis agent gom theme, framing agent soạn problem statement, prototype agent dựng màn hình onboarding.
  - Nói thật về hiện trạng: toolkit mới có skill cho agent 01 và 03. Sáu agent còn lại mới có template tài liệu, card dựng ở các buổi sau.
  - Đây là mô hình của khoá để chúng ta học cách chia vai, không phải kiến trúc bắt buộc, cũng chưa phải cách ngành đang làm đại trà. Hiệu quả của đội tám agent này chưa được kiểm chứng.
  - Tám agent cùng đọc và ghi vào một design memory chung. Design memory đó chính là hub đã học ở Lesson 1.1.
  - Biết đội AI cần gì rồi, nửa sau chúng ta tự dựng một skill và một agent.
  - Walkthrough cuối phần, chúng ta điểm lại:
  - - Mỗi agent giữ một vai và dùng skill để làm việc
  - - Quy trình đang dở thì sửa cho ổn rồi mới tự động hoá
  - Câu hỏi cho lớp: Agent đầu tiên bạn muốn có trong đội là vai nào?
- 🎨 Visual hint: Một sơ đồ ảnh lớn: tám agent chia bốn pha theo hai hình thoi, design memory ở đáy, mũi tên REVIEW giữa các pha.

---

### ACTIVITY · Build our AI team
- Title: Activity
- On-slide:
  - Build our AI team together: agents for each design stage, then the skills they need
- Speaker notes:
  - Nửa sau buổi, cả lớp cùng dựng một đội AI cho quy trình làm product, trên board Figma của lớp.
  - Board đã chia sẵn bốn giai đoạn: Discover, Define, Develop, Deliver. Chúng ta đi lần lượt: agent trước, skill sau, rồi mỗi bạn tự dựng một agent.
  - Không cần đúng ngay từ đầu. Agent nào trùng hay chưa rõ, chúng ta gộp hoặc bỏ khi bàn.
- 🎨 Visual hint: Nền tím, hình line-art trắng bốn agent cùng ghi vào một khối memory, chữ Activity lớn và một câu.

---

### PROCESS · Build our AI team
- Kicker: Practice · In class
- Title: Build our\n*AI team*
- On-slide:
  - Where we work: Figma board (agents and skills), batch-1 repo (skill and agent files)
  - 01 Brainstorm agents: Which agent supports each milestone?
  - 02 Brainstorm skills: List the skills each agent needs
  - 03 Set up the skills: Pick one agent; AI writes each SKILL.md
  - 04 Set up the agent: AI writes the agent file; you test it
  - 05 Pull, then push to batch-1: Add your skills and agent to the shared repo
- Links: [Figma board](https://www.figma.com/board/Mm9vghSGlC2a7a8OJmoeOV/Batch-1---AI-Design-Workflow?node-id=0-1&t=OGOInPWCINOjQtbF-1), [batch-1](https://github.com/vannguyen2910/batch-1)
- Speaker notes:
  - Bước 1, brainstorm agents: trên board Figma, mỗi giai đoạn có vài milestone. Cả lớp dán sticky note: milestone này agent nào hỗ trợ được? Nhắc lại slide đội AI: mỗi agent một vai, một input, một output.
  - Bước 2, brainstorm skills: với mỗi agent vừa chốt, list những skill nó cần.
  - Bước 3, set up the skills: mỗi bạn pick một agent, chọn skill đã từng làm tay, nhờ công cụ AI viết từng SKILL.md rồi đọc lại.
  - Bước 4, set up the agent: có skill rồi mới dựng agent, vì agent dùng lại skill. Mở session mới, gọi agent và chạy thử.
  - Bước 5, pull rồi push lên repo batch-1: pull trước, thêm file theo README của repo, commit và push. Đây là lần đầu chúng ta tập pull và push với một repo chung.
  - Repo này ai trong lớp cũng thấy, nên trong file skill và agent chỉ có cách làm, không có dữ liệu thật của project.
  - Cuối phần, mình lấy vài agent các bạn vừa push để demo một full flow trên repo batch-1.
- 🎨 Visual hint: Trái là title và khung "Where we work" có hai link; phải là năm dòng đánh số 01 đến 05, hiện từng dòng theo click.

---

### PRACTICE · Homework
- Kicker: Homework
- Title: Your own folder,\n*live*
- On-slide:
  - Push to Git and go live (Homework)
    - Create a repository for your project folder
    - Push the folder to it
    - Turn on GitHub Pages and share the link
- Speaker notes:
  - Về nhà, bạn làm với project folder của riêng mình, không phải repo batch-1: tạo repository, push folder lên, bật GitHub Pages rồi share link trong chat.
  - Cách làm giống slide publish ở Lesson 1.1. Chỉ push và bật trang live khi folder toàn dữ liệu giả; bạn nào làm project thật và không muốn công khai thì báo mentor.
- 🎨 Visual hint: Một card có icon, nhãn pill Homework, tiêu đề lớn và các dòng bắt đầu bằng chấm tím.

---

### Q&A · Q&A
- Kicker: Q&A
- Title: Q&A
- On-slide:
  - What would you like to ask about?
  - Today’s content
  - Career paths
  - The course
- Speaker notes:
  - Rồi đến các câu hỏi đã ghi trong chat suốt buổi; chọn câu được nhiều người quan tâm nhất trước
  - Câu nào cần số liệu hoặc cần nghĩ thêm: trả lời ngắn và hẹn trả lời bằng văn bản sau buổi
  - Nếu hỏi đáp kết thúc sớm: để học viên hỏi về hướng đi nghề nghiệp, và ai cần giúp cài công cụ AI thì ở lại làm cùng
  - Sau đó là bài về nhà: push lên Git và bật trang live
  - Câu hỏi cho lớp: Skill hay agent bạn vừa tạo còn vướng ở đâu?

---

### END · Takeaway
- Kicker: Takeaway
- Title: Go crazy with AI!
- On-slide:
  - Winnie Nguyen
- Speaker notes:
  - Mời đặt câu hỏi; ở lại với ai cần giúp về skill và agent

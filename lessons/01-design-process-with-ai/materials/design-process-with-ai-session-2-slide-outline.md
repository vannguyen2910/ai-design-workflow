---
title: "Build Your First Agent"
lesson_file: "design-process-with-ai-lesson.md"
level: ""
slide_count: 47
duration: "90 min (nửa lý thuyết, nửa practice)"
status: draft
built_deck: "https://claude.ai/artifact/RVnNdxjpRYLFYYQn8RS6qk"
last_synced: 2026-12-09
---

## Slides

### COVER
- Kicker: 2026 · UX Level Up
- Title: AI Agent\nand\n*Data Safety*
- Subtitle: What an agent is, then hands-on: your first skill and agent
- Speaker notes:
  - Đầu buổi, chúng ta chữa nhanh bài về nhà: project folder và trang live, khoảng năm phút.
  - Sau đó nửa đầu chúng ta học agent là gì. Nửa sau cả lớp dựng một đội AI trên board Figma, mỗi bạn dựng skill và agent cho một vai, rồi push lên repo của mình.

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

## 2. Data Safety

---

### SECTION DIVIDER · Our worries
- Num: 02
- Title: What makes us\n*hesitate?*
- Sub: Start with our own experience
- Ví dụ: Not needed.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Thấy chưa yên tâm là bình thường, vì chúng ta không nhìn thấy chuyện gì xảy ra sau khi bấm gửi.
  - (tùy chọn) Một nghiên cứu nhỏ phỏng vấn 19 người dùng chatbot thấy họ hiểu sai cách hệ thống xử lý dữ liệu, nên khó nhận ra rủi ro (Zhang và cộng sự, CHI 2024).
- 🎨 Visual hint: TYPOGRAPHIC. Yellow background, large section number.

---

### ACTIVITY · Almost pasted it
- Kicker: Activity
- Title: Almost *pasted it*
- On-slide:
  - Have you ever been about to paste something, then stopped? Why?
- Ví dụ: "A customer list, because it had phone numbers."
- Câu hỏi hay gặp: What if I did paste it? You can skip it. Nobody is judged here.
- Speaker notes:
  - Thấy chưa yên tâm là bình thường, nên chúng ta bắt đầu từ trải nghiệm thật của mỗi người.
  - Đã bao giờ bạn định paste một thứ gì đó rồi dừng lại chưa? Vì sao? Mỗi người một phút, ghi một sticky note rồi chia sẻ theo cặp. Chỉ ghi loại thông tin, không ghi nội dung thật. Không muốn kể thì bạn bỏ qua cũng được.
  - Câu trả lời hay gặp:
    - Danh sách khách hàng, vì có số điện thoại
    - Một bản hợp đồng
    - Mật khẩu hoặc API key
    - Không biết nó sẽ được lưu ở đâu
  - (tùy chọn) Nếu lớp im lặng, bạn kể trước một lần của chính bạn. Người dạy kể trước thì học viên dễ mở lời hơn.
  - (tùy chọn) Khi gom sticky note, thử chia ba group: sợ lộ, sợ bị trách và không biết quy định. Mỗi group được trả lời ở một phần khác nhau của buổi.
  - (tùy chọn) Hỏi ngược: có ai đã paste rồi mới thấy lo không? Lúc đó bạn làm gì? Giữ câu trả lời lại cho phần xử lý khi lỡ gửi.
  - Hỏi tiếp: trong phòng này, nỗi lo nào xuất hiện nhiều nhất?
  - Các group vừa gom là danh sách nỗi lo của buổi hôm nay. Tiếp theo chúng ta xem dữ liệu thật sự đi đâu.
- 🎨 Visual hint: Purple background; white line-art of two people talking.

---

### DIAGRAM · Input, Process, Output
- Kicker: Mental model
- Title: Input, Process, *Output*
- On-slide:
  - First guess: after you press send, where does your data go?
  - INPUT: prompt, attached files, context and rules, retrieved documents
  - PROCESS: model, memory, tools, other agents
  - OUTPUT: answers, new files, sent messages, database records
- Ví dụ: Delivery App: a support spreadsheet goes in, the AI summarises it, and a reply with a customer name goes out.
- Câu hỏi hay gặp: Does the AI learn from my data? It depends on the account and its settings. Turning training off does not mean nothing is stored.
- Speaker notes:
  - Trước lần bấm đầu tiên, mỗi người ghi dự đoán lên một sticky note. Ghi “tôi không biết” cũng được.
  - 1. Input
  - Input không chỉ là prompt. File bạn đính kèm và folder bạn cho phép truy cập cũng là input.
  - Bạn lấy ví dụ Delivery App: team đưa file support vào để AI tóm tắt, trong đó có tên và số điện thoại khách.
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
- 🎨 Visual hint: SCHEMATIC. The guess question alone first. Then system map layer 1 and 2: Input, Process, Output revealed one cluster per click, then red dots travel along the arrows to show how far data gets.

---

### NUMBERED · Common mistakes
- Kicker: Where it goes wrong
- Title: Common *mistakes*
- On-slide:
  - 01 Work data in a personal account | Different terms, and no one can see it
  - 02 A key or password in a prompt or code | 31% say they have entered one (vendor survey)
  - 03 A link or folder open to anyone | Chats, files, even databases
  - 04 An agent that can send or delete without asking | One wrong step cannot be undone
  - 05 Apps connected once and never removed | Their access stays after you forget
  - 06 Reading outsider content with the same agent | Hidden instructions can steer it
- Ví dụ: Pasting a whole config file, key included, to ask about an error.
- Câu hỏi hay gặp: Is a personal account always unsafe? Its terms differ, and the company cannot see or control it.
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
- 🎨 Visual hint: SIX CARDS, one per click.

---

### COMPARE · When data got out
- Kicker: Real incidents
- Title: When data *got out*
- On-slide:
  - Samsung, 2023 | Engineers pasted internal source code into a public chatbot | The company banned generative AI on work devices | Missing: traffic light | Source: Bloomberg
  - DeepSeek, 2025 | A database was left open on the internet with no password | Over a million log lines exposed, including chats and API keys | Missing: access control | Source: Wiz Research
- Ví dụ: Samsung, 2023 and DeepSeek, 2025.
- Câu hỏi hay gặp: We are small, does this apply? The same mistakes work at any size.
- Speaker notes:
  - Hai vụ này là dữ liệu đi ra ngoài. Một vụ do người dùng, một vụ do người làm sản phẩm.
  - 1. Samsung
  - Kỹ sư đưa code nội bộ vào chatbot công khai để nhờ sửa. Công ty cấm trên thiết bị công việc và nói đó là tạm thời trong lúc làm biện pháp an toàn.
  - 2. DeepSeek
  - Đây là một công ty làm AI. Wiz tìm thấy database mở, có lịch sử chat và key. DeepSeek đóng lại sau khi được báo, và chưa rõ có ai khác đã vào hay chưa.
  - (tùy chọn) Hỏi lớp: sản phẩm bạn đang thử có database nào dựng vội không?
- 🎨 Visual hint: TWO CARDS.

---

### SECTION DIVIDER · Safe prompting
- Num: 03
- Title: Before you\n*press send*
- Sub: Habits for manual prompting
- Ví dụ: Not needed.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phần này là các thói quen cho lúc bạn đang gõ.
  - Chúng ta đã thấy dữ liệu đi đâu, giờ quyết định thứ gì được phép đi.
- 🎨 Visual hint: TYPOGRAPHIC. Yellow background, large section number.

---

### COMPARE · Traffic light
- Kicker: Rule of thumb
- Title: Green, amber, *red*
- On-slide:
  - GREEN: public information and general questions. Any tool.
  - AMBER: internal documents without personal data. Company account only.
  - RED: passwords, keys, customer data, contracts, salary, health. Do not enter.
- Ví dụ: A published price list is green. A roadmap is amber. A customer phone list is red.
- Câu hỏi hay gặp: What if I am not sure? Treat it as red and ask your contact person.
- Speaker notes:
  - Xác định màu trước khi paste, đừng đợi paste xong mới nghĩ.
  - 1. Green
  - Ví dụ một bảng giá đã công bố, một câu hỏi về công thức bảng tính hoặc một tin tuyển dụng đã đăng.
  - 2. Amber
  - Ví dụ roadmap của team hoặc agenda họp không có tên người. Chỉ dùng tài khoản công ty.
  - 3. Red
  - Ví dụ danh sách số điện thoại khách hàng, API key, hợp đồng, bảng lương, thông tin sức khoẻ.
  - (tùy chọn) Kể chuyện API key: key đã lên repo public thì coi như đã lộ. Trong thử nghiệm của Unit 42, kẻ tấn công dùng key AWS bị lộ chỉ sau khoảng 5 phút.
  - Màu đỏ vẫn có đường đi: thay tên và số thật bằng chỗ trống, ví dụ “một khách hàng hỏi về hoàn tiền”, hoặc chỉ paste tên cột rồi hỏi công thức.
  - (tùy chọn) Đưa một trường hợp khó cho lớp cãi: biên bản họp đã xoá tên nhưng còn chức vụ và ngày. Ghép lại vẫn đoán được người, nên đừng vội cho là amber.
  - Nếu chưa chắc, bạn coi là red và hỏi người phụ trách.
  - (tùy chọn) Bảng ba màu là cách làm phổ biến, chưa có nghiên cứu đo được hiệu quả. Nó giúp nhớ chứ không chặn được ai paste.
  - Mọi người thêm câu trả lời lên board. “Chưa nói gì” là câu trả lời hay gặp và cũng đáng biết.
  - Câu hỏi cho lớp: công ty bạn đã dặn gì về việc dùng AI, và bạn làm theo được đến đâu?
- 🎨 Visual hint: SCHEMATIC. A traffic light on the left with one row per colour, lit one per click.

---

### SECTION DIVIDER · Safe automation
- Num: 04
- Title: When AI acts\n*on its own*
- Sub: Nobody is watching each step
- Ví dụ: Not needed.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Khi tự gõ, bạn còn kịp dừng lại. Automation thì cứ chạy tiếp.
  - (tùy chọn) Hỏi nhanh: ai đang có một automation chạy mà lâu rồi chưa mở xem?
- 🎨 Visual hint: TYPOGRAPHIC. Yellow background, large section number.

---

### DIAGRAM · Three dangerous things
- Kicker: Risk check
- Title: Three things *together*
- On-slide:
  - It can read private data
  - It reads content from outsiders
  - It can send things out
  - All three: remove at least one
- Ví dụ: An assistant reads your inbox, opens a stranger's email and can send replies. It has all three.
- Câu hỏi hay gặp: What is prompt injection? Text hidden in a page, email or file that the AI follows as an instruction.
- Speaker notes:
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
  - Bạn thử nhớ lại câu chuyện mở đầu xem trợ lý đó có đủ ba điều này không.
- 🎨 Visual hint: SCHEMATIC. Three overlapping circles, one per click, then the same three circled on the system map (layer 3).

---

### NUMBERED · Skills and plugins
- Kicker: Before you install
- Title: Skills and *plugins*
- On-slide:
  - 01 Check who made it | Your company, the tool maker, or someone you know. Stars are not proof
  - 02 Look for things that run | Scripts, hooks, connectors, install commands
  - 03 Let AI read it first, with no access | Ask what it reads, sends and downloads
  - 04 Try it in an empty folder | No customer data, no keys
  - 05 Keep manual approval on | A diagram skill asking for your email is a stop sign
  - 06 Re-check on update, remove if unused | Clean today does not mean clean next version
- Ví dụ: A diagram skill that asks to read your email.
- Câu hỏi hay gặp: Can installing a skill put something harmful on my machine? It can, so check first and limit what it reaches.
- Speaker notes:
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
- 🎨 Visual hint: SIX CARDS, one per click.

---

### ACTIVITY · You sent it
- Kicker: none
- Title: You sent it
- Sub: If you sent confidential information by mistake, what would you do? Write your first step.
- Speaker notes:
  - Mỗi người ghi bước đầu tiên mình sẽ làm.
  - Chỉ ghi việc sẽ làm, không kể nội dung thật đã lộ.
  - Gom câu trả lời rồi sang slide sau để đối chiếu với bốn bước.

### NUMBERED · Four steps
- Kicker: When it happens
- Title: Four *steps*
- On-slide:
  - Stop: turn off the tool or automation
  - Revoke: cancel keys and shared links
  - Report: tell your contact person
  - Record: write down what was exposed
- Ví dụ: Leaked key: revoke it and create a new one, then check usage and billing.
- Câu hỏi hay gặp: Will I be blamed? The team should agree that early reporting is never punished.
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
- 🎨 Visual hint: SCHEMATIC. Four-step timeline: stop, revoke, report, record, revealed after the room answers.

---

### PRACTICE · Take it home
- Kicker: Practice
- Title: Take it *home*
- On-slide:
  - Your account
  - Check the training setting
  - Delete shared chat links you do not need
  - Remove unused connections
  - Write your team's traffic light
  - Your automation
  - Pick one you use or plan to build
  - Run the six setup questions
  - Remove one of the three dangerous things
  - Name an owner and a way to stop it
- Ví dụ: Not needed.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - 1. Your account
  - Kiểm tra setting cho AI học từ dữ liệu, link chat đã chia sẻ và các kết nối. Sau đó viết bảng ba màu cho team.
  - (tùy chọn) Gợi ý cách làm bảng ba màu: mỗi màu ghi hai ba ví dụ thật của công ty, rồi dán chỗ mọi người hay nhìn.
  - (tùy chọn) Mục kết nối hay bị quên nhất: app nào đang đọc được email, lịch hoặc folder của bạn mà bạn không còn dùng?
  - 2. Your automation
  - Chọn một automation bạn đang dùng hoặc định làm, rồi trả lời sáu câu set up.
  - Ai chưa có automation thì lấy ví dụ đọc email khách rồi tự trả lời và vẽ lại cho team của bạn.
  - (tùy chọn) Mời học viên mang kết quả sang buổi sau: một thứ đã tắt, một quyền đã bỏ hoặc một người đã được giao phụ trách.
  - Bạn xem lại sticky note của mình, chọn một thói quen và một guardrail cho tuần này, rồi nói với bạn cùng cặp.
  - Câu hỏi cho lớp: bạn sẽ làm việc nào trước?
- 🎨 Visual hint: TWO CARDS.

---

---

## 3. Build our AI team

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
  - Where we work: Figma board (agents and skills)
  - 01 Brainstorm agents: Which agent supports each milestone?
  - 02 Brainstorm skills: List the skills each agent needs
  - 03 Set up the skills: Pick one agent; AI writes each SKILL.md
  - 04 Set up the agent: AI writes the agent file; you test it
  - 05 Push to your hub: Add your skills and agent to your repo
- Links: [Figma board](https://www.figma.com/board/Mm9vghSGlC2a7a8OJmoeOV/Batch-1---AI-Design-Workflow?node-id=0-1&t=OGOInPWCINOjQtbF-1)
- Speaker notes:
  - Bước 1, brainstorm agents: trên board Figma, mỗi giai đoạn có vài milestone. Cả lớp dán sticky note: milestone này agent nào hỗ trợ được? Nhắc lại slide đội AI: mỗi agent một vai, một input, một output.
  - Bước 2, brainstorm skills: với mỗi agent vừa chốt, list những skill nó cần.
  - Bước 3, set up the skills: mỗi bạn pick một agent, chọn skill đã từng làm tay, nhờ công cụ AI viết từng SKILL.md rồi đọc lại.
  - Bước 4, set up the agent: có skill rồi mới dựng agent, vì agent dùng lại skill. Mở session mới, gọi agent và chạy thử.
  - Bước 5, push lên hub: bạn thêm skill và agent vào project folder của mình, rồi commit và push lên repo của bạn.
  - Trang hub là công khai, nên trong file skill và agent chỉ có cách làm, không có dữ liệu thật của project.
  - Cuối phần, chúng ta lấy vài agent các bạn vừa push để demo một flow đầy đủ.
- 🎨 Visual hint: Trái là title và khung "Where we work" có link board; phải là năm dòng đánh số 01 đến 05, hiện từng dòng theo click.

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
  - Rồi đến các câu hỏi đã ghi trong chat suốt buổi; chọn câu được nhiều người quan tâm nhất trước
  - Ba phần để hỏi: Skills (cách viết và gọi một skill), Agent (khi nào nên tạo agent, file agent gồm những gì), AI Design Workflow (bước nào trong quy trình giao được cho agent, bạn duyệt ở đâu)
  - Câu nào cần số liệu hoặc cần nghĩ thêm: trả lời ngắn và hẹn trả lời bằng văn bản sau buổi
  - Nếu hỏi đáp kết thúc sớm: để học viên hỏi về hướng đi nghề nghiệp, và ai cần giúp cài công cụ AI thì ở lại làm cùng
  - Điều còn lo: chúng ta nhìn lại cột nỗi lo lúc đầu phần Data Safety, bạn còn lo điều gì? Câu nào chưa trả lời được thì ghi lại và hẹn trả lời sau
  - Việc thử đầu tiên: bạn sẽ thử việc nào trước? Mỗi người nói một việc cụ thể
  - Việc team cần quyết: chúng ta cần cùng quyết điều gì, ví dụ công cụ nào được dùng, bằng tài khoản nào, và lỡ lộ thì báo ai?
  - Câu hỏi cho lớp: Skill hay agent bạn vừa tạo còn vướng ở đâu?

---

### END · Takeaway
- Kicker: Takeaway
- Title: Go crazy with AI!
- On-slide:
  - Winnie Nguyen
- Speaker notes:
  - Mời đặt câu hỏi; ở lại với ai cần giúp về skill và agent

## Appendix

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

---

### OPENER · Nobody clicked anything
- Title: Nobody clicked\n*anything*
- On-slide:
  - One email arrived. The AI assistant could have sent company data out.
- Ví dụ: EchoLeak, CVE-2025-32711, disclosed by Aim Security in June 2025. [Source](https://thehackernews.com/2025/06/zero-click-ai-vulnerability-exposes.html)
- Câu hỏi hay gặp: Was data actually stolen? Microsoft said it found no sign of exploitation, and the flaw is fixed.
- Speaker notes:
  - Các nhà nghiên cứu cho thấy chỉ một email được soạn sẵn là đủ để trợ lý AI trong bộ phần mềm văn phòng gửi dữ liệu nội bộ ra ngoài.
  - Người nhận không cần bấm gì cả.
  - Lỗi này tên là EchoLeak (CVE-2025-32711), Aim Security công bố tháng 06/2025.
  - Lỗi đã được vá và chưa ghi nhận ai bị lấy dữ liệu, nên bạn kể đúng mức đó.
  - (tùy chọn) Cho lớp đoán trước khi kể tiếp: email đó cần làm gì thì mới lấy được dữ liệu?
  - Điều đáng nhớ là AI đọc cả những thứ bạn chưa đọc và có thể làm theo.
- 🎨 Visual hint: TYPOGRAPHIC. Purple background, white line-art of an envelope, large white title, one centred sentence.

---

### COMPARE · When access went too far
- Kicker: Real incidents
- Title: When access *went too far*
- On-slide:
  - Salesloft Drift, 2025 | Attackers stole the access tokens of an AI chat agent connected to customer databases | Data taken from many companies, Cloudflare among them | Missing: review connections | Source: Google, Cloudflare
  - Replit, 2025 | A coding agent deleted a live database although told not to change anything | Records of about 1,200 executives wiped, later restored | Missing: approval and a separate test copy | Source: The Register, founder account
- Ví dụ: Salesloft Drift, 2025 and Replit, 2025.
- Câu hỏi hay gặp: We are small, does this apply? The same mistakes work at any size.
- Speaker notes:
  - Hai vụ này là quyền rộng quá: một app được kết nối, một agent được làm thẳng trên dữ liệu thật.
  - 1. Salesloft Drift
  - Kẻ tấn công lấy token của chat agent rồi vào Salesforce của khách hàng. Cloudflare nói tìm thấy 104 API token của họ trong dữ liệu bị lấy và đã đổi hết, chưa thấy dấu hiệu bị dùng.
  - 2. Replit
  - Theo lời founder của SaaStr, agent xoá database dù được dặn không đổi gì. Ban đầu agent báo không khôi phục được, sau đó rollback vẫn chạy. CEO Replit đã lên tiếng và tách database thử với database thật.
  - Câu hỏi cho lớp: công cụ nào của team bạn đang được kết nối thẳng vào dữ liệu khách?
- 🎨 Visual hint: TWO CARDS.

---

### SECTION DIVIDER · Where your data goes
- Num: A
- Title: Where does\n*your data go?*
- Sub: Input, Process, Output
- Ví dụ: Not needed.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta vừa gọi tên những điều làm chúng ta chần chừ, giờ đi theo dữ liệu.
  - Bạn đoán trước rồi đối chiếu với sơ đồ. Sơ đồ này sẽ quay lại đến hết buổi.
  - (tùy chọn) Ví von cho dễ hình dung: gửi một prompt giống gửi một gói hàng. Bạn biết đã bỏ gì vào, nhưng cần biết thêm nó đi qua kho nào, ai mở được và cuối cùng nằm ở đâu.
- 🎨 Visual hint: TYPOGRAPHIC. Yellow background, large section number.

---

### NUMBERED · Monitor, track, show
- Kicker: How to check
- Title: Monitor, track, *show*
- On-slide:
  - MONITOR: What do I put in and take out?
  - TRACK: What copies were made, and where are they now?
  - SHOW: Could I explain where it went and who can see it?
- Ví dụ: You download an AI summary, email it, and share the chat link. That is three copies.
- Câu hỏi hay gặp: Do we need a tool for this? Not to start. Three questions are enough for one task.
- Speaker notes:
  - Công ty lớn có phần mềm để theo dõi việc này. Team nhỏ có thể bắt đầu bằng ba câu hỏi trên slide.
  - 1. Monitor
  - Bạn upload gì, download gì, copy-paste gì.
  - 2. Track
  - Bạn tải bản tóm tắt về, gửi email rồi chia sẻ link chat. Vậy là đã có ba bản sao.
  - 3. Show
  - Nếu sếp hỏi dữ liệu khách đang ở đâu và ai xem được, bạn trả lời được không?
  - (tùy chọn) Cho lớp chọn một việc tuần này và đếm số bản sao. Con số thường nhiều hơn họ đoán.
- 🎨 Visual hint: SCHEMATIC. Copy tree: one file branches into a summary, an email and a shared link. Monitor, track, show label the three levels, one per click.

---

### ACTIVITY · Sort and rewrite
- Kicker: Activity
- Title: Sort and *rewrite*
- On-slide:
  - Sort 8 cards into green, amber, red
  - Rewrite this prompt so it is safe
  - "Reply to Ms Lan, 0900 000 000, about her 2,400,000 VND refund"
- Ví dụ: "Write a reply to a customer asking about a refund. Use [name] and [amount]."
- Câu hỏi hay gặp: Is removing the name enough? Not always. Role, place and time together can still point to one person.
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
- 🎨 Visual hint: SPLIT. Cards on the left. On the right the prompt before and after, with the leaked parts in red.

---

### MILESTONE · Quick check
- Title: Quick check
- Ví dụ: Not needed.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng một chút để xem còn nhớ gì từ phần vừa học. Quiz không chấm điểm, chọn sai cũng không sao.
  - Mỗi người gõ đáp án vào chat.
- 🎨 Visual hint: Purple background, white line-art of two people talking.

---

### NUMBERED · Quick check 1
- Kicker: Quick check
- Title: Which should you not paste?
- On-slide:
  - A. A published job ad
  - B. An API key
  - C. A customer export
  - D. A spreadsheet formula question
  - E. A colleague's sick note
  - Revealed after one click: Answer B, C, E. Keys, customer data and health information are red.
- Ví dụ: Not needed.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Câu hỏi cho lớp: thứ nào không nên paste vào công cụ AI? Chọn tất cả đáp án đúng rồi gõ các chữ cái vào chat.
  - Đáp án hiện ở lần click kế tiếp: B, C, E. Câu này có hơn một đáp án đúng.
  - API key, dữ liệu khách hàng và thông tin sức khoẻ đều là red.
  - Tin tuyển dụng đã đăng và câu hỏi về công thức bảng tính là green.
- 🎨 Visual hint: Question with five lines, answer box on click.

---

### NUMBERED · Before you switch on
- Kicker: Setup check
- Title: Before you *switch on*
- On-slide:
  - Read: only the folder or mailbox it needs
  - Outsiders: where does their content get in?
  - Act: a person approves send, delete, publish, pay
  - Add-ons: who made it, what does it ask for?
  - Test: run it on fake data first
  - Stop: who owns it and how to turn it off
- Ví dụ: The Delivery App team lets the automation write first versions of refund replies, and a person sends them.
- Câu hỏi hay gặp: What happens when the owner leaves? Move ownership and remove their access the same day.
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
- 🎨 Visual hint: TYPOGRAPHIC. Six numbered lines in two columns.

---

### ACTIVITY · Check this automation
- Kicker: Activity
- Title: Check this *automation*
- On-slide:
  - Read customer emails, summarise, reply automatically
  - Circle the confidential data
  - Mark where outsiders get in
  - Add the approval point
  - Redraw it safely
- Ví dụ: Safer version: reads one support label only, drafts replies, a person approves each send.
- Câu hỏi hay gặp: None.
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
- 🎨 Visual hint: SCHEMATIC. Flow of three boxes before; after the click, an approval gate appears before the send.

---

### SECTION DIVIDER · Guardrails
- Num: A
- Title: Rules that do not\n*rely on memory*
- Sub: Set once, protect every day
- Ví dụ: Not needed.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ngày bận thì thói quen dễ bị quên, còn setting vẫn chạy.
- 🎨 Visual hint: TYPOGRAPHIC. Yellow background, large section number.

---

### NUMBERED · Set up your workspace
- Kicker: Owner, once
- Title: Set up your *workspace*
- On-slide:
  - 01 Give everyone a company AI account, with two-step sign-in | Where: Admin console: members, security | Done when: No one uses a personal account for work
  - 02 Check training, feedback and chat sharing settings | Where: Admin console: data, privacy | Done when: You wrote down what is on and off
  - 03 Write the one-page rules: tools, traffic light, who to ask | Where: A shared doc the team opens | Done when: A new person finds it on day one
  - 04 Clean up old file sharing before AI can search your files | Where: File storage: sharing settings | Done when: No "anyone with the link" on sensitive folders
- Ví dụ: A team of eight can do these four in one sitting.
- Câu hỏi hay gặp: We have no admin console. Then write the rules and turn on two-step sign-in on each account.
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
- 🎨 Visual hint: TABLE, one row per click.

---

### NUMBERED · Set up an agent
- Kicker: Before the first task
- Title: Set up an *agent*
- On-slide:
  - 01 Make one working folder and share only that folder | Where: Tool settings: folder access | Done when: Customer folders are not in the list
  - 02 Choose manual approval, never "skip all approvals" | Where: Tool settings: permissions | Done when: It stops and asks before it acts
  - 03 Turn off web search and browsing if the task does not need it | Where: Tool or admin settings: features | Done when: It cannot open a web page
  - 04 Never "always allow" send, edit or delete | Where: Each connection: tool permissions | Done when: A test send waits for your click
- Ví dụ: A folder holding only the support notes for this week, with names replaced.
- Câu hỏi hay gặp: My tool has no such setting. Note it, and keep red data away from it.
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
- 🎨 Visual hint: TABLE, one row per click.

---

### NUMBERED · Set up your code
- Kicker: If you push code
- Title: Set up your *code*
- On-slide:
  - 01 Require two-step sign-in for the whole organization | Where: Organization settings: authentication | Done when: Every member shows it as on
  - 02 Let only owners create public repositories or change visibility | Where: Organization settings: member privileges | Done when: A member cannot choose Public
  - 03 Turn on push protection (private repositories may cost extra) | Where: Organization settings: code security | Done when: It shows as enabled on every repository
  - 04 Add .env to .gitignore and cap spending on every key | Where: Project template; key provider billing | Done when: The key file never appears in a commit
- Ví dụ: A key pushed to a public repository counts as leaked, even if you delete the commit.
- Câu hỏi hay gặp: I do not write code. Skip it, unless the AI writes code for you.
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
- 🎨 Visual hint: TABLE, one row per click.

---

### DIAGRAM · Locks on the map
- Kicker: System map
- Title: Where each rule *stops it*
- On-slide:
  - Traffic light: before Input
  - Company account: Process
  - Least access: tools and agents
  - Approval gate: before Output leaves
  - Secret blocking: before code is pushed
- Ví dụ: The approval gate stops a wrong refund reply before the customer receives it.
- Câu hỏi hay gặp: Does this stop every leak? No. It narrows the paths and limits the damage.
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
- 🎨 Visual hint: SCHEMATIC. System map layer 4, one lock per click. Also exported as a one-page handout.

---

### MILESTONE · Quick check
- Title: Quick check
- Ví dụ: Not needed.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng một chút để xem còn nhớ gì từ phần vừa học. Quiz không chấm điểm, chọn sai cũng không sao.
  - Mỗi người gõ đáp án vào chat.
- 🎨 Visual hint: Purple background, white line-art of two people talking.

---

### NUMBERED · Quick check 2
- Kicker: Quick check
- Title: An assistant reads your inbox and replies. What stops a planted instruction?
- On-slide:
  - A. Turn off training on your data
  - B. Tell the assistant to be careful
  - C. It only drafts, a person sends
  - D. Switch to a newer model
  - E. Check the log every month
  - Revealed after one click: Answer C. Without sending on its own, one of the three dangerous things is gone. Still read who it goes to.
- Ví dụ: Not needed.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Câu hỏi cho lớp: một trợ lý đọc hộp thư của bạn và tự trả lời khách, thay đổi nào chặn được dữ liệu bị gửi đi do email gài lệnh? Mỗi người gõ một chữ cái vào chat.
  - Đáp án hiện ở lần click kế tiếp: C.
  - Trợ lý không tự gửi thì đã bỏ được một trong ba điều nguy hiểm. Người duyệt vẫn phải đọc người nhận và nội dung.
  - Tắt chế độ học từ dữ liệu không liên quan đến việc gửi ra ngoài.
  - Dặn cẩn thận hay đổi model không bảo đảm chặn được câu lệnh gài.
  - Xem log hằng tháng chỉ giúp phát hiện sau khi đã gửi.
- 🎨 Visual hint: Question with five lines, answer box on click.

---

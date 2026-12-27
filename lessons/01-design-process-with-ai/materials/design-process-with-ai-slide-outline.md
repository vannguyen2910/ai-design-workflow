---
title: "Set Up Your AI Workspace"
lesson_file: "design-process-with-ai-lesson.md"
level: ""
slide_count: 86
duration: "90 min"
status: draft
built_deck: ""
last_synced: 2026-12-27
---

## Session metadata

| Field | Value |
|---|---|
| Program | AI Design Workflow |
| Track / session | Buổi 1 (tuần 1) của series: Lesson 1, một buổi 90 phút, online, 7 đến 8 người (designer, PO, PM). Trước Lesson 2 (Chủ nhật), học viên dựng project folder ở nhà |
| Stage | Foundation |
| Prior session | Không có (mở đầu series) |
| Next session | Lesson 2: AI Agent (`ai-agent-slide-outline.md`) |
| Timing note | Outline sắp xếp lại 2026-11-21 theo thứ tự phụ thuộc: file/folder/rules, skills/connector, agent, hub, GitHub. Data Safety tách thành bài riêng (2026-12-07). Luồng chính có 60 slide; deck thật trên Slides đã sắp xếp lại theo thứ tự này, phần ảnh GitHub Pages dùng ảnh từ thư mục assets của Lesson 5. Ngày 2026-11-25, mục UI/UX (số liệu, hướng nghề, hướng tiếp cận brief, “trông đã xong”) chuyển sang intro (`program-intro-slide-outline.md`), còn Context and grounding và Hallucination đứng đầu mục 1 (File, folder và rules). Ngày 2026-12-02, slide Hallucination chuyển sang Lesson 0 (sau slide `context-2`); bản ở Lesson 1 ẩn trong Appendix; thời lượng giảm tương ứng, chưa ước lại |
| Running example | App giao đồ ăn (project mẫu hư cấu cho phần demo); học viên áp dụng các bước vào một project cụ thể |

---

## Slides

---

### COVER
- Year: 2026 · UX Level Up
- Stage: Foundation
- Kicker: 2026 · UX Level Up
- Title: Set Up\nYour AI\n*Workspace*
- Subtitle: Use AI across the four design stages, with a workspace you build yourself
- Author: AI Design Workflow
- Credentials:
  - Senior Product Designer
  - Master of UX & Service Design
  - Product Design Instructor
- Right panel photo: Ảnh thật góc bàn làm việc trong phòng tối: màn hình lớn và laptop, đèn bàn ánh sáng ấm, rèm cửa bên trái; gần gũi, không mang hơi hướng công nghệ viễn tưởng
- Ví dụ: Không cần. Slide chào và giới thiệu buổi.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chào các bạn. Hôm nay chúng ta set up chỗ làm việc với AI, do chính bạn dựng, dùng được qua cả bốn giai đoạn thiết kế.
- 🎨 Visual hint: Cover hai cột: trái là năm và nhãn Foundation, title ba dòng với dòng cuối màu tím, subtitle; phải là ảnh thật kẹp giấy xếp thành mũi tên trên nền vàng.

---

### AGENDA · Agenda
- Kicker: Agenda
- Title: What’s in\n*today*
- On-slide:
  - 01
  - Files, folders and rules
  - 02
  - Skills and connectors
  - 03
  - One shared brain (Knowledge Hub)
  - 04
  - GitHub for product people
- Ví dụ: Không cần. Slide nêu bốn phần của buổi học.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Buổi hôm nay có bốn phần: folder, file và rules, rồi skill và connector, một shared brain, và GitHub.
  - Agent chúng ta để sang buổi Chủ nhật.
  - Câu hỏi bạn cứ ghi vào chat, cuối buổi chúng ta trả lời.
- 🎨 Visual hint: Agenda hai cột: trái là title hai dòng, phải là bốn hàng đánh số 01 đến 04 có đường kẻ ngăn.

---

## 1. File, folder và rules

---

### SECTION DIVIDER · Files, folders and rules
- Num: 01
- Title: Files, folders\n*and rules*
- Sub: The foundation AI works from
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước hết chúng ta xem AI làm việc trong đâu: context window, và vì sao chỉ chat thôi thì chưa đủ.
  - Sau đó là project folder trên máy và GitHub, chỗ giữ folder đó trên mạng.
  - Tiếp theo là markdown và HTML, hai loại file nằm trong folder, rồi rules là file AI tự đọc khi mở folder.
  - Skill, agent và hub ở các phần sau đều là file nằm trong folder và làm việc theo rules, nên đây là the foundation AI works from.
  - Câu hỏi cho lớp: Mọi người đã nghe tới context window hay file rules cho AI chưa?
  - Câu hỏi cho lớp: Theo bạn, AI cần đọc gì để hiểu project của bạn?
  - Câu hỏi cho lớp: Hiện giờ tài liệu project của bạn đang nằm ở đâu?
- 🎨 Visual hint: Nền vàng, số phần rất lớn ở góc trên trái, title ở giữa, dòng mono nhỏ bên dưới.

---

### DIAGRAM · Context and grounding
- Kicker: AI’s limits
- Title: Context window
- On-slide:
  - context window
  - your messages
  - files and images
  - AI’s replies
  - AI’s reasoning
  - tool results
  - rules and skills
  - Everything is measured in tokens, and the space is limited.
  - Ảnh: Context panel showing the context window 90% full, broken down by category such as messages, tools and skills
- Ví dụ: Yêu cầu AI chỉ trả lời từ 20 review đã đưa, không dùng kiến thức ngoài; project card là context.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Context window là bộ nhớ làm việc của AI. Mọi thứ bạn gửi vào và mọi thứ AI viết ra đều nằm trong đó.
  - Nó được đo bằng token, tức những mẩu chữ nhỏ, có thể là một từ hoặc một phần của từ. Token giống tiền của AI, nên prompt dài chưa chắc đã tốt.
  - Trong đó có tin nhắn, file và ảnh bạn gửi, câu trả lời của AI, phần AI suy nghĩ, kết quả từ tool, cùng rules và skill.
  - Khi trả lời, AI dựa vào những gì đang có trong này.
  - Chỗ chứa có giới hạn. Tài liệu dài và lộn xộn thì chi tiết bị mờ đi hoặc không được dùng đến.
  - Ảnh bên phải là context window của một session thật, đã đầy khoảng 90%. Phần bạn gõ vào chỉ là một mảng trong đó.

  > Trong hình này, phần nào bạn có thể bớt đi?
- 🎨 Visual hint: Bên trái là khung context chứa sáu ô (instruction, text đã dán, file đính kèm, tin nhắn trước, project card, ghi chú), bên phải ba ô tài liệu nét đứt; một câu mô tả ở bên phải.

---

### NUMBERED · Why chat alone is not enough
- Kicker: The gap
- Title: Why chat alone is not enough
- On-slide:
  - Fills up
  - The longer the session, the more old detail gets blurred or summarized.
  - Starts empty
  - A new chat starts without this one. You paste the brief and rules again.
  - Stays in one place
  - Teammates and other AI tools usually can’t see it, or what changed.
  - Keep what matters in files, and give AI only what this step needs.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta vừa thấy mọi thứ trong session đều chiếm chỗ trong context window. Vậy nếu chỉ làm việc trong chat thì vướng ở đâu?
  - Hình dung bạn đang thiết kế một app trong một đoạn chat dài. Bạn đã dán brief, ghi chú phỏng vấn, rồi bàn đi bàn lại một màn hình.
  - 1. Fills up
    - Context window có giới hạn. Chat càng dài, chi tiết ở đầu càng dễ mờ đi hoặc bị tóm tắt lại.
    - Ví dụ đầu buổi bạn dặn “người dùng chính là người lớn tuổi”. Vài chục tin nhắn sau, AI có thể gợi ý như thể chưa nghe câu đó.
    - Dấu hiệu dễ nhận ra là AI hỏi lại điều đã nói, hoặc làm sai một yêu cầu đã dặn.
  - 2. Starts empty
    - Mở chat mới thì AI không có đoạn chat cũ. Một vài công cụ có tính năng memory, nhưng bạn không nên trông vào đó cho những thứ phải đúng.
    - Bạn lại phải dán brief, rules và ghi chú. Mỗi lần dán thường thiếu một chút, nên kết quả mỗi chat một khác.
  - 3. Stays in one place
    - Đoạn chat nằm trong tài khoản của bạn. Đồng đội và công cụ AI khác thường không đọc được.
    - Bạn PM muốn biết vì sao bỏ một bước trong flow thì phải đi hỏi bạn. Chat cũng không cho biết bản nào mới nhất và ai đã đổi gì.
    - Dòng cuối slide là cách xử lý: thứ cần giữ thì ghi vào file, và mỗi bước chỉ đưa AI phần bước đó cần.
    - Với project này, đó là một file brief, một file ghi chú research và một file ghi các quyết định. Khi sửa một màn hình, bạn chỉ cần bảo AI đọc brief và các quyết định về màn hình đó.
    - Chat vẫn là chỗ để bàn và thử ý. Kết quả đáng giữ thì lưu ra ngoài chat.
    - Mấy file đó cần một chỗ ở, nên chúng ta bắt đầu với project folder trên máy.

  > Tuần này bạn đã phải dán lại thông tin nào vào một chat mới?

---

### NUMBERED · Project folder
- Kicker: Definition
- Title: What is a root local folder?
- On-slide:
  - WHAT
  - The top-level directory on your computer that sets a project’s boundary
  - The working scope you give your AI tool
  - Holds persistent context: context/, work/, learnings/, README.md
  - WHY
  - Externalised memory: knowledge lives in files, outside the context window
  - AI searches and reads the files a task needs, not only pasted snippets
  - One source of truth across sessions and tools
  - WHEN
  - From day one of any work that spans more than one session
  - Skip it for one-off tasks or quick questions
- Ví dụ: Delivery App: một folder có review và brief (context), file tổng hợp (work), ghi chú đã học (learnings) và README.md.
- Câu hỏi hay gặp: "Phải sắp xếp folder đúng một kiểu không?" Trả lời: không. Bạn tự sắp xếp theo cách làm việc của mình; layout của khoá chỉ để tham khảo.
- Speaker notes:
  - Folder trả lời hai vướng mắc đầu: context window đầy thì thông tin vẫn còn trong file, mở chat mới cũng không phải dán lại.
  - 1. WHAT
    - The top-level directory là folder cấp cao nhất của project, mọi thứ thuộc project nằm bên trong.
    - Đó cũng là working scope, phạm vi bạn giao cho công cụ AI khi mở nó trong folder này. Quyền truy cập cụ thể tuỳ công cụ và cài đặt.
    - Persistent context gồm context, work, learnings và README.md. README là file mở đầu, trả lời “đây là gì, bắt đầu từ đâu”. Dạng file .md lát nữa chúng ta xem.
  - 2. WHY
    - Externalised memory nghĩa là trí nhớ được đặt ra ngoài, trong file, thay vì chỉ nằm trong context window.
    - AI tìm và đọc file mà việc đó cần. Nó không tự đọc hết mọi thứ, nên bạn vẫn chỉ cho nó nên bắt đầu từ đâu.
    - One source of truth: phiên khác hay công cụ khác đều đọc cùng một chỗ.
  - 3. WHEN
    - Bạn dựng folder từ ngày đầu của việc nào kéo dài hơn một phiên. Việc làm một lần hay hỏi nhanh thì không cần.
    - Đặt folder trên máy, đừng đặt trong Google Drive, iCloud, OneDrive hay Dropbox, vì đồng bộ có thể làm hỏng file khi AI đang ghi.

  > Hiện giờ tài liệu project của bạn đang nằm rải ở đâu?
- 🎨 Visual hint: SCHEMATIC. Template Method: ba cột What, Why, When dưới title, nhãn tím đậm; icon line-art cây folder ở góc phải trên.

---

### EXAMPLE · A real project folder
- Slide: `ex-folder`
- Title: A real project folder
- On-slide:
  - Example
  - Ảnh: A workspace template folder open in a file browser, showing its subfolders and files
- Speaker notes:
  - Đây là một project folder thật, dựng từ workspace template.
  - Bạn nhìn tên folder và file là đoán được cái gì nằm đâu.
  - AI cũng dựa vào tên để tìm đúng file, nên đặt tên rõ ngay từ đầu.

---

### DIAGRAM · What GitHub is
- Kicker: Definition
- Title: *GitHub*: what is it?
- On-slide:
  - What
  - A website that stores your project folder online
  - Keeps a history of every change
  - Why
  - Many people and AI tools work on the same copy
  - A place to review, comment and set permissions
  - Analogy
  - Like Google Drive with Version history
  - For a whole project folder, not just one file
- Ví dụ: Google Drive có Version history; GitHub giống Drive dành cho cả folder project. Hỏi lớp: bạn từng có file "final_v3_that_final" chưa?
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Folder trên máy giải quyết được chuyện phải dán lại, nhưng nó vẫn chỉ nằm trên máy bạn. GitHub trả lời câu hỏi làm sao chia sẻ folder đó và giữ lịch sử.
  - Có hai tên dễ lẫn. Git là công cụ ghi lịch sử chạy trên máy, còn GitHub là website lưu folder cùng lịch sử đó trên mạng.
  - 1. What
    - GitHub là website lưu project folder của bạn trên mạng, kèm lịch sử mọi thay đổi.
    - Mỗi lần lưu một phiên bản gọi là một commit, kèm một lời nhắn ngắn như “đổi thứ tự các bước checkout”.
    - Mở lịch sử ra là thấy ai đổi gì, lúc nào, và lời nhắn cho biết lý do.
  - 2. Why
    - Nhiều người và nhiều công cụ AI cùng làm trên một bản. Không còn chuyện gửi qua gửi lại file “brief_final_v3”.
    - AI sửa file rất nhanh và đôi khi sửa hỏng. Nếu đã commit trước đó, bạn quay về được.
    - Có chỗ để review và comment trước khi đưa thay đổi vào bản chính. Bạn cũng set được ai chỉ xem, ai được sửa.
  - 3. Analogy
    - Nghĩ đến Google Drive có Version history, nhưng áp dụng cho cả project folder. Một commit ghi lại trạng thái của cả folder, còn Drive xem lịch sử theo từng file.
    - Ví dụ này không đúng hoàn toàn. GitHub không tự lưu từng ký tự như Google Docs, lịch sử chỉ có khi bạn chủ động lưu một phiên bản.
    - Drive vẫn dùng tốt để đọc và chia sẻ tài liệu. Chúng ta dùng GitHub cho project mà AI cùng đọc và sửa.
    - Ban đầu bạn chưa cần nhớ lệnh nào. Bạn có thể nhờ công cụ AI thao tác, miễn là bạn hiểu đang lưu cái gì và đưa lên đâu.

  > Lần gần nhất bạn cần quay lại một phiên bản cũ của tài liệu là khi nào?
- 🎨 Visual hint: Ba card: What và Why nền trắng, Ẩn dụ nền tối; mỗi card có icon, tiêu đề và hai dòng.

---

### EXAMPLE · A repository on GitHub
- Kicker: Definition
- Title: What is a repository?
- On-slide:
  - A project folder on GitHub
  - The files, plus the revision history of each one
  - Who can see it
  - Public: anyone. Private: you and the people you give access
  - Where to start
  - Read the README, then the folders and files
  - Ảnh: GitHub page of a template repository with its folders, files and README
- Speaker notes:
  - Trên GitHub, mỗi project folder được gọi là một repository, gọi tắt là repo. Đây là đơn vị cơ bản nhất, nên chúng ta xem kỹ một repo trông ra sao.
  - 1. A project folder on GitHub
    - Repo chứa folder và file của project, kèm lịch sử sửa của từng file.
    - Nhìn ảnh, bạn thấy danh sách folder và file giống trên máy. Cạnh đó là lời nhắn của lần thay đổi gần nhất.
    - Repo của một project thiết kế có thể có folder context cho brief và research, folder work cho bài đang làm, và file README.
    - Repo cũng là chỗ trao đổi công việc. Issue dùng để ghi một việc hoặc một lỗi cần xử lý. Pull request dùng để đề nghị đưa một thay đổi vào bản chính sau khi có người xem.
  - 2. Who can see it
    - Public nghĩa là ai trên internet cũng xem được. Người xem không tự sửa được, vì quyền sửa vẫn phải được cấp.
    - Private nghĩa là chỉ bạn và người được mời. Trong tổ chức, một số thành viên có thể thấy theo quyền mà tổ chức đặt.
    - Research có thông tin người dùng, số liệu nội bộ hay tài liệu của công ty thì không để Public. Phân vân thì chọn Private, và hỏi công ty có cho đưa lên GitHub không.
  - 3. Where to start
    - Mở một repo lạ, bạn đọc README trước. File này cho biết repo làm gì và bắt đầu từ đâu.
    - Sau đó bạn lướt tên folder và file để biết thứ gì nằm đâu. Bạn không cần đọc hết, và không cần biết code mới đọc được README.
    - Bạn cũng có thể đưa repo cho công cụ AI và hỏi “repo này làm gì, tôi nên đọc file nào trước”, rồi mở đúng những file đó để kiểm tra.

---

### ACTIVITY · Why GitHub, not Drive
- Slide: `activity-github`
- Title: Activity
- On-slide:
  - Why not just use Google Drive or another cloud tool for the project folder? Why GitHub?
  - History you control
  - Each commit saves the whole folder with a note, so you can go back if AI breaks something
  - Review before it counts
  - Try changes on a separate copy and check them before they reach the main version
  - One place, ready to publish
  - AI tools work on the same repo, and GitHub Pages can turn it into a live site
  - Drive is still fine for reading and sharing documents. GitHub is this course’s choice.
- Speaker notes:
  - Trước khi xem đáp án, bạn thử trả lời: sao không dùng Google Drive hay một cloud tool khác cho project folder?
  - 1. History you control
    - Mỗi commit lưu cả folder kèm lời nhắn, AI sửa hỏng thì bạn quay về bản trước. Drive cũng có version history nhưng theo từng file.
  - 2. Review before it counts
    - Bạn thử thay đổi trên một bản riêng, xem xong mới đưa vào bản chính.
  - 3. One place, ready to publish
    - Nhiều công cụ AI, Cursor hay Claude, cùng làm trên một repo.
    - GitHub Pages biến repo thành trang web. Bản miễn phí chỉ chạy với repo Public.
    - Folder đã có chỗ ở. Vậy bên trong nên là loại file gì? Nhiều file ở đây không phải Word hay PDF như chúng ta quen dùng.
- 🎨 Visual hint: Nền tím, line-art hai người nói chuyện, title Activity và câu hỏi ở giữa; ba card trắng đáp án và một dòng chốt hiện lần lượt theo click.

---

### DIAGRAM · Markdown file
- Kicker: Definition
- Title: File *markdown* (.md)
- On-slide:
  - What
  - Plain text that people and AI can both read
  - Our shared language with AI
  - Why
  - Lighter than PDF or Word, so fewer tokens
  - Editable in any tool
  - Git can track changes to markdown files
  - Every AI tool can read it
  - Use cases
  - Rules file (AGENTS.md, CLAUDE.md)
  - SKILL.md
  - Research and interview notes
  - Product docs, PRDs, briefs
  - AI output
- Ví dụ: Ghi chú research, interview notes, rules file như AGENTS.md, SKILL.md, tài liệu product.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trong repo vừa xem, nhiều file có đuôi .md. Đó là markdown, loại file chúng ta sẽ gặp nhiều nhất khi làm với AI. Vậy markdown là gì?
  - 1. What
    - Markdown là plain text, tức chữ thuần, được lưu trong file đuôi .md. README.md lúc nãy là một file như vậy.
    - Plain text that people and AI can both read: bạn mở ra là đọc được, và AI đọc đúng nội dung đó.
    - Our shared language with AI: brief và ghi chú bạn đưa cho AI, cũng như kết quả AI viết lại cho bạn, đều có thể nằm trong loại file này.
    - Ví dụ file brief của một project ghi người dùng là ai và họ đang gặp vấn đề gì. Bạn, đồng đội và công cụ AI cùng đọc một file đó.
  - 2. Why
    - Lighter than PDF or Word: file markdown gần như chỉ có nội dung chữ, nên thường tốn ít token hơn khi đưa cho AI.
    - Editable in any tool: bạn sửa bằng app ghi chú hay ngay trên GitHub, không phụ thuộc một phần mềm.
    - Git can track changes: bạn thấy được câu nào trong brief vừa bị đổi.
    - Dòng cuối nói công cụ nào cũng đọc được. Bạn đổi sang công cụ khác thì file vẫn dùng lại được.
  - 3. Use cases
    - Rules file như AGENTS.md hay CLAUDE.md ghi quy tắc để AI đọc đầu mỗi session. SKILL.md ghi cách làm một loại việc. Hai thứ này chúng ta sẽ học ở phần sau.
    - Research and interview notes: ví dụ mỗi buổi phỏng vấn người dùng là một file, có quote và điều bạn quan sát.
    - Product docs, PRDs, briefs và cả AI output cũng lưu thành markdown, để session sau đọc lại được.
    - Điểm chung của các ví dụ này: đó là kiến thức bạn muốn giữ lại để người và AI cùng dùng.

  > Tài liệu nào bạn hay dán vào AI mà nên giữ thành một file markdown?
- 🎨 Visual hint: Ba card What, Why, Use cases nền trắng viền đen, mỗi card có icon nhỏ, tiêu đề và vài dòng ngắn.

---

### SPLIT · Reading a markdown file
- Kicker: Example
- Title: A real *markdown file*
- On-slide:
  - Ảnh: nửa đầu `scope.md` (front matter, đề mục, liên kết)
  - Ảnh: nửa sau `scope.md` (quote, đề mục, danh sách)
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là một file markdown thật, scope.md của một project mẫu. Chúng ta đọc từ trên xuống.
  - 1. Nửa đầu file
    - Front matter là bảng Type, Title, Stage, Status, ghi thông tin về chính file này. AI và chương trình đọc nó để lọc và kiểm tra.
    - Dòng chữ lớn như “Business question” là đề mục, trong file bắt đầu bằng #.
    - Chữ xanh work/thesis-expose.md là liên kết, cho biết file nguồn nằm ở đâu.
  - 2. Nửa sau file
    - Đoạn thụt vào có vạch bên trái là quote, giữ nguyên lời gốc.
    - Dòng có dấu chấm tròn là danh sách, trong file bắt đầu bằng -.
    - Mở một file lạ, bạn chỉ cần nhìn ra nó nói về gì, đang ở trạng thái nào và dẫn tới file nào.

  > Trong file này, chỗ nào cho bạn biết điều gì còn chưa xác nhận?
- 🎨 Visual hint: SPLIT. Hai ảnh chụp đặt cạnh nhau, bo góc, viền mảnh; mỗi click hiện một ảnh.

---

### DIAGRAM · HTML file
- Kicker: Definition
- Title: File *HTML* (.html)
- On-slide:
  - What
  - A file you open in a browser
  - AI writes it, you review and adjust
  - Why
  - Markdown is for AI to read, HTML is for people to see
  - See the result straight away, nothing to install
  - One file is all you need to share
  - Closer to the real product than a screenshot or Figma
  - Use cases
  - Interactive prototypes
  - Slide decks
  - Illustrated guides
  - Dashboards, research reports
  - Emails, small tools you build
- Ví dụ: Prototype tương tác, slide deck hay dashboard: mở file HTML bằng trình duyệt là xem được ngay.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Markdown tiện cho AI, nhưng một file dài hàng nghìn chữ thì người nhận khó đọc hết.
  - Khi cần cho người xem, chúng ta dùng HTML.
  - 1. What
    - HTML là file đuôi .html, có thể mở bằng trình duyệt.
    - Trang web bạn xem hằng ngày cũng được dựng từ HTML.
    - Slide ghi “AI writes it, you review and adjust”. Bạn tả điều muốn thấy, AI viết file, bạn mở ra xem rồi yêu cầu sửa. Bạn không cần biết viết HTML.
  - 2. Why
    - Markdown is for AI to read, HTML is for people to see: nội dung gốc nằm trong markdown, HTML là bản trình bày.
    - See the result straight away
    - One file is all you need to share: gửi một file cho đồng đội là họ mở được.
    - Nếu trang dùng ảnh hay font nằm ngoài file, bạn nhờ AI gói hết vào một file, rồi mở thử trên máy khác.
  - 3. Use cases
    - Interactive prototypes: ví dụ flow đăng ký của một app bấm qua được từ màn đầu đến màn cuối, đủ để đem đi test với người dùng.
    - Slide decks và illustrated guides: bài trình bày hay hướng dẫn có hình, mở bằng trình duyệt.
    - Dashboards, research reports: biến ghi chú research thành một trang để stakeholder đọc lướt.
    - Micro product
- 🎨 Visual hint: Ba card What, Why, Use cases nền trắng viền đen, mỗi card có icon nhỏ, tiêu đề và vài dòng ngắn.

---

### SPLIT · HTML examples
- Kicker: Example
- Title: HTML *what does it look like?*
- On-slide:
  - Ảnh: `assets/html-example-heuristic-whiteboard.webp`
  - [Whiteboard heuristic evaluation](https://vannguyen2910.github.io/ai-design-workflow-template/project/food-deliver-app-public/work/heuristic-evaluation/heuristic-whiteboard.html)
  - Ảnh: `assets/html-example-travel-prototype.webp`
  - [Prototype](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/final-prototype/travel-buddy-final-prototype.html)
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Hai ví dụ này đều là file HTML, mở bằng trình duyệt là xem được.
  - 1. Whiteboard heuristic evaluation
    - Đây là whiteboard đánh giá một app. Bạn không cần đọc nội dung từng note, chỉ cần nhìn cách trình bày. Màn hình xếp theo journey, mỗi vấn đề một sticky note, màu note cho biết severity.
    - Bạn kéo, zoom rồi bấm vào note để xem vấn đề nằm ở đâu.
  - 2. Prototype
    - Đây là prototype của một project mẫu, chạy ngay trên trình duyệt.
    - Muốn xem bản thật thì bấm dòng chú thích dưới ảnh. Nhớ mở sẵn hai tab trước buổi.

  > Trong công việc của bạn, thứ gì đang gửi bằng ảnh mà gửi file HTML sẽ dễ xem hơn?
- 🎨 Visual hint: SPLIT. Trái: ảnh chụp whiteboard trên trình duyệt (khung lớn); phải: ảnh dọc màn mở đầu của prototype; mỗi ảnh một dòng link bên dưới. Mỗi click hiện một ví dụ.

---

### PROCESS · Markdown and HTML together
- Kicker: Common use case
- Title: Markdown is the source,\n*HTML is the output*
- On-slide:
  - Write in markdown
  - Brief, rules file, research notes, screen list
  - Ask AI to build the HTML
  - Give AI the .md file and ask it to “build this into one HTML file”
  - Review, then edit the source
  - To change something, edit the .md or tell AI, then rebuild
  - .md · source
  - .html · output
  - Markdown is the source of truth. HTML can be rebuilt any time.
- Ví dụ: Delivery App: viết brief và danh sách năm màn bằng markdown, đưa cho AI, nhận lại một file HTML bấm qua được từng màn. Đổi thứ tự màn thì sửa dòng trong .md rồi dựng lại, không mở HTML.
- Câu hỏi hay gặp: "Sao không sửa thẳng file HTML?" Trả lời: HTML là bản xuất ra. Sửa tay thì lần dựng lại sau sẽ mất; sửa nguồn thì mọi bản xuất đổi theo.
- Speaker notes:
  - Markdown và HTML hay đi chung với nhau.
  - Ví dụ thiết kế app: bạn viết brief và năm màn hình bằng markdown, AI trả về một file HTML bấm qua được. Đổi thứ tự màn thì chỉ sửa dòng trong .md.
  - Cách làm có ba bước.
  - 1. Write in markdown
    - Bạn viết brief, rules file, ghi chú research hay danh sách màn hình bằng markdown.
    - Ví dụ trong công việc product: bạn viết PRD của một tính năng bằng markdown, gồm vấn đề, người dùng, yêu cầu và các câu hỏi còn mở. Sau đó nhờ AI dựng thành một trang HTML để gửi stakeholder đọc. File .md là nguồn, trang HTML chỉ là bản để người khác xem.
  - 2. Ask AI to build the HTML
    - Bạn đưa file .md cho AI, kèm câu “build this into one HTML file”.
  - 3. Review, then edit the source
    - Bạn xem trên trình duyệt. Muốn đổi gì thì sửa file .md hoặc nói với AI, rồi dựng lại, thay vì sửa tay trong HTML.
    - Markdown là bản gốc. HTML lúc nào cũng dựng lại được từ đó.
    - Trong các file markdown có một file AI đọc đầu mỗi session, đó là rules.
    - Slide sau là một activity: bạn thử áp cách làm này vào công việc của mình.
- 🎨 Visual hint: Trái: ba card có hình line-art nối bằng mũi tên xuống, hiện theo click; phải: khung line-art file .md thành trang .html, câu chốt ở dưới.

---

### ACTIVITY · Markdown as source
- Slide: `activity-md-html`
- Title: Activity
- On-slide:
  - In your own work, which document should be the markdown source, and which result should be the HTML?
- Speaker notes:
  - Bạn dừng lại một chút và nghĩ về công việc của mình.
  - Tài liệu nào bạn nên viết bằng markdown làm nguồn, và kết quả nào nên là một trang HTML?
  - Ví dụ: PRD làm nguồn, trang HTML để gửi stakeholder;
  - Bài dạy là nguồn, slide deck là HTML
  - ghi chú research làm nguồn, trang tóm tắt cho cả team.
  - Bạn ghi câu trả lời vào chat hoặc nói với lớp.
  - Bây giờ đảo chiều lại:
  - AI cũng cần một file markdown của riêng nó, để nhớ cách làm việc với bạn khi mở một cuộc chat mới. Đó là rules.
- 🎨 Visual hint: Nền tím, line-art file .md thành trang .html, title Activity và câu hỏi; cả khối căn giữa theo chiều dọc.

---

### NUMBERED · Rules
- Kicker: Definition
- Title: What are rules?
- On-slide:
  - A short file of project-wide rules that AI reads at the start of every session (AGENTS.md)
  - Covers: reading order, off-limits folders, hard rules
  - WHY
  - AI doesn’t remember past sessions, so rules live in a file
  - Also: write once, reuse across sessions and agents
  - WHEN
  - When AI repeats a mistake, or the project has hard rules
  - Skip it for one-off requests: a prompt is enough
- Ví dụ: "Không bao giờ sửa file nguồn gốc" và "Quote phải nguyên văn" là hai rule trong AGENTS.md của hub.
- Câu hỏi hay gặp: "Rules khác prompt thế nào?" Trả lời: prompt chỉ có hiệu lực trong một cuộc chat; rules nằm trong file và được load ở đầu mỗi session.
- Speaker notes:
  - 1. WHAT
    - Rules là file ngắn ghi luật chung của project, AI đọc ở đầu mỗi session.
    - Tên tuỳ công cụ, ví dụ AGENTS.md hay CLAUDE.md.
    - Nó giống luật riêng khi bạn sang một nước khác.
  - 2. WHY
    - Mỗi cuộc chat mới bắt đầu từ trống. Viết rules thành file thì mọi phiên và mọi agent cùng đọc một bản.
    - Rules là lời dặn, không phải rào chắn kỹ thuật.
    - Ví dụ: File confidential thì để ngoài folder. Nhưng mà nếu bạn force để cái file đó vào folder thì rules sẽ không có chặn bạn lại
  - 3. WHEN
    - Dùng khi AI cứ sai ở cùng một chỗ, hoặc team đã có hard rule, ví dụ luôn ghi người sửa vào file.
- 🎨 Visual hint: SCHEMATIC. Template Method: ba cột What, Why, When dưới title, nhãn tím đậm; icon line-art tờ nội quy có dấu tick ở góc phải trên.

---

### EXAMPLE · A real rules file
- Slide: `ex-claude-md`
- Title: A real rules file
- On-slide:
  - Example
  - Ảnh: A CLAUDE.md rules file open in a reader, with headings and short lists of project rules
- Speaker notes:
  - Đây là một file rules, tên CLAUDE.md.
  - Bạn đọc lướt các đề mục để thấy một file rules thường dặn những gì.

---

### PROCESS · How to write rules
- Kicker: How to
- Title: Write rules\n*in three steps*
- On-slide:
  - Write what AI can’t work out
  - Reading order, off-limits folders, hard rules. Skip what’s visible in the folder
  - AI drafts, you check
  - Rewrite each rule in your own words and keep the file short
  - Add a line when AI repeats a mistake
  - Same mistake again? Add one line
  - Example: AGENTS.md or CLAUDE.md
  - Read README.md first.
  - Don’t read _raw-private/.
  - Never edit source files. Quotes must be verbatim.
- Ví dụ: AGENTS.md hoặc CLAUDE.md của Delivery App: "Đọc README.md trước. Không đọc _raw-private/. Không sửa file nguồn gốc. Quote phải nguyên văn."
- Câu hỏi hay gặp: "File rules càng dài càng tốt?" Trả lời: không. Một nghiên cứu arXiv (2026) thấy file ngữ cảnh do người viết chỉ cải thiện khiêm tốn và tăng chi phí xử lý khoảng 20%.
- Speaker notes:
  - Biết rules là gì rồi, giờ chúng ta viết file đầu tiên cho project.
  - 1. Write what AI can’t work out
    - Chỉ ghi những gì AI nhìn folder không tự đoán được, ví dụ đọc file nào trước, folder nào không được đọc.
    - Công cụ nào ưu tiên file riêng như CLAUDE.md thì ghi ở đó.
  - 2. AI drafts, you check
    - Bạn nhờ AI soạn bản đầu từ folder, rồi đọc lại từng rule.
    - Bạn viết lại từng rule bằng lời của mình. Rule nào không nói được nó bảo vệ điều gì thì bỏ.
  - 3. Add a line when AI repeats a mistake
    - Thấy AI lặp lại một lỗi thì thêm một dòng. Muốn biết rule có tác dụng không, bạn chạy cùng một việc khi có file và khi không có file, rồi so sánh.
    - File dài chưa chắc đã tốt hơn. Một nghiên cứu arXiv (2026) thấy file ngữ cảnh do người viết chỉ cải thiện khiêm tốn, mà tăng chi phí xử lý khoảng 20%.
    - Rules chỉ là lời dặn. File nào AI không được đọc thì bạn để ngoài folder.
- 🎨 Visual hint: Trái: ba card có hình line-art nối bằng mũi tên xuống, hiện theo click; phải: khung ví dụ AGENTS.md hoặc CLAUDE.md với ba rule.

---

### EXAMPLE · A rules folder

- Kicker: Scaling up
- Title: When one file isn't enough
- On-slide:
  - AGENTS.md: short, shared rules and where to look
  - rules/research.md: every insight cites its source
  - rules/content.md: tone, terms, banned claims
  - rules/privacy.md: what never goes into AI
  - One topic per file · Load only what the task needs · Each file has an owner who reviews it
- Speaker notes:
  - Luật nhiều lên thì một file khó rà, nên một số team tách thành một folder rules. Bên trái là cây folder.
  - AGENTS.md vẫn ngắn: luật chung và chỗ tìm các file còn lại.
  - Trong rules/ mỗi file một chủ đề. research.md bắt mọi insight phải ghi nguồn. content.md giữ giọng văn, thuật ngữ và những điều không được tuyên bố. privacy.md nói dữ liệu nào không bao giờ đưa vào AI.
  - 1. One topic per file
    - Cần sửa luật nào thì mở đúng file đó, không phải lục trong một file dài.
  - 2. Load only what the task needs
    - Làm research thì AI đọc research.md, không cần đọc cả content.md. Một số công cụ cho khai báo file nào áp dụng cho folder nào. Tên folder và cách khai báo tuỳ công cụ, bạn check xem công cụ của mình đọc ở đâu.
  - 3. Each file has an owner who reviews it
    - Mỗi file có một người chịu trách nhiệm đọc lại, ví dụ người làm research giữ research.md.
    - Tách file giúp gọn, chưa làm AI dừng lại. Chuyện đó ở slide sau.

---

### CARDS · Guide, gate, review

- Kicker: Guide, gate, review
- Title: Rules guide. Gates stop.
- On-slide:
  - Guide · Rules files: AI reads them and may still miss one
  - Gate · Permissions and hooks: The tool blocks or asks you before AI acts
  - Review · A person signs off: Nothing ships until someone has checked it
- Speaker notes:
  - 1. Guide
    - Rules là lời dặn. AI đọc, nhưng vẫn có thể bỏ sót.
  - 2. Gate
    - Permission và hook do chương trình thực thi: chặn, hoặc hỏi bạn trước khi AI làm.
    - Không phải công cụ nào cũng có, nên bạn thử bằng dữ liệu giả.
  - 3. Review
    - Người duyệt xem kết quả trước khi dùng, ví dụ PM duyệt PRD trước khi chia sẻ.
    - Để chọn tầng, bạn tự hỏi: nếu AI làm sai, bạn sửa lại được không? Việc khó sửa, như gửi tin cho khách hay đụng dữ liệu cá nhân, thì thêm gate hoặc người duyệt.

  > Ở chỗ bạn làm, việc nào AI phải dừng lại chờ người duyệt?

---

## 2. Skills và connector

---

### SECTION DIVIDER · Skills and connectors
- Num: 02
- Title: Skills and\n*connectors*
- Sub: The methods and tools you give AI
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đến đây chúng ta đã có file để giữ thông tin, folder để chứa và rules để dặn AI.
  - Phần này thêm skill, tức cách làm một loại việc, và connector, đường để AI tới dữ liệu thật trong công cụ của bạn.
  - Đó là the methods and tools you give AI. Bạn sẽ dùng lại cả hai ở Lesson 2, khi dựng agent.
  - Câu hỏi cho lớp: Mọi người đã nghe tới skill và connector chưa?
  - Câu hỏi cho lớp: Theo bạn, skill khác một câu prompt ở đâu?
  - Câu hỏi cho lớp: Bạn muốn AI đọc dữ liệu từ công cụ nào, để làm việc gì?
- 🎨 Visual hint: Nền vàng, số phần rất lớn ở góc trên trái, title ở giữa, dòng mono nhỏ bên dưới.

---

### NUMBERED · What is a skill
- Slide: `skill-what`
- Kicker: Definition
- Title: What is a skill?
- On-slide:
  - WHAT: Your way of doing one kind of task, saved as instructions AI loads when needed. Includes: when to use it, the steps, what good output looks like
  - WHY: AI doesn’t remember how you did it last time. Also: consistent results, and your team can reuse it
  - WHEN: You’ve done a task once or twice and expect to do it again. Skip it for: one-off asks; a prompt is enough
- Ví dụ: Cách làm discussion và activity của một bài học, package thành skill.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Prompt là lời dặn cho một cuộc chat, rules file là quy tắc luôn đúng cho cả project.
  - Còn cách làm một loại việc cụ thể thì để ở đâu? Đó là skill.
  - 1. WHAT
    - Skill là cách bạn làm một loại việc, viết lại thành chỉ dẫn để AI mở ra khi cần.
    - Cứ nghĩ AI là 1 team member hoàn toàn mới. Nó giống bản hướng dẫn bạn viết cho một đồng đội mới.
    - Một skill thường ghi ba thứ: khi nào dùng, các bước làm, và kết quả thế nào là đạt.
    - Ví dụ skill tổng hợp phỏng vấn. Khi nào dùng: có transcript mới. Các bước: lấy quote, group theo vấn đề, ghi số người gặp. Thế nào là đạt: insight nào cũng có quote làm bằng chứng.
    - Làm product thì ví dụ tương tự là skill viết user story theo đúng mẫu của team, kèm acceptance criteria.
    - Chữ “loads when needed” quan trọng. AI chưa đọc hết mọi skill ngay từ đầu, nó chỉ mở khi việc bạn nhờ khớp với skill đó.
  - 2. WHY
    - AI không tự nhớ lần trước bạn làm thế nào. Không có skill thì lần nào cũng phải giải thích lại.
    - Giải thích mỗi lần một khác thì kết quả cũng mỗi lần một khác. Skill giữ cho các lần làm đều tay hơn.
    - Team dùng chung một skill thì người mới cũng làm theo được cách của team.
    - Skill không bảo đảm kết quả đúng. Bạn vẫn kiểm tra output, và sửa skill khi thấy nó dẫn AI đi sai.
  - 3. WHEN
    - Dùng khi bạn đã làm việc đó một hai lần và biết sẽ còn làm lại. Lúc đó bạn mới đủ hiểu các bước để viết ra.
    - Skip it for one-off asks: việc chỉ làm một lần, như dịch nhanh một đoạn email, thì viết prompt là đủ.
    - Cách bắt đầu dễ nhất là làm việc đó cùng AI cho đến khi ưng kết quả, rồi nhờ AI package lại thành skill. Ví dụ brainstorm xong activity cho một bài học thì giữ cách làm đó cho bài sau.

  > Việc nào trong tuần của bạn đã lặp lại đủ nhiều để viết thành một skill?
- 🎨 Visual hint: Layout Method: icon folder có checklist, ba cột What, Why, When hiện theo click.

---

### DIAGRAM · A skill is a folder
- Kicker: Structure
- Title: A skill is *a folder*
- On-slide:
  - review-flow/ ├ SKILL.md ├ references/ └ assets/
  - --- name: review-flow description: Review a flow against principles.md ---
  - # How to 1. Read principles.md 2. Score each screen 3. Tag heuristic and severity
  - Name and description
  - Always available, very short
  - Instructions in SKILL.md
  - Loaded when the task matches
  - Supporting files
  - Loaded when the instructions mention them
- Ví dụ: Skill review-flow gồm SKILL.md, references/, assets/; phần mô tả ghi rõ skill làm gì và dùng khi nào.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Một skill thực ra chỉ là một folder.
  - AI không đọc hết một lúc mà đọc theo ba mức, gọi là progressive disclosure.
  - 1. Name and description
    - Hai dòng này nằm giữa hai gạch --- ở đầu SKILL.md. Đầu phiên agent chỉ thấy phần này, vài chục token mỗi skill.
    - Vì vậy bạn viết rõ skill làm gì và dùng khi nào.
  - 2. Instructions in SKILL.md
    - Việc khớp với mô tả thì AI mới đọc phần hướng dẫn.
    - Nên giữ SKILL.md dưới khoảng 500 dòng.
  - 3. Supporting files
    - references và assets là tuỳ chọn, chỉ được mở khi hướng dẫn nhắc đến. Chi tiết dài thì tách sang đây.
- 🎨 Visual hint: Trái: ba card có hình line-art nối bằng mũi tên xuống, hiện theo click; phải: khung code hiển thị cây folder, phần khai báo giữa hai dòng gạch tô tím nhạt.

---

### EXAMPLE · Inside a SKILL.md
- Slide: `ex-skill-md`
- Title: Inside a SKILL.md
- On-slide:
  - Example
  - Ảnh: The SKILL.md file of a competitor research skill, with name and description at the top and instructions below
- Speaker notes:
  - Đây là SKILL.md của skill competitor-research.
  - Đầu file là name và description, AI đọc chỗ này trước để quyết định có dùng skill hay không.
  - Phần thân là instructions, chỉ được đọc khi việc bạn nhờ khớp với mô tả.

---

### PROCESS · Create, use, check
- Slide: `create-skill`
- Kicker: Creating a skill · Way 1
- Title: Create, use, *check*
- On-slide:
  - Describe it to AI
  - Say what the task is and ask for a skill
  - Try it on real work
  - Run it on a task you actually have
  - Check and fix
  - Read SKILL.md and the result, then correct it
  - When you can already picture the task
  - Ảnh: câu lệnh /skill-creator và card skill /review-flow vừa soạn (claude.ai)
  - A skill that writes skills: /skill-creator (Claude) · /create-skill (Cursor)
- Ví dụ: Gõ /skill-creator hoặc /create-skill và mô tả việc cần làm.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Có hai cách tạo skill. Cách đầu hợp khi bạn đã quá quen quy trình, tả được và kiểm được đầu ra.
  - 1. Describe it to AI
    - Bạn nói việc đó là gì và nhờ AI tạo skill.
    - Không phải viết từ trang trắng: Cursor có /create-skill, Claude có /skill-creator, chưa thấy thì cài thêm. Tên lệnh có thể đổi theo phiên bản.
  - 2. Try it on real work
    - Bạn chạy skill trên một việc thật đang có.
  - 3. Check and fix
    - Bạn đọc lại SKILL.md và kết quả rồi sửa.
    - Mỗi công cụ đặt skill ở một chỗ khác nhau.
- 🎨 Visual hint: Trái: ba card có hình line-art nối bằng mũi tên xuống, hiện theo click; phải: ảnh chụp thật câu lệnh và skill được soạn.

---

### PROCESS · Do, then package
- Slide: `create-skill-package`
- Kicker: Creating a skill · Way 2
- Title: Do, then *package*
- On-slide:
  - Work with AI as usual
  - Do the task the way you understand it
  - Repeat once or twice
  - Notice that the same steps come back
  - Package and test
  - Ask AI to turn it into a skill, then try it on new work
  - When you know how to do it but haven’t written the steps
  - Ảnh: câu nhờ AI package activity thành skill hoặc quy trình
  - “Let’s package the activities we just discussed into a skill or a process we can reuse.”
- Ví dụ: Package cách làm activity sau khi đã brainstorm cùng AI.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cách thứ hai là start from real work, hợp khi bạn biết làm nhưng chưa viết ra được các bước.
  - 1. Work with AI as usual
    - Bạn cứ làm việc cùng AI theo cách mình hiểu về việc đó.
  - 2. Repeat once or twice
    - Làm một hai lần, bạn thấy cùng mấy bước đó quay lại.
  - 3. Package and test
    - Bạn nhờ AI package thành skill rồi thử trên việc mới.
    - Skill viết từ việc làm thật thường sát hơn, vì chỗ dễ sai đã lộ ra. Bạn vẫn đọc lại SKILL.md.

  > Việc nào bạn vừa làm cùng AI mà lần sau muốn dùng lại?
- 🎨 Visual hint: Trái: ba card có hình line-art nối bằng mũi tên xuống, hiện theo click; phải: ảnh câu lệnh và bản dịch.

---

### PROCESS · AI picks it up
- Slide: `invoke-skill`
- Kicker: Using a skill · Way 1
- Title: AI *picks it up*
- On-slide:
  - You ask as usual: No skill name needed
  - AI matches it: Reads your skills’ names and descriptions
  - The skill runs: AI follows its instructions
  - Works when the description says what and when
  - Ảnh: câu “dựng deck cho lesson này” và skill teaching-slide-deck tự chạy
  - “Build the deck for this lesson”: no skill name, the skill still runs
- Speaker notes:
  - Tạo xong thì gọi skill ra sao? Cách đầu là AI picks it up.
  - 1. You ask as usual
    - Bạn nhờ việc như bình thường, không cần gõ tên skill.
  - 2. AI matches it
    - AI đọc tên và mô tả các skill, thấy cái nào khớp thì mới mở chỉ dẫn.
  - 3. The skill runs
    - Trong hình, chỉ gõ nhờ dựng deck cho lesson này mà skill teaching-slide-deck tự chạy.
    - Skill không tự chạy thì bạn xem lại mô tả trước, rồi gọi tay để xác nhận skill vẫn đúng.
- 🎨 Visual hint: Trái: ba card có hình line-art nối bằng mũi tên xuống; phải: ảnh chụp skill tự chạy.

---

### PROCESS · You call it yourself
- Slide: `ex-slash`
- Kicker: Using a skill · Way 2
- Title: You *call it yourself*
- On-slide:
  - Type /: Add a few letters of the skill name
  - Pick the skill: Choose it from the suggestions
  - Add your request: Say what to work on
  - Use when you need to be sure it’s used
  - Ảnh: gõ /competitor trong ô chat, skill khớp tên được gợi ý
- Speaker notes:
  - Cách thứ hai là you call it yourself.
  - 1. Type /
    - Bạn gõ dấu / và vài chữ đầu của tên skill.
  - 2. Pick the skill
    - Công cụ gợi ý các skill khớp tên, bạn chọn một cái.
  - 3. Add your request
    - Bạn viết tiếp việc cần làm. Nêu tên skill trong câu cũng được, ví dụ “Use the Interview synthesis skill on these notes”.
    - Cách gọi cụ thể khác nhau theo công cụ [to confirm].
    - (tùy chọn) Nếu có người hỏi về command: đó là file markdown chứa sẵn một quy trình. Trong Claude Code, command đã được gộp vào skill.
    - Bạn gọi tay khi cần chắc skill được dùng, hoặc khi skill không tự kích hoạt.
- 🎨 Visual hint: Trái: ba card có hình line-art nối bằng mũi tên xuống; phải: ảnh gọi skill bằng dấu /.

---

### DIAGRAM · Find existing skills
- Kicker: Discover
- Title: Find existing *skills*
- On-slide:
  - Official marketplace · GitHub · Community
  - Search
  - By task type, such as research or accessibility
  - Read
  - SKILL.md and its files: what it does, what it calls
  - Try
  - Run it on a task you know the answer to
  - Keep or drop
  - Use as is, adapt it or drop it
  - Ảnh: trang chủ skills.sh (ô tìm kiếm và bảng xếp hạng skill)
  - skills.sh, a community skill directory · captured 4 Dec 2026
  - Use as is, or adapt?
  - General tasks: use as is. Team-specific tasks: adapt to your team’s principles
  - Ideas for your work
  - Accessibility checks, microcopy, research summaries, handoff docs
- Ví dụ: Kiểm tra accessibility, viết microcopy, tóm tắt research, tạo tài liệu bàn giao.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Không phải skill nào bạn cũng cần tự viết. Marketplace chính thức, GitHub và cộng đồng đều có sẵn. Ảnh là trang skills.sh.
  - 1. Search
    - Bạn tìm theo loại việc, ví dụ accessibility, microcopy hay tóm tắt research.
  - 2. Read
    - Bạn đọc SKILL.md và file đi kèm xem nó làm gì, gọi tới đâu.
  - 3. Try
    - Bạn chạy thử trên một việc đã biết kết quả.
  - 4. Keep or drop
    - Việc chung như đọc PDF thì dùng nguyên. Việc gắn với cách làm của team như đánh giá hay research thì sửa lại, không hợp thì bỏ.
    - Skill từ nguồn lạ cần đọc kỹ, chúng ta sẽ nói về rủi ro ngay sau đây.
- 🎨 Visual hint: Trái: bốn card có hình line-art nối bằng mũi tên xuống, hiện theo click; phải: ảnh trang skills.sh và chú thích.

---

### IMAGE · Example skills for Product
- Status: Ẩn trên deck.
- Kicker: Example
- Title: What goes into\n*Product skills?*
- On-slide:
  - A library of 77 skills for Product Managers. Each skill is a folder named after exactly what it does.
  - Source: Product Manager Skills, Dean Peters, github.com/deanpeters/Product-Manager-Skills, CC BY-NC-SA 4.0. Screenshot shows 30 of 77 skills.
- Ví dụ: Thư viện Product Manager Skills của Dean Peters: customer-journey-map, discovery-interview-prep, epic-breakdown-advisor.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Skill cho Product có thể gồm những gì? Ảnh này là thư mục skills trong thư viện Product Manager Skills.
  - Thư viện do Dean Peters chia sẻ trên GitHub, giấy phép CC BY-NC-SA 4.0, có 77 skill. Hình chụp 30 cái.
  - Mỗi skill là một folder và tên folder nói đúng việc của nó, ví dụ customer-journey-map hay discovery-interview-prep. Skill nhỏ và cụ thể đến vậy.
  - Đây là thư viện cho Product Manager, không phải cho mọi vai, và chưa được thử với lớp. Muốn dùng thì bạn đọc kỹ SKILL.md và nhớ quy tắc data safety.
  - Giấy phép cho dùng và chia sẻ lại nếu ghi nguồn, không dùng cho mục đích thương mại, bản chia sẻ phải cùng giấy phép. [to confirm] chiếu ảnh này trong khoá thu phí có phù hợp điều khoản NonCommercial không.

  > Nhìn danh sách này, bạn muốn có skill nào cho công việc của mình?
- 🎨 Visual hint: Trái: kicker, title hai dòng, một câu mô tả và dòng nguồn xám; phải: ảnh chụp danh sách folder skills trong khung viền đen.

---

### COMPARE · When to create a skill, and the risks
- Kicker: Trade-offs
- Title: When to make a skill, *and the risks*
- On-slide:
  - Worth packaging
  - Tasks that deserve a skill
  - Done once or twice, and likely again
  - There’s a fairly clear right way
  - Shared by several agents or people
  - Handle with care
  - Skills carry risks too
  - A wrong skill is wrong on every run
  - Skills go stale when the process or principles change
  - Unknown source: read it before using
  - Company bans outside skills: write your own
- Ví dụ: Skill tổng hợp interview sai thì sai ở mọi lần chạy; skill tải từ nguồn lạ cần đọc SKILL.md trước khi dùng.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Vậy khi nào nên đóng gói, và cần cẩn thận điều gì?
  - 1. Worth packaging
    - Việc đã done once or twice, and likely again, có cách làm đúng khá rõ, và nhiều người hoặc nhiều agent cùng dùng.
  - 2. Handle with care
    - Skill viết sai thì sai ở mọi lần chạy. Quy trình đổi mà skill không đổi thì nó cũ đi, nên bạn kiểm tra định kỳ.
    - Skill từ nguồn lạ có thể chứa chỉ dẫn gây hại hoặc gửi dữ liệu ra ngoài, nên bạn đọc hết file trước khi dùng.
    - Công ty cấm skill bên ngoài thì hỏi IT hoặc security xem được dùng gì. Không có kho đã duyệt thì bạn tự viết, vì skill chỉ là file chữ.
    - Skill là chỉ dẫn cho AI, không bảo đảm kết quả, nên bạn vẫn kiểm output. Những file này cũng cần nơi lưu lịch sử và có người rà, chúng ta sẽ thấy ở phần GitHub.
- 🎨 Visual hint: Hai card: trái nền trắng "Việc đáng thành skill", phải nền tối "Skill cũng có rủi ro"; mỗi card có nhãn nhỏ và các dòng ngắn.

---

### DIAGRAM · Connector (MCP)
- Kicker: Definition
- Title: Connector (MCP): plug AI *into your tools*
- On-slide:
  - What
  - MCP (Model Context Protocol) is an open standard for connecting AI to outside tools and data
  - A connector is one specific link, such as Figma, Drive, Notion or Slack
  - Why
  - One shared standard instead of a custom integration per tool
  - AI works on real data, no copy and paste
  - Grant only what’s needed and keep sensitive data out
  - Use cases
  - Read Figma files directly
  - Read Drive, Notion and Confluence docs
  - View Jira and Linear tickets
  - Write to other tools, e.g. post to Slack
  - Query data and analytics
- Ví dụ: Delivery App: nối Figma để AI đọc thẳng file thay vì chụp từng màn rồi dán; ghi chú research ở Notion thì nối Notion để đối chiếu.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Skill dạy AI cách làm. Nhưng dữ liệu bạn cần lại nằm trong Figma, Drive hay Jira, và connector là đường để AI tới đó.
  - 1. What
    - MCP, tức Model Context Protocol, là open standard để AI làm việc với công cụ và dữ liệu bên ngoài.
    - Nó giống cổng USB, tức một chuẩn cắm chung cho nhiều thiết bị.
    - A connector is one specific link: Figma, Drive, Notion hay Slack, mỗi cái là một connector.
  - 2. Why
    - One shared standard: công cụ làm theo chuẩn này thì AI nào hỗ trợ chuẩn cũng kết nối được, không phải làm tích hợp riêng cho từng công cụ.
    - AI works on real data: thay vì copy năm ticket về cùng một lỗi, bạn nhờ AI đọc thẳng trong Jira.
    - Grant only what’s needed: chỉ cấp quyền phần cần, dữ liệu nhạy cảm để ngoài. Chúng ta có một buổi riêng về Data Safety.
  - 3. Use cases
    - Đọc: file Figma, tài liệu Drive, Notion hay Confluence, ticket Jira hay Linear, analytics. Ví dụ “so màn checkout trong Figma với mô tả trong PRD, liệt kê chỗ lệch”.
    - Ghi: post lên Slack hay tạo ticket. Việc này người khác thấy ngay, nên bạn để AI hỏi lại trước khi làm.
    - AI có thể đọc thiếu hoặc hiểu sai dữ liệu, nên bạn mở nguồn ra đối chiếu những điểm quan trọng. Nội dung từ nguồn lạ mà AI đọc vào cũng có thể chứa chỉ dẫn cài sẵn để lái AI làm việc khác.
    - Connector nào có sẵn thì tuỳ công cụ và gói bạn đang dùng. Ở công ty, hỏi IT trước khi tự kết nối.
    - (tùy chọn) Có ý kiến cho rằng MCP đang mất dần giá trị, vì AI làm được ngày càng nhiều ngay trên markdown, HTML và repo. Đây là góc nhìn để thảo luận.
    - Chúng ta chưa thấy Anthropic nói muốn bỏ công cụ bên ngoài. Tháng 12/2025 họ đã trao MCP cho Agentic AI Foundation thuộc Linux Foundation để làm chuẩn mở chung.

  > Theo bạn, MCP có đang dần mất giá trị không, nhìn từ công việc bạn đang làm?
- 🎨 Visual hint: Ba card nền trắng viền đen, mỗi card có icon nhỏ, tiêu đề và vài dòng ngắn. Gồm What, Why, Use cases.

---

### EXAMPLE · Connectors in settings
- Slide: `ex-connectors`
- Title: Connectors in settings
- On-slide:
  - Example
  - Ảnh: Connectors page in settings, listing connected apps and their status
- Speaker notes:
  - Đây là trang Connectors trong phần Settings của một công cụ AI.
  - Mỗi dòng là một công cụ bên ngoài, bạn bật cái nào thì AI mới tới được cái đó.
  - Chỉ bật những gì cần, và không cho AI vào dữ liệu nhạy cảm.

---

### DIAGRAM · Plugin
- Kicker: Definition
- Title: Plugin: *a toolbox* for many repos
- On-slide:
  - Skills, Agents, Connectors, Hooks → Plugin
  - Plugin → Repo A · food delivery app, Repo B · admin web, Repo C · side project; each repo has its Own AGENTS.md
  - Install once, use across repos, update when there’s a new version.
  - Set up: gom đồ nghề vào 1 folder → nhờ AI đóng gói thành plugin → cài và dùng ở nhiều repo
- Ví dụ: Cùng một bộ skill dùng cho app giao đồ ăn, web quản trị và side project.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Giả sử bạn làm ba repo và repo nào cũng cần cùng một bộ skill, connector. Copy tay thì sửa một chỗ phải nhớ sửa hai chỗ kia.
  - 1. Đồ nghề
    - Gồm skill, agent, connector và hook, tức việc tự chạy khi công cụ tới một mốc. Agent chúng ta học ở Lesson 2.
  - 2. Plugin
    - Plugin là a toolbox for many repos, gom đồ nghề thành một gói.
  - 3. Dùng ở nhiều repo
    - Cài một lần là dùng được ở nhiều repo, có bản mới thì cập nhật. Luật riêng vẫn nằm trong AGENTS.md của từng repo.
    - (tùy chọn) Muốn tự làm: gom vào một folder, nhờ AI đóng gói thành plugin, đưa lên Git kèm file danh mục marketplace, rồi thêm vào công cụ và cài. Tên file và cách cài tuỳ công cụ, nên bạn xem tài liệu trước.
    - Khoá này ít cần tới. Plugin từ nguồn lạ cũng phải đọc bên trong trước khi cài.

  > Bộ skill nào bạn muốn mang sang project khác?
- 🎨 Visual hint: Sơ đồ: bốn node đồ nghề, một node gốc nền đen "Plugin", ba node repo; đường nối ngang dọc góc bo; hiện theo bốn click.

---

### IMAGE · A plugin is a repo
- Kicker: Real example
- Title: One toolkit,\n*used everywhere*
- On-slide:
  - Tools in one place: Skills, agents, connectors and hooks can all live in one GitHub store
  - Set up once: Connect your AI tool to the store, then pick the packs you need
  - Use it in every repo: Open a new repo and it’s there, no copying
- Ví dụ: Kho skills công khai trên GitHub, gồm vài gói plugin.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là một ví dụ thật, kho skills đang để công khai trên GitHub. Tên folder và dòng lệnh trong ảnh bạn chưa cần đọc.
  - 1. Tools in one place
    - Cứ hình dung một tủ đồ nghề, mỗi ngăn là một gói cho một nhóm việc. Ví dụ ngăn teaching chứa hướng dẫn soạn bài.
  - 2. Set up once
    - Bạn cho công cụ AI kết nối kho một lần, rồi chọn gói cần dùng.
  - 3. Use it in every repo
    - Mở repo mới là dùng được, không cần copy. Sửa ở kho thì máy đã cài cập nhật là có bản mới.
    - Đọc tài liệu bạn sẽ gặp ba từ: repo là kho của một dự án, plugin là từng gói, marketplace là danh sách gói.
- 🎨 Visual hint: Nền trắng; ảnh chụp trang GitHub của kho skills ở nửa trái, kicker, title và ba ý (tiêu đề đậm, một câu mô tả) hiện theo click ở nửa phải, ngăn nhau bằng đường kẻ mảnh.

---

### DIAGRAM · Three files AI reads first
- Kicker: How AI reads a repo
- Title: Three files *AI reads first*
- On-slide:
  - README.md
  - What the repo is and who it’s for
  - What to read first and where to start
  - AGENTS.md
  - Rules and a folder map for AI
  - Covered in Rules
  - SKILL.md
  - How to do one kind of task
  - Covered in Skills
- Ví dụ: README.md, AGENTS.md, SKILL.md của một repo; AGENTS.md giống tờ phụ lục trong hộp Lego liệt kê các agent.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Plugin nằm trong một repo. Vậy khi AI mở một repo thì nó đọc gì đầu tiên?
  - 1. README.md
    - Đây là cổng vào cho cả người lẫn AI, ghi what the repo is and who it’s for, và bắt đầu từ đâu.
    - Giống chơi game mà lụm được cái map là thấy yên tâm. README tốt thì ngắn, chỉ dẫn sang file khác.
  - 2. AGENTS.md
    - Đây là rules and a folder map for AI, như tờ hướng dẫn trong hộp Lego.
    - Nó vẫn chỉ là luật, không phải rào chắn kỹ thuật.
  - 3. SKILL.md
    - File này ghi cách làm một loại việc, phần Skills chúng ta đã học.
    - Cả ba đều là markdown. Bạn không phải dev cũng được, nhờ AI viết rồi đọc lại và chỉnh.
- 🎨 Visual hint: Ba card tên file có icon, mỗi card hai dòng: file là gì và học ở đâu.

---

## 3. One shared brain

---

### SECTION DIVIDER · One shared brain
- Num: 03
- Title: One shared *brain*
- Sub: The outcome of this course
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Mình sẽ bắt đầu với một câu hỏi

  > Mọi người đã từng nghe khái niệm shared brain hay second brain chưa?

  > Theo bạn, nó khác một folder tài liệu chung ở đâu?

  > Nếu team bạn có một cái, bạn sẽ hỏi nó điều gì đầu tiên?
- 🎨 Visual hint: Nền vàng, số phần rất lớn ở góc trên trái, title ở giữa, dòng mono nhỏ bên dưới.

---

### ACTIVITY · Missing context
- Title: Activity
- Sub: When did you realise that both you and AI were missing context? What happened?
- Ví dụ: Không cần. Học viên kể chuyện của mình.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi vào phần này, bạn nhớ lại một lần làm việc với AI.
  - Bạn nhờ AI việc gì, lúc đó hai bên thiếu context nào, và bạn phát hiện ra bằng cách nào?
  - Bạn gõ vào chat hoặc mở mic đều được. Chưa gặp lần nào thì nghe người khác kể.
- 🎨 Visual hint: Nền tím, line-art hai người trò chuyện, title và một câu hỏi.

---

### STATEMENT · The context gap
- Kicker: The problem
- Title: Without context,\n*a solution is just a guess*
- Sub: AI only knows what we give it. Without context, an answer can sound right and still miss.
- Ví dụ: Trong notes (đơn bị huỷ, ví dụ giả định).
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Mấy chuyện vừa kể thường chung một vấn đề: without context, a solution is just a guess.
  - AI viết giải pháp rất nhanh, nhưng chỉ biết những gì trước mặt nó, thường là một câu prompt và vài tài liệu bạn nhớ ra để dán.
  - Ví dụ bạn nhờ AI đề xuất cách giảm đơn bị huỷ. Nó không biết người dùng đã nói gì, team đã thử gì, đang có ràng buộc nào.
  - Câu trả lời đọc rất ổn, áp vào product thì dễ trật. Đó là lúc chúng ta cần một knowledge hub.
- 🎨 Visual hint: STATEMENT nền trắng, chữ đậm, dòng hai màu tím.

---

### DIAGRAM · What a shared brain is
- Kicker: Definition
- Title: Knowledge Hub what is it?
- On-slide:
  - WHAT
  - One shared folder holding product context and the outcomes of the work
  - People and AI both read and write
  - Includes working rules and knowledge that builds up
  - WHY
  - A new session doesn’t start from zero
  - AI has more context to propose solutions
  - Each task builds on the last
  - The whole team relies on one source
  - WHEN
  - From your first day on the product
  - New session: AI reads the rules and index first
  - After a task, record the outcome and what you learned
  - Update or delete anything out of date
- Ví dụ: Trong notes (giới hạn nạp MEMORY.md theo tài liệu Claude Code).
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Thiếu context thì AI đoán. Knowledge Hub là chỗ để context nằm sẵn.
  - 1. WHAT
    - One shared folder giữ product context và kết quả của từng việc.
    - People and AI both read and write, tức bạn ghi vào và AI cũng đọc, ghi vào.
    - Trong đó có working rules và knowledge that builds up, hiểu biết dày lên sau mỗi việc.
  - 2. WHY
    - Phiên mới không phải bắt đầu lại từ đầu.
    - AI có nhiều context hơn để đề xuất giải pháp.
    - Việc sau dựa được trên việc trước.
    - Cả team dựa vào cùng một nguồn.
  - 3. WHEN
    - Bắt đầu từ ngày đầu bạn làm product, không cần đợi dự án lớn.
    - Mở phiên mới, AI đọc rules và index trước.
    - Xong một việc, bạn ghi lại kết quả và điều học được.
    - Nội dung nào cũ thì sửa hoặc xoá, vì AI vẫn tin ghi chú cũ.

  > Trong project của bạn, thông tin nào hay phải kể lại cho AI nhất?
- 🎨 Visual hint: Title bên trái, khung icon mạng nút bên phải; bên dưới ba cột WHAT, WHY, WHEN có đường kẻ đậm.

---

### NUMBERED · A knowledge hub: Travel Buddy
- Kicker: Real example
- Title: A knowledge hub: Travel Buddy
- On-slide:
  - Overview
  - What exists, which gates are open, what needs fixing
  - Insights
  - Opportunities, hypotheses and decisions as linked cards
  - Ảnh: Overview page of the Travel Buddy hub with counts of opportunities, decisions and evidence, and four gates
  - Ảnh: Insights page of the Travel Buddy hub with linked cards for opportunities and hypotheses
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là hub của một project mẫu, được dựng thành trang web từ các file. Bạn không cần hiểu project này, chỉ cần nhìn hub có những phần nào.
  - 1. Overview
    - Trang đầu đếm opportunity, hypothesis, decision, evidence và cho biết gate nào còn mở.
  - 2. Insights
    - Mỗi card là một mục có loại rõ ràng, ví dụ opportunity hay hypothesis.
    - Có card ghi thẳng “This hypothesis has no evidence from real users yet”. Hub cho thấy cả chỗ chưa có bằng chứng.

  > Mở hub này ra, bạn muốn xem thông tin nào đầu tiên?

---

### DIAGRAM · Three layers
- Kicker: One shared brain
- Title: Three layers\n*of the hub*
- On-slide:
  - 01
  - Original material: anonymised transcripts, reviews, team docs. Kept untouched.
  - 02
  - Synthesised knowledge: evidence notes, insights, decisions, each with an ID. AI drafts, you check.
  - 03
  - The working rules AI reads first: what to read, where to write, what to follow. Here that’s AGENTS.md.
  - Two files help you find your way: index (README.md) shows what’s in the hub, log (case-log.md) records each new source or changed decision.
- Ví dụ: Raw sources là transcript đã ẩn danh và review; Wiki là evidence notes, insight, decision; Schema là AGENTS.md.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Tháng 4/2026, Andrej Karpathy mô tả ý để AI duy trì một wiki bền vững thay vì lục lại tài liệu gốc ở mỗi câu hỏi, vì người hay bỏ wiki do tốn công bảo trì.
  - Ông gọi đó là ý tưởng để thử, và trong mô tả của ông AI viết cả wiki. Khoá thêm bước bạn kiểm tra.
  - 1. Raw sources
    - Transcript đã ẩn danh, review và tài liệu của team, giữ nguyên trạng để còn đối chiếu.
  - 2. Wiki
    - Evidence note, insight, opportunity và decision, mỗi mục một ID và liên kết với nhau.
    - Bạn có thể nhờ AI soạn nháp, rồi kiểm lại trước khi dùng.
  - 3. Schema
    - Mấy file ngắn dặn AI đọc gì trước, ghi vào đâu, theo quy tắc nào. Ở đây là AGENTS.md.
- 🎨 Visual hint: Ba card đánh số 01 đến 03, cả ba card nền trắng; mỗi card có tên lớp và mô tả; dòng ghi chú về index và log ở đáy.

---

### SECTION DIVIDER · Live demo
- Title: Live demo
- Sub: The shared brain of a real project
- Ví dụ: Không cần. Slide chuyển sang phần demo.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Giờ chúng ta xem một hub của project thật, qua năm bước.
  - Đầu tiên là trang Overview: index, trạng thái gate và bảng alignment.
  - Tiếp theo bấm một decision để thấy nó gắn với opportunity, hypothesis, principle, test và metric, rồi lần ngược về user need.
  - Sau đó xem phần cảnh báo: decision thiếu user need, hypothesis chưa test, link hỏng.
  - Cuối cùng mở một item để thấy mỗi item là một file.
  - Hub của bạn sẽ có cấu trúc này. Hôm nay chưa cần dựng, bài về nhà bắt đầu từ project folder, README và AGENTS.md.
  - Câu hỏi cho lớp: Trong project gần nhất, bạn tìm lý do của một quyết định ở đâu?
  - Câu hỏi cho lớp: Theo bạn, một hub cần cho thấy những gì thì đáng mở mỗi ngày?
- 🎨 Visual hint: Nền vàng, biểu tượng phát ở góc trên trái, title Live demo ở giữa, dòng mono nhỏ bên dưới.

---

### ACTIVITY · What a hub adds
- Slide: `130dbe60`
- Title: Activity
- On-slide:
  - So what value do you think a hub adds?
- Speaker notes:
  - Xem demo xong, theo bạn một hub như vậy mang lại gì cho bạn và team?
  - Bạn gõ vào chat hoặc mở mic. Nghe vài ý xong chúng ta so với slide sau.

---

### DIAGRAM · Value for the organization
- Kicker: One shared brain
- Title: Value for the *organisation*
- On-slide:
  - Verifiable.
  - Click a decision to see the evidence, no meeting needed.
  - Weak spots show early.
  - Flags unsupported decisions before money goes into building.
  - Knowledge stays.
  - It survives project changes and people leaving.
  - Ready for reporting.
  - Present from evidence, not gut feel.
  - Risk is contained.
  - Private by default. Whoever shares it is responsible.
  - Decision
  - Need
  - Assumption
  - Test
  - Evidence
  - The hub won’t make design faster. It makes AI-assisted design trustworthy enough for an organisation to rely on.
- Ví dụ: Người trong team rời đi thì lý do của từng decision vẫn ở lại trong hub.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là những giá trị của hub cho tổ chức.
  - 1. Verifiable
    - Bấm vào một quyết định là thấy bằng chứng, không cần họp.
  - 2. Weak spots show early
    - Quyết định thiếu căn cứ lộ ra trước khi tốn tiền xây.
  - 3. Knowledge stays
    - Project đổi hay người rời đi thì lý do vẫn ở lại.
  - 4. Ready for reporting
    - Bạn trình bày dựa trên bằng chứng thay vì cảm giác.
  - 5. Risk is contained
    - Hub private by default, ai chia sẻ thì chịu trách nhiệm.
    - Hub không làm thiết kế nhanh hơn. Nó giúp thiết kế có AI đủ đáng tin để tổ chức dám dựa vào.
- 🎨 Visual hint: Lưới năm card giá trị (Kiểm chứng được, Phát hiện chỗ yếu sớm, Giữ tri thức, Dùng để báo cáo, Kiểm soát rủi ro) kèm một sơ đồ decision nhỏ; câu chốt ở đáy.

---

### DIAGRAM · One hub per function
- Kicker: One hub or many
- Title: One function,\n*one hub*
- On-slide:
  - AI
  - Business hub
  - goals, metrics
  - Design hub
  - insights, decisions
  - Technical hub
  - constraints, architecture
  - READ AND CROSS-CHECK
  - SHARED IDS: BIZ, DES, TEC
  - Each function keeps its own hub. AI links the three through ID chung. Some teams are discussing this. We haven’t seen a public case, so don’t treat it as a standard.
- Ví dụ: Business giữ mục tiêu và metric, Technical giữ ràng buộc và kiến trúc, Design giữ insight và decision.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Vậy thi trong công ty nếu chúng ta nhiều department cùng làm chung product thì sao?
  - Có một ý là one function, one hub.
  - Business giữ mục tiêu và metric, Technical giữ ràng buộc và kiến trúc, Design giữ insight và decision. Gộp hết một chỗ thì khó rõ ai chủ phần nào.
  - AI đối chiếu ba hub qua các ID chung.
  - Nói rõ mức chắc chắn: ý này đến từ trao đổi với người làm nghề, chúng ta chưa tìm được nguồn công khai nào cho thấy công ty nào đang chạy, nên đừng coi là chuẩn.
  - Phần này chỉ là lý thuyết, không có bài tập. Hub của bạn là một trong ba nhánh.

  > Chỗ bạn làm, ai đang giữ mục tiêu business và ai giữ ràng buộc kỹ thuật?
- 🎨 Visual hint: Khối AI tối ở trên đọc và đối chiếu ba hub (Business, Design, Technical) bên dưới; đường tím phía dưới nối ba hub, chú thích "ID chung: BIZ, DES, TEC".

---

### STATEMENT · Questions
- Kicker: Q&A
- Title: Q&A
- On-slide: Today’s content · Career paths · The course
- On-slide:
  - What would you like to ask about?
  - Today’s content
  - Career paths
  - The course
- Ví dụ: Không cần. Lớp hỏi, câu chưa kịp trả lời thì trả lời sau bằng văn bản.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Giờ đến câu hỏi các bạn đã ghi trong chat, về nội dung hôm nay, hướng đi nghề nghiệp hay về khoá.
  - Chúng ta ưu tiên câu nhiều người quan tâm. Câu nào cần số liệu hay nghĩ thêm thì trả lời ngắn và hẹn viết lại sau buổi.
  - (tùy chọn) Ai cần giúp cài công cụ AI thì ở lại làm cùng.

  > Có thuật ngữ nào bạn muốn được giải thích lại theo cách khác?
- 🎨 Visual hint: Nửa trái nền tím chỉ có chữ Q&A trắng; nửa phải ba card dọc có icon: Nội dung hôm nay, Hướng đi nghề nghiệp, Khoá học.

---

## 4. Practice và homework

---

### MILESTONE · Practice
- Slide: `15eea285`
- Title: Practice
- On-slide:
  - The topic we’ll all work on for six weeks
- Speaker notes:
  - Phần này là đề tài practice chung của cả khoá.
  - Chúng ta xem vấn đề cần giải, bốn tình huống, rồi tài liệu để bắt đầu.

---

### SPLIT · Practice topic
- Slide: `topic-intro`
- Kicker: Practice topic
- Title: Splitting costs *on group trips*
- On-slide:
  - Everyone pays for something, and hardly anyone writes it down
  - Working out who owes whom is slow and awkward
  - You choose the users and the solution, as long as you can say why
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cả khoá làm chung đề tài splitting costs on group trips, từ Discover đến Deliver trong sáu tuần.
  - Chắc nhiều bạn gặp cảnh về đến nhà rồi mà nhóm chat vẫn hỏi ai chuyển cho ai.
  - Người này trả, người kia trả, hiếm ai ghi lại, nên tính ai nợ ai vừa chậm vừa ngại.
  - Bạn chọn người dùng là bạn bè, đồng nghiệp hay gia đình, miễn nói được vì sao. Giải pháp không nhất thiết là app.
  - Muốn làm project thật của mình cũng được. Với đề tài chung, chúng ta chỉ dùng dữ liệu giả.

  > Chuyến đi gần nhất của bạn, ai là người tính tiền?
- 🎨 Visual hint: SPLIT. Trái: ba dòng ngăn bằng đường kẻ, dòng cuối chữ tím; phải: line-art ba người quanh một tờ hoá đơn. Mỗi click hiện một dòng.

---

### FEATURE GRID · Practice scenarios
- Status: Ẩn trên deck.
- Slide: `topic-scenarios`
- Kicker: Scenarios
- Title: Which one will *you tackle?*
- On-slide:
  - Paying up front at midnight
  - Log the taxi fare in seconds before you forget
  - Shared table, separate orders
  - Everyone pays for what they ate
  - Settling up at home
  - See who owes whom and pay in one transfer
  - Private spending
  - See your share without exposing others’
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Bốn tình huống này lấy từ project brief, bạn chọn một cái làm bạn tò mò và có người để hỏi.
  - 1. Paying up front at midnight
    - Ghi tiền taxi trong vài giây trước khi quên.
  - 2. Shared table, separate orders
    - Ăn chung bàn mà ai trả phần nấy.
  - 3. Settling up at home
    - Về nhà xem ai nợ ai và chuyển một lần.
  - 4. Private spending
    - Biết phần mình mà không lộ chi tiêu người khác.
    - (tùy chọn) Tài liệu nền còn tình huống khó hơn, như người đến muộn hay nợ chéo nhiều vòng. Phỏng vấn ở Lesson 3 xong bạn đổi vẫn được.

  > Trong bốn tình huống này, bạn từng gặp cái nào?
- 🎨 Visual hint: Bốn card trắng ngang hàng, mỗi card một line-art (taxi dưới trăng, hai đĩa ăn, hai người chuyển tiền, ổ khoá). Mỗi click hiện một card.

---

### FEATURE GRID · Practice resources
- Slide: `topic-resources`
- Kicker: Resources
- Title: What you have *to get started*
- On-slide:
  - [Project brief](https://vannguyen2910.github.io/ai-design-workflow/project/brief/)
  - Read the brief and see each week’s work
  - [Project context](https://vannguyen2910.github.io/ai-design-workflow/project/context/)
  - Learn the context and pick up research questions
  - [Project folder template](https://github.com/vannguyen2910/ai-design-workflow-template)
  - Use as is or make it your own
  - [Sample project: Delivery App](https://github.com/vannguyen2910/ai-design-workflow/blob/main/assets/starter-files/course-case/case-card.md)
  - Check the worked example when stuck or behind
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Để bắt đầu, bạn có bốn thứ. Tên trên slide là link, bấm là mở.
  - 1. Project brief
    - Bạn đọc brief để thấy việc của từng tuần.
  - 2. Topic primer
    - Tài liệu nền giúp hiểu bối cảnh và gợi câu hỏi research.
  - 3. Project folder template
    - Bạn dùng nguyên hoặc sửa theo cách của mình.
  - 4. Sample project: Delivery App
    - Khi kẹt hoặc trễ thì xem ví dụ đã làm sẵn.
    - Mỗi tuần học lý thuyết thứ Năm, làm practice ở nhà và nộp Chủ nhật, mentor sửa và chọn bài showcase. Tuần này bạn dựng folder, viết data rules và bản nháp đầu về sản phẩm, người dùng, job chính.

  > Để bắt đầu, bạn còn thiếu gì không?
- 🎨 Visual hint: Bốn card trắng ngang hàng, tên card là link màu tím, mỗi card một line-art (tờ đề bài, quyển sách, folder, điện thoại). Mỗi click hiện một card.

---

### MILESTONE · Homework
- Slide: `0d00e120`
- Title: Homework
- On-slide:
  - What to do before Sunday
- Speaker notes:
  - Trước buổi Chủ nhật, bạn có hai việc làm ở nhà: dựng project folder, rồi push lên Git và bật trang live.

---

### PRACTICE · Keep the project going
- Kicker: Practice
- Title: A folder,\n*before Sunday*
- On-slide:
  - Build the project folder (Homework)
  - Set up your local project folder
  - Add relevant product context
  - Set up README and rules files
  - Decorate your hub (index.html)
  - Push to Git and go live (Homework)
  - Create a repository for your project folder
  - Push the folder to it
  - Turn on GitHub Pages and share the link
- Ví dụ: Thiết lập local project folder, viết data rules, viết product context, dựng README và các file rules (AI soạn nháp), trang trí hub (index.html); rồi push lên Git và bật trang live.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - 1. Build the project folder
    - Bạn dựng folder trên máy, thêm context của product, rồi dựng README và các file rules. Bạn nhờ AI soạn nháp, sau đó đọc lại từng dòng. Cuối cùng bạn trang trí hub của mình (index.html) cho đẹp.
    - Viết data rules trước rồi mới đưa tài liệu thật cho AI. Chưa chắc thì dùng dữ liệu giả.
  - 2. Push to Git and go live
    - Bạn tạo repo, push folder lên, bật GitHub Pages và gửi link.
    - Chỉ làm bước này khi folder toàn dữ liệu giả. Project thật mà không muốn công khai thì báo mentor.
    - Chủ nhật chúng ta tạo skill và agent ngay trong folder này.
- 🎨 Visual hint: Hai card ngang hàng, mỗi card có icon, nhãn pill Homework, tiêu đề lớn và các dòng bắt đầu bằng chấm tím. Mỗi click hiện một card.

---

## 5. GitHub cho người làm product

---

### DIAGRAM · GitHub vocabulary
- Kicker: Vocabulary
- Title: Key *terms* to remember
- On-slide:
  - Commit
  - Saves your latest changes as one version
  - Push
  - Sends your commits from your computer to GitHub
  - Pull request
  - A request to merge a draft into the main version, where review happens
  - Run localhost
  - Run and preview a working version right on your computer
- Ví dụ: Commit "thêm 20 review đã gắn tag"; branch để thử hướng onboarding mới mà bản chính vẫn nguyên.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Thêm bốn từ nữa, chúng ta lấy ví dụ một project app.
  - 1. Commit
    - Lưu thay đổi thành một phiên bản kèm lời nhắn, ví dụ “thêm 20 review đã gắn tag”.
  - 2. Push
    - Gửi commit từ máy lên GitHub. Trước đó mọi thứ chỉ nằm trên máy bạn.
  - 3. Pull request
    - Đề nghị đưa bản nháp vào bản chính. Đây là chỗ bạn review output của AI, xem từng thay đổi rồi duyệt hoặc yêu cầu sửa.
  - 4. Run localhost
    - Chạy xem thử prototype ngay trên máy, thường ở địa chỉ dạng localhost:3000. Ổn rồi mới push.

  > AI vừa dựng xong màn thanh toán mới, bạn push hay run localhost trước?
- 🎨 Visual hint: Lưới bốn card (hai hàng hai cột): Commit, Push, Pull request, Run localhost; mỗi card có icon, tên lớn và một câu.

---

### DIAGRAM · How a repo works
- Kicker: Workflow
- Title: How a repo *works*
- Ví dụ: Bạn chỉ đạo AI coding tool, xem thử bằng run localhost, ổn mới push lên repo; teammate pull về hoặc gửi pull request.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đặt mấy từ đó vào một bức tranh ai làm gì với repo, đọc theo mũi tên.
  - Trên máy, bạn điều khiển công cụ AI sửa file trong folder.
  - Bạn run localhost xem thử, chưa ổn thì bảo AI sửa tiếp.
  - Ổn rồi thì commit và push lên một branch. AI cũng chạy được lệnh git nếu bạn cho phép, nên bạn giữ quyền duyệt ở bước này.
  - Trên GitHub bạn mở pull request, teammate xem, comment, duyệt rồi mới đưa vào bản chính.
  - Teammate pull về máy để dùng bản mới. Mỗi công cụ chạy git hơi khác, nên bạn check công cụ mình dùng.

  > Trong luồng này, bước nào bạn ngại nhất khi để AI làm thay?
- 🎨 Visual hint: Sơ đồ hai vùng: "Trên máy bạn" (Bạn, AI coding tool, Folder project) và "Trên GitHub" (Repo, Teammate); mũi tên tím Push nối hai vùng, chú thích "Bạn duyệt trước khi push".

---

### COMPARE · Main and branch
- Slide: `main-branch`
- Kicker: Compare
- Title: Main and *branch*
- On-slide:
  - Main: The version everyone uses
  - Branch: Try changes here; main stays untouched
  - Commit → Pull request → Merged after review
- Speaker notes:
  - Ví dụ trong một project, chúng ta muốn thử một hướng onboarding mới mà chưa chắc.
  - 1. Main
    - Đường dưới là the version everyone uses, bản cả team đang dùng.
  - 2. Branch
    - Đường trên là nơi try changes here. Bạn sửa, commit nhiều lần, hỏng thì bỏ branch mà main vẫn nguyên.
    - Ổn rồi thì mở pull request, teammate xem từng thay đổi trước khi đưa vào main.

  > Trong công việc của bạn, thay đổi nào nên thử trên branch trước?
- 🎨 Visual hint: Sơ đồ: đường main nằm ngang ở dưới, branch tách lên trên với ba commit rồi ghép lại qua pull request. Mỗi click hiện một lớp.

---

### PROCESS · Publish the hub
- Kicker: How to
- Title: Publish the hub *as a live site*
- On-slide:
  - 01
  - Put the cleaned-up copy in a Public repo
  - AI builds index.html; you read the file list before pushing
  - 02
  - Turn on GitHub Pages
  - Settings → Pages → Deploy from a branch → main → /(root) → Save
  - 03
  - Open the link in a private window
  - account-name.github.io/repo-name, after a minute or two
- Ví dụ: Hub của Delivery App: push bản đã ẩn danh, bật Pages, gửi link cho mentor xem.
- Câu hỏi hay gặp: "Muốn cập nhật hub, chúng ta có phải làm lại từ đầu không?" Trả lời: không. Nói "Lưu và đăng lên", link giữ nguyên.
- Speaker notes:
  - Push đưa file lên GitHub, còn publish là cho người khác mở bằng link. Trình duyệt hiện file .md như chữ thường, nên bạn nhờ AI dựng một file index.html.
  - 1. Put a clean copy in a Public repo
    - Bạn đọc danh sách file AI sắp push. Đây là chỗ cuối để chặn dữ liệu chưa ẩn danh, mật khẩu, API key hay file công ty.
  - 2. Turn on GitHub Pages
    - Vào Settings, Pages, chọn Deploy from a branch, main, /(root), rồi Save.
  - 3. Open the link in a private window
    - Chờ một hai phút, mở account-name.github.io/repo-name bằng cửa sổ ẩn danh để thấy đúng cái người khác thấy. Báo 404 thì check repo đã Public và Pages đã chọn đúng.
    - Cập nhật thì nói “Lưu và đăng lên”. Bật Pages và chuyển Public là việc bạn tự làm, chỉ khi folder toàn dữ liệu giả. Muốn gỡ thì tắt Pages hoặc xoá repo.

  > Hub của bạn nên mở cho ai xem: mentor, team hay chỉ mình bạn?
- 🎨 Visual hint: SPLIT. Trái: ba bước đánh số tím; phải: hai ảnh chụp GitHub Pages (trang cài đặt và trang hiện link), bo góc, không viền.

---

### IMAGE · Demo video of Practice 1.1: set up a project folder and publ
- Title: (không có, ảnh tràn slide)
- On-slide:
  - Ảnh: Demo video of Practice 1.1: set up a project folder and publish it
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes: (không có)

---

## 6. Kết

---

### NUMBERED · Next session
- Slide: `f93e9207`
- Title: Next session
- On-slide:
  - Homework review
  - Agents and Data Safety
  - Agent and skill practice
- Speaker notes:
  - Buổi tới chúng ta review homework, rồi học về agent và Data Safety, sau đó thực hành agent và skill.
  - Bạn nhớ dựng project folder trước, vì skill và agent sẽ nằm trong đó.

---

### STATEMENT · Closing thought
- Kicker: Takeaway
- Title: Set it up once, build on it every day
- On-slide:
  - Winnie Nguyen
  - Nguyenphuctuongvan@gmail.com
- Ví dụ: Không cần. Slide kết.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cảm ơn các bạn. Folder, rules và skill bạn dựng một lần thì những buổi sau dùng lại được.
  - Về nhà bạn cứ thử thoải mái, và nhớ check dữ liệu trước khi dán.
  - Làm xong bước product-and-users trong bài tập, bạn gửi cây folder và file product để nhận feedback.
  - Còn câu hỏi thì cứ hỏi, ai cần giúp dựng folder thì ở lại.
- 🎨 Visual hint: Nền tím đặc, chữ trắng: kicker, title lớn "Set it up once, build on it every day", tên và email người dạy.

---

## Appendix. Slides in the deck Appendix

> Các slide dưới divider Appendix trong deck. Chiếu khi học viên hỏi hoặc còn thời gian.

---

### SECTION DIVIDER · Appendix
- Slide: `divider-a`
- Title: Appendix
- On-slide:
  - A
  - Further reading
- Speaker notes: (không có)

---

### COMPARE · What AI is good at, where it falls short
- Status: Ẩn trên deck.
- Kicker: Evidence
- Title: What is AI good at,\n*and where does it fall short?*
- On-slide:
  - AI does well
  - Small tasks with clear, quickly checked outputs
  - Summaries, drafts, transcription
  - Tasks within the model’s capability
  - Output you can verify in minutes
  - AI still struggles
  - Long, multi-step tasks that need judgement
  - Long chains of dependent steps
  - Work experienced people already know well
  - AI-made code and datasets are only first drafts
- Ví dụ: Thời gian viết giảm khoảng 40% (453 người, 2023); developer giàu kinh nghiệm chậm hơn 19% trên codebase quen thuộc (16 developer, đầu 2025).
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Quay lại bảng ice breaker: ý nào ở cột "bất ngờ" và cột "bực" khớp với hai cột của slide này?
  - Slide này cho biết what AI does well và where it still struggles (nguồn [13] đến [19]).
  - Bên trái có số đo:
    - Thời gian viết giảm khoảng 40% (453 người, 2023)
    - Task nằm trong khả năng của mô hình nhanh hơn khoảng 25% (758 consultant, 2023)
    - Một task code độc lập nhanh hơn khoảng 55% (95 developer, 2022)
  - Bên phải cũng có số đo:
    - Developer giàu kinh nghiệm chậm hơn 19% trên codebase quen thuộc (16 developer, đầu 2025; METR nay ghi kết quả này đã cũ)
    - Agent tốt nhất tự hoàn thành khoảng 2,5% dự án freelance thật khi ra mắt (2025). Các cập nhật sau đó cao hơn nhiều (bảng xếp hạng 22/10/2026: trên 21%)
  - Với tổng hợp nghiên cứu UX bằng AI: phiên âm hữu ích nhưng cần kiểm lại, còn phần code và nhóm dữ liệu do AI tạo chỉ là bản đầu (NN/g).
  - Đây là bằng chứng từ nghiên cứu và benchmark, và nó đổi theo từng phiên bản mô hình. Đừng nói "AI luôn yếu" hay "AI luôn mạnh". Slide này khoảng hai phút.
  - Câu hỏi cho lớp: Việc nào chúng ta đang giao cho AI mà thật ra là một chuỗi dài nhiều bước?
- 🎨 Visual hint: Hai card: trái nền trắng "AI làm tốt", phải nền tối "AI còn yếu"; mỗi card có icon, một câu mô tả và ba dòng tick.

---

### DIAGRAM · Two-way ID links
- Status: Ẩn trên deck.
- Kicker: The link chain
- Title: Every ID *links both ways*
- On-slide:
  - User need
  - Customers abandon
  - carts before paying
  - Opportunity
  - Cut abandonment
  - at checkout
  - Hypothesis
  - Show the total early
  - and fewer people
  - abandon carts
  - Decision
  - Show the total
  - inside the cart
  - Test
  - 5 customers
  - try ordering
  - Metric
  - 4/5 finish
  - without help
- Ví dụ: Delivery App: User need, Opportunity, Hypothesis, Decision (tô tím), Test, Metric nối hai chiều.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Mỗi opportunity, hypothesis, decision, principle check, test và metric có một ID ngắn (O1, H1, D1, P1, T1, M1). Trong hub, mỗi ID link tới nơi định nghĩa nó và mọi chỗ nhắc tới nó.
  - Links both ways nghĩa là từ một decision, chúng ta đi ngược ra user need và đi xuôi ra test và metric.
  - Đây là điểm làm nên hub: cross-link. Không có chúng thì hub chỉ là một thư mục báo cáo.
  - Ví dụ Delivery App trên slide do mình viết để minh hoạ, không phải dữ liệu thật. Principle check (P1...) không vẽ trên slide cho gọn, mình nhắc miệng.
- 🎨 Visual hint: Một hàng sáu ô nối bằng mũi tên hai chiều, ô Decision nền tím; mỗi ô có chú thích nhỏ bên dưới.

---

### DIAGRAM · The hub grows in four stages
- Status: Ẩn trên deck.
- Kicker: The hub grows
- Title: The hub grows *across four stages*
- On-slide:
  - Discover
  - Scope
  - Evidence
  - Define
  - Problem brief
  - Develop
  - Options, flows, prototype
  - Alignment check
  - Deliver
  - Findings
  - Project log
- Ví dụ: Buổi 1 có Overview; Discover thêm Scope, Evidence; Define thêm Problem brief; Develop thêm Options, Alignment check; Deliver thêm Findings.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - The hub grows across four stages, không dựng một lần ở cuối. Mỗi giai đoạn thêm các trang của nó:
  - Lesson 1: Overview
  - Discover (Lesson 3 và 4): Scope, Evidence
  - Define (Lesson 5 và 6): Problem brief
  - Develop (Lesson 7 đến 10): Options, flows và prototype; Alignment check
  - Deliver (Lesson 11 và 12): Findings. Project log thì ghi suốt khoá, mỗi decision một dòng
  - Đến Lesson 12, hub hoàn thiện và đó là output cuối của khoá.
- 🎨 Visual hint: Hai hình thoi Double Diamond (hình đầu tô tím nhạt) và bốn cột giai đoạn, mỗi cột xếp các ô trang của hub.

---

### TABLE · Sharing the hub
- Status: Ẩn trên deck.
- Kicker: Sharing the hub
- Title: Let others see the hub
- On-slide:
  - Option
  - Who converts to HTML
  - Good for
  - The course script, or Pandoc
  - Runs on your machine, outputs one HTML file
  - Small hubs sent by email or chat
  - MkDocs, Docusaurus, Quartz
  - Reads the folder, builds a site with menu and search
  - Large hubs with many readers
  - GitHub Pages, Notion, Confluence
  - The platform renders it
  - Teams already on that platform
  - Obsidian Publish
  - A paid service
  - Notes written in Obsidian
  - Browsers don’t render markdown, so it always needs converting to HTML. Before choosing, ask: who can see it?
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phần HTML ở trước nói cách dựng một file HTML từ markdown. Slide này trả lời: khi nhiều người cần xem hub, có những cách nào?
  - Trình duyệt chỉ hiện file .md như chữ thường, nên cách nào cũng cần một bước chuyển markdown sang HTML. Bốn cách:
    - Script của chương trình hoặc Pandoc: chạy trên máy chúng ta, ra một file HTML gửi được qua email hoặc chat. Đây là cách chương trình dùng
    - MkDocs, Docusaurus, Quartz: đọc cả folder, ra một site có menu và tìm kiếm. Các team kỹ thuật hay dùng khi tài liệu lớn lên, ví dụ Backstage TechDocs của Spotify dùng MkDocs
    - GitHub Pages, Notion, Confluence: nền tảng tự hiển thị, hợp khi team đã dùng sẵn
    - Obsidian Publish: dịch vụ trả phí, hợp với ghi chú viết trong Obsidian
  - Before choosing, ask: who can see it. Site GitHub Pages có thể công khai dù repository là private. Bản publish chỉ nên chứa dữ liệu đã ẩn danh và được phép chia sẻ.
  - Nguồn là tìm kiếm web, chưa có số liệu mức độ phổ biến của từng cách trong các công ty, nên đây là các lựa chọn hay gặp, chưa phải xếp hạng.
  - Câu hỏi cho lớp: Ở chỗ chúng ta làm, người khác thường xem tài liệu ở đâu?
- 🎨 Visual hint: Bảng dạng hàng như slide Nguồn của Lesson 3, hàng đầu nền tối (cách chương trình dùng); một thanh nền vàng bên dưới cho câu chốt. Nằm trong Appendix, sau slide Hub lớn dần.

---

### NUMBERED · Four concepts
- Status: Ẩn trên deck.
- Kicker: Concepts
- Title: Four concepts\n*to know today*
- On-slide:
  - Everything AI can see
  - The brief, 20 reviews and persona you paste into the chat
  - Use only what you provide
  - Ask AI to answer only from your 20 reviews, no outside knowledge
  - Confident and made up
  - AI quotes a customer line that appears in none of the 20 reviews
  - Not AI-generated
  - AI drafts interview questions; you cut the leading ones and finalise
- Ví dụ: Brief, 20 review và persona dán vào chat là context; AI trích câu không có trong 20 review là hallucination.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Năm thuật ngữ còn lại là AI chat tool, AI coding tool, context window, connector và reusable instructions. Chúng nằm trong pre-read và được dạy lại đúng buổi cần, chủ yếu là buổi 7. Agent thì mình giới thiệu ngay ở phần sau.
  - Nối với demo vừa rồi: project mẫu là context. Câu "chỉ dùng project mẫu" là grounding. Còn lời khuyên rất tự tin của bản mơ hồ là ví dụ của hallucination.
  - AI-assisted và AI-generated chúng ta đã nói ở đầu buổi, qua ý AI soạn nháp còn bạn kiểm tra và quyết định.
  - Slide này khoảng một phút, hai slide tiếp theo khoảng ba phút rưỡi.
  - Câu hỏi cho lớp: Trong demo, cái nào là thứ bạn đưa cho AI, cái nào là điều AI tự thêm vào?
- 🎨 Visual hint: Lưới 2x2 bốn card nền trắng: Context, Grounding, Hallucination, AI-assisted; mỗi card có icon, tên, một câu định nghĩa và một ví dụ ở đáy.

---

### IMAGE · The bottleneck moves
- Status: Ẩn trên deck.
- Kicker: Before and after AI
- Title: When AI speeds things up,\n*where does the bottleneck go?*
- On-slide:
  - Before AI
  - The bottleneck is implementation, so building takes time.
  - After AI
  - Implementation widens, but verification stays narrow, so unchecked work piles up there.
- Ví dụ: AI cho mười hướng thiết kế trong vài phút, còn chọn hướng đúng và kiểm tra với người dùng thật vẫn tốn thời gian như trước.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là hình minh hoạ từ cộng đồng, không phải số liệu. Nói rõ với lớp và đừng trình bày như một phát hiện nghiên cứu.
  - Hình trên là trước AI: nút thắt nằm ở implementation. Dòng ý tưởng bị siết lại ở đó, nên làm ra sản phẩm tốn thời gian.
  - Hình dưới là sau AI: implementation được nới ra, ý tưởng đi vào nhiều hơn và nhanh hơn. Nhưng verification vẫn là một ống hẹp, nên phần việc chưa kiểm tra dồn lại ở đó.
  - Với người làm product thì dễ hình dung: AI cho chúng ta mười hướng thiết kế trong vài phút, còn việc chọn hướng nào đúng và kiểm tra nó với người dùng thật vẫn tốn thời gian như trước. Bước kiểm tra là nơi giá trị của chúng ta nằm.
  - Chưa có nguồn nào đo trực tiếp điều này ở công việc design, nên áp vào design là suy luận của mình.
  - Nguồn hình: ảnh lưu truyền trên mạng, chưa truy ra tác giả [to confirm]. Xác nhận nguồn trước khi đưa deck lên site công khai.
  - Slide này khoảng một phút rưỡi.
  - Câu hỏi cho lớp: Trong công việc của bạn, phần nào đang được AI làm nhanh hơn, và ai đang kiểm tra phần đó?
- 🎨 Visual hint: Hai ảnh minh hoạ cạnh nhau (Software before AI và Software after AI, hình phễu thắt cổ chai), mỗi ảnh có nhãn Trước AI, Sau AI và một câu.

---

### DIAGRAM · Connector and reusable instructions
- Status: Ẩn trên deck.
- Kicker: Terms
- Title: Connect once.\n*Reuse your rules.*
- On-slide:
  - Connector (MCP)
  - Plugs your design files or docs into the AI tool
  - design file
  - AI tool
  - Reusable instructions
  - Rules written once, reused many times
  - AGENTS.md
  - chat 1
  - chat 2
  - chat 3
  - Before connecting, know what it can read and change
- Speaker notes:
  - Connector giống một cái USB: cắm giữa file của bạn và công cụ AI để AI đọc được thứ bạn đang làm
  - Trước khi kết nối, xác định nó đọc và sửa được những gì, và áp data rules như khi dán
  - Reusable instructions gồm skills, file luật của project và project memory; `AGENTS.md` trong project folder là ví dụ đầu tiên
  - Dạy sâu ở buổi 7
- 🎨 Visual hint: Hai card: trái nền trắng Connector (MCP) với hình file design nối công cụ AI, phải nền tối Reusable instructions với AGENTS.md nối ba hội thoại; câu lưu ý ở đáy.

---

### COMPARE · What to know, what not yet
- Status: Ẩn trên deck.
- Kicker: For you
- Title: What to know,\n*and what can wait*
- On-slide:
  - Know now
  - A repo is the project folder, pushed to GitHub
  - A commit is a saved checkpoint you can read back
  - A pull request is where you review AI output
  - Read README.md and AGENTS.md
  - Can wait
  - Typing terminal commands
  - Resolving merge conflicts
  - Managing complex branches
  - AI or a developer can handle this for you
- Ví dụ: Ai đang giữ repo của team bạn? Đó là người nên làm quen.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide này để lớp yên tâm: chúng ta chỉ cần biết đủ để đọc và trao đổi, không cần trở thành developer. Mình thấy đây là slide quan trọng nhất của phần GitHub.
  - Cần biết:
    - Repo là folder của project, nằm trên GitHub sau khi push
    - Commit là một lần chốt, và chúng ta đọc được lịch sử để biết ai đổi gì
    - Pull request là chỗ review output của AI
    - Đọc được README.md và AGENTS.md
  - Chưa cần biết: gõ lệnh terminal, giải xung đột khi ghép branch, quản lý nhiều branch phức tạp. Công cụ AI hoặc developer làm giúp chúng ta phần này.
  - Nếu chúng ta đang nghĩ "mình không phải dev": việc của chúng ta ở đây là đọc, review và quyết định.
  - Đây cũng là điểm nối sang phần tiếp theo.
  - Câu hỏi cho lớp: Trong công việc hiện tại, ai đang giữ repo của team chúng ta? Đó là người nên làm quen, vì hỏi họ sẽ học nhanh hơn đọc tài liệu.
- 🎨 Visual hint: Hai card: trái nền tối "Cần biết" với icon tick vàng, phải nền trắng "Chưa cần biết" với icon gạch ngang; mỗi card bốn dòng.

---

### DIAGRAM · AI and GitHub
- Status: Ẩn trên deck.
- Kicker: Why
- Title: AI and *GitHub*
- On-slide:
  - AI works on folders
  - Agents read and edit files inside the repo
  - Everything it needs is in one place
  - Mistakes are reversible
  - Every change has a history
  - If AI breaks it, roll back
  - Common ground for tools
  - Many AI tools read the same repo
  - Switch tools without starting over
- Ví dụ: AI sửa mạnh tay mà vẫn quay lại được nhờ lịch sử thay đổi; một repo mở được ở nhiều công cụ AI.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Có ba lý do AI hay đi cùng GitHub.
  - Một, công cụ AI làm việc trên folder: agent đọc và sửa file ngay trong repo, và GitHub là nơi folder đó thường nằm.
  - Hai, lịch sử thay đổi giúp chúng ta yên tâm. AI có sửa mạnh tay thì vẫn quay lại được. Nối lại slide "Trông đã xong. Có đúng không?".
  - Ba, nhiều công cụ AI dùng GitHub làm điểm chung, nên một repo mở được ở nhiều công cụ và đổi công cụ không phải làm lại từ đầu.
  - Đây là thực tế phổ biến chứ không phải luật bắt buộc, và nó đổi theo công cụ. Đừng nói "AI chỉ chạy được với GitHub".
  - Câu hỏi tiếp theo: khi agent mở một repo, nó đọc gì đầu tiên?
  - Câu hỏi cho lớp: Chúng ta từng sợ AI sửa hỏng bản đang có chưa? Lịch sử thay đổi giải đúng nỗi sợ đó.
- 🎨 Visual hint: Ba card cạnh nhau, mỗi card có icon, tiêu đề đậm và hai dòng ngắn.

---

### DIAGRAM · One request, many steps
- Status: Ẩn trên deck.
- Hidden: có (ẩn trên deck, nằm trong Appendix)
- Kicker: Agent
- Title: Chat vs Agent\n*what’s the difference?*
- On-slide:
  - Chat
  - You ask, AI answers
  - Prompt
  - Answer
  - Agent
  - You set a goal; AI takes steps, runs commands, delivers an outcome
  - Goal
  - Read files
  - Edit files
  - Run commands
  - Outcome
  - Loop: read, edit, run until done
- Ví dụ: Delivery App: nhờ chat tóm tắt một đoạn ghi chú, còn nhờ agent đọc cả folder research và dựng bản tổng hợp kèm nguồn.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chat là một lượt hỏi đáp. Agent nhận một mục tiêu rồi tự đọc file, sửa file, chạy lệnh và báo lại khi xong.
  - Ví dụ với app giao đồ ăn:
    - nhờ chat thì chúng ta tóm tắt một đoạn ghi chú hay có thể hoàn thành 1 task nhỏ nhưng phải chỉnh sửa nhiều lần cho tới khi nó làm chính xác, nhưng chưa chắc lần sau nó làm đúng
    - còn nhờ agent thì nó đọc cả folder research và dựng bản tổng hợp kèm nguồn nghiên cứu.
  - AI coding tool thường hoạt động theo kiểu này.
  - Câu trả lời của agent chỉ là bản tóm tắt, kết quả thật nằm trong folder.
  - Agent vẫn hallucinate: nó có thể báo "xong" khi chưa xong. Vì vậy chúng ta luôn mở file ra kiểm tra.
  - Rules, skill và connector đã học ở phần 02 và 03: đó là thứ một agent dùng để biết luật, biết cách làm và với tới dữ liệu.
  - Slide này khoảng hai phút.
- 🎨 Visual hint: Hai hàng sơ đồ ngang: Chat (Prompt rồi Câu trả lời) và Agent (Mục tiêu, Đọc file, Sửa file, Chạy lệnh, Báo cáo kèm folder) với vòng lặp ở dưới.

---

### DIAGRAM · What you take home
- Status: Ẩn trên deck.
- Kicker: What you’ll get
- Title: Outcomes of AI Design Workflow
- On-slide:
  - Hub
  - O1
  - D1
  - T1
  - 01
  - One shared brain
  - Every project output on one linked site, from decisions to evidence.
  - AGENTS
  - Context
  - Tools
  - Learn
  - 02
  - A full project folder
  - Your project’s context, learnings, tools and AGENTS.md.
  - 03
  - A portfolio piece
  - From business question to tested prototype, ready for handoff.
- Ví dụ: Ba thứ mang về: One shared brain, project folder đầy đủ, một sản phẩm cho portfolio.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là what you’ll get sau 12 buổi, theo plan của chương trình
  - One shared brain nối hai thứ còn lại: a full project folder là nơi làm việc, hub là bản đọc được của cả project
  - Project là của chúng ta và hub mặc định riêng tư
  - Ba thứ này nghe còn trừu tượng. Giờ mình mở One shared brain của một project thật để chúng ta thấy nó trông ra sao.
- 🎨 Visual hint: Ba card nền trắng; mỗi card có hình line-art ở trên (sơ đồ hub, folder, cửa sổ prototype), số tím, tiêu đề và một câu.

---

### NUMBERED · Three rules
- Status: Ẩn trên deck.
- Hidden: có (ẩn trên deck, nằm trong Appendix)
- Kicker: One shared brain
- Title: Three rules\n*that keep the hub trustworthy*
- On-slide:
  - 01
  - AI never edits raw sources
  - If a summary is wrong, the source is still there to check.
  - 02
  - Every note has an ID
  - Each insight can point to the notes behind it.
  - RET-02 | verbatim quote
  - 03
  - Quotes stay verbatim
  - AI rewrites sound better than real quotes. Session 3 checks this with a script.
  - All three live in AGENTS.md. You rewrite them in your own words when you build your project folder.
- Ví dụ: RET-02 là note số 2 của outcome RET; quote AI viết lại nghe hay hơn quote thật nên phải nguyên văn.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Quy tắc 1: nếu bản tóm tắt sai thì vẫn còn nguồn để đối chiếu. Karpathy cũng đặt nguyên tắc này: AI chỉ đọc raw sources chứ không sửa
  - Một nghiên cứu phỏng vấn 21 UX researcher, product manager và designer cho thấy phần lớn ít tin AI khi để nó rút insight. Không truy được về dữ liệu gốc là một trong các lý do, bên cạnh kết quả không ổn định, thiếu ý, và quote bịa hoặc gán sai người
  - Quy tắc 2: mỗi note có một ID, ví dụ `RET-02` là note số 2 của outcome RET. Nhờ vậy một insight chỉ ra được nó dựa vào note nào
  - Quy tắc 3: người thật nói câu dở dang, còn quote AI viết lại nghe tự nhiên hơn nên khó bắt; buổi 3 dạy cách kiểm điều này bằng chương trình. Trong note, mỗi quote ghi kèm mã transcript và số lượt, ví dụ `(I01, turn 04)`
  - Ba quy tắc nằm trong `AGENTS.md`; bạn viết lại bằng lời của mình khi dựng project folder

  > Quy tắc nào chúng ta dễ vi phạm nhất khi làm việc gấp?
- 🎨 Visual hint: Ba card đánh số 01 đến 03, cả ba card nền trắng; card giữa có dòng mono ví dụ ID RET-02; dòng ghi chú nhỏ ở đáy.

---

### PROCESS · The shared ID thread
- Status: Ẩn trên deck.
- Hidden: có (ẩn trên deck, nằm trong Appendix)
- Kicker: The thread
- Title: Shared IDs\n*link the hubs*
- On-slide:
  - BIZ-01
  - New customers order again within 30 days
  - DES-O2
  - Customers don’t know the cut-off is final
  - DES-D3
  - Show the cut-off before payment
  - TEC-C1
  - The payment gateway sets the cut-off
  - Each item has an ID and names the IDs it relies on: DES-D3 relies on DES-O2 and TEC-C1. Three rules: IDs never change, never get reused, one prefix per function. Illustrative only.
- Ví dụ: Mục tiêu business BIZ-01 nối tới opportunity DES-O2; decision DES-D3 dựa vào DES-O2 và ràng buộc kỹ thuật TEC-C1.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Mỗi mục mang ID và nêu ID của mục nó dựa vào. Ở ví dụ này, hạn chốt do cổng thanh toán đặt ra từ trước, nên decision DES-D3 dựa vào cả opportunity DES-O2 lẫn ràng buộc TEC-C1. Nhờ các ID đó, AI đi được từ test ngược về mục tiêu business qua cả ba hub
  - Hub của bạn đã dùng ý này ở quy mô nhỏ: note ID như `RET-02`, insight ID như `IN-01`
  - Ba quy tắc cho ID: không đổi, không dùng lại, mỗi chức năng một tiền tố để không trùng; BIZ, DES, TEC chỉ là tiền tố minh hoạ, không phải chuẩn
  - Các hub cần thêm vài field chung như owner, status, version
  - Hai rủi ro: hai hub cùng ID nhưng khác cấu trúc thì phép nối sai mà không báo lỗi; và AI nối nhanh nhưng bạn vẫn mở cả hai nguồn để kiểm tra
  - Câu hỏi cho lớp: Mục nào trong project của chúng ta nên có ID trước?
- 🎨 Visual hint: Bốn card nối nhau theo chuỗi (BIZ-01, DES-O2, DES-D3, TEC-C1), cả bốn card nền trắng; mỗi card có ID mono, tên và một câu; ba quy tắc ID ở dòng cuối.

---

### MILESTONE · Quick check
- Status: Ẩn trên deck.
- Hidden: có (ẩn trên deck, nằm trong Appendix)
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes: (không có)
- 🎨 Visual hint: TYPOGRAPHIC. Nền tím; line-art trắng hai người đang trò chuyện phía trên tiêu đề.

---

### NUMBERED · Quick check 1
- Status: Ẩn trên deck.
- Hidden: có (ẩn trên deck, nằm trong Appendix)
- Kicker: Quick check
- Title: What reduces hallucination *when you ask AI about a project?*
- On-slide:
  - A · Limit AI to the material you provide
  - B · Ask for a source for every point
  - C · Let AI answer “unknown” when it isn’t sure
  - D · Keep asking until AI sounds more certain
  - E · Paste in as many documents as possible
  - Hiện sau một click: Answer: A, B, C. AI invents less when it uses the right material, cites sources and may say it doesn’t know.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Câu hỏi cho lớp: what reduces hallucination when you ask AI about a project? Câu này có hơn một đáp án đúng, mỗi người gõ các chữ cái vào chat.
  - Đáp án hiện ở lần click kế tiếp: A, B, C.
    - A, B và C đều cho chúng ta một chỗ để kiểm tra lại câu trả lời.
    - D sai vì câu trả lời nghe chắc hơn chưa chắc đúng hơn.
    - E sai vì tài liệu dài và lộn xộn làm AI dễ bỏ sót chi tiết.
- 🎨 Visual hint: TYPOGRAPHIC. Năm lựa chọn chữ cái tím, ngăn bằng đường kẻ mảnh; khung đáp án ở dưới hiện sau một click.

---

### DIAGRAM · MCP use cases
- Status: Ẩn trên deck.
- Hidden: có (ẩn trên deck, nằm trong Appendix)
- Kicker: Use case
- Title: MCP in *product and design*
- On-slide:
  - PRODUCT: Jira, Linear (read and create tickets); Notion, Confluence (read PRDs, meeting notes); Slack (read feedback, post summaries); Analytics (ask for funnel data)
  - DESIGN: Figma (read files, design system); Miro, FigJam (read boards, journey maps); Google Drive (read old decks and docs); GitHub (read repos, pull requests)
- Ví dụ: Delivery App: nối Figma để AI đọc màn onboarding, nối Notion để đọc ghi chú research, rồi nhờ AI chỉ ra chỗ màn hình lệch với insight.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói connector là gì. Slide này cho thấy chúng ta dùng nó vào việc gì trong công việc product và design.
  - Product:
  - Jira, Linear, Asana: AI đọc ticket và backlog; ghi thì tạo ticket từ insight đã kiểm chứng
  - Notion, Confluence, Drive: AI đọc PRD, ghi chú họp và research cũ để đối chiếu với research mới
  - Slack: AI đọc thread phản hồi của khách; ghi thì đăng bản tóm tắt
  - Analytics: hỏi số liệu funnel, retention ngay trong chat thay vì mở dashboard
  - Design:
  - Figma: AI đọc thẳng file, component và variables, rồi đối chiếu màn hình với design system
  - Miro, FigJam: AI đọc board affinity hay journey map để tổng hợp
  - Google Drive, Slides: AI đọc tài liệu và deck cũ, soạn bản mới
  - GitHub: AI đọc repo và pull request, để chúng ta xem lại output của AI coding tool
  - Danh sách này là ví dụ. Connector nào có sẵn tuỳ công cụ AI và gói chúng ta đang dùng, nên kiểm tra trong cài đặt của công cụ.
  - Đọc ít rủi ro hơn ghi. Với việc ghi, nên để AI hỏi lại chúng ta trước khi làm, và chỉ nối phần cần thiết. Phần Data Safety nói kỹ hơn.
  - Ví dụ trong Delivery App: nối Figma để AI đọc màn onboarding, nối Notion để đọc ghi chú research, rồi nhờ AI chỉ ra chỗ màn hình lệch với insight.

  > Trong các connector này, cái nào chúng ta muốn nối đầu tiên, và AI chỉ đọc hay được ghi?
- 🎨 Visual hint: TYPOGRAPHIC. Hai cột không khung như slide What/Why/When, nhãn PRODUCT và DESIGN, mỗi cột bốn dòng tên công cụ đậm và một việc ngắn; câu chốt về đọc và ghi ở đáy.

---

### COMPARE · Folder + GitHub, or Notion
- Status: Ẩn trên deck.
- Hidden: có (ẩn trên deck, nằm trong Appendix)
- Kicker: Compare
- Title: Why the Hub is *folder + GitHub*
- On-slide:
  - Notion + MCP
  - AI goes through a connector
  - Only does what the connector allows
  - Page-level history
  - Hard to compare line by line
  - Tied to one platform
  - Needs an account and a live connection
  - Data sits in an outside service
  - Passes through a third party when AI reads
  - Folder + GitHub
  - AI works directly on files
  - Reads and edits markdown in the folder
  - History you can roll back
  - Git records every change; roll back if AI breaks it
  - No tool lock-in
  - Many AI tools open the same folder
  - Your data stays with you
  - Private by default, on your machine and in your repo
  - Notion is still great for reading. The Hub needs AI to write, trace and check.
- Ví dụ: Tài liệu project nằm ở Notion thì cứ nối MCP để AI đọc; Hub cần AI ghi, lần ngược và kiểm lại nên chọn folder và GitHub.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phần One shared brain đã nói Hub là gì. Slide này trả lời câu học viên hay hỏi: sao không làm hub trên Notion rồi nối MCP?
  - Notion vẫn dùng tốt để đọc tài liệu, và mình đã nói Notion là một connector. Nhưng với Hub, mình chọn folder trên máy và GitHub vì bốn lý do:
    - AI làm việc trực tiếp trên file: agent mở folder là đọc và sửa được các file markdown trong đó. Với Notion, AI chỉ làm được những việc connector cho phép, và phải đi qua kết nối đó mỗi lần
    - Lịch sử và quay lại được: Git ghi lại từng thay đổi, AI sửa hỏng thì quay về bản trước và xem được bản nào đổi gì. Notion có lịch sử trang, nhưng khó so từng dòng thay đổi như Git
    - Không phụ thuộc một tool: folder markdown mở được ở nhiều công cụ AI, đổi tool không phải làm lại từ đầu. Hub không bị khoá vào một nền tảng, một gói trả phí hay một connector
    - Dữ liệu nằm trong tay chúng ta: hub mặc định riêng tư, nằm trên máy và trong repo của chúng ta, không đi qua dịch vụ bên thứ ba nếu chúng ta không chọn chia sẻ
  - Không có nghĩa Notion dở. Nếu tài liệu của chúng ta đã nằm ở Notion, cứ nối MCP để AI đọc. Chỉ là Hub cần AI ghi, lần ngược và kiểm lại, nên folder và GitHub hợp hơn.
  - Câu hỏi cho lớp: Tài liệu project của chúng ta đang nằm ở đâu, và AI chỉ cần đọc hay cần ghi vào đó?
- 🎨 Visual hint: Hai card so sánh: trái nền trắng "Notion + MCP", phải nền tối "Folder + GitHub"; mỗi card bốn hàng có tiêu đề đậm và mô tả nhỏ, câu kết nhỏ ở đáy.

---

### COMPARE · Before you publish
- Status: Ẩn trên deck.
- Hidden: có (ẩn trên deck, nằm trong Appendix)
- Kicker: Trade-offs
- Title: Before you *publish*
- On-slide:
  - OK to make public
  - The whole project is allowed to be public
  - New repo with only the cleaned-up copy
  - Don’t switch your working Private repo to Public
  - Check there’s no _raw-private/ or _personal/
  - Not sure, or no
  - Leave Pages off
  - Send index.html or a PDF printed from the browser
  - Or invite one person to the repo
  - A Private repo doesn’t mean a private site
  - Free GitHub Pages only works on Public repos and publishes every file.
- Ví dụ: Repo Private chứa transcript chưa ẩn danh: không đổi sang Public. Tạo repo mới chỉ có hub đã ẩn danh.
- Câu hỏi hay gặp: "Repo Private thì site cũng private?" Trả lời: không. Site GitHub Pages có thể công khai dù repo là Private; chỉ gói Enterprise Cloud mới cho publish riêng tư.
- Speaker notes:
  - Một câu hỏi quyết định nhánh: toàn bộ project có được phép công khai không? Không chắc thì chọn nhánh không công khai.
  - Nhánh công khai: GitHub Pages miễn phí chỉ chạy với repo Public và công khai mọi file trong repo. Vì vậy tạo một repo mới chỉ chứa bản đã làm sạch, không đổi repo Private đang dùng sang Public. Kiểm tra repo mới không có dữ liệu mật, thông tin cá nhân của người dùng, _raw-private/ hay _personal/.
  - Nhánh không công khai: không bật Pages. Gửi file index.html của project hoặc PDF in từ trình duyệt; hoặc mời một người xem repo ở Settings → Collaborators → Add people.
  - Site GitHub Pages có thể công khai dù repository là private; chỉ gói Enterprise Cloud mới cho publish riêng tư.
  - Hub mặc định là private. Bản publish chỉ nên chứa dữ liệu đã ẩn danh và được phép chia sẻ. Phần Data Safety ngay sau đây nói cách phân loại tài liệu.
  - Ngoài GitHub Pages còn các cách khác để đưa markdown lên web; có một slide tham khảo ở Appendix.

  > Trong project của chúng ta, phần nào được công khai và phần nào không?
- 🎨 Visual hint: TWO CARDS. Hai card: trái nền trắng "Được công khai", phải nền tối "Chưa chắc, hoặc không"; mỗi card hai đến ba dòng; câu cảnh báo Pages ở đáy.

---

### MILESTONE · Ice breaker
- Status: Ẩn trên deck.
- Hidden: có (ẩn trên deck, nằm trong Appendix)
- Num: 6
- Title: Ice Breaker
- Ví dụ: Không cần. Mỗi người kể trải nghiệm riêng.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ice breaker khoảng sáu phút, cả lớp. Mình nói mẫu trước khoảng hai mươi giây, rồi mỗi người khoảng bốn mươi giây.
  - Mỗi người nói hai việc: tên và công việc hiện tại, và một lần dùng AI khiến chúng ta bất ngờ hoặc thấy bực. Ai chưa dùng AI nhiều thì kể điều kỳ vọng hoặc lo ngại. Không ai phải có câu chuyện hay.
  - Mình ghi lại thành bảng hai cột, vì bảng này sẽ dùng lại ở các slide sau.
  - Lớp nhỏ thì rút còn năm phút. Nếu quá giờ ở phần sau, đây là chỗ cắt cuối cùng.
  - Chuyển tiếp: hôm nay mình nhìn lại cả hai cột này bằng bằng chứng.
- 🎨 Visual hint: Nền tím; line-art trắng hai người đang trò chuyện (một bong bóng có tia sáng, một bong bóng có đường rối) phía trên chữ Ice Breaker, một câu căn giữa bên dưới.

---

### STATEMENT · Hallucination
- Status: Ẩn trên deck.
- Hidden: có (ẩn trên deck, nằm trong Appendix). Bản đang chiếu nằm ở Lesson 0 (`program-intro-slide-outline.md`), sau slide `context-2`.
- Kicker: Hallucination
- Title: Sounds very sure,\n*but can be wrong.*
- On-slide: When there isn’t enough information, let AI answer “unknown”.
- On-slide:
  - When there isn’t enough information, let AI answer “unknown”.
  - 3-13%
  - of URL citations from deep research agents don’t exist
  - Reference Hallucinations in LLMs and Deep Research Agents, 2026
  - 14-95%
  - fabricated citations depending on the model, measured across 13 models
  - GhostCite, 2026
- Ví dụ: AI trích một câu của khách mà trong 20 review không hề có.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Theo như nghiên cứu (Đọc trên slide)
  - Ví dụ: một đối thủ không tồn tại, một câu quote chưa ai nói, lời khuyên tự tin trong output mơ hồ của demo
  - AI có xu hướng luôn trả lời. Nếu không được phép nói "unknown", nó sẽ lấp chỗ trống bằng một câu nghe rất hợp lý
  - Cách giải quyết là let AI answer “unknown”: cho phép AI của chúng ta nói "unknown" như một rule và yêu cầu nguồn cho từng claim
  - Thói quen này đi xuyên suốt cả series
  - Câu hỏi cho lớp: Bạn đã bao giờ thấy AI bịa ra thứ gì mà mãi sau mới nhận ra chưa?
- 🎨 Visual hint: Nền đen, chữ trắng, phần nhấn tím nhạt. Title lớn hai dòng kèm dòng phụ nhỏ; hai card số liệu trắng nằm ngang ở đáy (3-13% và 14-95%) kèm nguồn nghiên cứu.

---

### NUMBERED · Data Safety
- Status: Ẩn trên deck.
- Kicker: Definition
- Title: Data Safety
- On-slide:
  - WHAT
  - Participant names and identifying details
  - Interview quotes and transcripts
  - Confidential files and customer data
  - WHY
  - Data may be stored or used for training, and is hard to take back
  - It may break company data rules
  - It may breach Vietnam’s Personal Data Protection Law
  - WHEN
  - Before pasting anything into an AI tool, check your company’s AI policy
  - Swap names for codes and strip identifying details before AI sees a quote
  - Before connecting a connector, check what it can read and change
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi đưa bất cứ thứ gì cho AI, chúng ta tự hỏi: dữ liệu này có được phép rời khỏi máy không?
  - 1. WHAT
    - Ba nhóm cần cẩn thận là tên và thông tin định danh, quote và transcript, cùng file mật và dữ liệu khách hàng.
    - Transcript phỏng vấn rất dễ bị dán vào, vì nhờ AI tổng hợp thì tiện.
  - 2. WHY
    - Dữ liệu đã dán vào có thể bị lưu hoặc dùng để train, và rất khó lấy lại.
    - Việc đó còn có thể vi phạm quy định của công ty và Luật Bảo vệ dữ liệu cá nhân, có hiệu lực từ 01/01/2026.
  - 3. WHEN
    - Trước khi dán, bạn check chính sách AI của công ty. Còn phân vân thì đừng dán.
    - Trước khi AI thấy quote, bạn tự find and replace tên thành P1, P2 trên máy. Làm vậy vẫn chưa phải ẩn danh.
    - Trước khi bật một connector, bạn xem nó đọc và sửa được gì. Nội dung AI đọc từ đó có thể chứa lệnh cài cắm.

  > Trong project của bạn, tài liệu nào bạn sẽ không đưa cho AI?

---

### SECTION DIVIDER · Data Safety
- Status: Ẩn trên deck.
- Title: Data Safety
- On-slide:
  - 05
  - Classify documents before they go into AI
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phần cuối là việc cần làm trước khi dán tài liệu vào AI: classify documents before they go into AI.
  - Chúng ta tập thành thói quen check trước khi gửi.
  - Câu hỏi cho lớp: Mọi người đã nghe cách phân loại tài liệu theo mức độ nhạy cảm chưa?
  - Câu hỏi cho lớp: Trước khi paste tài liệu vào AI, bạn đang kiểm gì?
  - Câu hỏi cho lớp: Loại tài liệu nào trong công việc của bạn không nên đưa cho AI, ví dụ?

---

### NUMBERED · When your company locks things down
- Status: Ẩn trên deck.
- Kicker: Optional
- Title: When your company locks things down
- On-slide:
  - Banned
  - Approved
  - Permissioned
  - 01
  - Know your company’s level
  - Banned outright, approved tools only, or role-based access.
  - ?
  - ?
  - ?
  - 02
  - Stay curious about security
  - Where is data stored, for how long, and is it used for training?
  - Read
  - Try
  - Use
  - 03
  - Update by hand
  - Read the changes, try them on a sample project, then use them for real.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Nếu công ty hạn chế AI thì bạn làm gì?
  - 1. Know your company’s level
    - Banned outright thì bạn học trên project mẫu và soạn đề xuất xin duyệt. Approved tools only thì dùng đúng công cụ, đúng loại dữ liệu. Role-based access thì AI chỉ đọc những gì người hỏi được xem.
    - Năm 2023 Samsung cấm công cụ AI công cộng sau khi kỹ sư dán mã nguồn nội bộ vào chatbot. Đây là tin báo chí, chính sách hiện tại có thể đã khác.
  - 2. Stay curious about security
    - Bạn hỏi security dữ liệu lưu ở đâu, bao lâu, có dùng để train không.
  - 3. Update by hand
    - Skill, plugin hay connector có thể đổi sau khi được duyệt. Bạn đọc thay đổi, thử trên project mẫu rồi mới dùng thật.
    - (tùy chọn) Trễ giờ thì bỏ slide này, chi tiết nằm trong tài liệu đọc thêm “Data safety khi công ty siết bảo mật”.

  > Công ty bạn đang ở mức nào?

---

### NUMBERED · Before real data goes to AI
- Status: Ẩn trên deck.
- Kicker: Real users
- Title: Before real data goes to AI
- On-slide:
  - Ask the participant
  - Say what you’re using AI for. Silence isn’t consent.
  - Check with legal before sending data overseas
  - Overseas tools can trigger legal paperwork.
  - Careful with the like and dislike buttons
  - Rating an answer may send the whole chat.
  - Not legal advice
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ba việc này dành cho lúc làm với dữ liệu của người dùng thật.
  - 1. Ask the participant
    - Bạn nói rõ dùng AI để làm gì, ví dụ chép lời hay tổng hợp. Luật Bảo vệ dữ liệu cá nhân yêu cầu đồng ý theo từng mục đích, im lặng không tính.
  - 2. Check with legal before sending data overseas
    - Dùng nền tảng ngoài Việt Nam xử lý dữ liệu cá nhân thu ở Việt Nam được coi là chuyển dữ liệu xuyên biên giới.
    - Tổ chức phải lập hồ sơ đánh giá tác động trong 60 ngày, trừ một số ngoại lệ, nên bạn hỏi legal trước.
  - 3. Careful with the like and dislike buttons
    - Ở một số công cụ, đánh giá một câu trả lời sẽ gửi cả cuộc chat đi, kể cả khi đã tắt train.
    - Nội dung slide này is not legal advice.

  > Form xin phép phỏng vấn của bạn đã nhắc đến AI chưa?

---

## Appendix. Not in the current deck

---

### DIAGRAM · The One shared brain
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Page · Overview
- Title: The Knowledge\n*Hub*
- On-slide: Bắt đầu từ bất kỳ decision nào. Lần ra user need và test đứng sau nó.
- On-slide:
  - Bắt đầu từ bất kỳ decision nào. Lần ra user need và test đứng sau nó.
- Ví dụ: Decision "rút onboarding còn ba bước" nối tới user need "khách mới bỏ giữa chừng" và test đã chạy với khách mới.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Hub là một folder trong project của bạn. Mỗi quyết định, nhu cầu, giả định và kết quả kiểm thử là một file, nối với nhau.
  - Ví dụ: quyết định D3 nối tới nhu cầu O2 "người dùng sợ đặt dư đồ ăn". Bằng chứng là 3 trong 8 buổi phỏng vấn nhắc chuyện lãng phí, và bài test T1 xác nhận hướng này.
  - Mình chiếu ba ảnh kết quả có sẵn (overview, work, insights) thay cho demo trực tiếp. Ở nhà, bạn mở hub mẫu trong folder của mình.
  - Hub chỉ ra chỗ yếu: quyết định chưa có nhu cầu người dùng phía sau, hoặc giả định chưa có test. AI dựng bảng này từ các file. Bước này mình chưa thử với lớp thật, nên bạn đối chiếu vài dòng với file gốc.
  - Với tổ chức, hub giữ lại lý do khi người làm đổi dự án, và giúp bạn báo cáo bằng bằng chứng thay cho cảm nhận.
  - Hub mặc định là private. Cách publish thành live site nằm ở phần GitHub, và có slide tham khảo ở Appendix.
  - Báo cáo cuối của series chính là hub hoàn chỉnh: mỗi buổi thêm item và một page. Slide này khoảng ba phút, gồm cả câu A/B.

  > Bạn muốn người đọc hub thấy bằng chứng trước hay quyết định trước? Mình trả lời trước để làm mẫu: quyết định trước, bằng chứng sau, nên slide nói bắt đầu từ bất kỳ quyết định nào rồi lần ngược ra.
- 🎨 Visual hint: Title bên trái, câu mô tả nhỏ bên phải; ảnh chụp trang Overview của hub trong khung viền đen chiếm phần lớn slide.

---

### PROCESS · A process packaged as markdown
- Slide: `agent-build` (đang ẩn trong deck)
- Kicker: Use case
- Title: Quy trình, *gói thành file markdown*
- On-slide:
  - AGENTS.md
  - Nội quy, thứ tự đọc, qua gate nào
  - LUẬT CHUNG
  - AGENT 01
  - Product Owner
  - việc: define goals, scope
  - AGENT 02
  - User Researcher
  - việc: summarize interviews
  - AGENT 03
  - UI Designer
  - việc: design screens
  - GHI FILE
  - work/ · hub/
  - File chung, gate duyệt rồi mới đi tiếp
- Ví dụ: Ba agent Product Owner, User Researcher, UI Designer nhận việc từ AGENTS.md và ghi kết quả vào work.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - AGENTS.md là file markdown ghi luật chung. Nhiều công cụ AI tự load file này khi mở folder, nhưng tuỳ công cụ, nên kiểm tra trước.
  - Trong đó có bản đồ folder, thứ tự đọc và các quy tắc cứng.
  - Nó chỉ điều hướng chứ không tự chạy gì. Giao việc là phần của chúng ta và công cụ AI.
  - AGENTS.md là lời dặn, không phải rào chắn kỹ thuật. .gitignore cho _raw-private/ và _personal/ chỉ ngăn file lên Git, không ngăn AI đọc. Dữ liệu confidential thì để ngoài folder.
  - Đóng gói một agent nghĩa là viết vai và quy trình của nó vào một file, mỗi agent một file. Ví dụ ở đây dùng markdown; có công cụ dùng định dạng khác.
  - File đó ghi rõ agent đọc file nào và ghi vào đâu. Skill, tức cách làm một loại việc, chúng ta đã học ở phần Skills.
  - Tên agent trên sơ đồ chỉ là ví dụ. Đội đầy đủ có tám agent, mình sẽ xem ở sơ đồ đội phía sau.
- 🎨 Visual hint: Sơ đồ dọc: khối AGENTS.md màu tím ở trên, ba ô agent ở giữa, khối work/ hub/ ở dưới, nối bằng mũi tên "giao việc" và "ghi file".

---

> **Không có trong deck hiện tại.** Giữ ở đây để dùng lại hoặc xoá. Gồm các slide của bản outline cũ chưa có slide tương ứng (hai divider phần cũ, "Ai làm gì theo stage", demo một task hai instruction, Activity, thói quen trước khi dán, slide kết, ba slide hướng đi, bốn slide stage, working file, series map, chia sẻ hub, Practice 1 reference).

---

### FORMULA · AI drafts, you check
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: AI-assisted, không phải AI-generated
- Title: Ai đã quyết định?
- On-slide:
  - AI soạn nháp.
  - AI soạn nháp. Bạn kiểm tra.
  - AI soạn nháp. Bạn kiểm tra. **Bạn quyết định.**
- Ví dụ: cần ví dụ: một lần AI soạn nháp và bạn sửa trước khi chốt
- Câu hỏi hay gặp: None.
- Speaker notes:
  - AI-generated nghĩa là AI quyết định; AI-assisted nghĩa là bạn quyết định
  - Mọi lesson sau đều dựa trên việc chọn AI-assisted một cách có chủ đích
  - Nguyên tắc này được chốt ngay từ buổi 1 để các lesson sau không phải dạy lại
  - Nó loại trừ: dán output sang bước tiếp theo mà chưa đọc, và để AI đưa ra quyết định
  - **Mọi stage tiếp theo đều lặp lại dòng này**
  > Trong công việc của bạn, điều gì phải luôn do bạn quyết định?
  - Nửa phút
- 🎨 Visual hint: TYPOGRAPHIC. Ba dòng, mỗi dòng dài hơn và đậm hơn dòng trước, màu ink rồi ochre rồi purple, kết ở "Bạn quyết định."

---

### SECTION DIVIDER · Your product process, with AI
- Num: 02
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Bốn stage, bộ công cụ
- Title: Method đã biết.\n*AI ở chỗ cần.*
- Sub: Bốn stage quen thuộc, và chỗ AI giúp được.
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phần này làm nhanh: một sơ đồ bốn stage, một slide về việc AI giúp được ở đâu, rồi bằng chứng về điểm mạnh, điểm yếu và vì sao không nên automate một workflow chưa ổn
  - Câu hỏi mới ở mọi stage: AI giúp được ở đâu, và đâu là phần bạn vẫn tự làm?
  - Chi tiết từng stage nằm ở pre-read brief và Appendix, còn từng method nằm ở method card (`assets/method-cards/`); mở khi học viên hỏi
  - Nửa phút
- 🎨 Visual hint: TYPOGRAPHIC. Nền paper-deeper, số phần lớn, accent ở dòng 2.

---

### DIAGRAM · AI helps, you do
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Bốn stage, một câu hỏi
- Title: Ai làm gì,\n*theo stage*
- On-slide:
  - Discover: AI soạn nháp câu hỏi và tóm tắt, còn bạn gặp người thật
  - Define: AI đề xuất theme và insight, còn bạn chọn điều quan trọng
  - Develop: AI mở rộng ý tưởng và dựng bản đầu, còn bạn chọn hướng
  - Deliver: AI soạn test plan và handoff, còn bạn chạy test với người thật
- Ví dụ: cần ví dụ: một ví dụ app giao đồ ăn chạy qua bốn stage
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Mỗi stage một dòng, khoảng 20 giây; không đi vào từng method (bảy ở Discover, năm ở Define, chín ở Develop, sáu ở Deliver)
  - **Ở mọi stage, method là của bạn; AI giúp soạn nháp nhanh hơn, còn việc kiểm tra thuộc về bạn**
  - Discover: AI không phải là user và không thể thay thế user
  - Define: AI không đóng vai người phía product và business; bạn thống nhất design challenge với họ
  - Develop: một decision không có lý do được ghi lại thì không truy ngược về user need được
  - Deliver: xếp findings theo mức độ quan trọng, không theo số lần được nhắc
  - **Câu A/B 30 giây:** khi AI soạn nháp xong, bạn thường kiểm tra kỹ hay chỉ lướt qua?
  - Người hướng dẫn trả lời trước để làm mẫu: lướt qua để chắc là không có điều gì gây bất ngờ; chỗ nào bất ngờ thì mới dừng lại kiểm tra
  - Slide chi tiết từng stage (method, AI, bạn) nằm ở Appendix, chiếu khi học viên hỏi
  - Hai phút, gồm câu A/B
- 🎨 Visual hint: SCHEMATIC. Bốn stage card thành một hàng; mỗi card có hai dòng, AI màu ink và You màu purple.

---

### NUMBERED · Three questions before you automate
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Kiểm tra nhanh
- Title: Hỏi trước\nkhi *tự động hoá*
- On-slide:
  - Mục tiêu: workflow này cần đạt điều gì, trong một câu?
  - Ổn định: khi làm tay, nó cho kết quả ổn định không?
  - Kiểm tra: ai kiểm tra đầu ra, và dựa trên cái gì?
- Ví dụ: cần ví dụ: một workflow app giao đồ ăn trả lời ba câu
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Câu trả lời "không" ở câu 1 hoặc 2: sửa hoặc bỏ workflow trước, chưa dùng AI
  - Câu trả lời "không" ở câu 3: thêm một gate và một người chịu trách nhiệm
  - Đây là bản rút gọn. Checklist đầy đủ tám câu nằm ở handout `before-you-automate.md`, gửi riêng sau buổi 1 để dùng khi thiết kế workflow ở các buổi sau
  - Ba câu trả lời trong đầu cho một việc bạn hay làm với AI; không cần chia sẻ
  - Một phút rưỡi; đây là phần cắt đầu tiên nếu quá giờ
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, ba dòng, mỗi dòng một nhãn ngắn; không tô màu nào ngoài số purple.

---

### SECTION DIVIDER · The vocabulary
- Num: 03
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Một demo, bốn khái niệm
- Title: Những từ\n*gặp mỗi ngày*
- Sub: Bốn khái niệm, gắn với demo vừa xem.
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Định nghĩa nằm trong pre-read brief; đừng đọc to
  - Phần này gọi tên bốn khái niệm, gắn với những gì vừa thấy trong demo; các thuật ngữ còn lại đã ở pre-read hoặc được giới thiệu ở phần sau
  - Nửa phút
- 🎨 Visual hint: TYPOGRAPHIC. Nền paper-deeper, số phần lớn, accent ở dòng 2.

---

### COMPARE · One task, done twice
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Demo trực tiếp
- Title: Một task,\n*hai instruction*
- On-slide:
  - Trái, mơ hồ: "Làm sao để cải thiện onboarding cho app giao đồ ăn của tôi?"
  - Phải, có cấu trúc (đính kèm project mẫu): "Chỉ dùng project mẫu. Liệt kê năm điều cần biết mà KHÔNG có trong đó. Không đoán. Nói 'unknown'. Chỉ trả về danh sách."
- Ví dụ: có (app giao đồ ăn: hai instruction trên cùng một project mẫu, lesson mục 1.2)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Project mẫu: một app giao đồ ăn hư cấu mà nhiều khách mới không đặt lại sau đơn đầu tiên; nghi ngờ do giá; chưa có research
  - **Đoán trước:** chiếu hai instruction nhưng chưa chạy; cho cả lớp bỏ phiếu trong chat, bản nào cho kết quả đáng tin hơn? Ghi lại số phiếu
  - Hai instruction chạy trực tiếp (đã chạy thử một lần trước đó), hai output đặt cạnh nhau
  - Bản mơ hồ thường cho lời khuyên tự tin nhưng chung chung, và có thể nói về sản phẩm như sự thật
  - Bản có cấu trúc thường hỏi những thứ chỉ research hoặc business mới trả lời được
  > Bạn tin bản nào hơn, và vì sao? Chưa giải thích; các slide tiếp theo sẽ gọi tên những gì họ vừa thấy
  - Năm phút, gồm cả phần bỏ phiếu và thảo luận; so số phiếu ban đầu với kết quả
- 🎨 Visual hint: SCHEMATIC. Compare hai cột; mỗi cột có instruction ở trên và một đoạn output mẫu ngắn bên dưới. Cột phải purple.

---

### PROCESS · Before you paste
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Bốn thói quen
- Title: Bốn thói quen\n*trước khi dán*
- On-slide:
  - 01 · Kiểm tra chính sách AI của công ty
  - 02 · Phân loại tài liệu
  - 03 · Xoá tên và thông tin định danh trước
  - 04 · Giữ file confidential ngoài folder của tool; biết connector đọc được gì
- Ví dụ: cần ví dụ: một lần xoá định danh bằng find and replace trước khi dán (đang mỏng)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Nếu chưa có chính sách thì hỏi; còn phân vân thì đừng dán
  - **Xoá thông tin định danh bằng find and replace trên máy của bạn**, không nhờ AI làm, vì như vậy dữ liệu đã bị gửi đi rồi
  - AI coding tool hoặc agent đọc toàn bộ project folder, nên hãy giữ file riêng tư ở chỗ khác
  - Một dòng về connector: nó cho AI đọc thẳng file design hoặc tài liệu của bạn (ví dụ trong công cụ design hoặc ghi chú); **trước khi kết nối, biết nó đọc và sửa được những gì**, và áp data rules như khi dán. Dạy kỹ hơn ở buổi 7
  - Dữ liệu gốc còn tên thật thì để ngoài folder mà AI đọc, vì file rules chỉ là lời dặn chứ không chặn được
  - Output của AI có được dùng cho công việc với client hay không, và ai sở hữu nó, tuỳ công ty và quốc gia của bạn; hãy ghi lại trong project log chỗ nào đã dùng AI
  - Bạn sẽ viết data rules riêng ở cuối Activity ngay sau phần này; cho đến lúc đó đừng dán tài liệu thật vào công cụ AI
  - Hai phút
- 🎨 Visual hint: SCHEMATIC. Process track bốn bước, bước ba được tô purple.

---

### MILESTONE · Activity
- Num: 18
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Đoán trước, rồi kiểm
- Title: Đoán trước,\n*rồi để AI phân loại*
- Sub: Đoán trước năm đoạn trích, so với AI, rồi viết data rules cho project của bạn
- Ví dụ: có (năm đoạn trích app giao đồ ăn)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Mười tám phút, đây là activity duy nhất trên lớp; chia bốn bước, đổi kiểu tương tác mỗi vài phút
  - **Bước 1, ba phút, cá nhân:** mỗi người tự xếp năm đoạn trích hư cấu (slide kế tiếp) vào safe, ask first hoặc never in a public tool; **chưa mở công cụ AI**
  - **Bước 2, sáu phút, cặp hoặc cá nhân:** nhờ AI chat tool xếp cùng năm đoạn theo ba nhóm, rồi so với bản tự xếp; ghi số đoạn AI xếp khớp
  - **Cái bẫy:** đoạn D, transcript đã thay tên bằng chữ cái nhưng còn vai trò, tuổi và nơi ở; AI thường xếp "an toàn" vì thấy đã bỏ tên. Để học viên tự bắt được; đừng nói trước
  - **Bước 3, bảy phút, cá nhân:** viết ba dòng vào `context/data-rules.md` cho một project cụ thể: được dán gì, sẽ không dán gì, dùng tool nào cho việc gì; chưa biết chính sách công ty thì ghi "cần hỏi" và hỏi trước buổi 2
  - Ai dùng project mẫu của khoá thì viết cho project mẫu, và viết lại cho project thật sau; chưa dán tài liệu thật vào công cụ AI
  - **Bước 4, hai phút, cả lớp:** mỗi người nói một con số "AI xếp đúng X trên 5"
  > Nếu file này lọt ra ngoài, ai sẽ biết?
- 🎨 Visual hint: TYPOGRAPHIC. Milestone layout nền purple, số phút lớn, không có diagram.

---

### PRACTICE · Five excerpts
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Bước 1 và 2
- Title: Năm đoạn trích.\n*Nhóm nào?*
- On-slide:
  - A · Trang phí giao công khai của một đối thủ
  - B · Ghi chú quy trình giao hàng nội bộ
  - C · Tóm tắt research chưa công bố, không có tên người
  - D · Transcript phỏng vấn đã thay tên bằng chữ cái, còn vai trò, tuổi và nơi ở
  - E · Ảnh chụp admin dashboard đang chạy thật
- Ví dụ: có (năm đoạn trích app giao đồ ăn)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Năm đoạn trích hư cấu của app giao đồ ăn, trong một file phát cho học viên (`assets/five-excerpts.md`)
  - Đáp án nằm ở `docs/research/reference/five-excerpts-answer-key.md` (riêng tư); không chiếu và không chép sang file khác
  - Đoạn D là cái bẫy; nếu không ai bị AI đánh lừa, hỏi: "Một người ngoài có đoán ra người này là ai không?"
  - Debrief ngắn ở bước 4: AI giúp phân loại nhanh, nhưng quyết định nhóm cuối cùng là của bạn
- 🎨 Visual hint: TYPOGRAPHIC. Practice layout, năm dòng có chữ cái lớn bên trái; ba ô trống "safe", "ask first", "never" ở cột bên phải để chiếu đáp án sau.

---

### END
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Hẹn gặp lại
- Title: *Cảm ơn*
- Sign: AI Design Workflow
- Contact: Dòng thông tin liên hệ của người hướng dẫn như các deck khác
- Ví dụ: Không cần. Slide kết thúc.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cây folder và file product gửi để nhận feedback sau khi viết xong product context ở Practice 1 (product-and-users)
  - Ở lại với ai muốn được giúp về project folder
- 🎨 Visual hint: End layout, cố định. Nền paper-deeper nhạt, kicker, title lớn in nghiêng, chữ ký và hàng liên hệ.

---

### NUMBERED · Path 1, strategic designer
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Generalist cấp senior
- Title: Chọn vấn đề\n*đáng giải*
- On-slide:
  - 01 · Làm gì: cùng Product và Business xác định vấn đề cần giải quyết
  - 02 · Kỹ năng: research, framing, stakeholder management, judgment
  - 03 · Bằng chứng: NN/g 2026, senior và generalist phục hồi nhanh hơn
  - 04 · Trong khoá: Lesson 3 đến 10, và hub làm bằng chứng cho lập luận
- Speaker notes:
  - Khoảng hai phút rưỡi cho mỗi hướng (bảy phút cho cả ba); mỗi hướng nêu làm gì, kỹ năng, bằng chứng và khoá giúp được gì
  - NN/g mô tả đây là những "adaptable generalists" coi UX là việc giải quyết vấn đề mang tính chiến lược, không phải sản xuất deliverable
  - Mức bằng chứng: vừa; một bài có thẩm quyền cộng một nghiên cứu gián tiếp
  - UX research là một hướng liên quan: NN/g nhắc research là điểm tạo khác biệt; Lesson 3 đến 6 sẽ làm việc với user research, gồm phỏng vấn user
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, bốn mục, số purple.

---

### NUMBERED · Path 2, design builder
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Design engineer
- Title: Dựng nó,\n*ship nó*
- On-slide:
  - 01 · Làm gì: dựng prototype chạy được, đưa lên production bằng AI coding tool
  - 02 · Kỹ năng: design system, kiểm tra file agent đã sửa, đọc output
  - 03 · Bằng chứng: một nửa designer được khảo sát đã ship code do AI tạo (2026)
  - 04 · Trong khoá: buổi 7 đến 10, prototype và refine
- Speaker notes:
  - Bằng chứng về xu hướng ở mức vừa; số liệu về tuyển dụng thì yếu, các con số tăng trưởng trên job board chưa đáng tin; không đưa lên slide
  - Khoá không biến bạn thành engineer: bạn chỉ đạo AI coding tool và kiểm tra những gì nó đã làm
  - Nếu lớp có PO, PM hoặc BA: họ dùng design system có sẵn và để AI tạo template; hướng này cho họ thấy nó trông như thế nào
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, bốn mục, số purple.

---

### NUMBERED · Path 3, AI product designer
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Thiết kế product có AI bên trong
- Title: Thiết kế hành vi,\n*không chỉ màn hình*
- On-slide:
  - 01 · Làm gì: thiết kế hành vi, ranh giới, lỗi và niềm tin của sản phẩm có AI
  - 02 · Kỹ năng: hiểu hallucination, grounding, đánh giá output, conversation design
  - 03 · Bằng chứng: được nhắc là chuyên môn đang lên; số liệu chưa đáng tin
  - 04 · Trong khoá: chỉ có nền tảng; khoá không dạy thiết kế sản phẩm AI
- Speaker notes:
  - Khoá này dạy cách dùng AI để làm việc, không dạy cách thiết kế một sản phẩm AI. Hiểu hallucination, grounding và "unknown" là nền tảng tốt cho hướng này, phần còn lại bạn tự đi tiếp
  - Bằng chứng: NN/g và các blog nghề nghiệp nêu AI UX và conversation design là chuyên môn đang lên; con số tăng trưởng tìm thấy được không truy ngược được nên không đưa lên slide
  - Ba hướng không loại trừ nhau, và đây là xu hướng chứ không phải sự đảm bảo
  - Hướng junior thiên về execution (wireframe, sản xuất asset) là hướng chịu áp lực nhiều nhất; đây là lý do chọn hướng sớm có ích
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, bốn mục, số purple; dòng 04 dùng màu ochre để nhấn giới hạn của khoá.

---

### DIAGRAM · Discover: understand users and context
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Discover
- Title: Hiểu người dùng\n*trước khi design*
- On-slide:
  - Method: research questions · desk research · competitor analysis · stakeholder meetings · questionnaire · user interviews · observation
  - AI: soạn nháp câu hỏi và guide, rút dữ kiện từ nguồn của bạn, tóm tắt session
  - You: câu hỏi, người thật, đối chiếu với ghi chú gốc
- Speaker notes:
  - Phần này chỉ nói stage gồm gì và AI giúp được ở đâu, không đi vào từng method
  - **AI không phải là user, và không thể thay thế user**
  > Khi thiếu thời gian, bạn thường bỏ qua phần nào của stage này?
  - Hai phút cho mỗi stage, bằng ba stage còn lại
  - Từng method có method card riêng (`assets/method-cards/01-discover/`); mở card khi học viên hỏi tới một method
- 🎨 Visual hint: SCHEMATIC. Một stage card: các chip method thành một hàng ngang phía trên, bên dưới là hai cột, AI màu ink và You màu purple. Cùng một dạng card được dùng cho ba slide tiếp theo.

---

### DIAGRAM · Define: interpret your findings
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Define
- Title: Từ ghi chú thô\nđến *design challenge*
- On-slide:
  - Năm bước: identify themes · sort and cluster · define insights · frame opportunities · set design challenges
  - AI: đề xuất theme và cluster, soạn nháp insight và câu How Might We
  - You: theme nào quan trọng, việc xếp hạng, sự thống nhất với product và business
- Speaker notes:
  - Phần này chỉ nhắc năm bước, không đi qua từng công cụ (empathy map, assumption map, jobs to be done, How Might We, journey map, Lean UX canvas)
  - **AI không đóng vai người phía product và business**
  > Trong project gần nhất, một design challenge được thống nhất thay vì chỉ được giao sẽ thay đổi điều gì?
  - Hai phút
- 🎨 Visual hint: SCHEMATIC. Cùng stage card; năm bước là một chuỗi chip từ trái sang phải ở phía trên.

---

### DIAGRAM · Develop: brainstorm, select, prototype
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Develop
- Title: Nhiều ý tưởng.\n*Một lý do để chọn.*
- On-slide:
  - Brainstorm: Crazy 8s · How Might We ideation · brainwriting
  - Select: impact vs effort · concept sketching · storyboarding
  - Prototype: wireframes · interactive prototype · proof of concept
  - AI: mở rộng ý tưởng, dựng bản đầu. You: chọn hướng, kiểm tra với user need và principle
- Speaker notes:
  - Một decision không có lý do được ghi lại sẽ không thể truy ngược về user need sau này
  > Lần trước bạn khám phá được bao nhiêu hướng thật sự khác nhau, và lý do chọn một hướng được ghi ở đâu?
  - Hai phút
- 🎨 Visual hint: SCHEMATIC. Cùng stage card; ba nhóm chip (brainstorm, select, prototype) ở phía trên.

---

### DIAGRAM · Deliver: test and hand over
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Deliver
- Title: User quyết định\nnó có *đứng vững*
- On-slide:
  - Method: internal feedback · concept testing · usability testing · A/B testing · handoff và measurement plan
  - AI: soạn nháp test plan và script, sắp xếp ghi chú, soạn nháp handoff
  - You: chạy session, xếp findings theo mức độ quan trọng. AI không thay thế user thật
- Speaker notes:
  - Xếp findings theo mức độ quan trọng, không theo số lần được nhắc. Một vấn đề chỉ một người gặp nhưng khiến họ bỏ dở task vẫn quan trọng hơn một lỗi nhỏ có năm người cùng phàn nàn
  > Handoff của bạn sẽ thay đổi thế nào nếu developer không được hỏi bạn một câu nào?
  - Hai phút
  - Ở mọi stage, method là của bạn; AI giúp soạn nháp nhanh hơn, còn việc kiểm tra thuộc về bạn
- 🎨 Visual hint: SCHEMATIC. Cùng stage card như ba slide trước.

---

### PROCESS · One working file, section by section
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Giữ an toàn
- Title: Một file.\n*Điền từng bước.*
- On-slide:
  - 01 · Chỉ đưa AI những section nó cần
  - 02 · Nó chỉ trả về section của nó
  - 03 · Bạn dán vào và kiểm tra
  - 04 · Giữ bản nháp của AI tách khỏi bản bạn đã kiểm tra
- Speaker notes:
  - Mỗi activity trong series điền vào một file Markdown, mỗi bước một section
  - **AI chỉ trả về section của nó**, nên AI không viết lại được phần bạn đã chốt
  - Giữ bản nháp và bản của bạn tách nhau để thấy tỷ lệ lỗi của AI
  - Một thói quen: trước khi gõ lại project từ trí nhớ, hãy tìm file đã lưu và đính kèm nó
  - Trong hub, mỗi item (opportunity, decision, test) là một file riêng và là nguồn duy nhất; các bảng tổng hợp do AI dựng lại, bạn không điền tay
  - Lưu một mốc (commit hoặc bản sao) trước mỗi bước AI ghi file, để quay lại được
- 🎨 Visual hint: SCHEMATIC. Process track bốn bước, bước ba được tô purple.

---

### DIAGRAM · The series in one picture
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Bản đồ stage và các lesson
- Title: Từ business question\nđến *prototype đã kiểm chứng*
- On-slide: Discover · Define · Develop · Deliver, mỗi stage kèm lesson dạy sâu method của nó
- Speaker notes:
  - Chiếu lại stage map, lần này kèm buổi dạy sâu từng method (hai phút cho slide này)
  - Output của mỗi stage là input của stage kế tiếp
  - Một gate quyết định công việc có đi tiếp không; alignment check chạy ở mọi gate
  - Ở mỗi stage có điều cần thống nhất với product và business
  - Chúng ta bắt đầu từ câu hỏi của business, không phải một brief được giao
  - Phần nền bên dưới là thứ bạn dựng ở Practice 1
- 🎨 Visual hint: SCHEMATIC. Stage map từ asset của series: bốn cột stage kèm tên lesson bên dưới, hàng partner moves, dải alignment, thanh foundation, thanh knowledge hub. Cùng hình với slide stage map trước, thêm tên lesson.

---

### DIAGRAM · Private by default, public if you choose
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Chia sẻ hub
- Title: Hub thuộc về\n*bạn*
- On-slide: Private: file HTML hoặc PDF, file nén, hoặc mời vào repo private. Public: chỉ khi cả project được phép chia sẻ.
- Speaker notes:
  - **Hub mặc định là private**: nó nằm trong project folder của bạn và không ai thấy trừ khi bạn gửi
  - Để cho stakeholder xem, chạy script `toolkit/tools/build-report.py` để ra một file HTML mở được bằng trình duyệt, hoặc export các page chính ra PDF; hoặc gửi file nén của cả project folder, vì các page hub link sang nhiều folder
  - Muốn một người xem trực tiếp, mời họ vào repository private trên GitHub
  - Chỉ khi toàn bộ project được phép chia sẻ (project của khoá, hoặc bản đã làm sạch từ công việc của bạn) mới công khai cả project folder trong một repository public mới; GitHub hiển thị Markdown nên không cần dựng website; guide và homework tuỳ chọn có hướng dẫn
  - **Nếu bạn công khai, bạn là người host và chịu trách nhiệm**; công việc thật được giữ private
- 🎨 Visual hint: SCHEMATIC. Hai cột. Trái, "Private (mặc định)": một folder có khoá, mũi tên tới một PDF, một file nén và một người được mời. Phải, "Public (tuỳ chọn)": một bản project đã làm sạch, mũi tên "upload" vào một repository public mới.

---

### MILESTONE · Practice 1, build your project folder
- Num: 240
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Ở nhà
- Title: Dựng\nproject folder
- Sub: Dựng project folder, làm ở nhà.
- Speaker notes:
  - Slide tham khảo của Practice 1 (khoảng bốn giờ, ước lượng chưa đo), không chiếu trên lớp; sáu bước ở slide kế tiếp
  - Ai mà công ty cấm công cụ AI, hoặc project quá nhạy cảm, dùng project mẫu của khoá cho bước năm
  - **Ai gõ lại tóm tắt project từ trí nhớ: chỉ họ về file**
  - Ai thấy bảng và link hiển thị thô: mở cả folder project trong công cụ đang dùng, không mở từng file lẻ; link giữa các page chỉ hoạt động khi mở cả folder
- 🎨 Visual hint: TYPOGRAPHIC. Milestone layout nền purple, số phút lớn.

---

### PROCESS · Six steps
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Practice 1
- Title: Sáu bước,\n*một folder*
- On-slide:
  - 01 · Tạo repo trống và project folder của riêng bạn
  - 02 · Viết data rules
  - 03 · Viết product context
  - 04 · Để AI soạn README và AGENTS.md, bạn kiểm tra
  - 05 · Chạy một instruction với một file đã lưu
  - 06 · Tuỳ chọn: push lên Git, bật trang live
- Speaker notes:
  - Tổng khoảng bốn giờ gồm cả bước tuỳ chọn (ước lượng, chưa đo)
  - 01: tạo repo trống trên GitHub, clone về, mở trong AI coding tool; bạn tự chọn cách tổ chức folder
  - 02: ba dòng bằng lời của bạn, viết trước khi đưa bất kỳ thứ gì cho AI
  - 03: nửa trang về sản phẩm, người dùng và job chính, đã ẩn danh; gửi cây folder và file này cho giảng viên để nhận feedback sớm
  - 04: AI đọc folder rồi viết `README.md` và `AGENTS.md` ngắn; bạn kiểm tra từng dòng, giữ chữ "unknown" ở chỗ chưa biết, và viết lại ba quy tắc của hub bằng lời của mình
  - 05: đính kèm file product, hỏi còn thiếu gì, đối chiếu với một câu hỏi mơ hồ, rồi đọc câu trả lời có phản biện
  - 06: tuỳ chọn, chỉ cho ai muốn chia sẻ hub; gói miễn phí chỉ bật trang live cho repo Public, nên chỉ làm khi folder chỉ có dữ liệu giả; output chính không phụ thuộc vào bước này
  - Instruction của bước năm nằm ở slide kế tiếp
- 🎨 Visual hint: SCHEMATIC. Process track sáu bước, bước năm được tô purple, bước sáu nét đứt vì tuỳ chọn.

---

### STATEMENT · The instruction to run
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Bước 5
- Title: Còn *thiếu gì?*
- On-slide: "Chỉ dùng file này. Liệt kê năm điều cần biết mà KHÔNG có trong đó. Không đoán. Nếu chưa rõ, nói 'unknown'. Chỉ trả về danh sách."
- Speaker notes:
  - Đính kèm file product-and-users rồi dán instruction; đây là instruction của demo, áp dụng trên project của chính họ
  - Đọc câu trả lời có phản biện: câu nào hữu ích, câu nào chung chung, câu nào bạn tự tìm ra được?
  - **Câu hỏi coaching: "Bạn sẽ sửa gì trước khi dùng nó?"**
  - Lưu những câu hữu ích vào file `context/open-questions.md`
  - Nếu ai nhận được câu trả lời bịa, đó chính là demo hallucination trên công việc của họ
- 🎨 Visual hint: TYPOGRAPHIC. Title lớn; instruction nằm trong một card nhạt, font monospace.

---

### COMPARE · Prompt, rules file, skill
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Compare
- Title: Prompt, rules file, *skill*
- On-slide:
  - Prompt
  - A one-off ask in a chat
  - message, custom instructions
  - Applies only to that chat
  - Rules file
  - Project-wide rules that always apply
  - Rules folder
  - Rules cost tokens too, so only add one when you really need it
  - Skill
  - The process for one kind of task
  - Skill folder
  - Full content loads when needed
- Ví dụ: Prompt chỉ có hiệu lực trong một cuộc chat; AGENTS.md là rules file; review-flow là một skill.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Có ba cách đưa chỉ dẫn cho AI, và mọi người hay lẫn: prompt, rules file và skill. Rules vừa học ở phần 02, skill là thứ mới của phần này.
  - Prompt là a one-off ask in a chat. Nó chỉ có hiệu lực trong cuộc chat đó.
  - Rules file là project-wide rules that always apply, như AGENTS.md, CLAUDE.md hay Cursor rules. Công cụ load nó ở đầu mỗi session, nên viết ngắn thôi, vì session nào cũng phải đọc.
  - Skill là the process for one kind of task. Ban đầu AI chỉ thấy tên và mô tả, phần còn lại chỉ load khi việc chúng ta nhờ khớp với skill. Mỗi công cụ gọi tên một kiểu: Agent Skills, hoặc custom GPT kèm chỉ dẫn.
  - Trước khi có skill, cách phổ biến là nhét mọi thứ vào một prompt hệ thống luôn được load. Cách đó chiếm chỗ của chính việc đang làm.
- 🎨 Visual hint: Ba card cạnh nhau, mỗi card có icon, tên (Prompt, Rules file, Skill), mô tả ngắn và tên ví dụ chữ tím.

---

### EXAMPLE · Packaging a class activity
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Slide: `ex-package-skill`
- Hidden: có (ẩn trên deck, đã gộp vào slide trước)
- Kicker: Example
- Title: Packaging a *class activity skill*
- On-slide:
  - 1. Brainstorm discussions and activities for a lesson with AI
  - 2. Ask AI to package what you just agreed into a skill or a process
  - 3. Reuse it for the next lesson
  - Ảnh: câu nhờ AI package activity thành skill hoặc quy trình
  - “Let’s package the activities we just discussed into a skill or a process we can reuse.”
- Ví dụ: Chính câu trong hình.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là ví dụ thật của cách 2, start from real work.
  - Mỗi bài học cần phần discussion và activity. Mình brainstorm cùng AI cho tới khi ưng, rồi gõ đúng câu trong hình: package những activity vừa trao đổi thành một skill hoặc một quy trình để về sau dùng lại.
  - Mình không viết SKILL.md từ đầu. AI đã có cả cuộc trao đổi nên soạn được bản đầu, mình đọc lại và sửa.
  - Khi chúng ta nhờ như vậy, AI sẽ rà lại các skill đang có trước. Nếu đã có skill gần giống, AI thêm một dòng vào skill đó. Nếu chưa có skill nào như vậy, AI sẽ gợi ý bạn tạo skill mới.
  - Câu hỏi cho lớp: Việc nào bạn vừa làm cùng AI mà lần sau muốn dùng lại?
- 🎨 Visual hint: Trái: ba bước; phải: ảnh chụp câu lệnh và bản dịch tiếng Anh.

---

### MILESTONE · Quick check
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng một chút để xem còn nhớ gì từ phần vừa học. Quiz không chấm điểm, chọn sai cũng không sao.
  - Mỗi người gõ đáp án vào chat. Slide này và câu hỏi kế tiếp mất khoảng 2 đến 3 phút.
- 🎨 Visual hint: TYPOGRAPHIC. Nền tím; line-art trắng hai người đang trò chuyện phía trên tiêu đề.

---

### NUMBERED · Quick check 2
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Kicker: Quick check
- Title: What’s true about *rules files and skills?*
- On-slide:
  - A · CLAUDE.md (or AGENTS.md where supported) loads at the start of every session
  - B · A skill’s full content loads only when it’s needed
  - C · A rules file can stop AI reading confidential files
  - D · The longer the rules file, the better AI performs
  - E · A prompt in one chat applies to every later session
  - Hiện sau một click: Answer: A, B. A rules file is only context and can’t block AI. Use permission settings or keep the file outside the folder.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Câu hỏi cho lớp: what’s true about rules files and skills? Câu này có hơn một đáp án đúng, mỗi người gõ các chữ cái vào chat.
  - Đáp án hiện ở lần click kế tiếp: A và B.
    - A đúng với file rules chính của project. Một số công cụ còn có rules gắn theo file hoặc gọi tay, loại này không load từ đầu.
    - B đúng: lúc mở session, AI mới thấy tên và mô tả của skill, còn nội dung SKILL.md load khi skill được dùng.
    - C sai vì rules file chỉ là context để AI làm theo. Permission settings chặn được nhiều hơn, dù cũng chưa chặn được mọi đường.
    - D sai: file rules dài không tốt hơn file ngắn.
    - E sai: prompt chỉ có hiệu lực trong cuộc chat đó.
  - Walkthrough cuối phần, chúng ta điểm lại:
  - - Skill là một folder đóng gói cách làm một loại việc
  - - Làm tay trước, rồi viết SKILL.md, rồi chạy thử
  - - Gọi skill theo hai cách: AI tự chọn hoặc chúng ta gõ tên
  - - Đọc kỹ skill lấy từ ngoài trước khi cài
  - - Connector (MCP) cắm AI vào công cụ chúng ta đang dùng
  - - Plugin gom skill, agent, connector và hook để dùng ở nhiều repo
  - - Mở một repo, AI đọc README.md, AGENTS.md và SKILL.md
  - Câu hỏi cho lớp: Việc lặp lại nào của bạn đáng đóng thành skill đầu tiên?
- 🎨 Visual hint: TYPOGRAPHIC. Năm lựa chọn chữ cái tím, ngăn bằng đường kẻ mảnh; khung đáp án ở dưới hiện sau một click.

---

### SLIDE · Key terms to remember (github-vocab)
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Slide: `github-vocab`
- Title: Key terms to remember
- On-slide:
  - Vocabulary
  - Key
  - terms
  - to remember
  - Repo
  - The folder for the whole project
  - Main
  - The version everyone uses
  - Branch
  - A parallel draft; the main version stays intact
- Speaker notes:
  - Mình đi theo thứ tự trái sang phải, trên xuống dưới, mỗi từ khoảng 40 giây, và dùng Delivery App làm ví dụ xuyên suốt.
  - Repo là “the folder for the whole project”, gồm context, research, thiết kế và AGENTS.md. Commit là một lần chốt phiên bản kèm lời nhắn, ví dụ "thêm 20 review đã gắn tag".
  - Push là gửi commit từ máy lên GitHub để người khác và công cụ khác thấy. Trước khi push, mọi thứ chỉ nằm trên máy chúng ta. Branch là bản nháp chạy song song: chúng ta thử một hướng onboarding mới mà “the main version stays intact”.
  - Pull request là đề nghị ghép bản nháp vào bản chính. Đây là chỗ bạn review output của AI: xem từng thay đổi, comment, duyệt hoặc yêu cầu sửa. Trong sáu từ này, bạn dùng pull request nhiều nhất.
  - Run localhost là chạy prototype ngay trên máy, mở ở địa chỉ dạng localhost:3000, chỉ chúng ta thấy được. Xem ổn rồi mới push.
  - Không cần nhớ hết. Slide này mở lại được khi chúng ta gặp từ lạ.
  - Có từ vựng rồi, giờ mình đặt chúng vào một bức tranh: ai làm gì với repo.
  - Câu hỏi cho lớp: AI vừa dựng xong màn hình thanh toán mới, chúng ta làm gì trước, push hay run localhost? (Run localhost, rồi mới push)

---

### SECTION DIVIDER · GitHub for product people
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Slide: `divider-github`
- Num: 04
- Title: GitHub *for product people*
- Sub: Where your project gets published
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ở phần đầu, chúng ta đã biết GitHub là nơi lưu project folder và lịch sử thay đổi. Phần này xem cách làm việc với repo: mấy từ cần nhớ, một repo hoạt động thế nào, branch, rồi publish hub thành trang live.
- 🎨 Visual hint: Nền vàng, số phần rất lớn ở góc trên trái, title ở giữa, dòng mono nhỏ bên dưới.

---

### SECTION DIVIDER · Practice topic
- Status: Không có trong deck hiện tại, giữ ở đây để dùng lại.
- Slide: `divider-07`
- Num: 07
- Title: Đề tài\n*practice của khoá*
- Sub: Cả khoá làm chung trong sáu tuần
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phần cuối là đề tài chung của khoá.
  - Chúng ta xem vấn đề cần giải quyết, bốn tình huống, rồi đến tài liệu để bắt đầu.
- 🎨 Visual hint: Section divider nền vàng, số 07 ở góc trên trái, tiêu đề hai dòng căn giữa, dòng phụ chữ mono.

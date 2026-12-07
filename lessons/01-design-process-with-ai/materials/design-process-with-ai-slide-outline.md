---
title: "Set Up Your AI Workspace"
lesson_file: "design-process-with-ai-lesson.md"
level: ""
slide_count: 85
duration: "90 min"
status: draft
built_deck: ""
last_synced: 2026-12-03
---

## Session metadata

| Field | Value |
|---|---|
| Program | AI Design Workflow |
| Track / session | Buổi 1 (tuần 1) của series: Lesson 1.1, một buổi 90 phút, online, 7 đến 8 người (designer, PO, PM). Trước Lesson 1.2 (Chủ nhật), học viên dựng project folder ở nhà |
| Stage | Foundation |
| Prior session | Không có (mở đầu series) |
| Next session | Buổi 2 của Lesson 1: Build Your First Agent (`design-process-with-ai-session-2-slide-outline.md`) |
| Timing note | Outline sắp xếp lại 2026-11-21 theo thứ tự phụ thuộc: file/folder/rules, skills/connector, agent, hub, GitHub, Data Safety. Luồng chính có 60 slide; deck thật trên Slides đã sắp xếp lại theo thứ tự này, phần ảnh GitHub Pages dùng ảnh từ thư mục assets của Lesson 5. Ngày 2026-11-25, mục UI/UX (số liệu, hướng nghề, hướng tiếp cận brief, “trông đã xong”) chuyển sang intro (`program-intro-slide-outline.md`), còn Context and grounding và Hallucination đứng đầu mục 1 (File, folder và rules). Ngày 2026-12-02, slide Hallucination chuyển sang Lesson 0 (sau slide `context-2`); bản ở Lesson 1 ẩn trong Appendix; thời lượng giảm tương ứng, chưa ước lại |
| Running example | App giao đồ ăn (project mẫu hư cấu cho phần demo); học viên áp dụng các bước vào một project cụ thể |

---

## Slides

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
  - Không có speaker notes.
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
  - 05
  - Data Safety
- Ví dụ: Không cần. Slide nêu năm phần của buổi học.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Năm phần của buổi học: file và folder, skill và connector, hub, GitHub, Data Safety. Agent để sang buổi Chủ nhật
  - Hỏi đáp để cuối buổi; câu hỏi cứ ghi vào chat
- 🎨 Visual hint: Agenda hai cột: trái là title hai dòng, phải là năm hàng đánh số 01 đến 05 có đường kẻ ngăn.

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
  - Phần Files, folders and rules đi từ file đến folder rồi đến rules. Skill, agent và hub ở các phần sau đều là file nằm trong một folder và làm việc theo rules, nên đây là the foundation AI works from.
  - Thứ tự: markdown và HTML là hai loại file, project folder là nơi chứa chúng, rules là luật AI đọc khi mở folder.
- 🎨 Visual hint: Nền vàng, số phần rất lớn ở góc trên trái, title ở giữa, dòng mono nhỏ bên dưới.

---

### DIAGRAM · Context and grounding
- Kicker: AI’s limits
- Title: Context and\n*grounding*
- On-slide:
  - context
  - instructions
  - pasted text
  - attachments
  - earlier messages
  - project card
  - notes
  - Document
  - Give only what this step needs, and say which source AI should rely on.
- Ảnh bên phải: Context panel showing the context window 90% full, broken down by category such as messages, tools and skills
- Ví dụ: Yêu cầu AI chỉ trả lời từ 20 review đã đưa, không dùng kiến thức ngoài; project card là context.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Context là instructions của bạn, pasted text, attachments và earlier messages; không có gì khác về project của bạn
  - AI giữ được lượng thông tin có giới hạn (context window);
  - khi tài liệu dài và lộn xộn, chi tiết sẽ không rõ ràng hoặc hoặc nó sẽ không được involve
  - Give only what this step needs, and say which source AI should rely on: chỉ cung cấp thông tin cần cho bước đang làm, và nói rõ AI nên dựa trên nguồn nào.
  - Đừng đưa những thứ không liên quan
  - Ảnh bên phải là context window của một session thật, đã dùng khoảng 90%. Tin nhắn trong chat, tool, skill và file rules đều chiếm chỗ, không chỉ phần chúng ta gõ vào.
  - Câu hỏi cho lớp: Trong hình này, phần nào bạn có thể bớt đi?
- 🎨 Visual hint: Bên trái là khung context chứa sáu ô (instruction, text đã dán, file đính kèm, tin nhắn trước, project card, ghi chú), bên phải ba ô tài liệu nét đứt; một câu mô tả ở bên phải.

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
  - Markdown là plain text, file đuôi .md.
  - Vì sao dùng với AI:
    - Đây là our shared language with AI, ngôn ngữ nguyên bản của AI
    - Lighter than PDF or Word nên tốn ít token
    - Mở và sửa được bằng mọi công cụ
    - Git theo dõi được từng thay đổi, và gần như mọi công cụ AI đều đọc được
  - Trong chương trình, hầu hết những gì chúng ta viết cho AI là markdown: rules file, SKILL.md, ghi chú research, tài liệu product, cả output AI trả về.
  - Chúng ta không cần nhớ cú pháp. AI viết được markdown, chúng ta chỉ cần đọc và chỉnh.
- 🎨 Visual hint: Ba card What, Why, Use cases nền trắng viền đen, mỗi card có icon nhỏ, tiêu đề và vài dòng ngắn.

---

### SPLIT · Reading a markdown file
- Kicker: Example
- Title: A real *markdown file*
- On-slide:
  - Ảnh: nửa đầu `scope.md` (front matter, đề mục, liên kết)
  - Ảnh: nửa sau `scope.md` (quote, đề mục, danh sách)
- Ví dụ: có (`scope.md` của một project mẫu, dùng lại ở Lesson 2)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói vì sao dùng markdown. Đây là a real markdown file, scope.md của một project mẫu, mở bằng công cụ đọc markdown.
  - Chúng ta đọc từ trên xuống và chỉ ra năm thứ:
    - Front matter: bảng Type, Title, Stage, Status ở đầu file, ghi thông tin về chính file đó. AI và chương trình đọc phần này để lọc và kiểm tra
    - Đề mục: dòng chữ lớn như “Business question”. Trong file, đó là dòng bắt đầu bằng #
    - Liên kết: chữ xanh work/thesis-expose.md, cho biết file nguồn nằm ở đâu
    - Quote: đoạn thụt vào có vạch bên trái, giữ nguyên lời gốc
    - Danh sách: các dòng có dấu chấm tròn. Trong file, đó là dòng bắt đầu bằng -
  - Mở một file lạ, chúng ta không cần hiểu hết. Chỉ cần nhìn ra file này nói về gì, đang ở trạng thái nào và dẫn tới file nào.
  - Câu hỏi cho lớp: Trong file này, chỗ nào cho chúng ta biết điều gì còn chưa xác nhận?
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
  - HTML là a file you open in a browser.
  - AI viết giúp, chúng ta chỉ cần xem và chỉnh.
  - Khác markdown: .md là đầu vào cho AI, .html là kết quả để người xem hoặc gửi đi.
  - Markdown is for AI to read, HTML is for people to see: một bên để AI hiểu, một bên để con người thấy kết quả một cách trực quan
  - Vì sao dùng: chuẩn web nên mở được trên mọi trình duyệt, xem kết quả ngay không cần cài đặt, chỉ cần một file là chia sẻ được, và gần sản phẩm thật hơn ảnh tĩnh hay Figma.
  - Dùng cho: interactive prototypes, slide decks, illustrated guides, dashboard hoặc báo cáo nghiên cứu, email, diagram, user flow, và các tool nhỏ tự build.
  - Cách dùng markdown và HTML chung, thành hai lớp nguồn và kết quả, nằm ở slide kế tiếp.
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
- Ví dụ: có (hai file HTML đã publish trên GitHub Pages)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Hai ví dụ này đều là file HTML, mở bằng trình duyệt là xem được.
  - Bên trái là whiteboard heuristic evaluation cho một app giao đồ ăn. Màn hình được xếp theo journey. Mỗi vấn đề có một sticky note và màu note cho biết severity. Bạn kéo, zoom rồi bấm vào note để xem vấn đề nằm ở đâu trên màn.
  - Bên phải là prototype cuối của app du lịch Travel Buddy, chạy ngay trên trình duyệt.
  - Muốn mở bản thật thì bấm vào dòng chú thích dưới ảnh. Nên mở sẵn hai tab trước buổi học.
  - Câu hỏi cho lớp: Trong công việc của bạn, có thứ gì đang gửi bằng ảnh mà gửi file HTML sẽ dễ xem hơn?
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
  - Chúng ta vừa xem markdown và HTML là gì.Slide này cho thấy cách dùng chung: hai lớp, mỗi lớp một việc.
  - Ba bước:
    - Write in markdown: brief, rules file, research notes, screen list
    - Ask AI to build the HTML: đưa file .md đó cho AI, kèm yêu cầu “build this into one HTML file”
    - Review, then edit the source: mở file HTML trong trình duyệt để xem, rồi sửa bằng cách chỉnh file .md hoặc nói với AI, thay vì sửa tay trong HTML
  - Nên tách hai lớp vì markdown is the source of truth, dễ đọc, dễ sửa. HTML là bản xuất ra từ nguồn đó và có thể dựng lại bất cứ lúc nào. Khi nội dung đổi, chúng ta sửa .md rồi bảo AI dựng lại HTML.
  - Ví dụ trong Delivery App: chúng ta viết brief và danh sách năm màn hình bằng markdown, đưa cho AI, nhận lại một file HTML bấm qua được từng màn. Muốn đổi thứ tự màn, chúng ta sửa dòng trong .md và dựng lại, không cần mở HTML.
  - Một lưu ý: file HTML do AI viết vẫn có thể sai hoặc bịa nội dung. Chúng ta xem kết quả trong trình duyệt và đối chiếu lại với file .md trước khi gửi cho người khác.
  - Cùng mô hình này là cách One shared brain được xem như một trang web: markdown trong folder, HTML để người khác mở. Phần One shared brain và phần GitHub nói tiếp.
  - Câu hỏi cho lớp: Trong công việc của chúng ta, tài liệu nào nên là markdown làm nguồn, và kết quả nào nên là HTML?
- 🎨 Visual hint: Trái: ba card có hình line-art nối bằng mũi tên xuống, hiện theo click; phải: khung line-art file .md thành trang .html, câu chốt ở dưới.

---

### NUMBERED · Project folder
- Kicker: Definition
- Title: What is a\n*root local folder?*
- On-slide:
  - WHAT
  - A folder on your computer used as a project’s workspace
  - Holds: context, work, learnings, README.md
  - WHY
  - AI opens the whole folder and reads everything in it, not just a snippet pasted into chat
  - Also: no need to paste the context again each time
  - WHEN
  - From day one of a project
  - Skip it for one-off tasks or quick chat questions
- Ví dụ: Delivery App: một folder có review và brief (context), file tổng hợp (work), ghi chú đã học (learnings) và README.md.
- Câu hỏi hay gặp: "Phải sắp xếp folder đúng một kiểu không?" Trả lời: không. Bạn tự sắp xếp theo cách làm việc của mình; layout của khoá chỉ để tham khảo.
- Speaker notes:
  - Project folder là “a folder on your computer used as a project’s workspace”, một thư mục bình thường. Chúng ta gom vào đó mọi thứ AI cần: tài liệu research, brief, file hướng dẫn, và chỗ để AI ghi kết quả.
  - Khi mở AI coding tool trong folder này, “AI opens the whole folder and reads everything in it” thay vì chỉ một đoạn chúng ta dán vào chat, nên chúng ta không phải dán lại ngữ cảnh mỗi lần.
  - Thường có bốn nhóm: tài liệu nền (research, brief, design system), file đang làm, thư mục learnings/ nơi ghi lại điều đã học để lần sau đọc lại, và README.md.
  - README.md là cổng vào. Người mới và AI mở folder lần đầu chỉ thấy tên file, nên cần một chỗ trả lời “đây là gì, bắt đầu từ đâu”. Một README tốt ngắn: nó dẫn sang các file khác, không chép lại nội dung của chúng.
  - AI không tự nhớ phiên trước. Một số công cụ có memory riêng, nhưng thứ cần giữ chắc thì ghi vào file. Folder đặt trên máy, không đặt trong Google Drive, iCloud, OneDrive hay Dropbox, vì thư mục đồng bộ có thể làm hỏng file khi AI ghi.
  - Chúng ta tự sắp xếp folder theo cách làm việc của mình. Chỉ cần mỗi nhóm có chỗ riêng và rules ghi rõ chỗ đó. Slide kế tiếp nói về rules.
  - Câu hỏi cho lớp: Hiện giờ tài liệu của project chúng ta đang nằm rải ở những đâu?
- 🎨 Visual hint: SCHEMATIC. Template Method: ba cột What, Why, When dưới title, nhãn tím đậm; icon line-art cây folder ở góc phải trên.

---

### EXAMPLE · A real project folder
- Slide: `ex-folder`
- Title: A real project folder
- On-slide:
  - Example
  - Ảnh: A workspace template folder open in a file browser, showing its subfolders and files
- Speaker notes:
  - Đây là a real project folder, dựng từ một workspace template.
  - Chúng ta đọc tên từng folder và file: nhìn tên là đoán được cái gì nằm ở đâu.
  - AI mở cả folder này nên nó cũng dựa vào tên để tìm đúng file.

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
  - Rules là a short file of project-wide rules. Tên file tuỳ công cụ: AGENTS.md, CLAUDE.md, Cursor rules. Trong khoá dùng AGENTS.md. Nếu công cụ của bạn đã có file rules riêng, kiểm tra xem nó còn đọc AGENTS.md không. Công cụ AI load nó ở đầu mỗi session, nên viết ngắn thôi, vì session nào cũng phải đọc.
  - Vì sao cần: AI doesn’t remember past sessions, mỗi cuộc hội thoại mới bắt đầu từ trống. Luật chỉ nằm trong đầu chúng ta hoặc trong một cuộc chat cũ thì AI không biết. Viết thành file thì mọi phiên và mọi agent cùng đọc một bản.
  - Rules là lời dặn, không phải rào chắn kỹ thuật. AGENTS.md có thể dặn AI không đọc một folder, nhưng không ép được. .gitignore cũng chỉ ngăn file lên Git, không ngăn AI đọc. File confidential thì để ngoài folder. Muốn chặn AI đọc thì dùng cài đặt quyền của công cụ, và cài đặt này cũng không chặn được mọi đường.
  - Trong buổi này chúng ta gặp rules ở bốn chỗ:
    - AGENTS.md: luật cho AI trong project folder (slide này và slide kế)
    - Ba quy tắc của hub: không sửa file nguồn gốc, mỗi note có ID, quote nguyên văn. Nằm trong AGENTS.md, nói ở phần One shared brain
    - Quy tắc cho ID chung giữa các hub, nói ở phần One shared brain
    - Data rules: luật cho chính chúng ta về việc được dán gì vào AI, nói ở phần Data Safety và viết khi dựng project folder ở nhà
  - Prompt, rules file và skill hay bị lẫn với nhau. Slide so sánh nằm ở phần Skills, sau khi chúng ta đã biết rules là gì.
  - Câu hỏi cho lớp: Có điều gì chúng ta đã dặn AI nhiều lần mà phiên sau nó vẫn quên?
- 🎨 Visual hint: SCHEMATIC. Template Method: ba cột What, Why, When dưới title, nhãn tím đậm; icon line-art tờ nội quy có dấu tick ở góc phải trên.

---

### EXAMPLE · A real rules file
- Slide: `ex-claude-md`
- Title: A real rules file
- On-slide:
  - Example
  - Ảnh: A CLAUDE.md rules file open in a reader, with headings and short lists of project rules
- Speaker notes:
  - Đây là a real rules file, tên CLAUDE.md. Trong khoá chúng ta dùng AGENTS.md, vai trò giống nhau.
  - Chúng ta đọc lướt các đề mục để thấy một rules file thường dặn những gì.
  - Câu hỏi cho lớp: Dòng nào trong đây bạn muốn có cho project của mình?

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
  - Same mistake again? Add one line. Compare the same task with and without the file
  - Example: AGENTS.md or CLAUDE.md
  - Read README.md first.
  - Don’t read _raw-private/.
  - Never edit source files. Quotes must be verbatim.
- Ví dụ: AGENTS.md hoặc CLAUDE.md của Delivery App: "Đọc README.md trước. Không đọc _raw-private/. Không sửa file nguồn gốc. Quote phải nguyên văn."
- Câu hỏi hay gặp: "File rules càng dài càng tốt?" Trả lời: không. Một nghiên cứu arXiv (2026) thấy file ngữ cảnh do người viết chỉ cải thiện khiêm tốn và tăng chi phí xử lý khoảng 20%.
- Speaker notes:
  - Tên file rules tuỳ công cụ. Khoá dùng AGENTS.md vì nhiều công cụ đọc được. Có công cụ ưu tiên file riêng, ví dụ CLAUDE.md, thì ghi vào đó hoặc cho file đó dẫn sang AGENTS.md.
  - Rules là file ngắn và cụ thể. Write what AI can’t work out từ folder: reading order, off-limits folders, hard rules.
  - Bước 2, AI drafts, you check: nhờ AI soạn bản đầu từ folder của chúng ta, rồi chúng ta kiểm tra. Mỗi rule chúng ta nói được nó bảo vệ điều gì. Đây là việc bạn làm khi dựng project folder ở nhà.
  - Bước 3, add a line when AI repeats a mistake: thêm một dòng khi chúng ta thấy AI lặp lại cùng một lỗi. Muốn biết file của mình có giúp không, chạy cùng một task có file và không có file rồi so hai kết quả.
  - Một nghiên cứu arXiv (2026) thấy file ngữ cảnh do người viết chỉ cải thiện khiêm tốn và tăng chi phí xử lý khoảng 20%, nên file dài không tốt hơn file ngắn.
  - Rules chỉ là luật. Nếu có file không được để AI đọc thì để ngoài folder.
  - Câu hỏi cho lớp: Rule đầu tiên chúng ta muốn viết cho project của mình là gì?
  - Walkthrough cuối phần, chúng ta điểm lại:
  - - AI chỉ biết những gì nằm trong context, nên chỉ đưa phần bước đang làm cần
  - - Markdown là bản gốc, HTML là bản để xem, lúc nào cũng dựng lại được
  - - Folder project trên máy giữ context, kết quả và bài học ở một chỗ; GitHub giữ folder đó trên mạng kèm lịch sử thay đổi
  - - Rules là file ngắn ghi những điều AI không tự suy ra được
  - Câu hỏi cho lớp: Có chỗ nào trong bốn ý này bạn muốn xem lại trước khi sang skill và connector?
- 🎨 Visual hint: Trái: ba card có hình line-art nối bằng mũi tên xuống, hiện theo click; phải: khung ví dụ AGENTS.md hoặc CLAUDE.md với ba rule.

## 2. Skills và connector

---

### SECTION DIVIDER · Skills and connectors
- Num: 02
- Title: Skills and\n*connectors*
- Sub: The methods and tools you give AI
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Rules là luật chung của project. Phần này thêm hai thứ: skill là cách làm một loại việc, connector là đường để AI tới dữ liệu thật trong công cụ của chúng ta. Đó là the methods and tools you give AI.
  - Bạn sẽ dùng lại hai thứ này ở Lesson 1.2, khi dựng agent.
- 🎨 Visual hint: Nền vàng, số phần rất lớn ở góc trên trái, title ở giữa, dòng mono nhỏ bên dưới.

---

### COMPARE · Prompt, rules file, skill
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

### SLIDE · What is a skill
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
  - Skill là cách chúng ta làm một loại việc, viết lại thành chỉ dẫn để AI mở ra khi cần.
  - Vì sao dùng: AI không tự nhớ lần trước chúng ta làm thế nào. Không có skill thì lần nào cũng phải giải thích lại, và kết quả mỗi lần một khác. Có skill thì cả team dùng chung một cách làm.
  - Khi nào dùng: việc đã làm một hai lần và biết là sẽ còn làm lại. Việc chỉ làm một lần thì viết prompt là đủ.
  - Ví dụ: mỗi bài học cần phần discussion và activity. Brainstorm với AI xong, chúng ta package cách làm đó thành skill để bài sau dùng lại.
  - Câu hỏi cho lớp: Tuần vừa rồi bạn phải giải thích lại việc nào cho AI?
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
  - Một skill thực ra chỉ là một folder. File bắt buộc là SKILL.md, mở đầu bằng một khối khai báo có name và description, phần thân là hướng dẫn. Hai folder references và assets là tuỳ chọn.
  - Một skill is a folder, nhưng AI không đọc hết mọi thứ ngay. Nó đọc theo ba mức, gọi là progressive disclosure:
    - Đầu phiên, agent chỉ thấy name and description của mọi skill, vài chục token mỗi skill
    - Khi the task matches, nó mới đọc instructions in SKILL.md
    - Supporting files chỉ được mở khi hướng dẫn nhắc đến
  - Vì vậy mô tả quyết định skill có được dùng hay không. Phần giữa hai dòng gạch --- là chỗ AI quét nhanh để biết skill có cần cho việc đang làm không, nên hãy viết rõ skill làm gì và dùng khi nào.
  - Giữ SKILL.md dưới khoảng 500 dòng, phần chi tiết tách sang references.
  - Định dạng này là chuẩn mở (agentskills.io), nên nhiều công cụ khác dùng được.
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
  - Phần đầu file có name và description, là chỗ AI đọc trước để quyết định có dùng skill hay không.
  - Phần thân bên dưới là instructions, chỉ được đọc khi việc chúng ta nhờ khớp với description.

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
  - Có hai cách tạo skill. Chúng ta xem cách 1 trước.
  - Cách 1, start from an idea: mô tả việc cần làm, nhờ AI tạo skill, dùng nó trên một việc thật, rồi kiểm tra kết quả và sửa. Hợp khi chúng ta đã hình dung rõ việc đó.
  - Chúng ta không phải viết từ trang trắng: gõ /create-skill trong Cursor, hoặc /skill-creator trong Claude (nếu chưa thấy thì cài thêm). Tên lệnh có thể đổi theo phiên bản, và mỗi công cụ đặt skill ở một vị trí khác nhau.
  - Cách nào thì cũng phải đọc lại SKILL.md và thử.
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
  - Cách 2, start from real work: chúng ta cứ làm quy trình hằng ngày cùng AI, theo cách chúng ta hiểu về việc đó. Khi thấy nó lặp lại một hai lần thì nhờ AI package thành skill, rồi thử lại trên việc mới. Hợp khi chúng ta biết làm nhưng chưa viết ra được các bước.
  - Skill viết từ việc đã làm thật thường sát hơn, vì đã lộ ra chỗ nào dễ sai. Với cách này cũng vậy, chúng ta đọc lại SKILL.md và thử.
  - Hình bên phải là ví dụ thật. Mỗi bài học cần phần discussion và activity. Mình brainstorm cùng AI cho tới khi ưng, rồi gõ đúng câu trong hình: package những activity vừa trao đổi thành một skill hoặc một quy trình để về sau dùng lại.
  - Mình không viết SKILL.md từ đầu. AI đã có cả cuộc trao đổi nên soạn được bản đầu, mình đọc lại và sửa.
  - Khi chúng ta nhờ như vậy, AI sẽ rà lại các skill đang có trước. Nếu đã có skill gần giống, AI thêm một dòng vào skill đó. Nếu chưa có skill nào như vậy, AI sẽ gợi ý bạn tạo skill mới.
  - Câu hỏi cho lớp: Việc nào bạn vừa làm cùng AI mà lần sau muốn dùng lại?
- 🎨 Visual hint: Trái: ba card có hình line-art nối bằng mũi tên xuống, hiện theo click; phải: ảnh câu lệnh và bản dịch.

---

### EXAMPLE · Packaging a class activity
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
  - Có hai cách để một skill được dùng. Đây là cách đầu: AI picks it up.
  - Agent chỉ thấy tên và mô tả của mọi skill. Khi việc chúng ta nhờ khớp với mô tả, nó mới đọc chỉ dẫn. Vì vậy mô tả viết rõ skill làm gì và dùng khi nào quyết định skill có được gọi hay không.
  - Hình bên phải là ví dụ thật. Mình chỉ gõ “dựng deck cho lesson này”, không gõ tên skill, và skill teaching-slide-deck tự được chạy.
  - Nếu skill không tự chạy, kiểm tra phần mô tả trước, rồi gọi tay để xác nhận skill vẫn đúng.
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
  - Cách thứ hai: you call it yourself. Chúng ta nêu đúng tên skill trong yêu cầu, ví dụ “Use the Interview synthesis skill on these notes”. Một số công cụ cho gõ /tên-skill.
  - Hình bên phải: gõ dấu / và vài chữ đầu của tên skill, công cụ AI gợi ý skill khớp tên, chúng ta chọn rồi viết tiếp yêu cầu.
  - Nhiều công cụ còn có “command”: một file markdown chứa sẵn một quy trình, gõ /tên để chạy. Trong Claude Code, command đã được gộp vào skill, nên chúng ta viết skill là đủ. Nếu có người hỏi, trả lời bằng câu này.
  - Cách gọi cụ thể khác nhau theo công cụ [to confirm]
  - Nên gọi tay khi chúng ta cần chắc chắn skill được dùng, hoặc khi chạy tự động mà skill không kích hoạt.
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
  - Chúng ta không cần viết skill từ đầu. Có thể tìm skill có sẵn từ marketplace chính thức của công cụ, GitHub hoặc cộng đồng.
  - Bốn bước:
    - Search theo loại việc chúng ta cần
    - Read SKILL.md và các file đi kèm để biết nó làm gì
    - Try trên một việc chúng ta đã biết kết quả
    - Keep or drop: giữ nguyên, sửa hoặc bỏ
  - Việc chung như đọc PDF hay xuất file thì dùng nguyên. Việc gắn với cách làm của team, như đánh giá hay research, thì sửa lại cho khớp principles của team.
  - Ví dụ: kiểm tra accessibility, viết microcopy, tóm tắt research, tạo tài liệu bàn giao.
  - Skill từ nguồn lạ cần đọc kỹ trước khi dùng. Slide tiếp theo nói về rủi ro.
- 🎨 Visual hint: Trái: bốn card có hình line-art nối bằng mũi tên xuống, hiện theo click; phải: ảnh trang skills.sh và chú thích.

---

### IMAGE · Example skills for Product
- Kicker: Example
- Title: What goes into\n*Product skills?*
- On-slide:
  - A library of 77 skills for Product Managers. Each skill is a folder named after exactly what it does.
  - Source: Product Manager Skills, Dean Peters, github.com/deanpeters/Product-Manager-Skills, CC BY-NC-SA 4.0. Screenshot shows 30 of 77 skills.
- Ví dụ: Thư viện Product Manager Skills của Dean Peters: customer-journey-map, discovery-interview-prep, epic-breakdown-advisor.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là ví dụ cho câu hỏi "skill cho Product có thể gồm những gì". Ảnh chụp thư mục skills của thư viện Product Manager Skills, do Dean Peters tạo và chia sẻ trên GitHub, giấy phép CC BY-NC-SA 4.0.
  - Thư viện có 77 skill. Mỗi skill là một folder, và tên folder nói đúng việc của nó: customer-journey-map, discovery-interview-prep, epic-breakdown-advisor... Nhìn tên chúng ta đã đoán được skill dùng để làm gì.
  - Mình đưa ví dụ này để chúng ta thấy một skill nhỏ và cụ thể đến mức nào. Skill không phải một prompt khổng lồ, nó là cách làm cho một loại việc.
  - Lưu ý: đây là thư viện cho Product Manager, không phải cho mọi vai trong lớp, và mình chưa thử các skill này với lớp. Nếu muốn dùng, chúng ta đọc kỹ SKILL.md và áp quy tắc data safety như đã nói ở slide trước.
  - Giấy phép CC BY-NC-SA 4.0 nghĩa là: được dùng và chia sẻ lại kèm ghi nguồn, không dùng cho mục đích thương mại, và bản chia sẻ lại phải cùng giấy phép. [to confirm] việc chiếu ảnh này trong khoá học thu phí có phù hợp điều khoản NonCommercial không.
  - Câu hỏi cho lớp: Nhìn danh sách này, chúng ta muốn có skill nào cho công việc của mình?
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
  - Khi nào nên đóng gói thành skill?
  - Khi việc đó done once or twice, and likely again, có a fairly clear right way, và nhiều agent hoặc nhiều người cùng dùng.
  - Việc chỉ làm một lần thì viết prompt là đủ.
  - Ba rủi ro cần biết:
    - A wrong skill is wrong on every run
    - Skills go stale khi quy trình hoặc principles đổi, nên cần rà định kỳ
    - Skill từ nguồn lạ có thể chứa chỉ dẫn gây hại hoặc gửi dữ liệu ra ngoài. Hãy đọc SKILL.md và các file đi kèm trước khi dùng, và áp quy tắc data safety như khi dán tài liệu
  - Nếu công ty không cho tải skill bên ngoài, đó là chính sách an toàn dữ liệu chứ không phải trở ngại.
  - Hỏi bộ phận IT hoặc security xem được dùng gì.
  - Nếu có kho skill nội bộ đã duyệt thì dùng kho đó.
  - Nếu không, chúng ta tự viết skill từ quy trình của mình, vì skill chỉ là file chỉ dẫn bằng chữ nên chúng ta viết và đọc lại được.
  - Skill tự viết còn có lợi: đúng với cách làm của team và chúng ta biết rõ trong đó có gì.
  - Skill là chỉ dẫn cho AI, không bảo đảm kết quả. Chúng ta vẫn kiểm tra output.
  - Skill, AGENTS.md hay ghi chú research đều là file trong folder, và skill sai thì sai ở mọi lần chạy. Những file này cần một nơi lưu lịch sử và có người rà lại. Nơi đó là GitHub, phần bốn.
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
  - Grant only what’s needed and keep sensitive data out (see Data Safety)
  - Use cases
  - Read Figma files directly
  - Read Drive, Notion and Confluence docs
  - View Jira and Linear tickets
  - Write to other tools, e.g. post to Slack
  - Query data and analytics
- Ví dụ: Delivery App: nối Figma để AI đọc thẳng file thay vì chụp từng màn rồi dán; ghi chú research ở Notion thì nối Notion để đối chiếu.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Skill dạy AI cách làm. Connector là thứ còn lại của phần này: đường để AI tới dữ liệu thật trong công cụ của chúng ta. Ở Lesson 1.2, skill và connector là hai thứ trang bị cho một agent.
  - Connector là one specific link giữa AI và công cụ hay nguồn dữ liệu bên ngoài, như Figma, Drive, Notion, Slack. Hiểu đơn giản: connector là cái cửa để AI đi vào công cụ của chúng ta.
  - Nếu không có connector, AI chỉ thấy những gì chúng ta dán vào chat. Chúng ta phải mở Figma, chụp màn hình hoặc copy chữ, rồi dán sang.
  - Có connector, AI tự mở đúng file, đọc đúng chỗ, và works on real data.
  - MCP (Model Context Protocol) là open standard đứng sau. Nó giống một kiểu ổ cắm chung: mỗi công cụ làm một lần theo chuẩn này, AI nào hỗ trợ chuẩn cũng nối vào được. Trước đây mỗi công cụ cần một kiểu tích hợp riêng cho từng AI.
  - Cách hoạt động ở mức đơn giản:
    - Công cụ (Figma, Drive, Notion...) có một MCP server, liệt kê những việc AI được phép làm
    - công cụ AI của chúng ta là phía kết nối, gọi các việc đó khi cần
    - Chúng ta đăng nhập và cấp quyền một lần, sau đó AI dùng lại
  - Có hai loại việc: đọc và ghi. Đọc là xem file Figma, tài liệu Drive hay Notion, ticket Jira hoặc Linear, hay truy vấn dữ liệu analytics. Ghi là đăng lên Slack hoặc tạo ticket. Việc ghi tác động ra bên ngoài nên cần cẩn thận hơn.
  - Ví dụ trong Delivery App: thay vì chụp từng màn Figma rồi dán, chúng ta nối Figma để AI đọc thẳng file. Ghi chú research nằm ở Notion thì nối Notion để AI đọc cùng lúc, rồi đối chiếu với nhau.
  - Quyền truy cập: chỉ nối phần cần thiết, không nối dữ liệu nhạy cảm. Với việc ghi, nên để AI hỏi lại chúng ta trước khi làm. Phần này mình nói kỹ ở slide Data Safety phía sau.
  - Một lưu ý: connector cho AI nhìn thấy nhiều hơn, nhưng không đảm bảo AI hiểu đúng.
  - Chúng ta vẫn kiểm tra kết quả với nguồn.
  - Câu hỏi cho lớp: Công cụ nào chúng ta đang copy và dán sang AI nhiều nhất, và nếu nối connector thì chúng ta muốn AI chỉ đọc hay được ghi?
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
  - Mỗi dòng là một công cụ bên ngoài. Chúng ta bật cái nào thì AI mới tới được công cụ đó.
  - Nhắc lại: chỉ bật những gì cần thiết, không cho AI vào dữ liệu nhạy cảm.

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
  - Chúng ta đã có skill và connector; agent học ở Lesson 1.2. Giả sử chúng ta làm ba repo và repo nào cũng cần cùng bộ đó. Copy tay thì sửa một chỗ phải nhớ sửa hai chỗ kia.
  - Hàng trên là đồ nghề: skill, agent, connector (MCP) và hook, tức việc tự chạy khi công cụ tới một mốc.
  - Plugin là a toolbox for many repos, gom chúng thành một gói.
  - Cài vào là dùng được ở nhiều repo. Luật riêng của từng project vẫn nằm trong AGENTS.md của repo đó.
  - Có bản mới thì chúng ta cập nhật, không phải copy từng file. Có công cụ cho đóng kèm rules vào plugin, có công cụ không.
  - Muốn tự làm một plugin: gom đồ nghề vào một folder, rồi nhờ AI đóng gói folder đó thành plugin dùng được ở nhiều repo. Chúng ta kiểm lại kết quả:
    - Có file plugin.json ghi tên, version và mô tả, cùng các folder con như skills/ và agents/
    - Folder đã nằm trên một repo Git, có file danh mục (marketplace) liệt kê các plugin trong repo
    - Trong công cụ AI, thêm repo đó làm marketplace rồi cài plugin cần dùng
    - Khi sửa skill, tăng version và push. Máy đã cài thì cập nhật để nhận bản mới
  - Muốn cả team cùng dùng thì khai báo trong file settings của project. Tên file, vị trí và cách cài khác nhau theo công cụ, nên chúng ta xem tài liệu của công cụ đang dùng trước khi làm.
  - Khoá này ít bạn cần tới. Khi phải copy cùng một bộ skill sang repo thứ hai, thứ ba thì hãy nghĩ tới plugin. Plugin từ nguồn lạ cũng rủi ro như skill lạ: đọc bên trong trước khi cài.
  - Câu hỏi cho lớp: bộ skill nào chúng ta sẽ muốn mang sang project khác?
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
  - Đây là một ví dụ thực tế: kho skills của mình, đang để công khai trên GitHub.
  - Trong ảnh có nhiều tên folder và dòng lệnh, bạn chưa cần đọc. Cứ hình dung đây là one toolkit, một tủ đồ nghề, mỗi ngăn là một gói cho một nhóm việc.
  - Một gói không chỉ có skill. Như ở slide trước, gói còn có thể chứa agent, connector và hook.
  - Ví dụ, ngăn teaching chứa những hướng dẫn mình dùng khi soạn bài.
  - Muốn dùng, bạn set up once: kết nối công cụ AI với kho này, rồi chọn gói bạn cần. Sau đó mở repo nào cũng dùng được.
  - Khi cách làm thay đổi, mình chỉ sửa ở kho. Máy nào đã cài thì cập nhật là có bản mới.
  - Khi đọc tài liệu, bạn sẽ gặp ba từ: repo là kho chứa một dự án, và kho skills này cũng là một repo. Plugin là từng gói, còn marketplace là danh sách các gói.
  - Tiếp theo, chúng ta xem AI đọc file nào trước khi mở một repo.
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
  - Chúng ta vừa thấy plugin nằm trong một repo. Giờ mình xem khi AI mở một repo thì nó đọc gì đầu tiên.
  - AI đọc theo thứ tự này, từng file một:
    - README.md: cổng vào của repo, cho cả người lẫn AI, ghi what the repo is and who it’s for. Summary lại tấp cả context quy trình của project, khi mở một phiên chat hay bắt đầu quy trình thì nó sẽ đọc đầu tiên
  - Bên trong thường ghi repo này là gì và dành cho ai, nên đọc file nào trước, và bắt đầu từ đâu.
  - Người mới và AI mở folder lần đầu chỉ thấy tên file, nên cần một chỗ để biết đi đường nào như chơi game mà mình lụm được cái map là thấy yên tâm
  - Một README tốt ngắn: nó dẫn sang các file khác, không chép lại nội dung của chúng
    - AGENTS.md: rules and a folder map for AI. Nhắc lại là nó chỉ là luật, không phải rào chắn kỹ thuật. Chúng ta có thể hình dung nó như tờ phụ lục trong hộp Lego: liệt kê có bao nhiêu agent và mỗi agent làm gì
    - SKILL.md: cách làm một loại việc. Phần Skills đã học kỹ, hôm nay chỉ cần biết nó nằm trong repo
  - Các file này đều là markdown, nên chúng ta đọc và chỉnh được mà không cần viết code.
  - Nếu chúng ta nghĩ "mình không phải dev", đừng lo: những file này không cần viết bằng tay. Chúng ta nhờ AI viết rồi đọc lại và chỉnh.
  - Biết AI đọc gì rồi, chúng ta kiểm tra nhanh phần này bằng một câu hỏi.
- 🎨 Visual hint: Ba card tên file có icon, mỗi card hai dòng: file là gì và học ở đâu.

---

### MILESTONE · Quick check
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng một chút để xem còn nhớ gì từ phần vừa học. Quiz không chấm điểm, chọn sai cũng không sao.
  - Mỗi người gõ đáp án vào chat. Slide này và câu hỏi kế tiếp mất khoảng 2 đến 3 phút.
- 🎨 Visual hint: TYPOGRAPHIC. Nền tím; line-art trắng hai người đang trò chuyện phía trên tiêu đề.

### NUMBERED · Quick check 2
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

## 3. One shared brain

---

### SECTION DIVIDER · One shared brain
- Num: 03
- Title: One shared *brain*
- Sub: The outcome of this course
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ý này có nhiều tên gọi: knowledge base, memory bank, LLM wiki, Knowledge Hub.
  - Context engineering là tên của cách chọn những gì AI được đọc. One shared brain là the outcome of this course.
- 🎨 Visual hint: Nền vàng, số phần rất lớn ở góc trên trái, title ở giữa, dòng mono nhỏ bên dưới.

---

### ACTIVITY · Missing context
- Title: Activity
- Sub: When did you realise that both you and AI were missing context? What happened?
- Ví dụ: Không cần. Học viên kể chuyện của mình.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi vào phần này, chúng ta dừng một chút để nhớ lại những lần làm việc với AI.
  - Bạn kể một lần thật: bạn nhờ AI việc gì, lúc đó cả hai missing context nào, và bạn phát hiện ra bằng cách nào. Gõ vào chat hoặc mở mic đều được.
  - Chưa gặp lần nào cũng không sao, bạn nghe người khác kể.
- 🎨 Visual hint: Nền tím, line-art hai người trò chuyện, title và một câu hỏi.

---

### STATEMENT · The context gap
- Kicker: The problem
- Title: Without context,\n*a solution is just a guess*
- Sub: AI only knows what we give it. Without context, an answer can sound right and still miss.
- Ví dụ: Trong notes (đơn bị huỷ, ví dụ giả định).
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Những chuyện chúng ta vừa kể thường có chung một vấn đề: without context, a solution is just a guess.
  - AI viết ra solution rất nhanh. Nhưng nó chỉ biết những gì nằm trước mặt nó: thường là một câu prompt và vài tài liệu chúng ta nhớ ra để dán vào.
  - Ví dụ: bạn nhờ AI đề xuất cách giảm đơn bị huỷ. Nó không biết người dùng đã nói gì, team đã thử gì, ràng buộc nào đang có. Câu trả lời đọc rất ổn, nhưng áp vào product thì dễ trật.
- 🎨 Visual hint: STATEMENT nền trắng, chữ đậm, dòng hai màu tím.

---

### DIAGRAM · What a shared brain is
- Kicker: Definition
- Title: One shared brain\n*what is it?*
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
  - Đây là câu trả lời cho vấn đề vừa rồi: one shared folder giữ context, để lần sau không ai phải kể lại từ đầu.
  - Folder này không chỉ chứa research và quyết định. Làm tới đâu, kết quả nằm ở đó, kể cả những việc ở cuối quá trình.
  - Ghi nhớ đã cũ mà AI vẫn tin là rủi ro dễ gặp, nên dọn thường xuyên quan trọng như ghi mới.
  - Cách giữ cho nó đúng: ghi rõ mỗi điều từ đâu ra và đã kiểm chứng chưa. Update or delete anything out of date trước khi viết thêm. Cần gì mới mở thêm file đó.
  - Mục lục nên ngắn. Ví dụ, theo tài liệu của Claude Code, đầu session công cụ chỉ nạp 200 dòng hoặc 25KB đầu của MEMORY.md.
  - Luật trong file chỉ là lời dặn, AI vẫn có thể làm sai. Vì vậy người đọc lại trước khi lưu.
  - Nói thật trước khi bị hỏi: tính năng tự phát hiện chỗ yếu chưa được thử với lớp học thật, nên chúng ta tự đối chiếu vài dòng mỗi lần dùng.
  - Sẽ có người hỏi: sao không làm trên Notion rồi nối MCP? Câu trả lời ngắn: AI làm việc trực tiếp trên file markdown, Git ghi lại từng thay đổi nên AI sửa hỏng thì quay về được, và folder mở được ở nhiều công cụ AI.
  - One shared brain mặc định riêng tư, chỉ chia sẻ khi project cho phép.
  - Câu hỏi cho lớp: Trong project của bạn, thông tin nào AI hay phải được kể lại nhất?
- 🎨 Visual hint: Title bên trái, khung icon mạng nút bên phải; bên dưới ba cột WHAT, WHY, WHEN có đường kẻ đậm.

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
  - Andrej Karpathy mô tả ý này vào tháng 4 năm 2026: để AI duy trì một wiki bền vững thay vì tìm lại tài liệu gốc ở mỗi câu hỏi; lý do ông nêu là người ta bỏ wiki vì công bảo trì, còn AI không ngại cập nhật liên kết. Ông gọi đây là một ý tưởng để thử, và trong mô tả của ông thì AI viết cả wiki. Khoá thêm bước bạn kiểm tra trước khi dùng.
  - Raw sources gồm transcript đã ẩn danh, review và tài liệu của team. Đây là original material, được lưu nguyên trạng (kept untouched) để có thể đối chiếu khi cần.
  - Wiki gồm evidence notes, insight, opportunity và decision. Mỗi mục có một ID, được viết bằng Markdown và liên kết với nhau. Riêng evidence notes thì từ Lesson 2 chúng ta gom theo buổi phỏng vấn, mỗi buổi một file. AI có thể hỗ trợ soạn nháp, nhưng chúng ta cần kiểm tra trước khi sử dụng.
  - Schema là một file ngắn hướng dẫn AI cần đọc gì trước và những quy tắc nào phải tuân theo. Trong khoá học, file này là `AGENTS.md`.
  - Two files help you find your way: index (`README.md`) cho biết hub có gì, log (`case-log.md`) ghi mỗi lần đưa nguồn vào hoặc đổi quyết định
  - Chỉ vào ba file của project mẫu, một phút
  - Câu hỏi cho lớp: Trong project của chúng ta, thứ nào nên là raw source?
- 🎨 Visual hint: Ba card đánh số 01 đến 03, cả ba card nền trắng; mỗi card có tên lớp và mô tả; dòng ghi chú về index và log ở đáy.

---

### DIAGRAM · What you take home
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

### SECTION DIVIDER · Live demo
- Title: Live demo
- Sub: The shared brain of a real project
- Ví dụ: Không cần. Slide chuyển sang phần demo.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Live demo khoảng 5 phút, trên hub của một project thật của mình. Mình đi qua năm bước:
    - Trang Overview: chỉ index, trạng thái gate và bảng alignment
    - Bấm một decision: thấy nó nối tới opportunity, hypothesis, principle, test và metric
    - Lần ngược ra user need để thấy decision có lý do
    - Chỉ phần cảnh báo: decision không có user need, hypothesis chưa test, link hỏng
    - Mở một item để thấy mỗi item là một file
  - Hub của chúng ta sẽ có cấu trúc này. Hôm nay chưa cần dựng hub, bài về nhà bắt đầu từ project folder, README và `AGENTS.md`.
- 🎨 Visual hint: Nền vàng, biểu tượng phát ở góc trên trái, title Live demo ở giữa, dòng mono nhỏ bên dưới.

---

### SLIDE · Activity (130dbe60)
- Slide: `130dbe60`
- Title: Activity
- On-slide:
  - So what value do you think a hub adds?
- Speaker notes:
  - Trước khi vào phần này, chúng ta dừng một chút để nhớ lại những lần làm việc với AI.
  - Bạn kể một lần thật: bạn nhờ AI việc gì, lúc đó cả hai thiếu thông tin nào, và bạn phát hiện ra bằng cách nào. Gõ vào chat hoặc mở mic đều được.
  - Chưa gặp lần nào cũng không sao, bạn nghe người khác kể.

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
  - Hub có bốn giá trị cho tổ chức:
    - Verifiable: bấm vào một quyết định là thấy bằng chứng, không cần họp
    - Weak spots show early: chỉ ra quyết định thiếu căn cứ trước khi chi tiền xây
    - Knowledge stays: người trong team rời đi thì lý do vẫn ở lại
    - Ready for reporting: trình bày dựa trên bằng chứng
  - Risk is contained: hub private by default, và ai chia sẻ thì chịu trách nhiệm.
  - Hub không làm thiết kế nhanh hơn. Nó làm cho thiết kế có AI đủ đáng tin để một tổ chức dám dựa vào.
  - Hub là một folder, và folder cần một nơi để tồn tại, lưu lịch sử và chia sẻ. Đó là phần bốn, GitHub; sau đó là Data Safety để biết tài liệu nào được phép đưa vào.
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
  - One function, one hub: mỗi chức năng sở hữu một loại dữ liệu và có người chịu trách nhiệm: Business giữ mục tiêu và metric, Technical giữ ràng buộc và kiến trúc, Design giữ insight và decision
  - Gộp hết vào một hub thì không ai là chủ của từng phần
  - Nói rõ mức chắc chắn: ý này đến từ trao đổi với người làm nghề, và chúng ta chưa tìm được nguồn công khai nào cho thấy một công ty đang chạy nó
  - AI là lớp nối: lấy dữ liệu liên quan và đối chiếu giữa ba hub
  - Phần này là lý thuyết, không có bài tập; hub của bạn là một trong ba nhánh
  - Câu hỏi cho lớp: Ở chỗ chúng ta làm, ai đang giữ mục tiêu business và ai giữ ràng buộc kỹ thuật?
  - Walkthrough cuối phần, chúng ta điểm lại:
  - - Thiếu context thì giải pháp chỉ là đoán
  - - One shared brain là một folder chung cho người và AI cùng đọc, cùng ghi
  - - Hub có ba lớp, bắt đầu từ tài liệu gốc để nguyên
  - - Mỗi chức năng giữ một hub, các hub liên hệ qua ID chung
  - Câu hỏi cho lớp: Nếu chỉ được ghi một điều vào hub của mình hôm nay, bạn ghi gì?
- 🎨 Visual hint: Khối AI tối ở trên đọc và đối chiếu ba hub (Business, Design, Technical) bên dưới; đường tím phía dưới nối ba hub, chú thích "ID chung: BIZ, DES, TEC".

---

## 4. GitHub cho người làm product

---

### SLIDE · Practice (15eea285)
- Slide: `15eea285`
- Title: Practice
- On-slide:
  - The topic we’ll all work on for six weeks
- Speaker notes:
  - Phần này là đề tài practice chung của cả khoá. Chúng ta xem vấn đề cần giải quyết, bốn tình huống, rồi đến tài liệu để bắt đầu.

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
  - GitHub là website that stores your project folder online, kèm lịch sử mọi thay đổi.
  - Mình muốn nhấn hai chữ: folder và lịch sử. Nó không chỉ là chỗ chứa file
  - Vì sao dùng nó:
  - - Many people and AI tools work on the same copy, không ai phải gửi file qua lại
  - - Có a place to review, comment and set permissions: ai được sửa gì
  - Hình dung đơn giản: Google Drive có Version history
  - còn GitHub giống Drive dành cho cả folder project
  - Hồi trước nó sẽ phổ biến ở engineering hơn là product và design
  - Chỗ ví dụ này chưa đúng:
  - - GitHub không tự lưu từng ký tự như Google Docs.
  - - Lịch sử chỉ có khi chúng ta chủ động chốt một phiên bản mà mình muốn stakeholder thấy được
- 🎨 Visual hint: Ba card: What và Why nền trắng, Ẩn dụ nền tối; mỗi card có icon, tiêu đề và hai dòng.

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
  - Mời lớp đoán trước, chưa bấm hiện đáp án. Bạn gõ một lý do vào chat là đủ.
  - Đáp án có ba ý:
    - History you control: mỗi commit là một lần chốt cả folder, kèm lời nhắn. AI sửa hỏng thì chúng ta quay về bản trước. Drive cũng có version history, nhưng theo từng file.
    - Review before it counts: thử thay đổi trên một bản nháp riêng, xem xong mới đưa vào bản chính. Lát nữa chúng ta gọi tên hai việc này là branch và pull request.
    - One place, ready to publish: nhiều công cụ AI cùng làm trên một repo, và GitHub Pages biến repo thành trang web. Pages miễn phí chỉ chạy với repo Public.
  - Còn một lý do thực tế: folder project nên nằm trên máy, không đặt trong Google Drive hay Dropbox, vì thư mục đồng bộ có thể làm hỏng file khi AI ghi.
  - Nói rõ mức chắc chắn: không bắt buộc phải là GitHub. Drive vẫn dùng tốt để đọc và chia sẻ tài liệu; chọn GitHub là lựa chọn của khoá, chưa có nghiên cứu so sánh trong công việc design.
- 🎨 Visual hint: Nền tím, line-art hai người nói chuyện, title Activity và câu hỏi ở giữa; ba card trắng đáp án và một dòng chốt hiện lần lượt theo click.

---

### EXAMPLE · A repository on GitHub
- Slide: `ex-github`
- Title: A repository on GitHub
- On-slide:
  - Example
  - Ảnh: GitHub page of a template repository with its folders, files and README
- Speaker notes:
  - Đây là cùng một kiểu project folder khi đã nằm trên GitHub.
  - Chúng ta chỉ vào ba chỗ: danh sách folder và file, dòng ghi lần thay đổi gần nhất, và phần README phía dưới.
  - Ai được cấp quyền đều mở được cùng một bản này.

---

### SLIDE · Key terms to remember (github-vocab)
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
  - Mình đi theo thứ tự trái sang phải, trên xuống dưới, mỗi từ khoảng 40 giây, và dùng Delivery App làm ví dụ xuyên suốt.
  - Repo là folder của cả project, gồm context, research, thiết kế và AGENTS.md. Commit “saves your latest changes as one version”, kèm lời nhắn, ví dụ "thêm 20 review đã gắn tag".
  - Push “sends your commits from your computer to GitHub” để người khác và công cụ khác thấy. Trước khi push, mọi thứ chỉ nằm trên máy chúng ta. Branch là bản nháp chạy song song: chúng ta thử một hướng onboarding mới mà bản chính vẫn nguyên.
  - Pull request là “a request to merge”: đề nghị ghép bản nháp vào bản chính. Đây là chỗ bạn review output của AI: xem từng thay đổi, comment, duyệt hoặc yêu cầu sửa. Trong sáu từ này, bạn dùng pull request nhiều nhất.
  - Run localhost là “run and preview” prototype ngay trên máy, mở ở địa chỉ dạng localhost:3000, chỉ chúng ta thấy được. Xem ổn rồi mới push.
  - Không cần nhớ hết. Slide này mở lại được khi chúng ta gặp từ lạ.
  - Có từ vựng rồi, giờ mình đặt chúng vào một bức tranh: ai làm gì với repo.
  - Câu hỏi cho lớp: AI vừa dựng xong màn hình thanh toán mới, chúng ta làm gì trước, push hay run localhost? (Run localhost, rồi mới push)
- 🎨 Visual hint: Lưới bốn card (hai hàng hai cột): Commit, Push, Pull request, Run localhost; mỗi card có icon, tên lớn và một câu.

---

### DIAGRAM · How a repo works
- Kicker: Workflow
- Title: How a repo *works*
- Ví dụ: Bạn chỉ đạo AI coding tool, xem thử bằng run localhost, ổn mới push lên repo; teammate pull về hoặc gửi pull request.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước có sáu từ. Slide này đặt chúng vào một bức tranh: ai làm gì với repo.
  - Đọc theo mũi tên, từ trái sang phải:
    - On your machine, chúng ta direct AI coding tool; AI sửa file trong folder project trên máy chúng ta
    - Chúng ta xem thử bằng run localhost. Chưa ổn thì bảo AI sửa tiếp, mọi thứ vẫn chỉ nằm trên máy chúng ta
    - Khi ổn, chúng ta commit để chốt phiên bản rồi push lên một branch trên repo GitHub. Nhiều AI coding tool cũng chạy được lệnh git nếu chúng ta cho phép, nên chúng ta nên giữ quyền duyệt ở bước này
    - Trên GitHub, chúng ta mở pull request để đề nghị ghép branch vào bản chính. Teammate xem từng thay đổi, comment, duyệt rồi mới ghép
    - Teammate pull về máy để dùng bản mới
  - Hình là luồng chung. Mỗi tool có cách chạy lệnh git riêng, nên chúng ta kiểm tra tool của mình.
  - Câu hỏi cho lớp: Trong luồng này, bước nào chúng ta sợ nhất là AI làm thay mình?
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
  - Ví dụ trong Delivery App: chúng ta muốn thử một hướng onboarding mới mà chưa chắc.
  - Main là đường dưới, tức “the version everyone uses”: bản mà cả team đang dùng.
  - Branch là đường trên. Chúng ta “try changes here”: sửa, commit nhiều lần, hỏng thì bỏ branch, main không bị ảnh hưởng.
  - Khi ổn, chúng ta mở pull request. Teammate xem từng thay đổi, rồi mới ghép vào main.
  - Câu hỏi cho lớp: Trong công việc của bạn, thay đổi nào nên thử trên branch trước?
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
  - Push đưa file lên GitHub, còn publish là cho người khác mở bằng link. Hub là markdown, mà trình duyệt chỉ hiện file .md như chữ thường, nên cần một file index.html. Chúng ta nhờ AI dựng, như ở slide Markdown và HTML.
  - Ba bước:
    - Put the cleaned-up copy in a Public repo. Trước khi push, AI hiện danh sách file và chúng ta đọc danh sách này: đây là chỗ cuối cùng để chặn dữ liệu chưa ẩn danh, mật khẩu, khoá API hay file của công ty
    - Trên github.com vào Settings → Pages, chọn Deploy from a branch, main, /(root), bấm Save
    - Open the link in a private window: chờ một đến hai phút, mở link https://tên-tài-khoản.github.io/tên-repo/ bằng cửa sổ ẩn danh để thấy đúng những gì người khác thấy
  - Cập nhật về sau: nói “Lưu và đăng lên”, link giữ nguyên. Muốn gỡ: tắt Pages hoặc xoá repo trong Settings.
  - AI không tự bật GitHub Pages hay chuyển repo sang Public. Hai việc đó chỉ chúng ta làm. Nếu link báo 404: kiểm tra repo là Public, Pages đã chọn main và /(root), rồi chờ hai phút.
  - Đây là bài về nhà, làm trước buổi Chủ nhật, và chỉ làm khi folder toàn dữ liệu giả.
  - Câu hỏi cho lớp: Hub của chúng ta nên mở cho ai xem: mentor, team, hay chỉ mình chúng ta?
  - Walkthrough cuối phần, chúng ta điểm lại:
  - - Commit là chốt một phiên bản, push là đưa lên GitHub
  - - Thử thay đổi trên branch, xem xong qua pull request mới ghép vào main
  - - Muốn người khác xem bằng link thì bật GitHub Pages, và đọc danh sách file trước khi để repo Public
  - Câu hỏi cho lớp: Bước nào trong luồng này bạn muốn tự thử trước?
- 🎨 Visual hint: SPLIT. Trái: ba bước đánh số tím; phải: hai ảnh chụp GitHub Pages (trang cài đặt và trang hiện link), bo góc, không viền.

---

## 5. Data Safety, hỏi đáp và kết

---

### SECTION DIVIDER · Data Safety
- Num: 05
- Title: Data Safety
- Sub: Classify documents before they go into AI
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phần mới này nói về việc trước khi dán tài liệu vào agent: classify documents before they go into AI, và tập thói quen kiểm tra.
- 🎨 Visual hint: Nền vàng, số phần rất lớn ở góc trên trái, title ở giữa, dòng mono nhỏ bên dưới.

---

### NUMBERED · Three kinds of material
- Kicker: Definition
- Title: Data *Safety*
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
- Ví dụ: Transcript phỏng vấn là loại dễ dán vào AI nhất: thay tên bằng P1, P2, bỏ công ty, số điện thoại và email trước khi AI nhìn thấy.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Data safety là câu hỏi chúng ta phải trả lời trước khi đưa bất kỳ thứ gì cho AI: dữ liệu này có được phép rời khỏi máy của mình không.
  - Dữ liệu cần cẩn thận gồm ba nhóm: participant names and identifying details, interview quotes and transcripts, và confidential files and customer data.
  - Với người làm product, transcript phỏng vấn là loại dễ dán vào AI nhất vì nó rất hữu ích để tổng hợp.
  - Vì sao phải cẩn thận: dữ liệu đã dán vào có thể bị lưu hoặc dùng để train, và gần như không thu hồi được. Nó cũng có thể vi phạm quy định dữ liệu của công ty và Luật Bảo vệ dữ liệu cá nhân, có hiệu lực từ 01/01/2026.
  - Ba thời điểm cần dừng lại:
    - Before pasting anything into an AI tool: kiểm tra chính sách AI của công ty và phân loại tài liệu. Chưa có chính sách thì hỏi; còn phân vân thì đừng dán
    - Before AI sees a quote: thay tên bằng P1, P2, bỏ công ty, số điện thoại và email. Làm bằng find and replace trên máy chúng ta, không nhờ AI làm, vì như vậy dữ liệu đã bị gửi đi
    - Before connecting a connector: connector cho AI vào app được nối, như Drive, Figma hay Notion. Chúng ta xem nó đọc và sửa được gì, chỉ nối phần cần thiết và để quyền chỉ đọc khi được. Nội dung AI đọc từ đó có thể chứa lệnh cài cắm.
  - Thay tên bằng P1, P2 chưa phải là ẩn danh: chúng ta vẫn giữ một bảng ghi P1 là ai, nên đó vẫn là dữ liệu cá nhân, và bảng này phải để ngoài vùng AI đọc. Vai trò, tuổi, nơi ở hay thời điểm cũng đủ để nhận ra một người. Ví dụ "giám đốc sản phẩm ở Cần Thơ vừa chuyển nghề" không có tên nhưng người trong ngành vẫn đoán ra được, nên chúng ta bỏ chi tiết đó hoặc nói chung hơn, như "một PM ở thành phố lớn".
  - Dữ liệu gốc còn tên thật thì để ngoài folder mà AI đọc, vì file rules chỉ là lời dặn chứ không chặn được. File nào không đưa lên repo thì cũng đừng để trong folder agent đọc.
  - Output AI có được dùng cho công việc với client hay không, và ai sở hữu, tuỳ công ty và quốc gia; ghi trong project log chỗ nào đã dùng AI.
  - Chúng ta viết data rules của riêng mình ở bài tập về nhà; đến lúc đó đừng dán tài liệu thật vào công cụ AI. Nhắc đọc trang data controls của tool đang dùng; điều khoản đổi thường xuyên.
- 🎨 Visual hint: Title bên trái, khung icon khiên bên phải; bên dưới ba cột What, Why, When có đường kẻ đậm và gạch đầu dòng tím.

---

### FEATURE GRID · Real user data
- Slide: `user-data`
- Kicker: Real users
- Title: Before real data *goes to AI*
- On-slide:
  - Ask the participant
  - Say what you’re using AI for. Silence isn’t consent.
  - Check with legal before sending data overseas
  - Overseas tools can trigger legal paperwork.
  - Careful with the like and dislike buttons
  - Rating an answer may send the whole chat.
  - Not legal advice
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ba việc này dành cho lúc chúng ta làm với dữ liệu của người dùng thật, không phải dữ liệu giả.
  - Ask the participant: nói rõ với người tham gia chúng ta dùng AI để làm gì, ví dụ chép lời hay tổng hợp. Luật Bảo vệ dữ liệu cá nhân yêu cầu đồng ý theo từng mục đích, và im lặng không tính là đồng ý.
  - Sending data overseas: dùng nền tảng đặt ngoài Việt Nam để xử lý dữ liệu cá nhân thu ở Việt Nam được luật coi là chuyển dữ liệu xuyên biên giới. Tổ chức phải lập hồ sơ đánh giá tác động trong 60 ngày, trừ một số ngoại lệ. Chúng ta không tự quyết chuyện này, hỏi legal trước.
  - Like and dislike buttons: với một số công cụ, đánh giá một câu trả lời sẽ gửi cả cuộc chat đi để cải thiện model, kể cả khi đã tắt train.
  - Nội dung ở slide này is not legal advice.
  - Câu hỏi cho lớp: Form xin phép phỏng vấn của bạn đã nhắc đến AI chưa?
- 🎨 Visual hint: Ba card trắng ngang hàng, mỗi card một line-art (tờ đồng ý có chữ ký, quả địa cầu qua đường biên, ngón tay cái và khung chat); dòng nhỏ "Không phải tư vấn pháp lý" ở đáy. Mỗi click hiện một card.

---

### FEATURE GRID · When the company restricts AI
- Status: Tuỳ chọn, bỏ nếu trễ giờ.
- Kicker: Optional
- Title: When your company *locks things down*
- On-slide:
  - 01
  - Know your company’s level
  - Banned outright, approved tools only, or role-based access.
  - 02
  - Stay curious about security
  - Where is data stored, for how long, and is it used for training?
  - 03
  - Update by hand
  - Read the changes, try them on a sample project, then use them for real.
- Ví dụ: Năm 2023, Samsung cấm công cụ AI công cộng sau khi một số kỹ sư dán mã nguồn nội bộ vào chatbot (tin báo chí).
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói ba nhóm dữ liệu cần cẩn thận và ba lúc cần dừng lại. Slide này trả lời: nếu công ty hạn chế AI, chúng ta làm gì.
  - Công ty hạn chế AI thường ở một trong ba mức:
    - Banned outright: công ty cấm công cụ AI công cộng và chưa có công cụ thay thế. Chúng ta học kỹ năng trên project mẫu và soạn đề xuất xin duyệt
    - Approved tools only: chúng ta chỉ dùng công cụ đó, với loại dữ liệu được phép
    - Role-based access: AI chỉ đọc những tài liệu mà người hỏi đã được xem
  - Năm 2023, Samsung cấm công cụ AI công cộng sau khi một số kỹ sư dán mã nguồn nội bộ vào chatbot, rồi nhiều công ty đưa công cụ dành cho doanh nghiệp vào thay thế. Đây là tin báo chí, chính sách hiện tại của họ có thể đã khác.
  - Chúng ta hỏi security ba câu: dữ liệu lưu ở đâu, lưu bao lâu, và có dùng để train không. Nhiều công ty cũng không cho công cụ, agent hay skill tự cập nhật, vì skill, plugin hay connector có thể đổi nội dung sau khi đã được duyệt. Nếu công ty chúng ta như vậy:
    - Gọi agent bằng tay khi cần
    - Cập nhật bằng tay: đọc phần thay đổi, thử trên project mẫu rồi mới dùng cho việc thật
    - Hỏi IT ba câu: dùng bản ổn định hay mới nhất, có khoá phiên bản không, skill và connector lấy từ đâu
  - (tuỳ chọn) Slide này có thể bỏ nếu trễ giờ. Chi tiết nằm trong tài liệu đọc thêm "Data safety khi công ty siết bảo mật".
  - Câu hỏi cho lớp: Công ty chúng ta đang ở mức nào?
  - Walkthrough cuối phần, chúng ta điểm lại:
  - - Phân loại tài liệu trước khi đưa cho AI
  - - Dữ liệu người thật thì hỏi người tham gia trước, và bỏ thông tin định danh
  - - Công ty siết thì theo đúng mức được cho phép, và cập nhật công cụ bằng tay
  - Câu hỏi cho lớp: Trước khi sang phần hỏi đáp, bạn còn băn khoăn gì về dữ liệu của project mình?
- 🎨 Visual hint: Ba card nền trắng viền đen, mỗi card có minh hoạ line-art (ba ô xếp bậc Cấm hẳn, Được duyệt, Phân quyền; ba dòng có dấu hỏi; ba bước Đọc, Thử, Dùng nối bằng mũi tên), số tím, tiêu đề đậm và một câu mô tả.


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
  - Rồi đến các câu hỏi đã ghi trong chat suốt buổi; chọn câu được nhiều người quan tâm nhất trước
  - Câu nào cần số liệu hoặc cần nghĩ thêm: trả lời ngắn và hẹn trả lời bằng văn bản sau buổi
  - Nếu hỏi đáp kết thúc sớm: để học viên hỏi về hướng đi nghề nghiệp, và ai cần giúp cài công cụ AI thì ở lại làm cùng
  - Tám phút; sau đó là phần chuẩn bị cho buổi Chủ nhật và lời kết (sáu phút). Nếu còn thời gian thì nhắc lại việc dựng project folder
  - Câu hỏi cho lớp: Bạn sẽ giải thích lại thuật ngữ nào theo cách khác, hay chạy stage nào với AI theo cách khác?
- 🎨 Visual hint: Nửa trái nền tím chỉ có chữ Q&A trắng; nửa phải ba card dọc có icon: Nội dung hôm nay, Hướng đi nghề nghiệp, Khoá học.

---

### SLIDE · Next session (f93e9207)
- Slide: `f93e9207`
- Title: Next session
- On-slide:
  - Homework review
  - Agents
  - Agent and skill practice
- Speaker notes:
  - Rồi đến các câu hỏi đã ghi trong chat suốt buổi; chọn câu được nhiều người quan tâm nhất trước
  - Câu nào cần số liệu hoặc cần nghĩ thêm: trả lời ngắn và hẹn trả lời bằng văn bản sau buổi
  - Nếu hỏi đáp kết thúc sớm: để học viên hỏi về hướng đi nghề nghiệp, và ai cần giúp cài công cụ AI thì ở lại làm cùng
  - Tám phút; sau đó là phần chuẩn bị cho buổi Chủ nhật và lời kết (sáu phút). Nếu còn thời gian thì nhắc lại việc dựng project folder
  - Câu hỏi cho lớp: Bạn sẽ giải thích lại thuật ngữ nào theo cách khác, hay chạy stage nào với AI theo cách khác?

---

### PRACTICE · Keep the project going
- Kicker: Practice
- Title: A folder,\n*before Sunday*
- On-slide:
  - Build the project folder (Homework)
  - Set up your local project folder
  - Add relevant product context
  - Have AI draft README and AGENTS.md
  - Push to Git and go live (Homework)
  - Create a repository for your project folder
  - Push the folder to it
  - Turn on GitHub Pages and share the link
- Ví dụ: Thiết lập local project folder, viết data rules, viết product context, để AI soạn README và AGENTS.md; rồi push lên Git và bật trang live.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước buổi Chủ nhật, bạn làm hai việc ở nhà: dựng project folder, rồi push lên Git và bật trang live. Buổi đó chúng ta tạo skill và agent ngay trong folder này.
  - Viết data rules trước, rồi mới đưa tài liệu thật của project cho AI. Ai chưa chắc thì dùng dữ liệu giả.
  - Cách push và bật trang live giống slide publish lúc nãy. Chỉ push và bật trang live khi folder toàn dữ liệu giả; bạn nào làm project thật và không muốn công khai thì báo mentor.
- 🎨 Visual hint: Hai card ngang hàng, mỗi card có icon, nhãn pill Homework, tiêu đề lớn và các dòng bắt đầu bằng chấm tím. Mỗi click hiện một card.

---

### SECTION DIVIDER · Practice topic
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

---

### SPLIT · Practice topic
- Slide: `topic-intro`
- Kicker: Practice topic
- Title: Splitting costs *on group trips*
- On-slide:
  - Everyone pays for something, and hardly anyone writes it down
  - Working out who owes whom is slow and awkward
  - You choose the users and the solution, as long as you can say why
- Ví dụ: có (đề tài chung của khoá, theo project brief)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cả khoá làm chung đề tài splitting costs on group trips này, từ Discover đến Deliver trong sáu tuần.
  - Chắc nhiều bạn từng gặp cảnh này: về đến nhà rồi mà nhóm chat vẫn hỏi ai chuyển cho ai.
  - Bạn thiết kế cho bạn bè, đồng nghiệp hay gia đình đều được. Giải pháp không nhất thiết là app, nó có thể là một tính năng, một quy trình hoặc một cách làm khác.
  - Bạn nào muốn làm trên project thật của mình cũng được.
  - Với đề tài chung, chúng ta chỉ dùng dữ liệu giả.
  - Câu hỏi cho lớp: Chuyến đi gần nhất của bạn, ai là người tính tiền?
- 🎨 Visual hint: SPLIT. Trái: ba dòng ngăn bằng đường kẻ, dòng cuối chữ tím; phải: line-art ba người quanh một tờ hoá đơn. Mỗi click hiện một dòng.

---

### FEATURE GRID · Practice scenarios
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
- Ví dụ: có (bốn tình huống trong project brief)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Bốn scenarios này lấy từ project brief.
  - Bạn không cần giải cả bốn. Chọn một tình huống làm bạn tò mò, và nhớ là phải có người để hỏi.
  - Trong tài liệu nền còn có những tình huống khó hơn, như có người đến muộn hoặc nợ chéo nhiều vòng.
  - Chọn rồi vẫn đổi được. Phỏng vấn người thật ở Lesson 2 xong, bạn xem lại.
  - Câu hỏi cho lớp: Trong bốn tình huống, bạn đã từng gặp tình huống nào?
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
  - Bạn mở project brief trước, rồi đọc tài liệu nền.
  - Tên trên slide là link, bạn bấm vào là mở.
  - Tuần nào cũng vậy: thứ Năm học lý thuyết, rồi làm practice ở nhà và nộp vào Chủ nhật. Mentor sửa bài và chọn bài để showcase.
  - Tuần này bạn dựng project folder, viết data rules, viết bản nháp đầu tiên về sản phẩm, người dùng, job chính, rồi push lên Git và bật trang live.
  - Câu hỏi cho lớp: Để bắt đầu, bạn còn thiếu gì không?
- 🎨 Visual hint: Bốn card trắng ngang hàng, tên card là link màu tím, mỗi card một line-art (tờ đề bài, quyển sách, folder, điện thoại). Mỗi click hiện một card.

---

### SLIDE · Homework (0d00e120)
- Slide: `0d00e120`
- Title: Homework
- On-slide:
  - What to do before Sunday
- Speaker notes:
  - Trước buổi Chủ nhật, bạn có hai việc làm ở nhà: dựng project folder, rồi push lên Git và bật trang live.

---

### STATEMENT · Closing thought
- Kicker: Takeaway
- Title: Go crazy with AI!
- On-slide:
  - Winnie Nguyen
  - Nguyenphuctuongvan@gmail.com
- Ví dụ: Không cần. Slide kết.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Nhắc gửi cây folder và file product để nhận feedback sau khi làm xong bước 2 của bài tập (product-and-users)
  - Mời đặt câu hỏi; ở lại với ai cần giúp về project folder
- 🎨 Visual hint: Nền tím đặc, chữ trắng: kicker, title lớn "Go crazy with AI!", tên và email người dạy.

---

## Appendix. Slides in the deck Appendix

> Các slide dưới divider Appendix trong deck. Chiếu khi học viên hỏi hoặc còn thời gian.

---

### SLIDE · Appendix (divider-a)
- Slide: `divider-a`
- Title: Appendix
- On-slide:
  - A
  - Further reading
- Speaker notes: None.

---

### COMPARE · What AI is good at, where it falls short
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
    - Buổi 1: Overview
    - Discover (Lesson 2, buổi 3 và 4): Scope, Evidence
    - Define (Lesson 3, buổi 5 và 6): Problem brief
    - Develop (Lesson 4 và 5, buổi 7 đến 10): Options, flows và prototype; Alignment check
    - Deliver (Lesson 6, buổi 11 và 12): Findings. Project log thì ghi suốt khoá, mỗi decision một dòng
  - Đến buổi 12, hub hoàn thiện và đó là output cuối của khoá.
- 🎨 Visual hint: Hai hình thoi Double Diamond (hình đầu tô tím nhạt) và bốn cột giai đoạn, mỗi cột xếp các ô trang của hub.

---

### TABLE · Sharing the hub
- Kicker: Sharing the hub
- Title: Let others see the hub
- On-slide:
  - Bảng ba cột (Cách, Who converts to HTML, Hợp với), bốn hàng: Script của chương trình hoặc Pandoc (chạy trên máy bạn, ra một file HTML; hub nhỏ, gửi qua email hoặc chat); MkDocs, Docusaurus, Quartz (đọc cả folder, ra site có menu và tìm kiếm; hub nhiều trang, nhiều người xem); GitHub Pages, Notion, Confluence (nền tảng tự hiển thị; team đã dùng sẵn); Obsidian Publish (dịch vụ trả phí; ghi chú viết trong Obsidian)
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
- 🎨 Visual hint: Bảng dạng hàng như slide Nguồn của Lesson 2, hàng đầu nền tối (cách chương trình dùng); một thanh nền vàng bên dưới cho câu chốt. Nằm trong Appendix, sau slide Hub lớn dần.

---

### NUMBERED · Four concepts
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

### NUMBERED · Three rules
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
  - Câu hỏi cho lớp: Quy tắc nào chúng ta dễ vi phạm nhất khi làm việc gấp?
- 🎨 Visual hint: Ba card đánh số 01 đến 03, cả ba card nền trắng; card giữa có dòng mono ví dụ ID RET-02; dòng ghi chú nhỏ ở đáy.

---

### PROCESS · The shared ID thread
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
- Hidden: có (ẩn trên deck, nằm trong Appendix)
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng một chút để xem còn nhớ gì từ phần vừa học. Quiz không chấm điểm, chọn sai cũng không sao.
  - Mỗi người gõ đáp án vào chat. Slide này và câu hỏi kế tiếp mất khoảng 2 đến 3 phút.
- 🎨 Visual hint: TYPOGRAPHIC. Nền tím; line-art trắng hai người đang trò chuyện phía trên tiêu đề.

---

### NUMBERED · Quick check 1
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
  - Ví dụ trong Delivery App: nối Figma để AI đọc màn onboarding, nối Notion để đọc ghi chú research, rồi nhờ AI chỉ ra chỗ màn hình lệch với insight.
  - Câu hỏi cho lớp: Trong các connector này, cái nào chúng ta muốn nối đầu tiên, và AI chỉ đọc hay được ghi?
- 🎨 Visual hint: TYPOGRAPHIC. Hai cột không khung như slide What/Why/When, nhãn PRODUCT và DESIGN, mỗi cột bốn dòng tên công cụ đậm và một việc ngắn; câu chốt về đọc và ghi ở đáy.

---

### COMPARE · Folder + GitHub, or Notion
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
  - Câu hỏi cho lớp: Trong project của chúng ta, phần nào được công khai và phần nào không?
- 🎨 Visual hint: TWO CARDS. Hai card: trái nền trắng "Được công khai", phải nền tối "Chưa chắc, hoặc không"; mỗi card hai đến ba dòng; câu cảnh báo Pages ở đáy.

---

### MILESTONE · Ice breaker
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

## Appendix. Not in the current deck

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
  - Đáp án nằm ở `learning/reference/five-excerpts-answer-key.md` (riêng tư); không chiếu và không chép sang file khác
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
  - 04 · Trong khoá: buổi 2 đến 5, và hub làm bằng chứng cho lập luận
- Speaker notes:
  - Khoảng hai phút rưỡi cho mỗi hướng (bảy phút cho cả ba); mỗi hướng nêu làm gì, kỹ năng, bằng chứng và khoá giúp được gì
  - NN/g mô tả đây là những "adaptable generalists" coi UX là việc giải quyết vấn đề mang tính chiến lược, không phải sản xuất deliverable
  - Mức bằng chứng: vừa; một bài có thẩm quyền cộng một nghiên cứu gián tiếp
  - UX research là một hướng liên quan: NN/g nhắc research là điểm tạo khác biệt; buổi 2 và 3 sẽ làm việc với user research, gồm phỏng vấn user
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

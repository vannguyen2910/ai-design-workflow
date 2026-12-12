---
title: "Set Up Your AI Workspace"
summary: "Nền folder, file và rules, skill và connector, One shared brain, GitHub và publish hub thành live site, data safety, agent và đội AI."
subtitle: "The folders, files and rules AI works from, skills and connectors, the hub every later lesson builds on, how to publish it with GitHub, and your first agent"
type: lesson
program: ai-design-workflow
tags: [ai, design-process, terminology, context, markdown, rules, skills, agents, github, data-safety, hub, schema, foundational]
level: foundational
duration: "2 buổi, mỗi buổi 90 min"
date: 2026-10-06
draft: true
slides: "https://claude.ai/artifact/Dmc6zgaZrHQYunwHCeCVXa"
previous-session: ""
next-session: "Discover the Problem"
---
Buổi này đi theo thứ tự phụ thuộc, mỗi phần dùng thứ đã học ở phần trước: khái niệm làm việc với AI, folder, file và rules, skill và connector, hub, GitHub và publish, dữ liệu nào được đưa cho AI, rồi agent.

Bài học trong hai buổi. Buổi 1 đi mục 1 đến 7. Buổi 2, vào Chủ nhật, đầu buổi chữa nhanh bài về nhà (project folder và trang live); nửa đầu là mục 8 về agent; nửa sau cả lớp dựng một đội AI trên board Figma, mỗi bạn dựng skill và agent cho một vai rồi push lên repo của mình ([bài practice](design-process-with-ai-practice.md)).

> **AI-assisted, không phải AI-generated.** AI soạn nháp. Bạn kiểm tra. Bạn quyết định. Lập trường của chương trình: bạn là partner cùng business và product xác định vấn đề cần giải quyết trước khi build.

## Nội dung buổi học

1. Working with AI: bốn khái niệm
2. Folders, files and rules: project folder, GitHub, markdown, HTML, rules
3. Skills and connectors: skill, cách tạo, connector (MCP)
4. One shared brain: ba lớp, ba quy tắc và schema file
5. One hub or many: nhiều hub nối nhau bằng ID chung
6. GitHub and publishing: thêm từ vựng, repo, publish hub thành live site
7. Data safety: ba nhóm tài liệu
8. Agents and an AI team: agent, skill và tool, khi nào nên automate, đội AI

## Sau hai buổi, bạn có thể

1. Giải thích bốn khái niệm: context, grounding, hallucination, và AI-assisted so với AI-generated
2. Phân biệt markdown và HTML, và mô tả một project folder cùng README
3. Giải thích rules là gì, vì sao cần, và viết bản đầu một rules file ngắn
4. Phân biệt prompt, rules file và skill; nói connector (MCP) là gì
5. Giải thích ba lớp của hub (raw sources, wiki, schema) và ba quy tắc giữ cho hub đáng tin
6. Giải thích vì sao một công ty có thể giữ mỗi chức năng một hub, và nêu ba quy tắc cho ID chung
7. Đọc sáu từ vựng GitHub, và publish hub thành live site hoặc chọn không publish khi dữ liệu chưa được phép công khai
8. Phân loại tài liệu thành ba nhóm (safe, ask first, never in a public tool) và viết bản đầu data rules
9. Mô tả agent khác một lượt hỏi đáp ở điểm nào, phân biệt agent, skill và tool, và phác một đội AI cho product design
10. Đánh giá một workflow có đáng automate hay chưa bằng ba câu hỏi
11. Tạo skill và agent cho một vai trong đội AI, chạy thử, đối chiếu kết quả với nguồn và push lên repo của mình.

---

## 1. Working with AI: core concepts

### 1.1 Four concepts

Bạn đã dùng AI hằng tuần nên phần này gắn mỗi khái niệm vào ví dụ ở mục 1.2.

| Khái niệm | Định nghĩa | Hệ quả thực hành |
|---|---|---|
| **Context** | Mọi thứ AI nhìn thấy tại thời điểm đó: instruction, text đã dán, file đính kèm, các tin nhắn trước. Tài liệu dài và lộn xộn làm kết quả kém chính xác | Đưa đúng tài liệu, chỉ những phần một bước cần; AI không biết gì khác về project |
| **Grounding** | Gắn câu trả lời với tài liệu được cung cấp, không dựa vào kiến thức chung của AI | "Chỉ dùng tài liệu bên dưới. Mỗi ý lấy từ đâu?" |
| **Hallucination** | Câu trả lời tự tin nhưng bịa: một competitor không tồn tại, một câu quote chưa ai nói | Yêu cầu nguồn cho từng ý; cho phép AI trả lời "unknown" |
| **AI-assisted so với AI-generated** | AI-generated: AI quyết định. AI-assisted: bạn quyết định, AI soạn nháp và lắp ráp | AI soạn nháp. Bạn kiểm tra. Bạn quyết định |

Ba thuật ngữ khác được dạy đúng chỗ cần chúng: **AI coding tool** (đọc và ghi file trong project folder), **connector (MCP)** (mục 3.5) và **agent** (mục 4).

### 1.2 Worked example: one task, done twice

Ví dụ dùng project mẫu hư cấu của chương trình, Delivery App: nhiều khách mới không đặt lại sau đơn đầu tiên, team nghi ngờ giá là lý do và chưa có research nào.

- **Instruction 1 (mơ hồ):** "Làm sao để cải thiện onboarding cho Delivery App của tôi?"
- **Instruction 2 (có cấu trúc, đính kèm project mẫu):** "Chỉ dùng project mẫu. Liệt kê năm điều quan trọng nhất bạn cần biết mà KHÔNG có trong đó, và nói vì sao mỗi điều quan trọng. Không đoán, không dùng kiến thức chung để lấp chỗ trống. Nếu chỗ nào chưa rõ, trả lời 'unknown'. Chỉ trả về danh sách."

**Quan sát điển hình.** Instruction 1 thường cho lời khuyên tự tin nhưng chung chung. Instruction 2 thường hỏi đúng những điều chỉ research hoặc business mới trả lời được.

**Diễn giải.** Project mẫu là **context**; "chỉ dùng project mẫu" là **grounding**; lời khuyên tự tin của instruction 1 là rủi ro **hallucination**; "unknown" là lý do instruction 2 hữu ích. Việc cho phép "unknown" giúp giảm nội dung bịa là giả định thực hành, bạn kiểm tra ở Practice 1 (bước 5), chưa được đo.

### 1.3 Reuse rather than retype

Một cuộc hội thoại AI mới không biết gì về project, nên đính kèm file đã lưu thay vì mô tả từ trí nhớ. Một instruction tốt gồm: tài liệu cần dùng, một task duy nhất, quy định "chỉ dùng tài liệu này, nêu nguồn cho từng ý, trả lời 'unknown' nếu tài liệu không nói", và định dạng mong muốn (tương ứng khung CARE của Nielsen Norman Group).

---

## 2. Folders, files and rules

Mục này là nền cho mọi thứ sau: skill, agent và hub đều là file nằm trong một folder và làm việc theo rules.

**Context window** là bộ nhớ làm việc của AI trong một session. Tin nhắn, file và ảnh bạn gửi vào, câu trả lời, phần AI suy nghĩ, kết quả từ tool, rules và skill đều chiếm chỗ trong đó, và được đo bằng **token** (những mẩu chữ nhỏ, có thể là một từ hoặc một phần của từ). Chỗ này có giới hạn, nên thêm nhiều context chưa chắc đã tốt hơn.

**Vì sao chỉ chat thôi thì chưa đủ:**

- **Đầy dần:** session càng dài thì chi tiết cũ càng mờ đi hoặc bị tóm tắt lại.
- **Bắt đầu lại từ đầu:** chat mới không có đoạn chat cũ, nên bạn lại phải dán brief, rules và ghi chú.
- **Nằm một chỗ:** đồng đội và công cụ AI khác thường không thấy được đoạn chat đó, cũng không biết ai đã đổi gì.

Vì vậy, hãy giữ những thứ quan trọng trong file. Mỗi bước chỉ đưa cho AI phần cần dùng và nói rõ nó nên dựa vào nguồn nào. Các file đó cần một chỗ ở: project folder.

### 2.1 The project folder

Project folder (root folder) là một thư mục bình thường trên máy bạn, gom mọi thứ AI cần: tài liệu research, brief, file hướng dẫn, và chỗ để AI ghi kết quả. Folder này đặt ranh giới cho project và là phạm vi làm việc bạn giao cho công cụ AI. Khi mở công cụ AI trong đó, AI tìm và đọc được những file mà việc đang làm cần, thay vì chỉ thấy đoạn bạn dán vào chat. Kiến thức nằm trong file, ngoài context window (externalised memory), nên session khác và công cụ khác đọc cùng một nguồn. Thường có bốn nhóm: tài liệu nền, file đang làm, thư mục `learnings/` ghi điều đã học, và `README.md`. AI không tự nhớ phiên trước; thứ cần giữ chắc thì ghi vào file.

- Project nằm trong một folder local, không đặt trong Google Drive, iCloud, OneDrive hay Dropbox, vì thư mục đồng bộ có thể làm hỏng file khi AI ghi.
- Bạn tự sắp xếp folder, miễn là mỗi nhóm có chỗ riêng và rules ghi rõ chỗ đó.
- Hub mặc định là private.

Mở một folder lạ, bạn chỉ thấy tên file. `README.md`, một file chữ dạng markdown (mục 2.3), là cổng vào:

| File | Ai đọc | Chứa gì | Vì sao cần |
|---|---|---|---|
| `README.md` | Người, và AI khi bắt đầu | Folder này là gì, nên đọc file nào trước, bắt đầu từ đâu | Người mới và AI mở folder lần đầu cần một cổng vào, không thì phải mở từng file để đoán |

Một README tốt ngắn: nó trả lời "đây là gì, bắt đầu từ đâu" và dẫn sang các file khác, không chép lại nội dung của chúng. Các nguồn không thống nhất README phải có những mục nào, nên chương trình dùng README làm Index của hub, theo nghĩa ở 5.2.

Thử ngay: mở `README.md` của workspace template và trả lời: folder này là gì, nên đọc file nào trước, file nào dặn AI?

### 2.2 GitHub: folder trên mạng, kèm lịch sử

GitHub là website lưu folder project của bạn trên mạng, kèm lịch sử mọi thay đổi. Lý do dùng: nhiều người và nhiều công cụ AI cùng làm trên một bản, và có chỗ để review, góp ý, phân quyền. Hình dung GitHub như Google Drive dành cho cả folder project, nhưng chưa đúng hoàn toàn: lịch sử chỉ có khi bạn chủ động lưu một phiên bản. Git là công cụ ghi lịch sử chạy trên máy, GitHub là website dùng nó.

**Vì sao không dùng luôn Google Drive?** Mỗi commit (một lần lưu phiên bản) lưu cả folder kèm lời nhắn, nên AI sửa hỏng thì bạn quay về được; Drive cũng có version history, nhưng theo từng file. Bạn thử thay đổi trên một bản nháp riêng và xem xong mới đưa vào bản chính. Nhiều công cụ AI cùng làm trên một repo, và GitHub Pages biến repo thành trang web (bản miễn phí chỉ chạy với repo Public). Folder project cũng không nên đặt trong thư mục đồng bộ, vì file có thể hỏng khi AI ghi. Drive vẫn dùng tốt để đọc và chia sẻ tài liệu. Chọn GitHub là lựa chọn của khoá, chưa có nghiên cứu so sánh trong công việc design.

**Repository là gì.** Repository (repo) là đơn vị cơ bản nhất trên GitHub: folder project cùng lịch sử sửa của từng file, kèm chỗ trao đổi và theo dõi công việc. Repo Public thì ai cũng xem được; repo Private chỉ bạn và người được cấp quyền, trong tổ chức có thể thêm một số thành viên. Mở một repo lạ, đọc `README.md` trước rồi lướt tên folder và file (nguồn: GitHub Docs, "About repositories").

Ba từ cần nhớ trước:

| Từ | Nghĩa |
|---|---|
| **Repo** | Folder của cả project |
| **Main** | Bản cả team đang dùng |
| **Branch** | Bản nháp chạy song song, bản chính vẫn nguyên |

### 2.3 Markdown and HTML

Folder đã có chỗ ở. Nhiều file bên trong không phải Word hay PDF như bạn quen dùng, mà là markdown và HTML.

**Markdown (`.md`)** là văn bản thuần, người và AI cùng đọc được. Lý do dùng với AI: nhẹ hơn PDF hoặc Word nên tốn ít token, mở và sửa được bằng mọi công cụ, Git theo dõi được từng thay đổi. Hầu hết những gì bạn viết cho AI là markdown: rules file, `SKILL.md`, ghi chú research, cả output AI trả về. Bạn không cần nhớ cú pháp; AI viết được markdown, bạn chỉ cần đọc và chỉnh.

Khi mở một file `.md`, bạn gặp sáu thứ. Bạn chỉ cần nhìn ra file nói về gì, ai viết, và dẫn tới file nào:

- **Front matter:** khối giữa hai dòng `---` ở đầu file, ghi id, trạng thái, nguồn; AI và chương trình đọc để lọc và kiểm tra.
- **Đề mục:** dòng bắt đầu bằng `#`; nhiều dấu `#` thì mục càng nhỏ.
- **Danh sách và bảng:** dòng bắt đầu bằng `-` hoặc `1.`, và bảng vẽ bằng dấu `|`.
- **Liên kết:** `[chữ hiển thị](đường dẫn)`; đường dẫn tương đối cho biết file nằm ở đâu trong folder.
- **Quote:** dòng bắt đầu bằng `>`; trong hub là lời trích nguyên văn.
- **Code block:** khối giữa hai dòng ba dấu huyền, dùng cho ví dụ hoặc lệnh.


**HTML (`.html`)** là file mở bằng trình duyệt. Markdown cho AI đọc, HTML cho người xem: không cần cài đặt, một file là chia sẻ được, và gần sản phẩm thật hơn ảnh tĩnh. Dùng cho prototype tương tác, slide deck, dashboard, báo cáo nghiên cứu. AI viết giúp, bạn chỉ cần xem và chỉnh. Nếu trang dùng ảnh hay font nằm ngoài file, nhờ AI gói hết vào một file rồi mở thử trên máy khác. Prototype HTML trông như thật nhưng thường chưa có dữ liệu thật hay backend.

![Trang web whiteboard heuristic evaluation: ảnh màn hình một app giao đồ ăn xếp theo journey, kèm sticky note theo mức độ nghiêm trọng](../assets/html-example-heuristic-whiteboard.webp)

*Ví dụ 1: [whiteboard heuristic evaluation](https://vannguyen2910.github.io/ai-design-workflow-template/project/food-deliver-app-public/work/heuristic-evaluation/heuristic-whiteboard.html), một file HTML kéo và zoom được.*

![Màn hình mở đầu của prototype Travel Buddy trên trình duyệt, có nút Get started và Explore without signing up](../assets/html-example-travel-prototype.webp)

*Ví dụ 2: [prototype Travel Buddy](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/final-prototype/travel-buddy-final-prototype.html), chạy ngay trong trình duyệt.*

#### Use case: markdown là nguồn, HTML là kết quả

1. Viết nội dung và quy tắc bằng markdown: brief, rules file, ghi chú research, danh sách màn hình.
2. Đưa file `.md` cho AI, kèm yêu cầu "dựng thành một file HTML".
3. Mở file HTML trong trình duyệt. Muốn đổi thì sửa file `.md` hoặc nói với AI rồi dựng lại, không sửa tay trong HTML.

Markdown là nguồn sự thật, dễ đọc và dễ sửa; HTML là bản xuất ra và dựng lại được bất cứ lúc nào. Ví dụ trong Delivery App: bạn viết brief và danh sách năm màn hình bằng markdown, đưa cho AI, nhận lại một file HTML bấm qua được từng màn; muốn đổi thứ tự màn, bạn sửa dòng trong `.md` rồi dựng lại. File HTML do AI viết vẫn có thể sai hoặc bịa, nên bạn đối chiếu với file `.md` trước khi gửi cho người khác. Cùng mô hình này cho phép xem một hub như một trang web (mục 6.4).

### 2.4 Rules

**Rules** là một file ngắn ghi luật chung của project, AI đọc ở đầu mỗi session. Tên file tuỳ công cụ (`AGENTS.md`, `CLAUDE.md`, Cursor rules); chương trình dùng `AGENTS.md`. Trong file có: thứ tự đọc file, folder không được đọc, ghi vào đâu, và quy tắc cứng.

**Vì sao cần.** Mỗi cuộc hội thoại AI mới bắt đầu từ trống. Luật chỉ nằm trong đầu bạn hoặc một cuộc chat cũ thì AI không biết. Viết thành file thì mọi phiên và mọi agent cùng đọc một bản. Prompt chỉ có hiệu lực trong một cuộc chat. Dặn một lần cho một việc thì prompt là đủ.


**Rules là lời dặn, không phải rào chắn kỹ thuật.** `AGENTS.md` có thể dặn AI không đọc một folder nhưng không ép được; `.gitignore` cũng chỉ ngăn file lên Git. File confidential thì để ngoài folder.

**Bốn chỗ bạn gặp rules trong buổi này:** `AGENTS.md` (luật cho AI trong project folder, mục này); ba quy tắc của hub (mục 4.3); ba quy tắc cho ID chung giữa các hub (mục 5.3); data rules, luật cho chính bạn về việc được dán gì vào AI (mục 7).


**Cách viết rules.**

Rules file ngắn và cụ thể. Chỉ ghi điều AI không tự suy ra từ folder: thứ tự đọc, folder nào không đọc, quy tắc cứng (ví dụ ba quy tắc của hub ở mục 4.3). Thêm một dòng khi AI lặp lại cùng một lỗi. Một nghiên cứu arXiv (2026) thấy file ngữ cảnh do người viết chỉ cải thiện khiêm tốn và tăng chi phí xử lý khoảng 20%, nên file dài không tốt hơn file ngắn. Muốn biết file có giúp không, chạy cùng một task có file và không có file rồi so.

Ba bước: ghi điều AI không tự suy ra; để AI soạn nháp rồi bạn viết lại từng rule bằng lời của bạn; thêm dần khi AI lặp lỗi. Bạn làm hai bước đầu ở Practice 1.

---

## 3. Skills and connectors

Rules là luật chung của project. Mục này thêm hai thứ: **skill** là cách làm một loại việc, **connector** là đường để AI tới dữ liệu thật trong công cụ của bạn. Agent ở Lesson 1.2 dùng cả hai.

### 3.1 Prompt, rules file, skill

| | Prompt | Rules file | Skill |
|---|---|---|---|
| Là gì | Dặn một lần trong hội thoại | Luật chung của project, luôn đúng | Quy trình cho một loại việc |
| Ví dụ | Message, custom instructions | `AGENTS.md`, `CLAUDE.md`, Cursor rules | Agent Skills, custom GPT |
| Khi nào load | Có hiệu lực trong hội thoại đó | Load ở đầu mỗi session | Full nội dung load khi cần |

Rule cũng đốt nhiều token, nên chỉ đặt rule khi thật sự cần.

Rules file load ở đầu mỗi session nên viết ngắn. Với skill, ban đầu AI chỉ thấy tên và mô tả; phần còn lại chỉ load khi việc bạn nhờ khớp với skill.

### 3.2 A skill is a folder

Một skill là một folder. File bắt buộc là `SKILL.md`, mở đầu bằng khối khai báo có `name` và `description`, phần thân là hướng dẫn; `references/` và `assets/` là tuỳ chọn. AI đọc theo ba mức (progressive disclosure): đầu phiên chỉ thấy tên và mô tả; khi việc khớp mô tả thì đọc phần thân; tài liệu đi kèm chỉ mở khi hướng dẫn nhắc đến. Vì vậy mô tả quyết định skill có được dùng hay không. Giữ `SKILL.md` dưới khoảng 500 dòng. Đây là chuẩn mở (agentskills.io), nhiều công cụ dùng được.

### 3.3 Creating, calling and finding skills

**Skill là gì, vì sao, khi nào.** Skill là cách bạn làm một loại việc, viết lại thành chỉ dẫn để AI mở ra khi cần: khi nào dùng, các bước, đầu ra thế nào là đạt. AI không tự nhớ lần trước bạn làm thế nào, nên có skill thì không phải giải thích lại, kết quả đều hơn và cả team dùng chung được. Tạo skill khi bạn đã làm việc đó một hai lần và biết sẽ còn làm lại. Ví dụ trong Delivery App: skill tổng hợp phỏng vấn dùng khi có transcript mới, gồm các bước lấy quote, group theo vấn đề, ghi số người gặp, và chỉ đạt khi insight nào cũng có quote làm bằng chứng. Làm product thì ví dụ tương tự là skill viết user story theo mẫu của team, kèm acceptance criteria.

**Hai cách tạo.** (1) Từ một ý tưởng: mô tả việc, nhờ AI tạo skill, dùng trên một việc thật, kiểm tra kết quả rồi sửa. (2) Từ việc đang làm: cứ làm quy trình hằng ngày cùng AI; khi thấy nó lặp lại một hai lần thì nhờ AI package thành skill, rồi thử trên việc mới. Ví dụ: brainstorm xong activity cho một bài học thì package cách làm đó để bài sau dùng lại. Khi được nhờ package, AI sẽ rà lại các skill đang có trước: có skill gần giống thì thêm một dòng vào skill đó, chưa có thì gợi ý tạo skill mới. Vị trí đặt skill khác nhau theo công cụ. Nhiều công cụ AI có sẵn hoặc cho cài thêm một skill giúp viết skill.

**Hai cách gọi.** Tự động: agent dùng skill khi việc bạn nhờ khớp mô tả. Thủ công: bạn nêu đúng tên skill, hoặc gõ `/tên-skill` ở công cụ cho phép; gọi tay khi cần chắc chắn skill được dùng.

**Tìm skill có sẵn.** Tìm ở marketplace của công cụ, GitHub hoặc cộng đồng, rồi: đọc `SKILL.md` và file đi kèm, thử trên một việc đã biết kết quả, giữ nguyên, sửa hoặc bỏ. Việc gắn với cách làm của team thì sửa cho khớp principles của team.

### 3.4 When to create a skill, and the risks

Đáng đóng gói thành skill khi bạn đã làm việc đó một hai lần và còn làm lại, có cách làm đúng khá rõ, và nhiều agent hoặc người dùng chung. Việc chỉ làm một lần thì viết prompt. Rủi ro:

- Skill sai thì sai ở mọi lần chạy, và cũ đi khi quy trình hoặc principles đổi, nên cần rà định kỳ.
- Skill từ nguồn lạ có thể chứa chỉ dẫn gây hại hoặc gửi dữ liệu ra ngoài. Đọc `SKILL.md` và file đi kèm trước khi dùng.

Nếu công ty không cho tải skill bên ngoài, đó là chính sách an toàn dữ liệu: hỏi IT có kho skill nội bộ đã duyệt không, nếu không thì tự viết từ quy trình của mình. Skill không bảo đảm kết quả; bạn vẫn kiểm tra output. Skill, `AGENTS.md` hay ghi chú research đều là file trong folder, nên cần một nơi lưu lịch sử: GitHub (mục 2.2 và mục 6).

### 3.5 Connectors (MCP)

**Connector** là một kết nối giữa AI và công cụ hay nguồn dữ liệu bên ngoài, như Figma, Drive, Notion, Slack. **MCP** (Model Context Protocol) là chuẩn mở đứng sau, giống một ổ cắm chung: mỗi công cụ làm một lần theo chuẩn này, AI nào hỗ trợ chuẩn cũng nối vào được. Không có connector, AI chỉ thấy những gì bạn dán vào chat.

Hai loại việc: đọc (file Figma, tài liệu Drive hay Notion, ticket Jira hoặc Linear, analytics) và ghi (đăng lên Slack, tạo ticket). Việc ghi tác động ra bên ngoài nên để AI hỏi lại bạn trước khi ghi. Connector nào có sẵn tuỳ công cụ và gói đang dùng. Chỉ nối phần cần thiết và không nối dữ liệu nhạy cảm (mục 7). Bạn vẫn kiểm tra kết quả với nguồn. Nội dung từ nguồn lạ mà AI đọc vào cũng có thể chứa chỉ dẫn cài sẵn để lái AI làm việc khác.

**Câu hỏi thảo luận.** Có ý kiến cho rằng MCP đang mất dần giá trị, vì AI làm được ngày càng nhiều ngay trên markdown, HTML và repo. Đây là góc nhìn để thảo luận: chúng ta chưa thấy Anthropic nói muốn bỏ công cụ bên ngoài, và tháng 12/2025 họ đã trao MCP cho Agentic AI Foundation thuộc Linux Foundation để làm chuẩn mở chung. Trong công việc của bạn, việc nào vẫn cần connector, việc nào đã chuyển sang file trong repo?

### 3.6 Plugin

Plugin giống một hộp đồ nghề: gom skill, agent (mục 8), connector (MCP) và hook (việc tự chạy theo mốc) vào một gói, cài vào là dùng được ở nhiều repo. Có bản mới thì bạn cập nhật, không phải copy từng file. Đóng kèm rules được hay không là tuỳ công cụ AI, nên luật riêng của từng project vẫn nằm trong `AGENTS.md` của repo đó.

Cách set up: gom đồ nghề vào một folder, rồi nhờ AI đóng gói folder đó thành plugin dùng được ở nhiều repo. Bạn kiểm lại kết quả: folder có `plugin.json` cùng `skills/` và `agents/`, nằm trên một repo Git kèm file danh mục (marketplace). Sau đó thêm repo đó vào công cụ AI và cài. Tên file và cách cài khác nhau theo công cụ.

Ví dụ: một kho skills để công khai trên GitHub. Hãy hình dung nó như một tủ đồ nghề, mỗi ngăn là một gói cho một nhóm việc. Một gói không chỉ có skill, mà còn có thể chứa agent, connector và hook. Bạn set up một lần: kết nối công cụ AI với kho này rồi chọn gói bạn cần. Nếu cài ở scope user thì mọi repo trên máy đều dùng được. Khi đọc tài liệu, bạn sẽ gặp ba từ: repo là kho chứa một dự án (kho skills này cũng là một repo), plugin là từng gói (trong folder `plugins`), còn marketplace là danh sách các gói (trong folder `.claude-plugin`).

Trong khoá này bạn chưa cần tạo plugin. Khi phải copy cùng một bộ skill sang repo thứ hai, thứ ba, hoặc muốn cả team dùng chung, hãy nghĩ tới plugin. Plugin từ nguồn lạ cũng rủi ro như skill lạ: đọc bên trong trước khi cài.

**Khám phá plugin của người khác.** Nhiều repo công khai chia sẻ plugin và skill, ví dụ [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design), một skill vẽ diagram (MIT license). Trước khi cài, đọc bên trong, xem license và quy định của công ty. Trong một tổ chức, có thể để một team build và bảo trì plugin trong một repo nội bộ cho cả công ty cài, có người chịu trách nhiệm, có review và ghi version.

### 3.7 Ba file AI đọc trước

Khi AI mở một repo, nó đọc `README.md` (repo là gì, dành cho ai), `AGENTS.md` (luật và bản đồ folder) và `SKILL.md` (cách làm một loại việc).


---

## 4. One shared brain

Mục này nói One shared brain là gì và theo quy tắc nào. Trong bài, “hub” là cách gọi ngắn của nó.

### 4.1 Why a hub

**Thử nhớ lại.** Lần nào làm việc với AI, bạn nhận ra cả bạn lẫn nó đều thiếu context? Chuyện gì đã xảy ra?

**Vấn đề.** Thiếu context thì solution chỉ là đoán. AI chỉ biết những gì bạn đưa cho nó, nên câu trả lời nghe hợp lý nhưng dễ trật.

**One shared brain là gì.** Một folder chung chứa context của product và outcome của cả quá trình làm việc, gồm luật làm việc chung và kiến thức tích luỹ dần. Người và AI cùng đọc, cùng ghi. Nhờ vậy AI có đủ context hơn để đề xuất solution, việc sau dùng tiếp được kết quả của việc trước và cả team dựa vào cùng một nguồn.

**Ví dụ thật.** Hub của project mẫu Travel Buddy được dựng thành trang web: trang Overview đếm opportunity, hypothesis, decision, evidence và cho biết gate nào còn mở; trang Insights hiện từng mục dưới dạng card liên kết nhau, kể cả chỗ chưa có bằng chứng từ người dùng thật.

**Khi nào dùng và cập nhật.** Bắt đầu từ ngày đầu làm quen với product. Đầu session, AI đọc luật và mục lục, cần gì mới mở thêm. Làm xong thì ghi lại outcome và điều học được, kèm nguồn và mức đã kiểm chứng. Điều đã cũ thì xoá hoặc sửa trước khi viết thêm, và người kiểm tra lại trước khi lưu. Không đưa mật khẩu và dữ liệu cá nhân vào folder. Luật trong file chỉ là lời dặn, AI vẫn có thể làm sai. Các gợi ý này theo kinh nghiệm của một tác giả và tài liệu công cụ, chưa phải nghiên cứu trong công việc design.

Mỗi cuộc hội thoại AI mới bắt đầu từ trống. Insight kẹt trong một khung chat, không đi sang bước sau, và khi ai hỏi "vì sao quyết định này?" thì lý do nằm rải rác. Andrej Karpathy (04/2026) mô tả một cách khác: để AI duy trì một wiki bền vững thay vì tìm lại tài liệu gốc ở mỗi câu hỏi, vì người ta bỏ wiki do công bảo trì lớn hơn lợi ích, còn AI không ngại cập nhật liên kết. Ông gọi đây là ý tưởng để thử, và AI viết toàn bộ wiki. Hub của chương trình dùng cùng ý này, thêm bước bạn kiểm tra.

### 4.2 Three layers

| Lớp | Nội dung | Ai ghi |
|---|---|---|
| **Raw sources** | Thứ bạn thu được: transcript đã ẩn danh, review, tài liệu của team | Bạn đưa vào. Không ai sửa |
| **Wiki** | Thứ rút ra: evidence notes, insight, opportunity, decision, finding; mỗi mục có một ID, viết bằng Markdown và liên kết với nhau | AI soạn nháp, bạn kiểm tra |
| **Schema** | Quy ước làm việc: AI đọc gì trước, ghi vào đâu, quy tắc nào cứng. Trong chương trình là `AGENTS.md` | Bạn viết, AI giúp soạn |

Hai file giúp tìm đường trong hub. **Index** cho biết hub có gì và nên đọc gì trước (`README.md`). **Log** ghi theo thời gian mỗi lần đưa nguồn vào hoặc đổi quyết định, mỗi lần một dòng kèm lý do (`case-log.md`).


### 4.3 Three rules

Ba quy tắc này nằm trong schema và giữ cho hub đáng tin.

1. **Raw sources không bao giờ bị AI sửa.** Nếu bản tóm tắt sai, bạn vẫn có nguồn gốc để đối chiếu. Một nghiên cứu phỏng vấn 21 UX researcher, product manager và designer ([arXiv 2512.15944](https://arxiv.org/abs/2512.15944)) cho thấy phần lớn người tham gia ít tin AI khi để nó rút insight; không truy được về dữ liệu gốc là một trong các lý do, bên cạnh kết quả không ổn định, thiếu ý, và quote bịa hoặc gán sai người.
2. **Mỗi note có một ID**, để insight chỉ ra nó dựa vào note nào và bạn tìm lại được nguồn. Ví dụ `RET-02` là note số 2 của outcome RET.
3. **Quote phải nguyên văn.** Quote do AI tóm tắt lại nghe tự nhiên hơn quote thật, vì người thật nói câu dở dang. Buổi 3 dạy cách kiểm bằng chương trình.

### 4.4 The schema file

Schema chính là rules file ở mục 2.4 (trong chương trình là `AGENTS.md`) với ba quy tắc trên làm phần cứng.

---

## 5. One hub or many

Có đội đang bàn một hướng khác với "một hub cho tất cả": mỗi chức năng (business, technical, design) giữ hub riêng, và AI là lớp nối để đối chiếu. Mục này là lý thuyết, bạn không làm bài tập. Chương trình chưa tìm thấy case công khai nào, nên đừng xem đây là chuẩn.

### 5.1 Why one hub per function

Mỗi chức năng sở hữu một loại dữ liệu và có người chịu trách nhiệm riêng: business giữ mục tiêu và metric, technical giữ ràng buộc, design giữ insight và decision. Gộp vào một hub thì không ai là chủ của từng phần.

### 5.2 The thread is a shared ID

Sợi dây nối các hub là ID chung. Ví dụ một chuỗi: một mục tiêu business có ID; một opportunity trong hub design gắn với mục tiêu đó; một decision gắn với opportunity; một ràng buộc kỹ thuật trong hub technical gắn với decision; một test gắn với decision và ràng buộc.


Mỗi mục mang ID và nêu ID của mục nó dựa vào, nên AI đi được từ test ngược về mục tiêu business, qua cả ba hub. Đây là ý của requirements traceability: ID có từ trước khi viết, và kiểm tra hai chiều (mọi mục tiêu có ít nhất một test, mọi test truy được về một mục tiêu). Hub của bạn dùng ý này ở quy mô nhỏ: note ID như `RET-02`, insight ID như `IN-01`.

### 5.3 Three rules for shared IDs

1. **ID không đổi.** Đổi ID là cắt liên kết.
2. **ID không dùng lại.** Xoá một mục thì ID của nó cũng nghỉ.
3. **Mỗi chức năng một tiền tố**, để hai hub không đặt trùng ID. Ví dụ BIZ, DES, TEC là tiền tố minh hoạ, không phải chuẩn.

Các hub cũng cần vài field chung, ví dụ owner, status, version.

### 5.4 Two risks

- **Nối sai mà không báo lỗi.** Hai hub dùng cùng ID nhưng cấu trúc khác nhau thì cho ra kết quả sai mà không có cảnh báo. Không dùng tên hay email làm khoá.
- **AI nối nhanh, nhưng bạn vẫn kiểm tra:** mở cả hai nguồn của mỗi kết luận.

---

## 6. GitHub and publishing

Mọi thứ bạn dựng cho AI như `AGENTS.md`, skill hay ghi chú research đều là file trong một folder, hub cũng vậy. Folder đó nằm trên GitHub để lưu lịch sử và chia sẻ (mục 2.2). Mục tiêu là hiểu đủ để đọc và trao đổi với engineer, không phải để tự thao tác.

### 6.1 Four more words

Ba từ Repo, Main và Branch đã có ở mục 2.2. Bốn từ còn lại:

| Từ | Nghĩa |
|---|---|
| **Commit** | Một lần lưu phiên bản, kèm lời nhắn |
| **Push** | Gửi các commit từ máy lên GitHub. Trước khi push, mọi thứ chỉ nằm trên máy bạn |
| **Pull request** | Đề nghị ghép bản nháp vào bản chính; chỗ bạn review output của AI |
| **Run localhost** | Chạy và xem phiên bản trên máy ở địa chỉ dạng `localhost:3000`, chỉ bạn thấy được |

### 6.2 How a repo works

Bạn chỉ đạo AI coding tool; AI sửa file trong folder project trên máy bạn. Bạn xem thử bằng run localhost; chưa ổn thì bảo AI sửa tiếp. Chỉ khi ổn bạn mới push lên repo. AI không tự push, nên bạn là điểm dừng kiểm tra duy nhất giữa AI và những người khác. Teammate pull về để dùng, hoặc gửi pull request để review.

Khi AI mở một repo, nó đọc ba file đầu tiên: `README.md`, `AGENTS.md` và `SKILL.md`, đều là markdown mà bạn nhờ AI viết rồi đọc lại. Điều bạn cần biết: repo là folder của project, commit là một lần lưu phiên bản, pull request là chỗ review output của AI, và đọc được `README.md` và `AGENTS.md`. Chưa cần gõ lệnh terminal hay giải xung đột branch.

### 6.3 Why folder and GitHub, not Notion

Notion vẫn dùng tốt để đọc tài liệu, và nếu tài liệu đã nằm ở đó thì nối MCP để AI đọc. Với hub, chương trình chọn folder và GitHub vì: AI làm việc trực tiếp trên file markdown; Git ghi từng thay đổi nên AI sửa hỏng thì quay về; folder markdown mở được ở nhiều công cụ AI; và dữ liệu mặc định riêng tư, nằm trên máy và trong repo của bạn. Đây là lựa chọn của chương trình, chưa có nghiên cứu so sánh trong công việc design.

### 6.4 Publishing the hub as a live site

Push đưa file lên GitHub, còn publish là cho người khác mở bằng link. Trình duyệt hiện file `.md` như chữ thường, nên cần một bước chuyển markdown sang HTML (mục 2.3). Bạn nhờ AI dựng `index.html`.

Chọn nhánh bằng một câu hỏi: **toàn bộ project có được phép công khai không?** Không chắc thì chọn nhánh không công khai.

- **Được công khai (GitHub Pages).** Pages miễn phí chỉ chạy với repo Public và công khai mọi file trong repo, nên tạo một repo mới chỉ chứa bản đã làm sạch, không đổi repo Private đang dùng sang Public. Kiểm tra không có dữ liệu mật, thông tin cá nhân của người dùng, `_raw-private/` hay `_personal/`. Rồi push; vào Settings → Pages, chọn Deploy from a branch, `main`, `/(root)`, Save; chờ một đến hai phút và mở `https://<tên-tài-khoản>.github.io/<tên-repo>/` bằng cửa sổ ẩn danh. Trước khi push, đọc danh sách file AI đưa ra: đây là chỗ cuối để chặn dữ liệu chưa ẩn danh, mật khẩu, khoá API hay file của công ty. AI không tự bật Pages hay chuyển repo sang Public.
- **Không công khai.** Không bật Pages. Gửi file `index.html` hoặc PDF in từ trình duyệt, hoặc mời một người xem repo (Settings → Collaborators).

Site GitHub Pages có thể công khai dù repository là private; chỉ gói Enterprise Cloud mới cho publish riêng tư. Đây là bài về nhà của Lesson 1.1, làm trước buổi Chủ nhật, và bạn chỉ làm khi folder toàn dữ liệu giả. Ngoài GitHub Pages còn các cách khác:


| Cách | Ai chuyển sang HTML | Hợp với |
|---|---|---|
| Script riêng của chương trình (hoặc Pandoc) | Script chạy trên máy bạn, ra một file HTML | Hub nhỏ, một người làm, gửi qua email hoặc chat. Đây là cách chương trình dùng |
| MkDocs, Docusaurus, Quartz | Công cụ đọc cả folder, ra cả site có menu và tìm kiếm | Hub nhiều trang, nhiều người xem. Các team kỹ thuật hay dùng khi tài liệu lớn lên |
| GitHub Pages, Notion, Confluence | Nền tảng tự hiển thị | Team đã dùng sẵn nền tảng đó |
| Obsidian Publish | Dịch vụ trả phí | Người đã viết ghi chú trong Obsidian |

Chọn cách nào, câu hỏi đầu tiên vẫn là ai xem được. Bản publish chỉ nên chứa dữ liệu đã ẩn danh và được phép chia sẻ. Mức độ phổ biến của từng cách trong các công ty chưa có số liệu.

---

## 7. Data safety

Mục này là hướng dẫn thực tế, **không phải tư vấn pháp lý**; chính sách của công ty và luật địa phương là căn cứ quyết định.

### 7.1 Why it matters

PRD, design chưa phát hành, user research có tên người, file của client và số liệu tài chính thường là thông tin confidential hoặc nằm dưới NDA. Ở Việt Nam, dữ liệu cá nhân được điều chỉnh bởi Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 (hiệu lực 01/01/2026) và Nghị định 356/2025/NĐ-CP. Tên, email, số điện thoại và bản ghi của người dùng đều là dữ liệu cá nhân.

Cách tool xử lý dữ liệu tuỳ tool và gói sử dụng. Với gói cá nhân, có công cụ dùng hội thoại để cải thiện model cho tới khi bạn tắt; gói business, enterprise và API thường không dùng dữ liệu khách hàng để train theo mặc định. Điều khoản đổi thường xuyên, nên bạn đọc trang data controls của tool đang dùng và không mặc định dữ liệu là private.

### 7.2 Three classes of material

| Nhóm | Ví dụ | Quy tắc |
|---|---|---|
| **Safe**: thông tin công khai, suy nghĩ riêng, project hư cấu | Trang phí giao công khai của competitor; project mẫu của chương trình | Dùng được với bất kỳ tool nào đã chấp nhận |
| **Ask first**: nội bộ nhưng không nhạy cảm | Ghi chú quy trình nội bộ; tóm tắt research chưa công bố, không có tên người | Chỉ dùng trong tool mà bạn đã chọn dùng cho việc đó |
| **Never in a public tool**: dữ liệu cá nhân, kế hoạch chưa phát hành, tài chính, tài liệu NDA | Transcript phỏng vấn có tên; danh sách khách hàng; spec chưa phát hành | Không dán. Dữ liệu cá nhân phải bỏ hết chi tiết nhận ra người rồi mới dùng; tài liệu confidential xoá tên rồi vẫn để ngoài |

### 7.3 Four habits before pasting

1. **Kiểm tra chính sách.** Chưa có thì hỏi; còn phân vân thì không dán. Hỏi security hoặc IT: dữ liệu lưu ở đâu, lưu bao lâu, có dùng để train model không, và công ty có công cụ AI được duyệt nào. Chưa có thì bạn làm trên project mẫu của chương trình.
2. **Phân loại tài liệu** theo ba nhóm trên.
3. **Xoá thông tin định danh trước**, bằng find and replace trên máy cục bộ chứ không nhờ AI làm, vì khi đó dữ liệu đã được gửi đi. Thay tên bằng P1, P2 chưa phải là ẩn danh, vì vai trò, tuổi, nơi ở hay thời điểm vẫn đủ để nhận ra một người; bạn bỏ các chi tiết đó hoặc nói chung hơn, ví dụ "một PM ở thành phố lớn".
4. **Giữ file confidential ngoài folder của tool**, vì AI coding tool hoặc agent đọc toàn bộ project folder; `AGENTS.md` chỉ là quy tắc, không phải rào chắn kỹ thuật. Cùng nguyên tắc với **connector**: trước khi kết nối, xác định nó đọc và sửa được những gì, và để quyền chỉ đọc khi được.

Nhiều công ty không cho công cụ AI, agent hay skill tự cập nhật, vì phần được load có thể đổi sau khi đã được duyệt. Nếu vậy, bạn cập nhật bằng tay: đọc phần thay đổi, thử trên project mẫu, rồi mới dùng cho việc thật. Hỏi IT: công cụ dùng bản ổn định hay mới nhất, có khoá phiên bản không, skill hay connector lấy từ đâu.

Quyền dùng output của AI cho công việc với client tuỳ công ty và quốc gia; nên ghi những chỗ đã dùng AI vào log của project. Output của mục này là ba dòng bằng lời của bạn: được dán gì, sẽ không dán gì, dùng tool nào cho việc gì.


### 7.4 Real user data

Phần này tóm tắt Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15; không phải tư vấn pháp lý, nên bạn hỏi legal trước khi áp dụng.

- **Xin phép theo từng mục đích.** Người tham gia cần đồng ý rõ ràng cho từng mục đích; im lặng không tính là đồng ý. Form phỏng vấn nên ghi bạn dùng AI để làm gì.
- **Chuyển dữ liệu ra nước ngoài.** Dùng nền tảng đặt ngoài Việt Nam để xử lý dữ liệu cá nhân thu tại Việt Nam được tính là chuyển dữ liệu xuyên biên giới (Điều 20); tổ chức phải lập hồ sơ đánh giá tác động trong 60 ngày kể từ lần chuyển đầu tiên, trừ một số ngoại lệ.
- **Khử nhận dạng.** Dữ liệu đã khử nhận dạng không còn là dữ liệu cá nhân, nhưng khi đó không thể xác định ai nữa. Thay tên bằng P1, P2 chưa đạt mức này.

Với một số công cụ, bấm like hoặc dislike có thể gửi cả cuộc hội thoại đi để cải thiện model, kể cả khi bạn đã tắt tuỳ chọn train.

---

## 8. Agents and an AI team

Agent dùng ba thứ đã học ở các mục trước: file và folder, rules, và skill cùng connector. Ở nửa sau buổi 2, cả lớp brainstorm agent cho từng milestone và skill cho mỗi agent, rồi mỗi bạn dựng một agent cùng các skill của nó và push lên repo của mình ([bài practice](design-process-with-ai-practice.md)).

**Project folder như một công ty nhỏ.** Cả công ty là project folder, và mỗi nhân viên là một agent giữ một vai, chỉ làm khi bạn gọi. Skill set của nhân viên là các skill, job description là file markdown ghi các bước, handbook và sơ đồ tổ chức là `AGENTS.md`, còn kho tài liệu chung là folder `context/` và `learnings/`.

**Workflow làm product với agent (What, Why, When).** What: mỗi quy trình giao cho một agent; mỗi agent có instruction, input và output riêng, ghi vào một design memory dùng chung (file markdown), và bạn duyệt trước mỗi lần chuyển phase. Why: AI soạn nháp nhanh phần lặp lại, mỗi bước để lại file và nguồn để truy vết, và quyết định vẫn ở bạn. When: workflow truyền thống đã ổn và đầu ra kiểm tra được nhanh; chưa dùng khi vấn đề còn mơ hồ hoặc cần người thật. Bắt đầu đơn giản, tăng độ phức tạp khi cần, và chọn mức tự chủ theo chi phí khi sai và khả năng hoàn tác.

**Agent.** Theo cách phân loại của Anthropic, workflow là hệ thống mà mô hình và tool được điều phối theo đường đi định sẵn trong code, còn agent là hệ thống trong đó mô hình tự quyết định quy trình và việc dùng tool khi chạy, đến khi xong hoặc cần hỏi người. Một lượt hỏi đáp trong AI chat tool không phải agent. Câu trả lời của agent chỉ là bản tóm tắt, kết quả thật nằm ở các file nó đã sửa, nên việc kiểm tra là kiểm tra file.

**Agent, process, skill và tool.** Agent là nhân viên: nhận việc và làm đến khi đạt mục tiêu (ai làm). Process là quy trình viết trong file agent: bước nào trước, bước nào sau, và dừng ở đâu chờ bạn duyệt. Skill là kỹ năng được dạy: cách làm một loại việc (làm thế nào). Tool là công cụ được giao: đọc file, tìm web, kết nối Figma qua MCP (có gì trong tay). Agent nhảy bước thì sửa process, làm sai cách thì sửa skill, không với tới dữ liệu thì sửa tool hoặc kết nối, giao sai việc thì sửa agent.

**Skill hay agent?** Skill là cách làm một loại việc, AI làm theo ngay trong cuộc chat đang mở. Agent giống một nhân viên nhận cả một việc, làm trong phiên riêng rồi gửi kết quả về, và vẫn dùng được skill. Agent đáng tạo khi việc lặp lại, phải đọc nhiều hoặc cần giới hạn quyền. Một hai buổi user interview thì skill là đủ; vài chục buổi thì tạo agent. Agent chạy thêm một phiên nên tốn thêm hạn mức, nên bạn thử bằng skill trước.

**Agent đầu tiên, năm bước** (ví dụ agent UI/UX designer, đi từ research đến validation). (1) Chọn vai và một việc lặp lại đã làm tay ổn; ví dụ ở đây là designer, còn PO hay PM chọn vai của mình. (2) Liệt kê các skill cần dùng, ví dụ user research, user flow, prototype, validation. (3) Nhờ công cụ AI viết thành một file markdown, ví dụ `agents/ui-ux-designer.md`: tên và mô tả ở đầu, thân file ghi vai, skill, các bước và nơi ghi kết quả; rồi bạn đọc lại. (4) Mở session mới và gọi agent theo tên; cả session đóng vai đó. (5) Chạy thử trên project, ghi kết quả vào file `.md`, đối chiếu với nguồn rồi chỉnh file agent. Mỗi session giống một bàn làm việc: agent mở folder, dùng skill, ghi kết quả ra file; đóng session thì nó không nhớ gì. Agent không tự chạy, chỉ vào việc khi bạn gọi. Cấu trúc này theo tài liệu subagents của Claude Code; định dạng, cách gọi và chỗ đặt file khác nhau theo công cụ, và tên skill trong ví dụ là tên minh hoạ.


**Before automating a workflow.** Trước khi giao một workflow cho agent, hỏi nó có đáng được tăng tốc hay không. Báo cáo DORA 2025 (khảo sát gần 5.000 người làm công nghệ) mô tả AI như một bộ khuếch đại: AI phóng đại cả điểm mạnh lẫn điểm yếu của team. Số liệu đến từ phát triển phần mềm; với công việc làm product, đây là suy luận: AI làm output rẻ đi thì chi phí chuyển sang bước kiểm tra, và workflow thiếu gate (bước kiểm tra trước khi công việc đi tiếp) chuyển lỗi sang bước sau nhanh hơn.

![Software trước và sau AI: trước AI, nút thắt nằm ở implementation; sau AI, implementation nở ra còn verification vẫn là ống hẹp](../assets/software-before-after-ai.webp)

*Hình minh hoạ, không phải số liệu; áp vào design là suy luận.*

**Quy tắc của chương trình:** sửa hoặc bỏ workflow trước, rồi mới dùng AI. Ba câu hỏi trước khi automate:

1. Workflow này nhằm đạt điều gì, và thế nào là kết quả tốt, trong một câu?
2. Khi làm tay, workflow cho kết quả ổn định không?
3. Ai kiểm tra output, và dựa trên cái gì?

Trả lời "không" ở câu 1 hoặc 2: sửa hoặc bỏ workflow trước. Trả lời "không" ở câu 3: thêm một gate và một người chịu trách nhiệm. Checklist đầy đủ tám câu nằm ở handout `before-you-automate.md`.

**Đội AI cho product design.** Mỗi agent là một instruction, một input riêng và một output ghi vào file. Sơ đồ đặt hai agent vào mỗi phase của Double Diamond (Discover, Define, Develop, Deliver), tám agent cùng đọc và ghi một design memory chung, và bạn duyệt ở mỗi lần chuyển phase. Design memory chung này chính là hub ở mục 4.

![Double Diamond với hai agent cho mỗi phase: Discover có Desk research agent và Interview agent, Define có Synthesis agent và Framing agent, Develop có Ideation agent và Prototype agent, Deliver có Test agent và Handoff agent; tất cả cùng ghi vào một Design memory, và bạn duyệt ở mỗi mũi tên REVIEW](../assets/designer-agents-double-diamond.png)

*Cấu trúc đội, tên và scope agent là mô hình của chương trình.* Hai vai không giao cho AI: người dùng thật và người phía product và business. Không agent nào duyệt thay bạn. Hiệu quả của đội tám agent này chưa được kiểm chứng.

---

## Practice: đề tài chung của khoá

Cả khoá làm practice trên một đề tài chung. Bạn tự chọn người dùng, tình huống và giải pháp, miễn là giải thích được vì sao chọn. Đọc [project brief](../../../course/project/brief.md) trước, rồi [project context](../../../course/project/context.md). Khung folder tham khảo ở [repo template](https://github.com/vannguyen2910/ai-design-workflow-template). Bạn làm trên project thật của mình cũng được; đề tài chung chỉ dùng dữ liệu giả.

Bài về nhà, làm trước buổi Chủ nhật:

- **Dựng project folder (Homework):** tạo folder trên máy, thêm context về sản phẩm, để AI soạn nháp README và AGENTS.md.
- **Push lên Git và bật trang live (Homework):** tạo repository cho project folder, push folder lên, bật GitHub Pages rồi share link (mục 6.4). Chỉ làm khi folder toàn dữ liệu giả; nếu bạn làm project thật và không muốn công khai thì báo mentor.

Bài làm sau buổi 2:

- **Lọc lại hub (Homework):** chỉ giữ những gì giúp người xem hiểu product.
- **Viết rules về data safety (Homework):** ghi rõ cái gì không được đưa cho AI, vào repo hay lên hub, rồi thử bằng dữ liệu giả (mục 7).
- **Tìm skill nên đóng gói (Homework):** hỏi AI về các skill rút ra được từ việc bạn đã làm, chọn một (mục 3).

---

## Phụ lục. What AI is good at, and where it falls short

Phần này cho biết AI làm tốt và còn hạn chế ở loại việc nào. Slide tương ứng nằm ở phần phụ cuối deck.

| Loại việc | Phát hiện | Nguồn, năm, cỡ mẫu |
|---|---|---|
| Tác vụ viết chuyên nghiệp | Thời gian giảm khoảng 40%, chất lượng tăng khoảng 18% | Noy và Zhang, Science, 2023, 453 người |
| Task nằm trong khả năng của mô hình | Nhanh hơn khoảng 25%, chất lượng cao hơn khoảng 40%. Task nằm ngoài khả năng cho kết quả tệ hơn nhóm không dùng AI | Harvard và BCG, 2023, 758 consultant |
| Developer giàu kinh nghiệm trên codebase quen thuộc | Chậm hơn 19% | METR, 2025, 16 developer |
| Tổng hợp nghiên cứu UX | Phiên âm và tóm tắt hữu ích nhưng cần kiểm lại; nhóm dữ liệu do AI tạo chỉ nên coi là bản đầu vì có thể bỏ sót và nhóm hời hợt | Nielsen Norman Group, 2024 |

**Suy luận của chương trình.** AI mạnh ở task có giới hạn rõ, output kiểm tra được nhanh; yếu hơn ở task dài, nhiều bước, cần phán đoán hoặc bối cảnh chỉ người trong team biết. Hai điểm đáng nhấn:

- **Kết quả yếu thường trông ổn.** Khảo sát 1.150 desk worker toàn thời gian ở Mỹ (BetterUp Labs và Stanford Social Media Lab): 40% nhận sản phẩm AI trông như đã xong nhưng thiếu nội dung trong tháng qua, mỗi lần mất trung bình khoảng hai giờ xử lý.
- **Người có kinh nghiệm không tự động nhanh hơn.** Developer ở nghiên cứu METR chậm hơn 19% dù tự cảm thấy nhanh hơn khoảng 20% (kết quả đầu 2025; METR nay ghi các kết quả này đã cũ).

Nhận định "AI mạnh hay yếu" chỉ đúng với một loại task và một thời điểm.

---

## Giới hạn của bài học

- **Bias của dữ liệu train.** Công cụ AI phản ánh pattern trong dữ liệu train, phần lớn từ phương Tây và tiếng Anh. Với người dùng Việt Nam hoặc Đông Nam Á, cần đối chiếu gợi ý với mental model của người dùng.
- **Dữ liệu đưa vào có thể bị lưu lại.** Áp dụng data rules ở mỗi lần dùng.
- **Giới hạn của evidence.** Số liệu về năng lực AI ở Phụ lục đến từ nghiên cứu trên những mô hình tại thời điểm đó và đổi nhanh.
- **Mô hình hub.** Ba lớp ở mục 4 dựa trên mô tả của Karpathy và các hướng dẫn thực hành; quy tắc về ID và quote là quy ước của chương trình, chưa có nghiên cứu đo hiệu quả. Mô hình nhiều hub ở mục 5 chưa có case công khai; ý về ID mượn từ requirements traceability, không phải chuẩn cho design.
- **Đọc và publish file markdown.** Nội dung về README (2.1) và bốn cách đưa markdown lên web (6.4) lấy từ tìm kiếm web, chưa đọc toàn văn từng nguồn.
- **Giới hạn của chương trình.** Chương trình không dạy thiết kế sản phẩm AI.
- **Skill, connector và GitHub.** Mục 3 và mục 6 dựa trên tài liệu của Anthropic (Agent Skills, MCP) và của GitHub; cách gọi và vị trí đặt skill khác nhau theo công cụ. Chưa có nghiên cứu đo hiệu quả của rules file, skill hay hub trong công việc design.
- **Giới hạn của evidence về agent.** Evidence về AI như bộ khuếch đại đến từ phát triển phần mềm, áp vào design là suy luận.
- **Giới hạn của cách chia agent.** Cách chia agent là phương pháp của chương trình, chưa có nguồn đo hiệu quả.

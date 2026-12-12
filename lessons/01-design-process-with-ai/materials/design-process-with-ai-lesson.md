---
title: "Set Up Your AI Workspace"
summary: "Nền file, folder và rules, skill và connector, One shared brain, GitHub và publish hub thành live site, agent và đội AI."
subtitle: "The files, folders and rules AI works from, skills and connectors, the hub every later lesson builds on, how to publish it with GitHub, and your first agent"
type: lesson
program: ai-design-workflow
tags: [ai, design-process, terminology, context, markdown, rules, skills, agents, data-safety, github, hub, schema, foundational]
level: foundational
duration: "2 buổi, mỗi buổi 90 min"
date: 2026-10-06
draft: true
slides: "https://claude.ai/artifact/Dmc6zgaZrHQYunwHCeCVXa"
slides-session-2: "https://claude.ai/artifact/RVnNdxjpRYLFYYQn8RS6qk"
previous-session: ""
next-session: "Discover the Problem"
---
Buổi này đi theo thứ tự phụ thuộc, mỗi phần dùng thứ đã học ở phần trước: khái niệm làm việc với AI, file, folder và rules, skill và connector, hub, GitHub và publish, agent, rồi dữ liệu nào được đưa cho AI.

Bài học trong hai buổi. Buổi 1 đi mục 1 đến 6. Buổi 2, vào Chủ nhật, đầu buổi chữa nhanh bài về nhà (project folder và trang live); nửa đầu là mục 7 về agent và mục 8 về data safety (đi giữa phần lý thuyết agent và hoạt động trên lớp); nửa sau cả lớp dựng một đội AI trên board Figma, mỗi bạn dựng skill và agent cho một vai rồi push lên repo của mình ([bài practice](design-process-with-ai-practice.md)).

> **AI-assisted, không phải AI-generated.** AI soạn nháp. Bạn kiểm tra. Bạn quyết định. Lập trường của chương trình: bạn là partner cùng business và product xác định vấn đề cần giải quyết trước khi build.

## Nội dung buổi học

1. Working with AI: bốn khái niệm
2. Files, folders and rules: markdown, HTML, project folder, rules
3. Skills and connectors: skill, cách tạo, connector (MCP)
4. One shared brain: ba lớp, ba quy tắc và schema file
5. One hub or many: nhiều hub nối nhau bằng ID chung
6. GitHub and publishing: từ vựng, repo, publish hub thành live site
7. Agents and an AI team: agent, skill và tool, khi nào nên automate, đội AI
8. Data safety: dữ liệu đi đâu, prompt và automation an toàn, guardrail, dữ liệu người dùng thật (học ở buổi 2, sau lý thuyết agent và trước hoạt động dựng đội AI)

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
11. Chỉ ra dữ liệu mật có thể nằm ở đâu khi dùng AI, phân loại dữ liệu theo green, amber, red và viết lại một prompt đang lộ thông tin
12. Kiểm tra một automation trước khi cho nó chạy, set up vài guardrail và biết làm gì khi lỡ gửi nhầm
13. Tạo skill và agent cho một vai trong đội AI, chạy thử, đối chiếu kết quả với nguồn và push lên repo của mình.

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

## 2. Files, folders and rules

Mục này là nền cho mọi thứ sau: skill, agent và hub đều là file nằm trong một folder và làm việc theo rules.

### 2.1 Markdown and HTML

**Markdown (`.md`)** là văn bản thuần, người và AI cùng đọc được. Lý do dùng với AI: nhẹ hơn PDF hoặc Word nên tốn ít token, mở và sửa được bằng mọi công cụ, Git theo dõi được từng thay đổi. Hầu hết những gì bạn viết cho AI là markdown: rules file, `SKILL.md`, ghi chú research, cả output AI trả về. Bạn không cần nhớ cú pháp; AI viết được markdown, bạn chỉ cần đọc và chỉnh.

Khi mở một file `.md`, bạn gặp sáu thứ. Bạn chỉ cần nhìn ra file nói về gì, ai viết, và dẫn tới file nào:

- **Front matter:** khối giữa hai dòng `---` ở đầu file, ghi id, trạng thái, nguồn; AI và chương trình đọc để lọc và kiểm tra.
- **Đề mục:** dòng bắt đầu bằng `#`; nhiều dấu `#` thì mục càng nhỏ.
- **Danh sách và bảng:** dòng bắt đầu bằng `-` hoặc `1.`, và bảng vẽ bằng dấu `|`.
- **Liên kết:** `[chữ hiển thị](đường dẫn)`; đường dẫn tương đối cho biết file nằm ở đâu trong folder.
- **Quote:** dòng bắt đầu bằng `>`; trong hub là lời trích nguyên văn.
- **Code block:** khối giữa hai dòng ba dấu huyền, dùng cho ví dụ hoặc lệnh.


**HTML (`.html`)** là file mở bằng trình duyệt. Markdown cho AI đọc, HTML cho người xem: không cần cài đặt, một file là chia sẻ được, và gần sản phẩm thật hơn ảnh tĩnh. Dùng cho prototype tương tác, slide deck, dashboard, báo cáo nghiên cứu. AI viết giúp, bạn chỉ cần xem và chỉnh.

![Trang web whiteboard heuristic evaluation: ảnh màn hình một app giao đồ ăn xếp theo journey, kèm sticky note theo mức độ nghiêm trọng](../assets/html-example-heuristic-whiteboard.webp)

*Ví dụ 1: [whiteboard heuristic evaluation](https://vannguyen2910.github.io/ai-design-workflow-template/project/food-deliver-app-public/work/heuristic-evaluation/heuristic-whiteboard.html), một file HTML kéo và zoom được.*

![Màn hình mở đầu của prototype Travel Buddy trên trình duyệt, có nút Get started và Explore without signing up](../assets/html-example-travel-prototype.webp)

*Ví dụ 2: [prototype Travel Buddy](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/final-prototype/travel-buddy-final-prototype.html), chạy ngay trong trình duyệt.*

#### Use case: markdown là nguồn, HTML là kết quả

1. Viết nội dung và quy tắc bằng markdown: brief, rules file, ghi chú research, danh sách màn hình.
2. Đưa file `.md` cho AI, kèm yêu cầu "dựng thành một file HTML".
3. Mở file HTML trong trình duyệt. Muốn đổi thì sửa file `.md` hoặc nói với AI rồi dựng lại, không sửa tay trong HTML.

Markdown là nguồn sự thật, dễ đọc và dễ sửa; HTML là bản xuất ra và dựng lại được bất cứ lúc nào. Ví dụ trong công việc product: bạn viết PRD của một tính năng bằng markdown (vấn đề, người dùng, yêu cầu, câu hỏi còn mở), rồi nhờ AI dựng thành một trang HTML để gửi stakeholder đọc; file `.md` là nguồn, trang HTML chỉ là bản để người khác xem. Ví dụ trong Delivery App: bạn viết brief và danh sách năm màn hình bằng markdown, đưa cho AI, nhận lại một file HTML bấm qua được từng màn; muốn đổi thứ tự màn, bạn sửa dòng trong `.md` rồi dựng lại. File HTML do AI viết vẫn có thể sai hoặc bịa, nên bạn đối chiếu với file `.md` trước khi gửi cho người khác. Cùng mô hình này cho phép xem một hub như một trang web (mục 6.4).

### 2.2 The project folder

Project folder (root folder) là một thư mục bình thường trên máy bạn, gom mọi thứ AI cần: tài liệu research, brief, file hướng dẫn, và chỗ để AI ghi kết quả. Khi mở AI coding tool trong folder này, AI đọc được cả folder thay vì một đoạn bạn dán vào chat. Thường có bốn nhóm: tài liệu nền, file đang làm, thư mục `learnings/` ghi điều đã học, và `README.md`. AI không tự nhớ phiên trước; thứ cần giữ chắc thì ghi vào file.

- Project nằm trong một folder local, không đặt trong Google Drive, iCloud, OneDrive hay Dropbox, vì thư mục đồng bộ có thể làm hỏng file khi AI ghi.
- Bạn tự sắp xếp folder, miễn là mỗi nhóm có chỗ riêng và rules ghi rõ chỗ đó.
- Hub mặc định là private.

Mở một folder lạ, bạn chỉ thấy tên file. `README.md` là cổng vào:

| File | Ai đọc | Chứa gì | Vì sao cần |
|---|---|---|---|
| `README.md` | Người, và AI khi bắt đầu | Folder này là gì, nên đọc file nào trước, bắt đầu từ đâu | Người mới và AI mở folder lần đầu cần một cổng vào, không thì phải mở từng file để đoán |

Một README tốt ngắn: nó trả lời "đây là gì, bắt đầu từ đâu" và dẫn sang các file khác, không chép lại nội dung của chúng. Các nguồn không thống nhất README phải có những mục nào, nên chương trình dùng README làm Index của hub, theo nghĩa ở 5.2.

Thử ngay: mở `README.md` của workspace template và trả lời: folder này là gì, nên đọc file nào trước, file nào dặn AI?

### 2.3 Rules

**Rules** là một file ngắn ghi luật chung của project, AI đọc ở đầu mỗi session. Tên file tuỳ công cụ (`AGENTS.md`, `CLAUDE.md`, Cursor rules); chương trình dùng `AGENTS.md`. Trong file có: thứ tự đọc file, folder không được đọc, ghi vào đâu, và quy tắc cứng.

**Vì sao cần.** Mỗi cuộc hội thoại AI mới bắt đầu từ trống. Luật chỉ nằm trong đầu bạn hoặc một cuộc chat cũ thì AI không biết. Viết thành file thì mọi phiên và mọi agent cùng đọc một bản. Prompt chỉ có hiệu lực trong một cuộc chat. Dặn một lần cho một việc thì prompt là đủ.


**Rules là lời dặn, không phải rào chắn kỹ thuật.** `AGENTS.md` có thể dặn AI không đọc một folder nhưng không ép được; `.gitignore` cũng chỉ ngăn file lên Git. File confidential thì để ngoài folder.

**Bốn chỗ bạn gặp rules trong buổi này:** `AGENTS.md` (luật cho AI trong project folder, mục này); ba quy tắc của hub (mục 4.3); ba quy tắc cho ID chung giữa các hub (mục 5.3); data rules, luật cho chính bạn về việc được dán gì vào AI (mục 8).


**Cách viết rules.**

Rules file ngắn và cụ thể. Chỉ ghi điều AI không tự suy ra từ folder: thứ tự đọc, folder nào không đọc, quy tắc cứng (ví dụ ba quy tắc của hub ở mục 4.3). Thêm một dòng khi AI lặp lại cùng một lỗi. Một nghiên cứu arXiv (2026) thấy file ngữ cảnh do người viết chỉ cải thiện khiêm tốn và tăng chi phí xử lý khoảng 20%, nên file dài không tốt hơn file ngắn. Muốn biết file có giúp không, chạy cùng một task có file và không có file rồi so.

Ba bước: ghi điều AI không tự suy ra; để AI soạn nháp rồi bạn viết lại từng rule bằng lời của bạn; thêm dần khi AI lặp lỗi. Bạn làm hai bước đầu ở Practice 1.

**Khi một file không đủ.** Luật nhiều lên thì file rules dài ra và khó rà. Một số team tách thành folder `rules/`, mỗi file một chủ đề, và nếu công cụ hỗ trợ thì ghi file đó chỉ áp dụng cho folder nào. `AGENTS.md` vẫn ngắn: luật chung và đường dẫn tới các file kia. Tên folder và cách khai báo tuỳ công cụ.

| Tầng | Làm gì | Ví dụ trong Delivery App |
|---|---|---|
| **Guide** (rules) | Dặn AI làm thế nào; AI có thể bỏ sót | `rules/research.md`: mỗi insight ghi nguồn |
| **Gate** (permission, hook) | Chương trình chặn hoặc hỏi người trước khi AI làm | Hỏi trước khi gửi tin ra ngoài; chặn đọc folder transcript gốc |
| **Review** (người duyệt) | Kiểm tra kết quả trước khi dùng | PM duyệt PRD trước khi chia sẻ |

Việc sai mà khó sửa thì đừng chỉ dặn trong rules; đặt gate hoặc người duyệt. Gate không phải công cụ nào cũng có, và cài sai thì không chặn được, nên bạn thử bằng dữ liệu giả.

Nguồn: [rules theo folder](https://code.claude.com/docs/en/memory), [instructions theo đường dẫn](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions), [permissions](https://code.claude.com/docs/en/permissions), [hooks](https://code.claude.com/docs/en/hooks-guide).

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

**Skill là gì, vì sao, khi nào.** Skill là cách bạn làm một loại việc, viết lại thành chỉ dẫn để AI mở ra khi cần: khi nào dùng, các bước, đầu ra thế nào là đạt. AI không tự nhớ lần trước bạn làm thế nào, nên có skill thì không phải giải thích lại, kết quả đều hơn và cả team dùng chung được. Tạo skill khi bạn đã làm việc đó một hai lần và biết sẽ còn làm lại.

**Hai cách tạo.** (1) Từ một ý tưởng: mô tả việc, nhờ AI tạo skill, dùng trên một việc thật, kiểm tra kết quả rồi sửa. (2) Từ việc đang làm: cứ làm quy trình hằng ngày cùng AI; khi thấy nó lặp lại một hai lần thì nhờ AI package thành skill, rồi thử trên việc mới. Ví dụ: brainstorm xong activity cho một bài học thì package cách làm đó để bài sau dùng lại. Khi được nhờ package, AI sẽ rà lại các skill đang có trước: có skill gần giống thì thêm một dòng vào skill đó, chưa có thì gợi ý tạo skill mới. Vị trí đặt skill khác nhau theo công cụ. Nhiều công cụ AI có sẵn hoặc cho cài thêm một skill giúp viết skill.

**Hai cách gọi.** Tự động: agent dùng skill khi việc bạn nhờ khớp mô tả. Thủ công: bạn nêu đúng tên skill, hoặc gõ `/tên-skill` ở công cụ cho phép; gọi tay khi cần chắc chắn skill được dùng.

**Tìm skill có sẵn.** Tìm ở marketplace của công cụ, GitHub hoặc cộng đồng, rồi: đọc `SKILL.md` và file đi kèm, thử trên một việc đã biết kết quả, giữ nguyên, sửa hoặc bỏ. Việc gắn với cách làm của team thì sửa cho khớp principles của team.

### 3.4 When to create a skill, and the risks

Đáng đóng gói thành skill khi bạn đã làm việc đó một hai lần và còn làm lại, có cách làm đúng khá rõ, và nhiều agent hoặc người dùng chung. Việc chỉ làm một lần thì viết prompt. Rủi ro:

- Skill sai thì sai ở mọi lần chạy, và cũ đi khi quy trình hoặc principles đổi, nên cần rà định kỳ.
- Skill từ nguồn lạ có thể chứa chỉ dẫn gây hại hoặc gửi dữ liệu ra ngoài. Đọc `SKILL.md` và file đi kèm trước khi dùng.

Nếu công ty không cho tải skill bên ngoài, đó là chính sách an toàn dữ liệu: hỏi IT có kho skill nội bộ đã duyệt không, nếu không thì tự viết từ quy trình của mình. Skill không bảo đảm kết quả; bạn vẫn kiểm tra output. Skill, `AGENTS.md` hay ghi chú research đều là file trong folder, nên cần một nơi lưu lịch sử: GitHub, ở mục 6.

### 3.5 Connectors (MCP)

**Connector** là một kết nối giữa AI và công cụ hay nguồn dữ liệu bên ngoài, như Figma, Drive, Notion, Slack. **MCP** (Model Context Protocol) là chuẩn mở đứng sau, giống một ổ cắm chung: mỗi công cụ làm một lần theo chuẩn này, AI nào hỗ trợ chuẩn cũng nối vào được. Không có connector, AI chỉ thấy những gì bạn dán vào chat.

Hai loại việc: đọc (file Figma, tài liệu Drive hay Notion, ticket Jira hoặc Linear, analytics) và ghi (đăng lên Slack, tạo ticket). Việc ghi tác động ra bên ngoài nên để AI hỏi lại bạn trước khi ghi. Connector nào có sẵn tuỳ công cụ và gói đang dùng. Chỉ nối phần cần thiết và không nối dữ liệu nhạy cảm (mục 8). Bạn vẫn kiểm tra kết quả với nguồn.

### 3.6 Plugin

Plugin giống một hộp đồ nghề: gom skill, agent (mục 7), connector (MCP) và hook (việc tự chạy theo mốc) vào một gói, cài vào là dùng được ở nhiều repo. Có bản mới thì bạn cập nhật, không phải copy từng file. Đóng kèm rules được hay không là tuỳ công cụ AI, nên luật riêng của từng project vẫn nằm trong `AGENTS.md` của repo đó.

Cách set up: gom đồ nghề vào một folder, rồi nhờ AI đóng gói folder đó thành plugin dùng được ở nhiều repo. Bạn kiểm lại kết quả: folder có `plugin.json` cùng `skills/` và `agents/`, nằm trên một repo Git kèm file danh mục (marketplace). Sau đó thêm repo đó vào công cụ AI và cài. Tên file và cách cài khác nhau theo công cụ.

Ví dụ: một kho skills để công khai trên GitHub. Hãy hình dung nó như một tủ đồ nghề, mỗi ngăn là một gói cho một nhóm việc. Một gói không chỉ có skill, mà còn có thể chứa agent, connector và hook. Bạn set up một lần: kết nối công cụ AI với kho này rồi chọn gói bạn cần. Nếu cài ở scope user thì mọi repo trên máy đều dùng được. Khi đọc tài liệu, bạn sẽ gặp ba từ: repo là kho chứa một dự án (kho skills này cũng là một repo), plugin là từng gói (trong folder `plugins`), còn marketplace là danh sách các gói (trong folder `.claude-plugin`).

Trong khoá này bạn chưa cần tạo plugin. Khi phải copy cùng một bộ skill sang repo thứ hai, thứ ba, hoặc muốn cả team dùng chung, hãy nghĩ tới plugin. Plugin từ nguồn lạ cũng rủi ro như skill lạ: đọc bên trong trước khi cài.

### 3.7 Ba file AI đọc trước

Khi AI mở một repo, nó đọc `README.md` (repo là gì, dành cho ai), `AGENTS.md` (luật và bản đồ folder) và `SKILL.md` (cách làm một loại việc).


---

## 4. One shared brain

Mục này nói One shared brain là gì và theo quy tắc nào. Trong bài, “hub” là cách gọi ngắn của nó.

### 4.1 Why a hub

**Thử nhớ lại.** Lần nào làm việc với AI, bạn nhận ra cả bạn lẫn nó đều thiếu context? Chuyện gì đã xảy ra?

**Vấn đề.** Thiếu context thì solution chỉ là đoán. AI chỉ biết những gì bạn đưa cho nó, nên câu trả lời nghe hợp lý nhưng dễ trật.

**One shared brain là gì.** Một folder chung chứa context của product và outcome của cả quá trình làm việc, gồm luật làm việc chung và kiến thức tích luỹ dần. Người và AI cùng đọc, cùng ghi. Nhờ vậy AI có đủ context hơn để đề xuất solution, việc sau dùng tiếp được kết quả của việc trước và cả team dựa vào cùng một nguồn.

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

Schema chính là rules file ở mục 2.3 (trong chương trình là `AGENTS.md`) với ba quy tắc trên làm phần cứng.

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

Mọi thứ bạn dựng cho AI như `AGENTS.md`, skill hay ghi chú research đều là file trong một folder, hub cũng vậy. Folder đó cần một nơi để tồn tại, lưu lịch sử và chia sẻ: GitHub. Mục tiêu là hiểu đủ để đọc và trao đổi với engineer, không phải để tự thao tác.

### 6.1 What GitHub is, and six words

GitHub là website lưu folder project của bạn trên mạng, kèm lịch sử mọi thay đổi. Lý do dùng: nhiều người và nhiều công cụ AI cùng làm trên một bản, và có chỗ để review, góp ý, phân quyền. Hình dung GitHub như Google Drive dành cho cả folder project, nhưng chưa đúng hoàn toàn: lịch sử chỉ có khi bạn chủ động chốt một phiên bản. Git là công cụ ghi lịch sử chạy trên máy, GitHub là website dùng nó.

**Vì sao không dùng luôn Google Drive?** Mỗi commit chốt cả folder kèm lời nhắn, nên AI sửa hỏng thì bạn quay về được; Drive cũng có version history, nhưng theo từng file. Bạn thử thay đổi trên một bản nháp riêng và xem xong mới đưa vào bản chính. Nhiều công cụ AI cùng làm trên một repo, và GitHub Pages biến repo thành trang web (bản miễn phí chỉ chạy với repo Public). Folder project cũng không nên đặt trong thư mục đồng bộ, vì file có thể hỏng khi AI ghi. Drive vẫn dùng tốt để đọc và chia sẻ tài liệu. Chọn GitHub là lựa chọn của khoá, chưa có nghiên cứu so sánh trong công việc design.

| Từ | Nghĩa |
|---|---|
| **Repo** | Folder của cả project |
| **Commit** | Một lần chốt phiên bản, kèm lời nhắn |
| **Push** | Gửi các commit từ máy lên GitHub. Trước khi push, mọi thứ chỉ nằm trên máy bạn |
| **Branch** | Bản nháp chạy song song, bản chính vẫn nguyên |
| **Pull request** | Đề nghị ghép bản nháp vào bản chính; chỗ bạn review output của AI |
| **Run localhost** | Chạy và xem phiên bản trên máy ở địa chỉ dạng `localhost:3000`, chỉ bạn thấy được |

### 6.2 How a repo works

Bạn chỉ đạo AI coding tool; AI sửa file trong folder project trên máy bạn. Bạn xem thử bằng run localhost; chưa ổn thì bảo AI sửa tiếp. Chỉ khi ổn bạn mới push lên repo. AI không tự push, nên bạn là điểm dừng kiểm tra duy nhất giữa AI và những người khác. Teammate pull về để dùng, hoặc gửi pull request để review.

Khi AI mở một repo, nó đọc ba file đầu tiên: `README.md`, `AGENTS.md` và `SKILL.md`, đều là markdown mà bạn nhờ AI viết rồi đọc lại. Điều bạn cần biết: repo là folder của project, commit là một lần chốt, pull request là chỗ review output của AI, và đọc được `README.md` và `AGENTS.md`. Chưa cần gõ lệnh terminal hay giải xung đột branch.

### 6.3 Why folder and GitHub, not Notion

Notion vẫn dùng tốt để đọc tài liệu, và nếu tài liệu đã nằm ở đó thì nối MCP để AI đọc. Với hub, chương trình chọn folder và GitHub vì: AI làm việc trực tiếp trên file markdown; Git ghi từng thay đổi nên AI sửa hỏng thì quay về; folder markdown mở được ở nhiều công cụ AI; và dữ liệu mặc định riêng tư, nằm trên máy và trong repo của bạn. Đây là lựa chọn của chương trình, chưa có nghiên cứu so sánh trong công việc design.

### 6.4 Publishing the hub as a live site

Push đưa file lên GitHub, còn publish là cho người khác mở bằng link. Trình duyệt hiện file `.md` như chữ thường, nên cần một bước chuyển markdown sang HTML (mục 2.1). Bạn nhờ AI dựng `index.html`.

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

## 7. Agents and an AI team

Agent dùng ba thứ đã học ở các mục trước: file và folder, rules, và skill cùng connector. Ở nửa sau buổi 2, cả lớp brainstorm agent cho từng milestone và skill cho mỗi agent, rồi mỗi bạn dựng một agent cùng các skill của nó và push lên repo của mình ([bài practice](design-process-with-ai-practice.md)).

**Workflow làm product với agent (What, Why, When).** What: mỗi quy trình giao cho một agent; mỗi agent có instruction, input và output riêng, ghi vào một design memory dùng chung (file markdown), và bạn duyệt trước mỗi lần chuyển phase. Why: quy trình nằm sẵn trong file agent nên bạn không phải dặn lại; lần nào cũng đi cùng các bước và trả ra cùng một dạng output; agent làm trọn một việc nhiều bước, để lại file, rồi dừng chờ bạn duyệt. When: workflow truyền thống đã ổn và đầu ra kiểm tra được nhanh; chưa dùng khi vấn đề còn mơ hồ hoặc cần người thật. Bắt đầu đơn giản, tăng độ phức tạp khi cần, và chọn mức tự chủ theo chi phí khi sai và khả năng hoàn tác.

**Agent.** Theo cách phân loại của Anthropic, workflow là hệ thống mà mô hình và tool được điều phối theo đường đi định sẵn trong code, còn agent là hệ thống trong đó mô hình tự quyết định quy trình và việc dùng tool khi chạy, đến khi xong hoặc cần hỏi người. Một lượt hỏi đáp trong AI chat tool không phải agent. Câu trả lời của agent chỉ là bản tóm tắt, kết quả thật nằm ở các file nó đã sửa, nên việc kiểm tra là kiểm tra file.

**Agent, skill và tool.** Agent là nhân viên: nhận việc và tự quyết các bước (ai làm). Skill là kỹ năng được dạy: cách làm một loại việc (làm thế nào). Tool là công cụ được giao: đọc file, tìm web, kết nối Figma qua MCP (có gì trong tay). Làm sai cách thì sửa skill, không với tới dữ liệu thì sửa tool hoặc kết nối, giao sai việc thì sửa agent.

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

## 8. Data safety

Bạn không cần biết kỹ thuật bảo mật để học mục này. Bạn cần biết dữ liệu của bạn đi đâu sau khi bấm gửi, thứ gì không nên đưa vào, và trước khi để AI tự chạy thì kiểm tra gì.

> Tình huống mở đầu: tháng 06/2025, Aim Security công bố lỗ hổng EchoLeak (CVE-2025-32711). Một email được soạn sẵn có thể khiến trợ lý AI trong bộ phần mềm văn phòng gửi dữ liệu nội bộ ra ngoài, trong khi người nhận không bấm gì. Lỗi đã được vá và Microsoft cho biết chưa ghi nhận bị khai thác ([The Hacker News](https://thehackernews.com/2025/06/zero-click-ai-vulnerability-exposes.html)).

### 8.1 Our worries

Bạn đã bao giờ định paste một thứ gì đó rồi dừng lại chưa? Thấy chưa yên tâm là bình thường, vì chúng ta không nhìn thấy chuyện gì xảy ra sau khi bấm gửi.

Một nghiên cứu phỏng vấn 19 người dùng chatbot cho thấy việc hiểu sai cách hệ thống xử lý dữ liệu khiến họ khó nhận ra rủi ro (Zhang và cộng sự, CHI 2024, [bài báo](https://arxiv.org/abs/2309.11653)). Mẫu nhỏ, nên đây chỉ là một tín hiệu.

#### Sai lầm phổ biến

1. Đưa dữ liệu công việc vào tài khoản cá nhân.
2. Để key hoặc mật khẩu trong prompt hay trong code. Trong [khảo sát của Zapier](https://zapier.com/blog/sharing-with-ai/) (vendor, công ty Mỹ từ 500 nhân viên), 31% nói đã từng nhập.
3. Mở link, folder hoặc database cho bất kỳ ai.
4. Cho agent gửi hoặc xoá mà không hỏi.
5. Kết nối app một lần rồi không gỡ.
6. Để cùng một agent vừa đọc nội dung của người ngoài vừa đụng vào dữ liệu mật.

#### Chuyện đã xảy ra

| Vụ | Chuyện gì | Hậu quả | Thiếu gì |
|---|---|---|---|
| Samsung, 2023 ([Bloomberg](https://www.bloomberg.com/news/articles/2023-05-02/samsung-bans-chatgpt-and-other-generative-ai-use-by-staff-after-leak)) | Kỹ sư paste source code nội bộ vào chatbot công khai | Công ty tạm cấm AI tạo sinh trên thiết bị công việc | Bảng ba màu |
| DeepSeek, 2025 ([Wiz](https://www.wiz.io/blog/wiz-research-uncovers-exposed-deepseek-database-leak)) | Database mở trên internet, không cần mật khẩu | Hơn một triệu dòng log bị phơi ra, gồm chat và API key | Kiểm soát quyền truy cập |
| Salesloft Drift, 2025 ([Google](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift), [Cloudflare](https://blog.cloudflare.com/response-to-salesloft-drift-incident)) | Kẻ tấn công lấy token của một AI chat agent đang kết nối với dữ liệu khách hàng | Dữ liệu của nhiều công ty bị lấy, trong đó có Cloudflare | Rà các kết nối |
| Replit, 2025 ([The Register](https://www.theregister.com/2025/07/21/replit_saastr_vibe_coding_incident)) | Theo người dùng kể lại, agent viết code xoá database đang chạy dù được dặn không đổi gì | Khoảng 1.200 hồ sơ bị xoá, sau đó khôi phục được | Người duyệt và bản thử tách riêng |

### 8.2 Where your data goes

#### 8.2.1 Input, Process, Output

| Phần | Gồm gì | Dữ liệu mật có thể là |
|---|---|---|
| **Input** | Prompt, file đính kèm, context và rules, tài liệu được truy xuất | Hợp đồng, danh sách khách, cách làm riêng của công ty |
| **Process** | Model, memory, tools, agent khác | Cuộc chat được lưu, folder mà công cụ đọc được |
| **Output** | Câu trả lời, file mới, tin nhắn gửi đi, dữ liệu ghi vào database | Bản tóm tắt còn tên khách, link chat được chia sẻ |

Ví dụ với Delivery App: team đưa file support vào để AI tóm tắt, rồi một thư trả lời có tên khách được gửi đi. Dữ liệu mật có mặt ở cả ba phần.

Công cụ AI có học từ dữ liệu của bạn hay không phụ thuộc vào loại tài khoản và setting. Dù bạn đã tắt chế độ này, dữ liệu vẫn được lưu.

#### 8.2.2 Monitor, track, show

| Việc | Câu tự hỏi |
|---|---|
| **Monitor** | Bạn đưa gì vào và lấy gì ra? |
| **Track** | Có những bản sao nào, và đang nằm ở đâu? |
| **Show** | Bạn có giải thích được dữ liệu đã đi đâu và ai xem được không? |

Tải một bản tóm tắt về, gửi email rồi chia sẻ link chat là đã có ba bản sao.

### 8.3 Safe prompting

**Dữ liệu nhạy cảm gồm gì.** Đây là các ví dụ hay gặp, chưa phải danh sách đầy đủ.

| Loại | Ví dụ | Vì sao phải giữ |
|---|---|---|
| Access | Mật khẩu, API key, mã OTP | Ai có là vào được hệ thống |
| Personal | Tên kèm số điện thoại hoặc email, số giấy tờ, bản ghi âm | Chỉ ra được một người |
| Private life | Sức khoẻ, lương, tài khoản ngân hàng, vị trí | Lộ ra thì người đó chịu thiệt |
| Company | Hợp đồng, code, số liệu chưa công bố | Bạn không tự quyết chia sẻ được |

Xoá tên chưa chắc đã đủ: chức vụ, ngày và khu vực ghép lại vẫn có thể chỉ ra một người.

#### 8.3.1 Green, amber, red

Xác định màu trước khi paste.

| Màu | Gồm gì | Được làm gì |
|---|---|---|
| **Green** | Thông tin đã công khai, câu hỏi chung | Dùng công cụ nào cũng được |
| **Amber** | Tài liệu nội bộ không chứa dữ liệu cá nhân | Chỉ dùng tài khoản công ty |
| **Red** | Mật khẩu, API key, dữ liệu khách hàng, hợp đồng, lương, sức khoẻ | Không đưa vào |

Nếu chưa chắc, bạn coi là red và hỏi người phụ trách. Bảng ba màu là cách làm phổ biến nhưng chưa có nghiên cứu đo hiệu quả, và nó không chặn được ai paste.

**Ba cổng chặn.** Bảng ba màu dựa vào trí nhớ. Ba cổng dưới đây chặn hộ bạn lúc bạn quên.

| Cổng | Chặn lúc nào | Prompt mẫu |
|---|---|---|
| Rule: lời dặn trong file rule, AI vẫn có thể quên | Trước khi làm việc | “Add to the rules file: if I give you passwords, keys, customer data or contracts, stop and ask me.” |
| Hook: script tự chạy, lần nào cũng kiểm | Trước khi đọc file hoặc chạy lệnh | “Set up a hook that blocks reading .env and the secrets/ folder. Show me the config first, then test it with a fake file.” |
| Approval gate: AI chờ người bấm | Trước khi gửi, sửa, xoá | “Prepare it only. Before you send, edit or delete anything, show me what and to whom, then wait.” |

Hook viết xong thì thử bằng một file `.env` giả: đọc được là hook chưa chạy đúng. Không phải công cụ nào cũng có hook, và hook không thay được sandbox. Với approval gate, câu mẫu chỉ dặn thêm, thứ chặn là setting duyệt tay.

#### 8.3.2 Viết lại prompt

| Trước | Sau |
|---|---|
| “Reply to Ms Lan, 0900 000 000, about her 2,400,000 VND refund” | “Write a reply to a customer asking about a refund. Use [name] and [amount].” |

Tên và số trong ví dụ là bịa. Xoá tên chưa chắc đã đủ, vì chức vụ, nơi chốn và thời gian ghép lại vẫn có thể chỉ ra một người. Khi cần công thức bảng tính, bạn chỉ cần paste tên cột.

### 8.4 Safe automation

Khi tự gõ, bạn còn kịp dừng lại. Automation thì cứ chạy tiếp.

#### 8.4.1 Three things together

1. Nó đọc được dữ liệu mật.
2. Nó đọc nội dung của người ngoài (email, trang web, file).
3. Nó gửi được ra ngoài.

Khi có đủ ba, một câu lệnh giấu trong email hay trang web có thể khiến AI gửi dữ liệu của bạn đi. Kiểu tấn công này gọi là prompt injection, còn tổ hợp ba điều trên được Simon Willison gọi là [lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/). Bạn bỏ ít nhất một điều. Thường dễ nhất là để automation soạn nháp, còn người bấm gửi.

#### 8.4.2 Before you switch on

| Việc | Câu tự hỏi |
|---|---|
| **Read** | Nó chỉ đọc đúng folder hoặc hộp thư cần thiết chưa? |
| **Outsiders** | Nội dung của người ngoài lọt vào ở đâu? |
| **Act** | Gửi, xoá, đăng, trả tiền có người duyệt chưa? |
| **Add-ons** | Ai làm ra add-on, và nó xin quyền gì? |
| **Test** | Đã chạy bằng dữ liệu giả chưa? |
| **Stop** | Ai phụ trách và tắt ở đâu? |

Tuần đầu bạn xem log, sau đó hẹn một ngày cố định để xem lại. Người phụ trách nghỉ thì chuyển quyền ngay trong ngày.

#### 8.4.3 Trước khi cài skill hoặc plugin

Cài skill hay plugin giống cài một phần mềm: AI làm theo các câu lệnh trong đó bằng quyền của bạn. Plugin còn có thể kèm script, hook tự chạy và connector.

1. Xem ai làm ra. Nhiều star chưa phải bằng chứng an toàn.
2. Tìm những thứ chạy được: script, hook, connector, lệnh cài đặt.
3. Nhờ AI đọc repo trong một chat riêng, không cho nó quyền gì, và hỏi nó đọc gì, gửi gì, tải gì. Bước này chưa đủ một mình, vì repo có thể chứa câu lệnh đánh lừa chính AI đang đọc.
4. Dùng thử trong một folder trống, không có dữ liệu khách và không có key.
5. Giữ duyệt tay. Một skill vẽ diagram mà xin đọc email thì bạn dừng lại.
6. Kiểm tra lại khi cập nhật, và gỡ khi không dùng nữa.

Lỡ cài thứ đáng ngờ thì gỡ ra, đổi key và mật khẩu mà nó đọc được, rồi báo người phụ trách.

### 8.5 Guardrails

Ngày bận thì thói quen dễ bị quên, còn setting vẫn chạy.

#### 8.5.1 Set up workspace, agent và code

Mỗi bảng dưới đây ghi việc cần làm, chỗ vào và dấu hiệu đã xong. Tên menu ở mỗi công cụ một khác. Mức siết này là đề xuất, bạn chỉnh theo team.

**Workspace** (người phụ trách làm một lần)

| Việc cần làm | Vào đâu | Xong khi |
|---|---|---|
| Cấp tài khoản AI công ty cho mọi người, bật xác thực hai bước cho cả tài khoản đó và email | Admin console: members, security | Không ai dùng tài khoản riêng cho công việc |
| Kiểm tra setting train, feedback và chia sẻ chat | Admin console: data, privacy | Đã ghi lại cái nào bật, cái nào tắt |
| Viết một trang quy tắc: công cụ được dùng, bảng ba màu, người để hỏi, cách báo sự cố, lịch rà mỗi quý | Một doc cả team mở được | Người mới tìm thấy ngay ngày đầu |
| Rà quyền chia sẻ file cũ trước khi để AI tìm trong file công ty | Setting chia sẻ của nơi lưu file | Folder nhạy cảm không còn “ai có link cũng mở được” |

**Agent** (trước khi giao việc đầu tiên)

| Việc cần làm | Vào đâu | Xong khi |
|---|---|---|
| Tạo một folder làm việc riêng và chỉ chia sẻ folder đó | Setting của công cụ: quyền folder | Folder khách hàng không nằm trong danh sách |
| Chọn duyệt tay, không bỏ qua mọi lần duyệt | Setting của công cụ: permissions | Nó dừng lại hỏi trước khi làm |
| Tắt web search và duyệt web nếu việc không cần | Setting của công cụ hoặc admin | Nó không mở được trang web |
| Không “always allow” cho việc gửi, sửa, xoá | Quyền của từng kết nối | Gửi thử thì phải chờ bạn bấm |

Với agent viết code, bạn nhờ một người rành kỹ thuật chặn đọc `.env` và folder chứa key, khoá chế độ bỏ qua quyền, và chạy agent trong sandbox.

**Code** (nếu team có đẩy code, kể cả khi công cụ AI viết giúp)

| Việc cần làm | Vào đâu | Xong khi |
|---|---|---|
| Bắt buộc xác thực hai bước cho cả organization | Organization settings: authentication | Mọi thành viên đều đã bật |
| Chỉ owner được tạo repository public hoặc đổi repository sang public | Organization settings: member privileges | Thành viên thường không chọn được Public |
| Bật push protection, tức chặn push có chứa secret | Organization settings: code security | Mọi repository đều hiện đã bật |
| Đưa `.env` vào `.gitignore`, đặt hạn mức chi tiêu cho từng key | Template project; trang billing của key | File chứa key không xuất hiện trong commit |

Repository private chỉ giấu code. Trang publish từ đó bằng GitHub Pages vẫn công khai, trừ khi công ty dùng gói Enterprise Cloud và [publish private](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites). Cần cho stakeholder xem thứ chưa công bố thì bạn đặt thêm một lớp đăng nhập trước trang. Còn dùng link công khai thì chỉ để dữ liệu giả.

Nếu team dùng GitHub, xem tài liệu về [quyền tạo repository](https://docs.github.com/en/organizations/managing-organization-settings/restricting-repository-creation-in-your-organization), [xác thực hai bước](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-two-factor-authentication-for-your-organization/requiring-two-factor-authentication-in-your-organization) và [push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection). Push protection cho repository private có thể phải trả thêm, và người có quyền ghi vẫn bỏ qua được cảnh báo nếu không siết thêm.

Key đã lên repository public thì phải coi như đã lộ. Xoá commit là chưa đủ. Trong [thử nghiệm của Unit 42](https://unit42.paloaltonetworks.com/malicious-operations-of-exposed-iam-keys-cryptojacking), kẻ tấn công dùng key AWS bị lộ trong khoảng 5 phút.

#### 8.5.2 Khi lỡ gửi nhầm

1. **Stop:** tắt công cụ hoặc automation.
2. **Revoke:** thu hồi key, tạo key mới, tắt link đã chia sẻ.
3. **Report:** báo người phụ trách.
4. **Record:** ghi lại dữ liệu nào đã lộ, lúc nào, ở đâu.

Team nên thống nhất trước rằng báo sớm thì không bị phạt.

Các rule trên thu hẹp đường lộ và giới hạn thiệt hại, chứ không chặn được hết. Nếu có dữ liệu cá nhân của khách, bạn hỏi thêm người phụ trách pháp lý. Mục này không phải tư vấn pháp lý.

### 8.6 Real user data

Ở Việt Nam, dữ liệu cá nhân được điều chỉnh bởi Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 (hiệu lực 01/01/2026) và Nghị định 356/2025/NĐ-CP. Tên, email, số điện thoại và bản ghi của người dùng đều là dữ liệu cá nhân.

Phần này tóm tắt Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15; không phải tư vấn pháp lý, nên bạn hỏi legal trước khi áp dụng.

- **Xin phép theo từng mục đích.** Người tham gia cần đồng ý rõ ràng cho từng mục đích; im lặng không tính là đồng ý. Form phỏng vấn nên ghi bạn dùng AI để làm gì.
- **Chuyển dữ liệu ra nước ngoài.** Dùng nền tảng đặt ngoài Việt Nam để xử lý dữ liệu cá nhân thu tại Việt Nam được tính là chuyển dữ liệu xuyên biên giới (Điều 20); tổ chức phải lập hồ sơ đánh giá tác động trong 60 ngày kể từ lần chuyển đầu tiên, trừ một số ngoại lệ.
- **Khử nhận dạng.** Dữ liệu đã khử nhận dạng không còn là dữ liệu cá nhân, nhưng khi đó không thể xác định ai nữa. Thay tên bằng P1, P2 chưa đạt mức này.

Với một số công cụ, bấm like hoặc dislike có thể gửi cả cuộc hội thoại đi để cải thiện model, kể cả khi bạn đã tắt tuỳ chọn train.

---

## Practice: đề tài chung của khoá

Cả khoá làm practice trên một đề tài chung. Bạn tự chọn người dùng, tình huống và giải pháp, miễn là giải thích được vì sao chọn. Đọc [project brief](../../../course/project/brief.md) trước, rồi [project context](../../../course/project/context.md). Khung folder tham khảo ở [repo template](https://github.com/vannguyen2910/ai-design-workflow-template). Bạn làm trên project thật của mình cũng được; đề tài chung chỉ dùng dữ liệu giả.

Bài về nhà, làm trước buổi Chủ nhật:

- **Dựng project folder (Homework):** tạo folder trên máy, thêm context về sản phẩm, để AI soạn nháp README và AGENTS.md.
- **Push lên Git và bật trang live (Homework):** tạo repository cho project folder, push folder lên, bật GitHub Pages rồi share link (mục 6.4). Chỉ làm khi folder toàn dữ liệu giả; nếu bạn làm project thật và không muốn công khai thì báo mentor.

Bài làm sau buổi 2:

- **Lọc lại hub (Homework):** chỉ giữ những gì giúp người xem hiểu product.
- **Viết rules về data safety (Homework):** ghi rõ cái gì không được đưa cho AI, vào repo hay lên hub, rồi thử bằng dữ liệu giả (mục 8).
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
- **Đọc và publish file markdown.** Nội dung về README (2.2) và bốn cách đưa markdown lên web (7.4) lấy từ tìm kiếm web, chưa đọc toàn văn từng nguồn.
- **Giới hạn của chương trình.** Chương trình không dạy thiết kế sản phẩm AI.
- **Skill, connector và GitHub.** Mục 3 và mục 6 dựa trên tài liệu của Anthropic (Agent Skills, MCP) và của GitHub; cách gọi và vị trí đặt skill khác nhau theo công cụ. Chưa có nghiên cứu đo hiệu quả của rules file, skill hay hub trong công việc design.
- **Giới hạn của evidence về agent.** Evidence về AI như bộ khuếch đại đến từ phát triển phần mềm, áp vào design là suy luận.
- **Giới hạn của cách chia agent.** Cách chia agent là phương pháp của chương trình, chưa có nguồn đo hiệu quả.

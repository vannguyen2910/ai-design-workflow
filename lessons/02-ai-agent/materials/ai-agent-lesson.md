---
title: "AI Agent"
summary: "Agent và đội AI cho product design, khi nào nên automate, và dữ liệu nào được đưa cho AI."
subtitle: "Agents, an AI team for product design, and data safety"
type: lesson
program: ai-design-workflow
tags: [ai, agents, automation, data-safety, foundational]
level: foundational
duration: "90 min"
date: 2026-10-06
draft: true
slides: "https://claude.ai/artifact/RVnNdxjpRYLFYYQn8RS6qk"
previous-session: "Set Up Your AI Workspace"
next-session: "Discover the Problem"
---
Buổi này đầu giờ chữa nhanh bài về nhà của [Lesson 1](../../01-design-process-with-ai/materials/design-process-with-ai-lesson.md) (project folder và trang live). Sau đó là lý thuyết về agent (mục 1) và data safety (mục 2), rồi cả lớp dựng một đội AI trên board Figma, mỗi bạn dựng skill và agent cho một vai và push lên repo của mình ([bài practice](ai-agent-practice.md)).

> **AI-assisted, không phải AI-generated.** AI soạn nháp. Bạn kiểm tra. Bạn quyết định.

## Nội dung buổi học

1. Agents and an AI team: agent, skill và tool, khi nào nên automate, đội AI
2. Data safety: dữ liệu đi đâu, prompt và automation an toàn, guardrail, dữ liệu người dùng thật

## Sau buổi học, bạn có thể

1. Phân loại tài liệu thành ba nhóm (safe, ask first, never in a public tool) và viết bản đầu data rules
2. Mô tả agent khác một lượt hỏi đáp ở điểm nào, phân biệt agent, skill và tool, và phác một đội AI cho product design
3. Đánh giá một workflow có đáng automate hay chưa bằng ba câu hỏi
4. Chỉ ra dữ liệu mật có thể nằm ở đâu khi dùng AI, phân loại dữ liệu theo green, amber, red và viết lại một prompt đang lộ thông tin
5. Kiểm tra một automation trước khi cho nó chạy, set up vài guardrail và biết làm gì khi lỡ gửi nhầm
6. Tạo skill và agent cho một vai trong đội AI, chạy thử, đối chiếu kết quả với nguồn và push lên repo của mình.

---

## 1. Agents and an AI team

Agent dùng ba thứ đã học ở Lesson 1: file và folder, rules, và skill cùng connector. Ở phần practice trên lớp, cả lớp brainstorm agent cho từng milestone và skill cho mỗi agent, rồi mỗi bạn dựng một agent cùng các skill của nó và push lên repo của mình ([bài practice](ai-agent-practice.md)).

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

**Đội AI cho product design.** Mỗi agent là một instruction, một input riêng và một output ghi vào file. Sơ đồ đặt hai agent vào mỗi phase của Double Diamond (Discover, Define, Develop, Deliver), tám agent cùng đọc và ghi một design memory chung, và bạn duyệt ở mỗi lần chuyển phase. Design memory chung này chính là hub ở mục 4 của Lesson 1.

![Double Diamond với hai agent cho mỗi phase: Discover có Desk research agent và Interview agent, Define có Synthesis agent và Framing agent, Develop có Ideation agent và Prototype agent, Deliver có Test agent và Handoff agent; tất cả cùng ghi vào một Design memory, và bạn duyệt ở mỗi mũi tên REVIEW](../assets/designer-agents-double-diamond.png)

*Cấu trúc đội, tên và scope agent là mô hình của chương trình.* Hai vai không giao cho AI: người dùng thật và người phía product và business. Không agent nào duyệt thay bạn. Hiệu quả của đội tám agent này chưa được kiểm chứng.

---

## 2. Data safety

Bạn không cần biết kỹ thuật bảo mật để học mục này. Bạn cần biết dữ liệu của bạn đi đâu sau khi bấm gửi, thứ gì không nên đưa vào, và trước khi để AI tự chạy thì kiểm tra gì.

> Tình huống mở đầu: tháng 06/2025, Aim Security công bố lỗ hổng EchoLeak (CVE-2025-32711). Một email được soạn sẵn có thể khiến trợ lý AI trong bộ phần mềm văn phòng gửi dữ liệu nội bộ ra ngoài, trong khi người nhận không bấm gì. Lỗi đã được vá và Microsoft cho biết chưa ghi nhận bị khai thác ([The Hacker News](https://thehackernews.com/2025/06/zero-click-ai-vulnerability-exposes.html)).

### 2.1 Our worries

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

### 2.2 Where your data goes

#### 2.2.1 Input, Process, Output

| Phần | Gồm gì | Dữ liệu mật có thể là |
|---|---|---|
| **Input** | Prompt, file đính kèm, context và rules, tài liệu được truy xuất | Hợp đồng, danh sách khách, cách làm riêng của công ty |
| **Process** | Model, memory, tools, agent khác | Cuộc chat được lưu, folder mà công cụ đọc được |
| **Output** | Câu trả lời, file mới, tin nhắn gửi đi, dữ liệu ghi vào database | Bản tóm tắt còn tên khách, link chat được chia sẻ |

Ví dụ với Delivery App: team đưa file support vào để AI tóm tắt, rồi một thư trả lời có tên khách được gửi đi. Dữ liệu mật có mặt ở cả ba phần.

Công cụ AI có học từ dữ liệu của bạn hay không phụ thuộc vào loại tài khoản và setting. Dù bạn đã tắt chế độ này, dữ liệu vẫn được lưu.

#### 2.2.2 Monitor, track, show

| Việc | Câu tự hỏi |
|---|---|
| **Monitor** | Bạn đưa gì vào và lấy gì ra? |
| **Track** | Có những bản sao nào, và đang nằm ở đâu? |
| **Show** | Bạn có giải thích được dữ liệu đã đi đâu và ai xem được không? |

Tải một bản tóm tắt về, gửi email rồi chia sẻ link chat là đã có ba bản sao.

### 2.3 Safe prompting

**Dữ liệu nhạy cảm gồm gì.** Đây là các ví dụ hay gặp, chưa phải danh sách đầy đủ.

| Loại | Ví dụ | Vì sao phải giữ |
|---|---|---|
| Access | Mật khẩu, API key, mã OTP | Ai có là vào được hệ thống |
| Personal | Tên kèm số điện thoại hoặc email, số giấy tờ, bản ghi âm | Chỉ ra được một người |
| Private life | Sức khoẻ, lương, tài khoản ngân hàng, vị trí | Lộ ra thì người đó chịu thiệt |
| Company | Hợp đồng, code, số liệu chưa công bố | Bạn không tự quyết chia sẻ được |

Xoá tên chưa chắc đã đủ: chức vụ, ngày và khu vực ghép lại vẫn có thể chỉ ra một người.

#### 2.3.1 Green, amber, red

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

#### 2.3.2 Viết lại prompt

| Trước | Sau |
|---|---|
| “Reply to Ms Lan, 0900 000 000, about her 2,400,000 VND refund” | “Write a reply to a customer asking about a refund. Use [name] and [amount].” |

Tên và số trong ví dụ là bịa. Xoá tên chưa chắc đã đủ, vì chức vụ, nơi chốn và thời gian ghép lại vẫn có thể chỉ ra một người. Khi cần công thức bảng tính, bạn chỉ cần paste tên cột.

### 2.4 Safe automation

Khi tự gõ, bạn còn kịp dừng lại. Automation thì cứ chạy tiếp.

#### 2.4.1 Three things together

1. Nó đọc được dữ liệu mật.
2. Nó đọc nội dung của người ngoài (email, trang web, file).
3. Nó gửi được ra ngoài.

Khi có đủ ba, một câu lệnh giấu trong email hay trang web có thể khiến AI gửi dữ liệu của bạn đi. Kiểu tấn công này gọi là prompt injection, còn tổ hợp ba điều trên được Simon Willison gọi là [lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/). Bạn bỏ ít nhất một điều. Thường dễ nhất là để automation soạn nháp, còn người bấm gửi.

#### 2.4.2 Before you switch on

| Việc | Câu tự hỏi |
|---|---|
| **Read** | Nó chỉ đọc đúng folder hoặc hộp thư cần thiết chưa? |
| **Outsiders** | Nội dung của người ngoài lọt vào ở đâu? |
| **Act** | Gửi, xoá, đăng, trả tiền có người duyệt chưa? |
| **Add-ons** | Ai làm ra add-on, và nó xin quyền gì? |
| **Test** | Đã chạy bằng dữ liệu giả chưa? |
| **Stop** | Ai phụ trách và tắt ở đâu? |

Tuần đầu bạn xem log, sau đó hẹn một ngày cố định để xem lại. Người phụ trách nghỉ thì chuyển quyền ngay trong ngày.

#### 2.4.3 Trước khi cài skill hoặc plugin

Cài skill hay plugin giống cài một phần mềm: AI làm theo các câu lệnh trong đó bằng quyền của bạn. Plugin còn có thể kèm script, hook tự chạy và connector.

1. Xem ai làm ra. Nhiều star chưa phải bằng chứng an toàn.
2. Tìm những thứ chạy được: script, hook, connector, lệnh cài đặt.
3. Nhờ AI đọc repo trong một chat riêng, không cho nó quyền gì, và hỏi nó đọc gì, gửi gì, tải gì. Bước này chưa đủ một mình, vì repo có thể chứa câu lệnh đánh lừa chính AI đang đọc.
4. Dùng thử trong một folder trống, không có dữ liệu khách và không có key.
5. Giữ duyệt tay. Một skill vẽ diagram mà xin đọc email thì bạn dừng lại.
6. Kiểm tra lại khi cập nhật, và gỡ khi không dùng nữa.

Lỡ cài thứ đáng ngờ thì gỡ ra, đổi key và mật khẩu mà nó đọc được, rồi báo người phụ trách.

### 2.5 Guardrails

Ngày bận thì thói quen dễ bị quên, còn setting vẫn chạy.

#### 2.5.1 Set up workspace, agent và code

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

#### 2.5.2 Khi lỡ gửi nhầm

1. **Stop:** tắt công cụ hoặc automation.
2. **Revoke:** thu hồi key, tạo key mới, tắt link đã chia sẻ.
3. **Report:** báo người phụ trách.
4. **Record:** ghi lại dữ liệu nào đã lộ, lúc nào, ở đâu.

Team nên thống nhất trước rằng báo sớm thì không bị phạt.

Các rule trên thu hẹp đường lộ và giới hạn thiệt hại, chứ không chặn được hết. Nếu có dữ liệu cá nhân của khách, bạn hỏi thêm người phụ trách pháp lý. Mục này không phải tư vấn pháp lý.

### 2.6 Real user data

Ở Việt Nam, dữ liệu cá nhân được điều chỉnh bởi Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 (hiệu lực 01/01/2026) và Nghị định 356/2025/NĐ-CP. Tên, email, số điện thoại và bản ghi của người dùng đều là dữ liệu cá nhân.

Phần này tóm tắt Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15; không phải tư vấn pháp lý, nên bạn hỏi legal trước khi áp dụng.

- **Xin phép theo từng mục đích.** Người tham gia cần đồng ý rõ ràng cho từng mục đích; im lặng không tính là đồng ý. Form phỏng vấn nên ghi bạn dùng AI để làm gì.
- **Chuyển dữ liệu ra nước ngoài.** Dùng nền tảng đặt ngoài Việt Nam để xử lý dữ liệu cá nhân thu tại Việt Nam được tính là chuyển dữ liệu xuyên biên giới (Điều 20); tổ chức phải lập hồ sơ đánh giá tác động trong 60 ngày kể từ lần chuyển đầu tiên, trừ một số ngoại lệ.
- **Khử nhận dạng.** Dữ liệu đã khử nhận dạng không còn là dữ liệu cá nhân, nhưng khi đó không thể xác định ai nữa. Thay tên bằng P1, P2 chưa đạt mức này.

Với một số công cụ, bấm like hoặc dislike có thể gửi cả cuộc hội thoại đi để cải thiện model, kể cả khi bạn đã tắt tuỳ chọn train.

---

## Practice sau buổi học

Bài làm sau buổi học:

- **Lọc lại hub (Homework):** chỉ giữ những gì giúp người xem hiểu product.
- **Viết rules về data safety (Homework):** ghi rõ cái gì không được đưa cho AI, vào repo hay lên hub, rồi thử bằng dữ liệu giả (mục 2).
- **Tìm skill nên đóng gói (Homework):** hỏi AI về các skill rút ra được từ việc bạn đã làm, chọn một (mục 3 của Lesson 1).

---

## Giới hạn của bài học

- **Dữ liệu đưa vào có thể bị lưu lại.** Áp dụng data rules ở mỗi lần dùng.
- **Giới hạn của evidence về agent.** Evidence về AI như bộ khuếch đại đến từ phát triển phần mềm, áp vào design là suy luận.
- **Giới hạn của cách chia agent.** Cách chia agent là phương pháp của chương trình, chưa có nguồn đo hiệu quả.

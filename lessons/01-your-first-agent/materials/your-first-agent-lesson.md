---
title: "Build Your First Agent"
number: "1.2"
summary: "Agent là gì, khi nào nên automate, đội AI; nửa sau buổi tạo một skill và một agent trong project folder."
subtitle: "What an agent is, when to automate, an AI team, and a hands-on half: your first skill and agent"
type: lesson
program: ai-design-workflow
tags: [ai, agents, skills]
level: foundational
duration: "90 min (nửa lý thuyết, nửa practice)"
date: 2026-12-03
draft: true
previous-session: "Set Up Your AI Workspace"
next-session: "Discover the Problem"
---

Buổi này học trong một buổi Chủ nhật. Đầu buổi chữa nhanh bài về nhà dựng project folder; nửa đầu là agent là gì; nửa sau cả lớp dựng một đội AI trên board Figma, mỗi bạn dựng skill và agent cho một vai rồi push lên repo chung `batch-1`.

## Sau buổi học, bạn có thể

1. Mô tả agent khác một lượt hỏi đáp ở điểm nào, phân biệt agent, skill và tool, và phác một đội AI cho product design
2. Đánh giá một workflow có đáng automate hay chưa bằng ba câu hỏi
3. Tạo skill và agent cho một vai trong đội AI, chạy thử, đối chiếu kết quả với nguồn và push lên repo chung

---

## 1. Agents and an AI team

Agent dùng ba thứ đã học ở Lesson 1.1: file và folder, rules, và skill cùng connector. Nửa sau của buổi, cả lớp brainstorm agent cho từng milestone và skill cho mỗi agent, rồi mỗi bạn dựng một agent cùng các skill của nó và push lên repo `batch-1` ([bài practice](your-first-agent-practice.md)).

**Workflow làm product với agent (What, Why, When).** What: mỗi quy trình giao cho một agent; mỗi agent có instruction, input và output riêng, ghi vào một design memory dùng chung (file markdown), và bạn duyệt trước mỗi lần chuyển phase. Why: AI soạn nháp nhanh phần lặp lại, mỗi bước để lại file và nguồn để truy vết, và quyết định vẫn ở bạn. When: workflow truyền thống đã ổn và đầu ra kiểm tra được nhanh; chưa dùng khi vấn đề còn mơ hồ hoặc cần người thật. Bắt đầu đơn giản, tăng độ phức tạp khi cần, và chọn mức tự chủ theo chi phí khi sai và khả năng hoàn tác.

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

**Đội AI cho product design.** Mỗi agent là một instruction, một input riêng và một output ghi vào file. Sơ đồ đặt hai agent vào mỗi phase của Double Diamond (Discover, Define, Develop, Deliver), tám agent cùng đọc và ghi một design memory chung, và bạn duyệt ở mỗi lần chuyển phase. Design memory chung này chính là hub ở Lesson 1.1.

![Double Diamond với hai agent cho mỗi phase: Discover có Desk research agent và Interview agent, Define có Synthesis agent và Framing agent, Develop có Ideation agent và Prototype agent, Deliver có Test agent và Handoff agent; tất cả cùng ghi vào một Design memory, và bạn duyệt ở mỗi mũi tên REVIEW](../assets/designer-agents-double-diamond.png)

*Cấu trúc đội, tên và scope agent là mô hình của chương trình.* Hai vai không giao cho AI: người dùng thật và người phía product và business. Không agent nào duyệt thay bạn. Hiệu quả của đội tám agent này chưa được kiểm chứng.

---

## Giới hạn của bài học

- **Giới hạn của evidence.** Evidence về AI như bộ khuếch đại đến từ phát triển phần mềm, áp vào design là suy luận.
- **Giới hạn của chương trình.** Cách chia agent là phương pháp của chương trình, chưa có nguồn đo hiệu quả.

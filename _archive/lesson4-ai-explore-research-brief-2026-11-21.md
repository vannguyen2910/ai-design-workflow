# Lesson 4: research brief, AI trong khám phá solution và idea

Ngày: 2026-11-21. Trạng thái: nháp để duyệt, chưa sửa lesson, slide outline hay practice.

## Quyết định đã chốt với Winnie

- Học viên hỗn hợp (chat AI và Figma là mặc định, một số đã dùng agent). Mỗi kỹ thuật có hai tầng: native trước, connector là bản nâng cấp.
- Mở rộng phần 2 "AI sinh solution", không thêm phần mới. Activity phần 1 giữ nguyên.
- Cần thêm khoảng 10-15 phút: rút phần 5 (Package skill, 8 phút) khỏi lớp.
- Lượt này chỉ có brief. Sửa lesson, outline, practice sau khi duyệt.

## Phát hiện chính

1. **Sửa nguồn trong lesson.** Nghiên cứu Wharton của Meincke, Nave, Terwiesch đăng trên *Nature Human Behaviour* (2025), không phải *Nature*. Năm thí nghiệm, 37/45 phép so sánh cho thấy nhóm dùng ChatGPT kém đa dạng ý tưởng hơn [1][2].
2. **Điều chỉnh kết luận "bạn trước, AI sau".** Kết luận vẫn đúng, nhưng có thêm hai điểm: (a) lỗi hội tụ một phần do mọi người dùng prompt giống nhau, nên đổi prompt và dùng nhiều model giúp được; (b) khi người nghĩ trước và AI đánh giá hoặc tinh chỉnh thì độ đa dạng giữ được [1][2].
3. **Công ty product dùng AI để sắc nét hoá vấn đề trước, rồi mới khám phá giải pháp.** Linear: skill `/linear-way` nối với hơn 40 nghìn customer request, dùng để hỏi nhu cầu thật sau một yêu cầu, giả định ngầm, và chuyện gì xảy ra nếu không làm. Nguyên tắc nêu rõ: "gather context, not opinions" và "make AI argue against you". Bài này không mô tả việc sinh nhiều phương án để so sánh [3].
4. **Khám phá giải pháp bằng prototype chạy được.** Intercom: designer dựng prototype tương tác trên dữ liệu thật để pitch và kiểm chứng ý tưởng với khách, có khi trong vài giờ; tool nêu tên: Figma Make, Lovable, Cursor, Claude Code [4]. Notion: một "prototype playground" dùng chung, Claude Code biến Figma thành code, với slash command `/figma` qua MCP [6]. Atlassian: khoảng 85% designer và PM dùng AI prototyping, Figma Make và Replit cho giai đoạn đầu, rồi Cursor [7].
5. **Có phương pháp rõ cho "nhiều hướng khác nhau".** Reforge (11/2025) đề xuất bốn bước cho một vấn đề đã được kiểm chứng: (1) brief sáu phần (Goal, Problem, Context, Constraints, Success, Explore); (2) xin 3-5 hướng khác nhau về bản chất, nói rõ chiều cần thay đổi (ví dụ Passive, Active, Predictive, Collaborative); (3) hỏi vặn các hướng triển vọng (edge case, đổi ràng buộc, mặt trái); (4) dừng ở 2-3 hướng rồi cho stakeholder, team và khách xem. Prompt thiếu ràng buộc ra ý quá xa thực tế, quá nhiều ràng buộc thì hội tụ sớm. Bài là quảng bá cho sản phẩm Reforge Build, nên chỉ lấy phương pháp, không lấy tool [5].
6. **Giới hạn do chính các công ty nêu.** Intercom: agent không quyết được vấn đề nào đáng làm và hướng nào đúng, edge case chỉ lộ ra ngoài thực tế, tốc độ không có hướng thì chỉ là nhiễu [4b]. Linear: một designer chỉ dùng AI cho khoảng 20-30% việc thiết kế mới và không dùng nó để critique thiết kế hay viết copy [3].
7. **Connector chủ yếu giúp đưa bằng chứng vào, chưa phải đưa ý tưởng ra.** Dovetail có connector chính thức cho Claude (OAuth, dùng cả trên Claude.ai, Desktop và Claude Code) để truy vấn research, tìm bằng chứng, trích quote [8]. Figma MCP đọc design context, token, component và Code Connect; tài liệu của Figma tập trung vào design-to-code và code-to-design, không nhắm tới sinh nhiều phương án [9].

## Hai tầng cho mỗi kỹ thuật

| Kỹ thuật | Native (chat, Projects, Canvas, Figma) | Connector / agent |
|---|---|---|
| Sắc nét hoá vấn đề trước khi nghĩ solution | Dán map có ID vào chat, hỏi: nhu cầu thật là gì, giả định nào, chuyện gì xảy ra nếu không làm | Skill kiểu `/linear-way` nối Dovetail hoặc kho research, kéo quote làm bằng chứng cho từng opportunity |
| Sinh hướng khác nhau | Brief sáu phần (Reforge), xin 3-5 hướng, nói rõ chiều cần khác nhau; chạy cùng brief trên hai model | Cùng brief, nhưng agent đọc map và insight trực tiếp, mỗi hướng kèm ID |
| Hỏi vặn / critique | "Make AI argue against you": đóng vai người phản đối, tìm edge case, đổi một ràng buộc | Agent đối chiếu hướng với insight trong kho research và chỉ ra chỗ không có bằng chứng |
| Thấy hướng thành hình | Figma Make hoặc Lovable dựng nhanh một hướng thành prototype thô | Claude Code qua Figma MCP với design system thật (Notion, Intercom làm theo hướng này) |
| Chọn hướng | Người chọn, AI nêu trade-off. Dừng ở 2-3 hướng | Giống native. Bước này không giao cho agent |

## Đề xuất cấu trúc phần 2 mới (khoảng 14-16 phút trên lớp, từ 6 phút)

1. **Thứ tự và vì sao** (giữ, 3 phút): bạn trước, AI sau. Sửa nguồn thành *Nature Human Behaviour*. Thêm: AI đánh giá hoặc tinh chỉnh thì giữ được đa dạng.
2. **Ba vai của AI khi khám phá** (4 phút): sắc nét hoá vấn đề, mở rộng hướng, phản biện. Mỗi vai có tầng native và tầng connector.
3. **Brief sáu phần và xin hướng khác nhau** (4 phút): demo trên Delivery App, so sánh 3-4 hướng cho nhánh cut-off.
4. **Các công ty product làm gì** (3 phút): Linear (sắc nét hoá vấn đề), Intercom và Notion (prototype để khám phá), kèm giới hạn họ tự nêu.
5. **Nối với lesson 5**: prototype là hướng tiếp theo. Ở lesson này chỉ cần biết nó tồn tại.

Activity phần 1 giữ nguyên. Có thể thêm một bước 2 phút "hỏi vặn": nhờ AI phản biện hướng bạn thích nhất, rồi ghi lại điều bạn đồng ý và điều bạn bác bỏ.

## Cần rút để vừa 90 phút

- Rút phần 5 Package skill (8 phút) và slide "From workflow to skill". Giữ một dòng nhắc trong closing hoặc chuyển sang practice, vì ý "đóng gói khi chạy ổn hai lần" vẫn đáng giữ.
- Còn thiếu khoảng 2-6 phút: đề xuất nén phần process map ví dụ hoặc ice breaker.

## Mức tin cậy và chỗ chưa kiểm chứng

- Linear (Designer Fund, 12/8/2026), Intercom (Fin Ideas, 10/2025 và 3/2026), Atlassian (3/2026): đã đọc bài gốc. Chắc.
- Notion: chỉ đọc bản tóm tắt podcast trên Lenny's Newsletter, chưa đọc nguồn của Brian Lovin. Trung bình.
- Reforge: đọc bài gốc nhưng bài không có byline và có yếu tố quảng bá. Lấy phương pháp, không lấy tool.
- Teresa Torres dựng OST bằng AI (Product Talk, 5/2026): chỉ thấy qua bản tin thứ cấp, chưa đọc bài gốc. Chưa dùng.
- Dovetail connector: chưa xác nhận danh sách tool chính thức (nguồn thứ ba mô tả khác nhau về quyền đọc và ghi).
- Chưa tìm được bài công khai nào của Notion, Linear hay Intercom mô tả quy trình sinh nhiều phương án rồi so sánh từng bước. Phần "so sánh hướng" dựa vào phương pháp của Reforge, không phải thực hành đã được công ty product nào xác nhận.
- Khoảng 94% ý tưởng trùng ở nhóm ChatGPT chỉ là một tác vụ (brick-and-fan) và lấy từ bản tóm tắt báo chí. Đọc lại paper trước khi đưa con số lên slide.

## Nguồn

[1] Mack Institute, "New in Nature: ChatGPT Decreases Idea Diversity in Brainstorming", https://mackinstitute.wharton.upenn.edu/2025/new-in-nature-chatgpt-decreases-idea-diversity-in-brainstorming/
[2] Wharton, "Does AI limit our creativity?", https://knowledge.wharton.upenn.edu/article/does-ai-limit-our-creativity
[3] Designer Fund, "Inside design at Linear", https://designerfund.substack.com/p/ai-design-linear
[4] Intercom, "3-point framework for AI-driven design", https://ideas.fin.ai/p/intercoms-3-point-framework-for-ai; [4b] "How we design when the code writes itself", https://ideas.fin.ai/p/how-we-design-when-the-code-writes
[5] Reforge, "How to use AI prototyping to find the best solution to a known problem", https://www.reforge.com/blog/ai-prototyping-divergent-solutions
[6] Lenny's Newsletter, How I AI: Notion's design team, https://www.lennysnewsletter.com/p/this-week-on-how-i-ai-how-notions
[7] Atlassian, "A design technologist's take on AI Builders Week", https://www.atlassian.com/blog/design/a-design-technologists-take-on-ai-builders
[8] Dovetail docs, Claude connector, https://docs.dovetail.com/claude
[9] Figma, MCP server guide, https://github.com/figma/mcp-server-guide

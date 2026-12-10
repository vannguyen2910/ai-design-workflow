# Desk research: công ty product đưa design system cho AI thế nào (2026-12-08)

Phục vụ Lesson 5. Các trang được đọc qua công cụ tóm tắt, nên mở lại trang gốc trước khi trích nguyên văn hay đưa số lên slide.

| Nguồn (của chính công ty) | Nội dung chính | Giới hạn |
|---|---|---|
| [Atlassian, templates cho AI prototyping](https://www.atlassian.com/blog/how-we-build/turning-handoffs-into-handshakes-integrating-design-systems-for-ai-prototyping-at-scale), 2025-11-26 | Hai template khởi đầu, đã gồm navigation. Một `guidelines.md` (nhiều file nhỏ làm công cụ khó đọc). Khoảng 70% đúng design system trong một lượt | Không nói cách chấm 70% |
| [Atlassian, DESIGN.md](https://www.atlassian.com/blog/how-we-build/atlassians-design-md-is-here-what-we-learned-testing-portable-design-context-in-practice), 2026-06-15 | Một file markdown kém hơn MCP và skill: tốn token và thời gian hơn | Tác giả nói chưa kết luận được |
| [Atlassian, CLI](https://www.atlassian.com/blog/ai-at-work/giving-ai-agents-design-system-context-from-the-terminal-what-we-learned-building-a-cli), 2026-09-16 | Một nguồn có cấu trúc, mở qua skill, MCP, CLI | Cho developer và agent |
| [BILL](https://www.bill.com/engineering/how-we-made-our-design-system-bilingual), 2026-08-17 | Storybook là nguồn gốc; CLI, MCP, skill. Designer có skill dựng prototype. Token đầu vào giảm 45% | Bốn task, mỗi task chạy một lần |
| [Vercel, design.md](https://vercel.com/blog/how-our-agents-build-on-brand-pages-with-design-md), 2026-08-31 | File prose, stylesheet, vòng eval. 39 lỗi so với 91 | Sáu trang; trang nào cũng còn lỗi chặn |
| [Figma, guidelines cho Make kits](https://help.figma.com/hc/articles/43602393097239) | Nhiều file ngắn: overview, foundations, components, composition | Hướng dẫn, không có số đo |

Nguồn thứ cấp: [Into Design Systems](https://www.intodesignsystems.com/agentic-design-systems) kể Indeed thấy JSON chính xác và rẻ hơn markdown, và pilot tạo 4.300 prototype trong 4 tháng. Chưa thấy bài của Indeed.

## Không tìm thấy

- Chuẩn ngành về ba hay bốn layer.
- Nguồn nào mô tả interaction pattern cho dữ liệu đi qua nhiều màn bằng markdown.
- Chuẩn cách xếp folder prototype.
- Nghiên cứu độc lập đo hiệu quả của thứ tự rules, shell, flow, build.

Chưa đọc: Uber, Shopify, Stripe (đợt này).

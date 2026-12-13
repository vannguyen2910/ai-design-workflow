---
title: "Design System in Code"
summary: "Chuẩn bị design system và flow, rồi dựng One View bằng code."
type: practice
program: ai-design-workflow
lesson: ai-prototyping
duration: "Làm ở nhà"
slides: "https://claude.ai/artifact/WXz6yTMvjSHV3pT8jx3WLW"
draft: true
---

## Bạn sẽ có gì

- Một bộ design system và một flow đã design (Figma hoặc AI-generated)
- Rules file, design system dạng code, shell, template và các page dựng từ concept của bạn

Làm ở nhà, gửi bài trước 20:00 thứ 7. Đầu Lesson 10 cả lớp chữa bài.

| Phần | Làm ở đâu |
|---|---|
| 1. Chuẩn bị | Homework |
| 2. Build one view: từ concept page | Homework |

## Trước khi bắt đầu

- Mang theo hướng đã chọn và user flow hoặc process map từ Lesson 7. Nếu có flow narrative thì mang theo luôn.
- Chuẩn bị Figma và một AI coding tool.
- **Chỉ dùng dữ liệu giả hoặc đã ẩn danh.**

## Việc cần làm

Cách dựng và cách làm việc với AI là do bạn chọn.

### 1. Chuẩn bị (Homework)

- Có một bộ design system trong Figma, của bạn hoặc bộ có sẵn. Bạn chưa có (ví dụ PO, PM) thì dùng bộ của team hoặc của giảng viên, không cần tự dựng từ đầu.
- Chọn một flow muốn develop từ user flow hoặc process map đó, vừa đủ để một người đi hết trong một lượt.
- Viết một dòng: prototype trả lời câu hỏi nào, ai xem, họ sẽ làm gì.
- Dựng concept design cho flow đó bằng Figma hoặc AI-generated, tối đa 5 màn, với nội dung thật.

### 2. Build one view (Homework)

- Build design system bằng code: token và component.
- Đưa concept page cho AI, nhờ nó tách ra trước, chưa dựng: màu và cỡ chữ, component lặp lại, shell, và các template (thường hai đến bốn). Sửa danh sách rồi mới cho dựng.
- Dựng từ dưới lên: token, component, shell, template, page. Dừng sau mỗi bước và đặt trang cạnh concept để so.
- Experience pattern là phần tuỳ chọn.
- Viết rules file từ bản mẫu, bằng lời của bạn. Phần này tuỳ chọn.

Design system sai thì mọi màn sau sai theo, nên bạn kiểm trên browser trước khi dựng tiếp. One View xong khi mọi concept page ráp từ cùng bộ phận, đã thử nội dung thật, có đủ trạng thái trống, đang tải, lỗi, và có một trang xem được hết các bộ phận.

## Ví dụ tham khảo

Dùng, đổi hoặc bỏ.

| Bạn đang cần | Xem |
|---|---|
| Bộ khởi đầu có sẵn | [Prototype starter](../../../assets/starter-files/prototype-starter/README.md), [trang chạy thử](https://vannguyen2910.github.io/ai-design-workflow-template/skills/prototype/starter/index.html) |
| Rules file | [Rules mẫu](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/skills/prototype/starter/project-rules.md) |
| Ghi chú design system cho AI đọc | [Design system notes](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/context/design-system-notes.md) |
| Skill | [Prototype skill](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/skills/prototype/SKILL.md) |

## Tự kiểm trước khi nộp

- [ ] Màu và cỡ đều lấy từ token.
- [ ] Template gốc (shell) chỉ dựng một lần.
- [ ] One View có một trang xem được hết token, component và template.
- [ ] Flow và câu hỏi prototype cần trả lời đã viết ra.

## Troubleshooting

- **Design system trong Figma còn thiếu component:** bổ sung trong Figma trước, đừng để AI tự bịa.
- **AI tự thêm điều hướng hoặc màu mới:** đưa lại rules file và chỉ đúng quy tắc bị phá.
- **AI tạo mỗi page một template:** bảo nó gộp các trang cùng bố cục lại, một app nhỏ chỉ cần hai đến bốn template.
- **Chỉ có ảnh concept, không có Figma:** đưa từng màn một và dặn AI đánh dấu giá trị nó đoán.

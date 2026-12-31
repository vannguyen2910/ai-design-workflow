---
title: "Design System in Code"
summary: "Build design system bằng code cho project của bạn: token, component và rules. Lesson 10 mới build prototype dựa trên nó."
type: practice
program: ai-design-workflow
lesson: ai-prototyping
duration: "Làm ở nhà"
slides: "https://claude.ai/artifact/WXz6yTMvjSHV3pT8jx3WLW"
draft: true
---

Bài này chỉ build design system. Bạn chưa cần dựng màn hình nào. Lesson 10 chúng ta mới build prototype dựa trên design system này.

## Bạn sẽ có gì

- Một folder `design-system` bằng code, gồm token và component mà key screens của bạn cần
- Một trang `design-system.html` để xem hết token và component bằng mắt
- File `AGENTS.md` có năm rule, và một pattern

Làm ở nhà, gửi bài trước 20:00 thứ 7. Đầu Lesson 10 cả lớp chữa bài.

| Phần | Làm ở đâu |
|---|---|
| 1. Chuẩn bị | Homework |
| 2. Build design system | Homework |
| 3. Viết rules và một pattern | Homework |

## Trước khi bắt đầu

- Mở lại visual direction và key screens từ Lesson 8. Chưa xong thì dùng bản đang có.
- Chuẩn bị một công cụ AI mở được folder trên máy.
- **Chỉ dùng dữ liệu giả hoặc đã ẩn danh.** Design system của công ty có thể là thông tin mật. Nếu không chắc, dùng bản của giảng viên.

## Việc cần làm

Làm tất cả trong cùng một folder, vì bước sau cần đọc file của bước trước. Prompt có sẵn trên slide.

### 1. Chuẩn bị (Homework)

- Tạo một folder cho project, bỏ key screens và visual direction vào.
- Chọn design system để bắt đầu. Bạn đã có file Figma thì dùng luôn file đó. Chưa có thì chọn một bộ có cả Figma và code, ví dụ Carbon, Ant Design, Material UI hoặc shadcn/ui.

### 2. Build design system (Homework)

- Chọn cách dựng theo thứ bạn đang có:

| Bạn đang có | Cách làm |
|---|---|
| Figma, gói trả phí | Kết nối AI với Figma qua Figma MCP |
| Figma, gói free | Lưu file `.fig`, bỏ vào folder rồi nhờ AI đọc |
| Chưa có design system | Dùng repo của bộ bạn đã chọn, rồi đổi token theo visual direction |

- Nhờ AI liệt kê token và component mà key screens cần. Bạn gộp những thứ trùng nhau, sửa tên rồi mới đồng ý cho dựng.
- Cho AI dựng token trước, component sau. Xong bước nào thì mở `design-system.html` xem bước đó, đúng rồi mới đi tiếp.
- So từng component với Figma hoặc visual direction. Kiểm tra độ tương phản của chữ và đủ các state: mặc định, bị khoá, báo lỗi.

### 3. Viết rules và một pattern (Homework)

- Viết `AGENTS.md` với năm rule: Scope, Tokens, Components, Layout, Done.
- Viết một pattern bốn dòng (When, Use, Because, Not for) cho một tình huống hay gặp trong sản phẩm của bạn.
- Nhờ AI dựng một màn thử, ví dụ một danh sách trống, để xem nó có theo rules và pattern không. Nếu sai thì sửa rule rồi thử lại. Màn này chỉ để kiểm tra, chưa phải prototype.

Giữ folder này lại. Lesson 10 bạn build prototype ngay trong đó.

## Ví dụ tham khảo

Dùng, đổi hoặc bỏ.

| Bạn đang cần | Xem |
|---|---|
| Bộ khởi đầu có sẵn | [Prototype starter](../../../assets/starter-files/prototype-starter/README.md), [trang chạy thử](https://vannguyen2910.github.io/ai-design-workflow-template/skills/prototype/starter/index.html) |
| Rules file | [Rules mẫu](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/skills/prototype/starter/project-rules.md) |
| Ghi chú design system cho AI đọc | [Design system notes](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/context/design-system-notes.md) |
| Skill | [Prototype skill](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/skills/prototype/SKILL.md) |

## Tự kiểm trước khi nộp

- [ ] Mọi thứ key screens cần đều đã có trong design system.
- [ ] Component lấy màu, cỡ chữ và khoảng cách từ token.
- [ ] `design-system.html` cho xem hết token và component.
- [ ] Component đã thử với tên dài, số thật và trường hợp thiếu ảnh.
- [ ] Có đủ trạng thái trống, đang tải và báo lỗi.
- [ ] `AGENTS.md` có năm rule và dẫn tới một pattern.

## Troubleshooting

- **AI dựng luôn cả màn hình:** nhắc nó chỉ dựng design system, màn hình để dành cho Lesson 10.
- **Design system trong Figma còn thiếu component:** bổ sung trong Figma trước, đừng để AI tự bịa.
- **AI tự thêm màu hoặc component mới:** đưa lại `AGENTS.md` và chỉ đúng rule bị phá.
- **AI đọc sai file `.fig`:** đính kèm thêm ảnh chụp các frame chính và so từng component.
- **Chỉ có ảnh màn hình, không có Figma:** đưa từng màn một và dặn AI đánh dấu giá trị nó đoán.

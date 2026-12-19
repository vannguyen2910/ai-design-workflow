---
title: "Build Your Insight Hub"
summary: "Dựng insight hub trên lớp, rồi hoàn thiện ở nhà."
type: practice
program: ai-design-workflow
lesson: insight-hub
draft: true
---

## Bạn sẽ có gì

- Một insight hub để cả team tự tìm insight, dựng từ insight thật của Lesson 5
- Một log ghi AI đã làm gì với từng insight

Đầu buổi chúng ta chữa bài về nhà bạn làm ở Lesson 5.

| Phần | Làm ở đâu | Hạn nộp |
|---|---|---|
| Review bài nộp | In class | Trong buổi học |
| 1. Build Insight Hub | In class | Trong buổi học |
| 2. Hoàn thiện hub | Homework | Trước Lesson 7 |

## Trước khi bắt đầu

- Mang theo insight đã kiểm tra và opportunity từ Lesson 5. Insight nào chưa qua Challenge thì chưa đưa vào hub.
- Mở sẵn công cụ AI và bộ rule mẫu ([insight-hub-rules.md](../../../assets/starter-files/course-case/insight-hub-rules.md)). Công cụ dựng trang là do bạn chọn.
- **AI chỉ thấy dữ liệu đã ẩn danh.**

## Việc cần làm

Cách làm và cách sắp xếp file là do bạn chọn.

### 1. Build Insight Hub (In class)

Làm một mình trong 30 phút, gồm hai bước. Cuối buổi vài bạn demo cho cả lớp.

**Bước 1. Make insights ready to use**

- Chọn các insight đã qua Challenge. Insight chưa qua thì để ngoài.
- Mỗi insight là một card có ID, nguồn kèm mã quote, mức mạnh, tag và dòng "nguồn này không cho biết".
- Lưu một checkpoint trước khi AI chạy.

**Bước 2. Build Insight Hub**

- Sửa bộ rule mẫu cho hợp team: giống card cũ thì gộp nguồn, insight mới thì thêm card, mâu thuẫn hoặc không chắc thì dừng và báo bạn. Gộp là gộp nguồn, không gộp lời và không xoá ý kiến trái chiều.
- Cho AI chạy theo rule và ghi log mỗi insight một dòng. Dòng nào AI dừng lại thì bạn quyết.
- Dựng trang có ô tìm theo ID và từ khoá, bộ lọc theo loại card, tag, mức mạnh, và liên kết giữa các card. Thêm opportunity và gắn với insight của nó.
- Tự kiểm: tìm cùng một insight theo ID, theo từ khoá và theo bộ lọc.

### 2. Hoàn thiện hub (Homework, sau buổi)

- Thêm các insight còn lại và quyết nốt các dòng log còn dang dở, rồi nhờ một người khác tìm một insight mà không hướng dẫn họ. Họ tìm không ra thì sửa tên, tag hoặc bộ lọc.

## Ví dụ tham khảo

Dùng, đổi hoặc bỏ. Travel Buddy là project mẫu, một phần dữ liệu là mô phỏng.

| Bạn đang cần | Xem |
|---|---|
| Insight có dẫn chứng | [Insight file mẫu](../../../assets/starter-files/course-case/insight-file-example.md) |
| Bộ rule dựng hub | [Bộ rule mẫu](../../../assets/starter-files/course-case/insight-hub-rules.md) |
| Hub | [Hub của Travel Buddy](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/) |

## Tự kiểm trước khi nộp

- [ ] Người trong team tự tìm được insight trên hub.
- [ ] Mỗi card dẫn về insight ID và mã quote.
- [ ] Log có một dòng cho mỗi insight, và mọi dòng AI dừng lại đều do bạn quyết.
- [ ] Ý kiến trái chiều vẫn còn trên card, không bị gộp mất.

## Troubleshooting

- **AI bịa source ID hoặc quote:** bỏ card đó khỏi hub, đừng sửa cho khớp.
- **AI gộp lời hai insight:** hoàn tác về checkpoint và nhắc lại dòng "không gộp lời" trong rule.
- **Hết giờ trước khi xong trang:** ghi dòng chưa quyết vào log và làm tiếp ở nhà.

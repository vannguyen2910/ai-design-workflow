---
title: "Build Your Maps and Insight Hub"
summary: "Dựng persona, journey map và opportunity map trên lớp, rồi dựng insight hub ở nhà."
type: practice
program: ai-design-workflow
lesson: insight-hub
draft: true
---

## Bạn sẽ có gì

- Persona, journey map và opportunity map dựng từ chính insight của bạn (In class)
- Một insight hub để cả team tự tìm insight, kèm log ghi AI đã làm gì với từng insight (Homework)

Đầu buổi chúng ta chữa bài về nhà bạn làm ở Lesson 5.

| Phần | Làm ở đâu | Hạn nộp |
|---|---|---|
| Review bài nộp | In class | Trong buổi học |
| 1. Persona, journey map, opportunity map | In class | Trong buổi học |
| 2. Build Insight Hub | Homework | 20:00 thứ 3 29/12 |

## Trước khi bắt đầu

- Mang theo các file insight và research report từ Lesson 5. Insight nào chưa qua Challenge thì chưa đưa vào hub.
- Mở sẵn công cụ AI và bộ rule mẫu ([insight-hub-rules.md](../../../assets/starter-files/course-case/insight-hub-rules.md)). Công cụ dựng trang là do bạn chọn.
- **AI chỉ thấy dữ liệu đã ẩn danh.**

## Việc cần làm

Cách làm và cách sắp xếp file là do bạn chọn.

### 1. Persona, journey map, opportunity map (In class)

Làm lần lượt, vì map sau dùng lại map trước. Dòng nào chưa có insight thì ghi "assumption". Không kịp cả ba thì ưu tiên opportunity map, vì Lesson 7 bắt đầu từ map này.

**Nội dung của từng map**

- **Persona:** group insight theo hành vi, rồi chọn một user profile để phát triển.
- **Journey map:** chọn một tình huống của persona và liệt kê các bước họ đi qua. Mỗi bước ghi hành động, cảm xúc và pain point, kèm insight ID.
- **Opportunity map:** bắt đầu từ một goal, rồi chuyển các pain point trong journey map thành opportunity, kèm insight ID. Opportunity là nhu cầu của người dùng, chưa phải tính năng.

**Với mỗi map**

- Soạn nháp trong một file markdown.
- Tìm một template bạn thích trên Google và chụp màn hình lại. Đưa ảnh đó cùng file markdown cho AI để dựng trang HTML.
- Đối chiếu trang với file markdown: AI không thêm gì, không làm rơi gì, insight ID vẫn còn.
- Push lên hub của bạn, rồi dán ảnh chụp màn hình vào frame trên board chung.

Prompt mẫu để dựng trang:

```text
Build an HTML page from the attached Markdown file.
Follow the layout of the attached template screenshot.
Use only the content in the Markdown file. Do not add or invent anything.
If the template has a section with no matching content, leave it out and tell me.
Keep every insight ID visible.
```

### 2. Build Insight Hub (Homework, sau buổi)

**Bước 1. Make insights ready to use**

- Chọn các insight đã qua Challenge. Insight chưa qua thì để ngoài.
- Mỗi insight là một file có ID, nguồn kèm mã quote, mức mạnh, tag và dòng "nguồn này không cho biết".
- Lưu một checkpoint trước khi AI chạy.

**Bước 2. Build Insight Hub**

- Sửa bộ rule mẫu cho hợp team: giống insight cũ thì gộp nguồn, chưa có thì thêm insight mới, mâu thuẫn hoặc không chắc thì dừng và báo bạn. Gộp là gộp nguồn, không gộp lời và không xoá ý kiến trái chiều.
- Cho AI chạy theo rule và ghi log mỗi insight một dòng. Dòng nào AI dừng lại thì bạn quyết.
- Dựng trang có ô tìm theo ID và từ khoá, bộ lọc theo loại, tag, mức mạnh, và liên kết giữa các mục. Thêm opportunity từ map làm trên lớp và gắn với insight của nó.
- Tự kiểm: tìm cùng một insight theo ID, theo từ khoá và theo bộ lọc.
- Nhờ một người khác tìm một insight mà không hướng dẫn họ. Họ tìm không ra thì sửa tên, tag hoặc bộ lọc.

## Ví dụ tham khảo

Dùng, đổi hoặc bỏ. Travel Buddy là project mẫu, một phần dữ liệu là mô phỏng.

| Bạn đang cần | Xem |
|---|---|
| Insight có dẫn chứng | [Insight file mẫu](../../../assets/starter-files/course-case/insight-file-example.md) |
| Persona | [Persona của Travel Buddy](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/work/personas.md) |
| Journey map | [Trang journey map](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/journey-map-diagram/journey-map.html) |
| Opportunity map | [Trang opportunity map](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/opportunity-mapping-diagram/opportunity-map.html) |
| Bộ rule dựng hub | [Bộ rule mẫu](../../../assets/starter-files/course-case/insight-hub-rules.md) |
| Hub | [Hub của Travel Buddy](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/) |

## Tự kiểm trước khi nộp

- [ ] Mỗi dòng trong ba map dẫn về insight ID, hoặc ghi "assumption".
- [ ] Người trong team tự tìm được insight trên hub.
- [ ] Mỗi insight có ID và dẫn về được mã quote.
- [ ] Log có một dòng cho mỗi insight, và mọi dòng AI dừng lại đều do bạn quyết.
- [ ] Ý kiến trái chiều vẫn còn trên insight, không bị gộp mất.

## Troubleshooting

- **AI bịa source ID hoặc quote:** bỏ insight đó khỏi hub, đừng sửa cho khớp.
- **AI gộp lời hai insight:** hoàn tác về checkpoint và nhắc lại dòng "không gộp lời" trong rule.
- **AI tự điền thông tin vào ô trống của template:** bỏ ô đó đi, hoặc ghi "assumption".
- **Hết giờ trước khi xong ba map:** làm xong opportunity map trước, hai map còn lại làm tiếp ở nhà.

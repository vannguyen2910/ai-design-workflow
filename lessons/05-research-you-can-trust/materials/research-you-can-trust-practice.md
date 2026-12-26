---
title: "From Transcript to Opportunity"
summary: "Đi từ transcript đã được clean up đến insight và research report ở nhà, rồi persona, journey map và opportunity map trên lớp."
type: practice
program: ai-design-workflow
lesson: research-you-can-trust
slides: "https://claude.ai/artifact/1YqHKZFxW2hzqxwhzRPap1"
draft: true
---

## Bạn sẽ có gì

- Mỗi insight là một file markdown, gom thành một research report (Homework)
- Persona, journey map và opportunity map dựng từ chính insight của bạn (In class, Lesson 6)

Hai task đầu làm ở nhà. Persona, journey map và opportunity map để bữa sau làm trên lớp. Đầu Lesson 6 chúng ta chữa bài.

| Phần | Làm ở đâu | Hạn nộp |
|---|---|---|
| 1. Insight files | Homework | 20:00 thứ 7 26/12 |
| 2. Research report | Homework | 20:00 thứ 7 26/12 |
| 3. Persona, journey map, opportunity map | In class, Lesson 6 | Trên lớp |

## Trước khi bắt đầu

- Mang theo transcript đã được clean up, scope và research question từ Lesson 3 và 4.
- **AI chỉ thấy dữ liệu đã ẩn danh.**
- Mỗi dòng bạn giữ lại cần dẫn về insight ID. Chưa có thì ghi "assumption".

## Việc cần làm

Cách làm và cách sắp xếp file là do bạn chọn.

### 1. Insight files (Homework)

- Đầu vào là transcript đã được clean up từ Lesson 4 và bộ nguyên tắc.
- Mỗi insight là một file markdown, viết thành insight statement (người dùng cần … để …) và kèm mã quote, ví dụ `I-02`.
- AI soạn, bạn validate. Theme nào chỉ một người nói thì để riêng, không ép. Giữ ý kiến trái chiều cùng trang với insight, và ghi điều dữ liệu không cho biết.

### 2. Research report (Homework)

- Gom các file insight thành một research report cho team Product và Design, mỗi ý dẫn về insight ID: summary of key insights, objectives và methodology, insight list, detailed findings and evidence, recommendations (chỗ đau nhất, opportunity nên cân nhắc, việc cần research thêm), limitations.
- Report này là đầu vào cho phần 3 trên lớp.
- Bạn bấm giờ từng task. Đó là cách bạn tự trả lời câu hỏi AI tiết kiệm bao nhiêu thời gian.

### 3. Persona, journey map, opportunity map (In class, Lesson 6)

- Cùng AI dựng persona, journey map và opportunity map từ insight đã kiểm tra. Mỗi dòng dẫn về insight ID; ô nào chưa có insight thì ghi "assumption".
- Opportunity là khó khăn hoặc nhu cầu của người dùng, chưa phải tính năng.

## Ví dụ tham khảo

Dùng, đổi hoặc bỏ. Travel Buddy là project mẫu, một phần dữ liệu là mô phỏng.

| Bạn đang cần | Xem |
|---|---|
| Synthesis hoàn chỉnh | [Synthesis mẫu](../../../assets/starter-files/course-case/synthesis-example.md) |
| Insight có dẫn chứng | [Insight file mẫu](../../../assets/starter-files/course-case/insight-file-example.md) |
| Synthesis | [Interview synthesis](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/work/user-voice-synthesis.md) |
| Persona | [Persona của Travel Buddy](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/work/personas.md) |
| Journey map | [Trang journey map](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/journey-map-diagram/journey-map.html) |
| Opportunity map | [Trang opportunity map](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/opportunity-mapping-diagram/opportunity-map.html) |
| Kiểm quote và truy vết bằng chương trình | [Kiểm quote](../../../assets/starter-files/course-case/check-synthesis-instruction.md), [kiểm truy vết](../../../assets/starter-files/course-case/check-trace-instruction.md) |
| Skill | [User voice synthesis skill](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/skills/user-voice-synthesis/SKILL.md) |

## Tự kiểm trước khi nộp

- [ ] Insight có ý kiến trái chiều và điều chưa biết.
- [ ] Mỗi ý trong research report dẫn về insight ID.
- [ ] Bạn đã mở mã quote và đọc ngữ cảnh trong transcript.
- [ ] Tắt AI đi, bạn vẫn giải thích được insight.

## Troubleshooting

- **Chưa có transcript:** làm thử với [transcript mẫu](../../../assets/starter-files/course-case/raw/I01.txt) và [bộ insight mẫu](../../../assets/starter-files/course-case/insight-set.md), rồi làm lại với dữ liệu của bạn.
- **AI trích mã quote không tồn tại:** đó là nguồn bịa, bạn bỏ dòng đó.
- **Không làm hết được:** làm insight files trước.

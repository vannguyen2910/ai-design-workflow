---
title: "Explore Ideas"
type: practice
program: ai-design-workflow
duration: "about 3 hours"
date: 2026-11-04
slides: "https://claude.ai/artifact/2zoZFXBkwpb1DKTnGJvWnU"
draft: true
lesson_file: "explore-ideas-lesson.md"
---

> **Draft.** Thời lượng khoảng ba giờ cho bài tập về nhà `[to confirm]`, chưa đo với lớp thật.

## Bạn sẽ có gì

- Opportunity map đã có solution
- Flow narrative (một bảng) cho solution đã chọn
- User flow hoặc process map vẽ từ bảng đó

Làm ở nhà, nộp trước 20:00 thứ 7. Đầu Lesson 8 cả lớp chữa bài, rồi vẽ concept sketch ngay trên lớp từ solution và flow bạn mang tới, nên phần sketch chưa cần làm ở nhà.

| Phần | Làm ở đâu |
|---|---|
| 1. Dựng hướng giải pháp | Homework (trước Lesson 8) |
| 2. Flow narrative, rồi một diagram | Homework (trước Lesson 8) |

## Trước khi bắt đầu

- Mang theo opportunity map và design challenge từ Lesson 5.
- Chỉ đưa AI dữ liệu giả hoặc đã ẩn danh.
- **Bạn nghĩ trước, AI mở rộng sau.** Mỗi bước dùng output của bước trước làm input.

## Việc cần làm

Cách làm và công cụ là do bạn chọn.

### 1. Dựng hướng giải pháp (Homework)

Làm theo đúng thứ tự này, giống trò vẽ nét cong ở đầu buổi: bạn nghĩ trước, rồi mới hỏi AI.

1. Chọn một opportunity có ít solution nhất, hoặc chỗ bạn thấy bí nhất.
2. Tự viết ít nhất ba solution, chưa mở AI.
3. Paste prompt bên dưới kèm map của bạn. AI chỉ ra assumption chung, rồi đưa ba solution đi ngược lại.
4. Ghi rõ solution nào của bạn, solution nào của AI. Solution không dẫn về opportunity thì ghi là hypothesis.
5. Đọc lại cả tree, xem branch nào còn trống, rồi thêm solution cho các opportunity còn lại.
6. Chọn một hướng và ghi lý do.

```text
Here is my map [paste the markdown, one ID per line] and my solutions for [opportunity ID] [paste].

What assumption do my solutions share? Then give me 3 solutions that go against that assumption.

If two solutions work the same way, keep one and replace the other with a different mechanism. Show what you replaced.

Each solution must name the opportunity ID it answers. If it does not fit any ID, mark it hypothesis.
```

### 2. Flow narrative, rồi một diagram (Homework)

Viết bảng trước, vẽ sau. Diagram chỉ vẽ lại những gì đã có trong bảng.

1. Gom walkthrough notes cho solution đã chọn, mỗi note một step. Solution còn mới, chưa có product để đi thử, thì tự viết các step bạn hình dung và ghi "unknown" ở Source.
2. Đi lại sản phẩm một lần nữa, điền chỗ còn thiếu, đánh dấu chỗ bạn không xem được.
3. Paste prompt bên dưới kèm notes để AI soạn bảng. Giữ bản AI viết riêng với bản bạn đã kiểm tra.
4. Đọc lại từng row. Chỗ nào chưa có source thì ghi "unknown" và thêm một câu hỏi cho team.
5. Vẽ **một trong hai** từ bảng đã kiểm tra: user flow nếu bạn cần nhìn các screen, process map nếu có nhiều người hoặc nhiều system cùng tham gia.
6. Đi thử từng branch trên diagram. Thấy thiếu step thì sửa bảng trước, rồi vẽ lại.

```text
Here are my walkthrough notes [paste], one note per step.

Write a flow narrative as a table with the columns: #, Step, Who, What happens, Next step, Planned solution, Source.

At a decision, write one row per outcome, each with its own Next step.

Use only my notes. If a step has no source, write unknown in Source and add a question for the team. Do not invent steps.
```

Không có công cụ AI vẽ được diagram thì nộp bảng cũng được.

## Ví dụ tham khảo

Dùng, đổi hoặc bỏ. Travel Buddy là project mẫu, một phần dữ liệu là mô phỏng.

| Bạn đang cần | Xem |
|---|---|
| Opportunity và solution | [Opportunity map](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/opportunity-mapping-diagram/opportunity-map.html), [solution pool](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/work/original-docs/07_Solution_Pool.md) |
| User flow | [User flow của Travel Buddy](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/work/original-docs/08_E2E_User_Flow.md) |
| Process map | [Trang process map](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/process-map-diagram/process-map.html), [bài làm mẫu](../../../docs/research/examples/user-flow-process-map/README.md) |

## Tự kiểm trước khi nộp

- [ ] Mỗi solution dẫn về opportunity hoặc ghi hypothesis.
- [ ] Bạn viết solution của mình trước khi hỏi AI.
- [ ] Flow narrative viết cho đúng solution đã chọn, mỗi step một row.
- [ ] Step nào chưa có source đều đã ghi "unknown".
- [ ] Mỗi step trên diagram đều có row trong bảng.

## Troubleshooting

- **Chưa có opportunity map:** làm thử với [project Delivery App](../../../assets/starter-files/course-case/case-card.md).
- **Bí ý tưởng:** nhờ AI chỉ ra assumption chung của các solution, rồi đề xuất hướng đi ngược lại.
- **Không làm hết được:** làm solution và flow narrative cho một hướng trước, diagram vẽ sau.

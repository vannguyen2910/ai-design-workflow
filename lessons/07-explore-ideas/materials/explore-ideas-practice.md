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
- User flow hoặc process map cho hướng đã chọn, và concept sketch cho hai solution

Làm ở nhà, nộp trước 20:00 thứ 7. Đầu Lesson 8 cả lớp chữa bài.

| Phần | Làm ở đâu |
|---|---|
| 1. Dựng hướng giải pháp | Homework (trước Lesson 8) |
| 2. User flow, process map | Homework (trước Lesson 8) |
| 3. Concept sketch | Homework (trước Lesson 8) |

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

### 2. User flow, process map (Homework)

- Dựng user flow hoặc process map theo solution đã chọn.
- Chỗ chưa có nguồn thì ghi "unknown".

### 3. Concept sketch (Homework)

- Vẽ concept sketch cho hai solution trên giấy, từ một khoảnh khắc trong flow. Hai concept nên khác nhau về assumption.
- Mang hai sketch đến Lesson 8.

## Ví dụ tham khảo

Dùng, đổi hoặc bỏ. Travel Buddy là project mẫu, một phần dữ liệu là mô phỏng.

| Bạn đang cần | Xem |
|---|---|
| Opportunity và solution | [Opportunity map](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/opportunity-mapping/opportunity-map.html), [solution pool](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/work/original-docs/07_Solution_Pool.md) |
| User flow | [User flow của Travel Buddy](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/work/original-docs/08_E2E_User_Flow.md) |
| Process map | [Trang process map](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/process-map-diagram/process-map.html), [bài làm mẫu](../../../docs/research/examples/user-flow-process-map/README.md) |

## Tự kiểm trước khi nộp

- [ ] Mỗi solution dẫn về opportunity hoặc ghi hypothesis.
- [ ] Bạn viết solution của mình trước khi hỏi AI.
- [ ] User flow hoặc process map khớp với solution đã chọn.
- [ ] Concept sketch có đủ cho hai solution, và người chưa nghe giải thích đọc được.

## Troubleshooting

- **Chưa có opportunity map:** làm thử với [project Delivery App](../../../assets/starter-files/course-case/case-card.md).
- **Bí ý tưởng:** nhờ AI chỉ ra assumption chung của các solution, rồi đề xuất hướng đi ngược lại.
- **Không làm hết được:** làm solution và sketch cho một hướng trước.

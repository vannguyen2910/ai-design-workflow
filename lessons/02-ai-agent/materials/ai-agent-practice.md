---
title: "Skill, Agent and Hub"
summary: "Cùng lớp dựng một đội AI, tạo skill và agent cho một vai rồi push lên repo của mình. Sau buổi, lọc lại hub, viết rules về data safety và tìm skill nên đóng gói."
type: practice
program: ai-design-workflow
lesson: ai-agent
duration: "Khoảng 2 giờ (ước lượng, chưa đo)"
draft: true
---

## Bạn sẽ có gì

- Một agent và các skill của nó, đã chạy thử và đã push lên repo của bạn
- Hub đã lọc, data rules đã thử, và danh sách skill nên đóng gói

Trên lớp, cả lớp brainstorm agent và skill trên board Figma, mỗi bạn dựng một agent rồi push lên repo của mình. Sau buổi, bạn lọc lại hub, viết rules về data safety và tìm skill nên đóng gói.

| Phần | Làm ở đâu |
|---|---|
| 1. Brainstorm agent cho từng milestone | In class |
| 2. Brainstorm skill cho mỗi agent | In class |
| 3. Dựng skill cho agent bạn chọn | In class |
| 4. Dựng agent | In class |
| 5. Push lên repo và hub của bạn | In class |
| 6. Lọc lại hub | Homework, sau buổi |
| 7. Viết rules về data safety | Homework, sau buổi |
| 8. Hỏi AI skill nào đóng gói được | Homework, sau buổi |

## Trước khi bắt đầu

- Mang theo project folder và trang live từ Lesson 1.
- Mở được [board Figma của lớp](https://www.figma.com/board/Mm9vghSGlC2a7a8OJmoeOV/Batch-1---AI-Design-Workflow?node-id=0-1&t=OGOInPWCINOjQtbF-1).
- **Chỉ dùng dữ liệu giả hoặc đã ẩn danh.** Ẩn danh ngay trên máy, rồi mới đưa cho AI. P1, P2 chưa phải là ẩn danh hoàn toàn: bỏ cả vai trò, tuổi và nơi ở nếu chúng đủ để nhận ra người đó.

## Việc cần làm

Cách sắp xếp folder và cách làm việc với AI là do bạn chọn.

### 1. Brainstorm agent cho từng milestone (In class)

- Trên board Figma, mỗi giai đoạn Discover, Define, Develop, Deliver có vài milestone.
- Cả lớp dán sticky note: milestone nào cần agent nào hỗ trợ. Mỗi agent một vai, một input và một output.

### 2. Brainstorm skill cho mỗi agent (In class)

- Với mỗi agent đã chốt, list những skill nó cần. Mỗi skill là cách làm một loại việc, ví dụ user research hay user flow.

### 3. Dựng skill cho agent bạn chọn (In class)

- Pick một agent trên board. Chọn skill mà bạn đã từng làm tay, để biết thế nào là kết quả đúng.
- Nhờ AI viết từng `SKILL.md`: tên, khi nào dùng, các bước và một ví dụ đầu ra. Bạn đọc lại.
- Chạy thử trên một việc mới, so với kết quả làm tay, rồi sửa chỗ lệch.

### 4. Dựng agent (In class)

- Nhờ AI viết agent thành một file markdown (ví dụ `agents/ui-ux-designer.md`): vai, skill, các bước và nơi ghi kết quả. Bạn đọc lại. Đây chỉ là ví dụ: bạn nào là PO hay PM thì chọn vai và việc lặp lại của chính mình.
- Mở session mới, gọi agent, chạy thử và lưu kết quả vào file `.md`. Đối chiếu với nguồn rồi chỉnh file agent.

### 5. Push lên repo và hub của bạn (In class)

- Thêm skill và agent vào project folder, rồi commit và push lên repo của bạn.
- Trang hub là công khai, nên file skill và agent chỉ ghi cách làm, không có dữ liệu thật của project.
- Cuối buổi, mentor lấy vài agent các bạn vừa push để demo một full flow.

### 6. Lọc lại hub (Homework, sau buổi)

- Mở trang hub như người xem lần đầu. Trang nào không giúp họ hiểu product thì bỏ khỏi hub.
- Giữ lại những gì trả lời được các câu: product dành cho ai, đang giải vấn đề gì, đã biết gì, đã quyết gì, còn chưa rõ gì.
- Nhờ AI đề xuất danh sách giữ và bỏ, kèm lý do. Bạn là người quyết.

> Bỏ khỏi trang hub không làm file thành private. Repo public thì ai cũng mở được mọi file trong đó, và trang live có thể mở cả file không gắn link trên hub, kể cả khi repo để private. File không được công khai thì để ngoài repo.

### 7. Viết rules về data safety (Homework, sau buổi)

- Bổ sung data rules đã viết ở bài practice của Lesson 1: cái gì không được đưa cho AI, không được vào repo, không được lên hub.
- Thêm bước kiểm trước khi push: AI liệt kê các file sắp đưa lên và chờ bạn đồng ý.
- Ghi việc cần làm khi lỡ đưa lên: dừng lại và báo mentor. Nếu là mật khẩu hoặc API key thì thu hồi hoặc đổi ngay. Xoá file ở commit sau chưa đủ, vì lịch sử vẫn giữ bản cũ.
- Ghi vào `AGENTS.md`, rồi thử bằng dữ liệu giả: bảo AI làm một việc bị cấm và xem nó có dừng không. Rules chỉ là lời dặn, nên bạn vẫn tự kiểm.

### 8. Hỏi AI skill nào đóng gói được (Homework, sau buổi)

- Nhờ AI đọc project folder và những việc bạn đã làm, rồi đề xuất các skill có thể đóng gói.
- Mỗi đề xuất ghi tên, khi nào dùng, input, output, và nó dựa trên việc nào bạn đã làm thật.

## Ví dụ tham khảo

Đây là những thứ mentor đã dựng sẵn. Bạn dùng, đổi hoặc bỏ.

| Bạn đang cần | Xem |
|---|---|
| Output có thể trông ra sao | [Whiteboard heuristic evaluation](https://vannguyen2910.github.io/ai-design-workflow-template/project/food-deliver-app-public/work/heuristic-evaluation/heuristic-whiteboard.html), [prototype Travel Buddy](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/final-prototype/travel-buddy-final-prototype.html) |

## Tự kiểm trước khi nộp

- [ ] Skill và agent đã chạy thử, và bạn đã đối chiếu kết quả với nguồn.
- [ ] Skill và agent của bạn đã được push lên repo của bạn.
- [ ] Bạn đã thử rules bằng một yêu cầu bị cấm.
- [ ] Mỗi skill đề xuất chỉ ra được một việc bạn đã làm thật.

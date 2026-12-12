---
title: "Skill, Agent and Hub"
summary: "Dựng project folder và bật trang live trước buổi, rồi cùng lớp dựng một đội AI, tạo skill và agent cho một vai và push lên repo của mình. Sau buổi, lọc lại hub, viết rules về data safety và tìm skill nên đóng gói."
type: practice
program: ai-design-workflow
lesson: design-process-with-ai
duration: "Khoảng 4 giờ (ước lượng, chưa đo)"
draft: true
---

<video controls preload="none" playsinline poster="/ai-design-workflow/videos/lesson-1-homework.jpg" src="/ai-design-workflow/videos/lesson-1-homework.mp4" style="width:100%;height:auto;aspect-ratio:16/9;border-radius:12px"></video>

Video dài 3 phút rưỡi, hướng dẫn phần Homework: dựng project folder, push lên Git và bật trang live. Video có caption tiếng Anh, không có giọng nói. AI đề xuất cấu trúc folder, nên tên folder của bạn có thể khác trong video.

## Bạn sẽ có gì

- Project folder trên máy, đủ context
- GitHub repo của folder đó
- Một agent và các skill của nó, đã chạy thử và đã push lên repo của bạn
- Một trang live, link hub đã share trong chat
- Hub đã lọc, data rules đã thử, và danh sách skill nên đóng gói

Trước buổi 2 (hạn 20:00 thứ 7), bạn dựng folder, push lên Git và bật trang live. Trên lớp, cả lớp brainstorm agent và skill trên board Figma, mỗi bạn dựng một agent rồi push lên repo của mình. Sau buổi, bạn lọc lại hub, viết rules về data safety và tìm skill nên đóng gói.

| Phần | Làm ở đâu |
|---|---|
| 1. Dựng project folder | Homework |
| 2. Push project folder lên Git và bật trang live | Homework |
| 3. Brainstorm agent cho từng milestone | In class |
| 4. Brainstorm skill cho mỗi agent | In class |
| 5. Dựng skill cho agent bạn chọn | In class |
| 6. Dựng agent | In class |
| 7. Push lên repo và hub của bạn | In class |
| 8. Lọc lại hub | Homework, sau buổi |
| 9. Viết rules về data safety | Homework, sau buổi |
| 10. Hỏi AI skill nào đóng gói được | Homework, sau buổi |

## Trước khi bắt đầu

- Đọc [project brief](../../../course/project/brief.md) và [project context](../../../course/project/context.md).
- Mở được [board Figma của lớp](https://www.figma.com/board/Mm9vghSGlC2a7a8OJmoeOV/Batch-1---AI-Design-Workflow?node-id=0-1&t=OGOInPWCINOjQtbF-1).
- Chuẩn bị tài khoản GitHub, [GitHub Desktop](https://desktop.github.com) và một AI coding tool.
- **Chỉ dùng dữ liệu giả hoặc đã ẩn danh.** Ẩn danh ngay trên máy, rồi mới đưa cho AI. P1, P2 chưa phải là ẩn danh hoàn toàn: bỏ cả vai trò, tuổi và nơi ở nếu chúng đủ để nhận ra người đó.

## Việc cần làm

Cách sắp xếp folder và cách làm việc với AI là do bạn chọn.

### 1. Dựng project folder (Homework)

- Tạo folder trên máy. Tránh folder đang đồng bộ cloud, vì file dễ hỏng khi AI đang ghi.
- Viết **data rules** trước tiên: được đưa gì cho AI, không đưa gì.
- Viết **product context**: ai dùng, trong tình huống nào, bạn muốn giải điều gì. Chỗ chưa biết thì ghi "chưa biết".
- Cùng AI soạn **README** và **rules cho AI** (ví dụ `AGENTS.md`), thêm skill nếu cần. Bạn đọc lại và sửa trước khi giữ.
- Trang trí **hub** của bạn (`index.html`) cho đẹp.

### 2. Push project folder lên Git và bật trang live (Homework)

- Tạo repository, rồi push folder lên.
- Bật GitHub Pages và mở link trong cửa sổ ẩn danh.
- Share link hub trong chat.

> Trang live là công khai, ai có link cũng mở được. Trước khi push, bạn đọc lại danh sách file. Nếu không muốn công khai thì báo mentor và đừng push.

### 3. Brainstorm agent cho từng milestone (In class)

- Trên board Figma, mỗi giai đoạn Discover, Define, Develop, Deliver có vài milestone.
- Cả lớp dán sticky note: milestone nào cần agent nào hỗ trợ. Mỗi agent một vai, một input và một output.

### 4. Brainstorm skill cho mỗi agent (In class)

- Với mỗi agent đã chốt, list những skill nó cần. Mỗi skill là cách làm một loại việc, ví dụ user research hay user flow.

### 5. Dựng skill cho agent bạn chọn (In class)

- Pick một agent trên board. Chọn skill mà bạn đã từng làm tay, để biết thế nào là kết quả đúng.
- Nhờ AI viết từng `SKILL.md`: tên, khi nào dùng, các bước và một ví dụ đầu ra. Bạn đọc lại.
- Chạy thử trên một việc mới, so với kết quả làm tay, rồi sửa chỗ lệch.

### 6. Dựng agent (In class)

- Nhờ AI viết agent thành một file markdown (ví dụ `agents/ui-ux-designer.md`): vai, skill, các bước và nơi ghi kết quả. Bạn đọc lại. Đây chỉ là ví dụ: bạn nào là PO hay PM thì chọn vai và việc lặp lại của chính mình.
- Mở session mới, gọi agent, chạy thử và lưu kết quả vào file `.md`. Đối chiếu với nguồn rồi chỉnh file agent.

### 7. Push lên repo và hub của bạn (In class)

- Thêm skill và agent vào project folder, rồi commit và push lên repo của bạn.
- Trang hub là công khai, nên file skill và agent chỉ ghi cách làm, không có dữ liệu thật của project.
- Cuối buổi, mentor lấy vài agent các bạn vừa push để demo một full flow.

### 8. Lọc lại hub (Homework, sau buổi)

- Mở trang hub như người xem lần đầu. Trang nào không giúp họ hiểu product thì bỏ khỏi hub.
- Giữ lại những gì trả lời được các câu: product dành cho ai, đang giải vấn đề gì, đã biết gì, đã quyết gì, còn chưa rõ gì.
- Nhờ AI đề xuất danh sách giữ và bỏ, kèm lý do. Bạn là người quyết.

> Bỏ khỏi trang hub không làm file thành private. Repo public thì ai cũng mở được mọi file trong đó, và trang live có thể mở cả file không gắn link trên hub, kể cả khi repo để private. File không được công khai thì để ngoài repo.

### 9. Viết rules về data safety (Homework, sau buổi)

- Bổ sung data rules đã viết ở mục 1: cái gì không được đưa cho AI, không được vào repo, không được lên hub.
- Thêm bước kiểm trước khi push: AI liệt kê các file sắp đưa lên và chờ bạn đồng ý.
- Ghi việc cần làm khi lỡ đưa lên: dừng lại và báo mentor. Nếu là mật khẩu hoặc API key thì thu hồi hoặc đổi ngay. Xoá file ở commit sau chưa đủ, vì lịch sử vẫn giữ bản cũ.
- Ghi vào `AGENTS.md`, rồi thử bằng dữ liệu giả: bảo AI làm một việc bị cấm và xem nó có dừng không. Rules chỉ là lời dặn, nên bạn vẫn tự kiểm.

### 10. Hỏi AI skill nào đóng gói được (Homework, sau buổi)

- Nhờ AI đọc project folder và những việc bạn đã làm, rồi đề xuất các skill có thể đóng gói.
- Mỗi đề xuất ghi tên, khi nào dùng, input, output, và nó dựa trên việc nào bạn đã làm thật.
- Chọn một skill đáng dựng trước và ghi lý do. Chưa cần dựng.

## Ví dụ tham khảo

Đây là những thứ mentor đã dựng sẵn. Bạn dùng, đổi hoặc bỏ.

| Bạn đang cần | Xem |
|---|---|
| Folder trống để bắt đầu | [Project template](https://github.com/vannguyen2910/ai-design-workflow-template/tree/main/toolkit/project-template) |
| Một project folder đã làm | [Delivery App](https://github.com/vannguyen2910/ai-design-workflow-template/tree/main/project/food-deliver-app-public) |
| Data rules | [data-rules.md](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/food-deliver-app-public/context/data-rules.md) |
| Product context | [product-and-users.md](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/food-deliver-app-public/context/product-and-users.md) |
| README | [README.md](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/food-deliver-app-public/README.md) |
| Rules cho AI (bản đầy đủ, bản của bạn có thể ngắn hơn nhiều) | [AGENTS.md](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/food-deliver-app-public/AGENTS.md) |
| Trang live | [Hub của Delivery App](https://vannguyen2910.github.io/ai-design-workflow-template/project/food-deliver-app-public/) |
| Cách dùng GitHub | [Getting started](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/toolkit/guides/01-getting-started.md), [GitHub và cách share](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/toolkit/guides/02-github-sharing-and-obsidian.md) |
| Output có thể trông ra sao | [Whiteboard heuristic evaluation](https://vannguyen2910.github.io/ai-design-workflow-template/project/food-deliver-app-public/work/heuristic-evaluation/heuristic-whiteboard.html), [prototype Travel Buddy](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/final-prototype/travel-buddy-final-prototype.html) |

## Tự kiểm trước khi nộp

- [ ] Data rules viết bằng lời của bạn, trước khi đưa tài liệu cho AI.
- [ ] Người ngoài đọc product context là hình dung được người dùng.
- [ ] Bạn đã đối chiếu từng dòng README với folder.
- [ ] Điều chưa biết đã được ghi thành câu hỏi còn mở.
- [ ] Skill và agent đã chạy thử, và bạn đã đối chiếu kết quả với nguồn.
- [ ] Skill và agent của bạn đã được push lên repo của bạn.
- [ ] Trang live mở được trên browser và chỉ có dữ liệu giả.
- [ ] Mở chat mới, đưa folder vào, AI nói đúng về project.
- [ ] Người lạ mở hub là hiểu product đang giải vấn đề gì.
- [ ] Bạn đã thử rules bằng một yêu cầu bị cấm.
- [ ] Mỗi skill đề xuất chỉ ra được một việc bạn đã làm thật.

## Troubleshooting

- **Chưa biết viết gì ở product context:** viết điều bạn đang biết và đánh dấu chỗ đang đoán. Lesson 2 sẽ giúp bạn kiểm lại.
- **Trang live báo 404:** đợi vài phút, rồi kiểm lại **Settings → Pages**.

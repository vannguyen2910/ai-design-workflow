---
title: "Playback · Week 2"
description: "Video, slides và ghi chú sau buổi học Week 2, Batch 1."
video: "https://youtu.be/4bs-QeplM_A"
video-session-2: "https://youtu.be/Ptv7kbO5PaE"
slides: "https://claude.ai/artifact/5imC8V6rhuh6XrztMw32F6"
---

## Ghi chú sau buổi học

Câu hỏi trong buổi học nằm ở tab **Q&A**.

### Buổi này học gì

**Context library**

- Thiếu context thì AI tự lấp chỗ trống bằng thông tin bịa (hallucination). Context library là thư viện context để AI và team bắt đầu từ những gì đã biết.
- Bắt đầu từ những gì team đang có: PRD và planning, support ticket và chat, review trên app store, research cũ, analytics, meeting note.
- Library dùng để hỏi trước khi gặp stakeholder, để kiểm tra nguồn của câu trả lời và decision, và để dùng lại ở các bước sau.
- Cách dựng: chuyển file sang markdown, ẩn danh trước, thêm metadata (tiêu đề, ngày, owner), chia folder theo loại nguồn, mỗi ticket một file.
- Context library dành cho AI và không public. Hub chỉ đưa lên những gì stakeholder cần để ra decision.
- Project mới chưa có gì thì viết ra điều team đang tin, làm desk research từ nguồn công khai (đối thủ, review, report ngành), rồi mới đi hỏi stakeholder.

**Break the brief**

- Brief là điểm bắt đầu, không phải single source of truth. Trước khi trả lời timeline, xem team đã hiểu problem chưa, đã có baseline và metric chưa, và scope lớn hay nhỏ.
- Brief hay thiếu baseline, limitation, timeline, và nhất là ai là người quyết định. Chỗ thiếu thì hỏi người thật, đừng để AI trả lời thay stakeholder.
- Assumption là điều chúng ta tin là đúng nhưng chưa có bằng chứng. Lời sếp nói trong meeting cũng có thể chỉ là assumption.
- Có bốn loại assumption: user, problem, solution và business. Assumption về problem nguy hiểm nhất.
- Một brief có thể có 30 đến 40 assumption, không validate hết cùng lúc được. Test trước những cái impact cao mà evidence còn yếu.
- Nhờ AI liệt kê assumption từ phần liên quan trong context library (đừng đưa cả library), đối chiếu với research cũ, rồi bạn kiểm tra lại.
- Assumption là điều chúng ta tin, còn research question là điều chúng ta muốn tìm hiểu. Viết câu hỏi mở, không viết câu yes/no hay câu hỏi về sở thích.
- Đánh mã cho assumption và research question (A1, R1) để nối các phần với nhau.

**Research plan**

- Mỗi research question chọn một cách trả lời phù hợp: phỏng vấn, analytics, survey hay desk research. Phỏng vấn không phải lúc nào cũng là cách tốt nhất.
- Đưa cho AI context, scope và timeline. Plan cho sáu tháng sẽ khác plan cho hai tuần.

**Understand our users**

- Đi từ assumption sang research question, rồi mới đến interview question.
- Không hỏi thẳng research question với user, vì câu hỏi quá trừu tượng. Hãy hỏi về lần gần nhất họ làm việc đó.
- AI soạn nháp interview plan, bạn quyết định giữ hay cắt câu nào. Script giúp bạn hỏi đủ câu và nhắc xin consent, bật ghi âm.
- Có recording và transcript thì không cần thêm người ghi chép trong buổi phỏng vấn.
- Xin consent, kể cả việc dùng AI xử lý dữ liệu. Ẩn danh thành P1, P2 trước khi đưa cho AI, và để bản có tên thật ngoài project.
- Không dùng AI đóng vai user. AI chỉ học từ research có sẵn nên cho ra insight trung bình, không tìm được insight riêng của sản phẩm.

### Homework

Làm trước 20:00 thứ Bảy 19/12:

1. **Context library:** làm desk research (nguồn công khai, competitor analysis nếu cần), rồi bổ sung tài liệu vào context library.
2. **Break the brief:** chuẩn bị scope, assumption map và research question.
3. **Research plan:** lập research plan.
4. **User interview:** chuẩn bị interview plan, phỏng vấn ít nhất một người (xin phép ghi âm để có transcript). Làm sạch transcript là tuỳ chọn.

Chưa tìm được user thì bạn có thể bắt cặp với một bạn cùng lớp để phỏng vấn nhau. Bản đã xong thì đưa lên hub. Đề bài đầy đủ nằm ở [trang Thực hành](/ai-design-workflow/lessons/discover-the-problem/practice/).

### Link trong buổi học

- [Slides Lesson 3 trên hub](/ai-design-workflow/lessons/discover-the-problem/slides/)

### Buổi tới

Chủ nhật 20/12 là Lesson 4. Chúng ta ẩn danh và làm sạch transcript với AI, kiểm tra bằng chương trình, rồi đặt design principles cho AI.

Hai tuần tới, buổi thứ Năm dời sang thứ Tư vì trùng ngày lễ: thứ Tư 23/12 thay cho thứ Năm 24/12, thứ Tư 30/12 thay cho thứ Năm 31/12. Chủ nhật 3/1 vẫn học như lịch.

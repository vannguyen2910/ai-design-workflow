---
title: "Playback · Week 2"
description: "Video, slides và ghi chú sau buổi học Week 2, Batch 1."
video: "https://youtu.be/4bs-QeplM_A"
video-session-2: "https://youtu.be/SrEvg9SEoUo"
slides: "https://claude.ai/artifact/5imC8V6rhuh6XrztMw32F6"
---

## Ghi chú sau buổi học

Câu hỏi trong buổi học nằm ở tab **Q&A**.

### Lesson 3 · Thứ Năm 17/12

#### Buổi này học gì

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

#### Homework

Làm trước 20:00 thứ Bảy 19/12:

1. **Context library:** làm desk research (nguồn công khai, competitor analysis nếu cần), rồi bổ sung tài liệu vào context library.
2. **Break the brief:** chuẩn bị scope, assumption map và research question.
3. **Research plan:** lập research plan.
4. **User interview:** chuẩn bị interview plan, phỏng vấn ít nhất một người (xin phép ghi âm để có transcript). Làm sạch transcript là tuỳ chọn.

Chưa tìm được user thì bạn có thể bắt cặp với một bạn cùng lớp để phỏng vấn nhau. Bản đã xong thì đưa lên hub. Đề bài đầy đủ nằm ở [trang Thực hành](/ai-design-workflow/lessons/discover-the-problem/practice/).

#### Link trong buổi học

- [Slides Lesson 3 trên hub](/ai-design-workflow/lessons/discover-the-problem/slides/)

#### Buổi tới

Chủ nhật 20/12 là Lesson 4. Chúng ta ẩn danh và làm sạch transcript với AI, kiểm tra bằng chương trình, rồi đặt design principles cho AI.

Hai tuần tới, buổi thứ Năm dời sang thứ Tư vì trùng ngày lễ: thứ Tư 23/12 thay cho thứ Năm 24/12, thứ Tư 30/12 thay cho thứ Năm 31/12. Chủ nhật 3/1 vẫn học như lịch.

### Lesson 4 · Chủ nhật 20/12

#### Buổi này học gì

**Xem lại bài Lesson 3**

- Evidence từ desk research chỉ ở mức 2 hoặc 3. Có thêm user interview thì evidence lên mức 4 hoặc 5.
- Research question chính nên bao quát, ví dụ "Who fronts the money?", rồi tách thành các câu hỏi nhỏ dạng câu hỏi mở. Một câu bao quát cover được nhiều assumption hơn.
- Làm research xong, quay lại research question để xem đã trả lời được chưa, đừng đi thẳng sang define.
- Folder nên sắp theo cách bạn đi từ research tới deliver. Folder mẫu chia theo tuần chỉ vì khoá đang dạy theo tuần.
- Assumption và research plan có thể đưa lên hub cho stakeholder xem. Meeting note thì để trong context library.

**Làm chung trên một repo**

- Mỗi người clone repo của lớp một lần, đưa transcript vào `raw/transcripts/`, commit rồi push lên branch riêng.
- Push xong thì mở pull request. Mentor review rồi merge vào main, những người khác pull về để có transcript của cả lớp.
- Trước khi sửa gì, pull bản mới nhất về để tránh conflict. Làm việc mới thì mở branch mới.
- Trên Windows, nếu clone báo lỗi thì tạo sẵn folder ở chỗ bạn muốn, rồi bảo AI clone vào folder đó.

**Ingest data**

- Có recording thì ẩn danh tên người tham gia và thông tin nhạy cảm trước, rồi mới nhờ AI làm sạch: bỏ chữ đệm, bỏ từ lặp.
- Không muốn dùng phần mềm bên thứ ba thì có thể dùng skill làm sạch transcript tiếng Việt.
- Transcript trên repo chung cần cùng format, cùng folder, cùng cách đặt tên file, và file nào cũng có metadata.
- Cứ prompt cho tới khi output ổn. Một việc làm lại hai, ba lần thì đóng gói thành skill.

**Principles cho AI**

- Rule là cách làm việc với AI, ví dụ không để lộ thông tin nhạy cảm. Principle giúp AI chọn giữa các hướng đều hợp lý, xếp ưu tiên assumption và đánh giá solution.
- Một câu như "đơn giản và dễ dùng" đúng với mọi sản phẩm, nên không giúp ra quyết định.
- Không có principle thì AI cho finding chung chung, và mỗi lần chạy ra một kết quả khác.
- Có hai loại chính. Design principles lo cho trải nghiệm, và 10 heuristic của Nielsen Norman Group là điểm bắt đầu nếu team chưa có. Business principles là ràng buộc và ưu tiên từ mission, brand value, KPI.
- Chưa có principle thì gom pain point theo pattern, rút ra từ các tranh luận và decision đã có, và từ mission, KPI của quarter.
- Lưu principles thành file markdown, rồi thêm rule để AI đối chiếu ideation, solution và validation với principles.

#### Homework

Làm trước 20:00 thứ Ba 22/12:

1. **Finish ingest:** làm sạch và kiểm tra transcript, rồi đưa vào folder project. Bạn nào chưa phỏng vấn thì phỏng vấn và đưa transcript lên repo chung, để cả lớp có đủ năm transcript cho buổi sau.
2. **Principles:** viết product principles và design principles, lưu thành file AI đọc được.

Đề bài đầy đủ nằm ở [trang Thực hành](/ai-design-workflow/lessons/ingest-data/practice/).

#### Link trong buổi học

- [Trang Batch 1 trên hub](/ai-design-workflow/classes/batch-1/): xem hub của các bạn trong lớp.
- [Repo chung của lớp](https://github.com/vannguyen2910/ai-design-workflow-batch-1): chỗ để transcript của cả lớp.
- [Strategic choices](https://longform.asmartbear.com/strategic-choices/): bài viết về cách chọn ưu tiên, liên quan đến cách viết principles.

#### Buổi tới

Thứ Tư 23/12 là Lesson 5. Chúng ta biến transcript đã làm sạch thành insight, rồi persona, journey map và opportunity.

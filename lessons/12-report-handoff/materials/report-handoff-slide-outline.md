---
title: "Test, Report & Wrap-up"
lesson_file: "report-handoff-lesson.md"
level: ""
slide_count: 18
duration: "90 min"
status: draft
built_deck: "https://claude.ai/artifact/FfGv8zMrXGUg6PvpdsfE1A"
last_synced: 2026-12-13
---

## Session metadata

| Field | Value |
|---|---|
| Program | AI Design Workflow |
| Track / session | Lesson 12, online, 90 phút; 7 đến 8 người (designer, PO, PM) |
| Stage | Deliver |
| Prior session | Lesson 11: Audit & Test Plan |
| Next session | Không có, đây là lesson cuối |
| Running example | project Delivery App hư cấu: audit và test màn "Chọn thời gian giao" và "Huỷ đơn"; business question từ Lesson 3 (khách mới không đặt lại sau đơn đầu tiên, 41% đặt đơn thứ hai trong 30 ngày); ví dụ accessibility cần khác bối cảnh thì dùng một màn healthcare hoặc finance hư cấu, ghi rõ là hư cấu |
| Chia giờ `[to confirm]` | chữa bài Lesson 11 20, report và handoff 30, practice 25, wrap-up 15 |
| Không có trong buổi | Reflection cá nhân; slide reflection nằm ở buổi 12 |

---

## Slides

### COVER
- Title: Test, Report\n*& Wrap-up*
- Subtitle: Test theo cặp, gộp một report, handoff và nhìn lại cả khoá

---

### RECAP · After Lesson 11
- Title: After Lesson 11 we have
- On-slide: audit report; test plan; người test đã hẹn

---

### HOMEWORK REVIEW
- Title: Review, then improve
- On-slide: xem audit và test plan; góp ý chéo; sửa trước khi test

---

### AGENDA
- Title: What's in today's session
- On-slide: one report; handoff; practice and wrap-up

---

### SECTION DIVIDER · Analysis and fixing
- Num: 04
- Kicker: Chuyển phần
- Title: Iterate
- Sub: Finalise testing report and iterate
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  - Phần này gộp kết quả test vào audit report của phần 01, rồi dùng thang severity và layer ladder của Lesson 9 để quyết định dev cần làm gì.
  - Câu hỏi cho lớp: Sau một buổi test, bạn thường làm gì với đống ghi chú?
  - Câu hỏi cho lớp: Theo bạn, lỗi nào nên sửa trước?

  > **Test xong, bạn đang có một chồng ghi chú. Phần này biến nó thành một danh sách việc cho dev.**
- 🎨 Visual hint: TYPOGRAPHIC. Nền paper-deeper.

---

### PROCESS · One report, three jobs with AI
- Kicker: Use case
- Title: Một report, ba việc cùng AI
- On-slide:
  - 01 · Gộp kết quả test: AI khớp finding của test với finding audit và đề xuất nâng severity kèm lý do; bạn mở timestamp và quyết định.
  - 02 · Soạn ticket cho dev: AI nhóm finding theo layer rồi soạn ticket, mỗi ticket dẫn ID tiêu chí làm điều kiện nghiệm thu.
  - 03 · Tóm tắt cho hub: AI soạn phần tóm tắt cho trang Findings, bạn đọc lại như một stakeholder trước khi chia sẻ.
- Ví dụ: có (trong Delivery App, audit ghi F1 “không hiện cut-off” severity 3; hai trong năm người dùng thanh toán xong mới hỏi “sao không đổi được giờ” (P2-08:15 và P4-11:40), nên AI đề xuất nâng F1 lên 4 và bạn đồng ý sau khi xem lại video. Ba finding về focus ở ba màn gộp thành một ticket “đặt focus visible ở token”. Trang Findings có bốn finding mức 4 và 3, accessibility còn hở ở P32 và P42, và một dòng “cần PO quyết định mức hành động cho F5”.)
- Câu hỏi hay gặp:
  - Vì sao không làm hai báo cáo? Có hai báo cáo thì dev và stakeholder phải tự ghép lại, severity cũng dễ lệch nhau. Một bảng cho ra một danh sách việc.
  - Finding audit mà test không thấy thì sao? Giữ nguyên, nguồn vẫn là audit, và ghi thêm là mẫu test chưa cho thấy. Đừng xoá, vì test chỉ có 3 đến 5 người.
  - Dev không dùng bảng markdown thì sao? Ticket là nội dung để dán vào công cụ của dev, và bạn giữ ID cùng evidence trong ticket.
  - Stakeholder đọc gì trước? Số finding nặng, điều còn hở và điều cần họ quyết. Bảng đầy đủ nằm bên dưới.
- Speaker notes:

  > Mình không viết nhiều báo cáo riêng. Mọi thứ đi quanh một file audit-report.md, và AI giúp ở ba việc.

  - Gộp kết quả test: test và audit vào cùng một bảng finding, có cột nguồn (audit, test hoặc cả hai) và cột trạng thái (nâng severity, xác nhận, mới). Test xác nhận một finding thì severity thường tăng; AI chỉ đề xuất, bạn mở timestamp rồi chốt.
  - Soạn ticket: mỗi ticket có lỗi ở đâu, sửa ở layer nào và khi nào coi là xong. AI nhóm finding theo layer trước; điều kiện nghiệm thu dẫn ID tiêu chí, ví dụ “P33 pass trên mọi màn”.
  - Tóm tắt cho hub: số finding theo severity, rủi ro lớn nhất, trạng thái accessibility, việc đã sửa và chưa sửa. Bạn đọc lại như một stakeholder.
  - Severity cuối, thứ tự sửa và điều stakeholder cần quyết vẫn là của bạn.
  - Khoảng 4 phút cho slide này

  > Trong ba việc này, việc nào đang tốn thời gian nhất ở project của bạn?
- 🎨 Visual hint: THREE CARDS. Line-art feature card, ba thẻ cùng cấp (gộp kết quả test, soạn ticket cho dev, tóm tắt cho hub): minh hoạ line-art lớn, số, tiêu đề và mô tả.

---

### DIAGRAM · Layer ladder
- Kicker: Chỗ sửa
- Title: Sửa ở layer *rộng nhất*
- On-slide: Sửa một layer là sửa mọi thứ nằm bên trong nó. Lỗi lặp lại thì sửa lên layer ngoài; lỗi chỉ ở một màn thì sửa ngay màn đó.
- Ví dụ: có (trong Delivery App, nút Xác nhận sai màu ở bốn màn nên sửa ở token hoặc component; thiếu trạng thái hết khung giờ chỉ ở một màn nên sửa ngay ở màn đó)
- Câu hỏi hay gặp:
  - Sửa quá thấp và đẩy quá cao là gì? Sửa quá thấp là sửa lại ở từng màn, nên các bản càng lệch nhau. Đẩy quá cao là đưa vào hệ thống một thứ mà chỉ một màn cần.
- Speaker notes:

  > Lỗi này có xuất hiện ở nhiều hơn một màn không? Câu trả lời cho bạn biết nên sửa ở layer nào.

  - Layer ở đây là chỗ sửa, từ token đến màn hình. Nó khác với sáu layer để audit (heuristic, accessibility, design system, state, nội dung, flow).
  - Layer ladder lấy từ Lesson 9, đi từ rộng đến hẹp. Các layer lồng nhau, nên sửa một layer là sửa mọi thứ nằm bên trong nó.
  - Sau khi sửa ở nguồn, bạn dựng lại phần bị ảnh hưởng rồi test lại đường chính một lượt ngắn.
  - Khi đổi token hoặc component, cập nhật luôn design-system-notes.md và rules file trong cùng một lượt.
  - Khoảng 2 phút cho slide này

  > **Sửa ở layer rộng nhất mà lỗi còn đúng.**

  > Finding nào của bạn lặp lại ở nhiều màn?
- 🎨 Visual hint: DIAGRAM. Các layer lồng nhau, từ token ở ngoài cùng đến màn hình ở trong cùng.

---

### NUMBERED · A real fix at the foundation
- Kicker: Ví dụ
- Title: Atlassian
- On-slide:
  - 01 · Atlassian audit toàn bộ component và ưu tiên component được dùng nhiều nhất.
  - 02 · Họ sửa màu và chữ ở token để các component sau tự thừa hưởng.
  - 03 · Atlassian báo cáo hơn 6.000 issue được xử lý từ 6/2024 đến 6/2025.
  - 04 · Họ có bộ annotation trong Figma và có Accessibility Design Specialists trong team.
- Ví dụ: có (blog Atlassian, 12/2025; bài IT Brief, 02/2026; ví dụ date picker: nhập năm bằng bàn phím giảm từ 52 xuống 12 phím; con số do Atlassian công bố)
- Câu hỏi hay gặp:
  - Atlassian có dùng AI cho việc này không? Hai bài mình đọc không nhắc đến AI. Đây là ví dụ về việc sửa đúng layer.
  - 6.000 issue gồm những mức nào? Bài không chia theo mức hay theo component.
- Speaker notes:

  > Atlassian có một đội accessibility trong design system. Họ không đi sửa từng màn. Họ sửa token và component, rồi các màn dùng chúng được sửa theo.

  - Audit hệ thống tìm ra những vấn đề lặp lại như tương phản, focus và cách validation hiển thị.
  - Sửa ở token màu và chữ thì mọi component sau đó đều thừa hưởng, đúng với nguyên tắc “sửa ở layer rộng nhất”.
  - Bộ annotation trong Figma giúp designer ghi alt text, thứ tự tab và cấu trúc ngay lúc thiết kế.
  - Con số hơn 6.000 do Atlassian tự công bố, chưa có phân tích độc lập và cũng không chia theo mức nghiêm trọng.
  - Khoảng 2 phút cho slide này

  > Finding nào của bạn có thể sửa một lần ở token thay vì sửa ở mười màn?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, bốn dòng, hai con số lớn (6.000 và 52 xuống 12).

---

### SECTION DIVIDER · A new way to hand off
- Num: 05
- Kicker: Chuyển phần
- Title: Handoff\n*kiểu mới*
- Sub: Handoff UX foundation, rồi nhìn lại cả khoá.
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  - Phần này đi từ việc sửa sang việc giữ UX foundation cho người implement sau.
  - Handoff pack và measurement plan kiểu cũ không còn trong chương trình.
  - Câu hỏi cho lớp: Mọi người đã từng làm handoff cho dev chưa?
  - Câu hỏi cho lớp: Theo bạn, handoff dùng để làm gì?

  > Prototype đã được test và sửa. Giờ sẽ có người implement nó, vậy họ cần biết điều gì?
- 🎨 Visual hint: TYPOGRAPHIC. Nền paper-deeper.

---

### NUMBERED · AI in Deliver
- Kicker: AI làm được gì · 04/04
- Title: Deliver
- On-slide: AI soạn nháp, bạn kiểm tra: ghi chú handoff, tài liệu component, script và danh sách task, phân tích unmoderated test, alt text, design rationale, changelog và outline thuyết trình
- Ví dụ: Không cần. Slide tổng hợp theo loạt "AI làm được gì".
- Câu hỏi hay gặp: None.
- Speaker notes:

  - Slide này có cùng định dạng với ba slide “AI làm được gì” của các giai đoạn trước.
  - Ở giai đoạn Deliver, AI soạn nháp ghi chú handoff, tài liệu component, script, alt text, design rationale và changelog. Bạn kiểm tra rồi chốt.

  > Việc nào trong danh sách này bạn đang tự viết tay mà có thể nhờ AI soạn nháp?
- 🎨 Visual hint: SCHEMATIC. Danh sách việc AI soạn nháp.

---

### NUMBERED · UX foundation package
- Kicker: Bàn giao
- Title: Gói handoff UX foundation
- On-slide:
  - 01 · Rules file, design system và các file tiêu chí (principle, accessibility)
  - 02 · Decision log
  - 03 · Audit report, kèm finding chưa sửa và trạng thái accessibility
  - 04 · Danh sách những điều chưa làm
  - 05 · Một câu “điều không được phá” cho mỗi flow
- Ví dụ: có (trong Delivery App, câu “điều không được phá” của flow đặt đơn là “khách luôn thấy cut-off trước khi thanh toán”)
- Câu hỏi hay gặp:
  - Developer không đọc gói này thì sao? Họ có thể cho AI của họ đọc. Gói này được viết để AI đọc được, giống rules file ở Lesson 9.
  - Gói này thay handoff pack cũ à? Không. Chương trình không còn dạy handoff pack, chỉ giữ gói UX foundation ngắn này.
- Speaker notes:

  > Người implement sau có thể là developer, product owner, hoặc chính AI của họ. Nếu không biết UX foundation đang giữ điều gì, họ rất dễ chồng tính năng này lên tính năng khác.

  - Rules file, design system và các file tiêu chí giúp người implement dùng đúng nền, và AI của họ kiểm theo cùng tiêu chí bạn đã dùng.
  - Decision log cho họ biết vì sao chọn hướng này, để không vô tình đảo ngược quyết định.
  - Audit report kèm finding chưa sửa và trạng thái accessibility cho họ biết vấn đề nào còn tồn tại, và dòng nào của checklist chưa được người kiểm.
  - Danh sách những điều chưa làm giúp họ không nhầm bản chưa xong với bản hoàn chỉnh.
  - Một câu “điều không được phá” cho mỗi flow là chuẩn để kiểm khi thêm tính năng.
  - Khoảng 2 phút cho slide này

  > Mục nào trong gói này project của bạn đã có, và mục nào chưa?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, năm mục với số lớn.

---

### COMPARE · Real handoff status
- Kicker: Ví dụ thật · Travel Buddy
- Title: Handoff thật còn *thiếu gì*
- On-slide:
  - Đã có
  - Wireframe và prototype cuối
  - Bảy quyết định kèm lý do
  - Ghi chú nghiệm thu, ví dụ: nhấn Save khi chưa có tài khoản thì mở form đăng ký
  - Còn mở
  - Chỉ tab Explore có PRD, còn Plan, Connect, Journal chưa có
  - Bốn câu hỏi cho developer, ví dụ: crowd signal là dữ liệu người dùng báo hay điểm thuật toán?
  - Chưa có chủ sở hữu và ngày review cho measurement plan
- Ví dụ: có (dự án mẫu Travel Buddy, trạng thái "chưa sẵn sàng")
- Câu hỏi hay gặp: None.
- Speaker notes:

  > Slide trước là gói handoff UX foundation. Đây là handoff thật của Travel Buddy, ghi thẳng trạng thái: chưa sẵn sàng.

  > Hai cột:

  - Đã có: wireframe và prototype cuối, bảy quyết định kèm lý do, và các ghi chú nghiệm thu. Ví dụ một ghi chú nghiệm thu: khi khách chưa có tài khoản nhấn Save thì mở form đăng ký
  - Còn mở: chỉ tab Explore có tài liệu yêu cầu; Plan, Connect, Journal chưa có. Có bốn câu hỏi cho developer, như crowd signal là dữ liệu người dùng báo hay điểm thuật toán. Measurement plan chưa có chủ sở hữu và ngày review

  > **Handoff tốt không giấu chỗ còn thiếu. Developer thấy rõ điều gì chưa quyết và hỏi đúng người.**

  > Gói handoff của bạn còn câu hỏi mở nào mà developer chắc chắn sẽ hỏi?
- 🎨 Visual hint: SCHEMATIC. Hai card, card "Còn mở" nền tối.

---

### DIAGRAM · One-page cheat sheet
- Kicker: Tóm tắt
- Title: Cheat sheet một trang
- On-slide:
  - Các bộ tiêu chí và dải ID
  - Checklist accessibility và ba lượt kiểm
  - Thang severity và việc dev làm
  - Goals, Signals, Metrics và các bước chạy test
- Ví dụ: Không cần. Slide tóm tắt.
- Câu hỏi hay gặp: None.
- Speaker notes:

  > Đây là bốn thứ bạn mang về để làm practice.

  - Mình sẽ gửi cheat sheet sau buổi học.
  - Mỗi mục là một ô trên trang, nhìn một lần là đọc được.
  - Khoảng 1 phút cho slide này
- 🎨 Visual hint: SCHEMATIC. Bốn ô 2 nhân 2, mỗi ô một mục của cheat sheet. Nền đen, chữ trắng, card trắng.

---

### DIAGRAM · What each lesson contributes
- Kicker: Nhìn lại cả khoá
- Title: Mỗi lesson đóng góp gì
- On-slide:
  - 1 · Làm việc với AI an toàn; giảm rủi ro dữ liệu
  - 2 · Biết đúng vấn đề; thống nhất business question và metric
  - 3 · Hiểu người dùng có evidence; quyết định dựa trên evidence
  - 4 · Chọn hướng có lý do; chọn trước khi tốn công của developer
  - 5 · Trải nghiệm nhất quán; prototype nhanh để test sớm
  - 6 · Bắt lỗi UX trước khi ship; giữ UX foundation
- Ví dụ: có (trong Delivery App, business question từ Lesson 3 là khách mới không đặt lại sau đơn đầu tiên, 41% đặt đơn thứ hai trong 30 ngày)
- Câu hỏi hay gặp:
  - Bảng này là kết quả đã đo à? Không. Đây là những đóng góp có thể có, suy ra từ mục tiêu của từng lesson.
- Speaker notes:

  > Mỗi dòng có hai vế: lesson đó giúp design outcome thế nào, và giúp business outcome thế nào.

  - Lesson 1: workspace dùng lại được, không đưa dữ liệu nhạy cảm vào công cụ AI công khai; giảm rủi ro dữ liệu và tuân thủ.
  - Lesson 2: biết đúng vấn đề cần giải quyết và có chuẩn chung; thống nhất business question và metric trước khi build.
  - Lesson 3: persona, journey map, opportunity có evidence; quyết định dựa trên evidence thay vì niềm tin của team.
  - Lesson 4: hướng giải pháp có lý do, flow rõ; chọn hướng trước khi tốn công của developer.
  - Lesson 5: trải nghiệm nhất quán nhờ design system; prototype nhanh để test sớm, giảm làm lại.
  - Lesson 6: bắt lỗi UX trước khi ship, giữ UX foundation; giảm lỗi sau launch và có tín hiệu cho quyết định đầu tư.
  - Hình course-contribution.html trình bày cùng nội dung dưới dạng một bảng.
  - Khoảng 2 phút cho slide này

  > **Mỗi lesson đóng góp ở cả hai phía: design và business.**

  > Lesson nào đóng góp nhiều nhất cho business question của project bạn?
- 🎨 Visual hint: SCHEMATIC. Bảng sáu hàng hai cột, mỗi hàng là một lesson.

---

### Q&A
- Title: Q&A
- On-slide: report, handoff, khoá học

---

### PRACTICE · Test, report, then fix
- Kicker: Practice
- Title: Test, report, then fix
- On-slide:
  - Card 1, Test, synthesis và report (In class):
    - Test theo cặp trong breakout room
    - Synthesis transcript cùng AI
    - Gộp vào một audit report và chốt severity
  - Card 2, Sửa và lưu vào project (Homework):
    - Sửa prototype đúng layer
    - Lưu report và test plan, update Insight Hub
    - Chuẩn bị phần trình bày kết quả [to confirm]
- Speaker notes:
  - Test theo cặp trên lớp; sửa và lưu vào project làm ở nhà

---

### STATEMENT · Closing line
- Kicker: Takeaway
- Title: Handoff rules\ngiữ AI build đúng
- On-slide: AI chỉ giữ được UX foundation của bạn khi nó đọc được lý do và giới hạn. Sau đó bạn audit lại bản build.
- Ví dụ: Không cần. Slide kết.
- Câu hỏi hay gặp: None.
- Speaker notes:

  > Khi AI build nhanh, thứ cần bàn giao không còn là màn hình mà là điều không được phá. Gói handoff cho AI và developer biết UX foundation đang giữ điều gì, nên họ không chồng tính năng lên một nền chưa ai hiểu.

  - Gói handoff gồm rules file, decision log, kết quả audit và test, danh sách điều chưa làm, và một câu “điều không được phá” cho mỗi flow
  - Người implement cho AI đọc chính gói này trước khi build, rồi bạn audit lại bản build để biết UX foundation còn đứng vững
  - Ba điều để mang về: audit để biết chỗ nghi ngờ, test với người thật để biết chỗ có thật, sửa ở layer rộng nhất mà lỗi còn đúng

  > Điều nào trong project của bạn mà AI hoặc developer dễ phá nhất?
- 🎨 Visual hint: TYPOGRAPHIC. Statement layout; accent ở "handoff rules".

---

### END
- Title: Thank you
- On-slide: Wrap-up của cả khoá

## Appendix

### PROCESS · The handoff loop
- Kicker: Quy trình
- Title: Vòng lặp sau handoff
- On-slide:
  - 01 · Bàn giao gói UX foundation
  - 02 · Người implement cho AI đọc gói đó
  - 03 · Bản build được tạo ra
  - 04 · Bạn audit lại bản build
- Ví dụ: có (trong Delivery App, developer cho AI đọc rules file, bản build thiếu trạng thái hết khung giờ, rồi audit lại phát hiện ra và gửi về cho developer)
- Câu hỏi hay gặp:
  - Mình có phải audit bản developer build không? Không bắt buộc trong khoá này. Đây là phần mở rộng cho ai đã có bản build.
- Speaker notes:

  > Handoff chưa phải điểm kết thúc. Audit lại bản build là cách bạn biết UX foundation có còn đứng vững hay không.

  - Cách audit bản build giống cách audit prototype ở phần 02
  - Phần này chỉ nhắc qua, chưa dạy sâu
  - Khoảng 2 phút cho slide này

  > **Handoff xong vẫn phải kiểm lại.**

  > Trong project của bạn, ai sẽ audit lại bản build sau khi handoff?
- 🎨 Visual hint: SCHEMATIC. Process bốn bước ngang, vòng mũi tên từ bước cuối về bước đầu.

---

## Not in the built deck

### DIAGRAM · Severity to developer action
- Kicker: Làm việc với dev
- Title: Severity quyết định việc dev làm
- On-slide:
  - 4: chặn release, phải sửa trước khi phát hành
  - 3: sửa trước khi flow đó ra mắt
  - 2: đưa vào backlog, sửa khi chạm đến màn đó
  - 1: tuỳ chọn
  - 0: bỏ khỏi báo cáo
  - [to confirm] Với sản phẩm bị quy định, lỗi accessibility mức A hoặc AA ở flow chính tối thiểu là 3.
- Ví dụ: có (bản nháp, Delivery App: F1 không hiện cut-off là mức 4 nên dev sửa trước release; P34 vùng chạm nhỏ là mức 2 nên vào backlog)
- Câu hỏi hay gặp:
  - Ai quyết định mức hành động? Bạn đề xuất cùng PO, còn dev nêu chi phí sửa. Bảng này là mặc định của chương trình, nhóm bạn có thể đã có quy tắc riêng.
  - Vì sao lỗi accessibility có mức tối thiểu? Ở sản phẩm bị quy định như healthcare hay finance, lỗi A hoặc AA ở flow chính có thể thành rủi ro pháp lý, nên không thể xếp vào mức "thẩm mỹ".
- Speaker notes:

  > Severity chỉ có ích khi nó dẫn đến một việc cụ thể. Ở bảng này, mỗi mức là một cam kết với developer.

  - [to confirm] Đây là bản mặc định của chương trình; Winnie xác nhận hoặc đổi quy tắc trước khi dạy.
  - Mức 4 và 3 là việc vào sprint, mức 2 vào backlog, mức 1 làm khi còn thời gian.
  - Quy tắc "accessibility tối thiểu mức 3" chỉ là đề xuất cho sản phẩm bị quy định, nhóm bạn tự quyết.
  - AI giúp được ở đâu: xếp finding theo severity và layer, rồi soạn ticket. AI không quyết định mức hành động.
  - Khoảng 2 phút cho slide này

  > Nhóm của bạn đang dùng quy tắc nào để quyết định lỗi nào phải sửa trước release?
- 🎨 Visual hint: SCHEMATIC. Thang năm nấc ngang kèm cột "hành động", nấc 4 và 3 tô purple.

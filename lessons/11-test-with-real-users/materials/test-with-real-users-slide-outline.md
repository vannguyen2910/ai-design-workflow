---
title: "Audit & Test Plan"
lesson_file: "test-with-real-users-lesson.md"
level: ""
slide_count: 62
duration: "90 min"
status: draft
built_deck: "https://claude.ai/artifact/XnVV5JPT8DdVUhCyCKop2v"
last_synced: 2026-12-27
---

## Session metadata

| Field | Value |
|---|---|
| Program | AI Design Workflow |
| Track / session | Lesson 11, online, 90 phút; 7 đến 8 người (designer, PO, PM) |
| Stage | Deliver |
| Prior session | Lesson 10: Build the Prototype |
| Next session | Lesson 12: Test, Report & Wrap-up |
| Running example | project Delivery App hư cấu: audit và test màn "Chọn thời gian giao" và "Huỷ đơn"; business question từ Lesson 3 (khách mới không đặt lại sau đơn đầu tiên, 41% đặt đơn thứ hai trong 30 ngày); ví dụ accessibility cần khác bối cảnh thì dùng một màn healthcare hoặc finance hư cấu, ghi rõ là hư cấu |
| Chia giờ `[to confirm]` | UX Audit 25, accessibility 20, usability test 30, hỏi đáp, practice và close 15 |
| Không có trong buổi | Reflection cá nhân; slide reflection nằm ở buổi 12 |

---

## Slides

---

### COVER
- Kicker: 2026 · UX Level Up
- Title: Audit & Test Plan
- On-slide:
  - Deliver
  - Audit the prototype, check accessibility and prepare to test with real people
  - Ảnh: A hand holding a sticky note that says “Run a usability test” in front of a wall of pink sticky notes
- Ví dụ: Không cần. Slide chào và giới thiệu buổi.
- Câu hỏi hay gặp: None.
- Right panel photo: Ảnh bàn tay cầm sticky note "Run a usability test" (david-travis, Unsplash)

---

### AGENDA
- Kicker: Roadmap
- Title: Today's session
- On-slide:
  - 01
  - UX Audit with AI
  - 02
  - Accessibility with AI
  - 03
  - Usability test with real people
- Ví dụ: Không cần. Slide định hướng.
- Câu hỏi hay gặp: None.
- Speaker notes:

  > Buổi này có ba phần. Chúng ta đi từ UX Audit cùng AI đến lúc viết xong test plan.

  1. Mình làm UX Audit cùng AI, dựa trên bốn bộ tiêu chí, mỗi bộ là một file markdown.
  2. Với accessibility, mình dùng một checklist, kiểm ba lượt, và bàn xem khi nào nên tin kết quả của AI.
  3. Usability test với người thật, từ test plan đến lúc có recording.

  > Bạn đã có ai để mời test chưa?
- 🎨 Visual hint: TYPOGRAPHIC. Ba dòng đánh số lớn.

---

### MILESTONE · Ice breaker
- Title: Ice Breaker
- On-slide:
  - Tell us about a time your team vibe coded your product and then got complaints from users or stakeholders.
- Ví dụ: Không cần. Mỗi người kể trải nghiệm riêng.
- Câu hỏi hay gặp: None.
- Speaker notes:

  - Cả lớp có năm phút, mỗi người nói tên mình và kể trong một câu.
  - Mình xếp các câu trả lời theo kiểu vấn đề, ví dụ thiếu state, nhãn lệch, điều hướng không thống nhất, nội dung giả.
  - Bảng kiểu vấn đề này sẽ được dùng lại ở phần đầu tiên.

  > **Bạn giữ bảng này lại, lát nữa mình quay lại khi nói về chuyện kiểm tra.**

  > Bạn hãy kể một lần có sản phẩm được AI dựng giúp, trông đã xong, nhưng người dùng vẫn gặp vấn đề. Vấn đề đó là gì?
- 🎨 Visual hint: Nền tím; line-art trắng hai người đang trò chuyện (một bong bóng có tia sáng, một bong bóng có đường rối) phía trên chữ Ice Breaker, một câu căn giữa bên dưới.

---

### DIAGRAM · Verification bottleneck
- Kicker: The bottleneck has moved
- Title: Before and after AI
- On-slide:
  - Before AI
  - The bottleneck is in making the product (implementation).
  - After AI
  - Making a product is faster and takes less effort, but checking it (verification) still costs the team effort if we have no rules for what is right or wrong.
  - Ảnh: Software before AI: the bottleneck is in implementation
  - Ảnh: Software after AI: implementation widens, verification stays narrow
- Ví dụ: có (AI dựng mười màn hình trong vài phút, còn kiểm tra màn nào đúng thì vẫn mất công như trước.)
- Câu hỏi hay gặp: None.
- Speaker notes:

  > AI làm cho việc build sản phẩm và tính năng nhanh hơn, ít tốn effort hơn. Nhưng việc kiểm tra thì không giảm effort theo.

  - Hình này so sánh trước và sau AI: nút thắt dời từ implementation sang verification.
  - Với chúng ta, AI tạo mười hướng trong vài phút, nhưng chọn hướng đúng và kiểm tra với người dùng thật thì không nhanh theo.
  - Khi làm ra đầu ra ít tốn effort hơn, phần effort dồn sang bước kiểm tra.

  > Ở project của bạn, ai đang kiểm tra những gì AI hoặc team dựng ra?
- 🎨 Visual hint: SCHEMATIC. Hình hai ống: trước AI nút thắt ở implementation, sau AI nút thắt ở verification.

---

### STATEMENT · Why UX gets skipped
- Kicker: Reality
- Title: Fast to implement, UX gets skipped
- On-slide:
  - + feature
  - + feature
  - + feature
  - + feature
  - + feature
  - + feature
  - UX foundation
- Ví dụ: cần ví dụ: một tình huống thật của team product (đã ẩn danh) khi tính năng được chồng lên tính năng và người dùng không hài lòng
- Câu hỏi hay gặp: None.
- Speaker notes:

  > Ở nhiều team bây giờ, ai cũng làm được design và prototype, từ product đến developer.

  - Vì implement nhanh, UX thường bị bỏ qua ở nhiều giai đoạn.
  - Khi có vấn đề, team hay build thêm tính năng thay vì nghĩ là nên quay lại iterate nhất là khi AI có thể làm rất nhanh ở thời điểm hiện tại
  - Kết quả là người dùng không hài lòng với những gì team giao ra.
  - Vì vậy team cần có người rà soát và kiểm chứng.
  - Khoảng 2 phút cho slide này

  > **Rà soát UX không còn là bước phụ nữa.**
- 🎨 Visual hint: TYPOGRAPHIC. Statement layout; accent ở "UX bị bỏ qua". Nền đen, chữ trắng.

---

### COMPARE · Audit or test
- Kicker: Method
- Title: Audit or usability test?
- On-slide:
  - UX Audit
  - You and AI flag what looks suspicious.
  - Usability test
  - Real people show which ones are real.
  - Audit first, so users’ time goes to what the audit could not answer.
- Ví dụ: có (bản nháp, Delivery App: audit thấy thiếu trạng thái "không còn khung giờ nào"; test cho biết khách có thực sự dừng ở đó không)
- Câu hỏi hay gặp: None.
- Speaker notes:

  > Audit cho bạn danh sách những chỗ nên nghi ngờ. Test cho bạn biết chỗ nào là vấn đề thật.

  - Audit có giới hạn: một vi phạm heuristic hoặc là principles chưa chắc là vấn đề thật.
  - Test cũng có giới hạn: mẫu nhỏ nên chỉ cho mình tín hiệu.
  - Prototype mới chứng minh được đường chính, phần “Known gaps” vẫn còn đó.
  - Khoảng 2 phút cho slide này

  > **Audit giúp mình biết chỗ nghi ngờ, test giúp mình biết chỗ nào có thật.**

  > Hôm nay bạn định đi theo thứ tự nào với prototype của mình, và vì sao?
- 🎨 Visual hint: SCHEMATIC. Compare hai cột, mũi tên từ audit sang test.

---

### SECTION DIVIDER · UX Audit with AI
- Title: UX Audit with AI
- On-slide:
  - 01
  - AI drafts the findings; you filter and score them.
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phần này đi sâu hơn vào heuristic evaluation và UX Audit. Đối tượng đánh giá là prototype của Lesson 10.
  - Phần này dùng lại thang severity.
  - Câu hỏi cho lớp: Mọi người đã nghe UX audit chưa?
  - Câu hỏi cho lớp: Theo bạn, nó khác usability test ở đâu?
  - Câu hỏi cho lớp: Bạn đã từng audit màn hình nào, tìm ra lỗi gì?

  > Hôm nay bạn sẽ đánh giá chính prototype của mình, dựa trên một bộ tiêu chí có sẵn.
- 🎨 Visual hint: TYPOGRAPHIC. Nền paper-deeper.

---

### NUMBERED · What is a UX audit
- Kicker: Definition
- Title: UX Audit what is it?
- On-slide:
  - WHAT
  - Re-checking the experience of a built product against an agreed set of criteria.
  - Recording problems with evidence and severity.
  - WHY
  - Catch early the experiences missed during fast AI implementation
  - Without this step, we lose control of what AI creates. And users will be the first to find the bugs.
  - WHEN
  - After building the prototype, before the usability test.
  - Not needed when: the change is on one small screen only, or has little business impact.
- Ví dụ: có (bản nháp, Delivery App: audit màn "Chọn thời gian giao" thấy nút dùng màu thô và thiếu trạng thái hết khung giờ)
- Câu hỏi hay gặp:
  - UX Audit khác heuristic evaluation ở đâu? Heuristic evaluation là một method nằm trong audit. Audit còn xét cả accessibility, design system, state, nội dung và flow.
- Speaker notes:

  > Một người ở team product mở prototype ra và thấy nút Confirm nằm ngoài Design System. Đó là một finding của audit chứ không phải ý kiến cá nhân.

  - Heuristic evaluation chấm experience theo cái design standard phổ biết của thế giới. Bảng mười heuristic nằm ở tài liệu tham khảo.
  - UX Audit rộng hơn. AI đối chiếu màn hình với bốn bộ tiêu chí, còn các bộ tiêu chí nằm trong rules files mà bạn và team set up
  - Đầu ra là danh sách finding có evidence và severity, không phải nhận xét chung chung.
  - Audit đáng làm sau khi dựng prototype và trước usability test, vì AI dựng nhanh thì chỗ bị bỏ sót cũng nhiều. Thiếu bước này, người dùng là người đầu tiên phát hiện lỗi.
  - Không cần audit khi thay đổi chỉ nằm ở một màn hình nhỏ hoặc impact tới business không cao.
  - AI giúp soạn bản nháp finding kèm evidence theo tiêu chí bạn đặt. Còn chấm severity cuối, hay kết luận người dùng có gặp vấn đề không, thì AI không làm được.

  > **Audit cho mình danh sách chỗ nên nghi ngờ, chưa phải kết luận.**
- 🎨 Visual hint: THREE COLUMNS. Ba cột What, Why, When, mỗi cột hai gạch đầu dòng, không icon.

---

### IMAGE · A traditional UX audit

- Kicker: Ví dụ
- Title: UX Audit done by hand
- On-slide:
  - Ảnh bảng UX audit làm tay trên spreadsheet: mỗi dòng là một vấn đề, kèm trang, heuristic, mức severity và số chuyên gia nhắc tới. File ảnh: assets/trad-ux-audit-table.webp
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là cách làm UX Audit truyền thống: một bảng tính, mỗi dòng ghi một vấn đề của sản phẩm.
  - Các cột gồm trang, vấn đề, heuristic bị vi phạm, mức severity, số chuyên gia nhắc tới và cột Recommendations. Màu đỏ càng đậm thì vấn đề càng nặng, và dòng đậm nhất ghi "Requires IMMEDIATE FIX".
  - Ở ví dụ này, vấn đề nặng nhất là link văn bản không khác gì chữ thường, và có năm chuyên gia cùng nhắc tới.
  - Cột Recommendations vẫn để trống. Điền bảng kiểu này mất nhiều thời gian vì từng dòng phải có người xem màn hình, chọn heuristic và chấm mức độ.
  - Với AI, chúng ta vẫn giữ cấu trúc này. Khác ở chỗ AI soạn bản nháp từng dòng kèm evidence, còn chúng ta kiểm tra và chấm severity cuối.

  > Nhìn bảng này, bạn thấy cột nào AI soạn nháp được và cột nào bạn vẫn phải tự quyết?

- 🎨 Visual hint: REAL. Một ảnh bảng, gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

---

### DIAGRAM · Criteria stack
- Kicker: Inputs
- Title: Criteria for a UX audit
- On-slide:
  - 01
  - Heuristics
  - Used for any product.
  - 02
  - Principles
  - The product's own principles and business constraints.
  - 03
  - Accessibility
  - Checklist WCAG
- Ví dụ: có (một màn không xác nhận gì sau khi bấm nút vi phạm P1; focus không nhìn thấy vi phạm P33; giấu phụ phí đến bước cuối vi phạm principle riêng của sản phẩm)
- Câu hỏi hay gặp:
  - Mỗi bộ tiêu chí là một file à? Đúng. Mỗi bộ là một file markdown, mỗi dòng có một ID để finding dẫn về.
  - Công ty mình đã có checklist riêng thì sao? Bạn đưa vào file của bộ đó và thêm ID mới, AI sẽ đọc theo đúng file.
- Speaker notes:

  > Khi audit, bạn không hỏi AI “màn này có ổn không”. Bạn đưa cho nó các bộ tiêu chí và nhờ nó đối chiếu từng dòng. Slide này có ba thẻ: Heuristics, Principles và Accessibility. Bộ thứ tư là quy tắc riêng của công ty, thêm vào từ P47.

  - Heuristics và principle riêng nằm trong principle-checks.md, mỗi dòng đã có ID từ Lesson 4.
  - Thẻ Principles gồm principle riêng của product và ràng buộc từ phía business. Business principle đến từ Lesson 4. Nếu chưa có business thật thì bạn ghi “assumed”.
  - Accessibility nằm trong accessibility-rules.md, mình sẽ mở file này ở phần 02.
  - ID là thứ nối mọi thứ lại với nhau: finding dẫn về ID, và trên hub, ID tự biến thành link.
  - AI đối chiếu từng màn với từng dòng nhanh hơn một người. Nhưng tiêu chí nào áp dụng cho sản phẩm của bạn thì AI không quyết định được.
  - Khoảng 2 phút cho slide này

  > Bộ tiêu chí nào trong project của bạn vẫn còn là một file trống?
- 🎨 Visual hint: THREE CARDS. Line-art feature card, ba thẻ cùng cấp (Heuristics, Principles, Accessibility): minh hoạ line-art lớn ở trên, số, tiêu đề và mô tả ở dưới.

---

### DIAGRAM · Severity scale
- Kicker: Rating scale
- Title: Severity scale 0 to 4
- On-slide:
  - 0
  - Not a problem
  - 1
  - Cosmetic
  - 2
  - Minor
  - 3
  - Major, prioritise the fix
  - 4
  - Critical, fix before release
  - You pick the score based on frequency, impact and persistence.
- Ví dụ: có (điểm 3 là màn trống không nói người dùng nên làm gì tiếp; điểm 4 là người dùng trả tiền rồi mới thấy một điều kiện quan trọng)
- Câu hỏi hay gặp:
  - AI có chấm severity được không? AI đề xuất được, nhưng bạn chốt điểm cuối vì AI không biết hậu quả với người dùng và business của bạn.
  - Hai finding cùng điểm thì sửa cái nào trước? Bạn sửa cái nhiều người có thể gặp hơn, hoặc cái nằm ở layer rộng hơn.
- Speaker notes:

  > Thang này quyết định bạn sửa gì trước. Bạn cũng sẽ dùng lại nó khi xếp finding sau test.

  - Điểm 0 đến 4 là thang của Nielsen Norman Group.
  - Có ba điều giúp bạn chọn điểm: tần suất (bao nhiêu người có thể gặp), tác động (người dùng hoàn thành được task hay bỏ dở) và tính lặp lại (gặp một lần hay lần nào cũng gặp).
  - Mỗi điểm nên kèm một dòng lý do, ví dụ “3, vì khách bỏ dở task mà không biết vì sao”.
  - AI đề xuất điểm kèm lý do, còn điểm cuối do bạn chốt.
  - Khoảng 2 phút cho slide này

  > **AI đề xuất điểm, bạn là người chốt.**

  > Finding nào ở prototype của bạn có thể là điểm 4?
- 🎨 Visual hint: SCHEMATIC. Thang năm nấc ngang từ 0 đến 4, mỗi nấc một card trắng. Nền tím, chữ trắng.

---

### IMAGE · Severity on a real screen
- Kicker: Example
- Title: Severity on screen
- On-slide:
  - 1
  - Severity 4
  - The list has no search or filter
  - To find a specific person you have to scroll the whole list
  - 3
  - Severity 3
  - The list mixes people from several cities
  - A Chiang Mai trip still shows people in Hanoi
  - 5
  - Severity 2
  - The “X% match” badge does not explain what it is
  - Numbers from 64% to 95% with no basis given
  - Ảnh: Travel Buddy's Connect · Browse screen, with pins 1, 3 and 5
- Ví dụ: có (một màn hình thật của project mẫu; level gốc Critical, Minor, Cosmetic quy về thang 0 đến 4)
- Câu hỏi hay gặp: None.
- Speaker notes:

  > Slide trước cho bạn thang severity. Đây là một màn hình thật với ba finding ghim đúng chỗ nó xuất hiện. Bạn không cần biết sản phẩm này, chỉ cần nhìn mỗi finding được chấm điểm ra sao. Số trong vòng tròn là mã finding.

  > Ba finding, từ nặng đến nhẹ:

  - Mức 4 (ghim 1): lỗi này chặn một task chính nên tần suất và tác động đều cao
  - Mức 3 (ghim 3): người dùng thấy kết quả không hợp với điều họ cần nên dễ chọn nhầm
  - Mức 2 (ghim 5): một nhãn chưa rõ nghĩa, nhưng người dùng vẫn đi tiếp được

  > **Mỗi finding có ghim trên ảnh nên developer và PO nhìn là biết lỗi ở đâu, không cần đoán.**

  > Finding nặng nhất trong audit của bạn sẽ ở mức nào, và bạn ghim nó ở đâu trên màn hình?
- 🎨 Visual hint: SCHEMATIC. Ảnh điện thoại bên trái, ba finding bên phải.

---

### PROCESS · How to run an audit with AI
- Kicker: How to
- Title: Running an audit with AI
- On-slide:
  - You
  - 1 Look first
  - Note what you see before AI does
  - You to AI
  - 2 Give inputs
  - Screens, criteria files, requirements
  - AI
  - 3 Get a table
  - Screen, criterion ID, evidence, severity
  - You
  - 4 Three gates
  - On screen? Breaks a criterion? Real users hit it?
  - You
  - 5 Check again
  - What AI got wrong or missed
- Ví dụ: có (bạn tự ghi ba điều; AI nhận màn HTML, principle-checks.md và accessibility-rules.md rồi trả một bảng finding; bạn đếm hai finding sai và hai điều bạn thấy mà AI bỏ sót)
- Câu hỏi hay gặp:
  - Ba cổng là gì? Một là finding có thấy được trên màn hình không. Hai là nó có vi phạm tiêu chí đã gán không. Ba là người dùng thật có gặp không.
  - Tại sao phải tự rà trước? Để bạn có mốc so sánh với AI và đếm được lỗi của nó.
  - Không đưa requirement của flow thì sao? AI dễ bỏ sót finding về flow, vì nó phải đối chiếu với requirement. Lần chạy thử của chương trình có đưa requirement vào prompt, chưa thử bỏ nó đi.
- Speaker notes:

  > Bạn không hỏi AI “màn này có ổn không”. Bạn đưa nó màn hình và các file tiêu chí, rồi yêu cầu nó trả về một bảng có evidence.

  > Năm bước trên slide: bạn tự rà 5 phút để có mốc so sánh, đưa AI màn hình cùng file tiêu chí và requirement, nhận bảng finding, lọc finding qua ba cổng, rồi kiểm lại chỗ AI làm sai hoặc bỏ sót.

  - Đầu vào có bốn phần: màn hình (HTML nếu có), principle-checks.md và accessibility-rules.md, business principle, và requirement của flow.
  - Đầu ra là bảng finding gồm màn, finding, ID tiêu chí, evidence, severity đề xuất kèm lý do, và layer cần sửa.
  - Điều gì không thấy được trong code hay ảnh thì AI ghi unknown. AI cũng liệt kê những tiêu chí cần người kiểm.
  - Ba cổng lọc là: thấy được trên màn hình không, vi phạm tiêu chí đã gán không, người dùng thật có gặp không.
  - Finding nào không qua được cổng nào thì bỏ, hoặc đổi thành hypothesis để hỏi ở usability test.
  - Số lỗi của AI cho bạn biết mức độ đáng tin của nó với loại task này.
  - Mẫu prompt nằm trong tài liệu tham khảo.
  - Việc đếm lỗi của AI bạn làm ở bài về nhà trên chính prototype của mình. Audit Hunt trong Appendix là bản tập trước nếu lớp còn thời gian.
  - Khoảng 4 phút cho slide này

  > Flow chính trong prototype của bạn có bao nhiêu màn cần audit?
- 🎨 Visual hint: SCHEMATIC. Process năm bước ngang, bước đếm lỗi active.

---

### IMAGE · AI audit on a live environment
- Kicker: Common example
- Title: Auditing on the PROD/SIT environment
- On-slide:
  - Use this when you have access to the test or production environment.
  - 01
  - Access
  - You have login access, or let AI use its browser access mode.
  - 02
  - Needs a workaround
  - Each needs its own workaround, e.g. test accounts, read-only access.
  - 03
  - A prioritised list
  - AI checks against the principles and returns an audit list with priorities.
- Ví dụ: Không cần. Slide ví dụ về cách làm.
- Câu hỏi hay gặp: None.
- Speaker notes:

  > Một cách làm khác mình thấy ở các bạn designer: audit ngay trên môi trường test hoặc production, thay vì trên prototype hay ảnh chụp.

  - Bạn cần có quyền đăng nhập vào môi trường đó, hoặc dùng chế độ truy cập trình duyệt của AI.
  - Cách này thường cần workaround riêng cho từng môi trường, ví dụ tài khoản thử, dữ liệu giả và quyền chỉ đọc.
  - AI duyệt qua các màn, đối chiếu với principle của bạn và trả danh sách audit kèm mức ưu tiên.
  - Lưu ý: chỉ làm khi công ty cho phép, và đừng đưa thông tin đăng nhập thật cho công cụ AI khi chưa được duyệt.
  - Khoảng 2 phút cho slide này

  > Môi trường nào của bạn có thể cho AI truy cập an toàn?
- 🎨 Visual hint: SCHEMATIC. Ba line-art feature card.

---

### IMAGE · AI audit from a screen recording
- Kicker: Common example
- Title: Auditing from a screen recording
- On-slide:
  - A way other designers avoid capturing every screen.
  - 01
  - Record the screen
  - You record the flow instead of capturing each screen.
  - 02
  - AI pulls the frames
  - AI uses the video to pull out the important screens.
  - 03
  - Check the principles
  - AI compares each frame with the principles and returns a findings list.
- Ví dụ: Không cần. Slide ví dụ về cách làm.
- Câu hỏi hay gặp: None.
- Speaker notes:

  > Một cách làm phổ biến mình thấy ở các bạn designer khác: thay vì chụp từng màn hình rồi đưa cho AI, bạn quay lại lúc đi qua flow rồi nhờ AI lấy ra các màn quan trọng từ video đó.

  - Bạn quay màn hình khi đi qua flow chính, từ màn đầu đến màn cuối.
  - AI dựa vào video để lấy ra các khung hình cần xem, thay cho việc bạn chụp từng màn.
  - AI đối chiếu từng khung hình với principle của bạn, giống bước audit ở slide “Chạy một audit cùng AI”, rồi trả danh sách finding.
  - Bạn vẫn mở lại khung hình AI dẫn để kiểm. Điều không thấy trong video thì AI phải ghi unknown.
  - Khoảng 2 phút cho slide này

  > Flow nào của bạn quay lại thì nhanh hơn chụp từng màn?
- 🎨 Visual hint: SCHEMATIC. Ba line-art feature card.

---

### IMAGE · AI audit on FigJam
- Kicker: Example
- Title: AI Audit on FigJam
- On-slide:
  - Audit on FigJam: Figma connects an AI tool via MCP, and AI evaluates against design principles
  - Ảnh: Audit of a beach chair booking flow on FigJam: screens in order, each finding a sticky note with hypothesis, Importance and Evidence
- Ví dụ: có (flow trong ảnh chỉ là mẫu, nhìn cách sắp xếp)
- Câu hỏi hay gặp: None.
- Speaker notes:

  > Hai slide trước là audit trên môi trường thật và audit từ video. Đây là một cách làm khác: học viên audit ngay trên FigJam.

  > Cách làm:

  - Học viên đặt các màn hình của flow lên FigJam theo đúng thứ tự. Flow trong ảnh chỉ là mẫu, bạn nhìn cách sắp xếp chứ không cần đọc nội dung
  - Kết nối Figma vào công cụ AI bằng MCP, để AI đọc được màn hình thật thay vì ảnh chụp
  - AI chạy đánh giá dựa trên các Design Principles và ghi mỗi finding thành một sticky note gắn cạnh màn hình
  - Khoảng 1 phút cho slide này

  > Mỗi sticky ghi giả thuyết (We believe...), mức Importance và mức Evidence. Finding nào Evidence còn yếu thì chưa kết luận, cần đem đi hỏi ở usability test.

  > Nếu đặt flow chính của bạn lên FigJam như vậy, bạn muốn AI đánh giá theo principle nào trước?
- 🎨 Visual hint: REAL. Ảnh chụp FigJam, một dòng chú thích.

---

### IMAGE · UX Audit tool from a prototype
- Kicker: Example
- Title: UX Audit tool from a prototype
- On-slide:
  - Built from the prototype; each finding is linked to the principle it was checked against
  - Ảnh: UX Audit tool: the prototype's Connect · Browse screen with finding pins, and a list of 11 findings with severity and principle
- Ví dụ: có (dự án mẫu Travel Buddy, 11 finding)
- Câu hỏi hay gặp: None.
- Speaker notes:

  > Slide “Severity trên màn hình” cho thấy finding ghim trên một màn. Đây là một công cụ audit dựng từ prototype, nơi các finding như vậy được gom lại.

  > Nhìn vào công cụ này:

  - Bên trái là màn hình prototype kèm ghim; bấm một ghim thì hiện finding, severity và principle liên quan
  - Bên phải là danh sách 11 finding, lọc được theo mức severity
  - Mỗi finding gắn với principle đã đối chiếu, nên người đọc biết vì sao nó được ghi nhận
  - Khoảng 1 phút cho slide này

  > **Công cụ chỉ là vỏ. Điều làm audit đáng tin là bước cross-check finding với principle, không phải giao diện.**

  > Finding nào trong prototype của bạn cần cross-check với principle trước khi đưa vào danh sách?
- 🎨 Visual hint: REAL. Ảnh công cụ audit.

---

### IMAGE · A finding in markdown
- Kicker: Example
- Title: A finding in the audit report
- On-slide:
  - Each finding has a screen, criterion, evidence and severity.
  - Criteria are recorded by ID, for example P33.
  - What AI cannot see is marked unknown.
  - AI proposes severity, you decide.
  - Finding ID
  - F3
  - Screen
  - Choose delivery time
  - Problem
  - Focus is not visible on the time slot
  - Criterion
  - P33, focus must be visible
  - Source
  - audit
  - Evidence
  - .slot:focus-within { outline: none }
  - Severity
  - 3, because keyboard users cannot tell which slot they are on
  - Layer to fix
  - token focus
  - Status
  - open
- Ví dụ: có (người dùng bàn phím không thấy mình đang ở lựa chọn nào; tiêu chí P33, evidence là đoạn code có outline: none, layer cần sửa là token focus)
- Câu hỏi hay gặp:
  - Vì sao ghi layer ngay trong finding? Để khi làm việc với dev, bạn biết cần sửa ở token, component hay một màn riêng mà không phải đoán lại.
- Speaker notes:

  > Đây là một dòng trong audit-report.md. Nhìn vào đó, developer biết lỗi ở đâu, vi phạm tiêu chí nào và cần sửa ở layer nào.

  - Bảng có các cột: màn, finding, tiêu chí (ID), nguồn, evidence, severity kèm lý do, layer cần sửa, trạng thái.
  - Cột nguồn ghi audit, test hoặc cả hai. Mình sẽ quay lại cột này ở Lesson 12.
  - Layer cần sửa là chỗ sửa: token, component, shell, template hay một màn riêng. Mình dạy cách chọn ở Lesson 12, bây giờ bạn chỉ cần biết cột này có.
  - Evidence phải mở ra xem được: một đoạn code, một vùng trên ảnh, hoặc một timestamp.
  - Cách đọc dòng mẫu: vấn đề là người dùng bàn phím không thấy mình đang ở lựa chọn nào, P33 là tiêu chí bị vi phạm, đoạn code là evidence, còn token focus là chỗ sửa. Màn hình cụ thể nào thì ở đây không quan trọng.
  - Template deliver-audit-report.md đã có sẵn các cột này.
  - Khoảng 2 phút cho slide này

  > Finding nào của bạn chưa có evidence để mở ra xem?
- 🎨 Visual hint: SCHEMATIC. Một dòng bảng markdown phóng to, các cột được chú thích bằng nhãn nhỏ.

---

### NUMBERED · One order, three numbers
- Kicker: Real example · Grab
- Title: One order, three numbers
- On-slide:
  - 1 · Search results
  - Delivery fee shows Free.
  - 2 · Basket
  - 47,000đ
  - 3 · Checkout
  - 67,000đ, about 42% more.
  - Instructor's own review, Grab app in Vietnam, 23 November 2026, one evaluator. Not affiliated with Grab. The account has no GrabUnlimited.
  - Ảnh: Search results show a Free delivery fee, with 10,000đ struck through
  - Ảnh: A basket with one item, 47,000đ
  - Ảnh: Checkout: subtotal 47,000đ, delivery fee 17,000, small order fee 3,000, total 67,000đ
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là một đơn thật, chỉ mua một ly matcha. Nhìn cả flow mới thấy vấn đề, nhìn từng màn thì không.
  - Trang kết quả tìm kiếm ghi phí giao là Free. Giá Free này đi kèm biểu tượng GrabUnlimited, còn tài khoản này không phải thành viên.
  - Giỏ hàng ghi 47,000đ. Tới checkout thì cộng thêm 17,000 phí giao và 3,000 phí đơn nhỏ.
  - Trong bản review, hai vấn đề này (UX-08 và UX-13) đều ở severity 3: không chặn ai, nhưng giá đổi ngay lúc trả tiền.
  - Đây là review của một người, nên vẫn là hypothesis cho đến khi test với người dùng.

  > Nếu chỉ đưa AI ảnh màn checkout, nó có thấy vấn đề này không?

---

### COMPARE · What AI audit gets right and wrong
- Kicker: Comparison
- Title: How good is an AI audit?
- On-slide:
  - 21%
  - of the experts’ problems found again by AI
  - Study 1
  - 24.3% of its raw findings were false alarms.
  - Study 2, preprint
  - AI
  - Five experts combined
  - 73–77%
  - 57–63%
  - Problems found. AI’s list also held many non-issues.
  - Different set-ups: do not compare the two studies.
  - Strong: speed, coverage, drafting evidence
  - Weak: misses problems, cannot judge consequences
- Ví dụ: có (chạy thử của chương trình, 20/11/2026, một lần, một màn: AI tìm lại 7 trong 7 vấn đề cài sẵn của màn “Chọn thời gian giao”, báo thêm 5 finding ngoài đáp án (3 đúng, 1 sai, 1 còn tranh cãi), và chấm lệch severity ở 3 vấn đề; requirement của flow nằm trong prompt)
- Câu hỏi hay gặp:
  - Nghiên cứu nào cho con số 21%? Trong một nghiên cứu, một mô hình ngôn ngữ lớn đánh giá usability tìm lại khoảng 21,2% vấn đề của chuyên gia, và 24,3% kết quả là false positive. Một nghiên cứu khác tìm được 73 đến 77% nhưng kèm nhiều non-issue.
  - Accessibility tự động có đủ không? Không đủ. Theo một nghiên cứu của vendor, kiểm thử tự động chỉ phủ khoảng 57% vấn đề.
- Speaker notes:

  > Hai nghiên cứu khác nhau cho cùng một kết luận: AI chỉ bổ sung cho mình, và vẫn cần người kiểm tra.

  - AI mạnh ở tốc độ và độ phủ: validate nhanh, phủ được nhiều flow và màn hình, soạn bản nháp evidence. Nó có thể chạy xuyên suốt validation để team kiểm soát chất lượng.
  - AI yếu ở chỗ dễ bỏ sót vấn đề, sinh false positive và không biết hậu quả với người dùng.
  - Nghiên cứu thứ nhất (mô hình ngôn ngữ lớn, usability) tìm lại khoảng 21,2% vấn đề của chuyên gia, và 24,3% kết quả là false positive.
  - Nghiên cứu thứ hai (preprint) cho thấy mô hình tìm được 73 đến 77% vấn đề, so với 57 đến 63% của năm chuyên gia gộp lại, nhưng kèm nhiều non-issue.
  - NN/g khuyên dùng ba đến năm người đánh giá độc lập. Vì vậy một người cộng AI mới chỉ ra hypothesis, và người dùng cần xác nhận.
  - AI giúp phủ nhiều màn và soạn bản nháp evidence, nhưng không thay được người dùng thật.
  - Khoảng 2 phút cho slide này

  > **Audit của AI mới là hypothesis, chưa phải kết luận.**

  > Bạn đã bao giờ tin một danh sách AI viết ra mà chưa kiểm lại lần nào chưa?
- 🎨 Visual hint: SCHEMATIC. Compare hai cột, cột AI yếu có hai con số.

---

### NUMBERED · AI drafts findings, you set severity
- Kicker: Real example · Grab
- Title: AI drafts findings, you set severity
- On-slide:
  - Sev 3
  - Sev 2
  - Sev 1
  - 3
  - 2
  - 3
  - 2
  - 2
  - 1
  - UX-17
  - Expired card
  - Help opens in a pop-up
  - UX-28
  - Help in several places
  - Refund path still exists
  - UX-27
  - Repeated tip card
  - Users can still skip it
  - 30 findings
  - 3 major
  - 24 minor
  - 3 cosmetic
  - from 29 screens
  - Instructor’s own review, Grab app in Vietnam, 23 November 2026, one evaluator. Not affiliated with Grab.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trong bản review Grab, AI soạn finding từ ảnh chụp màn hình, còn người đánh giá quyết định từng cái.
  - Có ba finding được hạ severity sau khi kiểm tra lại.
  - Điểm AI đề xuất chỉ là điểm khởi đầu. Bạn mở lại màn hình rồi mới chốt.
  - Bản này chỉ có một người đánh giá, nên danh sách chưa phải kết luận.
  - Chi tiết ba finding:
    - UX-17, thẻ hết hạn, từ 3 xuống 2: kiểm tra lại thì phần trợ giúp mở trong pop-up.
    - UX-28, trợ giúp nằm rải rác nhiều chỗ, từ 3 xuống 2: vẫn có đường để yêu cầu hoàn tiền.
    - UX-27, thẻ tip lặp lại và bị cắt chữ, từ 2 xuống 1: người dùng vẫn tip hoặc bỏ qua được.

  > Finding nào của bạn sẽ đổi severity nếu bạn tự bấm thử?

---

### NUMBERED · AI proposes, you verify
- Kicker: Workflow
- Title: AI proposes, you verify
- On-slide:
  - You
  - Tools
  - AI
  - 1
  - You look first
  - Note problems yourself
  - 2
  - Run tools
  - Contrast, scanner, images
  - 3
  - Ask narrow questions
  - One lens per pass
  - 4
  - Check each finding
  - Right, wrong, duplicate?
  - 5
  - Set severity
  - Unsure? Test with users
  - Delivery App: run all five steps on the “Choose delivery time” screen.
  - This workflow is pieced together from several sources; no study has tested it as a whole.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - AI là một người đánh giá nữa, không phải người quyết định.
  - 1. You look first
    - Bạn tự xem trước, để ý kiến của AI không dẫn mắt bạn.
  - 2. Run tools
    - Việc nào có rule rõ thì giao cho tool, vì kết quả lần nào cũng như nhau: tương phản, accessibility scanner, so ảnh giữa các bản build.
  - 3. Ask narrow questions
    - Mỗi lượt hỏi AI theo một góc nhìn, với tiêu chí rõ ràng.
  - 4. Check each finding
    - Bạn mở lại màn hình và bấm thử. Finding này đúng, sai hay trùng? Finding của AI vẫn là hypothesis cho đến khi bạn làm lại được lỗi đó.
  - 5. Set severity
    - Bạn chấm từ 0 đến 4. Chỗ nào chưa chắc thì đem đi test với người dùng.

  > Bạn hay bỏ qua bước nào nhất?

---

### NUMBERED · A prompt for one critique pass
- Kicker: Example · Delivery App
- Title: A prompt for one critique pass
- On-slide:
  - Context: a customer ordering food on a phone, choosing a delivery time.
  - Input: a screenshot of the “Choose delivery time” screen, with HTML if available.
  - Criteria: check Nielsen's heuristics only.
  - For each finding record: screen and location, what you see, criterion, impact, proposed severity 0–4, confidence, one fix.
  - What the image does not show, write “cannot tell from the image”.
  - Merge duplicates. No praise. No evidence, no report.
  - Context
  - Who uses it, what they are doing.
  - Criterion
  - Do not let AI choose what counts as good.
  - One pass, one lens
  - Accessibility and content run in separate passes.
  - Evidence
  - So you can open and check it.
  - Sample prompt put together by the instructor, not tested.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là điểm khởi đầu, bạn sửa lại cho hợp với sản phẩm của mình.
  - Mỗi flow thì đổi dòng context và dòng tiêu chí.
  - Chạy thêm các lượt riêng cho accessibility, nội dung và người dùng lần đầu, rồi gộp lại.
  - Chạy vài lượt mà không ra gì mới thì dừng.

  > Dòng nào trong prompt này bạn chưa bao giờ viết khi hỏi AI?

---

### NUMBERED · Build vs design: who checks what
- Kicker: Design QA
- Title: Build vs design: who checks what
- On-slide:
  - Design
  - Build
  - 1
  - 2
  - 3
  - 1
  - Tools
  - Faint text, wrong tokens, old vs new build
  - 2
  - AI
  - Suspected shifts, missing states, odd wording
  - 3
  - You
  - Tab through it, try real content, check Vietnamese diacritics
  - “No bug found” only means this check did not see one.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta chia việc theo loại câu hỏi.
  - 1. Tools
    - Tool trả lời câu hỏi hẹp, chạy lần nào cũng ra kết quả như nhau, nhưng chỉ kiểm được một phần: tương phản, lỗi accessibility có rule, ảnh bản build mới so với bản cũ, màu và khoảng cách không dùng token.
  - 2. AI
    - AI đọc ảnh design và ảnh build, chỉ ra chỗ nghi là lệch, liệt kê state và edge case cần thử, soát nội dung và thuật ngữ không nhất quán.
    - Chúng ta chưa tìm thấy nghiên cứu nào đo AI so design với build chính xác đến đâu, nên điều AI chỉ ra mới là nghi ngờ.
  - 3. You
    - Bạn đi hết flow bằng bàn phím và screen reader, thử loading, empty, error và tên rất dài, rồi xem dấu tiếng Việt có bị cắt hay mất không.
    - Kiểm thêm reflow ở bề ngang 320 px và chữ phóng to 200%.
  - Ví dụ một lựa chọn có outline: none nên không thấy focus. Bấm Tab là biết ngay, còn ảnh tĩnh thì không cho thấy.
  - Mỗi bug ghi bản build, thiết bị, các bước, kết quả mong đợi và kết quả thật.

  > Bug nào bạn chỉ thấy sau khi đã release?

---

### NUMBERED · Before giving AI images
- Kicker: Note
- Title: Before giving AI images
- On-slide:
  - A static image shows one state
  - Loading
  - Input error
  - Focus
  - Hover
  - Not shown: saved data, or whether users understand
  - Mask it before you upload
  - No personal data, unreleased designs, real accounts
  - Use a company-approved tool, fake data and a staging environment.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Mọi thứ trên màn hình đều có thể lọt vào cuộc chat với AI.
  - 1. A static image shows one state
    - Ảnh tĩnh không cho thấy hover, focus và thứ tự bàn phím, loading, lỗi nhập, empty state, dữ liệu còn không sau khi tải lại, hay người dùng thật có hiểu không.
  - 2. Mask it before you upload
    - Che dữ liệu cá nhân trước khi chụp hoặc trước khi upload: tên thật, số điện thoại, địa chỉ, thông tin thẻ.
    - Đừng đưa lên design chưa công bố khi chưa được phép. Đừng giao tài khoản admin hay tài khoản thanh toán thật cho AI agent.
  - Việt Nam có Luật Bảo vệ dữ liệu cá nhân, hiệu lực từ 1 January 2026. Hỏi người phụ trách ở công ty bạn trước khi upload dữ liệu thật. [to confirm]
  - Thao tác không hoàn tác được thì cần một người xác nhận.

  > Tấm ảnh gần nhất bạn gửi AI có gì không nên gửi không?

---

### NUMBERED · Run the workflow on one Grab screen
- Kicker: Activity · In class
- Title: Run the workflow on one Grab screen
- On-slide:
  - 1. Note the problems you see on this screen yourself.
  - 2. Run the sample prompt with your AI tool.
  - 3. Label each AI finding: correct, wrong, duplicate, or cannot tell from the image.
  - 4. Note problems you see that AI missed.
  - 5. Set severity for the three most solid findings.
  - Screenshot of the Grab app in Vietnam, 23 November 2026. Not affiliated with Grab.
  - Ảnh: A shop menu screen in the Grab app: a grid of items, add buttons, a red floating button and a basket bar
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Mục tiêu là tập kiểm tra kết quả của AI, không phải tìm được nhiều bug nhất.
  - Để học viên tự nhìn trước, rồi mới mở công cụ AI.
  - Một gợi ý để đối chiếu (UX-09 trong bản review): nút nổi màu đỏ che mất một nút thêm món. Severity cuối cùng là 2.
  - Hỏi thêm cả lớp: finding nào phải bấm thử trong app mới xác nhận được?

  > AI sai chỗ nào mà nghe rất hợp lý?

---

### MILESTONE · Quick check
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng một chút để xem còn nhớ gì từ phần vừa học. Quiz không chấm điểm, chọn sai cũng không sao.
  - Mỗi người gõ đáp án vào chat. Slide này và câu hỏi kế tiếp mất khoảng 2 đến 3 phút.
- 🎨 Visual hint: TYPOGRAPHIC. Nền tím; line-art trắng hai người đang trò chuyện phía trên tiêu đề.

---

### NUMBERED · Quick check 1
- Kicker: Quick check
- Title: AI has just finished auditing a screen. What should you do?
- On-slide:
  - A
  - Treat the findings as hypotheses to check
  - B
  - Compare each finding with the screen and the criteria
  - C
  - Skip the usability test because AI found enough bugs
  - D
  - Count both AI's wrong findings and the bugs it missed
  - E
  - Send the findings table straight to developers to fix
  - Answer: A, B, D
  - AI audit results are hypotheses; only real users can confirm them.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đáp án là A, B, D, hiện sau một click.
  - A, B và D giúp chúng ta biết nên tin bảng finding đến đâu.
  - C sai vì AI vẫn bỏ sót vấn đề và không đóng thay người dùng.
  - E sai vì finding chưa lọc có thể gồm nhiều false positive.

  > AI vừa audit xong một màn hình. Bạn nên làm gì? Câu này có hơn một đáp án đúng, mỗi người gõ các chữ cái vào chat.
- 🎨 Visual hint: TYPOGRAPHIC. Năm lựa chọn chữ cái tím, ngăn bằng đường kẻ mảnh; khung đáp án ở dưới hiện sau một click.

---

### SECTION DIVIDER · Accessibility with AI
- Title: Accessibility with AI
- On-slide:
  - 02
  - You will have a checklist, three passes, and know when to trust AI.
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  - Phần này dạy accessibility theo hướng dùng được ngay: checklist là một file tiêu chí, và AI kiểm theo từng dòng.
  - Mình không dạy thuộc WCAG. Bạn chỉ cần biết đọc checklist và biết dòng nào AI kiểm được.
  - Câu hỏi cho lớp: Mọi người đã nghe tới accessibility và WCAG chưa?
  - Câu hỏi cho lớp: Theo bạn, ai gặp khó khi một màn hình thiếu accessibility, ví dụ?

  > **Prototype ở Lesson 10 do AI dựng. AI dựng nhanh, nên lỗi accessibility cũng xuất hiện nhanh theo.**
- 🎨 Visual hint: TYPOGRAPHIC. Nền paper-deeper, số phần lớn.

---

### NUMBERED · What is accessibility
- Kicker: Definition
- Title: Accessibility what is it?
- On-slide:
  - WHAT
  - Designing so that people with disabilities and users in difficult situations can still use the product.
  - WHY
  - Some products cannot be sold or launched without accessibility.
  - Without it: users are blocked, and the company may face legal risk.
  - WHEN
  - Check from the audit stage; do not leave it to the end.
  - Not needed when: never, only the level of requirement differs.
- Ví dụ: có (bản nháp, hư cấu, ứng dụng đặt lịch khám: người dùng chỉ dùng bàn phím không chọn được giờ khám, và phiên hết hạn sau hai phút khi họ chưa kịp điền xong)
- Câu hỏi hay gặp:
  - Chuẩn nào áp dụng? WCAG 2.2 AA là mức nên nhắm. Ở nhiều nơi luật hiện yêu cầu WCAG 2.1 AA, và mức 2.2 đã bao gồm mức đó. Bạn nên kiểm lại với bản gốc và với bộ phận pháp lý của công ty.
  - ACR hay VPAT là gì? Đó là tài liệu bên bán cung cấp để bên mua thấy sản phẩm đạt chuẩn accessibility đến đâu. Sản phẩm healthcare, finance và khách hàng doanh nghiệp lớn thường bị yêu cầu tài liệu này.
- Speaker notes:

  > Một ứng dụng đặt lịch khám có phiên hết hạn sau hai phút. Người chỉ dùng bàn phím, hoặc cần thời gian để đọc, sẽ bị đẩy ra trước khi điền xong. Với họ, sản phẩm này không dùng được.

  - Accessibility không chỉ dành cho người khiếm thị. Nó còn gồm người chỉ dùng bàn phím, người khiếm thính, người khó đọc chữ nhỏ, và cả người đang dùng một tay hay đứng ngoài nắng.
  - Ở healthcare, finance và với khách hàng doanh nghiệp lớn, bên mua thường yêu cầu tài liệu chứng minh mức độ accessibility trước khi ký hợp đồng.
  - Chuẩn thường dùng là WCAG. Mức 2.1 AA là mức luật yêu cầu ở nhiều nơi, còn 2.2 AA là mức nên nhắm.
  - Product designer, PO và BA không cần thuộc WCAG. Mình chỉ cần biết đọc checklist và biết dòng nào là việc của mình.
  - AI giúp được ở đâu: đối chiếu từng dòng checklist với từng màn. AI không thay được việc kiểm bằng bàn phím và screen reader.
  - Khoảng 2 phút cho slide này

  > Sản phẩm của bạn có khách hàng nào sẽ hỏi về accessibility trước khi mua không?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, năm hàng ngắn với nhãn What, Why, Nếu thiếu, When, Không cần khi.

---

### STATEMENT · AI-built sites and accessibility
- Kicker: Warning
- Title: AI-built screens still fail accessibility
- On-slide:
  - 15 of 15
  - pages failed WCAG Level A
  - Vendor-sponsored study, small sample. Read it as a warning, not a measure.
  - Ảnh: Logo AudioEye
- Ví dụ: có (VentureBeat, 30/09/2026, bài do AudioEye tài trợ; năm công cụ, mỗi công cụ ba trang; không công bố prompt hay phương pháp)
- Câu hỏi hay gặp:
  - Con số này có tổng quát được không? Không. Mẫu rất nhỏ, do vendor tài trợ, và bài không nêu prompt hay cách đếm. Chỉ nên dùng như một cảnh báo, chưa phải thước đo.
  - Nhắc accessibility trong prompt có giúp không? Bài chỉ nói trang vẫn trượt dù đã được nhắc. Bài không so sánh trường hợp có nhắc và không nhắc, nên chưa kết luận được.
- Speaker notes:

  > Bài này do chính vendor tài trợ và mẫu chỉ có 15 trang. Mình dùng nó để nhắc rằng prototype AI dựng ở Lesson 10 cần được kiểm, chứ không phải để nói AI dở đến đâu.

  - Báo cáo trung bình 55 issue mỗi trang, và 91% issue ở mức vừa hoặc cao
  - Brief yêu cầu mức AA, nhưng kết quả chính lại báo Level A. Bài không giải thích vì sao
  - Khảo sát đi kèm (81% đội nhóm tự tin code AI đạt chuẩn) không nêu mẫu và phương pháp
  - Khoảng 2 phút cho slide này

  > Lần cuối bạn kiểm accessibility cho một thứ AI dựng là khi nào?
- 🎨 Visual hint: TYPOGRAPHIC. Statement layout; accent ở "vẫn trượt".

---

### DIAGRAM · Accessibility checklist
- Kicker: How to read
- Title: Basic accessibility checklist for AI
- On-slide:
  - ID
  - LOOK
  - WHAT TO CHECK
  - WHO CAN CHECK
  - P30
  - Does text have at least 4.5:1 contrast with the background?
  - Tool, AI
  - P32
  - Can everything be done by keyboard, with no focus trap?
  - Person
  - P33
  - Is the focus state always visible?
  - AI, Person
  - P34
  - Are button and link touch targets at least 24 x 24 px?
  - Tool, AI
  - P35
  - Does each input have a visible label and a screen reader name?
  - Tool, AI
  - P36
  - Do error messages say what is wrong, where, and how to fix it?
  - AI, Person
  - P37
  - Is meaning carried by colour alone?
  - AI, Person
  - Give this file (accessibility-rules.md) to AI as the standard along with the prototype, and AI can run the evaluation for us
- Ví dụ: có (P30 tương phản chữ do Tool và AI kiểm; P32 bàn phím do Người kiểm; P33 focus nhìn thấy do AI và Người kiểm)
- Câu hỏi hay gặp:
  - Checklist có bao nhiêu dòng? Bản mẫu có 17 dòng từ P30 đến P46, soạn từ WCAG 2.2. Công ty bạn có thể thêm quy tắc riêng từ P47.
  - Dòng nào cũng đo được à? Không. Với những dòng ghi “Người”, AI chỉ trả lời “cần người”.
- Speaker notes:

  > Mình mở accessibility-rules.md ra xem. Mỗi dòng là một câu hỏi có hoặc không, để AI trả lời được và bạn kiểm lại được. Slide chỉ hiện bảy dòng cơ bản; file đầy đủ có 17 dòng.

  - Cột “Ai kiểm được” có ba giá trị: Tool (công cụ tự động chạy trên HTML), AI (đọc code hoặc ảnh, còn dòng fail thì bạn kiểm lại) và Người (chỉ kiểm được bằng bàn phím, screen reader hoặc người dùng thật).
  - P30 và P31 là tương phản. Công cụ tự động tính được, nên AI và tool cùng kiểm.
  - P32 là bàn phím: bạn phải tự bấm Tab qua màn hình. AI chỉ nói được là dòng này cần người.
  - P33 là focus nhìn thấy: AI đọc được CSS có bỏ outline hay không, nhưng focus có nhìn rõ hay không thì bạn phải tự xem.
  - P34 là vùng chạm: WCAG 2.2 yêu cầu tối thiểu 24 px, và nên để 44 px.
  - P35 đến P37 là label của ô nhập, thông báo lỗi và ý nghĩa chỉ nằm ở màu. AI đọc code đối chiếu được, còn các dòng fail thì bạn kiểm lại.
  - Cuối file có chỗ cho quy tắc riêng của công ty, bắt đầu từ P47.
  - Khoảng 3 phút cho slide này

  > Dòng nào trong checklist bạn nghĩ prototype của mình sẽ trượt đầu tiên?
- 🎨 Visual hint: SCHEMATIC. Bảng ba cột (ID, câu hỏi, ai kiểm được) với bảy dòng cơ bản P30, P32 đến P37, và một câu ghi chú cuối nói đưa file này cho AI cùng prototype.

---

### PROCESS · Three passes
- Kicker: How to
- Title: Checking accessibility with AI
- On-slide:
  - 01
  - Automated tools
  - Run on the prototype's HTML.
  - 02
  - AI with the checklist
  - Give AI the prototype/PROD and the checklist file; AI returns pass, fail, unknown or needs a person for each line.
  - 03
  - You check
  - Re-check the fails and do the lines that need a person yourself, with keyboard and screen reader.
- Ví dụ: có (lượt 1 báo một ô nhập thiếu label; lượt 2 AI trả P33 fail vì CSS có outline: none, P34 fail vì một nút quá nhỏ, P32 cần người; ở lượt 3 bạn bấm Tab, xác nhận P33 và thấy focus nhảy ra khỏi màn)
- Câu hỏi hay gặp:
  - Lượt 1 đã đủ chưa? Chưa, vì công cụ tự động chỉ phát hiện một phần vấn đề. Một nghiên cứu của vendor Deque thấy khoảng 57% theo số lượng, còn REI viết là khoảng 30% đến 50%.
  - Bỏ lượt 3 được không? Với sản phẩm healthcare hay finance thì không. Lượt 3 là lượt duy nhất cho thấy người dùng bàn phím và screen reader gặp gì.
  - Prompt viết thế nào? Mẫu prompt nằm trong reference. Ý chính là: đọc từng dòng, chỉ kết luận điều thấy trong code, còn lại ghi unknown.
  - AI trả toàn pass thì sao? Bạn đếm lại. Dòng nào AI không thể biết từ code mà vẫn ghi pass là lỗi của AI, và bạn ghi vào số lỗi AI.
- Speaker notes:

  > Mỗi lượt sau tốn công hơn lượt trước một chút, nhưng chính lượt sau mới cho mình thấy vấn đề thật.

  1. công cụ tự động chạy trên HTML của prototype. AI coding tool chạy giúp bạn.
  2. đưa AI HTML của prototype, accessibility-rules.md và requirement của flow. Prompt ngắn: trả lời từng dòng, chỗ nào không chắc thì ghi unknown.
  - AI trả pass, fail, unknown hoặc cần người. Mỗi fail có evidence là đoạn code và thành một finding có ID. Bạn mở đúng đoạn code đó để kiểm; dòng pass mà không dẫn được code thì nên nghi ngờ.
  3. bạn bấm Tab qua flow, nghe thử bằng screen reader và làm các dòng “cần người”. Dòng nào chưa kiểm thì ghi vào audit report là accessibility còn hở.
  - Kết quả chạy thử của chương trình nằm ở slide “AI audit tốt đến đâu”. Bài Audit Hunt nằm trong Appendix.
  - Khoảng 3 phút cho slide này

  > Bạn có chạy được lượt 3 trên prototype của mình trong tuần này không?
- 🎨 Visual hint: THREE CARDS. Line-art feature card, ba thẻ cùng cấp (công cụ tự động, AI theo checklist, bạn kiểm): minh hoạ line-art lớn, số, tiêu đề và mô tả.

---

### COMPARE · GOV.UK and REI
- Kicker: Example
- Title: Accessibility audits at large organisations
- On-slide:
  - Automated tools
  - +
  - Manual checks
  - +
  - Assistive tech
  - All three, before public beta. Automated tools alone are not enough.
  - REI
  - code
  - axe-core in CI
  - production
  - Failing code is blocked. REI says automation covers only part: about 30%, or 30 to 50%.
  - Ảnh: Logo GOV.UK
- Ví dụ: có (GOV.UK Service Manual, trang testing cập nhật 10/2024; bài REI Engineering, 10/2023; REI tự báo cáo hơn 90% ứng dụng dùng bộ test)
- Câu hỏi hay gặp:
  - Hai công ty này có dùng AI không? Hai nguồn này không nhắc đến AI. Đây là cách kiểm accessibility mà AI cần đi cùng.
  - Con số của REI đáng tin đến đâu? Đây là số công ty tự báo cáo, không có đánh giá độc lập. Hai con số 30% và 30 đến 50% trong cùng một bài cũng chưa được đối chiếu với nhau.
- Speaker notes:

  > Hai nơi làm hai cách khác nhau, nhưng cả hai đều dẫn về ba lượt kiểm mình vừa nói.

  - GOV.UK yêu cầu audit trước public beta, kiểm theo WCAG 2.2 AA và gồm cả công nghệ hỗ trợ như screen reader và phóng to màn hình.
  - GOV.UK còn yêu cầu test với người khuyết tật nếu dịch vụ nằm trong Service Standard.
  - REI đưa axe-core vào CI, rút gọn còn 42 rule và chặn code không đạt. Đây chính là lượt 1 chạy tự động ở mỗi lần deploy.
  - Cả hai đều nói rõ rằng tự động chưa đủ, và đó là lý do mình có lượt 3.
  - Nguồn là tài liệu và blog công khai của chính hai tổ chức, không có đánh giá độc lập.
  - Khoảng 2 phút cho slide này

  > Trong quy trình của bạn, lượt nào đang phải làm một mình?
- 🎨 Visual hint: SCHEMATIC. Compare hai cột, mỗi cột một tên tổ chức và ba dòng.

---

### COMPARE · A company checklist as a model file
- Kicker: Real example · GitHub
- Title: Checklist as a file for AI
- On-slide:
  - WCAG
  - Design system
  - Rules the team already has
  - Example rules, reworded
  - MUST
  - tie each error message to its input
  - MUST NOT
  - give role presentation to semantic elements
  - MUST NOT
  - use a deprecated button
  - Short. Paste the rule, not a link.
  - Coding agent
  - writes with the rules
  - Code review
  - checks the same rules
  - It can sit at organisation, repo or personal level.
- Ví dụ: có (GitHub Accessibility, trang custom instructions (accessibility.github.com, mục documentation/guide/copilot-instructions); hướng dẫn cho tổ chức được ghi là GA từ 2/4/2026)
- Câu hỏi hay gặp:
  - Công ty mình chưa có checklist thì sao? Bạn dùng bản mẫu 17 dòng trong template làm mức nền, rồi thêm quy tắc riêng từ P47.
  - Có dùng thẳng file của GitHub được không? Dùng làm mẫu cách viết thì được. Bạn vẫn đối chiếu lại với tiêu chuẩn và yêu cầu của công ty mình.
- Speaker notes:

  > GitHub là một ví dụ công khai về việc biến checklist accessibility thành file cho AI. Trang hướng dẫn của GitHub Accessibility chỉ cách viết custom instructions để công cụ AI coding bám theo yêu cầu accessibility của team.

  - Có thể đặt ở cấp tổ chức, repo hoặc cá nhân; instructions cá nhân được ưu tiên hơn.
  - Tiêu chí viết bằng ngôn ngữ giống WCAG: MUST, MUST NOT, SHOULD. Ví dụ trong trang là một checklist cho WCAG 1.3.1: không gán role presentation cho phần tử có ngữ nghĩa, và thông báo lỗi phải gắn được với ô nhập.
  - Checklist này mở rộng WCAG cho cả coding agent và code review, và có thể thêm quy tắc design system, ví dụ không dùng button đã deprecated.
  - Trang khuyên viết ngắn, dán thẳng nội dung cần dùng, không dán link hay cả bộ WCAG, vì mô hình đã biết WCAG.
  - Giống design principle và business principle, accessibility cũng là một bộ nguyên tắc; khi checklist là một file, bạn sửa, thêm dòng và dùng lại ở mọi project.
  - Đây là hướng dẫn công khai cho người viết instructions, không mô tả quy trình nội bộ của GitHub và không đo hiệu quả. Trang không ghi ngày cập nhật, chỉ ghi bản quyền 2026.
  - Khoảng 2 phút cho slide này

  > Công ty hay team của bạn có checklist nào đang nằm trong một file PDF hay một trang wiki không?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, bốn dòng ở bên phải, tiêu đề bên trái.

---

### SECTION DIVIDER · Usability test with real users
- Title: Usability test
- On-slide:
  - 03
  - You test with real users, and AI helps you synthesise.
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  - Phần này bắt đầu bằng Goals, Signals, Metrics: mình biến hypothesis từ Lesson 7 và business question từ Lesson 3 thành câu hỏi test được.
  - Sau đó là cách chuẩn bị và chạy một buổi moderated test với 3 đến 5 người.
  - A/B testing, concept testing và unmoderated test chỉ được nhắc tên.
  - Câu hỏi cho lớp: Mọi người đã từng chạy usability test chưa?
  - Câu hỏi cho lớp: Theo bạn, test với người dùng trả lời được câu hỏi gì mà audit không trả lời được?

  > **Audit xong, bạn cần biết mình test để trả lời câu hỏi gì. Người thử là người dùng thật mà bạn tự tìm.**
- 🎨 Visual hint: TYPOGRAPHIC. Nền paper-deeper.

---

### NUMBERED · What is a usability test
- Kicker: Definition
- Title: Usability test what is it?
- On-slide:
  - WHAT
  - A real person does a real task on the prototype; you watch and ask how they use the product.
  - The goal of a test is to understand users' reality, not to have them confirm your idea
  - WHY
  - You see where the design breaks and why.
  - Without it: you only know what you think, not what users do.
  - WHEN
  - After the audit and after fixing the obvious errors.
  - Not needed when: you only need to compare two versions across many users (use an A/B test).
- Ví dụ: có (nhờ một người hay mua hàng online thử mua một món trên prototype và quan sát họ dừng ở đâu)
- Câu hỏi hay gặp:
  - Moderated và unmoderated khác nhau ở đâu? Với moderated, bạn ngồi cùng và hỏi ngay. Với unmoderated, người dùng tự làm và không có bạn bên cạnh.
- Speaker notes:

  > Bạn thử hình dung một người đang mua hàng trên prototype của bạn. Họ dừng năm giây trước nút Thanh toán. Năm giây đó chính là dữ liệu.

  - Buổi này dạy moderated test: bạn ngồi cùng hoặc gọi video với từng participant.
  - Mục tiêu của buổi test là hiểu thực tế của người dùng, chứ không để họ xác nhận ý tưởng của bạn.
  - Method card có sẵn cho moderated, unmoderated, concept testing và A/B testing.
  - AI giúp được ở đâu: soạn nháp test plan và script, gom ghi chú sau buổi test. AI không đóng vai người dùng.

  > **Bạn test để hiểu người dùng, chứ không để nghe họ khen.**

  > Ai là người bạn sẽ mời test đầu tiên?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, sáu hàng ngắn với nhãn What, Gồm, Why, Nếu thiếu, When, Không cần khi; icon người dùng nhỏ góc phải.

---

### FORMULA · Goal to metric
- Kicker: Formula
- Title: From goal to metric
- On-slide:
  - 01
  - Goal
  - What you want users to be able to do.
  - 02
  - Signal
  - Behaviour you can observe that shows the goal is met.
  - 03
  - Metric
  - How you measure that signal.
- Ví dụ: có (với app nào có bước đăng ký, goal là người mới tự đăng ký được; signal là họ đi tới bước cuối mà không cần hỏi; metric là task success, time on task, số lỗi)
- Câu hỏi hay gặp:
  - HEART là gì? Đây là khung của Google gồm Happiness, Engagement, Adoption, Retention, Task success. Trong test ngắn trên prototype, bạn chủ yếu dùng Task success và Happiness.
- Speaker notes:

  > Có người viết “người dùng thấy dễ dùng”. Câu đó không đo được. Goal, signal, metric là ba bước để biến nó thành câu đo được.

  - Goal lấy từ hypothesis ở Lesson 7 và business question ở Lesson 3.
  - Signal là thứ bạn nhìn thấy khi quan sát: họ dừng ở đâu, hỏi gì, làm gì.
  - Metric gồm task success (hoàn thành mà không cần trợ giúp), time on task, errors và SUS.
  - Khung HEART của Google gợi ý năm nhóm, và test ngắn chủ yếu dùng hai nhóm.
  - Khoảng 2 phút cho slide này

  > **Hãy viết metric trước khi gặp người dùng.**

  > Goal nào của project bạn có thể đo bằng task success?
- 🎨 Visual hint: THREE CARDS. Line-art feature card, ba thẻ cùng cấp (Goal, Signal, Metric): minh hoạ line-art lớn, số, tiêu đề và mô tả.

---

### STATEMENT · Small samples
- Kicker: Limits
- Title: Small samples are only signals
- On-slide:
  - If 4 of 5 finish
  - 80% of users will
  - It shows why one got stuck, not how many will.
  - Good use
  - Compare SUS and task success before and after a fix.
  - Before
  - After
  - fix
- Ví dụ: có (4 trên 5 người hoàn thành task; điều đáng học là vì sao một người kẹt, chứ không phải con số 80%)
- Câu hỏi hay gặp:
  - SUS là gì? Đây là bảng mười câu hỏi cho điểm từ 0 đến 100. Điểm 68 thường được dùng làm mức tham chiếu trung bình.
  - Bao nhiêu người là đủ? Với một nhóm người dùng, ba đến năm người thường đủ để thấy phần lớn vấn đề lớn.
- Speaker notes:

  > Với năm người, việc 4 trên 5 hoàn thành chưa nói được là 80% người dùng sẽ hoàn thành.

  - SUS có mười câu hỏi, điểm từ 0 đến 100, và điểm 68 thường được dùng làm mức tham chiếu.
  - Với mẫu nhỏ, SUS và task success chỉ dùng để so sánh trước và sau khi sửa.
  - Từ mẫu nhỏ, bạn học được nhiều nhất ở chỗ vì sao người dùng gặp khó.
  - Khoảng 1 phút cho slide này

  > **Mẫu nhỏ giúp bạn hiểu vì sao người dùng gặp khó, chứ không cho biết bao nhiêu phần trăm gặp khó.**

  > Bạn sẽ dùng SUS và task success để so sánh điều gì trước và sau khi sửa?
- 🎨 Visual hint: TYPOGRAPHIC. Statement layout; accent ở "tín hiệu, không cho tỷ lệ".

---

### PROCESS · Recruit and prepare
- Kicker: How to
- Title: Preparing and running the test
- On-slide:
  - Before
  - 1 Pick 3 to 5
  - Right user group, two screening questions
  - Before
  - 2 Draft the plan
  - AI drafts the test plan and script
  - At the start
  - 3 Ask consent
  - Say whether you are recording
  - During
  - 4 Watch quietly
  - Give the task, let them think aloud
  - At the end
  - 5 Wrap up
  - SUS, then one or two open questions
- Ví dụ: có (với app mua sắm, hai câu lọc có thể là “trong tháng qua bạn có mua gì online không” và “bạn thường dùng app nào”; khi người dùng hỏi “chỗ này bấm gì?”, bạn hỏi lại “bạn nghĩ nó sẽ làm gì?”)
- Câu hỏi hay gặp:
  - Chỉ có bạn bè để mời thì sao? Bạn vẫn test được, nhưng nên ghi rõ đó là giới hạn của mẫu, vì người quen thường khen cho dễ chịu.
  - Người từ chối ghi hình thì sao? Bạn ghi chú tay.
  - Người dùng kẹt thì có giúp không? Không. Bạn ghi lại chỗ họ kẹt, vì đó là finding.
  - Ghi gì? Họ làm gì, dừng ở đâu, nói gì (nguyên văn khi được), hoàn thành hay không, và mất bao lâu.
- Speaker notes:

  > Người đúng nhóm quan trọng hơn người dễ mời. Và khi họ kẹt, đó là lúc bạn học được nhiều nhất, nên đừng giúp.

  - Năm bước trên slide: chọn 3 đến 5 người đúng nhóm và hỏi hai câu lọc, dùng AI soạn test plan và script, nói rõ chuyện ghi hình và xin đồng ý, đưa task rồi im lặng quan sát, cuối buổi cho làm SUS và hỏi một hai câu hỏi mở.
  - Không chọn người cùng làm project với mình.
  - Consent: nói rõ ghi hình để làm gì và ai xem, chỉ ghi khi họ đồng ý. Ẩn danh bằng participant code (P1, P2) trên máy trước khi đưa ghi chú cho AI, theo data rules ở Lesson 1, và hỏi công ty có cho dùng công cụ AI đó không.
  - Đầu buổi nói rõ bạn test prototype chứ không test họ, và không có câu trả lời sai. Mỗi quan sát ghi kèm participant code và thứ tự, ví dụ P1-03.
  - Template deliver-test-plan.md có hypothesis, task, participant, script, metric. AI soạn nháp từ goal, signal, metric và không đóng vai người dùng.
  - Khoảng 3 phút cho slide này

  > Bạn có ba người nào đủ điều kiện để mời trong tuần này không?
- 🎨 Visual hint: SCHEMATIC. Process năm bước ngang, bước "im lặng quan sát" active.

---

### COMPARE · Leading or neutral
- Kicker: Comparison
- Title: Leading or neutral?
- On-slide:
  - Avoid
  - Leading
  - Suggests the answer you want
  - “Did you find this button easy to tap?”
  - Use
  - Neutral
  - Lets users tell what happened
  - “You paused on this screen just now. What were you thinking?”
  - Tasks do not say how to do them.
- Ví dụ: có (task viết là “Bạn muốn đổi mật khẩu, hãy thử làm”, không viết “mở Cài đặt rồi bấm Bảo mật”)
- Câu hỏi hay gặp:
  - AI viết script dẫn dắt thì sửa thế nào? Bạn cắt ít nhất một nửa số câu và viết lại các câu dẫn dắt, vì AI hay lặp ý.
- Speaker notes:

  > Câu hỏi dẫn dắt cho bạn đúng câu trả lời bạn muốn nghe, chứ chưa chắc là câu trả lời đúng.

  - Bạn hỏi về điều đã xảy ra, đừng hỏi ý kiến về ý tưởng.
  - Quy tắc hỏi trung tính từ Lesson 3 áp dụng nguyên vẹn ở đây.
  - Task là một việc người dùng thử làm, và bạn không nói trước cách làm.
  - AI giúp được ở đâu: soạn nháp script và các nhánh follow-up. AI không quyết định câu nào là dẫn dắt.
  - Khoảng 2 phút cho slide này

  > **Hãy hỏi về điều đã xảy ra, đừng hỏi ý kiến của họ.**

  > Câu nào trong script nháp của bạn đang dẫn dắt?
- 🎨 Visual hint: SCHEMATIC. Compare hai cột, câu dẫn dắt gạch đỏ nhạt, câu trung tính viền xanh.

---

### STATEMENT · AI is not the user
- Kicker: Anti AI Pattern
- Title: AI does not play the user
- On-slide:
  - Simulated user
  - always finishes
  - Real user
  - stops: “where is the cut-off?”
- Ví dụ: có (một “người dùng” do AI mô phỏng luôn làm xong và khen màn hình, trong khi người thật dừng lại vì không tìm thấy thứ họ cần. Trên slide, người dùng thật đang tìm cut-off, tức là lúc cuối cùng còn đổi được đơn)
- Câu hỏi hay gặp:
  - Dùng AI mô phỏng để thử script trước được không? Được, nhưng chỉ để thử câu chữ. Bạn không dùng kết quả đó để kết luận về người dùng.
- Speaker notes:

  > Người dùng do AI mô phỏng thường làm được mọi task, và thường khen.

  - Các nghiên cứu về người trả lời mô phỏng cho thấy họ thiên về câu trả lời dễ nghe và chỉ khớp ở mức nhóm.
  - NN/g chạy lại ba nghiên cứu cũ với người dùng AI. Giá trị và nhu cầu họ nêu ra quá nông, còn hành vi bị lý tưởng hoá.
  - AI giúp được ở khâu chuẩn bị và gom ghi chú. Người dùng thật thì không có gì thay thế được.
  - Khoảng 1 phút cho slide này

  > **Chỉ người dùng thật mới cho bạn thấy họ kẹt ở đâu.**

  > Bạn đang định hỏi AI điều gì mà chỉ người dùng thật mới trả lời được?
- 🎨 Visual hint: TYPOGRAPHIC. Statement layout; accent ở "đóng vai người dùng". Nền đen, chữ trắng.

---

### PROCESS · Transcript rules
- Kicker: Use case
- Title: AI Rules to clean up transcripts
- On-slide:
  - Raw recording · illustration
  - [name] thought it would be delivered right away here, so [noise] the time…
  - Clean transcript · illustration
  - 08:15
  - P2
  - “I thought it would be delivered right away here.”
  - 08:21
  - P2
  - “So I [unclear] the time.”
  - Code
  - not names
  - Verbatim
  - no paraphrase
  - Time, speaker
  - on every turn
  - Say “unclear”
  - never invent
  - Keep turns
  - no merge, no drop
- Ví dụ: có (participant nói “chỗ này em tưởng giao liền” thì transcript giữ đúng câu đó kèm 08:15 và nhãn P2, không đổi thành “người dùng không hiểu màn hình”)
- Câu hỏi hay gặp:
  - Participant từ chối ghi hình thì sao? Bạn ghi chú tay, rồi gõ lại theo cùng rules.
- Speaker notes:

  > Bạn quay màn hình và tiếng khi participant đồng ý. Rules này biến recording thành transcript đáng tin, và bạn không phải soát từng timestamp.

  - Năm rule trên slide: ẩn danh bằng participant code, giữ nguyên văn, giữ timestamp và người nói, chỗ nghe không rõ thì ghi “không rõ” chứ không tự bịa insight, và không thêm ý, không gộp hay bỏ lượt nói.
  - Bạn viết rules một lần, rồi đưa cho AI cùng với transcript.
  - Rules thay cho việc soát từng timestamp vì chúng ép transcript giữ đúng những thứ bạn cần kiểm sau này: lời nguyên văn và mốc thời gian để quay về video.
  - Bạn ẩn danh ngay trên máy trước khi đưa cho AI, và chỉ dùng công cụ công ty cho phép.
  - Sau khi có transcript sạch, bạn đưa AI transcript, câu trả lời SUS, test plan và rules file. AI trả về finding kèm timestamp và trích nguyên văn, SUS của từng người và trung bình, task success, và recommendation kèm layer.
  - Bạn chấm severity, mở timestamp của các finding quan trọng, tự kiểm lại phép tính SUS của một participant, rồi chọn recommendation nào sẽ làm.
  - Khoảng 2 phút cho slide này

  > **Rules viết đúng thì transcript đáng tin, bạn không cần soát từng dòng.**

  > Rule nào bạn sẽ thêm cho transcript của project mình?
- 🎨 Visual hint: SCHEMATIC. Danh sách năm rule xếp dọc, rule cuối nhấn.

---

### IMAGE · Usability report from AI
- Kicker: Real example · Travel Buddy
- Title: A test report synthesised by AI
- On-slide:
  - AI synthesises transcripts and recordings into a markdown report, then it goes on the hub
  - Ảnh: Travel Buddy's Work page on the hub, the What needs to improve section: two common patterns explain most problems, with a table of observed problem, participant quote, screen, severity and proposed fix
- Ví dụ: có (report của một project mẫu, do AI tổng hợp từ transcript và recording của các buổi test, hiển thị trên hub)
- Câu hỏi hay gặp: None.
- Speaker notes:

  > Slide trước là các rule để AI clean up transcript. Đây là thứ AI trả về khi bạn cho nó transcript và recording.

  > Mình đưa transcript và recording của các buổi test cho AI, nhờ AI tổng hợp và viết report bằng một file markdown. File này sau đó được đưa lên hub để stakeholder và team đọc, như trong hình.

  > Nhìn vào report này bạn thấy ba điều:

  - AI không liệt kê một chồng lỗi rời rạc. Nó gom lại thành vài mẫu chung: ở đây là hai mẫu giải thích phần lớn các vấn đề, thay vì mười hai lỗi không liên quan.
  - Mỗi vấn đề có hành vi hoặc lời trích của participant, màn hình, severity và đề xuất sửa.
  - Vì report là markdown, bạn sửa được, AI đọc lại được, và hub hiển thị được.

  > Đây là một project mẫu, không phải kết quả của prototype của bạn. Bạn không cần đọc từng vấn đề, chỉ cần nhìn report được sắp xếp ra sao. Bạn vẫn mở timestamp và recording để kiểm lại các finding quan trọng, như ở các slide trước.

  > Nếu report test của bạn nằm trên hub, stakeholder sẽ đọc phần nào đầu tiên?
- 🎨 Visual hint: IMAGE. Ảnh chụp report usability test trên hub, khung bo góc 22 px, một dòng caption bên dưới.

---

### NUMBERED · A test analysed by AI
- Kicker: Example · NN/g
- Title: AI reading recordings needs goals
- On-slide:
  - NN/g tried an AI tool that analyses a usability test recording (2023) and found three weaknesses.
  - 01
  - Reads transcript only
  - It ignores the video, so unspoken actions are missed.
  - 02
  - Takes no goals
  - Insights are not prioritised by what you need to know.
  - 03
  - Missing sources
  - Quotes and recommendations have no session or timestamp.
  - Ảnh: Logo Nielsen Norman Group (NN/g)
- Ví dụ: có (bài của Nielsen Norman Group, 07/2023; công cụ chưa được nêu tên; trang bài ghi công cụ đã cải thiện từ đó)
- Câu hỏi hay gặp:
  - Bài đã 2023, còn đúng không? Đây chỉ là một mốc thời điểm. Chương trình dùng nó để giải thích lý do của các rule, chứ không để đánh giá công cụ hiện tại.
  - Vì sao rule transcript giữ timestamp và lời nguyên văn? Vì đó là hai thứ NN/g thấy công cụ làm mất.
- Speaker notes:

  > NN/g cho công cụ AI đọc recording của một buổi test mà nhà nghiên cứu đã phân tích, rồi so kết quả. Họ thấy ba chỗ yếu.

  - Công cụ chỉ đọc transcript. NN/g viết rằng cả người lẫn AI đều không phân tích được buổi test chỉ từ transcript, vì người dùng không nói ra nhiều thao tác họ làm trên màn hình.
  - Công cụ không nhận mục tiêu nghiên cứu, danh sách task hay thông tin người tham gia. Vì vậy một “phát hiện” đứng đầu có thể chỉ là chuyện người tham gia thấy vui vì được góp ý.
  - Trích dẫn và đề xuất thiếu nguồn, nên mình không biết chúng thuộc session nào, giây nào.
  - Vì vậy rule của mình là đưa AI test plan có goal, giữ timestamp và lời nguyên văn, và bạn mở timestamp để đối chiếu với video.
  - Trang bài có ghi chú rằng công cụ đã cải thiện từ 2023. Bài mới của NN/g là “Accelerating Research with AI”.
  - Khoảng 2 phút cho slide này

  > Bạn sẽ đưa cho AI những gì ngoài transcript?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, bốn dòng với số lớn.

---

### NUMBERED · Build your own test tool
- Kicker: Real example · Bank
- Title: Building your own tool to test quickly
- On-slide:
  - A Senior Product Designer at a bank used AI to build a test tool that runs on mobile.
  - 01
  - The pain
  - Outside platforms take setup, lack features, resist changes.
  - 02
  - How to
  - Build a concept and A/B test tool, then test desk to desk.
  - 03
  - Limits
  - Testers are colleagues; no data logged, speed not measured.
- Ví dụ: có (trường hợp thật do một designer kể lại, đã ẩn tên người và công ty; designer chưa xác nhận lại bản ghi `[to confirm]`)
- Câu hỏi hay gặp:
  - Có nên bỏ hẳn nền tảng bên ngoài không? Ví dụ này chưa trả lời được. Tool tự dựng hợp với test nhanh; khi cần tuyển đúng nhóm người dùng hoặc lưu data, bạn cân nhắc lại.
- Speaker notes:

  > Ví dụ này đến từ một Senior Product Designer ở một ngân hàng. Bạn ấy cần test nhanh ngay trong văn phòng.

  - Trước đó, mỗi lần test phải set up trên nền tảng của bên thứ ba. Việc này tốn thời gian, thiếu feature cần dùng và khó chỉnh theo ý mình.
  - Bạn ấy dùng AI tự dựng một tool concept testing và A/B testing chạy trên mobile. Tool chưa hoàn chỉnh, nhưng đủ để cầm đến từng bàn và hỏi mọi người. Cách test nhanh với người gặp được ngay như vậy gọi là guerrilla testing, và bạn ấy kỳ vọng nhờ nó mà validate nhanh hơn.
  - Đồng nghiệp giúp bạn thấy sớm lỗi usability, nhưng chưa cho biết user thật có cần sản phẩm hay không. Tool cũng chưa ghi data, và chưa ai đo xem nhanh hơn bao nhiêu. Khi bắt đầu ghi data, bạn cần xin consent, ẩn danh và theo policy công ty.
  - Khoảng 2 phút cho slide này

  > **Một tool vừa đủ giúp bạn hỏi sớm hơn, và bạn vẫn cần biết câu trả lời đó đáng tin đến đâu.**

  > Bước test nào của bạn đang chậm vì tool?
- 🎨 Visual hint: THREE CARDS. Line-art feature card, ba thẻ cùng cấp (Vướng ở đâu, Cách làm, Giới hạn): minh hoạ line-art lớn, số, tiêu đề và mô tả.

---

### NUMBERED · Four common mistakes when trusting AI
- Kicker: Note
- Title: Four common mistakes when trusting AI
- On-slide:
  - Counting rows, not problems
  - Three rows, one bug. Merge before rating.
  - Guessing from a static image
  - Mark it unknown, then try it yourself.
  - It runs, so it is accessible
  - Working flow, faint text. Run all three passes.
  - Copying AI’s quotes
  - The quote may not exist. Find the exact words.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Bốn lỗi này dễ lọt vì output của AI nhìn đã gọn gàng sẵn.
  - 1. Counting rows, not problems
    - Một bug bị ghi nhiều lần. Bạn gộp các dòng cùng một bug rồi mới chấm severity.
  - 2. Guessing from a static image
    - Ảnh tĩnh chỉ cho thấy một state, không có loading hay lỗi nhập. Chỗ nào ảnh không cho thấy thì ghi unknown, rồi tự thử.
  - 3. It runs, so it is accessible
    - Prototype chạy đúng flow chưa nói gì về accessibility, kể cả khi prompt có yêu cầu. Chữ vẫn có thể mờ, nút vẫn có thể không có tên. Bạn chạy đủ ba lượt.
  - 4. Copying AI’s quotes
    - Quote có thể không có trong transcript. Bạn mở transcript, tìm đúng câu đó rồi mới đưa vào report.

  > Bạn từng gặp lỗi nào trong bốn lỗi này?

---

### STATEMENT · Contribution, not measurement
- Kicker: Note
- Title: Signals, not yet results
- On-slide:
  - Tested prototype
  - Signals about the experience
  - Launch
  - Business result
  - Needs real data
  - Not proven yet: that the second-order rate goes up.
- Ví dụ: có (4 trên 5 người làm xong task; còn khách có quay lại mua tiếp hay không, tức second-order rate trên slide, chỉ đo được sau launch)
- Câu hỏi hay gặp:
  - Khi nào đo được business outcome? Sau launch, bằng dữ liệu thật. Việc này nằm ngoài phạm vi khoá học.
- Speaker notes:

  > Prototype đã test cho bạn tín hiệu. Còn business outcome thì cần dữ liệu thật sau launch.

  - Bảng đóng góp ở cuối buổi là suy luận của chương trình từ mục tiêu của từng lesson.
  - Điều bạn làm được ngay bây giờ: cùng Product và Business xác định vấn đề cần giải quyết, rồi dùng AI để làm nhanh hơn mà vẫn tự kiểm tra kết quả và tự quyết định.
  - Khoảng 1 phút cho slide này

  > **Tín hiệu từ test không phải kết quả kinh doanh.**

  > Project của bạn cần dữ liệu gì sau launch để biết prototype có tác động kinh doanh hay không?
- 🎨 Visual hint: TYPOGRAPHIC. Statement layout; accent ở "chưa phải kết quả đã đo".

---

### MILESTONE · Quick check
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng một chút để xem còn nhớ gì từ phần vừa học. Quiz không chấm điểm, chọn sai cũng không sao.
  - Mỗi người gõ đáp án vào chat. Slide này và câu hỏi kế tiếp mất khoảng 2 đến 3 phút.
- 🎨 Visual hint: TYPOGRAPHIC. Nền tím; line-art trắng hai người đang trò chuyện phía trên tiêu đề.

---

### NUMBERED · Quick check 2
- Kicker: Quick check
- Title: Why not let AI play the user in testing?
- On-slide:
  - A
  - AI cannot read the prototype
  - B
  - Simulated users lean towards pleasant answers
  - C
  - Idealised behaviour hides where real people stumble
  - D
  - AI is no help at all in usability testing
  - E
  - Simulated users often fail tasks, which skews results
  - Answer: B, C
  - Simulated users usually complete every task, which hides what you need to see.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đáp án là B và C, hiện sau một click.
  - B và C là hai lý do chính.
  - A sai vì AI đọc được màn hình, vấn đề là nó không cư xử như người thật.
  - D sai vì AI vẫn giúp được khâu chuẩn bị và gom ghi chú.
  - E sai vì người dùng mô phỏng thường làm được mọi task.

  > Vì sao không để AI đóng vai người dùng khi test? Câu này có hơn một đáp án đúng, mỗi người gõ các chữ cái vào chat.
- 🎨 Visual hint: TYPOGRAPHIC. Năm lựa chọn chữ cái tím, ngăn bằng đường kẻ mảnh; khung đáp án ở dưới hiện sau một click.

---

### Q&A
- Kicker: You want to ask about
- Title: Q&A
- On-slide:
  - Today's content
  - Career direction
  - The course

---

### PRACTICE · Audit, then plan the test
- Kicker: Practice
- Title: Audit first, then plan the test
- On-slide:
  - Homework
  - Audit prototype
  - Audit the prototype against the principles
  - Run the accessibility checklist with AI
  - Homework
  - Write the test plan
  - Write Goals, Signals, Metrics and tasks
  - Book 3 to 5 testers
- Speaker notes:
  - Làm ở nhà, mang đến Lesson 12; đầu buổi đó chúng ta chữa bài này

---

### END
- Kicker: Takeaway
- Title: Audit first, then ask real people
- On-slide:
  - Next session: Test, Report & Wrap-up

---

## Appendix. Slides moved out of the teaching flow

*Chiếu khi học viên hỏi. Các slide này không nằm trong luồng dạy chính.*

---

### DIAGRAM · Six layers of an audit (state, content, flow)
- Kicker: Scope · 2/2
- Title: The six layers of a UX audit
- On-slide:
  - State
  - States beyond the ideal one: empty, loading, error.
  - Are there empty, loading and error states yet?
  - Content
  - Words on the interface: labels, messages, instructions.
  - Are labels consistent with the content voice?
  - Flow
  - The chain of steps a user goes through to complete a goal.
  - Does it match the requirements and the chosen flow?
- Ví dụ: có (trong Delivery App: thiếu trạng thái “không còn khung giờ nào” là layer state; “Đơn hàng” chỗ này nhưng “Order” chỗ kia là layer content; thiếu xác nhận sau khi chọn khung giờ là layer flow.)
- Câu hỏi hay gặp: None.
- Speaker notes:

  > Ba layer còn lại là chỗ AI hay bỏ sót nhất khi dựng, vì chúng cần nhìn ra ngoài một khung hình tĩnh.

  > Ba layer sau:

  - State: màn hình có đủ trạng thái rỗng, đang tải và lỗi không. Màn tĩnh chỉ cho thấy một trạng thái; điều không thấy thì ghi unknown
  - Content: nhãn, thông báo có nhất quán với content voice không
  - Flow: từng bước có khớp requirement và flow bạn đã chọn ở Lesson 7 không

  > Layer nào trong sáu layer bạn nghĩ prototype của mình yếu nhất?
- 🎨 Visual hint: SCHEMATIC. Ba layer còn lại (State, Content, Flow), mỗi layer có một mô tả và một câu hỏi kiểm.

---

### DIAGRAM · Six layers of an audit
- Kicker: Scope
- Title: The six layers of an audit
- On-slide:
  - Heuristic
  - Does it break a heuristic?
  - Accessibility
  - Contrast, focus, touch targets
  - Design system
  - Right tokens and components?
  - State
  - Empty, loading, error
  - Content
  - One voice, one label
  - Flow
  - Matches the chosen flow?
- Ví dụ: có (trong Delivery App, mỗi layer cho ra một finding, như thiếu bước xác nhận sau khi chọn khung giờ, vùng chạm dưới 44 px, hoặc chỗ này ghi “Đơn hàng” còn chỗ kia ghi “Order”)
- Câu hỏi hay gặp:
  - Phải audit đủ sáu layer không? Không. Bạn chọn layer phù hợp với flow, và ghi rõ layer nào chưa rà.
- Speaker notes:

  > Mỗi layer trả lời một câu hỏi riêng. Một màn hình qua được layer này vẫn có thể hỏng ở layer khác.

  - Layer heuristic dùng mười heuristic của Nielsen
  - Layer accessibility xét độ tương phản, focus nhìn thấy được và vùng chạm, theo checklist ở phần 02. Phần đó có ba lượt kiểm riêng
  - Layer design system tìm giá trị thô và component nằm ngoài inventory
  - Layer state và nội dung là hai chỗ AI hay bỏ sót nhất khi dựng
  - Layer flow đối chiếu với flow và requirement bạn đã chọn ở Lesson 7
  - Khoảng 3 phút cho slide này

  > **Qua layer này, màn hình vẫn có thể hỏng ở layer khác.**

  > Bạn nghĩ prototype của mình yếu nhất ở layer nào?
- 🎨 Visual hint: SCHEMATIC. Sáu ô xếp 3 nhân 2, mỗi ô một câu hỏi.

---

### NUMBERED · Metrics in a real test plan
- Kicker: Example
- Title: Metrics in the test plan
- On-slide:
  - Task success
  - 80%
  - Finished without help
  - Target 80%. Below 60%, redesign first.
  - Time on task · illustration
  - 2×
  - No target set
  - Flag anyone above twice the median.
  - SUS
  - 68
  - 0
  - 100
  - Above average
  - A health check, not a pass mark.
  - Baseline: none. Target set by the team, not yet confirmed by a PO (the project has no real PO).
- Ví dụ: có (dự án mẫu Travel Buddy)
- Câu hỏi hay gặp: None.
- Speaker notes:

  > Slide “Từ goal đến metric” ở phần 03 là công thức. Đây là phần metric trong test plan thật của Travel Buddy: cho 8 đến 12 người, năm task theo hành trình.

  > Ba metric chính:

  1. Task success: hoàn thành không cần trợ giúp, mục tiêu 80% trở lên mỗi task, dưới 60% là ưu tiên thiết kế lại
  2. Time on task: không đặt mục tiêu, so tương đối và gắn cờ giá trị cao hơn hai lần median
  3. SUS: 68 trở lên là trên trung bình, dùng để kiểm sức khoẻ chung, không phải ngưỡng đạt

  > Dự án ghi thẳng baseline là chưa có và mục tiêu chưa được PO xác nhận. Ghi rõ điều chưa biết tốt hơn là giả vờ có chuẩn.

  > Metric nào trong plan của bạn chưa có baseline, và bạn ghi nó thế nào?
- 🎨 Visual hint: TYPOGRAPHIC. Ba card số lớn, card cuối tối.

---

### NUMBERED · A test run by AI
- Kicker: Real example · Travel Buddy
- Title: A test round with AI role-play
- On-slide:
  - SEQ, out of 7
  - 4.6
  - target 5.5
  - 1
  - 7
  - Below the target
  - One task was completely blocked (SEQ 1).
  - SUS, out of 100
  - 69.2
  - 0
  - 100
  - One good run lifts it
  - AI personas scored 80, 62.5 and 65.
  - Verdict
  - 0 real people
  - Only hypotheses until real people test it.
  - Source: test report of the Travel Buddy sample project, recorded as simulated.
- Ví dụ: có (test report simulated của dự án mẫu Travel Buddy)
- Câu hỏi hay gặp: None.
- Speaker notes:

  > Slide “AI không đóng vai người dùng” ở phần 03 nói AI không thay được người dùng thật. Đây là một vòng test của Travel Buddy làm đúng điều đó, để bạn thấy nó cho ra loại kết quả nào.

  > Ba con số:

  - SEQ trung bình 4,6 trên 7, thấp hơn mục tiêu 5,5. Một task bị chặn hoàn toàn
  - SUS trung bình 69,2 trên 100: ba persona do AI đóng vai chấm 80, 62,5 và 65, và một lượt chạy tốt kéo điểm lên
  - Số người thật: 0

  > Dự án tự ghi vòng này là simulated. Kết quả chỉ là giả thuyết cần kiểm chứng, chưa qua gate “người thật đã test”. Hai finding nghiêm trọng nhất vẫn có ích để chọn việc cần kiểm chứng.

  > Bạn sẽ ghi gì vào báo cáo để người đọc không nhầm số này với kết quả từ người thật?
- 🎨 Visual hint: TYPOGRAPHIC. Ba card số lớn, card cuối tối.

---

### NUMBERED · A tool that reads code
- Kicker: Example
- Title: Using AI to generate accessibility specs
- On-slide:
  - Component in Figma
  - read by the agent
  - uSpec agent
  - runs locally, over MCP
  - iOS
  - screen reader spec
  - Android
  - screen reader spec
  - Web
  - screen reader spec
  - All three in under two minutes, says the article. It does not describe a step where a person checks the specs.
- Ví dụ: có (blog Uber, 11/03/2026; design system có hàng trăm component trên bảy nền tảng; bài viết không nêu tỷ lệ lỗi hay số spec đã tạo)
- Câu hỏi hay gặp:
  - Đây có phải là audit không? Không. Đây là sinh spec ở lúc thiết kế, để người dựng biết cần gán gì cho screen reader. Việc kiểm tra vẫn là việc của người.
- Speaker notes:

  > Uber dùng AI cho một việc cụ thể: viết spec screen reader cho component, thay vì để từng người làm thủ công trên từng nền tảng.

  - Mỗi phần của spec có một skill riêng. Riêng phần screen reader, agent nạp tài liệu tham khảo của từng nền tảng trước khi phân tích
  - Một lần chạy sinh spec screen reader cho iOS, Android và Web trong dưới hai phút, theo bài viết.
  - Bài viết ghi rằng AI chọn từ các API đã có tài liệu, thay vì đoán tên thuộc tính
  - Bài viết không mô tả ai kiểm tra spec được sinh ra, nên mình không suy ra rằng spec đã chính xác
  - Mình dùng slide này để nói rằng AI làm tốt khi đầu vào có cấu trúc, như một design system
  - Khoảng 2 phút cho slide này

  > Design system của bạn có đủ cấu trúc để AI sinh spec từ đó không?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, bốn dòng.

---

### NUMBERED · A scan-and-fix loop
- Kicker: Real example · Deque
- Title: A scan, fix, rescan loop
- On-slide:
  - Scan
  - Fix
  - Rescan
  - AI coding tools run axe and get fix suggestions in the editor
  - 20–40%
  - fewer hours spent on fixes, by Deque’s own report
  - No sample, time period or baseline given
- Ví dụ: có (trang Deque về Axe MCP Server; bài “Vibe fixing”, 16/09/2025; cả hai đều là nội dung của vendor)
- Câu hỏi hay gặp:
  - Con số 40% đáng tin không? Đây là số vendor tự báo cáo, không có mẫu hay baseline. Chỉ dùng nó để thấy cách người ta đang làm, chưa phải bằng chứng về hiệu quả.
- Speaker notes:

  > Điều đáng học ở đây là vòng lặp. AI không tự nghĩ ra cách sửa đúng. Nó quét bằng công cụ đo được, sửa, rồi quét lại.

  - Trang Deque ghi ít hơn 20 đến 30% giờ cho issue tự động, và ít hơn 30 đến 40% khi mở rộng sang issue tìm thủ công
  - Bài “Vibe fixing” mô tả vòng analyze, remediate, rồi reanalyze. Ví dụ trong bài là một component React dựng từ Figma
  - Cả hai nguồn đều là nội dung của vendor bán công cụ này
  - Khoảng 2 phút cho slide này

  > Prototype của bạn đã có vòng “đo rồi mới sửa” chưa?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, bốn dòng.

---

### MILESTONE · Audit hunt
- Status: Ẩn trên deck.
- Kicker: Activity
- Title: Audit Hunt
- On-slide:
  - Find and score the problems on one Delivery App screen.
- Ví dụ: có (trong Delivery App, màn “Chọn thời gian giao” có vài vấn đề cài sẵn như thiếu state, nhãn lệch, vùng chạm nhỏ)
- Câu hỏi hay gặp:
  - Không tìm được lỗi nào thì sao? Bạn đối chiếu theo sáu layer trong bảng, hỏi từng layer một.
- Speaker notes:

  > Màn này có vài vấn đề được cài sẵn. Bạn tự tìm trong hai phút, rồi gán layer và severity cho từng vấn đề.

  - Hai phút tự tìm, một phút đối chiếu với bản nháp AI soạn (AI chạy với principle-checks.md và accessibility-rules.md), rồi hai phút công bố đáp án.
  - Mỗi người đếm xem AI sai bao nhiêu finding và bỏ sót bao nhiêu.
  - Màn hình nằm ở slide kế tiếp và đáp án ở slide sau đó. Nguồn của màn hình là assets/templates/audit-hunt/screen.html, và bản nháp này chưa thử với lớp.
  - Dữ liệu là hư cấu, nên đừng dán tài liệu bảo mật vào.

  > **Đếm lỗi của AI, đừng chỉ đọc kết quả.**
- 🎨 Visual hint: TYPOGRAPHIC. Milestone layout nền purple, số phút lớn.

---

### IMAGE · Audit hunt screen
- Status: Ẩn trên deck.
- Kicker: Sample screen
- Title: Screen to audit
- On-slide:
  - The Delivery App's “Choose delivery time” screen.
  - Order
  - Cart
  - Delivery
  - Payment
  - Choose delivery time
  - Today
  - Note for the driver
- Ví dụ: có (trong Delivery App, màn chọn khung giờ giao trên điện thoại, có bảy vấn đề cài sẵn ở nhiều layer.)
- Câu hỏi hay gặp:
  - Màn này có trạng thái rỗng hay lỗi không? Màn tĩnh chỉ cho thấy một trạng thái; điều không thấy trong ảnh thì ghi unknown.
- Speaker notes:

  > Đây là màn hình bạn audit trong hai phút. Mỗi vấn đề, bạn ghi layer và severity. Chỉ ghi điều bạn thấy được trên màn hình.

  - Màn hình có bảy vấn đề cài sẵn, nằm ở nhiều layer khác nhau
  - Màn tĩnh không cho thấy trạng thái rỗng, đang tải và lỗi; điều không thấy thì ghi unknown
  - Màn hình được nhúng vào slide dưới dạng khung điện thoại từ screen.html
  - Khoảng 2 phút cho slide này
- 🎨 Visual hint: REAL. Khung điện thoại 390 px đặt giữa slide, nền paper-deeper, không chú thích.

---

### NUMBERED · Audit hunt answers
- Status: Ẩn trên deck.
- Kicker: Answers
- Title: Seven planted problems
- On-slide:
  - 1
  - No cut-off shown · flow · severity 4
  - 2
  - Locked time slot with no reason · P1 · severity 3
  - 3
  - Focus not visible · P33 · severity 3
  - 4
  - Small touch target · P34 · severity 2
  - 5
  - “Purchase” label does not match “Order” · content · severity 2
  - 6
  - Raw colour on button · design system · severity 1
  - 7
  - Placeholder too faint · P30 · severity 2
- Ví dụ: có (trong Delivery App, vấn đề 1 nặng nhất vì khách thanh toán xong mới biết không đổi được khung giờ)
- Câu hỏi hay gặp:
  - Mình chấm lệch một bậc thì sao? Bình thường. Lệch hai bậc trở lên thì bạn nêu lý do.
  - AI hay bỏ sót vấn đề nào nhất? Thường là vấn đề flow (số 1), vì phải đối chiếu với requirement chứ không chỉ nhìn ảnh.
- Speaker notes:

  > Slide này nằm ở Appendix, dùng khi bạn chạy Audit Hunt.

  > Mình sẽ đối chiếu từng vấn đề. Bạn đếm xem AI bỏ sót mấy vấn đề và sai mấy finding.

  - Vấn đề 1 chỉ thấy được khi so với requirement của flow ở Lesson 7.
  - Vấn đề 5 và 6 cùng nằm ở một nút. Khi AI tự dựng một thứ, nó thường kéo theo thứ khác. Nút này còn có chữ trắng trên nền cam với tương phản khoảng 3,6:1, chưa nằm trong bảy điểm cài sẵn.
  - Trong lần chạy thử của chương trình, AI tìm lại được cả bảy vấn đề, nhưng chấm lệch severity ở vấn đề 1, 2 và 6.
  - Severity chỉ là gợi ý, và lệch một bậc là bình thường.
  - Mỗi người đếm số lỗi của AI để biết AI đáng tin đến đâu với loại task này.
  - Khoảng 2 phút cho slide này

  > **Đếm lỗi của AI, đừng chỉ đọc kết quả.**
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, bảy dòng với số lớn, mỗi dòng gồm vấn đề, tiêu chí hoặc layer và severity.

---

## Not in the built deck

*Các slide này có trong outline cũ nhưng không có trong deck hiện tại. Giữ lại để tham khảo, chưa dựng.*

---

### IMAGE · Audit on real screens
- Kicker: Ví dụ
- Title: Một audit\n*trên màn hình thật*
- On-slide: Ba trong tám màn hình đã audit của Travel Buddy (Home, Plan, Connect), kèm mười một finding và chú giải severity.
- Ví dụ: có (dự án mẫu Travel Buddy)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Màn Connect có nhiều ghim nhất và là màn nặng nhất.
  - Khi chỉ một người chạy audit, mức severity mới chỉ là điểm xuất phát. Bạn cần ít nhất ba người chấm riêng rồi so sánh.

  > Nếu ghim finding lên màn hình của bạn, màn nào sẽ có nhiều ghim nhất?
- 🎨 Visual hint: SCHEMATIC. Ba ảnh điện thoại cạnh nhau, chú giải bên dưới.

---

### NUMBERED · Ten heuristics
- Kicker: Tham khảo
- Title: Mười *heuristic* của Nielsen
- On-slide:
  - 01 · Trạng thái hệ thống: luôn cho người dùng biết điều gì đang diễn ra
  - 02 · Khớp thế giới thực: dùng ngôn ngữ và khái niệm người dùng đã quen
  - 03 · Kiểm soát và tự do: có lối thoát và hoàn tác khi người dùng bấm nhầm
  - 04 · Nhất quán và chuẩn: cùng một thứ thì dùng cùng tên, cùng cách làm
  - 05 · Ngăn lỗi: thiết kế sao cho lỗi khó xảy ra ngay từ đầu
  - 06 · Nhận ra, không phải nhớ: hiện sẵn lựa chọn để người dùng khỏi phải nhớ
  - 07 · Linh hoạt và hiệu quả: có đường tắt cho người dùng đã thành thạo
  - 08 · Gọn và tối giản: bỏ thông tin không cần cho việc đang làm
  - 09 · Giúp sửa lỗi: báo lỗi rõ vấn đề và nói cách sửa
  - 10 · Trợ giúp và tài liệu: người dùng tìm được hướng dẫn đúng lúc cần
- Ví dụ: bản nháp (Delivery App: không có xác nhận sau khi chọn khung giờ là vi phạm heuristic 01; không đổi được sau khi thanh toán là vi phạm 03; nhãn nút khác nhau giữa hai màn hình là vi phạm 04)
- Câu hỏi hay gặp:
  - Phải thuộc cả mười không? Không cần thuộc lòng. Bạn chỉ cần nhận ra khi AI gán nhãn đúng hay sai, và có thể để danh sách này cạnh `principles.md`.
  - Mười heuristic có thay được principle riêng không? Không. Heuristic đúng với mọi sản phẩm, còn principle riêng cho biết sản phẩm này chấp nhận đánh đổi điều gì.
- Speaker notes:

  > AI báo một finding là "vi phạm nhất quán". Muốn biết nhãn đó đúng hay sai, bạn cần nắm đủ mười heuristic, không chỉ ba cái hay gặp.

  - Mười heuristic của Nielsen là chuẩn chung để chấm một giao diện
  - Ví dụ Delivery App dùng ba heuristic: 01 trạng thái hệ thống, 03 kiểm soát và tự do, 04 nhất quán
  - Hai cái dễ nhầm nhất là 01 (hệ thống không báo gì) và 04 (hai nơi nói khác nhau)
  - Mỗi finding chỉ gắn đúng một heuristic
  - Khoảng 2 phút cho slide này

  > Trong mười heuristic này, cái nào hay bị vi phạm nhất ở sản phẩm bạn đang làm?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, hai cột năm hàng; số in nghiêng purple, tên heuristic in đậm, giải thích ngắn bên dưới.

---

### IMAGE · Two screens, one cause
- Kicker: Ví dụ thật · Travel Buddy
- Title: Hai màn,\n*một nguyên nhân*
- On-slide:
  - Ảnh màn Connect và màn chia sẻ nhật ký
  - Severity 4: màn Connect không tìm được một người
  - Severity 4: màn chia sẻ nhật ký chỉ có ba người cố định
- Ví dụ: có (dự án mẫu Travel Buddy)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cả hai màn cùng thiếu mẫu tương tác "tìm một người và mời họ", nên mình sửa một mẫu dùng chung thay vì sửa hai lần

  > Trong các finding của bạn, hai cái nào thật ra cùng một nguyên nhân?
- 🎨 Visual hint: SCHEMATIC. Hai ảnh điện thoại bên trái, hai finding bên phải.

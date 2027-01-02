---
title: "Audit & Test Plan"
lesson_file: "test-with-real-users-lesson.md"
level: ""
slide_count: 62
duration: "90 min"
status: draft
built_deck: "https://claude.ai/artifact/XnVV5JPT8DdVUhCyCKop2v"
last_synced: 2027-01-01
---

## Session metadata

| Field | Value |
|---|---|
| Program | AI Design Workflow |
| Track / session | Lesson 11, online, 90 phút; 7 đến 8 người (designer, PO, PM) |
| Stage | Deliver |
| Prior session | Lesson 10: Build the Prototype |
| Next session | Lesson 12: Test, Report & Wrap-up |
| Running example | project Delivery App hư cấu, dùng cho màn “Choose delivery time” (workflow audit, prompt mẫu, Audit Hunt); ảnh app Grab từ bản review của giảng viên (23/11/2026); dự án mẫu Travel Buddy; ví dụ trong speaker notes là tình huống chung để không cần biết trước sản phẩm; business question từ Lesson 3 (khách mới không đặt lại sau đơn đầu tiên, 41% đặt đơn thứ hai trong 30 ngày); ví dụ accessibility cần khác bối cảnh thì dùng một màn healthcare hoặc finance hư cấu, ghi rõ là hư cấu |
| Ngôn ngữ | Chữ trên slide là tiếng Anh, speaker notes là tiếng Việt |
| Chia giờ `[to confirm]` | UX Audit 25, accessibility 20, usability test 30, hỏi đáp, practice và close 15 |
| Không có trong buổi | Reflection cá nhân; slide reflection nằm ở buổi 12 |

---

## Slides

### COVER
- Slide: 1 (`s01`)
- Year: 2026 · UX Level Up
- Stage: Deliver
- Title: Audit &\n*Test Plan*
- Subtitle: Audit the prototype, check accessibility and prepare to test with real people
- Ví dụ: Không cần. Slide chào và giới thiệu buổi.
- Câu hỏi hay gặp: None.
- Right panel photo: Ảnh bàn tay cầm sticky note "Run a usability test" (david-travis, Unsplash)

---

### AGENDA
- Slide: 2 (`agenda`)
- Kicker: Roadmap
- Title: Today's\n*session*
- On-slide:
  - 01 · UX Audit with AI
  - 02 · Accessibility with AI
  - 03 · Usability test with real people
- Ví dụ: Không cần. Slide định hướng.
- Câu hỏi hay gặp: None.
- Speaker notes:

  Buổi này có ba phần. Chúng ta đi từ UX Audit cùng AI đến lúc chuẩn bị test với người thật.

  1. Chúng ta làm UX Audit cùng AI, dựa trên bốn bộ tiêu chí, mỗi bộ là một file markdown.
  2. Với accessibility, chúng ta dùng một checklist, kiểm ba lượt, rồi bàn xem khi nào nên tin kết quả của AI.
  3. Chúng ta đi qua usability test với người thật, từ test plan đến lúc có recording.

  Câu hỏi cho lớp: Chúng ta đã có ai để mời test chưa?
- 🎨 Visual hint: TYPOGRAPHIC. Ba dòng đánh số lớn.

---

### MILESTONE · Ice breaker
- Slide: 3 (`ice`)
- Num: 5
- Title: Ice Breaker
- Sub: Tell us about a time your team vibe coded your product and then got complaints from users or stakeholders.
- Ví dụ: Không cần. Mỗi người kể trải nghiệm riêng.
- Câu hỏi hay gặp: None.
- Speaker notes:

  - Cả lớp có năm phút, mỗi người nói tên rồi kể trong một câu.
  - Giảng viên group các câu trả lời theo kiểu vấn đề, ví dụ thiếu state, nhãn lệch, điều hướng không thống nhất, nội dung giả.
  - Bảng kiểu vấn đề này sẽ được dùng lại ở phần đầu tiên.

  Chúng ta giữ bảng này lại, lát nữa quay lại khi nói về chuyện kiểm tra.

  Câu hỏi cho lớp: Bạn kể một lần AI dựng giúp một sản phẩm trông đã xong, nhưng người dùng vẫn gặp vấn đề. Vấn đề đó là gì?
- 🎨 Visual hint: Nền tím; line art trắng hai người đang trò chuyện phía trên tiêu đề, một câu căn giữa bên dưới.

---

### DIAGRAM · Verification bottleneck
- Slide: 4 (`s05`)
- Kicker: The bottleneck has moved
- Title: Before and after AI
- On-slide:
  - Before AI: The bottleneck is in making the product (implementation).
  - After AI: Making a product is faster and takes less effort, but checking it (verification) still costs the team effort if we have no rules for what is right or wrong.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:

  AI làm cho việc build sản phẩm và tính năng nhanh hơn, ít tốn effort hơn. Nhưng việc kiểm tra thì không giảm effort theo.

  Ví dụ: AI dựng mười màn hình trong vài phút, còn kiểm tra màn nào đúng thì vẫn mất công như trước.

  - Hình này so sánh trước và sau AI: điểm nghẽn chuyển từ implementation sang verification.
  - Với chúng ta, AI tạo mười hướng trong vài phút, nhưng chọn hướng đúng và kiểm tra với người dùng thật thì không nhanh theo.
  - Làm ra output đỡ tốn effort hơn, nên phần effort dồn sang bước kiểm tra.

  Câu hỏi cho lớp: Ở project của chúng ta, ai đang kiểm tra những gì AI hoặc team dựng ra?
- 🎨 Visual hint: SCHEMATIC. Hình hai ống: trước AI nút thắt ở implementation, sau AI implementation rộng ra còn verification vẫn hẹp.

---

### STATEMENT · Why UX gets skipped
- Slide: 5 (`skipped`)
- Kicker: Reality
- Title: Fast to implement,\n*UX gets skipped*
- On-slide:
  - Nhãn trong hình: + feature (bốn khối), UX foundation
- Ví dụ: cần ví dụ: một tình huống thật của team product (đã ẩn danh) khi tính năng được chồng lên tính năng và người dùng không hài lòng
- Câu hỏi hay gặp: None.
- Speaker notes:

  Ở nhiều team bây giờ, ai cũng làm được design và prototype, từ product đến developer.

  - Vì implement nhanh, UX thường bị bỏ qua ở nhiều giai đoạn.
  - Khi có vấn đề, team hay build thêm tính năng thay vì nghĩ tới việc quay lại iterate, nhất là bây giờ AI build rất nhanh.
  - Kết quả là người dùng không hài lòng với những gì team giao ra.
  - Vì vậy team cần có người rà soát và kiểm chứng.

  Rà soát UX không còn là bước phụ nữa.

  Chuyển từ slide xuống notes:

  - Team cứ chồng thêm tính năng mới lên nhau mà không xem lại nền UX bên dưới.
- 🎨 Visual hint: SCHEMATIC. Nền đen, chữ trắng; các khối "+ feature" chồng lệch lên một nền "UX foundation" đang nứt.

---

### COMPARE · Audit or test
- Slide: 6 (`audit-or-test`)
- Kicker: Method
- Title: Audit *or* usability test?
- On-slide:
  - UX Audit: You and AI flag what looks suspicious.
  - Usability test: Real people show which ones are real.
  - Audit first, so users’ time goes to what the audit could not answer.
- Ví dụ: cần ví dụ: deck hiện không có ví dụ cho slide này
- Câu hỏi hay gặp: None.
- Speaker notes:

  Audit cho chúng ta danh sách những chỗ nên nghi ngờ. Test cho chúng ta biết chỗ nào là vấn đề thật.

  - Audit có giới hạn: một chỗ vi phạm heuristic hoặc principle chưa chắc là vấn đề thật.
  - Test cũng có giới hạn: mẫu nhỏ nên chỉ cho chúng ta tín hiệu.
  - Prototype mới chứng minh được đường chính, phần “Known gaps” vẫn còn đó.

  Vì vậy audit chỉ ra chỗ cần nghi ngờ, rồi test cho biết chỗ nào là thật.

  Câu hỏi cho lớp: Hôm nay chúng ta định đi theo thứ tự nào với prototype, và vì sao?

  Chuyển từ slide xuống notes:

  - Bạn và AI làm UX audit trong vài giờ, ít tốn effort hơn, để chỉ ra những chỗ đáng nghi.
  - Usability test thì nhờ người thật làm task, để biết họ có gặp vấn đề không và vì sao.
- 🎨 Visual hint: SCHEMATIC. Hai cột: màn hình cắm cờ dưới kính lúp, và một người đi vào màn hình rồi bị kẹt.

---

### SECTION DIVIDER · UX Audit with AI
- Slide: 7 (`d02`)
- Num: 01
- Title: UX Audit\n*with AI*
- Sub: AI drafts the findings; you filter and score them.
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  Câu hỏi cho lớp: Mọi người đã nghe UX audit chưa?

  Câu hỏi cho lớp: Theo bạn, nó khác usability test ở đâu?

  Câu hỏi cho lớp: Bạn đã từng audit màn hình nào, tìm ra lỗi gì?
- 🎨 Visual hint: TYPOGRAPHIC. Nền paper-deeper, số phần lớn.

---

### NUMBERED · What is a UX audit
- Slide: 8 (`what-audit`)
- Kicker: Definition
- Title: UX Audit\n*what is it?*
- On-slide:
  - WHAT:
    - Re-checking the experience of a built product against an agreed set of criteria.
    - Recording problems with evidence and severity.
  - WHY:
    - Catch early the experiences missed during fast AI implementation
    - Without this step, we lose control of what AI creates. And users will be the first to find the bugs.
  - WHEN:
    - After building the prototype, before the usability test.
    - Not needed when: the change is on one small screen only, or has little business impact.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 1 câu (xem speaker notes)
- Speaker notes:

  Một người ở team product mở prototype ra và thấy nút Confirm nằm ngoài Design System. Đó là một finding của audit chứ không phải ý kiến cá nhân.

  - Heuristic evaluation chấm trải nghiệm theo những design standard được dùng rộng rãi. Bảng mười heuristic nằm ở tài liệu tham khảo.
  - UX Audit rộng hơn. AI đối chiếu màn hình với bốn bộ tiêu chí, còn các bộ tiêu chí nằm trong rules files mà chúng ta cùng team set up.
  - Đầu ra là danh sách finding có evidence và severity, không phải nhận xét chung chung.
  - Nên audit sau khi dựng prototype và trước usability test, vì AI dựng nhanh thì chỗ bị bỏ sót cũng nhiều. Thiếu bước này, người dùng sẽ là người đầu tiên phát hiện lỗi.
  - Không cần audit khi thay đổi chỉ nằm ở một màn hình nhỏ hoặc ít ảnh hưởng tới business.
  - AI giúp soạn bản nháp finding kèm evidence theo tiêu chí chúng ta đặt. Còn quyết severity cuối, hay kết luận người dùng có thật sự gặp vấn đề không, thì AI không làm được.

  Audit cho chúng ta danh sách chỗ nên nghi ngờ, chưa phải kết luận.

  Nếu học viên hỏi “UX Audit khác heuristic evaluation ở đâu?”, trả lời: Heuristic evaluation là một method nằm trong audit. Audit còn xét cả accessibility, design system, state, nội dung và flow.
- 🎨 Visual hint: THREE COLUMNS. Ba cột What, Why, When, không icon.

---

### IMAGE · A traditional UX audit
- Slide: 9 (`trad-ux-audit`)
- Kicker: Example
- Title: UX Audit *done by hand*
- On-slide:
  - Ảnh bảng UX audit làm tay trên spreadsheet: mỗi dòng là một vấn đề, kèm trang, heuristic, mức severity và số chuyên gia nhắc tới. File ảnh: assets/trad-ux-audit-table.webp
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:

  Đây là cách làm UX Audit truyền thống: một bảng tính, mỗi dòng ghi một vấn đề của sản phẩm.

  - Các cột gồm trang, vấn đề, heuristic bị vi phạm, mức severity, số chuyên gia nhắc tới và cột Recommendations. Màu đỏ càng đậm thì vấn đề càng nặng, và dòng đậm nhất ghi “Requires IMMEDIATE FIX”.
  - Ở ví dụ này, vấn đề nặng nhất là link trông không khác gì chữ thường, và có năm chuyên gia cùng nhắc tới.
  - Cột Recommendations vẫn để trống. Điền bảng kiểu này mất nhiều thời gian vì từng dòng phải có người xem màn hình, chọn heuristic và chấm mức độ.
  - Với AI, chúng ta vẫn giữ cấu trúc này. Khác ở chỗ AI soạn bản nháp từng dòng kèm evidence, còn chúng ta kiểm tra và quyết severity cuối.

  Câu hỏi cho lớp: Nhìn bảng này, cột nào AI soạn nháp được và cột nào chúng ta vẫn phải tự quyết?
- 🎨 Visual hint: REAL. Một ảnh bảng, gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

---

### DIAGRAM · Criteria stack
- Slide: 10 (`criteria`)
- Kicker: Inputs
- Title: Criteria for a UX audit
- On-slide:
  - 01 · Heuristics: Used for any product.
  - 02 · Principles: The product's own principles and business constraints.
  - 03 · Accessibility: Checklist WCAG
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 2 câu (xem speaker notes)
- Speaker notes:

  Khi audit, chúng ta không hỏi AI “màn này có ổn không”. Chúng ta đưa cho nó các bộ tiêu chí và nhờ nó đối chiếu từng dòng. Slide này có ba card: Heuristics, Principles và Accessibility. Bộ thứ tư là quy tắc riêng của công ty, thêm vào từ P47.

  - Heuristics và principle của product nằm trong principle-checks.md, mỗi dòng đã có ID từ Lesson 4.
  - Card Principles gồm principle riêng của product và constraints từ phía Business. Business principle đến từ Lesson 4. Nếu chưa có business thật thì chúng ta ghi “assumed”.
  - Accessibility nằm trong accessibility-rules.md, chúng ta sẽ mở file này ở phần 02.
  - Nhờ có ID mà mọi thứ liên kết được với nhau: mỗi finding ghi ID của tiêu chí, và trên hub, ID tự biến thành link.
  - AI đối chiếu từng màn với từng dòng nhanh hơn một người. Nhưng tiêu chí nào áp dụng cho sản phẩm của chúng ta thì AI không quyết định được.

  Ví dụ: một màn không báo gì sau khi bạn bấm nút là vi phạm P1; focus không nhìn thấy là vi phạm P33; giấu một khoản phí đến bước cuối là vi phạm principle của product.

  Nếu học viên hỏi “Mỗi bộ tiêu chí là một file à?”, trả lời: Đúng. Mỗi bộ là một file markdown, mỗi dòng có một ID để finding ghi lại.

  Nếu học viên hỏi “Công ty em đã có checklist riêng thì sao?”, trả lời: Chúng ta đưa vào file của bộ đó và thêm ID mới, AI sẽ đọc theo đúng file.

  Câu hỏi cho lớp: Bộ tiêu chí nào trong project của chúng ta vẫn còn là một file trống?
- 🎨 Visual hint: THREE CARDS. Ba card cùng cấp: minh hoạ line art ở trên, số, tiêu đề và mô tả ở dưới.

---

### DIAGRAM · Severity scale
- Slide: 11 (`severity`)
- Kicker: Rating scale
- Title: Severity scale 0 to 4
- On-slide:
  - 0 · Not a problem
  - 1 · Cosmetic
  - 2 · Minor
  - 3 · Major, prioritise the fix
  - 4 · Critical, fix before release
  - You pick the score based on frequency, impact and persistence.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 2 câu (xem speaker notes)
- Speaker notes:

  Thang này quyết định chúng ta sửa gì trước. Chúng ta cũng sẽ dùng lại thang này để xếp finding sau test.

  Ví dụ: điểm 3 là một màn hình trống mà không cho người dùng biết phải làm gì tiếp; điểm 4 là người dùng trả tiền rồi mới thấy một điều kiện quan trọng.

  - Điểm 0 đến 4 là thang của Nielsen Norman Group.
  - Có ba điều giúp chúng ta chọn điểm: tần suất (bao nhiêu người có thể gặp), tác động (người dùng hoàn thành được task hay bỏ dở) và tính lặp lại (gặp một lần hay lần nào cũng gặp).
  - Mỗi điểm nên kèm một dòng lý do, ví dụ “3, vì người dùng bỏ dở task mà không biết vì sao”.
  - AI đề xuất điểm kèm lý do, còn điểm cuối do chúng ta quyết.

  Nghĩa là AI đề xuất, còn chúng ta quyết định.

  Nếu học viên hỏi “AI có chấm severity được không?”, trả lời: AI đề xuất được, nhưng chúng ta quyết điểm cuối vì AI không biết hậu quả với người dùng và business của chúng ta.

  Nếu học viên hỏi “Hai finding cùng điểm thì sửa cái nào trước?”, trả lời: Chúng ta sửa cái nhiều người có thể gặp hơn, hoặc cái nằm ở layer rộng hơn.

  Câu hỏi cho lớp: Finding nào ở prototype của chúng ta có thể là điểm 4?
- 🎨 Visual hint: SCHEMATIC. Thang năm nấc ngang từ 0 đến 4.

---

### IMAGE · Severity on a real screen
- Slide: 12 (`ex-severity`)
- Kicker: Example
- Title: Severity *on screen*
- On-slide:
  - 1 · Severity 4: The list has no search or filter. To find a specific person you have to scroll the whole list
  - 3 · Severity 3: The list mixes people from several cities. A Chiang Mai trip still shows people in Hanoi
  - 5 · Severity 2: The “X% match” badge does not explain what it is. Numbers from 64% to 95% with no basis given
- Ví dụ: có (dự án mẫu Travel Buddy; level gốc Critical, Minor, Cosmetic quy về thang 0 đến 4)
- Câu hỏi hay gặp: None.
- Speaker notes:

  Chúng ta đã có thang severity, giờ áp vào màn hình thật thì sao? Đây là một màn hình có ba finding ghim đúng chỗ xuất hiện. Bạn không cần biết sản phẩm này, chỉ cần xem mỗi finding được chấm điểm thế nào. Số trong vòng tròn là mã finding.

  Ba finding, từ nặng đến nhẹ:

  - Severity 4 (ghim 1): lỗi này chặn một task chính, nên cả tần suất lẫn tác động đều cao.
  - Severity 3 (ghim 3): người dùng thấy kết quả không khớp với điều họ cần, nên rất dễ chọn nhầm.
  - Severity 2 (ghim 5): một nhãn chưa rõ nghĩa, nhưng người dùng vẫn đi tiếp được.

  Mỗi finding có ghim trên ảnh nên developer và PO nhìn là biết lỗi ở đâu, không cần đoán.

  Câu hỏi cho lớp: Finding nặng nhất trong audit của chúng ta sẽ ở severity mấy, và chúng ta ghim nó ở đâu trên màn hình?
- 🎨 Visual hint: SCHEMATIC. Ảnh điện thoại (màn Connect · Browse của Travel Buddy) có ghim 1, 3, 5 ở bên trái, ba finding ở bên phải.

---

### PROCESS · How to run an audit with AI
- Slide: 13 (`how-audit`)
- Kicker: How to
- Title: Running an audit with AI
- On-slide:
  - 1 · You · Look first: Note what you see before AI does
  - 2 · You to AI · Give inputs: Screens, criteria files, requirements
  - 3 · AI · Get a table: Screen, criterion ID, evidence, severity
  - 4 · You · Three gates: On screen? Breaks a criterion? Real users hit it?
  - 5 · You · Check again: What AI got wrong or missed
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 3 câu (xem speaker notes)
- Speaker notes:

  Chúng ta không hỏi AI “màn này có ổn không”. Chúng ta đưa nó màn hình và các file tiêu chí, rồi yêu cầu nó trả về một bảng có evidence.

  Năm bước trên slide: chúng ta tự rà 5 phút để có mốc so sánh, đưa AI màn hình cùng file tiêu chí và requirement, nhận bảng finding, lọc finding qua ba gate, rồi kiểm lại chỗ AI làm sai hoặc bỏ sót.

  - Input có bốn phần: màn hình (HTML nếu có), principle-checks.md và accessibility-rules.md, business principle, và requirement của flow.
  - Output là bảng finding gồm màn, finding, ID tiêu chí, evidence, severity đề xuất kèm lý do, và layer cần sửa.
  - Điều gì không thấy được trong code hay ảnh thì AI ghi unknown. AI cũng liệt kê những tiêu chí cần người kiểm.
  - Ba gate là: thấy được trên màn hình không, vi phạm tiêu chí đã gán không, người dùng thật có gặp không.
  - Finding nào không qua được gate thì bỏ, hoặc đổi thành hypothesis để hỏi ở usability test.
  - Số lỗi của AI cho chúng ta biết mức độ đáng tin của nó với loại task này.
  - Mẫu prompt nằm trong tài liệu tham khảo.
  - Việc đếm lỗi của AI chúng ta làm ở bài về nhà, trên chính prototype của từng người. Audit Hunt trong Appendix là bản tập trước nếu lớp còn thời gian.

  Ví dụ: chúng ta tự ghi ba điều; AI nhận màn HTML, principle-checks.md và accessibility-rules.md rồi trả một bảng finding; chúng ta đếm hai finding sai và hai điều chúng ta thấy mà AI bỏ sót.

  Nếu học viên hỏi “Ba gate là gì?”, trả lời: Một là finding có thấy được trên màn hình không. Hai là nó có vi phạm tiêu chí đã gán không. Ba là người dùng thật có gặp không.

  Nếu học viên hỏi “Tại sao phải tự rà trước?”, trả lời: Để chúng ta có mốc so sánh với AI và đếm được lỗi của nó.

  Nếu học viên hỏi “Không đưa requirement của flow thì sao?”, trả lời: AI dễ bỏ sót finding về flow, vì nó phải đối chiếu với requirement. Lần chạy thử của chương trình có đưa requirement vào prompt, còn bỏ ra thì chưa thử.

  Câu hỏi cho lớp: Flow chính trong prototype của chúng ta có bao nhiêu màn cần audit?

  Chuyển từ slide xuống notes:

  - Bạn tự rà 5 phút trước rồi mới hỏi AI.
  - AI trả về bảng finding gồm màn hình, ID tiêu chí, evidence và severity đề xuất.
  - Bạn lọc finding qua ba gate: thấy được trên màn hình, vi phạm đúng tiêu chí đã gán, và người dùng thật sẽ gặp.
- 🎨 Visual hint: SCHEMATIC. Năm bước ngang, mỗi bước một hình: con mắt, file đưa cho AI, bảng finding, mũi tên qua ba gate, kính lúp trên một trang. Nhãn phía trên ghi ai làm.

---

### IMAGE · AI audit on a live environment
- Slide: 14 (`ex-audit-browser`)
- Kicker: Common example
- Title: Auditing on the PROD/SIT environment
- On-slide:
  - Use this when you have access to the test or production environment.
  - 01 · Access: You have login access, or let AI use its browser access mode.
  - 02 · Needs a workaround: Each needs its own workaround, e.g. test accounts, read-only access.
  - 03 · A prioritised list: AI checks against the principles and returns an audit list with priorities.
- Ví dụ: Không cần. Slide ví dụ về cách làm.
- Câu hỏi hay gặp: None.
- Speaker notes:

  Designer còn có một cách làm khác: audit ngay trên môi trường test hoặc production, thay vì trên prototype hay ảnh chụp.

  - Chúng ta cần có quyền đăng nhập vào môi trường đó, hoặc dùng chế độ truy cập trình duyệt của AI.
  - Cách này thường cần workaround riêng cho từng môi trường, ví dụ tài khoản thử, dữ liệu giả và quyền chỉ đọc.
  - AI duyệt qua các màn, đối chiếu với principle của chúng ta và trả danh sách audit kèm mức ưu tiên.
  - Lưu ý: chỉ làm khi công ty cho phép, và đừng đưa thông tin đăng nhập thật cho công cụ AI khi chưa được duyệt.

  Câu hỏi cho lớp: Môi trường nào của chúng ta có thể cho AI truy cập an toàn?
- 🎨 Visual hint: THREE CARDS. Ba card line art.

---

### IMAGE · AI audit from a screen recording
- Slide: 15 (`ex-audit-record`)
- Kicker: Common example
- Title: Auditing from a screen recording
- On-slide:
  - A way other designers avoid capturing every screen.
  - 01 · Record the screen: You record the flow instead of capturing each screen.
  - 02 · AI pulls the frames: AI uses the video to pull out the important screens.
  - 03 · Check the principles: AI compares each frame with the principles and returns a findings list.
- Ví dụ: Không cần. Slide ví dụ về cách làm.
- Câu hỏi hay gặp: None.
- Speaker notes:

  Nhiều designer khác hay làm cách này: thay vì chụp từng màn hình rồi đưa cho AI, họ quay màn hình lúc đi qua flow rồi nhờ AI lấy ra các màn quan trọng từ video đó.

  - Chúng ta quay màn hình khi đi qua flow chính, từ màn đầu đến màn cuối.
  - AI dựa vào video để lấy ra các khung hình cần xem, thay cho việc chúng ta chụp từng màn.
  - AI đối chiếu từng khung hình với principle của chúng ta, giống bước audit ở slide “Running an audit with AI”, rồi trả danh sách finding.
  - Chúng ta vẫn mở lại khung hình AI trích để kiểm. Điều không thấy trong video thì AI phải ghi unknown.

  Câu hỏi cho lớp: Flow nào của chúng ta quay lại thì nhanh hơn chụp từng màn?
- 🎨 Visual hint: THREE CARDS. Ba card line art.

---

### IMAGE · AI audit on FigJam
- Slide: 16 (`ex-audit-figjam`)
- Kicker: Example
- Title: AI Audit *on FigJam*
- On-slide:
  - Audit on FigJam: Figma connects an AI tool via MCP, and AI evaluates against design principles
- Ví dụ: có (dự án mẫu Travel Buddy, flow đặt ghế bãi biển)
- Câu hỏi hay gặp: None.
- Speaker notes:

  Ngoài audit trên môi trường thật và audit từ video, còn một cách nữa: học viên audit ngay trên FigJam.

  Cách làm:

  - Học viên đặt các màn hình của flow lên FigJam theo đúng thứ tự. Flow trong hình chỉ là mẫu, nên bạn nhìn cách sắp xếp chứ không cần đọc nội dung.
  - Họ kết nối Figma với công cụ AI qua MCP, để AI đọc được màn hình thật thay vì ảnh chụp.
  - AI chạy đánh giá dựa trên các Design Principles và ghi mỗi finding thành một sticky note đặt cạnh màn hình.

  Mỗi sticky note ghi hypothesis (We believe...), mức Importance và mức Evidence. Finding nào có Evidence còn yếu thì chúng ta chưa kết luận, mà đem đi hỏi ở usability test.

  Câu hỏi cho lớp: Nếu đặt flow chính của chúng ta lên FigJam như vậy, bạn muốn AI đánh giá theo principle nào trước?
- 🎨 Visual hint: REAL. Ảnh chụp FigJam (flow đặt ghế bãi biển, mỗi finding một sticky note), một dòng chú thích.

---

### IMAGE · UX Audit tool from a prototype
- Slide: 17 (`ex-audit-tool`)
- Kicker: Example
- Title: UX Audit tool *from a prototype*
- On-slide:
  - Built from the prototype; each finding is linked to the principle it was checked against
- Ví dụ: có (dự án mẫu Travel Buddy, 11 finding)
- Câu hỏi hay gặp: None.
- Speaker notes:

  Ở slide “Severity on screen”, finding được ghim trên một màn. Còn đây là một công cụ audit dựng từ prototype, nơi các finding như vậy được gom lại.

  Nhìn vào công cụ này:

  - Bên trái là màn hình prototype kèm ghim; bấm một ghim thì hiện finding, severity và principle liên quan.
  - Bên phải là danh sách 11 finding, lọc được theo severity.
  - Mỗi finding gắn với principle đã đối chiếu, nên người đọc biết vì sao nó được ghi nhận.

  Công cụ chỉ là lớp vỏ. Audit đáng tin hay không là nhờ bước đối chiếu finding với principle, chứ không nhờ giao diện.

  Câu hỏi cho lớp: Finding nào trong prototype của chúng ta cần đối chiếu với principle trước khi đưa vào danh sách?
- 🎨 Visual hint: REAL. Ảnh công cụ audit: màn Connect · Browse có ghim, kèm danh sách 11 finding.

---

### IMAGE · A finding in markdown
- Slide: 18 (`finding-md`)
- Kicker: Example
- Title: A finding in the audit report
- On-slide:
  - Each finding has a screen, criterion, evidence and severity.
  - Criteria are recorded by ID, for example P33.
  - What AI cannot see is marked unknown.
  - AI proposes severity, you decide.
  - Bảng mẫu một finding:
    - Finding ID: F3
    - Screen: Choose delivery time
    - Problem: Focus is not visible on the time slot
    - Criterion: P33, focus must be visible
    - Source: audit
    - Evidence: `.slot:focus-within { outline: none }`
    - Severity: 3, because keyboard users cannot tell which slot they are on
    - Layer to fix: token focus
    - Status: open
- Ví dụ: có (finding F3 trên slide; cách đọc nằm trong speaker notes)
- Câu hỏi hay gặp: có 1 câu (xem speaker notes)
- Speaker notes:

  Đây là một dòng trong audit-report.md. Nhìn vào đó, developer biết lỗi ở đâu, vi phạm tiêu chí nào và cần sửa ở layer nào.

  - Bảng có các cột: màn, finding, tiêu chí (ID), nguồn, evidence, severity kèm lý do, layer cần sửa, trạng thái.
  - Cột nguồn ghi audit, test hoặc cả hai. Chúng ta sẽ quay lại cột này ở Lesson 12.
  - Layer cần sửa là chỗ sửa: token, component, shell, template hay một màn riêng. Cách chọn sẽ học ở Lesson 12, bây giờ chúng ta chỉ cần biết là có cột này.
  - Evidence phải mở ra xem được: một đoạn code, một vùng trên ảnh, hoặc một timestamp.
  - Template deliver-audit-report.md đã có sẵn các cột này.

  Cách đọc mẫu này: người dùng bàn phím không thấy họ đang ở lựa chọn nào. Đó là vấn đề, P33 là tiêu chí bị vi phạm, đoạn code là evidence, còn token focus là chỗ cần sửa. Màn hình cụ thể là màn nào thì ở đây không quan trọng.

  Nếu học viên hỏi “Vì sao ghi layer ngay trong finding?”, trả lời: Để khi làm việc với developer, chúng ta biết cần sửa ở token, component hay một màn riêng mà không phải đoán lại.

  Câu hỏi cho lớp: Finding nào của chúng ta chưa có evidence để mở ra xem?
- 🎨 Visual hint: SCHEMATIC. Bốn dòng ý bên trái, bảng một finding bên phải.

---

### IMAGE · Grab, one order with three numbers
- Slide: 19 (`grab-price`)
- Kicker: Real example · Grab
- Title: One order, *three numbers*
- On-slide:
  - 1 · Search results: Delivery fee shows Free.
  - 2 · Basket: 47,000đ
  - 3 · Checkout: 67,000đ, about 42% more.
  - Chú thích: Instructor's own review, Grab app in Vietnam, 23 November 2026, one evaluator. Not affiliated with Grab. The account has no GrabUnlimited.
- Ví dụ: có (bản review app Grab của giảng viên, UX-08 và UX-13; một người đánh giá)
- Câu hỏi hay gặp: None.
- Speaker notes:

  Đây là một đơn thật, đặt một ly matcha. Phải xem cả flow mới thấy vấn đề, xem từng màn thì không.

  - Kết quả tìm kiếm ghi Free. Giá Free đi kèm icon GrabUnlimited, và tài khoản này không phải thành viên.
  - Giỏ hàng ghi 47.000đ. Đến màn thanh toán thì thêm 17.000 phí giao và 3.000 phí đơn nhỏ.
  - Trong bản review, hai lỗi này (UX-08 và UX-13) đều là severity 3: không chặn ai, nhưng giá đổi đúng lúc trả tiền.
  - Đây là review của một người, nên vẫn là hypothesis cho đến khi test với người dùng.

  Câu hỏi cho lớp: Nếu chỉ đưa cho AI ảnh màn thanh toán, nó có thấy được lỗi này không?
- 🎨 Visual hint: REAL. Ba ảnh chụp app Grab cạnh nhau theo thứ tự tìm kiếm, giỏ hàng, thanh toán. Ảnh chỉ nằm trên deck, chưa có trong repo.

---

### COMPARE · How good is an AI audit
- Slide: 20 (`ai-audit`)
- Kicker: Comparison
- Title: How good is an AI audit?
- On-slide:
  - Study 1:
    - 21% of the experts’ problems found again by AI
    - 24.3% of its raw findings were false alarms.
  - Study 2, preprint:
    - AI: 73 to 77%
    - Five experts combined: 57 to 63%
    - Problems found. AI’s list also held many non-issues.
  - Different set-ups: do not compare the two studies.
  - Strong: speed, coverage, drafting evidence
  - Weak: misses problems, cannot judge consequences
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 2 câu (xem speaker notes)
- Speaker notes:

  Hai nghiên cứu khác nhau cho cùng một kết luận: AI chỉ bổ sung cho chúng ta, và vẫn cần người kiểm tra.

  - AI mạnh ở tốc độ và độ phủ: nó validate nhanh, phủ được nhiều flow và màn hình, soạn bản nháp evidence. Nó có thể chạy xuyên suốt validation để team kiểm soát chất lượng.
  - AI yếu ở chỗ dễ bỏ sót vấn đề, sinh false positive và không biết hậu quả với người dùng.
  - Nghiên cứu thứ nhất (mô hình ngôn ngữ lớn, usability) tìm lại khoảng 21,2% vấn đề của chuyên gia, và 24,3% kết quả là false positive.
  - Nghiên cứu thứ hai (preprint) cho thấy mô hình tìm được 73 đến 77% vấn đề, so với 57 đến 63% của năm chuyên gia gộp lại, nhưng kèm nhiều non-issue.
  - NN/g khuyên dùng ba đến năm người đánh giá độc lập. Vì vậy một người cộng với AI mới chỉ cho ra hypothesis, và người dùng cần xác nhận.
  - AI giúp phủ nhiều màn và soạn bản nháp evidence, nhưng không thay được người dùng thật.

  Audit của AI mới là hypothesis, chưa phải kết luận.

  Ví dụ: lần chạy thử của chương trình, 20/11/2026, một lần, một màn: AI tìm lại 7 trong 7 vấn đề cài sẵn của màn đó, báo thêm 5 finding ngoài đáp án (3 đúng, 1 sai, 1 còn tranh cãi), và chấm lệch severity ở 3 vấn đề; requirement của flow nằm trong prompt.

  Nếu học viên hỏi “Nghiên cứu nào cho con số 21%?”, trả lời: Trong một nghiên cứu, một mô hình ngôn ngữ lớn đánh giá usability tìm lại khoảng 21,2% vấn đề của chuyên gia, và 24,3% kết quả là false positive. Một nghiên cứu khác tìm được 73 đến 77% nhưng kèm nhiều non-issue.

  Nếu học viên hỏi “Accessibility tự động có đủ không?”, trả lời: Không đủ. Theo một nghiên cứu của vendor, kiểm thử tự động chỉ phủ khoảng 57% vấn đề.

  Câu hỏi cho lớp: Bạn đã bao giờ tin một danh sách AI viết ra mà chưa kiểm lại lần nào chưa?

  Chuyển từ slide xuống notes:

  - AI giúp validate trải nghiệm nhanh, phủ được nhiều flow và màn hình, và soạn nháp evidence.
  - AI có thể tự chạy validation từ đầu đến cuối để team kiểm soát chất lượng tốt nhất.
  - AI dễ bỏ sót vấn đề, sinh false positive và không biết hậu quả.
- 🎨 Visual hint: DATA. Bên trái 100 chấm, 21 chấm tô màu; bên phải hai thanh khoảng (AI và năm chuyên gia).

---

### DIAGRAM · Grab, severity after a re-check
- Slide: 21 (`grab-severity`)
- Kicker: Real example · Grab
- Title: AI drafts findings, *you set severity*
- On-slide:
  - UX-17 · Expired card · 3 → 2: Help opens in a pop-up
  - UX-28 · Help in several places · 3 → 2: Refund path still exists
  - UX-27 · Repeated tip card · 2 → 1: Users can still skip it
  - 30 findings from 29 screens: 3 major, 24 minor, 3 cosmetic
  - Chú thích: Instructor’s own review, Grab app in Vietnam, 23 November 2026, one evaluator. Not affiliated with Grab.
- Ví dụ: có (bản review app Grab của giảng viên, UX-17, UX-28 và UX-27; một người đánh giá)
- Câu hỏi hay gặp: None.
- Speaker notes:

  Trong bản review Grab, AI soạn finding từ ảnh chụp, còn người đánh giá quyết định từng cái.

  - Ba finding bị hạ severity sau khi kiểm lại.
  - Điểm AI đề xuất là điểm khởi đầu. Bạn cần xem lại màn hình trước khi quyết.
  - Chỉ có một người đánh giá, nên danh sách này chưa phải kết luận.

  Câu hỏi cho lớp: Finding nào của bạn sẽ đổi severity nếu bạn tự bấm thử?

  Chuyển từ slide xuống notes:

  - UX-17 Thẻ hết hạn, từ 3 xuống 2: kiểm lại thì thấy phần trợ giúp mở ra trong pop-up.
  - UX-28 Trợ giúp nằm rải rác nhiều chỗ, từ 3 xuống 2: kiểm lại thì vẫn có đường để yêu cầu hoàn tiền.
  - UX-27 Card tip lặp lại và chữ bị cắt, từ 2 xuống 1: người dùng vẫn tip được hoặc bỏ qua card.
- 🎨 Visual hint: DATA. Ba finding trên trục Sev 3, Sev 2, Sev 1, mỗi finding có mũi tên hạ một bậc; cột bên cạnh chia 30 finding theo mức.

---

### PROCESS · AI proposes, you check
- Slide: 22 (`ai-flow`)
- Kicker: Workflow
- Title: AI proposes, *you verify*
- On-slide:
  - 1 · You · You look first: Note problems yourself
  - 2 · Tools · Run tools: Contrast, scanner, images
  - 3 · AI · Ask narrow questions: One lens per pass
  - 4 · You · Check each finding: Right, wrong, duplicate?
  - 5 · You · Set severity: Unsure? Test with users
  - Delivery App: run all five steps on the “Choose delivery time” screen.
  - This workflow is pieced together from several sources; no study has tested it as a whole.
- Ví dụ: có (trong Delivery App, chạy cả năm bước trên màn “Choose delivery time”)
- Câu hỏi hay gặp: None.
- Speaker notes:

  Ở đây, hãy xem AI như có thêm một người đánh giá, còn quyết định vẫn là của bạn.

  - Bạn tự xem trước, để không bị ý kiến của AI dẫn dắt.
  - Việc nào có quy tắc rõ thì giao cho công cụ, vì chạy lần nào cũng ra kết quả giống nhau.
  - Finding của AI là hypothesis cho đến khi bạn tái hiện được.

  Câu hỏi cho lớp: Bước nào bạn hay bỏ qua nhất?

  Chuyển từ slide xuống notes:

  - Chạy công cụ: kiểm contrast, quét accessibility, so ảnh giữa các build.
  - Hỏi AI câu hỏi hẹp: mỗi lượt một góc nhìn, kèm tiêu chí rõ ràng.
  - Kiểm từng finding: mở lại màn hình và bấm thử, xem finding đó đúng, sai hay trùng.
  - Quyết severity: bạn chấm từ 0 đến 4. Chỗ nào chưa chắc thì test với người dùng.
- 🎨 Visual hint: SCHEMATIC. Ba làn You, Tools, AI; một đường đi từ bạn sang công cụ, sang AI, rồi về lại bạn hai bước cuối.

---

### IMAGE · A prompt for one critique pass
- Slide: 23 (`ai-prompt`)
- Kicker: Example · Delivery App
- Title: A prompt for *one critique pass*
- On-slide:
  - Prompt mẫu:
    - Context: a customer ordering food on a phone, choosing a delivery time.
    - Input: a screenshot of the “Choose delivery time” screen, with HTML if available.
    - Criteria: check Nielsen's heuristics only.
    - For each finding record: screen and location, what you see, criterion, impact, proposed severity 0 to 4, confidence, one fix.
    - What the image does not show, write “cannot tell from the image”.
    - Merge duplicates. No praise. No evidence, no report.
  - Nhãn giải thích:
    - Context: Who uses it, what they are doing.
    - Criterion: Do not let AI choose what counts as good.
    - One pass, one lens: Accessibility and content run in separate passes.
    - Evidence: So you can open and check it.
  - Sample prompt put together by the instructor, not tested.
- Ví dụ: có (trong Delivery App, màn “Choose delivery time”; prompt mẫu chưa chạy thử)
- Câu hỏi hay gặp: None.
- Speaker notes:

  Đây là điểm bắt đầu để bạn sửa theo sản phẩm của bạn.

  - Đổi dòng ngữ cảnh và tiêu chí cho từng flow.
  - Chạy thêm các lượt khác cho accessibility, nội dung và người dùng lần đầu, rồi gộp.
  - Sau vài vòng mà không có gì mới thì dừng.

  Câu hỏi cho lớp: Dòng nào trong prompt bạn chưa từng viết khi hỏi AI?
- 🎨 Visual hint: SCHEMATIC. Khung prompt bên trái, bốn nhãn giải thích bên phải.

---

### DIAGRAM · Design QA, who checks what
- Slide: 24 (`ai-qa`)
- Kicker: Design QA
- Title: Build vs design: *who checks what*
- On-slide:
  - Nhãn trong hình: Design, Build (ba điểm khác nhau có ghim 1, 2, 3)
  - 1 · Tools: Faint text, wrong tokens, old vs new build
  - 2 · AI: Suspected shifts, missing states, odd wording
  - 3 · You: Tab through it, try real content, check Vietnamese diacritics
  - “No bug found” only means this check did not see one.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:

  Việc nào giao cho ai thì tuỳ vào loại câu hỏi.

  - Công cụ trả lời được câu hỏi hẹp, chạy lại vẫn ra kết quả như cũ, nhưng chỉ phủ một phần.
  - Chưa tìm thấy nghiên cứu đo AI so design với build chính xác đến đâu, nên chỗ AI chỉ ra mới là chỗ đáng nghi.
  - Kiểm thêm reflow ở bề rộng 320 px và chữ phóng 200%.
  - Với mỗi lỗi, ghi lại build, thiết bị, các bước, kết quả mong đợi và kết quả thật.

  Câu hỏi cho lớp: Có lỗi nào release rồi bạn mới thấy không?

  Chuyển từ slide xuống notes:

  - Công cụ: kiểm contrast và các lỗi accessibility có quy tắc rõ; so ảnh chụp build mới với build cũ; tìm màu và khoảng cách không dùng token.
  - AI: đọc ảnh design và ảnh build rồi chỉ ra chỗ nghi là khác nhau; liệt kê state và edge case cần thử; rà nội dung và những thuật ngữ không thống nhất.
  - Bạn: đi hết flow bằng bàn phím và screen reader; thử loading, empty, error và tên rất dài; xem dấu tiếng Việt có bị cắt hay mất không.
  - Ví dụ: một lựa chọn có outline: none nên không thấy focus. Bấm Tab là bạn nhận ra ngay, còn ảnh tĩnh thì không cho thấy điều đó.
- 🎨 Visual hint: SCHEMATIC. Màn design cạnh màn build, ba ghim trên hình dẫn sang ba dòng Tools, AI, You.

---

### DIAGRAM · Before giving AI images
- Slide: 25 (`ai-upload`)
- Kicker: Note
- Title: Before giving AI images
- On-slide:
  - A static image shows one state:
    - Nhãn trong hình: Loading, Input error, Focus, Hover
    - Not shown: saved data, or whether users understand
  - Mask it before you upload:
    - No personal data, unreleased designs, real accounts
    - Use a company-approved tool, fake data and a staging environment.
- Ví dụ: Không cần. Slide lưu ý.
- Câu hỏi hay gặp: None.
- Speaker notes:

  Mọi thứ hiện trên màn hình đều có thể đi vào cuộc trò chuyện với AI.

  - Che dữ liệu cá nhân trước khi chụp hoặc trước khi upload.
  - Việt Nam có Luật Bảo vệ dữ liệu cá nhân hiệu lực từ 01/01/2026. Hỏi người phụ trách ở công ty bạn trước khi đưa dữ liệu thật lên. [to confirm]
  - Hành động không hoàn tác được thì phải có người xác nhận.

  Câu hỏi cho lớp: Ảnh gần nhất bạn gửi cho AI có gì không nên gửi?

  Chuyển từ slide xuống notes:

  - Ảnh tĩnh không cho thấy: hover, focus và thứ tự bàn phím; loading, lỗi nhập liệu, empty state; nút đang bật hay tắt khi bấm vào; dữ liệu có được lưu sau khi tải lại trang không; người dùng thật có hiểu không.
  - Đừng upload: tên, số điện thoại, địa chỉ hay thông tin thẻ của người thật; design chưa ra mắt khi chưa được phép. Cũng đừng đưa tài khoản admin hay tài khoản thanh toán thật cho AI agent.
- 🎨 Visual hint: SCHEMATIC. Bên trái một ảnh chụp ở giữa, bốn state còn thiếu vẽ nét đứt xung quanh; bên phải màn hình đã che thông tin cá nhân và ổ khoá.

---

### ACTIVITY · Run the workflow on one Grab screen
- Slide: 26 (`ai-activity`)
- Kicker: Activity · In class
- Title: Run the workflow on *one Grab screen*
- On-slide:
  - 1. Note the problems you see on this screen yourself.
  - 2. Run the sample prompt with your AI tool.
  - 3. Label each AI finding: correct, wrong, duplicate, or cannot tell from the image.
  - 4. Note problems you see that AI missed.
  - 5. Set severity for the three most solid findings.
  - Chú thích: Screenshot of the Grab app in Vietnam, 23 November 2026. Not affiliated with Grab.
- Ví dụ: có (ảnh màn menu app Grab; UX-09 là gợi ý để đối chiếu)
- Câu hỏi hay gặp: None.
- Speaker notes:

  Mục tiêu là tập kiểm tra kết quả của AI, chứ không phải tìm được nhiều lỗi nhất.

  - Cho học viên tự xem trước rồi mới mở công cụ AI.
  - Một gợi ý để đối chiếu (UX-09 trong bản review): nút nổi màu đỏ che một nút cộng. Severity cuối là 2.
  - Hỏi lại lớp: finding nào phải bấm thử trên app mới biết đúng hay sai?

  Câu hỏi cho lớp: AI báo sai điều gì mà nghe rất hợp lý?
- 🎨 Visual hint: REAL. Năm bước bên trái, ảnh màn menu của quán bên phải. Ảnh chỉ nằm trên deck, chưa có trong repo.

---

### MILESTONE · Quick check
- Slide: 27 (`quiz-opener`)
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  Chúng ta dừng một chút để xem còn nhớ gì từ phần vừa học. Quiz không chấm điểm, chọn sai cũng không sao.

  Mỗi người gõ đáp án vào chat. Slide này và câu hỏi kế tiếp mất khoảng 2 đến 3 phút.
- 🎨 Visual hint: TYPOGRAPHIC. Nền tím; line art trắng hai người đang trò chuyện phía trên tiêu đề.

---

### NUMBERED · Quick check 1
- Slide: 28 (`quiz-1`)
- Kicker: Quick check
- Title: AI has just finished auditing a screen. *What should you do?*
- On-slide:
  - A · Treat the findings as hypotheses to check
  - B · Compare each finding with the screen and the criteria
  - C · Skip the usability test because AI found enough bugs
  - D · Count both AI's wrong findings and the bugs it missed
  - E · Send the findings table straight to developers to fix
  - Answer: A, B, D. AI audit results are hypotheses; only real users can confirm them.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  Câu hỏi cho lớp: AI vừa audit xong một màn hình. Bạn nên làm gì? Câu này có hơn một đáp án đúng, mỗi người gõ các chữ cái vào chat.

  Đáp án hiện ở lần click kế tiếp: A, B, D.

  - A, B và D giúp chúng ta biết nên tin bảng finding đến đâu.
  - C sai vì AI vẫn bỏ sót vấn đề và không thay được người dùng.
  - E sai vì finding chưa lọc có thể gồm nhiều false positive.
- 🎨 Visual hint: TYPOGRAPHIC. Năm lựa chọn chữ cái tím; khung đáp án hiện sau một click.

---

### SECTION DIVIDER · Accessibility with AI
- Slide: 29 (`d03`)
- Num: 02
- Title: Accessibility\n*with AI*
- Sub: You will have a checklist, three passes, and know when to trust AI.
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  - Phần này dạy accessibility theo hướng dùng được ngay: checklist là một file tiêu chí, và AI kiểm theo từng dòng.
  - Chúng ta không học thuộc WCAG. Chỉ cần biết đọc checklist và biết dòng nào AI kiểm được.

  Prototype ở Lesson 10 do AI dựng. AI dựng nhanh, nên lỗi accessibility cũng xuất hiện nhanh theo.

  - Câu hỏi cho lớp: Mọi người đã nghe tới accessibility và WCAG chưa?
  - Câu hỏi cho lớp: Theo bạn, ai sẽ gặp khó khi một màn hình thiếu accessibility? Bạn cho một ví dụ được không?
- 🎨 Visual hint: TYPOGRAPHIC. Nền paper-deeper, số phần lớn.

---

### NUMBERED · What is accessibility
- Slide: 30 (`what-a11y`)
- Kicker: Definition
- Title: Accessibility\n*what is it?*
- On-slide:
  - WHAT:
    - Designing so that people with disabilities and users in difficult situations can still use the product.
  - WHY:
    - Some products cannot be sold or launched without accessibility.
    - Without it: users are blocked, and the company may face legal risk.
  - WHEN:
    - Check from the audit stage; do not leave it to the end.
    - Not needed when: never, only the level of requirement differs.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 2 câu (xem speaker notes)
- Speaker notes:

  Một ứng dụng đặt lịch khám có phiên hết hạn sau hai phút. Người chỉ dùng bàn phím, hoặc cần thời gian để đọc, sẽ bị đẩy ra trước khi điền xong. Với họ, sản phẩm này không dùng được.

  - Accessibility không chỉ dành cho người khiếm thị. Nó còn gồm người chỉ dùng bàn phím, người khiếm thính, người khó đọc chữ nhỏ, và cả người đang dùng một tay hay đứng ngoài nắng.
  - Ở healthcare, finance và với khách hàng doanh nghiệp lớn, bên mua thường yêu cầu tài liệu chứng minh mức độ accessibility trước khi ký hợp đồng.
  - Chuẩn thường dùng là WCAG. Mức 2.1 AA là mức luật yêu cầu ở nhiều nơi, còn 2.2 AA là mức nên nhắm tới.
  - Product designer, PO và BA không cần thuộc WCAG. Chúng ta chỉ cần biết đọc checklist và biết dòng nào là việc của chúng ta.
  - AI giúp được ở chỗ đối chiếu từng dòng checklist với từng màn. Nhưng AI không thay được việc kiểm bằng bàn phím và screen reader.

  Ví dụ: bản nháp, hư cấu, ứng dụng đặt lịch khám: người dùng chỉ dùng bàn phím không chọn được giờ khám, và phiên hết hạn sau hai phút khi họ chưa kịp điền xong.

  Nếu học viên hỏi “Chuẩn nào áp dụng?”, trả lời: Chúng ta nên nhắm tới WCAG 2.2 AA. Ở nhiều nơi luật hiện yêu cầu WCAG 2.1 AA, và mức 2.2 đã bao gồm mức đó. Nên kiểm lại với bản gốc và với bộ phận pháp lý của công ty.

  Nếu học viên hỏi “ACR hay VPAT là gì?”, trả lời: Đó là tài liệu bên bán cung cấp để bên mua thấy sản phẩm đạt chuẩn accessibility đến đâu. Khách hàng healthcare, finance và doanh nghiệp lớn thường yêu cầu tài liệu này.

  Câu hỏi cho lớp: Sản phẩm của chúng ta có khách hàng nào sẽ hỏi về accessibility trước khi mua không?
- 🎨 Visual hint: THREE COLUMNS. Ba cột What, Why, When.

---

### STATEMENT · AI-built sites and accessibility
- Slide: 31 (`x-audioeye`)
- Kicker: Warning
- Title: AI-built screens\n*still fail accessibility*
- On-slide:
  - 15 of 15 pages failed WCAG Level A
  - Vendor-sponsored study, small sample. Read it as a warning, not a measure.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 2 câu (xem speaker notes)
- Speaker notes:

  Bài này do chính vendor tài trợ và mẫu chỉ có 15 trang. Chúng ta dùng bài này để nhớ rằng prototype AI dựng ở Lesson 10 cần được kiểm, chứ không để nói AI dở đến đâu.

  - Báo cáo trung bình 55 issue mỗi trang, và 91% issue ở mức vừa hoặc cao.
  - Brief yêu cầu mức AA, nhưng kết quả chính lại báo Level A. Bài không giải thích vì sao.
  - Khảo sát đi kèm (81% team tự tin code AI đạt chuẩn) không nêu mẫu và phương pháp.

  Ví dụ: VentureBeat, 30/09/2026, bài do AudioEye tài trợ; năm công cụ, mỗi công cụ ba trang; không công bố prompt hay phương pháp.

  Nếu học viên hỏi “Con số này có tổng quát được không?”, trả lời: Không. Mẫu rất nhỏ, do vendor tài trợ, và bài không nêu prompt hay cách đếm. Chỉ nên dùng như một cảnh báo, chưa phải thước đo.

  Nếu học viên hỏi “Nhắc accessibility trong prompt có giúp không?”, trả lời: Bài chỉ nói trang vẫn trượt dù đã được nhắc. Bài không so sánh trường hợp có nhắc và không nhắc, nên chưa kết luận được.

  Câu hỏi cho lớp: Lần cuối chúng ta kiểm accessibility cho một thứ AI dựng là khi nào?

  Chuyển từ slide xuống notes:

  - Một nghiên cứu do vendor tài trợ thấy cả 15 trang AI dựng đều không đạt WCAG Level A.
- 🎨 Visual hint: DATA. Mười lăm trang nhỏ, trang nào cũng có dấu fail; logo AudioEye.

---

### DIAGRAM · Accessibility checklist
- Slide: 32 (`checklist`)
- Kicker: How to read
- Title: Basic accessibility checklist for AI
- On-slide:
  - Cột: ID, LOOK, WHAT TO CHECK, WHO CAN CHECK
  - P30 · Does text have at least 4.5:1 contrast with the background? · Tool, AI
  - P32 · Can everything be done by keyboard, with no focus trap? · Person
  - P33 · Is the focus state always visible? · AI, Person
  - P34 · Are button and link touch targets at least 24 x 24 px? · Tool, AI
  - P35 · Does each input have a visible label and a screen reader name? · Tool, AI
  - P36 · Do error messages say what is wrong, where, and how to fix it? · AI, Person
  - P37 · Is meaning carried by colour alone? · AI, Person
  - Give this file (accessibility-rules.md) to AI as the standard along with the prototype, and AI can run the evaluation for us
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 2 câu (xem speaker notes)
- Speaker notes:

  Chúng ta mở accessibility-rules.md ra xem. Mỗi dòng là một câu hỏi có hoặc không, để AI trả lời được và chúng ta kiểm lại được. Slide chỉ hiện bảy dòng cơ bản; file đầy đủ có 17 dòng.

  - Cột “Who can check” có ba giá trị: Tool (công cụ tự động chạy trên HTML), AI (đọc code hoặc ảnh, còn dòng fail thì chúng ta kiểm lại) và Person (chỉ kiểm được bằng bàn phím, screen reader hoặc người dùng thật).
  - P30 và P31 là contrast. Công cụ tự động tính được, nên AI và tool cùng kiểm.
  - P32 là bàn phím: chúng ta phải tự bấm Tab qua màn hình. AI chỉ nói được là dòng này cần người.
  - P33 là visible focus: AI đọc được CSS có bỏ outline hay không, nhưng focus có nhìn rõ hay không thì chúng ta phải tự xem.
  - P34 là touch target: WCAG 2.2 yêu cầu tối thiểu 24 px, và nên để 44 px.
  - P35 đến P37 là label của ô nhập, thông báo lỗi và ý nghĩa chỉ nằm ở màu. AI đọc code đối chiếu được, còn các dòng fail thì chúng ta kiểm lại.
  - Cuối file có chỗ cho quy tắc riêng của công ty, bắt đầu từ P47.

  Ví dụ: P30 (contrast của chữ) do Tool và AI kiểm; P32 (bàn phím) do Person kiểm; P33 (visible focus) do AI và Person kiểm.

  Nếu học viên hỏi “Checklist có bao nhiêu dòng?”, trả lời: Bản mẫu có 17 dòng từ P30 đến P46, soạn từ WCAG 2.2. Công ty của bạn có thể thêm quy tắc riêng từ P47.

  Nếu học viên hỏi “Dòng nào cũng đo được à?”, trả lời: Không. Với những dòng ghi “Person”, AI chỉ trả lời “needs a person”.

  Câu hỏi cho lớp: Dòng nào trong checklist bạn nghĩ prototype của bạn sẽ fail đầu tiên?
- 🎨 Visual hint: SCHEMATIC. Bảng bốn cột, bảy dòng; cột LOOK là hình minh hoạ nhỏ cho từng tiêu chí.

---

### PROCESS · Three passes
- Slide: 33 (`three-passes`)
- Kicker: How to
- Title: Checking accessibility with AI
- On-slide:
  - 01 · Automated tools: Run on the prototype's HTML.
  - 02 · AI with the checklist: Give AI the prototype/PROD and the checklist file; AI returns pass, fail, unknown or needs a person for each line.
  - 03 · You check: Re-check the fails and do the lines that need a person yourself, with keyboard and screen reader.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 4 câu (xem speaker notes)
- Speaker notes:

  Mỗi lượt sau tốn công hơn lượt trước một chút, nhưng chính các lượt sau mới cho chúng ta thấy vấn đề thật.

  1. Công cụ tự động chạy trên HTML của prototype. AI coding tool sẽ chạy giúp chúng ta.
  2. Chúng ta đưa cho AI HTML của prototype, accessibility-rules.md và requirement của flow. Prompt ngắn: trả lời từng dòng, chỗ nào không chắc thì ghi unknown.
  - AI trả pass, fail, unknown hoặc needs a person. Mỗi fail có evidence là đoạn code và thành một finding có ID. Chúng ta mở đúng đoạn code đó để kiểm; dòng pass mà không dẫn được code thì nên nghi ngờ.
  3. Chúng ta bấm Tab qua flow, nghe thử bằng screen reader và làm các dòng “needs a person”. Dòng nào chưa kiểm thì ghi vào audit report là accessibility gap còn mở.
  - Kết quả chạy thử của chương trình nằm ở slide “How good is an AI audit?”. Bài Audit Hunt nằm trong Appendix.

  Ví dụ: lượt 1 báo một ô nhập thiếu label; ở lượt 2, AI trả P33 fail vì CSS có outline: none, P34 fail vì một nút quá nhỏ, còn P32 needs a person; ở lượt 3, chúng ta bấm Tab, xác nhận P33 và thấy focus nhảy ra khỏi màn.

  Nếu học viên hỏi “Lượt 1 đã đủ chưa?”, trả lời: Chưa, vì công cụ tự động chỉ phát hiện một phần vấn đề. Một nghiên cứu của vendor Deque thấy khoảng 57% theo số lượng, còn REI viết là khoảng 30% đến 50%.

  Nếu học viên hỏi “Bỏ lượt 3 được không?”, trả lời: Với sản phẩm healthcare hay finance thì không. Lượt 3 là lượt duy nhất cho thấy người dùng bàn phím và screen reader gặp gì.

  Nếu học viên hỏi “Prompt viết thế nào?”, trả lời: Mẫu prompt nằm trong reference. Ý chính là: đọc từng dòng, chỉ kết luận điều thấy trong code, còn lại ghi unknown.

  Nếu học viên hỏi “AI trả toàn pass thì sao?”, trả lời: Chúng ta đếm lại. Dòng nào AI không thể biết từ code mà vẫn ghi pass là lỗi của AI, và chúng ta ghi vào số lỗi AI.

  Câu hỏi cho lớp: Chúng ta có chạy được lượt 3 trên prototype trong tuần này không?
- 🎨 Visual hint: THREE CARDS. Ba card cùng cấp, mỗi card một minh hoạ line art.

---

### COMPARE · GOV.UK and REI
- Slide: 34 (`govuk-rei`)
- Kicker: Example
- Title: Accessibility audits *at large organisations*
- On-slide:
  - GOV.UK: Automated tools + Manual checks + Assistive tech
    - All three, before public beta. Automated tools alone are not enough.
  - REI: code → axe-core in CI → production
    - Failing code is blocked. REI says automation covers only part: about 30%, or 30 to 50%.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 2 câu (xem speaker notes)
- Speaker notes:

  Hai nơi làm hai cách khác nhau, nhưng nhìn kỹ thì cả hai đều khớp với ba lượt kiểm chúng ta vừa nói.

  - GOV.UK yêu cầu audit trước public beta, kiểm theo WCAG 2.2 AA và gồm cả công nghệ hỗ trợ như screen reader và phóng to màn hình.
  - GOV.UK còn yêu cầu test với người khuyết tật nếu dịch vụ nằm trong Service Standard.
  - REI đưa axe-core vào CI, rút gọn còn 42 rule và chặn code không đạt. Đây chính là lượt 1 chạy tự động ở mỗi lần deploy.
  - Cả hai đều nói rõ rằng tự động chưa đủ, và đó là lý do chúng ta có lượt 3.
  - Nguồn là tài liệu và blog công khai của chính hai tổ chức, không có đánh giá độc lập.

  Ví dụ: GOV.UK Service Manual, trang testing cập nhật 10/2024; bài REI Engineering, 10/2023; REI tự báo cáo hơn 90% ứng dụng dùng bộ test.

  Nếu học viên hỏi “Hai tổ chức này có dùng AI không?”, trả lời: Hai nguồn này không nhắc đến AI. Đây là cách kiểm accessibility mà AI cần đi cùng.

  Nếu học viên hỏi “Con số của REI đáng tin đến đâu?”, trả lời: Đây là số công ty tự báo cáo, không có đánh giá độc lập. Hai con số 30% và 30 đến 50% trong cùng một bài cũng chưa được đối chiếu với nhau.

  Câu hỏi cho lớp: Trong quy trình của chúng ta, lượt nào đang chỉ có một người làm?

  Chuyển từ slide xuống notes:

  - GOV.UK: audit trước public beta, gồm công cụ tự động, kiểm thủ công và công nghệ hỗ trợ.
  - GOV.UK nói không nên chỉ dựa vào công cụ tự động.
  - REI: axe-core chạy trong CI và chặn code không đạt trước khi lên production.
  - REI viết rằng tự động hoá chỉ là một phần: khoảng 30%, còn ở phần kết luận là 30 đến 50%.
- 🎨 Visual hint: SCHEMATIC. Hai khối: GOV.UK cộng ba cách kiểm; REI là code đi qua một gate tự động, code không đạt bị trả lại.

---

### COMPARE · A company checklist as a model file
- Slide: 35 (`company`)
- Kicker: Real example · GitHub
- Title: Checklist as *a file for AI*
- On-slide:
  - Đầu vào: WCAG, Design system (Rules the team already has)
  - Example rules, reworded:
    - MUST tie each error message to its input
    - MUST NOT give role presentation to semantic elements
    - MUST NOT use a deprecated button
    - Short. Paste the rule, not a link.
  - Coding agent: writes with the rules
  - Code review: checks the same rules
  - It can sit at organisation, repo or personal level.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 2 câu (xem speaker notes)
- Speaker notes:

  GitHub là một ví dụ công khai về việc biến checklist accessibility thành file cho AI. Trang hướng dẫn của GitHub Accessibility chỉ cách viết custom instructions để công cụ AI coding bám theo yêu cầu accessibility của team.

  - Có thể đặt ở cấp tổ chức, repo hoặc cá nhân; instructions cá nhân được ưu tiên hơn.
  - Tiêu chí viết bằng ngôn ngữ giống WCAG: MUST, MUST NOT, SHOULD. Ví dụ trong trang là một checklist cho WCAG 1.3.1: không gán role presentation cho phần tử có ngữ nghĩa, và thông báo lỗi phải gắn được với ô nhập.
  - Checklist này mở rộng WCAG cho cả coding agent và code review, và có thể thêm quy tắc design system, ví dụ không dùng button đã deprecated.
  - Trang khuyên viết ngắn, dán thẳng nội dung cần dùng, không dán link hay cả bộ WCAG, vì mô hình đã biết WCAG.
  - Giống design principle và business principle, accessibility cũng là một bộ nguyên tắc; khi checklist là một file, chúng ta sửa, thêm dòng và dùng lại ở mọi project.
  - Đây là hướng dẫn công khai cho người viết instructions, không mô tả quy trình nội bộ của GitHub và không đo hiệu quả. Trang không ghi ngày cập nhật, chỉ ghi bản quyền 2026.

  Ví dụ: GitHub Accessibility, trang custom instructions (accessibility.github.com, mục documentation/guide/copilot-instructions); hướng dẫn cho tổ chức được ghi là GA từ 2/4/2026.

  Nếu học viên hỏi “Công ty em chưa có checklist thì sao?”, trả lời: Chúng ta dùng bản mẫu 17 dòng trong template làm mức nền, rồi thêm quy tắc riêng từ P47.

  Nếu học viên hỏi “Có dùng thẳng file của GitHub được không?”, trả lời: Dùng làm mẫu cách viết thì được. Chúng ta vẫn đối chiếu lại với tiêu chuẩn và yêu cầu của công ty.

  Câu hỏi cho lớp: Công ty hay team của chúng ta có checklist nào đang nằm trong một file PDF hay một trang wiki không?

  Chuyển từ slide xuống notes:

  - GitHub Accessibility có hướng dẫn viết custom instructions cho công cụ AI coding, ở cấp tổ chức, repo hoặc cá nhân.
  - Tiêu chí viết bằng MUST, MUST NOT, SHOULD, ví dụ checklist cho WCAG 1.3.1.
  - Checklist mở rộng WCAG sang coding agent và code review, kèm quy tắc của design system.
  - Nên viết ngắn và dán thẳng nội dung, không dán link hay cả bộ WCAG.
- 🎨 Visual hint: SCHEMATIC. Sơ đồ từ trái sang phải: quy tắc có sẵn, file checklist ở giữa, hai nơi dùng file ở bên phải.

---

### SECTION DIVIDER · Usability test with real users
- Slide: 36 (`d04`)
- Num: 03
- Title: Usability\n*test*
- Sub: You test with real users, and AI helps you synthesise.
- Ví dụ: Không cần. Slide chuyển phần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  - Phần này bắt đầu bằng Goals, Signals, Metrics: chúng ta biến hypothesis từ Lesson 7 và business question từ Lesson 3 thành những câu hỏi có thể test.
  - Sau đó là cách chuẩn bị và chạy một buổi moderated test với 3 đến 5 người.
  - A/B testing, concept testing và unmoderated test chỉ được nhắc tên.

  Audit xong, chúng ta cần biết test lần này để trả lời câu hỏi gì. Người thử là người dùng thật mà chúng ta tự tìm.

  - Câu hỏi cho lớp: Mọi người đã từng chạy usability test chưa?
  - Câu hỏi cho lớp: Theo bạn, test với người dùng trả lời được câu hỏi gì mà audit không trả lời được?
- 🎨 Visual hint: TYPOGRAPHIC. Nền paper-deeper, số phần lớn.

---

### NUMBERED · What is a usability test
- Slide: 37 (`what-test`)
- Kicker: Definition
- Title: Usability test\n*what is it?*
- On-slide:
  - WHAT:
    - A real person does a real task on the prototype; you watch and ask how they use the product.
    - The goal of a test is to understand users' reality, not to have them confirm your idea
  - WHY:
    - You see where the design breaks and why.
    - Without it: you only know what you think, not what users do.
  - WHEN:
    - After the audit and after fixing the obvious errors.
    - Not needed when: you only need to compare two versions across many users (use an A/B test).
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 1 câu (xem speaker notes)
- Speaker notes:

  Bạn thử hình dung có người đang mua một món trên prototype của bạn. Họ dừng năm giây trước nút Pay. Năm giây đó chính là dữ liệu.

  - Buổi này dạy moderated test: chúng ta ngồi cùng hoặc gọi cho từng participant.
  - Mục tiêu của buổi test là hiểu thực tế của người dùng, chứ không để họ xác nhận ý tưởng của chúng ta.
  - Method card có sẵn cho moderated, unmoderated, concept testing và A/B testing.
  - AI giúp được phần soạn nháp test plan và script, rồi gom ghi chú sau buổi test. Nhưng AI không đóng vai người dùng.

  Chúng ta test để hiểu người dùng, chứ không để nghe họ khen.

  Ví dụ: nhờ một người hay mua sắm online thử mua một món trên prototype, rồi quan sát họ dừng ở đâu.

  Nếu học viên hỏi “Moderated và unmoderated khác nhau ở đâu?”, trả lời: Với moderated, chúng ta ngồi cùng và hỏi ngay. Với unmoderated, người dùng tự làm và không có chúng ta bên cạnh.

  Câu hỏi cho lớp: Ai là người chúng ta sẽ mời test đầu tiên?
- 🎨 Visual hint: THREE COLUMNS. Ba cột What, Why, When.

---

### FORMULA · Goal to metric
- Slide: 38 (`formula`)
- Kicker: Formula
- Title: From goal to metric
- On-slide:
  - 01 · Goal: What you want users to be able to do.
  - 02 · Signal: Behaviour you can observe that shows the goal is met.
  - 03 · Metric: How you measure that signal.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 1 câu (xem speaker notes)
- Speaker notes:

  Có người viết mục tiêu là “người dùng thấy dễ dùng”. Câu đó không đo được. Goal, signal, metric là ba bước để biến nó thành câu đo được.

  Ví dụ: với một app có bước đăng ký, goal là người dùng mới tự đăng ký được; signal là họ đi tới bước cuối mà không cần nhờ ai giúp; metric là task success, time on task, số lỗi.

  - Goal lấy từ hypothesis ở Lesson 7 và business question ở Lesson 3.
  - Signal là thứ chúng ta nhìn thấy khi quan sát: họ dừng ở đâu, hỏi gì, làm gì.
  - Metric gồm task success (hoàn thành mà không cần trợ giúp), time on task, errors và SUS.
  - Khung HEART của Google gợi ý năm nhóm, và test ngắn chủ yếu dùng hai nhóm.

  Hãy viết metric trước khi gặp người dùng.

  Nếu học viên hỏi “HEART là gì?”, trả lời: Đây là khung của Google gồm Happiness, Engagement, Adoption, Retention, Task success. Trong test ngắn trên prototype, chúng ta chủ yếu dùng Task success và Happiness.

  Câu hỏi cho lớp: Goal nào trong project của chúng ta có thể đo bằng task success?
- 🎨 Visual hint: THREE CARDS. Ba card cùng cấp, mỗi card một minh hoạ line art.

---

### COMPARE · Small samples
- Slide: 39 (`small`)
- Kicker: Limits
- Title: Small samples are only *signals*
- On-slide:
  - If 4 of 5 finish: gạch bỏ câu “80% of users will”
  - It shows why one got stuck, not how many will.
  - Good use: Compare SUS and task success before and after a fix.
  - Nhãn trong hình: Before, fix, After
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 2 câu (xem speaker notes)
- Speaker notes:

  Test với năm người, có 4 trên 5 người làm xong, thì vẫn chưa nói được là 80% người dùng sẽ làm xong.

  - SUS có mười câu hỏi, điểm từ 0 đến 100, và điểm 68 thường được dùng làm mức tham chiếu.
  - Với mẫu nhỏ, SUS và task success chỉ dùng để so sánh trước và sau khi sửa.
  - Với mẫu nhỏ, điều đáng học nhất là vì sao người dùng gặp khó.

  Còn bao nhiêu phần trăm người dùng gặp khó thì mẫu nhỏ không trả lời được.

  Ví dụ: 4 trên 5 người hoàn thành task; chúng ta cần xem vì sao một người bị kẹt, chứ đừng nhìn vào con số 80%.

  Nếu học viên hỏi “SUS là gì?”, trả lời: Đây là bảng mười câu hỏi cho điểm từ 0 đến 100. Điểm 68 thường được dùng làm mức tham chiếu trung bình.

  Nếu học viên hỏi “Bao nhiêu người là đủ?”, trả lời: Với một nhóm người dùng, ba đến năm người thường đủ để thấy phần lớn vấn đề lớn.

  Câu hỏi cho lớp: Chúng ta sẽ dùng SUS và task success để so sánh điều gì trước và sau khi sửa?

  Chuyển từ slide xuống notes:

  - Với mẫu nhỏ, chỉ dùng SUS và task success để so sánh trước và sau khi sửa.
- 🎨 Visual hint: SCHEMATIC. Bên trái năm người, bốn người xong và một người kẹt; bên phải so sánh trước và sau khi sửa.

---

### PROCESS · Recruit and prepare
- Slide: 40 (`recruit`)
- Kicker: How to
- Title: Preparing and running the test
- On-slide:
  - 1 · Before · Pick 3 to 5: Right user group, two screening questions
  - 2 · Before · Draft the plan: AI drafts the test plan and script
  - 3 · At the start · Ask consent: Say whether you are recording
  - 4 · During · Watch quietly: Give the task, let them think aloud
  - 5 · At the end · Wrap up: SUS, then one or two open questions
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 4 câu (xem speaker notes)
- Speaker notes:

  Mời đúng nhóm người dùng quan trọng hơn mời người dễ rủ. Và lúc họ bị kẹt là lúc chúng ta học được nhiều nhất, nên đừng giúp.

  - Năm bước trên slide: chọn 3 đến 5 người đúng nhóm và hỏi hai câu lọc, dùng AI soạn test plan và script, nói rõ chuyện ghi hình và xin đồng ý, đưa task rồi im lặng quan sát, cuối buổi cho làm SUS và hỏi một hai câu hỏi mở.
  - Không chọn người đang làm cùng project với chúng ta.
  - Consent: nói rõ ghi hình để làm gì và ai xem, chỉ ghi khi họ đồng ý. Ẩn danh bằng participant code (P1, P2) trên máy trước khi đưa ghi chú cho AI, theo data rules ở Lesson 1, và hỏi công ty có cho dùng công cụ AI đó không.
  - Đầu buổi nói rõ chúng ta test prototype chứ không test họ, và không có câu trả lời sai. Mỗi quan sát ghi kèm participant code và thứ tự, ví dụ P1-03.
  - Template deliver-test-plan.md có hypothesis, task, participant, script, metric. AI soạn nháp từ goal, signal, metric và không đóng vai người dùng.

  Ví dụ: với một app mua sắm, hai câu lọc có thể là “trong tháng qua bạn có mua gì online không” và “bạn thường dùng app nào”; khi người dùng hỏi “chỗ này bấm gì?”, chúng ta hỏi lại “bạn nghĩ nó sẽ làm gì?”.

  Nếu học viên hỏi “Chỉ có bạn bè để mời thì sao?”, trả lời: Chúng ta vẫn test được, nhưng nên ghi rõ đó là giới hạn của mẫu, vì người quen thường khen cho dễ chịu.

  Nếu học viên hỏi “Người từ chối ghi hình thì sao?”, trả lời: Chúng ta ghi chú tay.

  Nếu học viên hỏi “Người dùng kẹt thì có giúp không?”, trả lời: Không. Chúng ta ghi lại chỗ họ kẹt, vì đó là finding.

  Nếu học viên hỏi “Ghi gì?”, trả lời: Họ làm gì, dừng ở đâu, nói gì (nguyên văn khi được), hoàn thành hay không, và mất bao lâu.

  Câu hỏi cho lớp: Chúng ta có ba người nào đủ điều kiện để mời trong tuần này không?

  Chuyển từ slide xuống notes:

  - Chọn 3 đến 5 người đúng nhóm người dùng, và hỏi hai câu lọc trước khi mời.
  - Nói rõ với participant là bạn có ghi hình hay không và xin họ đồng ý.
  - Đưa task rồi im lặng quan sát, và khuyến khích họ nói ra điều đang nghĩ.
  - Cuối buổi, nhờ họ điền SUS và hỏi một hai câu hỏi mở để lấy góp ý chung.
- 🎨 Visual hint: SCHEMATIC. Năm bước ngang, mỗi bước một hình: ba người, bản plan, máy quay, người đang nói to suy nghĩ, bảng câu hỏi.

---

### COMPARE · Leading or neutral
- Slide: 41 (`leading`)
- Kicker: Comparison
- Title: Leading or neutral?
- On-slide:
  - Avoid · Leading: Suggests the answer you want
    - “Did you find this button easy to tap?”
  - Use · Neutral: Lets users tell what happened
    - “You paused on this screen just now. What were you thinking?”
  - Tasks do not say how to do them.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 1 câu (xem speaker notes)
- Speaker notes:

  Hỏi dẫn dắt thì chúng ta nhận về câu trả lời muốn nghe, mà chưa chắc đó là sự thật.

  Ví dụ: task nên viết là “Bạn muốn đổi mật khẩu, hãy thử làm”, chứ không viết “mở Settings rồi bấm Security”.

  - Chúng ta hỏi về điều đã xảy ra, không hỏi ý kiến về ý tưởng.
  - Quy tắc hỏi trung tính từ Lesson 3 vẫn áp dụng đầy đủ ở đây.
  - Task là một việc người dùng thử làm, và chúng ta không nói trước cách làm.
  - AI giúp được phần soạn nháp script và các nhánh follow-up. Còn câu nào là dẫn dắt thì AI không quyết định.

  Nhớ là hỏi chuyện đã xảy ra, không hỏi ý kiến của họ.

  Nếu học viên hỏi “AI viết script dẫn dắt thì sửa thế nào?”, trả lời: Chúng ta cắt ít nhất một nửa số câu và viết lại các câu dẫn dắt, vì AI hay lặp ý.

  Câu hỏi cho lớp: Câu nào trong script nháp của chúng ta đang dẫn dắt?
- 🎨 Visual hint: SCHEMATIC. Hai cột Avoid và Use, mỗi cột một câu hỏi trong bong bóng thoại.

---

### STATEMENT · AI is not the user
- Slide: 42 (`not-user`)
- Kicker: Anti AI Pattern
- Title: AI does not\n*play the user*
- On-slide:
  - Simulated user: always finishes
  - Real user: stops: “where is the cut-off?”
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 1 câu (xem speaker notes)
- Speaker notes:

  Người dùng do AI mô phỏng thường làm được mọi task, và thường khen.

  - Các nghiên cứu về người trả lời mô phỏng cho thấy họ thiên về câu trả lời dễ nghe và chỉ khớp ở mức nhóm.
  - NN/g chạy lại ba nghiên cứu cũ với người dùng AI. Giá trị và nhu cầu họ nêu ra quá nông, còn hành vi bị lý tưởng hoá.
  - AI giúp được ở khâu chuẩn bị và gom ghi chú. Nhưng người dùng thật thì không có gì thay thế được.

  Chỉ người dùng thật mới cho chúng ta thấy họ kẹt ở đâu.

  Ví dụ: một “người dùng” do AI mô phỏng lúc nào cũng làm xong và khen màn hình, còn người thật thì dừng lại vì không tìm thấy thứ họ cần. Trên slide, người dùng thật đang tìm cut-off, tức là thời điểm cuối cùng còn đổi được đơn.

  Nếu học viên hỏi “Dùng AI mô phỏng để thử script trước được không?”, trả lời: Được, nhưng chỉ để thử câu chữ. Chúng ta không dùng kết quả đó để kết luận về người dùng.

  Câu hỏi cho lớp: Chúng ta đang định hỏi AI điều gì mà chỉ người dùng thật mới trả lời được?

  Chuyển từ slide xuống notes:

  - Người dùng mô phỏng lúc nào cũng hoàn thành task, nên che mất đúng những điều bạn cần thấy.
- 🎨 Visual hint: SCHEMATIC. Nền đen, chữ trắng; robot đi thẳng tới đích, còn người thật dừng giữa đường.

---

### PROCESS · Transcript rules
- Slide: 43 (`transcript`)
- Kicker: Use case
- Title: AI Rules to *clean up transcripts*
- On-slide:
  - Raw recording · illustration: [name] thought it would be delivered right away here, so [noise] the time…
  - Clean transcript · illustration:
    - 08:15 · P2 · “I thought it would be delivered right away here.”
    - 08:21 · P2 · “So I [unclear] the time.”
  - Năm rule:
    - Code: not names
    - Verbatim: no paraphrase
    - Time, speaker: on every turn
    - Say “unclear”: never invent
    - Keep turns: no merge, no drop
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 1 câu (xem speaker notes)
- Speaker notes:

  Chúng ta quay màn hình và tiếng khi participant đồng ý. Nhờ bộ rules này, recording thành một transcript đáng tin và chúng ta không phải soát từng timestamp.

  - Năm rule trên slide: ẩn danh bằng participant code, giữ nguyên văn, giữ timestamp và người nói, chỗ nghe không rõ thì ghi “unclear” chứ không tự bịa insight, và không thêm ý, không gộp hay bỏ lượt nói.
  - Chúng ta viết rules một lần, rồi đưa cho AI cùng với transcript.
  - Rules thay cho việc soát từng timestamp vì chúng ép transcript giữ đúng những thứ chúng ta cần kiểm sau này: lời nguyên văn và mốc thời gian để quay về video.
  - Chúng ta ẩn danh ngay trên máy trước khi đưa cho AI, và chỉ dùng công cụ công ty cho phép.
  - Sau khi có transcript sạch, chúng ta đưa AI transcript, câu trả lời SUS, test plan và rules file. AI trả về finding kèm timestamp và trích nguyên văn, SUS của từng người và trung bình, task success, và recommendation kèm layer.
  - Chúng ta chấm severity, mở timestamp của các finding quan trọng, tự kiểm lại phép tính SUS của một participant, rồi chọn recommendation nào sẽ làm.

  Nếu rules viết đúng thì transcript đáng tin, và chúng ta không cần soát từng dòng.

  Ví dụ: participant nói “chỗ này em tưởng giao liền” thì transcript giữ đúng câu đó kèm 08:15 và nhãn P2, không đổi thành “người dùng không hiểu màn hình”.

  Nếu học viên hỏi “Participant từ chối ghi hình thì sao?”, trả lời: Chúng ta ghi chú tay, rồi gõ lại theo cùng rules.

  Câu hỏi cho lớp: Rule nào chúng ta sẽ thêm cho transcript của project?

  Chuyển từ slide xuống notes:

  - Nhớ cho AI ẩn danh người dùng bằng participant code trước khi tổng hợp.
  - Giữ nguyên văn lời participant, không diễn đạt lại.
  - Giữ timestamp và người nói ở mỗi lượt.
  - Chỗ nào nghe không rõ thì ghi “unclear”, không tự bịa insight hay recommendation.
  - Không thêm ý, không gộp hay bỏ lượt nói.
  - Dòng transcript thứ hai trên slide chỉ là minh hoạ, không phải quote thật.
- 🎨 Visual hint: SCHEMATIC. Recording thô bên trái, transcript sạch bên phải, năm rule xếp thành một hàng bên dưới.

---

### IMAGE · Usability report from AI
- Slide: 44 (`ex-usability-report`)
- Kicker: Real example · Travel Buddy
- Title: A test report synthesised by AI
- On-slide:
  - AI synthesises transcripts and recordings into a markdown report, then it goes on the hub
- Ví dụ: có (dự án mẫu Travel Buddy: report do AI tổng hợp từ transcript và recording của các buổi test, hiển thị trên hub)
- Câu hỏi hay gặp: None.
- Speaker notes:

  Chúng ta đã có rules để AI làm sạch transcript. Giờ đưa transcript và recording cho AI thì nó trả về gì?

  Chúng ta đưa transcript và recording của các buổi test cho AI, nhờ AI tổng hợp và viết report bằng một file markdown. File này sau đó được đưa lên hub để stakeholder và team đọc, như trong hình.

  Nhìn vào report này chúng ta thấy ba điều:

  - AI không liệt kê một chồng lỗi rời rạc. Nó gom lại thành vài pattern chung: ở đây hai pattern giải thích phần lớn các vấn đề, thay vì mười hai lỗi không liên quan.
  - Mỗi vấn đề có hành vi hoặc quote của participant, màn hình, severity và đề xuất sửa.
  - Vì report là markdown, chúng ta sửa được, AI đọc lại được, và hub hiển thị được.

  Đây là project mẫu, không phải kết quả từ prototype của chúng ta. Bạn không cần đọc từng vấn đề, chỉ cần xem report được sắp xếp thế nào. Chúng ta vẫn mở timestamp và recording để kiểm lại các finding quan trọng, như ở các slide trước.

  Câu hỏi cho lớp: Nếu report test của chúng ta nằm trên hub, stakeholder sẽ đọc phần nào đầu tiên?
- 🎨 Visual hint: REAL. Ảnh chụp report trên hub, mục What needs to improve, một dòng caption bên dưới.

---

### NUMBERED · A test analysed by AI
- Slide: 45 (`nng`)
- Kicker: Example · NN/g
- Title: AI reading recordings needs goals
- On-slide:
  - NN/g tried an AI tool that analyses a usability test recording (2023) and found three weaknesses.
  - 01 · Reads transcript only: It ignores the video, so unspoken actions are missed.
  - 02 · Takes no goals: Insights are not prioritised by what you need to know.
  - 03 · Missing sources: Quotes and recommendations have no session or timestamp.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 2 câu (xem speaker notes)
- Speaker notes:

  NN/g cho công cụ AI đọc recording của một buổi test mà nhà nghiên cứu đã phân tích, rồi so kết quả. Họ thấy ba chỗ yếu.

  - Công cụ chỉ đọc transcript. NN/g viết rằng cả người lẫn AI đều không phân tích được buổi test chỉ từ transcript, vì người dùng không nói ra nhiều thao tác họ làm trên màn hình.
  - Công cụ không nhận mục tiêu nghiên cứu, danh sách task hay thông tin participant. Vì vậy một “phát hiện” đứng đầu có thể chỉ là chuyện participant thấy vui vì được góp ý.
  - Trích dẫn và đề xuất thiếu nguồn, nên chúng ta không biết chúng thuộc session nào, giây nào.
  - Vì vậy rule của chúng ta là đưa cho AI test plan có goal, giữ timestamp và lời nguyên văn, rồi mở timestamp ra đối chiếu với video.
  - Trang bài có ghi chú rằng công cụ đã cải thiện từ 2023. Bài mới của NN/g là “Accelerating Research with AI”.

  Ví dụ: bài của Nielsen Norman Group, 07/2023; bài không nêu tên công cụ; trang bài ghi công cụ đã cải thiện từ đó.

  Nếu học viên hỏi “Bài đã 2023, còn đúng không?”, trả lời: Bài này chỉ phản ánh một thời điểm. Chương trình dùng nó để giải thích lý do của các rule, chứ không để đánh giá công cụ hiện tại.

  Nếu học viên hỏi “Vì sao rule transcript giữ timestamp và lời nguyên văn?”, trả lời: Vì đó là hai thứ NN/g thấy công cụ làm mất.

  Câu hỏi cho lớp: Chúng ta sẽ đưa cho AI những gì ngoài transcript?
- 🎨 Visual hint: THREE CARDS. Ba card line art, logo NN/g ở trên.

---

### NUMBERED · Build your own test tool
- Slide: 46 (`ex-test-tool`)
- Kicker: Real example · Bank
- Title: Building your own tool to test quickly
- On-slide:
  - A Senior Product Designer at a bank used AI to build a test tool that runs on mobile.
  - 01 · The pain: Outside platforms take setup, lack features, resist changes.
  - 02 · How to: Build a concept and A/B test tool, then test desk to desk.
  - 03 · Limits: Testers are colleagues; no data logged, speed not measured.
- Ví dụ: có (trường hợp thật do một designer kể lại, đã ẩn tên người và công ty; designer chưa xác nhận lại bản ghi `[to confirm]`)
- Câu hỏi hay gặp: có 1 câu (xem speaker notes)
- Speaker notes:

  Ví dụ này đến từ một Senior Product Designer ở một ngân hàng. Bạn ấy cần test nhanh ngay trong văn phòng.

  Trước đó, mỗi lần test phải set up trên nền tảng của bên thứ ba. Việc này tốn thời gian, thiếu feature cần dùng và khó chỉnh theo ý mình.

  Bạn ấy dùng AI tự dựng một tool concept testing và A/B testing chạy trên mobile. Tool chưa hoàn chỉnh, nhưng đủ để cầm đến từng bàn và hỏi mọi người. Cách test nhanh với người gặp được ngay như vậy gọi là guerrilla testing, và bạn ấy kỳ vọng nhờ nó mà validate nhanh hơn.

  Đồng nghiệp giúp bạn thấy sớm lỗi usability, nhưng chưa cho biết user thật có cần sản phẩm hay không. Tool cũng chưa ghi data, và chưa ai đo xem nhanh hơn bao nhiêu. Khi bắt đầu ghi data, bạn cần xin consent, ẩn danh và theo policy công ty.

  Nếu học viên hỏi “Có nên bỏ hẳn nền tảng bên ngoài không?”, trả lời: Ví dụ này chưa trả lời được. Tool tự dựng hợp với test nhanh; khi cần tuyển đúng nhóm người dùng hoặc lưu data, bạn cân nhắc lại.

  Câu hỏi cho lớp: Bước test nào của bạn đang chậm vì tool?
- 🎨 Visual hint: THREE CARDS. Ba card cùng cấp, mỗi card một minh hoạ line art.

---

### NUMBERED · Four common mistakes when trusting AI
- Slide: 47 (`ai-mistakes`)
- Kicker: Note
- Title: Four common mistakes *when trusting AI*
- On-slide:
  - Counting rows, not problems: Three rows, one bug. Merge before rating.
  - Guessing from a static image: Mark it unknown, then try it yourself.
  - It runs, so it is accessible: Working flow, faint text. Run all three passes.
  - Copying AI’s quotes: The quote may not exist. Find the exact words.
- Ví dụ: Không cần. Mỗi card đã là một tình huống.
- Câu hỏi hay gặp: None.
- Speaker notes:

  Bốn lỗi này dễ lọt qua vì kết quả của AI trông đã gọn gàng.

  - Khi đọc danh sách finding, bạn gộp những dòng cùng nói một lỗi rồi mới chấm severity.
  - Màn tĩnh chỉ cho thấy một trạng thái. Điều ảnh không cho thấy thì ghi unknown.
  - Prototype chạy đúng flow chưa nói gì về accessibility, kể cả khi prompt đã yêu cầu.
  - Mở transcript và tìm đúng câu trích trước khi đưa vào report.

  Câu hỏi cho lớp: Bạn đã gặp lỗi nào trong bốn lỗi này?

  Chuyển từ slide xuống notes:

  - Đếm số dòng thay vì số vấn đề: một lỗi bị ghi nhiều lần. Gộp finding trùng trước khi chấm severity.
  - Đoán tương tác từ ảnh tĩnh: ảnh không cho thấy loading hay lúc nhập sai. Ghi unknown rồi tự thử.
  - Thấy chạy được thì tưởng là accessible: flow chạy nhưng chữ vẫn mờ và nút vẫn chưa có tên. Chạy đủ ba lượt kiểm.
  - Chép luôn quote của AI: quote đó có thể không có trong transcript. Tìm đúng câu gốc trước khi đưa vào report.
- 🎨 Visual hint: FOUR CARDS. Bốn card: ba dòng cùng một lỗi, màn tĩnh cạnh dấu hỏi, flow chạy được nhưng chữ quá mờ, câu trích không có trong transcript.

---

### DIAGRAM · Contribution, not measurement
- Slide: 48 (`contrib-note`)
- Kicker: Note
- Title: Signals, *not yet results*
- On-slide:
  - Tested prototype: Signals about the experience
  - Launch
  - Business result: Needs real data
  - Not proven yet: that the second-order rate goes up.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 1 câu (xem speaker notes)
- Speaker notes:

  Prototype đã test cho chúng ta tín hiệu. Còn business outcome thì cần dữ liệu thật sau launch.

  - Bảng đóng góp ở cuối buổi là suy luận của chương trình từ mục tiêu của từng lesson.
  - Điều chúng ta làm được ngay bây giờ: cùng Product và Business xác định vấn đề cần giải quyết, rồi dùng AI để làm nhanh hơn mà vẫn tự kiểm tra kết quả và tự quyết định.

  Vì vậy đừng xem tín hiệu từ test là kết quả kinh doanh.

  Ví dụ: trong một buổi test, 4 trên 5 người làm xong task; còn khách có quay lại mua nữa không (second-order rate trên slide) thì sau launch mới đo được.

  Nếu học viên hỏi “Khi nào đo được business outcome?”, trả lời: Sau launch, bằng dữ liệu thật. Việc này nằm ngoài phạm vi khoá học.

  Câu hỏi cho lớp: Project của chúng ta cần dữ liệu gì sau launch để biết prototype có tác động kinh doanh hay không?

  Chuyển từ slide xuống notes:

  - Prototype đã test cho bạn tín hiệu về trải nghiệm, chứ chưa chứng minh được second-order rate sẽ tăng.
- 🎨 Visual hint: SCHEMATIC. Trục thời gian: prototype đã test cho tín hiệu, business result chỉ có sau launch.

---

### MILESTONE · Quick check
- Slide: 49 (`quiz-opener-end`)
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  Chúng ta dừng một chút để xem còn nhớ gì từ phần vừa học. Quiz không chấm điểm, chọn sai cũng không sao.

  Mỗi người gõ đáp án vào chat. Slide này và câu hỏi kế tiếp mất khoảng 2 đến 3 phút.
- 🎨 Visual hint: TYPOGRAPHIC. Nền tím; line art trắng hai người đang trò chuyện phía trên tiêu đề.

---

### NUMBERED · Quick check 2
- Slide: 50 (`quiz-2`)
- Kicker: Quick check
- Title: Why not let AI play the user *in testing?*
- On-slide:
  - A · AI cannot read the prototype
  - B · Simulated users lean towards pleasant answers
  - C · Idealised behaviour hides where real people stumble
  - D · AI is no help at all in usability testing
  - E · Simulated users often fail tasks, which skews results
  - Answer: B, C. Simulated users usually complete every task, which hides what you need to see.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  Câu hỏi cho lớp: vì sao không để AI đóng vai người dùng khi test? Câu này có hơn một đáp án đúng, mỗi người gõ các chữ cái vào chat.

  Đáp án hiện ở lần click kế tiếp: B và C.

  - B và C là hai lý do chính.
  - A sai vì AI đọc được màn hình, vấn đề là nó không cư xử như người thật.
  - D sai vì AI vẫn giúp được khâu chuẩn bị và gom ghi chú.
  - E sai vì người dùng mô phỏng thường làm được mọi task.
- 🎨 Visual hint: TYPOGRAPHIC. Năm lựa chọn chữ cái tím; khung đáp án hiện sau một click.

---

### Q&A
- Slide: 51 (`s37`)
- Kicker: You want to ask about
- Title: Q&A
- On-slide:
  - Today's content
  - Career direction
  - The course
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  - Phần Q&A có sáu phút.
  - Mấy câu hay gặp là: không tìm được người test phải làm sao, AI chấm severity khác chúng ta thì giữ bên nào, có audit bản developer build không.
  - Câu hỏi nào mở ra chủ đề mới thì ghi vào parking lot rồi trả lời sau buổi học.

  Câu hỏi cho lớp: Về audit, accessibility hay test, chúng ta còn điều gì chưa chắc không?
- 🎨 Visual hint: TYPOGRAPHIC. Ba chủ đề cạnh tiêu đề.

---

### PRACTICE · Audit, then plan the test
- Slide: 52 (`practice`)
- Kicker: Practice
- Title: Audit first,\n*then plan the test*
- On-slide:
  - Card 1 · Homework · Audit prototype:
    - Audit the prototype against the principles
    - Run the accessibility checklist with AI
  - Card 2 · Homework · Write the test plan:
    - Write Goals, Signals, Metrics and tasks
    - Book 3 to 5 testers
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  Hai việc này đều làm ở nhà, và đầu Lesson 12 chúng ta chữa bài.

  1. Audit prototype: audit cùng AI với các principles, chạy checklist accessibility, rồi ghi vào audit report.
  2. Viết test plan: Goals, Signals, Metrics và task, sau đó hẹn 3 đến 5 người đúng nhóm người dùng.

  Câu hỏi cho lớp: Bạn định mời ai test?
- 🎨 Visual hint: TWO CARDS. Card 1 là màn hình dưới kính lúp biến thành report; card 2 là goal biến thành plan và ba người test.

---

### END
- Slide: 53 (`s39`)
- Kicker: Takeaway
- Title: *Audit first,*\nthen ask real people
- On-slide:
  - Next session: Test, Report & Wrap-up
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:

  Cảm ơn cả lớp.

  - Bạn audit prototype, viết test plan và hẹn người test trước Lesson 12.
  - Đầu Lesson 12 chúng ta chữa bài đó, rồi test.

  Câu hỏi cho lớp: Bạn sẽ mời ai test đầu tiên?
- 🎨 Visual hint: Nền tím; màn hình dưới kính lúp, rồi một người đang nói.

---

## Appendix. Slides moved out of the teaching flow

*Chiếu khi học viên hỏi. Các slide này không nằm trong luồng dạy chính.*

### DIAGRAM · Six layers of an audit (state, content, flow)
- Slide: 54 (`s10b`)
- Kicker: Scope · 2/2
- Title: The six layers of a *UX audit*
- On-slide:
  - State: States beyond the ideal one: empty, loading, error. Are there empty, loading and error states yet?
  - Content: Words on the interface: labels, messages, instructions. Are labels consistent with the content voice?
  - Flow: The chain of steps a user goes through to complete a goal. Does it match the requirements and the chosen flow?
- Ví dụ: xem slide kế tiếp
- Câu hỏi hay gặp: None.
- Speaker notes:

  Ba layer còn lại là chỗ AI hay bỏ sót nhất khi dựng, vì chúng cần nhìn ra ngoài một khung hình tĩnh.

  Ba layer sau:

  - State: màn hình có đủ empty, loading và error state không? Một màn tĩnh chỉ cho thấy một trạng thái; điều không thấy thì ghi unknown.
  - Content: nhãn, thông báo có nhất quán với content voice không?
  - Flow: từng bước có khớp requirement và flow chúng ta đã chọn ở buổi 4 không?

  Ví dụ trong Delivery App: thiếu state “không còn khung giờ nào” là layer state; chỗ này ghi “Order” nhưng chỗ kia ghi “Purchase” là layer content; thiếu xác nhận sau khi chọn khung giờ là layer flow.

  Câu hỏi cho lớp: Trong sáu layer, bạn nghĩ prototype của bạn yếu nhất ở layer nào?
- 🎨 Visual hint: SCHEMATIC. Ba layer còn lại, mỗi layer có một mô tả và một câu hỏi kiểm.

---

### DIAGRAM · Six layers of an audit
- Slide: 55 (`x-layers`)
- Kicker: Scope
- Title: The six layers of an audit
- On-slide:
  - Heuristic: Does it break a heuristic?
  - Accessibility: Contrast, focus, touch targets
  - Design system: Right tokens and components?
  - State: Empty, loading, error
  - Content: One voice, one label
  - Flow: Matches the chosen flow?
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 1 câu (xem speaker notes)
- Speaker notes:

  Mỗi layer trả lời một câu hỏi riêng. Một màn hình qua được layer này vẫn có thể hỏng ở layer khác.

  - Layer heuristic dùng mười heuristic của Nielsen.
  - Layer accessibility xét contrast, visible focus và touch target, theo checklist ở phần 02. Phần đó có ba lượt kiểm riêng.
  - Layer design system tìm raw value và component nằm ngoài inventory.
  - Layer state và content là hai chỗ AI hay bỏ sót nhất khi dựng.
  - Layer flow đối chiếu với flow và requirement chúng ta đã chọn ở Lesson 7.

  Nên đừng vội yên tâm khi màn hình mới qua được một layer.

  Ví dụ: trong Delivery App, mỗi layer cho ra một finding, như thiếu bước xác nhận sau khi chọn khung giờ, touch target dưới 44 px, hoặc chỗ này ghi “Order” còn chỗ kia ghi “Purchase”.

  Nếu học viên hỏi “Phải audit đủ sáu layer không?”, trả lời: Không. Chúng ta chọn layer phù hợp với flow, và ghi rõ layer nào chưa rà.

  Câu hỏi cho lớp: Bạn nghĩ prototype của bạn yếu nhất ở layer nào?

  Chuyển từ slide xuống notes:

  - Heuristic: kiểm xem màn hình có vi phạm heuristic nào không.
  - Accessibility: kiểm bằng checklist riêng ở phần 02.
  - Design system: kiểm xem màn hình có dùng đúng token và component không.
  - State: kiểm xem có đủ empty, loading và error state không.
  - Content: kiểm xem nhãn có nhất quán với content voice không.
  - Flow: kiểm xem màn hình có khớp với requirement và flow đã chọn không.
- 🎨 Visual hint: SCHEMATIC. Sáu ô xếp 3 nhân 2, mỗi ô một hình nhỏ và một câu ngắn.

---

### NUMBERED · Metrics in a real test plan
- Slide: 56 (`ex-metrics`)
- Kicker: Example
- Title: Metrics in the *test plan*
- On-slide:
  - Task success · 80%: Finished without help. Target 80%. Below 60%, redesign first.
  - Time on task · illustration · 2×: No target set. Flag anyone above twice the median.
  - SUS · 68 (thang 0 đến 100): Above average. A health check, not a pass mark.
  - Baseline: none. Target set by the team, not yet confirmed by a PO (the project has no real PO).
- Ví dụ: có (dự án mẫu Travel Buddy)
- Câu hỏi hay gặp: None.
- Speaker notes:

  Slide “From goal to metric” ở phần 03 cho chúng ta công thức. Còn đây là phần metric trong test plan thật của Travel Buddy, dành cho 8 đến 12 người, năm task theo hành trình.

  Ba metric chính:

  1. Task success: hoàn thành không cần trợ giúp, mục tiêu 80% trở lên mỗi task, dưới 60% là ưu tiên thiết kế lại.
  2. Time on task: không đặt mục tiêu, chỉ so tương đối và đánh dấu giá trị cao hơn hai lần median.
  3. SUS: 68 trở lên là trên trung bình, dùng để xem tình trạng chung, không phải ngưỡng đạt.

  Project này ghi thẳng là chưa có baseline và PO chưa xác nhận mục tiêu. Chưa biết thì cứ ghi rõ là chưa biết, như vậy tốt hơn giả vờ đã có chuẩn.

  Câu hỏi cho lớp: Metric nào trong plan của chúng ta chưa có baseline, và chúng ta ghi nó thế nào?

  Chuyển từ slide xuống notes:

  - Task success: hoàn thành không cần trợ giúp; dưới 60% thì ưu tiên thiết kế lại flow đó.
  - Time on task: chỉ so tương đối, đánh dấu khi cao hơn hai lần median. Các thanh trên slide là minh hoạ, không phải số liệu của project.
  - SUS: cho biết tình trạng chung, không phải ngưỡng đạt.
- 🎨 Visual hint: DATA. Ba card: đồng hồ đo có mốc 80%, các thanh theo từng participant với đường hai lần median, thang SUS có mốc 68.

---

### NUMBERED · A test run by AI
- Slide: 57 (`ex-sim`)
- Kicker: Real example · Travel Buddy
- Title: A test round with *AI role-play*
- On-slide:
  - SEQ, out of 7 · 4.6, target 5.5: Below the target. One task was completely blocked (SEQ 1).
  - SUS, out of 100 · 69.2: One good run lifts it. AI personas scored 80, 62.5 and 65.
  - Verdict · 0 real people: Only hypotheses until real people test it.
  - Source: test report of the Travel Buddy sample project, recorded as simulated.
- Ví dụ: có (test report simulated của dự án mẫu Travel Buddy)
- Câu hỏi hay gặp: None.
- Speaker notes:

  Ở phần 03, chúng ta đã nói AI không thay được người dùng thật. Đây là một vòng test của Travel Buddy lại để AI đóng vai người dùng, để chúng ta xem nó cho ra kết quả kiểu gì.

  Ba con số:

  - SEQ trung bình 4,6 trên 7, thấp hơn mục tiêu 5,5. Một task bị chặn hoàn toàn.
  - SUS trung bình 69,2 trên 100: ba persona do AI đóng vai chấm 80, 62,5 và 65, và một lượt chạy tốt kéo điểm lên.
  - Số người thật: 0.

  Project tự ghi vòng này là simulated. Kết quả chỉ là hypothesis cần kiểm chứng, chưa qua gate “người thật đã test”. Hai finding nghiêm trọng nhất vẫn có ích để chọn việc cần kiểm chứng.

  Câu hỏi cho lớp: Chúng ta sẽ ghi gì vào báo cáo để người đọc không nhầm mấy con số này với kết quả từ người thật?

  Chuyển từ slide xuống notes:

  - SEQ 4,6 trên 7: mục tiêu là 5,5 trở lên, và có một task bị chặn hoàn toàn (SEQ 1).
  - SUS 69,2 trên 100: ba persona do AI đóng vai chấm 80, 62,5 và 65, trong đó một lượt chạy tốt kéo điểm lên.
  - Kết quả chỉ là hypothesis cần kiểm chứng, vì chưa qua gate “người thật đã test”.
- 🎨 Visual hint: DATA. Hai thang điểm (1 đến 7, 0 đến 100) và ba hình người để trống.

---

### DIAGRAM · A tool that reads code
- Slide: 58 (`x-uber`)
- Kicker: Example
- Title: Using AI to generate *accessibility specs*
- On-slide:
  - Component in Figma: read by the agent
  - uSpec agent: runs locally, over MCP
  - iOS, Android, Web: screen reader spec
  - All three in under two minutes, says the article. It does not describe a step where a person checks the specs.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 1 câu (xem speaker notes)
- Speaker notes:

  Uber dùng AI cho một việc cụ thể: viết spec screen reader cho component, thay vì để từng người làm thủ công trên từng nền tảng.

  - Mỗi phần của spec có một skill riêng. Riêng phần screen reader, agent load tài liệu tham khảo của từng nền tảng trước khi phân tích.
  - Một lần chạy sinh spec screen reader cho iOS, Android và Web trong dưới hai phút, theo bài viết.
  - Bài viết ghi rằng AI chọn từ các API đã có tài liệu, thay vì đoán tên thuộc tính.
  - Bài viết không mô tả ai kiểm tra spec được sinh ra, nên chúng ta không suy ra rằng spec đã chính xác.
  - Slide này cho thấy AI làm tốt khi input có cấu trúc, ví dụ một design system.

  Ví dụ: blog Uber, 11/03/2026; design system có hàng trăm component trên bảy nền tảng; bài viết không nêu tỷ lệ lỗi hay số spec đã tạo.

  Nếu học viên hỏi “Đây có phải là audit không?”, trả lời: Không. Đây là sinh spec ở lúc thiết kế, để người dựng biết cần gán gì cho screen reader. Việc kiểm tra vẫn là việc của người.

  Câu hỏi cho lớp: Design system của chúng ta có đủ cấu trúc để AI sinh spec từ đó không?

  Chuyển từ slide xuống notes:

  - Uber xây một hệ thống tên là uSpec: agent đọc component trong Figma rồi sinh spec.
  - Một lần chạy sinh spec screen reader cho iOS, Android và Web trong dưới hai phút.
  - Hệ thống chạy ở máy local, kết nối Figma với AI coding tool qua MCP.
  - Bài viết không mô tả bước nào có người kiểm tra spec do AI sinh ra.
- 🎨 Visual hint: SCHEMATIC. Sơ đồ từ component trong Figma, qua uSpec agent, ra ba spec; logo Uber.

---

### DIAGRAM · A scan-and-fix loop
- Slide: 59 (`x-deque`)
- Kicker: Real example · Deque
- Title: A *scan, fix, rescan* loop
- On-slide:
  - Vòng lặp: Scan → Fix → Rescan
  - AI coding tools run axe and get fix suggestions in the editor
  - 20 to 40% fewer hours spent on fixes, by Deque’s own report
  - No sample, time period or baseline given
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 1 câu (xem speaker notes)
- Speaker notes:

  Điều đáng học ở đây là vòng lặp. AI không tự nghĩ ra cách sửa đúng. Nó quét bằng một công cụ đo được, sửa theo kết quả, rồi quét lại.

  - Trang Deque ghi là giảm 20 đến 30% số giờ cho issue tự động, và 30 đến 40% khi mở rộng sang issue tìm thủ công.
  - Bài “Vibe fixing” mô tả vòng analyze, remediate, rồi reanalyze. Ví dụ trong bài là một component React dựng từ Figma.
  - Cả hai nguồn đều là nội dung của vendor bán công cụ này.

  Ví dụ: trang Deque về Axe MCP Server; bài “Vibe fixing”, 16/09/2025; cả hai đều là nội dung của vendor.

  Nếu học viên hỏi “Con số 40% đáng tin không?”, trả lời: Đây là số vendor tự báo cáo, không có mẫu hay baseline. Chỉ dùng nó để thấy cách người ta đang làm, chưa phải bằng chứng về hiệu quả.

  Câu hỏi cho lớp: Prototype của chúng ta đã có vòng “đo rồi mới sửa” chưa?

  Chuyển từ slide xuống notes:

  - Deque cho AI coding tool chạy axe và nhận gợi ý sửa ngay trong editor.
  - Quy trình là quét, sửa theo gợi ý, rồi quét lại.
  - Deque tự báo cáo là giảm được 20 đến 40% số giờ sửa.
  - Trang này không nêu mẫu, khoảng thời gian hay baseline.
- 🎨 Visual hint: SCHEMATIC. Vòng lặp ba bước bên trái, con số lớn bên phải.

---

### MILESTONE · Audit hunt
- Slide: 60 (`hunt`) · ẩn trên deck
- Num: 5
- Kicker: Activity
- Title: Audit Hunt
- Sub: Find and score the problems on one Delivery App screen.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 1 câu (xem speaker notes)
- Speaker notes:

  Màn này có vài vấn đề được cài sẵn. Chúng ta tự tìm trong hai phút, rồi gán layer và severity cho từng vấn đề.

  - Hai phút tự tìm, một phút đối chiếu với bản nháp AI soạn (AI chạy với principle-checks.md và accessibility-rules.md), rồi hai phút công bố đáp án.
  - Mỗi người đếm xem AI sai bao nhiêu finding và bỏ sót bao nhiêu.
  - Màn hình nằm ở slide kế tiếp và đáp án ở slide sau đó. Nguồn của màn hình là assets/templates/audit-hunt/screen.html, và bản nháp này chưa thử với lớp.
  - Dữ liệu là hư cấu, nên đừng dán tài liệu bảo mật vào.

  Nhớ đếm lỗi của AI chứ đừng chỉ đọc kết quả.

  Ví dụ: trong Delivery App, màn “Choose delivery time” có vài vấn đề cài sẵn như thiếu state, nhãn lệch, touch target nhỏ.

  Nếu học viên hỏi “Không tìm được lỗi nào thì sao?”, trả lời: Chúng ta đối chiếu theo sáu layer trong bảng, hỏi từng layer một.
- 🎨 Visual hint: TYPOGRAPHIC. Milestone nền tím, số phút lớn.

---

### IMAGE · Audit hunt screen
- Slide: 61 (`s32`) · ẩn trên deck
- Kicker: Sample screen
- Title: Screen to audit
- On-slide:
  - The Delivery App's “Choose delivery time” screen.
- Ví dụ: có (trong Delivery App, màn chọn khung giờ giao trên điện thoại, có bảy vấn đề cài sẵn ở nhiều layer)
- Câu hỏi hay gặp: có 1 câu (xem speaker notes)
- Speaker notes:

  Đây là màn hình chúng ta audit trong hai phút. Với mỗi vấn đề, chúng ta ghi layer và severity. Chỉ ghi điều nhìn thấy được trên màn hình.

  - Màn hình có bảy vấn đề cài sẵn, nằm ở nhiều layer khác nhau.
  - Màn tĩnh không cho thấy empty, loading và error state; điều không thấy thì ghi unknown.
  - Màn hình được nhúng vào slide dưới dạng khung điện thoại từ screen.html.

  Ví dụ trong Delivery App, màn chọn khung giờ giao trên điện thoại, có bảy vấn đề cài sẵn ở nhiều layer.

  Nếu học viên hỏi “Màn này có empty hay error state không?”, trả lời: Màn tĩnh chỉ cho thấy một trạng thái; điều không thấy trong ảnh thì ghi unknown.
- 🎨 Visual hint: REAL. Khung điện thoại đặt giữa slide, không chú thích vấn đề.

---

### NUMBERED · Audit hunt answers
- Slide: 62 (`answers`) · ẩn trên deck
- Kicker: Answers
- Title: Seven planted problems
- On-slide:
  - 1 · No cut-off shown · flow · severity 4
  - 2 · Locked time slot with no reason · P1 · severity 3
  - 3 · Focus not visible · P33 · severity 3
  - 4 · Small touch target · P34 · severity 2
  - 5 · “Purchase” label does not match “Order” · content · severity 2
  - 6 · Raw colour on button · design system · severity 1
  - 7 · Placeholder too faint · P30 · severity 2
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: có 2 câu (xem speaker notes)
- Speaker notes:

  Slide này nằm ở Appendix, dùng khi chúng ta chạy Audit Hunt.

  Chúng ta đối chiếu từng vấn đề, rồi đếm xem AI bỏ sót mấy vấn đề và sai mấy finding.

  - Vấn đề 1 chỉ thấy được khi so với requirement của flow ở Lesson 7.
  - Vấn đề 5 và 6 cùng nằm ở một nút. Khi AI tự dựng một thứ, nó thường kéo theo thứ khác. Nút này còn có chữ trắng trên nền cam với contrast khoảng 3,6:1, chưa nằm trong bảy điểm cài sẵn.
  - Trong lần chạy thử của chương trình, AI tìm lại được cả bảy vấn đề, nhưng chấm lệch severity ở vấn đề 1, 2 và 6.
  - Severity chỉ là gợi ý, và lệch một bậc là bình thường.
  - Mỗi người đếm số lỗi của AI để biết AI đáng tin đến đâu với loại task này.

  Nhớ đếm lỗi của AI chứ đừng chỉ đọc kết quả.

  Ví dụ: trong Delivery App, vấn đề 1 nặng nhất vì khách thanh toán xong mới biết không đổi được khung giờ.

  Nếu học viên hỏi “Em chấm lệch một bậc thì sao?”, trả lời: Bình thường. Lệch hai bậc trở lên thì chúng ta nêu lý do.

  Nếu học viên hỏi “AI hay bỏ sót vấn đề nào nhất?”, trả lời: Thường là vấn đề flow (số 1), vì phải đối chiếu với requirement chứ không chỉ nhìn ảnh.
- 🎨 Visual hint: TYPOGRAPHIC. Bảy dòng với số lớn.

---

## Not in the built deck

*Các slide này có trong outline cũ nhưng không có trong deck hiện tại. Giữ lại để tham khảo, chưa dựng.*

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

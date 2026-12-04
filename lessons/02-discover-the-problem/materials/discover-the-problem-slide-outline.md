---
title: "Discover the Problem"
lesson_file: "discover-the-problem-lesson.md"
level: ""
slide_count: 82
duration: "90 min"
status: draft
built_deck: "https://claude.ai/artifact/5imC8V6rhuh6XrztMw32F6"
last_synced: 2026-11-29
---

## Session metadata

| Field           | Value                                                                                                                                    |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Program         | AI Design Workflow                                                                                                                       |
| Track / session | Buổi 2 của series, 90 phút, online, 7 đến 8 designer; sau đó là chuỗi practice ở nhà, rồi buổi practice trên lớp |
| Stage           | Discover                                                                                                                                 |
| Prior session   | Buổi 1: Set Up Your AI Workspace                                                                                                     |
| Next session    | Practice 2                                                                                                                               |
| Timing note      | Ingest data (bốn bước, kiểm bản sạch) thêm khoảng 8 phút, năm slide cách dùng AI của Break the brief (một sơ đồ chuỗi, ba cách dùng và một slide ví dụ assumption) thêm khoảng 8 phút. Đã bớt khoảng 16 phút ở Understand our users: sáu slide nền tảng phỏng vấn (User interview, Research plan, một trang research plan, Interview fundamentals, Avoid and probe, Pilot with a colleague) và ba slide method recap của Break the brief chuyển sang Appendix, không xoá. Lớp cần ôn thì mở lại từ Appendix. Hai câu Quick check (sau Principles for AI và trước Q&A) thêm khoảng 5 phút, chưa bớt phần nào để bù. Evidence notes và blind synthesis đã chuyển sang Lesson 3 |
| Running example | App giao đồ ăn                                                                                                                           |

---

## Slides

### COVER
- Year: 2026 · UX Level Up
- Stage: Discover
- Title: Khám phá\n*vấn đề*
- Subtitle: Hiểu người dùng bằng bằng chứng, không bằng assumption.
- Author: AI Design Workflow
- Right panel photo: Hai người ngồi đối diện nhau bên bàn tròn, một người đang kể chuyện
- Speaker notes:
  - Chào lớp. Buổi này mở stage Discover: bạn học cách kiểm tra một brief trước khi thiết kế. AI soạn nháp, bạn kiểm tra, bạn quyết định.
  - Sau buổi học, bạn có thể:
    - Chỉ ra Discover nằm ở đâu trong Double Diamond, AI giúp được gì và chưa giúp được gì ở stage này.
    - Viết một principle riêng của sản phẩm và giải thích vì sao chuẩn phải đặt trước khi AI chạy.
    - Mô tả ba việc của Break the brief (scope, assumption, research question), file mỗi việc tạo ra và phần bạn kiểm tra.
    - Giải thích vì sao AI không được đóng vai PO hay user.
    - Nêu bốn thói quen của một buổi phỏng vấn tốt và vai trò của AI khi chuẩn bị phỏng vấn.
  - Ví dụ xuyên suốt cả buổi: team app giao đồ ăn nhận brief “cải thiện onboarding”. Mỗi bước mình sẽ quay lại ví dụ này.
  - Sau buổi học có chuỗi practice ở nhà, làm trên project của bạn. Buổi này chỉ để biết cần làm gì.

  > Bạn mong mang gì ra khỏi buổi này để dùng ngay trong project của mình?
- 🎨 Visual hint: Cover layout, cố định. Panel trái trắng với dòng năm, nhãn stage, title (accent ở dòng 2) và subtitle. Panel phải là ảnh thật trên nền purple.

---


## 1. Opening

---

### NUMBERED · Agenda
- Kicker: Lộ trình
- Title: Nội dung\n*buổi học*
- On-slide:
  - 01 · Cho AI những gì team đã biết
  - 02 · Principles cho AI
  - 03 · Break the brief
  - 04 · Understand our users
  - 05 · Ingest data
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là lộ trình của buổi hôm nay, gồm năm phần. Mỗi phần trả lời một câu hỏi:
    - Phần 01, Cho AI những gì team đã biết, nói vì sao đây là bước đầu tiên, team đang có tài liệu nào và mỗi nguồn còn thiếu gì, cách gom chúng thành context library, và phải làm gì khi project chưa có gì.
    - Phần 02, Principles cho AI, trả lời AI sẽ đối chiếu theo chuẩn nào, ai viết chuẩn đó và viết lúc nào.
    - Phần 03, Break the brief, đi qua ba việc để kiểm tra một brief, gồm scope, assumption và research question. Mỗi việc tạo ra một file.
    - Phần 04, Understand our users, đi từ research question đến câu hỏi phỏng vấn, rồi chuẩn bị plan và script với AI, kèm các quy tắc dữ liệu. Phần nền tảng phỏng vấn nằm ở Appendix.
    - Phần 05, Ingest data, đi từ recording đến transcript sạch. Chúng ta ẩn danh trên máy trước, nhờ AI làm sạch sau, rồi chạy chương trình để chắc rằng AI không đổi lời người nói.
  - Thứ tự này đi từ điều quan sát được đến điều cần học. Vì vậy chúng ta bắt đầu từ những gì đang có, đặt chuẩn, kiểm tra brief, rồi mới hỏi người thật.
  - Cuối buổi có phần Q&A và một slide practice cho chuỗi việc làm ở nhà.

  > Trong năm phần này, phần nào chúng ta đang làm nhiều nhất trong công việc hiện tại?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink.

---

### MILESTONE · Activity
- Title: AI biết gì về sản phẩm?
- On-slide:
  - Sub: Nếu hôm nay bạn nhờ AI giúp một việc cho sản phẩm, AI cần biết những gì trước?
- Kiểu thảo luận: Câu hỏi mở
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Nếu hôm nay bạn nhờ AI giúp một việc cho sản phẩm, AI cần biết những gì trước? Designer hay product đều trả lời được. Bạn gõ vào chat hoặc bật mic.
  - Câu trả lời hay gặp:
    - Sản phẩm làm gì, cho ai.
    - Business đang muốn gì, đo bằng số nào.
    - Ràng buộc: kỹ thuật, pháp lý, hạn chót.
    - Những gì team đã biết về người dùng.
    - Design system và những quyết định đã chốt.
  - Hỏi tiếp: những thứ đó đang nằm ở đâu? Trong tài liệu, trong chat, hay trong đầu một người?
  - Chúng ta giữ danh sách này để so lại khi gom tài liệu. Giờ vào phần một: cho AI những gì team đã biết, trước khi đi hỏi người thật.
- 🎨 Visual hint: Nền tím như slide Activity; line-art trắng hai người đang trò chuyện, hai bong bóng có ký hiệu theo nội dung; tiêu đề lớn và một câu căn giữa.

---


## 2. Feed: cho AI những gì team đã biết

---

### SECTION DIVIDER · Feed
- Num: 01
- Kicker: Phần một
- Title: Cho AI những gì team đã biết
- On-slide:
  - Sub: Context library
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đầu tiên là Context Library. Chúng ta sẽ cùng tìm hiểu:
    - Vì sao Context Library là bước đầu tiên khi xây dựng AI design workflow.
    - Team đã có sẵn những tài liệu, dữ liệu và nguồn thông tin nào? Mỗi nguồn có điểm mạnh và giới hạn gì?
    - Làm thế nào để tập hợp, sắp xếp và cung cấp context cho AI theo cách có thể kiểm tra lại?
    - Nếu bắt đầu một project hoàn toàn mới, chưa có tài liệu hay dữ liệu gì, chúng ta nên bắt đầu từ đâu?
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### NUMBERED · Why this is the first step
- Kicker: Lý do
- Title: Vì sao đây là\n*bước đầu tiên*
- On-slide:
  - 01 · AI chỉ biết những gì bạn đưa cho nó: thiếu context, AI sẽ tự lấp chỗ trống bằng những câu nghe có vẻ hợp lý
  - 02 · Ít tốn effort nhất: không cần hẹn ai, AI đọc được ngay tài liệu team đã có
  - 03 · Các bước sau dùng lại được: principles, break the brief và ingest đều lấy dữ liệu từ library, nên bạn chỉ dựng một lần
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta bắt đầu bằng việc đưa cho AI những gì team đã biết, vì ba lý do:
    - AI cần context để đưa ra câu trả lời có cơ sở. Nếu thiếu thông tin, AI sẽ tự lấp những khoảng trống bằng những câu nghe có vẻ hợp lý nhưng chưa chắc đúng. Đây cũng là điều chúng ta đã thấy qua ví dụ hallucination ở Lesson 1.
    - Đây là bước dễ bắt đầu nhất. Chúng ta chưa cần phỏng vấn hay hẹn gặp bất kỳ ai. Có thể bắt đầu ngay với những tài liệu và thông tin team đang có.
    - Những gì xây dựng ở bước này sẽ được dùng lại ở các bước sau. Principles, Break the Brief và Ingest đều sử dụng dữ liệu từ Context Library. Vì vậy, chúng ta chỉ cần tổ chức nguồn context một lần để tiếp tục sử dụng trong workflow.
- 🎨 Visual hint: TYPOGRAPHIC. Trái: tiêu đề; phải: ba hàng đánh số lớn, đường kẻ mảnh giữa các hàng.

---

### FEATURE GRID · Existing documents
- Kicker: Trong team
- Title: Bắt đầu từ\n*tài liệu team đã có*
- On-slide:
  - PRD và spec: những gì team đã quyết
  - Ticket và chat support: vấn đề khách đã báo
  - Review và diễn đàn: điều khách tự nói ra
  - Research cũ: những gì team từng tìm hiểu
  - Analytics: khách thực sự làm gì
  - Ghi chú họp và quyết định: những gì team đã bàn
  - AI đọc được tất cả các loại này, nhiều file cùng lúc.
- Ví dụ: có (Delivery App: review nói không đổi được khung giờ sau khi thanh toán)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước đã nói vì sao chúng ta nên bắt đầu từ những gì team đang có. Vậy cụ thể, team thường đã có sẵn những nguồn thông tin nào?
  - Chúng ta thường gặp sáu loại tài liệu:
    - PRD và spec cho biết những gì team đã thống nhất và quyết định về sản phẩm.
    - Ticket và chat support ghi lại những vấn đề khách hàng đã phản ánh.
    - Review và diễn đàn là những gì khách hàng chủ động chia sẻ về trải nghiệm của họ.
    - Research cũ cho thấy những gì team đã từng tìm hiểu và ghi nhận.
    - Analytics là dữ liệu về cách khách hàng thực sự sử dụng sản phẩm.
    - Ghi chú họp và quyết định lưu lại những gì team đã thảo luận và thống nhất trong quá trình làm việc.
  - AI có thể đọc nhiều tài liệu cùng lúc, giúp chúng ta nhìn lại những thông tin vốn đang nằm rải rác ở nhiều nơi.
  - Tất nhiên, tài liệu chỉ cho chúng ta biết những gì đã được ghi nhận. Với những điều chưa có câu trả lời, chúng ta sẽ hỏi trực tiếp người dùng ở phần Understand Our Users.
  - Quick check: bạn có biết các file này nên đưa vào ở định dạng file nào không?
- 🎨 Visual hint: Lưới 3 cột, 2 hàng; mỗi ô có đường kẻ đậm phía trên, icon Material Symbols tím, tiêu đề đậm và một dòng mô tả; một dòng chốt bên dưới.

---

### NUMBERED · Existing sources
- Kicker: Nguồn
- Title: Mỗi nguồn cho thấy gì,\n*còn thiếu gì*
- On-slide:
  - 01 · Ticket và chat support: cho thấy vấn đề của người đang gặp trục trặc; cần lưu ý: chỉ có người chủ động liên hệ
  - 02 · Review và diễn đàn: cho thấy lời khách nói một cách tự nhiên; cần lưu ý: thường là người rất thích hoặc rất bực
  - 03 · Cuộc gọi sales và CS: cho thấy điều khách cần mà chưa tìm thấy; cần lưu ý: nhiều người chưa mua, chưa phải user
  - 04 · Analytics: cho thấy hành vi của khách; cần lưu ý: không cho biết vì sao
  - 05 · PRD và research cũ: cho thấy những gì team đang tin; mở nguồn kiểm tra trước khi coi là sự thật
- Trạng thái: đang ẩn trên deck
- Ví dụ: có (GitLab: thư viện research thử hypothesis trên bốn nguồn)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta vừa xem team thường có những tài liệu nào. Giờ chúng ta xem mỗi nguồn cho biết điều gì, và nên cẩn thận ở điểm nào.
  - Có bốn nguồn về khách hàng chúng ta hay gặp:
    - Ticket và chat support đến từ những người đang gặp vấn đề, nên tín hiệu thường khá rõ. Tuy nhiên, chúng ta chỉ nghe được từ những người chủ động liên hệ.
    - Review và diễn đàn là điều khách hàng tự chia sẻ. Có điều, người viết thường là người rất thích hoặc rất bực.
    - Cuộc gọi sales và CS giúp chúng ta biết khách đang cần gì mà chưa tìm thấy. Nhưng nhiều cuộc gọi đến từ người chưa mua, tức là chưa phải user.
    - Analytics cho chúng ta thấy khách đang làm gì, nhưng không giải thích được vì sao họ làm vậy.
  - Còn PRD và research cũ phản ánh những gì team đang tin. Trước khi coi đó là sự thật, chúng ta nên mở nguồn gốc ra kiểm tra lại.
  - Một ví dụ thực tế: thư viện research của GitLab cho phép thử một hypothesis trên bốn nguồn, gồm báo cáo research nội bộ, trích dẫn từ khách hàng, cuộc gọi của sales và ticket support.
  - (Tuỳ chọn) Đối thủ cũng là một nguồn có sẵn, phần này nằm ở Appendix.
  - Lưu ý: các nhận xét về điểm cần cẩn thận ở mỗi nguồn lấy từ hướng dẫn thực hành của các hãng công cụ. Đây là kinh nghiệm chung, chưa phải số đo.

  > Ngay hôm nay chúng ta lấy được nguồn nào, và với nguồn đó chúng ta cần cẩn thận điều gì?
- 🎨 Visual hint: Bảng dạng hàng, ba cột (Nguồn, Cho thấy, Cần lưu ý), đường kẻ mảnh giữa các hàng; năm hàng cùng một kiểu.

---

### PROCESS · Build the context library
- Kicker: Cách làm
- Title: Gom thành\n*context library*
- On-slide:
  - Ẩn danh trước: làm trên máy của bạn; theo data rules
  - Chuyển sang markdown: mỗi tài liệu một file; mỗi ticket có một ID
  - Ghi đầu file: loại nguồn, ngày, người viết; lưu ý khi dùng nguồn đó
  - Đặt vào folder: folder context kèm file mục lục; quy tắc dùng nằm trong AGENTS.md
  - Câu chốt: Làm theo thứ tự: ẩn danh xong rồi mới chuyển file và đưa vào folder.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cách làm là gì? Chúng ta vừa xem mỗi nguồn cho thấy gì và còn thiếu gì. Vậy làm thế nào để đưa các nguồn đó cho AI mà vẫn kiểm tra lại được?
  - Chúng ta làm theo bốn bước:
    - Đầu tiên, chúng ta ẩn danh ngay trên máy, theo data rules ở Lesson 1. Ticket và ghi chú cuộc gọi thường có tên và email nằm lẫn trong nội dung, vì vậy nếu nhờ AI chuyển định dạng trước thì dữ liệu đã đi qua AI rồi.
    - Tiếp theo, chúng ta chuyển mỗi tài liệu thành một file markdown, ví dụ PRD một file, mỗi báo cáo research một file. Với những nguồn nhiều dòng như ticket, mỗi đợt xuất là một file và mỗi ticket có một ID. Chúng ta giữ nguyên văn, không tóm tắt.
    - Sau đó, chúng ta ghi vài dòng ở đầu file, gồm loại nguồn, ngày, người viết và điều cần lưu ý khi dùng nguồn đó, ví dụ ticket chỉ đến từ những người đã chủ động liên hệ.
    - Cuối cùng, chúng ta đặt các file vào folder context, kèm một file mục lục để AI đọc trước. Quy tắc dùng tài liệu nằm trong AGENTS.md, ví dụ chỗ nào thiếu thì ghi “chưa có nguồn”.
  - Ở slide kế tiếp, chúng ta sẽ xem một folder context ví dụ. Nếu project mới chưa có gì để gom, chúng ta sẽ nói tới ngay sau đó.
- 🎨 Visual hint: SCHEMATIC. Bốn cột không card nối bằng mũi tên: hình line-art, tiêu đề, hai gạch đầu dòng chấm purple; câu chốt dưới đường kẻ.
---

### IMAGE · Context folder example
- Kicker: Ví dụ
- Title: Folder *context*
- On-slide:
  - Cây folder `context/` gồm index.md, product/, customer/, research/
  - Context library: cả folder, là nơi chứa mọi file về context của sản phẩm.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide này cho thấy folder context trông ra sao sau khi làm xong bốn bước.
  - Context library là cả folder, nơi chứa mọi file về context của sản phẩm.
  - Ở Lesson 1, chúng ta đã gặp grounding, tức là gắn câu trả lời của AI với tài liệu được cung cấp. Context library là nơi chứa các tài liệu đó.
- 🎨 Visual hint: REAL. Một khung ở giữa chứa cây folder bằng chữ mono, kèm một dòng giải thích.

---

### PROCESS · Starting from scratch
- Kicker: Chưa có gì
- Title: Project mới thì\n*bắt đầu từ đâu*
- On-slide:
  - 01 · Viết ra điều team đang tin: gom vào một file, mỗi dòng gắn nhãn assumed
  - 02 · Gom nguồn công khai: đối thủ, review app tương tự, diễn đàn, báo cáo ngành; mỗi dòng ghi nguồn
  - 03 · Hỏi nhanh stakeholder: product, business, support; ghi lại thành file
  - Chỗ nào chưa có nguồn, ghi “chưa có nguồn”. Đó là chỗ cần hỏi người.
- Ví dụ: có (case mẫu Delivery App trong practice)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói cách gom tài liệu có sẵn. Nhưng nếu project mới hoàn toàn, chưa có gì để gom, thì chúng ta làm gì?
  - Chúng ta làm ba việc theo thứ tự:
    - Đầu tiên, chúng ta viết ra điều team đang tin. Các giả định hiện có được gom vào một file, mỗi dòng gắn nhãn assumed, và file này sẽ là đầu vào cho phần assumption ở Break the brief.
    - Tiếp theo, chúng ta gom các nguồn công khai như đối thủ, review của app tương tự, diễn đàn và báo cáo ngành. Mỗi dòng đều ghi rõ nguồn.
    - Cuối cùng, chúng ta hỏi nhanh stakeholder qua vài cuộc trao đổi ngắn với product, business và support, rồi ghi lại thành file.
  - Chỗ nào chưa có nguồn thì chúng ta ghi “chưa có nguồn”. Library còn trống cũng là một kết quả hợp lệ, vì nó cho chúng ta biết việc cần làm tiếp theo là đi phỏng vấn.
  - (Tuỳ chọn) Nếu chưa có tài liệu thật để thử, chúng ta dùng case mẫu Delivery App trong practice.
  - AI chỉ giúp được khi chúng ta biết thế nào là tốt. Vì vậy trước khi cho AI chạy bất cứ thứ gì, chúng ta đặt chuẩn trước. Phần hai là Principles cho AI.

  > Project hiện tại của chúng ta đã có gì trong library, và phần nào còn là “chưa có nguồn”?
- 🎨 Visual hint: PROCESS. Ba bước nối nhau bằng mũi tên ngang (số tím, tiêu đề đậm, một câu); một thanh nền vàng bên dưới cho câu chốt.

---

### MILESTONE · Discussion: Ai quyết định
- Title: Ai quyết định?
- On-slide:
  - Sub: Ở công ty bạn, khi hai người chọn hai hướng khác nhau, ai quyết định và dựa vào đâu?
- Kiểu thảo luận: So với thực tế
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi sang phần Principles, chúng ta nghe vài bạn kể.
  - Ở công ty bạn, khi hai người chọn hai hướng khác nhau, ai quyết định và dựa vào đâu? Designer, PM hay dev đều có chuyện để kể. Bạn nào muốn nói thì bật mic hoặc gõ vào chat.
  - Câu trả lời hay gặp:
    - Người có chức cao nhất quyết.
    - Ai thuyết phục hơn thì thắng.
    - Xem data, hoặc chạy A/B test.
    - Không ai quyết, chuyện cứ kéo dài.
  - Nếu lớp còn hứng, hỏi tiếp: lần đó, nếu team có sẵn một câu chuẩn mà ai cũng đã đồng ý, chuyện có xong nhanh hơn không?
  - Câu chuẩn đó chính là principle. Con người còn cần nó để chọn, thì AI càng cần, vì AI không biết team ưu tiên điều gì. Đó là phần tiếp theo: Principles cho AI.
- 🎨 Visual hint: Nền tím như slide Activity; line-art trắng hai người đang trò chuyện, hai bong bóng có ký hiệu theo nội dung; tiêu đề lớn và một câu căn giữa.

---

## 3. Principles for AI

---

### SECTION DIVIDER · Principles for AI
- Num: 02
- Kicker: Phần hai
- Title: Principles cho AI
- On-slide:
  - Sub: Đặt chuẩn cho AI trước khi AI chạy
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phần một cho thấy AI làm được nhiều việc ở Discover, nhưng xác định vấn đề cần giải quyết vẫn là việc của designer. Muốn kiểm tra được AI, designer cần một chuẩn để đối chiếu.
  - Phần này trả lời ba câu: chuẩn đó là gì, ai viết, và viết lúc nào. Nói ngắn gọn thì designer là người viết, và viết trước khi AI chạy.

  > Khi chúng ta nhờ AI đánh giá một màn hình, AI đang so với chuẩn nào?
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### COMPARE · Principles first
- Kicker: Quy tắc
- Title: Principles trước,\n*rồi dùng AI để tiêu chuẩn hoá các research sau này*
- On-slide:
  - Trái, Không có principles: lần 1 mười finding, chín cái là "làm cho rõ ràng hơn"; lần 2 một bộ finding khác hẳn; không ai biết bộ nào đúng
  - Phải, Có principles: mỗi finding gắn với một principle; chạy lại thì kết quả gần nhau; kiểm tra một finding mất vài chục giây
  - Cuối slide: Có chuẩn rồi, dùng nó để kiểm tra chính cái brief. Phần ba: Break the brief
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta thử hình dung nhờ AI đánh giá cùng một màn hình thanh toán hai lần mà không nạp principle hay chuẩn nào.
  - Lần một ra mười finding, trong đó chín cái là “làm cho rõ ràng hơn”. Lần hai lại ra một bộ khác hẳn, và không ai biết bộ nào đúng.
  - Đây là ví dụ minh hoạ, chúng ta có thể thay bằng lần chạy thật của mình.
  - Nếu nạp principles.md trước, AI sẽ so với cùng một chuẩn nên kết quả giữa các lần gần nhau hơn. Muốn kiểm tra một finding, chúng ta chỉ cần hỏi finding này vi phạm principle nào. Nếu không gắn được với principle nào thì đó mới chỉ là ý kiến chung chung. Nhờ vậy việc kiểm tra mất vài chục giây thay vì vài phút.
  - Chuẩn này còn được dùng cho mọi research về sau, không chỉ một lần.

  > Principle nào của sản phẩm chúng ta sẽ được dùng để kiểm tra finding đầu tiên?
- 🎨 Visual hint: SCHEMATIC. Hai cột; cột trái trơn, cột phải nền ink với chữ trắng.

---

### NUMBERED · AI principles
- Kicker: Định nghĩa
- Title: AI\n*principles*
- On-slide:
  - What: quy tắc chọn khi các direction đều hợp lý, chỉ đúng với sản phẩm đang thiết kế; principle tốt khi cụ thể, có thứ tự ưu tiên
  - Why: AI và human cùng đối chiếu một chuẩn, không dựa vào cảm giác; "Đơn giản và dễ dùng" đúng với mọi sản phẩm nên không giúp chọn gì
  - When: viết trước khi AI chạy bất kỳ bước nào; lưu thành file markdown để AI dựa vào
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - AI chạy rất nhanh và ai cũng dùng được, vì vậy chúng ta cần một thứ để dựa vào và biết output có đúng hay không. Thứ đó là AI principles, tức chuẩn chung cho AI.
  - Trên slide có ba cột:
    - What: principle là quy tắc giúp chúng ta chọn khi mọi direction và quyết định đều hợp lý, và nó chỉ đúng với sản phẩm này. “Đơn giản và dễ dùng” đúng với gần như mọi sản phẩm nên không giúp chọn được gì. “Đổi ý phải dễ hơn cam kết” thì giúp, vì nó đảo ngược được quyết định “không đổi được khung giờ giao sau khi thanh toán”.
    - Why: AI và chúng ta cùng đối chiếu theo một chuẩn, thay vì dựa vào cảm giác.
    - When: chúng ta viết trước khi AI chạy bất kỳ bước nào, rồi lưu thành file markdown để AI dựa vào.
  - Một principle tốt có bốn điều:
    - Nó cụ thể, tức là kiểm tra được bằng một câu hỏi có hoặc không.
    - Nó có thứ tự ưu tiên, nói rõ cái nào thắng khi hai cái va nhau.
    - Nó có dòng “không đồng nghĩa với”, ví dụ đổi ý dễ hơn không đồng nghĩa với việc bỏ bước xác nhận thanh toán.
    - Số lượng ít, khoảng ba đến năm cái cho case và tối đa bảy cái cho cả sản phẩm.
  - Principle khác design system ở chỗ design system là thành phần và quy tắc hình thức, còn principle là cách chọn khi hai hướng đều hợp lệ.

  > Bạn hãy kể một principle riêng của sản phẩm đang làm. Nếu chưa có, bạn sẽ viết gì?
- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When, mỗi cột hai dòng; kicker Định nghĩa, tiêu đề có accent ở dòng 2.

---

### COMPARE · Two kinds of standard
- Kicker: Khung
- Title: *Standard* cho AI
- On-slide:
  - Trái, Design principles: các quy tắc design riêng của sản phẩm, do bạn và team agree và viết ra
  - Phải, Business principles: ràng buộc và ưu tiên mà thiết kế không được vi phạm (mission, brand value, compliance, KPI, guardrail)
  - Mỗi card có hai ví dụ mẫu bằng tiếng Anh
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói principles là chuẩn để AI đối chiếu. Slide này chia chuẩn đó thành hai loại, mỗi loại có nguồn riêng.
  - Hai loại đó là:
    - Design principles là ba đến năm principle riêng của sản phẩm, do chúng ta và team viết. Ví dụ, khi nào thì dùng popup và khi nào thì dùng full page.
    - Business principles là những ràng buộc và ưu tiên của business mà thiết kế không được vi phạm, như mission, brand value, compliance, KPI và guardrail. Ví dụ: sử dụng lại information mà chúng ta đã có, giải thích business outcome bằng ngôn ngữ đơn giản, và refer data bằng document hơn là manual input.
  - Chúng ta lấy business principle từ business hoặc PRD. Nếu không gặp được business, chúng ta lấy từ PRD và thông tin công khai của công ty, ghi “assumed” và ghi người cần xác nhận.
  - Hai loại này đôi lúc conflict với nhau, ví dụ thanh toán đơn hàng dễ hơn thì tỷ lệ huỷ đơn có thể tăng. Ở những conflict như vậy, chúng ta cho AI chỉ ra, rồi chính chúng ta kiểm tra lại.
- 🎨 Visual hint: SCHEMATIC. Hai cột; cột trái trơn, cột phải nền ink với chữ trắng.

---

### NUMBERED · Design principles at large companies
- Kicker: Tham khảo
- Title: Design principles ở *công ty lớn*
- On-slide:
  - 1 · Clear and simple: Apple “Clarity” · Google “Simplicity is powerful” · IBM “Carefully considered”
  - 2 · Focused: Apple “Deference to content” · Microsoft “Built for focus”
  - 3 · Consistent: Apple “Consistency” · IBM “Uniquely unified” · Airbnb “Unified”
  - 4 · Inclusive: Microsoft “One for all, all for one” · Airbnb “Universal” · Google “Design for the world”
  - 5 · Trustworthy: Google “Be worthy of people’s trust” · Atlassian “Build trust in every interaction”
- Ví dụ: có (xem on-slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước chia chuẩn thành design principles và business principles. Slide này cho thấy các công ty lớn đã công bố những design principles nào, để chúng ta có chỗ tham khảo khi tự viết.
  - Năm chủ đề lặp lại nhiều nhất là các chủ đề dưới đây. Phần giải thích là cách hiểu của khoá, còn câu trong ngoặc kép là lời công ty công bố. Câu “Với AI” là cách khoá nối principle với output của AI, chưa phải kết quả đo.
    1. Clear and simple: người dùng nhìn vào là hiểu màn hình này cho họ làm gì, không phải đọc những thứ thừa. Với AI: làm tiêu chí để AI chỉ ra màn hình thừa chữ, thừa bước.
    2. Focused: mỗi màn hình phục vụ một việc chính, và giao diện nhường chỗ cho nội dung. Với AI: AI kiểm mỗi màn hình có một việc chính không và gợi ý bỏ phần phụ.
    3. Consistent: cùng một hành động thì trông và hoạt động giống nhau ở mọi nơi, nên người dùng không phải học lại. Với AI: AI so các màn hình với pattern đã có, đánh dấu chỗ cùng hành động mà làm khác nhau.
    4. Inclusive: thiết kế dùng được cho nhiều người khác nhau, kể cả khi họ khác về khả năng, ngôn ngữ hay thiết bị. Với AI: AI thêm các trường hợp ít gặp (ngôn ngữ, thiết bị, khả năng) khi soạn hoặc kiểm thiết kế.
    5. Trustworthy: người dùng tin được rằng sản phẩm nói đúng, giữ an toàn dữ liệu và làm đúng điều đã hứa. Với AI: AI chỉ ra chỗ nói quá, thiếu thông tin hoặc đòi dữ liệu không cần thiết.
  - Ở slide AI principles, chúng ta đã thấy “đơn giản và dễ dùng” đúng với gần như mọi sản phẩm nên không giúp chọn gì. Năm chủ đề này cũng vậy: nhiều công ty cùng có, nên chúng chỉ là điểm xuất phát. Principle của chúng ta phải cụ thể cho sản phẩm và có thứ tự ưu tiên, đủ để chọn giữa hai hướng đều hợp lý.
  - Lưu ý: danh sách lấy từ các trang công bố công khai, và chúng ta chưa kiểm tra công ty còn dùng đúng bản này hôm nay hay không. Danh sách của Apple lấy từ một bài tổng hợp, chưa phải trang chính thức. Từ iOS 26, Apple dùng ba nguyên tắc Hierarchy, Harmony và Consistency cho Liquid Glass.

  > Trong năm chủ đề này, sản phẩm của chúng ta cần chủ đề nào, và với riêng sản phẩm đó nó cụ thể ra sao?
- 🎨 Visual hint: TYPOGRAPHIC. Năm hàng đánh số, mỗi hàng một nhóm và lời các công ty.

---

### NUMBERED · How large companies decide
- Kicker: Tham khảo
- Title: Cách công ty lớn *ra quyết định*
- On-slide:
  - 1 · Start with the customer: Amazon “Customer Obsession” · Google “Focus on the user” · Shopify “Build what most merchants need”
  - 2 · Do less, do it well: Google “One thing really, really well” · Amazon “Invent and Simplify”
  - 3 · Fast, but reversible: Amazon “Bias for Action” · Google “Fast is better than slow”
  - 4 · Data informs, judgment decides: Shopify “Data informed, not data driven” · Netflix “Judgment”
  - 5 · High quality bar: Amazon “Insist on the Highest Standards” · Shopify “Great UX and polish”
- Ví dụ: có (xem on-slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói business principles là ràng buộc mà thiết kế không được vi phạm. Slide này cho thấy một thứ khác, đó là cách các công ty lớn ra quyết định về sản phẩm. Đây không phải ràng buộc, nhưng là chỗ tham khảo tốt khi chúng ta viết principle cho case của mình.
  - Năm chủ đề lặp lại nhiều nhất là các chủ đề dưới đây. Phần giải thích là cách hiểu của khoá, còn câu trong ngoặc kép là lời công ty công bố. Các câu “Với AI” là cách chúng ta nối mỗi principle với output của AI khi viết vào prompt hoặc rules file; đây là suy luận của khoá, chưa phải kết quả đo.
    1. Start with the customer: bắt đầu từ vấn đề của khách hàng rồi mới đi ngược về giải pháp. Với AI: khi principle này nằm trong prompt, AI phải bắt đầu từ vấn đề của khách và nêu nguồn, nên brief thành vấn đề hay research question gắn với một hành vi khách có thật, thay vì nhảy sang tính năng.
    2. Do less, do it well: chọn ít việc hơn và làm cho thật tốt, thay vì cứ thêm tính năng. Với AI: principle này cho AI mindset cải thiện những gì đang có hơn là nghĩ thêm nhiều problem hay solution mới. Khi phản biện scope hay gợi ý hướng làm, AI ưu tiên chỉ ra chỗ scope quá rộng và chỗ đang hỏng cần sửa, thay vì thêm tính năng.
    3. Fast, but reversible: với quyết định đảo ngược được, chúng ta nên làm nhanh, còn với quyết định khó đảo ngược, chúng ta cân nhắc kỹ. Với AI: principle này giúp AI phân loại quyết định đảo ngược được hay không. Việc đảo ngược được thì AI đề xuất thử nhanh. Việc khó đảo ngược thì AI phải nêu rủi ro và đưa thành câu hỏi để hỏi người thật trước, nên nó ảnh hưởng tới cách AI phản biện scope và đánh dấu việc cần xác nhận.
    4. Data informs, judgment decides: dữ liệu giúp hiểu tình hình, còn người vẫn là bên đưa ra quyết định. Với AI: AI đưa bằng chứng và nói rõ chỗ dữ liệu còn thiếu, nhưng không tự chốt quyết định. Vì vậy output của AI là danh sách giả thuyết kèm nguồn để chúng ta quyết, và chỗ chưa có nguồn thì ghi “chưa có nguồn”.
    5. High quality bar: đặt chuẩn chất lượng cao và không phát hành thứ chưa đạt chuẩn. Với AI: principle này là tiêu chí để kiểm bản AI soạn. Nội dung nào không có nguồn hoặc chưa đạt chuẩn thì bị đánh dấu để sửa, chứ không đi thẳng vào hub.
  - Phần lớn trong số này là giá trị văn hoá và leadership, chỉ Shopify viết thẳng thành quy tắc ra quyết định sản phẩm. Vì vậy chúng ta không nên chép nguyên văn principle của công ty khác vào project, mà chọn điều chúng ta cần rồi viết lại cho sản phẩm.
  - Lưu ý: các câu của Google lấy từ bộ “Ten things we know to be true”, là bản cũ. Danh sách lấy từ các trang công bố công khai, và chúng ta chưa kiểm tra công ty còn dùng hôm nay hay không.

  > Khi hai hướng đều hợp lý, team của chúng ta thường dựa vào điều gì để chọn?
- 🎨 Visual hint: TYPOGRAPHIC. Năm hàng đánh số, cùng kiểu với slide trước.

---

### IMAGE · Product principles at Box
- Kicker: Ví dụ
- Title: Product principles *ở Box*
- On-slide:
  - Hình bảng bảy product principle của Box, có cột Versus
  - Nguồn: Hustle Badger, https://www.hustlebadger.com/what-do-product-teams-do/product-principles/
- Ví dụ: có (hình)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là product principles của Box, lấy từ bài tổng hợp của Hustle Badger.
  - Điểm đáng học là mỗi principle đi kèm cột Versus, nói rõ điều gì bị xếp sau. Ví dụ, bảo vệ dữ liệu khách hàng được đặt trên việc tập trung kiếm doanh thu, và sự đơn giản được đặt trên việc có thật nhiều tính năng.
  - Nhờ viết như vậy, khi hai hướng đều hợp lý, team biết nên chọn hướng nào. Đây cũng là điều chúng ta đã nói ở slide AI principles: một principle tốt có thứ tự ưu tiên.
  - Lưu ý: chúng ta lấy nội dung từ bài của Hustle Badger và chưa kiểm tra với trang của Box xem hiện nay còn dùng bản này hay không.

  > Nếu thêm cột Versus cho một principle của sản phẩm chúng ta đang làm, chúng ta sẽ ghi gì?
- 🎨 Visual hint: IMAGE. Một hình lớn ở giữa, dòng nguồn bên dưới.

---

### IMAGE · Product principles at Airbnb
- Kicker: Ví dụ
- Title: Product principles *ở Airbnb*
- On-slide:
  - Hình bảng năm product principle của Airbnb, có cột Explainer
  - Nguồn: Hustle Badger, https://www.hustlebadger.com/what-do-product-teams-do/product-principles/
- Ví dụ: có (hình)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là product principles của Airbnb, cũng lấy từ bài tổng hợp của Hustle Badger. Bản này viết theo kiểu khác: mỗi principle đi kèm phần giải thích cách làm.
  - Chúng ta xem hai ví dụ. “Start with the ideal end state” là bắt đầu từ trải nghiệm tốt nhất có thể hình dung rồi đi ngược về. “Metrics chase strategy” là đi từ vấn đề đến chiến lược trước, rồi mới dùng metric để xem chiến lược có hiệu quả không.
  - Một principle hợp với công ty này vẫn có thể không hợp với sản phẩm khác. Ví dụ, “Stack the bricks” khuyên gom lại phát hành một lần thay vì cải tiến từng chút, trong khi nhiều team lại chọn làm ngược lại.
  - Lưu ý: chúng ta lấy nội dung từ bài của Hustle Badger và chưa kiểm tra với trang của Airbnb xem hiện nay còn dùng bản này hay không.

  > Trong hai cách viết, kèm cột Versus hay kèm phần giải thích, cách nào giúp team của chúng ta chọn nhanh hơn?
- 🎨 Visual hint: IMAGE. Một hình lớn ở giữa, dòng nguồn bên dưới.

---

### IMAGE · Principles as markdown files
- Kicker: Ví dụ
- Title: Principles lưu thành *file markdown*
- On-slide:
  - Trái: ảnh file business-principles.md (`../assets/example-principles-business.png`)
  - Phải: ảnh file service-principles.md (`../assets/example-principles-service.png`)
- Ví dụ: có (hình)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là hai file principles của dự án mẫu Travel Buddy, mỗi file là một file markdown trong folder standards.
  - Bên trái là business principles, quyết định sản phẩm làm gì, thu tiền cho cái gì và từ chối cái gì. Bên phải là service principles, nói về những gì sản phẩm hứa với người đi du lịch và người địa phương.
  - Chúng ta chú ý ba điểm:
    - Mỗi principle đi kèm một câu hỏi có hoặc không, nên AI và chúng ta kiểm tra được.
    - Bảng có thứ tự. Phần hướng dẫn trong file ghi: khi hai principle va nhau, cái nằm trên thắng, trừ khi product owner quyết khác.
    - Hai file này còn là bản nháp đề xuất, product owner chưa đồng ý.

  > Principle nào của sản phẩm chúng ta viết được thành câu hỏi có hoặc không?
- 🎨 Visual hint: IMAGE. Hai ảnh chụp đặt cạnh nhau, tên file ở trên; mỗi click hiện một ảnh.

---

### NUMBERED · What AI does with principles
- Kicker: AI giúp được
- Title: AI làm được gì với *bộ principles*
- On-slide:
  - 01 · Viết principles. AI làm: soạn nháp principle từ research và scope, vision, mission hay cách AI understand về product của chúng ta; chỉ ra các principle mâu thuẫn nhau. Bạn làm: chọn và quyết từng principle
  - 02 · Đối chiếu. AI làm: cross-check finding với principle. Bạn làm: kiểm tra lại, vì AI dễ gán sai principle cho finding
  - 03 · Kiểm tra. AI làm: chấm output của AI theo rubric từ bộ principles. Bạn làm: viết tiêu chí quan sát được và chạy thử vài vòng trước khi tin
- Trạng thái: đang ẩn trên deck
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Khi đã có principles, AI làm được nhiều việc hơn là chỉ đọc. Slide này trả lời ở từng bước, AI làm phần nào và chúng ta làm phần nào.
  - Chúng ta đi qua ba bước, bước nào cũng có phần của AI và phần của chúng ta:
    1. Viết principles: AI soạn nháp từ research và scope, rồi chỉ ra hai principle đang mâu thuẫn nhau. Chúng ta có thể nhờ AI chấm lại theo bốn tiêu chí của một principle tốt, sau đó tự chọn và quyết từng cái.
    2. Đối chiếu: AI cross-check finding với principle, ví dụ so finding “khách không tìm thấy nút đổi khung giờ” với principle “đổi ý phải dễ hơn cam kết”. Chúng ta kiểm tra lại, vì AI dễ gán sai principle cho finding.
    3. Kiểm tra: AI chấm output của chính nó hoặc của AI khác theo rubric viết từ bộ principles. Chúng ta viết tiêu chí sao cho quan sát được, và chạy thử vài vòng trước khi tin.
  - Lưu ý: AI rất giỏi biến principle thành những nhận xét nghe chắc chắn, như “vi phạm nhất quán”, mà không hỏi sự không nhất quán đó có giải quyết một vấn đề thật hay không. Principle giúp AI bám chuẩn, còn quyết định vẫn là của designer.
  - Cách đóng gói bộ principles để dùng lại nằm ở slide kế tiếp.

  > Trong những việc này, việc nào chúng ta đang tự làm tay mỗi lần?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink. Nền tím, chữ trắng, card trắng.

---

### DIAGRAM · Principles to rules and skill
- Kicker: Đóng gói
- Title: Từ *principles.md* thành rules và skill
- On-slide:
  - principles.md thành Rules file (luôn nạp ở đầu mỗi bước) và Skill (chỉ nạp khi việc cần đến), dùng cho mọi bước research sau
- Trạng thái: đang ẩn trên deck
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước cho biết AI làm được gì với principles. Slide này trả lời làm sao để AI dùng lại bộ principles mà chúng ta không phải dán lại mỗi lần.
  - Có hai cách đóng gói, và chúng ta dùng cả hai cùng nhau:
    - Rules file là file ngắn, được nạp ở đầu mỗi bước, chứa những điều luôn đúng như principle và ràng buộc business. Chúng ta giữ file dưới khoảng 200 dòng và viết đủ cụ thể để kiểm chứng được.
    - Skill là một thư mục gói một quy trình lặp lại, ví dụ “đối chiếu một flow với principles.md”. Tên và mô tả của skill luôn có sẵn, còn nội dung đầy đủ chỉ được nạp khi cần, nên không chiếm chỗ khi không dùng.
  - Cách chọn khá đơn giản: điều luôn đúng nên đặt vào rules file, còn việc lặp lại nhiều bước nên làm thành skill.
  - Khi viết, chúng ta lưu ý ba điều. Câu chữ phải đủ cụ thể để kiểm chứng, ví dụ “đổi ý phải dễ hơn cam kết” thì kiểm tra được, còn “dễ dùng” thì không. Không để hai quy tắc mâu thuẫn nhau. Và rà lại định kỳ để bỏ những quy tắc đã cũ.
  - Tất nhiên, rules file chỉ là ngữ cảnh cho AI chứ không phải ràng buộc cứng, nên chúng ta vẫn kiểm tra output ở các bước sau.
  - Khi đã có bộ nguyên tắc, chúng ta dùng nó để kiểm tra chính cái brief trước khi chấp nhận. Phần ba là Break the brief.

  > Bộ principles của chúng ta nên là rules luôn được nạp, hay là skill chỉ nạp khi cần đối chiếu?
- 🎨 Visual hint: SCHEMATIC. Diagram line-art đen trắng, accent purple ở phần được nhấn.

### IMAGE · Rules file and skill example
- Kicker: Ví dụ
- Title: Rules file và skill *trông thế nào*
- On-slide:
  - Trái, Rules file: CLAUDE.md (`../../01-design-process-with-ai/assets/example-claude-md.webp`)
  - Phải, Skill: một folder có SKILL.md (`../../01-design-process-with-ai/assets/example-skill-md.webp`)
- Trạng thái: đang ẩn trên deck
- Ví dụ: có (hình)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói principles.md được đóng gói thành rules file và skill. Slide này cho thấy hai thứ đó ngoài thực tế.
  - Bên trái là một file CLAUDE.md, đặt ở gốc folder. Đây là loại điều luôn đúng, ví dụ sửa lesson thì phải kiểm tra slide outline. Công cụ AI load file này ở đầu mỗi session.
  - Bên phải là skill competitor-research. Mỗi skill là một folder có file SKILL.md, đầu file ghi name và description, bên dưới là các bước làm. Tên và mô tả luôn có sẵn, còn nội dung đầy đủ chỉ load khi cần đến.

  > Điều nào trong principles của chúng ta nên nằm trong rules file, và việc nào nên thành skill?
- 🎨 Visual hint: IMAGE. Hai ảnh chụp đặt cạnh nhau, tên loại ở trên; mỗi click hiện một ảnh.

---

### MILESTONE · Quick check
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng lại một chút để xem còn nhớ gì từ phần Principles. Quiz này không chấm điểm, nên chọn sai cũng không sao.
  - Mỗi người gõ đáp án vào chat. Slide này và câu hỏi kế tiếp mất khoảng 2 đến 3 phút.
- 🎨 Visual hint: Nền tím; line-art trắng hai người đang trò chuyện (một bong bóng có tia sáng, một bong bóng có đường rối) phía trên tiêu đề.

---

### NUMBERED · Quick check principles
- Kicker: Quick check
- Title: Set principles cho product *giúp bạn điều gì?*
- On-slide:
  - A · AI và team đối chiếu output theo cùng một chuẩn
  - B · Bạn có cơ sở để chọn khi nhiều direction đều hợp lý
  - C · Bạn không cần design system nữa vì principles đã lo phần giao diện
  - D · AI sẽ không còn đưa ra finding sai
  - E · Khi hai principle mâu thuẫn, AI quyết thay team
  - Hiện sau một click: Đáp án A, B. Principles giúp bạn chọn direction, còn component và quy tắc hình thức vẫn nằm ở design system.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đáp án hiện ở lần click kế tiếp, đó là A và B.
    - A đúng vì AI và cả team cùng đối chiếu output theo một chuẩn.
    - B đúng vì khi nhiều direction đều ổn, principles cho chúng ta lý do để chọn.
    - C sai vì design system mới là nơi lo component và quy tắc hình thức, còn principles là cách chọn khi hai hướng đều hợp lệ.
    - D sai vì AI vẫn dễ gán sai principle, nên chúng ta vẫn kiểm tra lại.
    - E sai vì chỗ xung đột do designer quyết, AI chỉ nêu nó ra.

  > Set principles cho product giúp chúng ta điều gì? Câu này có hơn một đáp án đúng, nên mỗi người gõ các chữ cái vào chat.
- 🎨 Visual hint: TYPOGRAPHIC. Năm lựa chọn chữ cái tím, ngăn bằng đường kẻ mảnh; khung đáp án ở dưới hiện sau một click.

---

## 4. Break the brief

---

### SECTION DIVIDER · Break the brief
- Num: 03
- Kicker: Phần ba
- Title: Break the\n*brief*
- On-slide:
  - Sub: Kiểm tra brief trước khi chấp nhận nó
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phần hai cho thấy AI làm được nhiều việc ở Discover, nhưng kết quả chỉ đáng tin khi có chuẩn. Phần ba dùng chuẩn đó để kiểm tra chính cái brief.
  - Brief là điểm xuất phát, chưa phải sự thật. Nó thường là một giải pháp đã được đặt tên, ví dụ “cải thiện onboarding”, thay vì một vấn đề. Vì vậy phần này đi qua ba việc theo thứ tự:
    - Scope giúp chúng ta thống nhất thế nào là thành công.
    - Challenge assumptions giúp tách điều đang tin khỏi điều đã có bằng chứng.
    - Research questions biến những điều chưa biết thành câu hỏi điều tra được.
  - Mỗi việc tạo ra một file trong hub, để AI đọc được và người khác kiểm tra được.
  - Trong ba việc này có ba cách dùng AI, là những việc AI làm tốt hơn người ở bước này. Phần method chúng ta chỉ nhắc nhanh, còn thời gian chủ yếu dành cho ba cách dùng đó.

  > Lần gần nhất chúng ta nhận một brief, chúng ta đã hỏi lại điều gì?
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### DIAGRAM · Three tasks before accepting a brief
- Trạng thái deck: slide này không còn trong deck từ 2026-11-28 (deck đi thẳng từ divider Break the brief sang Three ways to use AI in a chain). Giữ trong outline cho tới khi xác nhận bỏ có chủ ý hay không `[to confirm]`
- Kicker: Tổng quan
- Title: Các việc làm trước *khi nhận brief*
- On-slide:
  - Scope, ra file Scope
  - Challenge assumptions, ra file Assumption map
  - Research questions, ra file Research questions
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là ba việc để kiểm tra brief trước khi thiết kế. Ví dụ xuyên suốt của chúng ta là team app giao đồ ăn nhận brief “cải thiện onboarding”.
  - Thứ tự đi từ điều quan sát được đến điều cần học:
    - Scope quyết business question và thế nào là thành công.
    - Challenge assumptions liệt kê những điều team đang tin và xếp theo mức cần kiểm chứng.
    - Research questions biến các giả định hàng đầu thành câu hỏi để hỏi user.
  - Việc nào cũng đi theo cùng một nhịp ba pha: chúng ta nhắc lại method, AI soạn nháp theo method đó, rồi designer kiểm tra từng dòng và quyết định. Mỗi việc ra một file trong hub, như hàng chip tím ở phía dưới slide.
  - Cả ba việc đều bắt đầu từ các file context chúng ta đã chuẩn bị ở Practice 1. Hôm nay chúng ta demo challenge assumptions và research questions. Vì ba việc nối nhau, chúng ta nên làm đúng thứ tự.

  > Chúng ta đang làm bước nào rồi, dù chưa gọi tên?
- 🎨 Visual hint: SCHEMATIC. Diagram line-art đen trắng, accent purple ở phần được nhấn.

---

### DIAGRAM · Three ways to use AI in a chain
- Kicker: Tổng quan
- Title: Các việc làm trước khi nhận brief
- On-slide:
  - Brief của business đi qua Brief thành vấn đề, Phản biện scope, Tìm assumption từ tài liệu, rồi ra research question
  - Mỗi việc tạo ra một thứ bạn lưu vào hub, và thứ đó là đầu vào của việc sau
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi nhận brief, chúng ta kiểm tra nó qua ba việc, và việc nào cũng có AI hỗ trợ. Thứ tự đi từ điều quan sát được đến điều cần học.
  - Chúng ta đi theo sơ đồ từ trái sang phải:
    1. Brief thành vấn đề: AI tách brief thành mục tiêu, vấn đề, giải pháp, assumption và ràng buộc, rồi viết lại giải pháp thành câu vấn đề.
    2. Phản biện scope: sau khi có scope nháp, AI chỉ ra những chỗ scope dễ sai, và chúng ta mang câu hỏi đi hỏi người thật.
    3. Tìm assumption từ tài liệu: AI liệt kê những điều brief đang tin, kèm quote, rồi đối chiếu với research có sẵn để chúng ta xếp theo mức cần kiểm chứng.
  - Kết quả cuối cùng là research question, tức là biến các assumption ưu tiên thành câu hỏi để hỏi user.
  - Mỗi việc tạo ra một thứ để lưu vào hub, và thứ đó trở thành đầu vào của việc sau. Vì vậy chúng ta nên làm đúng thứ tự.
  - Việc nào cũng theo cùng một nhịp: chúng ta nhắc lại method, AI soạn nháp theo method đó, rồi designer kiểm tra từng dòng và quyết định. Tất cả đều bắt đầu từ các file context đã chuẩn bị ở Practice 1. Hôm nay chúng ta demo tìm assumption và research question.

  > Chúng ta đang làm bước nào rồi, dù chưa gọi tên?
- 🎨 Visual hint: DIAGRAM. Ba box line-art nối bằng mũi tên ngang, ba box cùng một kiểu, hiện từng box theo click; brief đi vào từ trên, research question đi ra ở dưới.

---

### NUMBERED · Scope in the brief
- Kicker: Định nghĩa
- Title: Scope\n*trong brief*
- On-slide:
  - What: Brief có thể là product brief hay design brief, không luôn đến từ business. Scope là phần chúng ta làm rõ từ brief đó. Gồm câu hỏi cần trả lời, quyết định, outcome, metric, điều đang tin và agreement status
  - Why: Thống nhất thế nào là thành công trước khi thiết kế. Brief thường đưa sẵn giải pháp. Scope cho thấy phần nào còn thiếu hoặc chưa ai xác nhận
  - When: Làm đầu tiên, trước mọi việc khác của Break the brief. Trước khi challenge assumption và viết research question
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi tách brief, chúng ta cần hiểu scope là gì và nó liên quan gì đến brief.
  - Brief có thể là product brief (từ product hoặc business) hay design brief (từ chính team thiết kế), nên không phải lúc nào cũng đến từ business. Scope là phần chúng ta làm rõ từ brief đó, để mọi người cùng hiểu một việc.
  - Trên slide có ba cột:
    - What: scope gồm câu hỏi cần trả lời, quyết định mà câu trả lời sẽ phục vụ, outcome, metric, những điều đang tin và agreement status.
    - Why: chúng ta thống nhất thế nào là thành công trước khi thiết kế. Brief thường đưa sẵn giải pháp, còn scope cho thấy phần nào đang thiếu hoặc chưa ai xác nhận.
    - When: chúng ta làm scope đầu tiên, trước khi challenge assumption và viết research question.
  - Ví dụ, brief của app giao đồ ăn ghi “thêm màn hình onboarding bốn bước”. Trong scope, chúng ta ghi mục tiêu là tăng tỷ lệ khách mới đặt đơn thứ hai trong 30 ngày từ 41% lên 50%, với ràng buộc quý này không đổi giá và có sáu tuần. Chưa ai xác nhận thì agreement status là pending.

  > Brief gần nhất chúng ta nhận đã nói rõ thế nào là thành công chưa?
- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When; hình line-art tờ brief được khoanh một phần ở góc phải tiêu đề.

---

### COMPARE · Cách dùng AI 1: brief to problem
- Kicker: Việc AI làm
- Title: Rip the brief
- On-slide:
  - AI xếp mỗi dòng trong brief vào một trong năm loại. Ví dụ từ brief mẫu của Delivery App.
  - Mục tiêu: “Mục tiêu quý này: tăng tỷ lệ khách mới đặt đơn thứ hai trong 30 ngày từ 41% lên 50%.”
  - Vấn đề: “Khách mới thường không hiểu cách app hoạt động nên bỏ đi.”
  - Giải pháp: “Giải pháp đề xuất: thêm màn hình onboarding bốn bước để giới thiệu app cho khách mới.”
  - Assumption: “Giá là lý do chính khiến họ rời đi.”
  - Ràng buộc: “Quý này không đổi giá.”
  - Dòng giải pháp được viết lại thành vấn đề: “Khách mới chưa hiểu app hoạt động thế nào”.
- Ví dụ: có (brief mẫu của Delivery App)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Như đã nói ở phần method, có một vài brief mà chúng ta nhiều khi nghe như đang nêu vấn đề nhưng thật ra lại đưa sẵn giải pháp.
  - Và có một vài team hiện nay chúng ta cũng không còn nhận brief hand on nữa, mà họ sẽ cũng define các vấn đề cùng nhau
  - Ở phần này, chúng ta nhờ AI tách hai thứ đó ra.
  - Trước tiên, chúng ta đánh số từng dòng của brief rồi đưa cho AI, để nó chỉ đúng chỗ. AI xếp mỗi dòng vào một trong năm loại:
    - Mục tiêu là điều business muốn đạt, như tăng tỷ lệ khách đặt đơn thứ hai.
    - Vấn đề là điều đang xảy ra với khách, như việc khách mới không hiểu cách app hoạt động nên bỏ đi.
    - Giải pháp là cách làm đã được đưa sẵn, như màn hình onboarding bốn bước.
    - Assumption là điều team đang tin mà chưa có evidence, ví dụ brief cho rằng giá là lý do chính. Câu này cũng đọc được là vấn đề, nên chúng ta xem lại cách AI xếp.
    - Ràng buộc là giới hạn mà thiết kế phải theo, như việc quý này không đổi giá.
  - Tiếp theo, với dòng đang nêu giải pháp, AI viết lại thành câu vấn đề và không nhắc đến giải pháp nữa. Ví dụ, “Thêm onboarding bốn bước” trở thành “khách mới chưa hiểu app hoạt động thế nào”. AI cũng chỉ ra điều mà giải pháp đó đang ngầm tin, ở đây là khách rời đi vì không hiểu app, chứ không phải vì giá.
  - Cuối cùng, chúng ta đọc lại từng câu AI viết xem nghĩa có bị đổi không, rồi mới viết scope dựa trên câu vấn đề.
  - Trên brief mẫu, AI còn làm được thêm ba việc. Nó tách một dòng đang gộp hai ý, chỉ ra hai dòng nói ngược nhau về giá, và nhận ra cả hai giải pháp đều không chạm đến nguyên nhân mà brief nêu, vì giá đang bị khoá.
  - Lưu ý: đây là cách làm của khoá, thử trên một brief mẫu cố ý có mâu thuẫn. Brief thật thường không rõ ràng như vậy.

  > Trong brief của chúng ta, dòng nào nghe như vấn đề nhưng thật ra là giải pháp?
- 🎨 Visual hint: TABLE. Năm hàng, hai cột (Loại, Brief ghi), hiện từng hàng theo click; hình line-art nhỏ ở góc phải tiêu đề.

---

### NUMBERED · Five questions for business
- Kicker: Scope
- Title: Năm câu hỏi *cho business*
- On-slide:
  - Để viết scope, chúng ta hỏi business năm câu.
  - 01 · Outcome: Business muốn đạt kết quả gì?
  - 02 · Success metric: Đo thành công bằng gì?
  - 03 · Baseline: Con số hiện tại là bao nhiêu?
  - 04 · Constraints: Thời gian, ngân sách, quy định nào ràng buộc?
  - 05 · Timeline và decider: Cần khi nào, và ai là người quyết?
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Để viết được scope, chúng ta cần câu trả lời từ business, và mọi việc sau đều dựa vào bản scope này. Ví dụ, business question của app giao đồ ăn là “vì sao khách mới không đặt lại sau đơn đầu tiên, và điều gì giữ họ lại?”.
  - Câu hỏi có hai tầng:
    - Tầng cao nói về vision và mission, tức là sản phẩm tồn tại để giải quyết việc gì cho người dùng.
    - Tầng low level hơn là những câu gửi cho business, gồm năm câu như trên slide.
  - Năm câu, theo thứ tự trên slide:
    1. Outcome: chúng ta hỏi business muốn đạt kết quả gì. Không hỏi thì mỗi người hiểu mục tiêu một kiểu, và team dễ thiết kế cho điều mình tự đoán. Ví dụ, “giữ khách quay lại” khác “tăng doanh thu”.
    2. Success metric: là cách đo thành công. “Tốt hơn” thì không kiểm được, còn một con số thì cả nhóm biết khi nào xong và có chuẩn để đối chiếu. Ví dụ: tỷ lệ khách đặt đơn thứ hai trong 30 ngày.
    3. Baseline: là con số hiện tại. Không có điểm xuất phát thì “tăng lên 50%” không có nghĩa gì. Nếu business chưa biết, chúng ta ghi là assumed và nêu ai cần xác nhận.
    4. Constraints: là ràng buộc về thời gian, ngân sách và quy định. Hỏi sớm để loại các hướng không khả thi, thay vì làm ra một giải pháp rồi bị loại ở cuối. Ví dụ: quý này không đổi giá.
    5. Timeline và decider: timeline cho biết cần khi nào, và thời hạn quyết định chúng ta làm được bao nhiêu. Decider là người xác nhận scope. Không biết ai quyết thì scope còn pending, và mọi việc sau dựa trên một thứ chưa ai đồng ý.
  - Designer nêu business question và quyết định mà câu trả lời sẽ phục vụ, AI soạn năm câu, rồi designer sửa và gửi bằng văn bản.
  - Mỗi câu chỉ hỏi một ý, để người bận trả lời được trong vài dòng.
  - Câu đã có trả lời được ghi vào scope là confirmed. Câu chưa có thì ghi assumed, kèm người cần xác nhận.
- 🎨 Visual hint: SCHEMATIC. Năm card line-art cùng cấp: hình ở trên, số tím, tên mục, một câu hỏi.
---

### IMAGE · A project timeline example
- Kicker: Ví dụ về project timeline · Giai đoạn Discovery
- Title: None (ảnh gần full bleed, nhãn nhỏ ở góc dưới)
- On-slide:
  - Hình: bảng timeline giai đoạn Discovery của một project: các method, ngày dự kiến, ngày bắt đầu, status
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Năm câu hỏi vừa rồi có câu 05 về timeline. Trước khi đi vào chi tiết từng việc, chúng ta dựng khung timeline của cả project. Đây là một ví dụ từ một project thật.
  - Chúng ta đọc bảng theo thứ tự:
    1. Goal của giai đoạn: một câu nói chúng ta cần biết gì trước khi định nghĩa bất cứ điều gì.
    2. Các method: mỗi dòng một method, ví dụ desk research, Lean UX Canvas, competitor analysis, phỏng vấn chuyên gia và khảo sát.
    3. Các cột Planned, Started, Done và Status: kế hoạch đặt trước, ngày bắt đầu và ngày xong ghi khi làm, status cho biết việc đang ở đâu. Có việc chạy song song, như 1.4 và 1.5.
    4. Phần bên dưới là chi tiết của từng method, ví dụ 1.1 Desk research có checklist các việc cần làm.
  - Có khung này trước, cả nhóm biết mình làm gì, theo thứ tự nào và đang ở đâu. Nếu business đã ấn định thời hạn, chúng ta ghi nó là constraint trong scope.

  > Trong case này, giai đoạn Discovery cần bao nhiêu tuần, và việc nào chạy song song được?
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; nhãn nhỏ ở góc dưới; chữ trong ảnh giữ nguyên tiếng Anh. Ảnh: assets/project-timeline-example.png.

---

### NUMBERED · Three access levels
- Kicker: Tiếp cận business
- Title: Ba mức *access*
- On-slide:
  - 1 · Full: gặp được PO và business (agreed)
  - 2 · Limited: tiếp cận gián tiếp (pending)
  - 3 · No access: dựng scope từ PRD và thông tin công khai (not available)
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Scope viết được ở cả ba mức access. Điểm khác nhau là ai trả lời và scope mang trạng thái nào. Ở mức nào thì gửi câu hỏi bằng văn bản vẫn là đường chính, còn buổi họp chỉ là phần thêm.
  - Ba mức đó là:
    1. Full access: chúng ta gặp được PO và business. Chúng ta gửi câu hỏi, họp nếu được mời, và chia sẻ lại bản scope nháp. Status là agreed.
    2. Limited access: chúng ta chỉ tiếp cận gián tiếp, qua lead, PM hoặc account manager. Chúng ta gửi câu hỏi và danh sách điều đang tin kèm ngày cần trả lời, rồi xin chỉnh sửa thay vì xin họp. Status là pending cho đến khi có trả lời.
    3. No access: chúng ta dựng scope từ PRD, thông tin công khai và dữ liệu nhìn thấy được, và ghi mọi outcome, metric là assumed. Status là not available.
  - Ví dụ, designer chỉ nói chuyện được với PM. Designer gửi câu hỏi qua PM kèm một ngày cần trả lời và ghi pending vào scope. Nếu không có trả lời, chúng ta đi tiếp với assumption đã gắn nhãn.
  - Không có access là một vị thế yếu hơn. Quy trình này chỉ giảm nhẹ chứ không che đi điều đó.

  > Với case này, chúng ta đang ở access level nào?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink.

---

### IMAGE · A scope example
- Kicker: Ví dụ
- Title: Một bản *scope*
- On-slide:
  - Ảnh một trang scope từ case Travel Buddy trong hub
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta vừa xem năm câu hỏi cho business. Đây là một bản scope đã viết, lấy từ case Travel Buddy và đang hiển thị trong hub. Slide sau là chính nội dung này dưới dạng file markdown.
  - Chúng ta đọc trang theo thứ tự:
    - Business question được viết bằng lời của business, không phải lời của designer.
    - Outcome và success metric, mỗi cái một dòng.
    - Người xác nhận, ngày và trạng thái.
  - Tình huống này gần với mức no access, tức là chưa gặp được PO và business. Dù vậy, một scope có nhãn assumed vẫn tốt hơn một brief giấu assumption.

  > Trong trang này, chúng ta sẽ hỏi lại dòng nào đầu tiên?
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

---

### IMAGE · A scope example as a file
- Kicker: Ví dụ về scope · File markdown
- Title: Travel Buddy
- On-slide:
  - Hình: File scope.md của Travel Buddy: bảng thuộc tính, business question, outcome và success metric, trạng thái assumed
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước là bản scope trong hub. Đây là cùng nội dung đó, nhưng dưới dạng file markdown tên scope.md.
  - Nếu team có hub thì chúng ta nhập vào hub. Nếu không có, một file markdown trong thư mục dự án làm được đúng việc đó, và AI đọc được trực tiếp. Điều quan trọng là scope có chỗ ghi người xác nhận và trạng thái, còn dùng công cụ nào thì không quan trọng.
  - Chúng ta đọc file theo thứ tự:
    - Bảng thuộc tính ở đầu file gồm Type, Title, Stage, Status, Summary và Supports.
    - Sau đó là một câu hướng dẫn cho người viết.
    - Business question đi kèm nguồn trích. Ở đây là câu hỏi của đề tài thesis, ghi rõ lấy từ file nào.
    - Tiếp theo là mục tiêu trong một dòng.
    - Cuối cùng là outcome và success metric. Metric và baseline ghi “unknown”, người xác nhận ghi “chưa có” và status là “assumed”, vì chưa có số thì không bịa số.
  - Status ở đầu file cho biết đây là bản nháp vì chưa ai xác nhận. Khi không gặp được PO và business, chúng ta viết thành assumptions và ghi rõ như vậy.

  > Nếu chúng ta chỉ có một file như thế này, ai sẽ là người xác nhận nó?
- 🎨 Visual hint: IMAGE. Một ảnh gần full bleed, nhãn nhỏ ở góc dưới.

---

### STATEMENT · AI prepares, people answer
- Kicker: Lưu ý khi viết scope
- Title: Đừng để AI\n*trả lời thay stakeholder.*
- On-slide:
  - Scope ghi rõ thế nào là thành công và ai xác nhận điều đó. Bạn nhờ AI soạn câu hỏi và phản biện scope, còn câu trả lời phải đến từ stakeholder, ví dụ PO, BA hay business.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Các slide trước nói cách hỏi business để viết scope, tức bản ghi thế nào là thành công và ai xác nhận điều đó. Trước khi nhờ AI phản biện scope, chúng ta có một lưu ý: đừng để AI trả lời thay stakeholder, ví dụ PO, BA hay business.
    - AI giúp soạn câu hỏi, soạn nháp ghi chú và gợi ý điều cần hỏi thêm.
    - Còn câu trả lời về mục tiêu, metric và ràng buộc phải đến từ chính họ.
  - Lý do là các nghiên cứu về người trả lời mô phỏng cho thấy họ thiên về những câu trả lời dễ nghe (nguồn 6). Với stakeholder, AI còn bịa ra dữ kiện business và metric nghe rất hợp lý.
  - Ví dụ, chúng ta nhờ AI đóng vai một stakeholder của app giao đồ ăn. Nó trả lời rất tự tin rằng mục tiêu tỷ lệ đặt đơn thứ hai là 60%. Con số này không nằm trong tài liệu nào của team. Nếu ghi nó vào scope như một câu trả lời, mọi bước sau sẽ đứng trên một con số bịa.
  - Vì vậy trong chương trình này, không ai tập trả lời thay stakeholder hay user. Câu trả lời mô phỏng (simulator) không phải evidence.
  - Ở slide kế tiếp, chúng ta xem cách nhờ AI phản biện scope. AI chỉ ra chỗ dễ sai, rồi chúng ta mang câu hỏi đi hỏi stakeholder.

  > Bỏ phiếu trong chat. A nếu chúng ta từng dùng câu trả lời của AI như thể là thật, B nếu chưa.
- 🎨 Visual hint: TYPOGRAPHIC. Tiêu đề lớn, một dòng ngắn bên dưới, không thêm gì khác. Nền đen, chữ trắng.

---

### NUMBERED · Cách dùng AI 2: challenge the scope
- Trạng thái deck: slide này đang bị ẩn trong deck (ghi nhận 2026-11-30). Giữ trong outline cho tới khi xác nhận ẩn tạm hay bỏ hẳn `[to confirm]`
- Kicker: Cách dùng AI 2
- Title: Phản biện\n*scope*
- On-slide:
  - Ví dụ: AI phản biện bản scope mẫu của Delivery App
  - 01 · “New customer” chưa có định nghĩa
  - 02 · Chưa ai xác nhận scope mà đã lên timeline
  - 03 · Chỉ số an toàn (guardrail) huỷ đơn có thể đạt chỉ vì nút huỷ bị ẩn
  - Mỗi dòng kèm một câu hỏi cho người thật
- Ví dụ: có (scope mẫu của Delivery App)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cách dùng AI 1 giúp chúng ta viết scope theo vấn đề. Cách dùng AI 2 thì hỏi ngược lại: scope này có thể sai ở đâu?
  - Chúng ta đưa AI bản scope nháp và nhờ nó đóng vai người phản biện, không phải đóng vai PO. Với mỗi chỗ scope có thể sai, AI nêu ai sẽ phản đối, dấu hiệu sớm, và một câu hỏi để hỏi người thật.
  - Trên scope mẫu, AI chỉ ra ba chỗ:
    - “New customer” chưa có định nghĩa.
    - Chưa ai xác nhận scope (agreement status còn pending) mà đã lên kế hoạch cho sáu tuần.
    - Chỉ số an toàn (guardrail) về huỷ đơn có thể đạt chỉ vì nút huỷ bị ẩn. Guardrail là chỉ số không được xấu đi khi chúng ta tăng chỉ số chính; ở đây là tỷ lệ huỷ đơn không được tăng. Ẩn nút huỷ thì tỷ lệ huỷ giảm, nhưng khách bị kẹt chứ không hài lòng hơn.
  - Đây là danh sách giả thuyết để chúng ta đem đi hỏi, chưa phải sự thật về business. AI không biết “new customer” ở công ty chúng ta nghĩa là gì. Vì vậy chúng ta chọn hai câu đáng hỏi nhất và ghi vào scope thành việc cần xác nhận.

  > Với scope của chúng ta, người phản đối chắc chắn sẽ hỏi câu nào trước?
- 🎨 Visual hint: NUMBERED. Ba hàng ngang nền trắng viền ink: số tím, chỗ scope dễ sai, câu hỏi cho người thật; ngăn cách bằng đường kẻ. Hình line-art nhỏ ở góc phải tiêu đề.

---

### NUMBERED · Challenge assumptions
- Kicker: Định nghĩa
- Title: Challenge\n*assumptions*
- On-slide:
  - What: điều bạn tin về người dùng, vấn đề hoặc sản phẩm mà chưa có bằng chứng
  - Why: brief nào cũng chứa assumption, vấn đề là những cái bị giấu; biết điều gì phải kiểm chứng trước; tránh thiết kế dựa trên điều nghe hợp lý nhưng không có nguồn
  - When: sau khi định hình scope, trước Research questions; trước khi thiết kế theo brief; trước khi cam kết tính năng lớn; khi team bất đồng ý kiến
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Scope đã cho chúng ta biết thế nào là thành công. Bước tiếp theo là kiểm tra những điều team đang tin về cách đạt được nó.
  - Giả định là điều chúng ta đang tin về người dùng, vấn đề, giải pháp hoặc business mà chưa có bằng chứng. Ví dụ với app giao đồ ăn: “khách bỏ đơn vì không đổi được khung giờ giao”. Brief nào cũng chứa giả định, vấn đề nằm ở những giả định bị giấu đi.
  - Chúng ta nên dừng lại kiểm tra giả định vào ba lúc, như cột When trên slide: trước khi thiết kế theo brief, trước khi cam kết một tính năng lớn, và khi team bất đồng ý kiến.
  - Method dựa theo Assumption Map (nguồn 8):
    - Có bốn loại giả định: User (khách mới 25 đến 40 tuổi), Problem (giá là lý do chính), Solution (onboarding sẽ giữ chân khách) và Business (tăng được 9 điểm phần trăm trong một quý).
    - Mỗi giả định viết theo công thức: “Chúng ta tin rằng [nhóm người dùng nào] sẽ [làm gì] vì [vì sao]. Chúng ta biết mình đúng khi [tín hiệu].”
    - Chúng ta xếp lên ma trận Importance × Evidence. Giả định quan trọng cao mà bằng chứng thấp là chỗ phải kiểm chứng trước, và chúng ta chọn ba giả định hàng đầu vì thời gian của lớp có hạn.
  - Về chia việc, AI liệt kê giả định theo công thức, gắn loại, tìm giả định ẩn và hỏi lại bằng chứng của từng cái (“dựa vào file nào? Nếu không có, ghi unknown”). AI đề xuất vị trí trên ma trận và nêu lý do, designer chốt, vì mức quan trọng và bằng chứng phụ thuộc vào bối cảnh mà AI không có, rồi sửa ít nhất hai giả định cho cụ thể với project.
  - Việc cập nhật bản đồ (Confirmed, Unconfirmed, Unknown) chúng ta làm ở nhà, sau khi phỏng vấn.

  > Trong case này, điều nào nghe rất hợp lý nhưng chúng ta chưa từng thấy bằng chứng?
- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When, mỗi cột hai dòng; kicker Định nghĩa, tiêu đề có accent ở dòng 2.

---

### PROCESS · Cách dùng AI 3: mine assumptions
- Kicker: Cách dùng AI 3
- Title: Tìm assumption\n*từ tài liệu*
- On-slide:
  - Bốn bước, từ tài liệu có sẵn đến danh sách assumption có nguồn
  - 01 · Đưa tài liệu: brief, PRD hoặc research cũ; đánh số dòng để AI chỉ đúng chỗ
  - 02 · AI trả assumption: theo user, business, solution, problem; mỗi dòng kèm quote và vị trí
  - 03 · Kiểm tra: đối chiếu bằng mắt, assumption có đúng với tài liệu không, có lệch khỏi scope không
  - 04 · Cross-check: AI đối chiếu với research trong context library: validated hoặc cần thêm evidence
- Ví dụ: có (brief mẫu: 18 dòng, 17 dòng đạt; xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cách dùng AI 2 đã giúp chúng ta rà lại bản scope. Cách dùng AI 3 tìm xem brief và các tài liệu có sẵn còn đang tin điều gì mà chưa nói ra. Giả định nguy hiểm nhất thường nằm sau câu nói về giải pháp. Ví dụ, “Onboarding sẽ giữ chân khách” đang ngầm nói rằng khách rời đi vì không hiểu app.
  - Chúng ta làm theo bốn bước:
    1. Đưa tài liệu: chúng ta đưa AI brief, PRD hoặc research cũ. Với brief ngắn như bản mẫu của Delivery App, chúng ta đánh số dòng để AI chỉ đúng chỗ. Với tài liệu dài, chúng ta nhờ AI ghi vị trí theo đề mục hoặc số trang.
    2. AI trả về assumption: AI chia theo user, business, solution và problem, dựa trên tài liệu chúng ta đưa. Mỗi assumption kèm vị trí trong tài liệu và quote chép nguyên văn.
    3. Kiểm tra: chúng ta mở đúng chỗ AI ghi và đối chiếu bằng mắt xem assumption có nói đúng với tài liệu không, và có lệch ra khỏi scope không. Ví dụ, AI ghi “Quý này không đổi giá” ở dòng 2, nhưng câu đó nằm ở dòng 6. Vậy dòng này không đạt. Trên brief mẫu có 17 trong 18 dòng đạt.
    4. Cross-check: chúng ta nhờ AI đối chiếu các assumption với research có sẵn trong context library, rồi đánh dấu cái nào đã validated và cái nào cần thêm evidence. Với cái cần thêm evidence, AI có thể làm thêm desk research, và chúng ta kiểm lại nguồn trước khi tin.
  - Bước 3 chỉ cho biết assumption có đúng tài liệu và nằm trong scope. Mức quan trọng của từng assumption vẫn do chúng ta quyết, và chúng ta xếp chúng lên ma trận ở slide sau.

  > Trong project của chúng ta, tài liệu nào chưa từng được đọc để tìm giả định?
- 🎨 Visual hint: SCHEMATIC. Bốn card line-art cùng cấp, hiện từng card theo click: hình ở trên, số tím, tên bước, một câu mô tả.

---

### TABLE · Kiểm tra assumption
- Kicker: Ví dụ
- Title: Kiểm tra\n*assumption*
- On-slide:
  - Bốn assumption của Delivery App, ba kết quả kiểm tra
  - Bảng bốn cột: Assumption, Type, Evidence, Validation
  - Khách gặp vấn đề ở bước chọn hoặc đổi khung giờ giao | Problem | chọn nhầm khung giờ, đơn đến lúc đang họp (R01, RET-01); không đổi được khung giờ sau khi đặt (F02, RET-05) | Đạt
  - Giá là lý do chính khiến khách rời đi | Problem | chê giá cao, mua tại quán rẻ hơn một nửa (F07); đi ngược: chờ lâu phiền hơn giá (RET-08) | Không đạt
  - Khách mới bật thông báo đẩy và sẽ đọc nó | User | “Gửi thông báo đẩy nhắc đặt lại” (B04); chưa có nguồn từ người dùng | Chưa kiểm chứng, cần user interview
  - Tỷ lệ đặt lại tăng 9 điểm trong một quý | Business | “từ 41% lên 50%” (B01); chưa có nguồn cho mốc một quý | Chưa kiểm chứng, cần hỏi stakeholder
  - Chú thích mã nguồn: B brief, R review, F diễn đàn, RET ghi chú phỏng vấn
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói bốn bước. Slide này cho thấy bước 2, 3 và 4 qua bốn assumption của Delivery App, mỗi cái có loại (user, business, problem hoặc solution), evidence và một trong ba kết quả kiểm tra. Một assumption có thể có nhiều evidence từ các nguồn khác nhau. Mã ở cuối mỗi evidence cho biết nguồn: B là dòng của brief, R là review công khai, F là bài trên diễn đàn, RET là ghi chú phỏng vấn.
  - Ba kết quả kiểm tra:
    - Đạt: có evidence ủng hộ và không có gì đi ngược.
    - Không đạt: evidence đi ngược, hoặc AI trích sai nguồn.
    - Chưa kiểm chứng: chưa có nguồn nào ngoài brief. Muốn có câu trả lời, chúng ta cần thêm một buổi hỏi stakeholder hoặc một buổi phỏng vấn user.
  - Chúng ta đọc từng dòng:
    1. Khách gặp vấn đề ở bước chọn hoặc đổi khung giờ giao, loại problem: có hai nguồn khác nhau, một review và một ghi chú phỏng vấn nói chọn nhầm khung giờ (R01, RET-01), và một bài diễn đàn cùng một ghi chú phỏng vấn nói không đổi được khung giờ (F02, RET-05). Không nguồn nào đi ngược, nên đạt.
    2. Giá là lý do chính khiến khách rời đi, loại problem: brief nói thẳng điều này, và trên diễn đàn có người chê giá cao (F07). Nhưng một ghi chú phỏng vấn nói thời gian chờ làm phiền hơn giá (RET-08), đi ngược. Dòng này không đạt.
    3. Khách mới bật thông báo đẩy và sẽ đọc nó, loại user: brief không nói điều này, nhưng giải pháp ở B04 chỉ chạy được nếu nó đúng. Đây là assumption ngầm trong giải pháp, và chưa có nguồn nào từ người dùng. Chúng ta cần user interview.
    4. Tỷ lệ đặt lại tăng 9 điểm trong một quý, loại business: nằm ngầm trong mục tiêu ở B01, từ 41% lên 50%. Chưa có nguồn nào nói 9 điểm làm được trong một quý, nên chúng ta cần hỏi stakeholder.
  - Evidence trong project của chúng ta có thể đến từ user interview, testing report hay ticket hỗ trợ, và mã ID cho biết nguồn nào.
  - Chúng ta thường có rất nhiều assumption chưa kiểm chứng hoặc không đạt, và không kiểm chứng hết được. Slide sau trả lời: cái nào làm trước, cái nào làm sau, và AI giúp ở bước đó thế nào.

  > Trong project của chúng ta, assumption nào đang ở trạng thái chưa kiểm chứng?
- 🎨 Visual hint: TABLE. Bốn hàng, bốn cột, hiện từng hàng theo click; mỗi ô Evidence có hai đến ba dòng, mỗi dòng kèm mã nguồn trong ngoặc; nhãn Kiểm tra có ba kiểu viền (liền, nét đứt, chấm); chú thích mã nguồn ở dưới bảng.
- Ghi chú đồng bộ: slide này thay slide “Cách dùng AI 4: Kiểm tra evidence trong hub” (2026-11-29), vì bước 4 Cross-check đã nằm trong slide Cách dùng AI 3. Cột Type và ba kết quả kiểm tra là cách phân loại của deck, kết quả đã lưu của brief mẫu không ghi loại cho các dòng này `[to confirm]`

---

### DIAGRAM · Assumption map
- Kicker: Assumption Map
- Title: Assumption *map*
- On-slide:
  - Nhiều assumption chưa kiểm chứng thì không làm hết được
  - AI đề xuất thứ tự, bạn chốt cái nào làm trước, cái nào sau
  - Hai trục: Importance (cao, thấp) và Evidence (yếu, mạnh)
  - 01 · Quan trọng cao, bằng chứng yếu: kiểm chứng trước
  - 02 · Quan trọng cao, bằng chứng mạnh: kiểm chứng sớm
  - 03 · Quan trọng thấp, bằng chứng yếu: theo dõi sau
  - 04 · Quan trọng thấp, bằng chứng mạnh: an toàn để đi tiếp
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước cho thấy ba kết quả kiểm tra: đạt, không đạt và chưa kiểm chứng. Assumption chưa kiểm chứng cần thêm việc, như một buổi hỏi stakeholder hoặc phỏng vấn user. Chỉ vài cái thì chúng ta làm hết. Nhưng thường có rất nhiều assumption chưa kiểm chứng hoặc không đạt, mà thời gian có hạn. Vì vậy câu hỏi tiếp theo là cái nào làm trước, cái nào làm sau.
  - AI giúp ở đúng chỗ này. Chúng ta đưa AI danh sách assumption chưa kiểm chứng và không đạt, kèm scope và quyết định sắp tới. AI đề xuất mức quan trọng (nếu sai thì ảnh hưởng thế nào tới quyết định), mức evidence đang có, thứ tự nên làm, và cách kiểm chứng phù hợp: hỏi stakeholder hay phỏng vấn user. Chúng ta xem lại và chốt.
  - Bản đồ giả định xếp mỗi giả định theo hai trục: mức quan trọng và mức bằng chứng đang có.
  - Bốn ô tương ứng với bốn hành động:
    - Ô 01 là quan trọng cao mà bằng chứng yếu, nên chúng ta kiểm chứng trước khi thiết kế. Đây là chỗ để chọn ba giả định hàng đầu.
    - Ô 02 là bằng chứng mạnh nhưng quan trọng cao, nên chúng ta kiểm tra nhanh trước khi cam kết.
    - Ô 03 chúng ta theo dõi sau, lúc này chưa cần nghiên cứu.
    - Ô 04 thì an toàn để đi tiếp.
  - Designer là người chốt vị trí, vì mức quan trọng và bằng chứng phụ thuộc vào bối cảnh mà AI không có. AI đề xuất và nêu lý do, rồi hỏi lại bằng chứng.
  - Lưu ý, ở slide này bằng chứng yếu nằm bên trái. Một số bản ma trận đảo trục, như ví dụ ở slide kế tiếp, nên chúng ta luôn đọc nhãn trục trước khi đọc vị trí.

  > Trong case này, giả định nào nằm ở ô 01, và vì sao chúng ta chắc rằng bằng chứng của nó còn yếu?
- 🎨 Visual hint: SCHEMATIC. Diagram line-art đen trắng, accent purple ở phần được nhấn.

---

### IMAGE · Assumptions on a 2x2
- Kicker: Ví dụ
- Title: AI xếp assumptions lên *ma trận 2x2*
- On-slide:
  - Ảnh ma trận 2x2 thật, của một học viên
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói cách đọc bản đồ giả định. Slide này cho thấy cách xếp giả định lên ma trận Importance × Evidence, qua một ví dụ thật của một học viên.
  - Chúng ta đọc ma trận như sau:
    - Trục dọc là mức quan trọng, càng ở trên càng quan trọng.
    - Trục ngang là bằng chứng, strong evidence nằm bên trái và weak evidence nằm bên phải.
    - Mỗi sticky là một giả định, màu của sticky cho biết mức risk.
  - Trên ma trận này, quan trọng cao mà bằng chứng thấp nằm ở góc trên bên phải, nên đó là chỗ phải kiểm chứng trước. Chúng ta chọn ba giả định hàng đầu ở góc đó để đưa vào research question. Vì một số bản ma trận đảo trục ngang khiến góc này nằm bên trái, chúng ta đọc nhãn trục trước khi đọc vị trí.
  - AI có thể đề xuất vị trí và nêu lý do, nhưng designer chốt, vì mức quan trọng và bằng chứng phụ thuộc vào bối cảnh AI không có.
  - Cách xếp này còn dùng được cho những việc ưu tiên khác, chỉ cần đổi trục. Ví dụ, khi muốn biết nên làm gì trước, chúng ta xếp theo impact và effort, còn việc nào bằng chứng yếu thì nên kiểm chứng trước khi làm. Sau vài lần làm tay, chúng ta có thể gói các trục và cách xếp thành một skill: AI tìm bằng chứng, còn chúng ta chấm mức quan trọng, impact và effort.

  > Trong case này, chúng ta sẽ đặt giả định nào vào góc cần kiểm chứng trước?
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

---

### IMAGE · Assumptions as a file
- Kicker: Ví dụ
- Title: Assumptions *thành file*
- On-slide:
  - Trái: Mỗi dòng viết theo mẫu “We believe that…”; Chấm Importance và Evidence cho từng assumption; Ghi nguồn của evidence, chưa có thì ghi “None”
  - Phải: ảnh file assumptions-map.md của Travel Buddy, bốn dòng đầu (`../assets/example-assumptions.png`)
- Ví dụ: có (hình)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide này cho thấy bảng assumption của dự án mẫu Travel Buddy, lưu thành file assumptions-map.md.
  - Mỗi dòng là một điều team đang tin, viết theo mẫu “We believe that”, kèm loại assumption như desirability hoặc viability.
  - Hai cột Importance và Evidence là điểm chấm. Cột cuối ghi evidence lấy từ đâu.
  - Ví dụ dòng 1, người địa phương sẵn sàng làm hướng dẫn viên: Importance 5, Evidence 1, nguồn ghi “None” vì chưa phỏng vấn người địa phương nào. Quan trọng cao mà evidence thấp thì đây là chỗ cần kiểm chứng trước.
  - Dòng 2 có người nói sẽ chuyển sang dùng một app, nhưng chưa có gì cho thấy ai đã làm thật, nên Evidence chỉ là 2.

  > Assumption nào của chúng ta đang phải ghi “None” ở cột nguồn?
- 🎨 Visual hint: IMAGE. Ba ý bên trái hiện theo click; ảnh bảng bên phải.

---

### MILESTONE · Discussion: Cho AI đóng vai người dùng
- Title: Cho AI đóng vai người dùng?
- On-slide:
  - Sub: Có người nói: “Có AI rồi, cho AI đóng vai người dùng là đủ, khỏi phỏng vấn.” Bạn đồng ý hay không?
- Kiểu thảo luận: Phản biện
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta đã có danh sách assumption quan trọng mà evidence còn ít. Trước khi bàn cách kiểm chứng, nghe thử một ý kiến.
  - Có người nói: “Có AI rồi, cho AI đóng vai người dùng là đủ, khỏi phỏng vấn.” Bạn đồng ý thì gõ A, không đồng ý thì gõ B. Rồi mời mỗi bên một bạn nói lý do.
  - Bên đồng ý hay nói:
    - Nhanh, rẻ, không phải hẹn ai.
    - Dùng để chạy thử câu hỏi thì được.
  - Bên không đồng ý hay nói:
    - AI trả lời nghe rất hợp lý, nhưng đó là câu trả lời trung bình, không phải chuyện của một người thật.
    - Assumption đang thiếu evidence. AI đoán thì vẫn là đoán.
  - Hai bên đều có ý đúng. AI giúp chuẩn bị và chạy thử câu hỏi, còn evidence phải đến từ người thật, giống slide “Đừng để AI trả lời thay stakeholder”. Slide tiếp theo cho thấy đi từ assumption đến câu hỏi phỏng vấn thế nào.
- 🎨 Visual hint: Nền tím như slide Activity; line-art trắng hai người đang trò chuyện, hai bong bóng có ký hiệu theo nội dung; tiêu đề lớn và một câu căn giữa.

---

### DIAGRAM · From assumption to interview guide
- Kicker: Khung làm việc
- Title: Từ assumption đến *interview guide*
- On-slide:
  - Assumption, rồi Research question, rồi 5 đến 8 interview question
- Ví dụ: có (Delivery App, xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ba slide trước đã chọn ra ba assumption hàng đầu. Bây giờ chúng ta biến mỗi assumption thành câu hỏi để đi tìm câu trả lời. Sơ đồ này là bản đồ của cả phần: một giả định dẫn đến một research question, và một research question tách ra thành 5 đến 8 interview question.
  - Mỗi tầng trả lời một câu khác nhau, ví dụ trong Delivery App:
    1. Assumption là điều chúng ta tin: “khách bỏ đơn vì không đổi được khung giờ giao”.
    2. Research question là điều nhóm cần học để xác nhận hoặc bác giả định đó: “khách làm gì và nghĩ gì khi cần dời khung giờ giao?”.
    3. Interview question là câu mồi đặt cho người tham gia, được viết sau ở bước research plan: “Kể cho tôi nghe lần gần nhất bạn muốn đổi giờ giao của một đơn đã đặt.”
  - Chúng ta không bao giờ hỏi thẳng người dùng bằng research question. Họ kể chuyện của họ, và câu trả lời nằm trong những câu chuyện đó.
  - Nếu một interview question không xuất phát từ research question nào thì đó là câu thừa. Còn nếu một research question không có assumption phía trên thì đó là câu hỏi lan man.

  > Chúng ta có interview question nào trong tay mà không biết nó đang kiểm chứng giả định nào không?
- 🎨 Visual hint: SCHEMATIC. Sơ đồ cây line-art đen trắng, accent purple ở phần được nhấn: Assumption, Research question chính, Q1 đến Q7.

---

### NUMBERED · Research question
- Kicker: Định nghĩa
- Title: Research\n*Question*
- On-slide:
  - What: câu hỏi nhóm cần trả lời từ user hoặc stakeholder để xác nhận hoặc bác một assumption; ví dụ “Khách làm gì và nghĩ gì khi cần dời khung giờ giao?”
  - Why: giữ phỏng vấn bám vào điều cần học, không lan man; mỗi câu gắn với một assumption và một quyết định
  - When: sau khi chọn ba assumption hàng đầu; trước khi viết interview guide
- Ví dụ: có (Delivery App)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước cho thấy chuỗi từ assumption đến interview guide. Slide này nói tầng giữa của chuỗi đó: research question.
  - Trên slide có ba cột:
    - What: research question là câu hỏi nhóm cần trả lời từ user hoặc stakeholder, để xác nhận hoặc bác một assumption. Ví dụ, assumption “khách bỏ đơn vì không đổi được khung giờ giao” thành “khách làm gì và nghĩ gì khi cần dời khung giờ giao?”. Đây là câu của nhóm, không đặt thẳng cho người tham gia.
    - Why: nó giữ buổi phỏng vấn bám vào điều cần học. Mỗi research question gắn với một assumption và một quyết định, nên câu trả lời dùng được ngay.
    - When: chúng ta viết sau khi chọn ba assumption hàng đầu, trước khi viết interview guide.
  - Hai slide sau là công thức để viết, rồi các kiểu câu chưa tốt và cách viết lại.

  > Assumption hàng đầu của case sẽ thành câu hỏi nào?
- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When, mỗi cột hai dòng; kicker Định nghĩa, tiêu đề có accent ở dòng 2.

---

### FORMULA · Research question formula
- Kicker: Công thức
- Title: Viết một *research question*
- On-slide:
  - Chúng ta cần hiểu gì về [hành vi, vấn đề, bối cảnh] để [đưa ra quyết định]?
  - Ví dụ: assumption "Khách bỏ đơn vì không đổi được khung giờ giao" thành research question "Khách làm gì và nghĩ gì khi cần dời khung giờ giao, và điều gì khiến họ bỏ dở?"
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước định nghĩa research question. Slide này là cách viết. Công thức có hai chỗ trống: điều cần hiểu về hành vi, vấn đề hay bối cảnh, và quyết định mà câu trả lời sẽ phục vụ.
  - Ví dụ, giả định “khách bỏ đơn vì không đổi được khung giờ giao” trở thành câu hỏi về việc khách làm gì và nghĩ gì ở đúng thời điểm đó. Câu hỏi không chứa sẵn đáp án, và cũng không trả lời được bằng có hoặc không.
  - Có hai điều chúng ta cần giữ:
    1. Chúng ta hỏi về hành vi và bối cảnh, không hỏi ý kiến.
    2. Mỗi research question gắn với một giả định và một quyết định.
  - Slide sau cho thấy các kiểu câu chưa tốt và cách viết lại từ đúng giả định này.

  > Nếu viết giả định hàng đầu của chúng ta thành câu hỏi theo công thức này, câu đó sẽ ra sao?
- 🎨 Visual hint: TYPOGRAPHIC. Công thức lớn ở giữa, hai chỗ trống đánh dấu bằng ngoặc vuông; ví dụ bên dưới. Nền tím, chữ trắng, hai card trắng.

---

### COMPARE · Research questions: chưa tốt và viết lại
- Kicker: Ví dụ
- Title: Chưa tốt và *viết lại*
- On-slide:
  - Cùng một assumption về khung giờ giao, bốn kiểu câu hay gặp
  - Bảng ba cột: Kiểu câu, Chưa tốt, Viết lại
  - Hỏi có/không: “Khách có bỏ đơn vì không đổi được khung giờ không?” thành “Khách làm gì khi cần dời khung giờ giao, và điều gì khiến họ bỏ dở?”
  - Kiểm tra sở thích: “Khách thích nút đổi giờ màu xanh hay xanh lá?” thành “Khách thường chọn khung giờ giao dựa trên điều gì?”
  - Hành vi giả định: “Nếu có nút đổi khung giờ, khách có dùng không?” thành “Lần gần nhất khách cần đổi khung giờ, họ đã làm gì?”
  - Tìm phản hồi: “Khách nghĩ gì về app?” thành “Khách gặp khó khăn gì ở bước chọn khung giờ giao?”
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước là công thức. Slide này cho thấy bốn kiểu câu hay gặp mà chưa tốt, và cách viết lại, đều từ assumption về khung giờ giao.
  - Chúng ta đọc từng hàng:
    1. Hỏi có/không: người trả lời chỉ gật hoặc lắc, và chúng ta không biết vì sao. Viết lại thành câu hỏi về việc khách làm gì.
    2. Kiểm tra sở thích: câu hỏi về nút xanh hay xanh lá không nói gì về việc khách có bỏ đơn hay không. Viết lại thành câu hỏi về điều khách dựa vào khi chọn.
    3. Hành vi giả định: khách nói “có” với một tính năng chưa tồn tại, nhưng điều đó không đo được hành vi thật. Viết lại thành lần gần nhất họ gặp tình huống đó.
    4. Tìm phản hồi: “nghĩ gì về app” quá rộng, câu trả lời lan ra mọi hướng. Viết lại thành một bước cụ thể.
  - AI soạn research question cho từng assumption hàng đầu bằng prompt trung tính. Designer cắt câu dẫn dắt hoặc câu hỏi sở thích, sửa câu quá rộng hay quá hẹp, rồi quyết danh sách. Mỗi câu còn phải gắn với đúng một assumption và một quyết định, và chúng ta biết tìm câu trả lời ở đâu: file, desk research, phỏng vấn hay data. Danh sách này là đầu vào của research plan và phỏng vấn.

  > Trong research question nháp của chúng ta, câu nào thuộc một trong bốn kiểu chưa tốt này?
- 🎨 Visual hint: TABLE. Bốn hàng, ba cột, hiện từng hàng theo click; cột Chưa tốt chữ xám, cột Viết lại chữ đậm hơn.


---

## 5. Understand our users

---

### SECTION DIVIDER · Understand our users
- Num: 04
- Kicker: Phần bốn
- Title: Understand\n*our users*
- On-slide:
  - Sub: Từ research question đến cuộc phỏng vấn
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta chuyển sang phần Understand our users, đi từ research question đến cuộc phỏng vấn.
  - Phần này đi qua ba việc:
    - Đầu tiên, chúng ta tách một research question thành các câu hỏi phỏng vấn.
    - Tiếp theo, chúng ta lên plan và script với AI.
    - Cuối cùng là quy tắc dữ liệu trước khi đưa transcript cho AI, và những việc AI soạn còn chúng ta kiểm tra.
  - Phần nền tảng phỏng vấn (user interview, research plan, thói quen khi phỏng vấn, chạy thử) nằm ở Appendix, khi nào lớp cần ôn thì chúng ta mở ra.
  - Phần này nối trực tiếp từ phần trước, vì mỗi interview question phải xuất phát từ một research question.

  > Chúng ta đã có research question nào để mang vào phỏng vấn chưa?
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### PROCESS · From research question to interview questions
- Kicker: Từ plan đến guide
- Title: Từ research question đến *câu hỏi phỏng vấn*
- On-slide:
  - Research question: "Khách làm gì và nghĩ gì khi cần dời khung giờ giao?"
  - "Kể mình nghe lần gần nhất bạn muốn đổi giờ giao." (câu mở, mời một câu chuyện)
  - "Lúc đó bạn đã làm gì?" (hỏi sâu vào hành động)
  - "Sau đó chuyện gì xảy ra?" (hỏi sâu vào kết quả)
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Phần trước chúng ta đã quyết research question. Slide này trả lời: từ research question, chúng ta viết câu hỏi phỏng vấn thế nào?
  - Một research question được tách thành năm đến tám câu hỏi phỏng vấn. Lấy ví dụ app giao đồ ăn với research question: khách làm gì và nghĩ gì khi cần dời khung giờ giao. Đây là ba câu mẫu:
    - “Kể mình nghe lần gần nhất bạn muốn đổi giờ giao” là câu mở, mời một câu chuyện cụ thể thay vì ý kiến chung.
    - “Lúc đó bạn đã làm gì” giúp hỏi sâu vào hành động, vì điều họ làm quan trọng hơn điều họ nói sẽ làm.
    - “Sau đó chuyện gì xảy ra” giúp hỏi sâu vào kết quả và cảm giác, và chúng ta ghi lại cả những chỗ họ im lặng.
  - Câu nào không có “nghe này” hay “giả sử bạn” là câu hỏi về quá khứ thật. Còn câu hỏi về tương lai như “bạn có muốn đổi giờ giao dễ hơn không?” chỉ nhận được câu trả lời lịch sự.
  - Chúng ta có một phép thử cho mọi câu hỏi trong guide: câu này xuất phát từ research question nào? Nếu không xuất phát từ câu nào thì bỏ. Đây cũng là ý “tìm lại được nguồn” ở phần takeaway: interview question xuất phát từ research question, còn research question xuất phát từ giả định.

  > Trong guide gần nhất của chúng ta, câu hỏi nào không xuất phát từ research question nào?
- 🎨 Visual hint: SCHEMATIC. Hàng card nối nhau bằng mũi tên; card cuối tô purple.

---

### PROCESS · Plan with AI
- Kicker: Cách làm
- Title: Lên plan *với AI*
- On-slide:
  - Research plan: AI gợi ý cách viết goal; AI gợi ý profile người tham gia và câu hỏi lọc
  - Interview questions: AI soạn 8 đến 10 câu mở từ một research question; bạn cắt ít nhất một nửa và sửa câu dẫn dắt
  - Interview script: AI soạn lời mở, câu hỏi, follow-up và lời kết; bạn chạy thử trước khi phỏng vấn
  - Câu chốt: AI soạn nháp cả ba bước. Bạn vẫn là moderator.
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước đã tách research question thành câu hỏi phỏng vấn. Slide này trả lời: trước khi phỏng vấn, chúng ta chuẩn bị plan và script với AI thế nào?
  - Có ba bước, và bước nào AI cũng soạn nháp trước:
    - Với research plan, AI gợi ý cách diễn đạt goal, profile người tham gia và câu hỏi lọc.
    - Với interview questions, AI soạn nháp 8 đến 10 câu mở từ một research question.
    - Với interview script, AI soạn lời mở, câu hỏi, nhánh follow-up và lời kết.
  - Ví dụ, AI soạn cho designer mười câu hỏi từ research question về việc dời khung giờ giao. Cô sẽ cắt, sửa và chạy thử trước buổi phỏng vấn.
  - Designer cắt ít nhất một nửa số câu hỏi AI soạn và viết lại những câu dẫn dắt. Các nhánh follow-up dạng “nếu user nói X thì hỏi Y” giúp giữ mạch trò chuyện mà không phải đọc script như đọc bài. Chúng ta cũng có thể nhờ AI dựng một trang nhỏ từ script, gồm câu hỏi theo thứ tự, ô ghi chú và timer, rồi dùng lại cho các round sau.
  - Tất nhiên, cả ba bước đều chỉ ra bản nháp. Chúng ta vẫn giữ vai moderator, còn công cụ chỉ giữ cấu trúc.

  > Trong ba bước này, bước nào chúng ta đang làm tay lâu nhất?
- 🎨 Visual hint: SCHEMATIC. Ba cột không card nối bằng mũi tên: hình line-art, tiêu đề, hai gạch đầu dòng chấm purple; câu chốt dưới đường kẻ.
---

### IMAGE · Research plan example
- Kicker: Ví dụ về research plan
- Title: None (ảnh gần full bleed, nhãn nhỏ ở góc dưới)
- On-slide:
  - Hình: Interview plan của một project khác (phỏng vấn mentor): mục Who to interview và bảng Dimension, Aim, Why
  - Nhãn: Ví dụ research plan · Interview plan
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói ba bước chuẩn bị với AI. Đây là ví dụ cho bước đầu: một research plan thật của một project khác, phỏng vấn mentor, không phải Delivery App. Chúng ta chỉ cần học cấu trúc, nội dung của project này không cần nhớ.
  - Chúng ta đọc plan theo thứ tự:
    1. Đầu trang: tên tài liệu, giai đoạn, và dòng cảnh báo cho biết nội dung chưa được kiểm.
    2. Dòng “Feeds research questions”: plan này phục vụ những research question nào. Nhờ đó mọi việc trong plan truy về được research question.
    3. Mục Who to interview: số người cần phỏng vấn, rồi bảng ba cột Dimension, Aim và Why. Mỗi dòng nói nhóm người nào, cần bao nhiêu, và vì sao cần nhóm đó.
    4. Cột Why nối với research question (ví dụ RQ2, RQ7). Nhóm người nào không nối với câu nào thì không cần tuyển.
    5. Dòng cuối là một quy tắc tuyển chọn: không tuyển người phụ thuộc vào mình.
  - AI soạn nháp bảng này từ research question, còn chúng ta quyết nhóm người và số lượng.

  > Trong project của chúng ta, mỗi nhóm người tham gia nối với research question nào?
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; nhãn nhỏ ở góc dưới; chữ trong ảnh giữ nguyên. Ảnh: assets/research-plan-example.png.

---

### IMAGE · Interview script example
- Kicker: Ví dụ về interview script
- Title: None (ảnh gần full bleed, nhãn nhỏ ở góc dưới)
- On-slide:
  - Hình: Interview script của cùng project mentor: lời mở, ghi chú cho moderator, phần A và B với câu hỏi và probe
  - Nhãn: Ví dụ interview script
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là ví dụ cho bước thứ ba: một interview script của cùng project mentor. Chúng ta đọc cách script được tổ chức, không đọc từng câu.
  - Chúng ta đọc script theo thứ tự:
    1. Phần Opening: lời mở được viết sẵn từng chữ. Có lời cảm ơn, hỏi cách xưng hô, nói rõ thời lượng, nói mình không đánh giá người tham gia, họ có thể bỏ qua câu hỏi, rồi mới xin phép ghi âm.
    2. Ngay dưới lời mở là ghi chú cho moderator: chỉ bắt đầu ghi âm sau khi nghe một lời đồng ý rõ ràng, và đọc mã người tham gia thay vì tên.
    3. Các phần A, B có tiêu đề và thời lượng, nên moderator biết mình đang ở đâu và còn bao lâu.
    4. Mỗi phần có câu hỏi mở và các dòng Probe để hỏi sâu khi người tham gia nói chưa đủ. Câu hỏi có hai nhánh cho người đã và chưa mentor.
    5. Dấu sao đánh dấu câu quan trọng nhất, để nếu hết giờ thì vẫn hỏi câu đó.
  - AI soạn nháp script theo cấu trúc này, còn chúng ta cắt câu dẫn dắt, chạy thử và giữ vai moderator.

  > Câu nào trong script của chúng ta nên có dấu sao?
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; nhãn nhỏ ở góc dưới. Ảnh: assets/interview-script-example.png.

---

### MILESTONE · Discussion: Đưa gì cho AI
- Title: Đưa gì cho AI?
- On-slide:
  - Sub: Phỏng vấn user xong rồi, chúng ta sẽ đưa cho AI những gì?
- Kiểu thảo luận: Câu hỏi mở
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Giả sử chúng ta đã phỏng vấn user xong.
  - Phỏng vấn user xong rồi, chúng ta sẽ đưa cho AI những gì? Bạn gõ vào chat hoặc bật mic.
  - Câu trả lời hay gặp:
    - Recording hoặc transcript.
    - Ghi chú trong buổi phỏng vấn.
    - Research question và interview guide, để AI biết chúng ta đang tìm gì.
  - Chúng ta xem buổi phỏng vấn cho ra những gì ở slide tiếp theo: recording và transcript.
- 🎨 Visual hint: Nền tím như slide Activity; line-art trắng hai người đang trò chuyện, hai bong bóng có ký hiệu theo nội dung; tiêu đề lớn và một câu căn giữa.

---

### DIAGRAM · Recording and transcript
- Kicker: Outcome
- Title: Recording và *transcript*
- On-slide:
  - Nguyên liệu của mọi bước sau, và không chỉ cho phỏng vấn user
  - Ba dải từ context cao xuống thấp, bốn cột: Mức, Cuộc họp, Cho ta context gì, Với AI
  - Cao | Thông báo của lãnh đạo, all-hands | Vì sao làm: vision, mission, ưu tiên | AI đọc để biết mục tiêu đứng sau scope và principles
  - Giữa | Họp business, họp với PO | Làm gì: quyết định, ràng buộc, người chịu trách nhiệm | AI trích quyết định và việc cần làm, kèm người và hạn
  - Thấp | Daily meeting, user interview, user testing | Thực tế ra sao: người thật nói và làm gì | AI trích quote để làm evidence
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta đã có research plan và script để chạy với user. Vậy output của các session đó sẽ là gì? Câu trả lời là recording và transcript. Và cách ghi lại này dùng được rộng hơn phỏng vấn user.
  - Chúng ta đọc slide từ trên xuống, từ context cao đến thấp:
    1. Thông báo của lãnh đạo, all-hands: cho chúng ta biết vì sao team làm việc này, qua vision, mission và ưu tiên. AI đọc transcript để biết mục tiêu đứng sau scope và principles.
    2. Họp business, họp với PO: cho chúng ta biết làm gì, qua quyết định, ràng buộc và người chịu trách nhiệm. AI trích quyết định và việc cần làm, kèm người và hạn.
    3. Daily meeting, user interview và user testing: cho chúng ta biết thực tế ra sao. AI trích quote để làm evidence.
  - Cột “Với AI” là suy luận của khoá, chưa đo.
  - Vì sao ghi lại, thay vì chỉ ghi chép:
    - Recording giữ nguyên lời người nói. Ghi chép chỉ giữ phần chúng ta nhớ, và quote thật là nền cho evidence note ở bước sau.
    - Moderator tập trung nghe. Cách phổ biến là vừa ghi âm, vừa ghi ngắn các mốc quan trọng kèm thời điểm để tìm lại.
    - Transcript cần cấu trúc mới dùng lại được. Một thư mục transcript chưa phải bộ nhớ của team, nên mỗi bản cần ngày, nguồn, quyết định và người chịu trách nhiệm.
  - Giới hạn: AI phiên âm vẫn sai, nhất là khi nhiều người nói chồng, giọng nặng hoặc có thuật ngữ, và có thể gán lời cho nhầm người. Vì vậy phần Ingest có bước AI làm sạch rồi kiểm bằng chương trình. Về pháp lý, nhiều nơi chỉ cần một bên đồng ý nhưng có nơi cần tất cả mọi người, và tính năng nhận diện giọng có thể thu dữ liệu sinh trắc. Nguyên tắc của lớp là xin đồng ý rõ ràng trước khi ghi, như lời mở trong script mẫu. Đây là thông tin chung, không phải tư vấn pháp lý.

  > Cuộc họp nào trong tuần này của chúng ta đang không được ghi lại, dù chứa một quyết định?
- 🎨 Visual hint: SCHEMATIC. Ba dải ngang, mỗi dải có hình line-art nhỏ (loa, bàn họp, hai bong bóng thoại) và nhãn mức Cao, Giữa, Thấp; hiện từng dải theo click.
- Nguồn: hướng dẫn của người làm nghề (Product Talk, 18F, Harvard user research guide), blog của hãng bán công cụ phiên âm (Rev, GoTranscript, Granola, Tana) và ghi chú của hãng luật (Littler, Proskauer, Bloomberg Law). Chưa có nghiên cứu chính thức; ý truyền vision, mission từ cấp cao xuống là suy luận của khoá `[to confirm]`

---

### IMAGE · Recording and transcript example
- Kicker: Ví dụ
- Title: Recording và *transcript* trông thế nào
- On-slide:
  - Trái, Recording: file audio và video (`../assets/example-recording-folder.png`, đã che tên học viên)
  - Phải, Transcript: file markdown có ngày và nguồn (`../assets/example-transcript.png`, đã ẩn danh)
- Ví dụ: có (hình)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là ví dụ thật từ các buổi mentoring, đã che tên học viên.
  - Bên trái là thứ chúng ta có ngay sau buổi: một folder gồm file audio và file video.
  - Bên phải là transcript đã lưu thành file markdown. Đầu file ghi tiêu đề, buổi, ngày và nguồn. Phần ghi chú nói rõ chữ nào máy nghe nhầm và nhãn người nói đã được gộp lại thế nào. Các buổi nằm chung một folder transcripts, đặt tên theo số buổi và ngày.

  > Transcript của chúng ta đang nằm ở đâu, và sáu tháng sau có tìm lại được không?
- 🎨 Visual hint: IMAGE. Ảnh folder ghi hình bên trái, ảnh transcript lớn hơn bên phải; mỗi click hiện một ảnh.

---

### NUMBERED · Data rules before AI
- Kicker: Trước khi đưa cho AI
- Title: Quy tắc *dữ liệu* người dùng
- On-slide:
  - 01 · Participant đã đồng ý gì, gồm cả việc dùng AI để xử lý dữ liệu của họ?
  - 02 · Đã ẩn danh trên máy chưa? Đổi tên thành P1, P2 trước khi đưa cho AI
  - 03 · Bản gốc có tên thật để ở đâu? Mặc định: ngoài folder của project, AI chỉ thấy bản đã gắn P1, P2. Muốn để trong folder: chỉ khi công ty cho phép xử lý dữ liệu chưa ẩn danh
  - Quy tắc: dùng đúng công cụ AI đã chốt ở Lesson 1; không biết câu nào thì hỏi lead trước
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói recording và transcript là nguyên liệu của mọi bước sau. Sau phỏng vấn, chúng ta rất muốn dán chúng cho AI tóm tắt ngay.
  - Slide này trả lời: trước khi làm vậy, chúng ta cần hỏi gì? Công cụ AI và điều khoản của nó, chúng ta đã chốt ở Lesson 1: công cụ được công ty duyệt, và đã hỏi IT dữ liệu lưu ở đâu, lưu bao lâu, có dùng để huấn luyện không. Ở đây chúng ta dùng đúng công cụ đó, và chỉ hỏi ba câu về chính dữ liệu phỏng vấn:
    1. Participant đã đồng ý gì, kể cả việc dùng AI để xử lý? Nếu lúc xin phép chúng ta chưa nói đến AI thì dừng ở đây.
    2. Đã ẩn danh trên máy chưa? Chúng ta đổi tên thành participant code như P1, P2 ngay trên máy, trước khi đưa cho AI. Tên, số điện thoại và địa chỉ không đi vào AI.
    3. Bản gốc có tên thật để ở đâu? Mặc định là ngoài folder của project, tức ngoài vùng AI đọc được, và AI chỉ thấy bản đã gắn P1, P2. Chúng ta chỉ để bản gốc trong root folder của project khi công ty cho phép công cụ xử lý dữ liệu chưa ẩn danh, vì công cụ AI coding và agent đọc toàn bộ folder đó. Chưa chắc thì để ngoài.
  - Đi kèm là một quy tắc: chúng ta tự ẩn danh trên máy, không nhờ AI làm giúp, vì như vậy dữ liệu gốc đã đi qua AI.
  - Tuy nhiên, bỏ tên là chưa đủ. Câu "giám đốc sản phẩm ở Cần Thơ vừa chuyển nghề" không có tên, nhưng người trong ngành vẫn nhận ra đó là ai, nên chúng ta bỏ hoặc nói chung hơn những chi tiết như vậy. Nếu thay "chị Lan" bằng [NAME] thì chúng ta che được tên nhưng không còn phân biệt được các participant, còn dùng P3 thì vẫn phân biệt được. P3 vẫn là dữ liệu cá nhân, vì còn bảng đối chiếu P3 = Lan, nên bảng đó phải nằm ngoài folder của công cụ AI.
  - Nếu không biết câu trả lời cho câu nào, chúng ta hỏi lead hoặc người phụ trách dữ liệu trước. Đây là thói quen làm việc chứ không phải tư vấn pháp lý, và chính sách công ty luôn đi trước.

  > Trong ba câu này, câu nào chúng ta chưa biết đáp án ở công ty chúng ta?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink. Nền đen, chữ trắng, card trắng.

---

### COMPARE · AI drafts, you check
- Kicker: AI trong bước này
- Title: AI soạn nháp, *bạn kiểm chứng*
- On-slide:
  - Assumption: AI tìm giả định ẩn và hỏi ngược "dựa vào file nào?"; bạn chấm importance và evidence, chọn 3 giả định; cẩn thận AI gọi kiến thức chung là "đã có bằng chứng"
  - Research question: AI hỏi "quyết định nào đổi nếu biết câu trả lời?"; bạn viết câu này phục vụ quyết định nào
  - Interview question: AI soạn nháp guide và nhánh follow-up; bạn bỏ câu dẫn dắt, chạy thử với một người thật
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Ở cả ba bước vừa học, AI đều giúp được một phần, nhưng vẫn có những việc chúng ta cần tự làm.
  - Chúng ta xem theo ba cột:
    - Với assumption, AI tìm những giả định mà brief đang ngầm tin và hỏi lại bằng chứng ở đâu. Còn chúng ta đánh giá mức quan trọng và chọn ra ba giả định.
    - Với research question, AI hỏi “quyết định nào sẽ thay đổi nếu biết câu trả lời?” và chỉ ra những câu chỉ trả lời được có hoặc không. Chúng ta là người ghi rõ câu hỏi này phục vụ quyết định nào.
    - Với interview question, AI soạn nháp guide và các nhánh follow-up. Chúng ta bỏ những câu dẫn dắt và chạy thử với một người thật.
  - Có hai nguyên tắc áp dụng cho cả ba bước. Thứ nhất, AI dễ trả lời theo cách chúng ta hỏi, vì vậy nên nhờ nó phản biện thay vì hỏi “đúng không?”. Thứ hai, chúng ta chỉ cho AI dùng những tài liệu chúng ta đã đưa, chỗ nào thiếu thì ghi unknown, vì nó rất dễ bịa ra chi tiết nghe hợp lý.
  - Tất nhiên, bằng chứng riêng cho ba bước này còn mỏng. Điều chúng ta đã biết là AI soạn câu hỏi rõ ràng, nhưng hay bỏ sót những bias khó nhận ra và yếu ở bước thử với người thật. Vì vậy hai việc đó luôn thuộc về chúng ta.

  > Trong ba bước này, chúng ta muốn tự làm hoàn toàn bước nào, và vì sao?
- 🎨 Visual hint: SCHEMATIC. Hai cột; cột trái trơn, cột phải nền ink với chữ trắng.

---


## 6. Ingest data

---

### SECTION DIVIDER · Ingest data
- Num: 05
- Kicker: Phần năm
- Title: Ingest\n*data*
- On-slide:
  - Sub: Từ recording đến transcript đã được clean up
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta sang phần Ingest data, đi từ recording đến transcript sạch.
  - Phần này gồm bốn việc theo đúng thứ tự: phiên âm, ẩn danh trên máy, AI làm sạch, rồi kiểm tra bằng chương trình.
  - Đầu ra là một file transcript sạch cho mỗi buổi phỏng vấn, có mã và số lượt. Còn việc viết evidence note và rút insight từ các file này thuộc về Lesson 3.
  - Đây cũng là lần đầu chúng ta áp dụng quy tắc ở buổi 1: bản gốc không bị sửa, mỗi nguồn một mã, và lời người nói được giữ nguyên văn.

  > Trước buổi practice trên lớp, chúng ta sẽ có bao nhiêu transcript?
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### PROCESS · Four ingest steps
- Kicker: Ingest data
- Title: Bốn bước, đúng thứ tự
- On-slide:
  - Recording (Approved tool): Bản gốc có tên thật
  - Anonymize (You): Bản P1, P2, chưa qua AI
  - Clean up (AI): Bản sạch có số lượt
  - Review (Script): Danh sách đạt, không đạt
  - Bản gốc có tên thật **ở ngoài vùng AI đọc**. AI chỉ thấy từ bước 3, và chỉ thấy bản đã ẩn danh.
  - Nếu AI gọt một câu cho gọn, lời người nói đã bị đổi trước khi chúng ta trích nó.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước mở phần Ingest data. Slide này trả lời bốn việc đi theo thứ tự nào, và vì sao lại theo thứ tự đó.
  - Bốn bước gồm:
    - Phiên âm bằng công cụ phiên âm mà công ty cho phép. Kết quả là bản gốc có tên thật, nằm ngoài vùng AI đọc.
    - Ẩn danh trên máy, chúng ta tự làm bằng find and replace rồi đọc lại. Kết quả là bản P1, P2 chưa qua AI.
    - Làm sạch, AI bỏ chữ đệm đã khai báo, sửa dấu câu, tách lượt và đánh số. Kết quả là bản sạch.
    - Kiểm tra, chương trình so bản sạch với bản đã ẩn danh.
  - Vì sao ẩn danh phải đứng trước? Như đã nói ở phần dữ liệu, chúng ta không nhờ AI ẩn danh giúp, vì như vậy dữ liệu gốc đã đi qua AI. Nếu công ty chúng ta có công cụ được duyệt để xử lý dữ liệu chưa ẩn danh thì chúng ta làm theo quy định công ty, còn mặc định của khoá là ẩn danh trên máy trước.
  - Vì sao cần bước kiểm tra? Làm sạch là việc nhỏ nên chúng ta dễ bỏ qua phần kiểm tra. Nhưng nếu AI gọt một câu cho gọn, lời người nói đã bị đổi trước khi chúng ta trích nó ở Lesson 3.

  > Trong quy trình hiện tại, chúng ta đưa recording hoặc transcript cho AI ở bước nào, và lúc đó đã ẩn danh chưa?
- 🎨 Visual hint: SCHEMATIC. Bốn card nối nhau bằng mũi tên; hai câu chốt bên dưới.

---

### COMPARE · What AI may change
- Kicker: Ingest data
- Title: AI được đổi gì, không được đổi gì
- On-slide:
  - Được đổi: bỏ chữ đệm đã khai báo trước (um, uh và chữ đệm tiếng Việt tương ứng); sửa dấu câu và chữ hoa; tách lượt, gắn người nói và số lượt
  - Không được đổi: thêm, bớt hoặc đổi chữ nào khác; gộp hay cắt ý, diễn giải lại câu cho gọn; chỗ nghi nghe sai thì đánh dấu [?], chúng ta nghe lại recording và quyết
  - Potential skill: gói hai quy tắc này thành skill làm sạch transcript, viết một lần, dùng cho mọi buổi phỏng vấn
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói về thứ tự. Slide này trả lời: khi AI làm sạch, nó được chạm vào những gì?
  - Chúng ta xem hai cột:
    - Được đổi gồm chữ đệm mà chúng ta khai báo trước, dấu câu, chữ hoa, cách tách lượt và số lượt.
    - Không được đổi là mọi chữ khác. Gộp hai ý, cắt bớt cho gọn hay sửa ngữ pháp của lời nói đều là đổi dữ liệu.
  - Ví dụ, participant nói “I did not think about whether I would be at my desk”. Nếu AI “làm cho gọn” thành “I didn’t think about being at my desk” thì câu đó đã khác lời họ nói. Lesson 3 trích quote từ chính bản sạch này, nên khi đó quote chỉ còn nguyên văn so với bản đã gọt.
  - Công cụ phiên âm có thể nghe nhầm tên riêng, từ chuyên ngành hoặc từ tiếng Anh xen trong câu tiếng Việt. Gặp những chỗ đó, AI không tự sửa mà đánh dấu [?]. Chúng ta nghe lại recording, sửa ở bản đã ẩn danh trước, rồi sửa đúng chỗ đó ở bản sạch.
  - Làm sạch cũng không gắn chủ đề và không tóm tắt. Gắn chủ đề là đã bắt đầu tổng hợp, nên chúng ta để việc đó cho Lesson 3.
  - Làm sạch lặp lại ở mọi buổi phỏng vấn, nên việc này hợp để gói thành skill, như chúng ta đã học ở Lesson 1: làm tay vài lần, ghi lại bước nào chạy tốt, rồi viết thành một file skill. Skill này gồm danh sách chữ đệm đã khai báo, hai cột được đổi và không được đổi, và quy tắc đánh dấu [?]. Chúng ta viết một lần, lần sau chỉ gọi lại.

  > Trong transcript của chúng ta, câu nào AI dễ muốn gọt nhất?
- 🎨 Visual hint: TWO CARDS. Hai line-art feature card Được đổi và Không được đổi, cùng nền trắng, hình line-art đen, bullet bên dưới; một dòng potential skill dưới tiêu đề.

---

### IMAGE · Transcript before and after cleaning
- Kicker: Ví dụ
- Title: Transcript trước và sau *khi làm sạch*
- On-slide:
  - Trái, Trước: đã ẩn danh, chưa làm sạch. Lượt 01 đến 04 của `assets/starter-files/course-case/transcript-before-clean/I01-before-clean.txt`, timestamp và chữ đệm gạch ngang
  - Phải, Sau: bản sạch có số lượt. Lượt 01 đến 04 của `assets/starter-files/course-case/raw/I01.txt`
  - Cuối slide: Dữ liệu mẫu hư cấu. Chỉ timestamp và chữ đệm được bỏ, lời người nói giữ nguyên.
- Ví dụ: có (trên slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói AI được đổi gì và không được đổi gì. Slide này cho thấy đúng bốn lượt đầu của một buổi phỏng vấn, trước và sau khi làm sạch. Đây là dữ liệu mẫu hư cấu của khoá, về app giao đồ ăn.
  - Bên trái là bản đã ẩn danh trên máy, xuất từ công cụ phiên âm. Mỗi lượt còn timestamp và chữ đệm, người tham gia đã mang tên P1.
  - Bên phải là bản sạch. Timestamp được thay bằng số lượt, chữ đệm Um và Uh đã bỏ, chữ đứng sau được viết hoa lại. Mọi chữ còn lại giữ nguyên.
  - Số lượt là thứ chúng ta dùng ở Lesson 3 để chỉ đúng chỗ một quote được lấy ra.

  > So hai bên, có chữ nào bị đổi ngoài chữ đệm không?
- 🎨 Visual hint: SPLIT. Hai khung chữ mono đặt cạnh nhau; mỗi click hiện một khung, click cuối hiện dòng chốt.

---

### SPLIT · Prompt to clean a transcript
- Kicker: Ingest data
- Title: Prompt để làm sạch transcript
- On-slide:
  - Prompt mẫu: Đây là transcript I01 đã ẩn danh. Làm sạch theo quy tắc: bỏ các chữ đệm sau: um, uh; sửa dấu câu và chữ hoa; mỗi lượt một dòng, dạng 01 P1: ...; không thêm, bớt hoặc đổi chữ nào khác; chỗ nghi nghe sai đánh dấu [?], đừng sửa.
  - Danh sách chữ đệm đóng: AI chỉ bỏ chữ trong danh sách.
  - Mỗi lượt một dòng, có số: Lesson 3 trích quote theo số lượt.
  - [?] thay vì tự sửa: chúng ta nghe lại recording.
  - Chạy trên một transcript của bạn, chạy chương trình kiểm, sửa prompt đến khi không còn lượt không đạt, rồi nhờ công cụ AI **tạo skill**.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói AI được chạm vào những gì. Slide này trả lời: chúng ta viết prompt thế nào để AI làm đúng phần đó?
  - Prompt trên slide dành cho một buổi phỏng vấn. Chúng ta dán prompt kèm transcript đã ẩn danh và danh sách chữ đệm. Có ba điều cần quyết rõ:
    - Danh sách chữ đệm là danh sách đóng, AI chỉ bỏ những chữ trong đó và không tự đoán chữ nào là thừa.
    - Mỗi lượt nằm trên một dòng có số, vì Lesson 3 trích quote bằng mã transcript và số lượt.
    - Chỗ nghi nghe sai thì AI đánh dấu [?] thay vì tự sửa, rồi chúng ta nghe lại recording.
  - Chúng ta chạy trước rồi mới đóng gói. Đầu tiên chạy prompt trên một transcript, chạy chương trình kiểm tra, và sửa prompt cho tới khi không còn lượt không đạt. Sau đó mới nhờ công cụ AI tạo thành skill, ví dụ đặt tên là clean-transcript. Skill hợp với việc lặp lại như ingest, vì nó chỉ được nạp khi cần. Nếu công cụ không có skill, chúng ta lưu prompt thành file để dán lại.

  > Danh sách chữ đệm của chúng ta gồm những chữ nào, cả tiếng Việt và tiếng Anh?
- 🎨 Visual hint: SPLIT. Trái: khung chứa prompt mẫu; phải: ba ý; một câu chốt bên dưới.

---

### COMPARE · The check program
- Kicker: Ingest data
- Title: Chương trình so hai bản
- On-slide:
  - Version đã ẩn danh và Version đã được clean up, so từng lượt
  - Nhờ công cụ AI coding viết script từ instruction, kèm danh sách chữ đệm và danh sách tên
  - Chương trình báo gì? Lượt 02 Đạt; Lượt 04 Đạt; Lượt 08 Không đạt: chữ bị đổi; Lượt 11 Không đạt: còn tên Lan
  - Chứng minh: AI không đổi chữ nào ngoài chữ đệm đã khai báo; không còn tên trong danh sách
  - Chưa chứng minh: đã hết thông tin định danh gián tiếp; bản phiên âm khớp recording
- Trạng thái: đã xoá trên deck, giữ lại ở đây để tham khảo
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói về cách viết prompt. Slide này trả lời: làm sao biết AI không đổi lời người nói?
  - Câu chuyện của slide đi theo bốn nhịp: so sánh cái gì, ai làm việc so sánh, kết quả trông thế nào, và kết quả đó nói được gì.
  - Hai khối trên cùng là hai bản của cùng một buổi phỏng vấn: bản đã ẩn danh trước khi qua AI, và bản AI vừa làm sạch. Mũi tên “so từng lượt” là việc của chương trình.
  - Chúng ta nhờ công cụ AI coding viết một script nhỏ theo instruction trong check-clean-instruction.md, kèm danh sách chữ đệm đã khai báo và danh sách tên cần chắc chắn đã bị xoá, rồi chạy nó. Script ghép từng lượt của bản sạch với dòng tương ứng của bản đã ẩn danh và kiểm tra: số lượt tăng đều, người nói giống nhau, dãy chữ giống hệt sau khi bỏ khác biệt về dấu câu, chữ hoa, khoảng trắng và chữ đệm đã khai báo, không còn [?], và không còn tên nào trong danh sách.
  - Kết quả là danh sách từng lượt, như card “Chương trình báo gì?”. Trong ví dụ, lượt 08 không đạt vì chữ bị đổi, kiểu “I did not” thành “I didn’t” như ở slide trước, và lượt 11 không đạt vì còn tên Lan. Lượt không đạt thì chúng ta mở hai bản ở đúng lượt đó, sửa, rồi chạy lại cho tới khi không còn lượt nào không đạt.
  - Đây là phép so khớp chuỗi do chương trình làm, không phải một AI khác đánh giá. Lý do là một AI duyệt giúp có thể bỏ qua chỗ bị đổi theo đúng cách mà AI đầu tiên đã đổi nó. Đây là suy luận, không phải kết quả đo.
  - Script tham chiếu có mười test và đạt trên bản mẫu I01 (16 lượt). Chúng ta chưa thử với một công cụ AI tự viết script từ instruction.
  - Phép kiểm tra này không thay được việc của chúng ta. Chúng ta vẫn đọc lại bản ẩn danh để tìm thông tin định danh gián tiếp như nơi làm, chức danh, chi tiết hiếm, và nghe lại recording ở những câu sẽ trích.
  - Bản sạch đã qua kiểm là thứ chúng ta đưa vào hub, và Lesson 3 bắt đầu từ đó.

  > Trong transcript của chúng ta, ngoài tên riêng thì chi tiết nào có thể làm lộ người tham gia?
- 🎨 Visual hint: SCHEMATIC. Hàng trên: hai card transcript nối bằng mũi tên; hàng dưới: card kết quả và card chứng minh.

---


### IMAGE · Check program output
- Kicker: Ingest data
- Title: Chương trình *kiểm tra*
- On-slide:
  - Trái, Bản sạch đúng: kết quả chạy `learning/tooling/hub_quote_check/check_clean.py` trên mẫu I01, lượt 01 đến 06 và dòng gộp 07 đến 16, đều OK
  - Phải, Sau khi cố ý sửa một câu ở lượt 04: lượt 04 báo `NOT OK turn 04: words differ at word 15: draft 'did not think', clean 'didn't think about'`
  - Cuối slide: Câu đã sửa để thử: “I did not think about whether I would be at my desk.” thành “I didn’t think about being at my desk.”
- Ví dụ: có (trên slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Làm sạch xong, chúng ta cho một chương trình so từng lượt của bản sạch với bản đã ẩn danh. Slide này cho thấy kết quả thật khi chạy trên buổi phỏng vấn mẫu I01, dữ liệu hư cấu của khoá.
  - Bên trái là bản sạch đúng: cả 16 lượt đều OK.
  - Bên phải là cùng bản đó sau khi chúng ta cố ý sửa một câu ở lượt 04 cho gọn. Chương trình báo NOT OK, chỉ ra lượt nào, chữ thứ mấy và hai bên khác nhau ra sao. 15 lượt còn lại vẫn OK.
  - Gặp một dòng NOT OK, chúng ta mở đúng lượt đó, so với bản đã ẩn danh rồi sửa. Cả 16 lượt OK cũng chưa chứng minh bản phiên âm khớp recording, nên chỗ nghi ngờ vẫn phải nghe lại.

  > Một câu bị gọt như vậy, đọc bằng mắt chúng ta có nhận ra không?
- 🎨 Visual hint: SPLIT. Hai khung chữ mono; dòng NOT OK tô purple; mỗi click hiện một khung, click cuối hiện câu đã sửa.

---

## 7. Hub, Q&A, practice and close

---

### DIAGRAM · The hub
- Kicker: Tổng quan
- Title: Những gì vào *hub*
- On-slide:
  - Năm thứ bạn mang ra khỏi buổi này.
  - 01 · Principles: bộ nguyên tắc design và business
  - 02 · Scope: business question, outcome và metric
  - 03 · Assumption map: giả định hàng đầu cần tìm hiểu
  - 04 · Research questions: mỗi câu gắn một giả định
  - 05 · Transcript sạch: đã ẩn danh, có mã và số lượt
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là năm thứ chúng ta mang từ buổi 2 vào hub, và chúng là đầu vào của chuỗi việc ở nhà:
    - Principles là bộ nguyên tắc design và business, viết trước khi AI chạy.
    - Scope gồm business question, outcome, metric và agreement status.
    - Assumption map gồm ba giả định hàng đầu và mức bằng chứng của chúng.
    - Research questions là các câu hỏi điều tra được, mỗi câu gắn với một giả định và một quyết định.
    - Transcript sạch là mỗi buổi phỏng vấn một file đã ẩn danh, có mã I01 và số lượt, kèm kết quả kiểm tra cho thấy bản sạch không còn lượt không đạt.
  - Mỗi file đều có nguồn hoặc nhãn “chưa có nguồn”. Điều gì chưa kiểm chứng thì chúng ta ghi rõ, để người sau không coi giả định là sự thật.
  - Hub mặc định là private và nằm trong case folder. Xuất bản lên GitHub là tuỳ chọn.
  - Lesson 3 bắt đầu từ các file này, và phần đi từ transcript sạch đến evidence notes và insight (synthesis) sẽ học ở đó.
  - Hỏi: hub nằm ở đâu? Hub nằm trong case folder của chúng ta, mặc định là private.

  > Trước Lesson 3, chúng ta muốn file nào đầy đủ nhất?
- 🎨 Visual hint: SCHEMATIC. Năm card cùng chiều ngang và cùng kiểu, không card nào được nhấn.

---

### MILESTONE · Quick check cuối buổi
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước phần Q&A, chúng ta ôn lại cả buổi bằng một câu hỏi. Quiz này cũng không chấm điểm.
  - Mỗi người gõ đáp án vào chat.
- 🎨 Visual hint: Nền tím; line-art trắng hai người đang trò chuyện phía trên tiêu đề.

---

### NUMBERED · Quick check Discover
- Kicker: Quick check
- Title: Trong Discover, việc nào *nên giao cho AI?*
- On-slide:
  - A · Tìm assumption trong tài liệu, có kèm quote
  - B · Đóng vai user khi bạn chưa interview được ai
  - C · Làm sạch transcript đã ẩn danh
  - D · Đoán business constraints khi không có tài liệu
  - E · Check xem một assumption đã có evidence trong hub chưa
  - Hiện sau một click: Đáp án A, C, E. AI chỉ làm tốt khi có tài liệu bạn đưa vào. Muốn hiểu user thì bạn vẫn phải hỏi người thật.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đáp án hiện ở lần click kế tiếp, đó là A, C và E.
    - A, C và E đều làm trên tài liệu chúng ta đưa vào, nên chúng ta mở nguồn ra kiểm tra lại được.
    - B sai vì câu AI trả lời khi đóng vai user không phải evidence.
    - D sai vì khi không có tài liệu, AI sẽ lấp chỗ trống bằng những câu nghe có vẻ hợp lý.

  > Trong Discover, chúng ta nên giao cho AI những việc nào? Câu này có hơn một đáp án đúng, nên mỗi người gõ các chữ cái vào chat.
- 🎨 Visual hint: TYPOGRAPHIC. Năm lựa chọn chữ cái tím, ngăn bằng đường kẻ mảnh; khung đáp án ở dưới hiện sau một click.

---

### Q&A · Q&A
- Title: Q&A
- On-slide:
  - Bạn muốn hỏi về: Break the brief · Phỏng vấn user thật
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta có năm phút cho phần này. Hai slide tiếp theo là practice và takeaway.
  - Câu hỏi được gom theo hai nhóm trên slide, là Break the brief và phỏng vấn user thật. Với những câu quá riêng, chúng ta hẹn ở buổi practice trên lớp.
  - Nếu lớp im lặng, chúng ta có thể gợi hai câu hay gặp:
    - Không gặp được business thì scope viết thế nào? Chúng ta ghi mọi outcome và metric là assumed, và nêu người cần xác nhận.
    - Chưa tiếp cận được user thật thì sao? Chúng ta dùng project mẫu app giao đồ ăn, và tập phỏng vấn theo cặp ở buổi practice.
  - Chuỗi việc ở nhà mới là nơi bắt tay vào làm, còn buổi này giúp chúng ta biết cần làm gì.

  > Trước khi bắt đầu làm ở nhà, chúng ta muốn hỏi điều gì?
- 🎨 Visual hint: TWO CARDS. Nửa tím chữ trắng với tiêu đề Q&A, và các card chủ đề cần hỏi.

---

### PRACTICE · Understand your users
- Kicker: Practice
- Title: Understand your users
- On-slide:
  - Bốn card, mỗi card có nhãn Homework hoặc In class:
  - Break the brief (Homework): bổ sung tài liệu vào context library; thiết lập principles; quyết định business question và scope; liệt kê assumptions và research questions
  - Chuẩn bị interview (Homework): dùng AI chuẩn bị research plan và interview script; interview user
  - User interview (In class): tiếp tục interview user; capture raw transcripts
  - Ingest data (In class): làm sạch transcript với AI; đóng gói các kỹ năng tiềm năng thành skill
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Practice 2 có hai chỗ làm. Hai việc đầu bạn làm ở nhà, hai việc sau bạn làm trên lớp.
  - Ở nhà, bạn làm Break the brief trước: bổ sung tài liệu, đặt nguyên tắc, chốt business question và scope, rồi liệt kê assumption và research question. Sau đó bạn dùng AI soạn research plan và interview script, rồi sửa lại và bắt đầu phỏng vấn user. Phỏng vấn cần hẹn lịch và xin consent, nên bạn hẹn người ngay hôm nay.
  - Trên lớp, bạn tiếp tục phỏng vấn user và capture raw transcript. Chưa có user thật thì hai bạn vào breakout room phỏng vấn nhau, còn thời gian thì swap sang bạn khác. Bạn cùng lớp chưa chắc là user thật, nên bạn ghi rõ đó là buổi tập.
  - Rồi đến Ingest data. Bạn ẩn danh transcript trước khi đưa cho AI, nhờ AI làm sạch, chạy chương trình kiểm tra, rồi đóng gói cách làm thành skill.
  - Từ transcript sạch đến insight là việc của Lesson 3.

  > Chúng ta sẽ hẹn phỏng vấn ai, và có hẹn được trong tuần này không?
- 🎨 Visual hint: FOUR CARDS. Bốn card viền ink cùng cấp, mỗi card một nhãn pill: Homework (viền ink, nền trắng) hoặc In class (nền purple, chữ trắng), gạch đầu dòng chấm purple.

---

### END · Takeaway
- Kicker: Takeaway
- Title: Đặt chuẩn trước, kiểm tra brief, truy mọi thứ về gốc.
- On-slide:
  - Sign: Winnie Nguyen
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta mang về ba điều: đặt chuẩn trước, kiểm tra brief trước khi nhận, và mọi thứ đều tìm lại được nguồn. Cụ thể, interview question xuất phát từ research question, còn research question xuất phát từ giả định.
  - Ba điều này đi đúng thứ tự của buổi học: nguyên tắc, brief, rồi phỏng vấn.
  - Tiếp theo là chuỗi practice ở nhà, sau đó là buổi practice trên lớp và buổi 3.
  - Nguyên tắc làm việc của chúng ta là AI soạn nháp, còn designer kiểm tra rồi quyết định.
- 🎨 Visual hint: TYPOGRAPHIC. Nền paper-deeper, câu takeaway lớn, chữ ký ở cuối.

---


## Appendix. Outside the 90 minutes

---

### SECTION DIVIDER · Appendix
- Num: A
- Kicker: Phụ lục
- Title: Appendix
- On-slide:
  - Sub: Ngoài 90 phút của buổi học
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là phần phụ lục, nằm ngoài 90 phút của buổi học. Chúng ta dùng khi còn thời gian hoặc khi lớp hỏi thêm.
  - Phụ lục có ba chủ đề:
    - Competitor analysis, gồm method và một ví dụ từ case Travel Buddy.
    - Nền tảng phỏng vấn, gồm user interview, research plan, thói quen khi phỏng vấn, avoid và probe, và chạy thử với đồng nghiệp. Phần này dùng khi lớp cần ôn.
    - Method recap của Break the brief, gồm bốn loại assumption, ví dụ đi từ sản phẩm đến assumption, và research question tốt và chưa tốt.
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### NUMBERED · What AI does in Discover (moved from part one)
- Kicker: AI làm được gì ở Discover
- Title: Discover
- On-slide:
  - Sub: AI soạn nháp, bạn kiểm tra
  - Tạo transcript buổi phỏng vấn và usability test
  - Dịch và localise transcript research
  - Tóm tắt một buổi phỏng vấn thành các ý chính
  - Gắn tag đoạn trích theo codebook có sẵn
  - Gom ghi chú thành nhóm affinity bản đầu
  - Tìm lại research cũ của team
  - Soạn nháp interview guide
  - Làm sạch và tóm tắt câu trả lời mở trong survey
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide này trả lời: ở Discover, AI soạn nháp được những việc nào? Bảy việc trên slide đều theo cùng một nhịp, đó là AI soạn nháp trước rồi chúng ta kiểm tra. Ví dụ, AI tóm tắt một buổi phỏng vấn với khách app giao đồ ăn, và chúng ta đối chiếu từng quote với transcript.
  - Ở từng việc, chúng ta kiểm tra như sau:
    - Với transcript, chúng ta kiểm tra lại tên riêng, thuật ngữ và con số.
    - Với bản tóm tắt, chúng ta đối chiếu từng quote với transcript, vì bản tóm tắt hay thêm những chi tiết không có thật.
    - Khi AI tag theo codebook, người xem lại các trường hợp mơ hồ.
    - Khi làm affinity, AI tìm liên hệ về nghĩa, còn chúng ta sắp xếp lại và đặt tên nhóm.
    - Với interview guide, chúng ta loại câu hỏi dẫn dắt và sắp xếp theo mức rủi ro.
    - Với survey, chúng ta lấy mẫu kiểm tra xem có bỏ sót ý kiến thiểu số không.
  - Với việc dịch transcript và tìm lại research cũ của team, chúng ta cũng mở nguồn gốc ra đối chiếu khi AI trích hoặc dịch.
  - AI chưa làm được hai việc: biết điều không có trong tài liệu, vì nó sẽ lấp chỗ trống bằng điều nghe hợp lý, và thay người thật trả lời. Phần lớn danh sách này là ước tính từ catalogue task, chưa phải số đo trên designer Việt Nam.

  > Trong bảy việc này, việc nào chúng ta đang tự làm tay nhiều giờ nhất?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink.

---

### NUMBERED · Competitor analysis
- Kicker: Phụ lục
- Title: Competitor\n*analysis*
- On-slide:
  - What: hai đến bốn đối thủ, trực tiếp và gián tiếp; ghi pattern, không ghi ảnh chụp
  - Why: trả lời một giả định, không liệt kê tính năng; chỉ cho biết họ làm gì, không cho biết vì sao user chọn họ
  - When: sau Research questions, khi cần thêm hypothesis; AI mô tả trước, designer đối chiếu
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là phần phụ lục, ngoài 90 phút của buổi học. Chúng ta dùng khi có thêm thời gian, hoặc khi lớp hỏi về đối thủ.
  - Khi research question đã rõ, việc làm thêm là xem đối thủ đang làm gì để có thêm giả thuyết. Có năm điều cần nắm:
    - Mục đích là trả lời một giả định, không phải liệt kê đối thủ có gì. Mỗi thứ chúng ta ghi lại đều gắn với một giả định mà nó xác nhận hoặc bác bỏ.
    - Chúng ta chọn hai đến bốn đối thủ, trộn trực tiếp và gián tiếp (khác loại sản phẩm nhưng cùng giải quyết một việc cho user), gồm cả đối thủ tốt hơn sản phẩm đang xét.
    - Chúng ta ghi pattern, không ghi ảnh chụp. Pattern có giá trị khi thấy ở nhiều nguồn.
    - AI mô tả trước rồi mới đánh giá, còn designer đối chiếu với ảnh gốc. Trước đó chúng ta quyết phạm vi: một journey và tối đa sáu tiêu chí.
    - Về giới hạn, cách này chỉ cho biết đối thủ làm gì, không cho biết vì sao user chọn họ. Đây là competitive review của chuyên gia, khác với competitive testing cùng user.
  - Kết luận rút ra là giả thuyết để hỏi trong phỏng vấn. Testing sẽ làm sau, khi đã có prototype.

  > Chúng ta đã từng ra quyết định thiết kế chỉ dựa trên đối thủ chưa?
- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When, mỗi cột hai dòng; kicker Định nghĩa, tiêu đề có accent ở dòng 2.

---

### IMAGE · Competitor analysis example
- Kicker: Ví dụ
- Title: Competitor *analysis*
- On-slide:
  - Ảnh bảng đối thủ trong hub Travel Buddy: bảng đối thủ theo vai trò và bảng bằng chứng theo tiêu chí
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói về method. Đây là bảng đối thủ trong hub Travel Buddy, do AI điền rồi designer đối chiếu.
  - Ảnh có hai bảng: bảng đối thủ theo vai trò (trực tiếp hay gián tiếp) và bảng bằng chứng theo tiêu chí. Mỗi ô đều ghi tên file ảnh nguồn.
  - Chúng ta thử tưởng tượng một lỗi hay gặp với app giao đồ ăn: nhờ AI điền bảng so sánh luồng chọn khung giờ giao của ba app từ ảnh chụp. Bảng trả ra rất gọn, nhưng có một ô ghi một tính năng mà ảnh không hề có. Vì bảng gọn tạo cảm giác chắc chắn, designer cần mở ảnh gốc cho hai ba tiêu chí quan trọng nhất và ghi lại tỷ lệ ô sai.
  - Chúng ta có thể dùng lại bộ principles đã viết làm tiêu chí. Kết quả được đưa vào bản phân tích đối thủ, và sau này ghép với điều user nói và làm.
  - Đối thủ cho biết họ làm gì, nhưng không cho biết vì sao user chọn họ. Câu trả lời đó nằm ở người dùng thật. Khi cần biết user nói và làm gì, chúng ta quay lại phần bốn, từ research question đến cuộc phỏng vấn.

  > Trong bảng này, chúng ta sẽ mở ảnh gốc để kiểm tra ô nào đầu tiên?
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

---

---

### NUMBERED · User interview
- Kicker: Định nghĩa
- Title: User\n*interview*
- On-slide:
  - What: cuộc trò chuyện 1:1 về hành vi và niềm tin của người dùng; hỏi về trải nghiệm thật, không hỏi ý kiến
  - Why: giải thích điều analytics không giải thích được; biến assumption thành evidence; cho thấy lý do đằng sau hành vi, không chỉ con số
  - When: sau khi có research question, trước khi thiết kế giải pháp; lặp lại sau mỗi vòng để cập nhật assumption map
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Khi đã có research question, bước tiếp theo là hỏi người thật. Phỏng vấn user là cuộc trò chuyện 1:1 về hành vi và niềm tin của họ.
    - Chúng ta hỏi về trải nghiệm thật, không hỏi ý kiến.
    - Chúng ta có interview guide, nhưng đi theo câu chuyện của người dùng.
    - Mục tiêu là hiểu thực tế của user, không phải để user xác nhận ý tưởng của chúng ta.
  - Analytics cho biết khách bỏ ở bước nào, nhưng chỉ phỏng vấn mới cho biết họ đang nghĩ gì ở bước đó. Khi người phỏng vấn bắt đầu trình bày giải pháp hoặc hỏi “có dùng cái này không?”, buổi đó không còn là user research nữa.
  - Survey được dùng khi chúng ta đã biết cần hỏi gì và cần con số trên nhiều người. Vì vậy survey không thay được phỏng vấn trong việc tìm ra điều chưa biết.

  > Lần gần nhất chúng ta nói chuyện với một người dùng thật là khi nào, và chúng ta đã hỏi gì?
- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When, mỗi cột hai dòng; kicker Định nghĩa, tiêu đề có accent ở dòng 2.

---

### NUMBERED · Research plan
- Kicker: Chuẩn bị
- Title: Research *plan*
- On-slide:
  - 01 · Người dùng là ai? Mô tả theo hành vi và bối cảnh, không chỉ nhân khẩu học
  - 02 · Mục tiêu là gì? Điều cần học để ra quyết định thiết kế, viết thành một câu
  - 03 · Chỉ số đo là gì? Dấu hiệu quan sát hoặc đo được cho biết đã có câu trả lời
  - 04 · Trả lời câu hỏi nào? Research question dẫn dắt buổi phỏng vấn và assumption rủi ro nhất
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi viết câu hỏi, chúng ta cần một research plan dài một trang. Plan này trả lời bốn câu.
    - Người dùng là ai? Chúng ta mô tả theo hành vi và bối cảnh, ví dụ khách đã đặt một đơn và chưa đặt lại, thay vì chỉ ghi tuổi và giới tính.
    - Mục tiêu là gì? Đó là một câu nói rõ điều cần học để ra quyết định thiết kế.
    - Chỉ số đo là gì? Đó là dấu hiệu cho biết chúng ta đã có câu trả lời.
    - Plan trả lời câu hỏi nào? Đó là research question và giả định rủi ro nhất.
  - AI giúp rõ nhất ở khâu chuẩn bị này, ví dụ gợi ý cách diễn đạt mục tiêu, hỏi ngược “điều gì thay đổi nếu biết câu trả lời”, và gợi ý profile cùng câu hỏi lọc. Còn designer quyết định mục tiêu, tuyển người thật và xin phép họ.

  > Nếu phỏng vấn xong mà không đổi được quyết định thiết kế nào, plan của chúng ta đang thiếu phần nào?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink.

---

### IMAGE · A one-page research plan
- Kicker: Ví dụ
- Title: Một trang *research plan*
- On-slide:
  - Ảnh mẫu research plan một trang, sáu mục: project overview, research goals, methods, research questions, tools, recruiting
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là một mẫu research plan dài một trang. Chúng ta dùng nguyên mẫu này làm ví dụ và không cần chép lại.
  - Mẫu có sáu mục, chúng ta đọc theo số:
    - Project overview cho biết dự án này về gì và đang ở giai đoạn nào.
    - Research goals là điều cần đạt trong đợt nghiên cứu này.
    - Methods nói phương pháp nào giúp đạt mục tiêu, và vì sao chọn nó.
    - Research questions là các câu hỏi cần tìm câu trả lời, nối từ assumption ở phần trước.
    - Tools là công cụ cần chuẩn bị.
    - Recruiting ghi ai phụ trách, ngân sách bao nhiêu, tìm người ở đâu và họ nhận được gì.
  - Chúng ta chú ý hai mục dễ bị bỏ quên là Tools và Recruiting. Nếu hỏi sớm hai mục này, lịch phỏng vấn sẽ đỡ bị trễ.

  > Trước khi đi phỏng vấn, chúng ta sẽ hỏi lại product mục nào trong mẫu này?
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

---

### NUMBERED · Interview fundamentals
- Kicker: Trong buổi phỏng vấn
- Title: Interview *fundamentals*
- On-slide:
  - 01 · Hỏi câu mở
  - 02 · Đi theo câu chuyện
  - 03 · Tò mò, không dẫn dắt
  - 04 · Nghe và quan sát
  - Quy tắc vàng: hiểu thế giới của họ, không xác nhận giải pháp của bạn
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide này nói về bốn thói quen của một buổi phỏng vấn tốt, và một quy tắc bao trùm tất cả.
    - Chúng ta hỏi câu mở, vì “kể lại lần gần nhất…” mời được một câu chuyện, còn câu đóng chỉ cho dữ liệu không dùng được.
    - Chúng ta đi theo câu chuyện. Khi user nói điều bất ngờ, chúng ta dừng lại và đi theo, kể cả khi điều đó nằm ngoài script. Script là lưới an toàn, không phải khuôn.
    - Chúng ta giữ sự tò mò như lần đầu, kể cả khi đã nghe năm lần giống nhau.
    - Chúng ta nghe nhiều hơn nói. Nếu người phỏng vấn nói quá khoảng 20% thời gian thì có điều gì đó chưa ổn.
  - Quan sát cũng là một phần của việc nghe. Khi user nói “ổn” nhưng dừng năm giây trước khi bấm, khoảng dừng đó mới là insight.
  - Nếu cả buổi chỉ đi theo đúng thứ tự câu hỏi thì script đã biến thành bảng khảo sát. Chúng ta giữ vai moderator, còn công cụ chỉ giữ cấu trúc.

  > Khi đang phỏng vấn, chúng ta thấy thói quen nào trong bốn thói quen này khó giữ nhất?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink.

---

### COMPARE · Avoid and probe
- Kicker: Kỹ thuật
- Title: Xin câu chuyện, rồi *hỏi sâu*
- On-slide:
  - Trái, Avoid: hành vi giả định, câu đặt sẵn đáp án, câu đóng cho con số
  - Phải, Probe: "Kể mình nghe lần gần nhất bạn đặt đồ ăn."; "Sau đó chuyện gì xảy ra?"; "Vì sao điều đó quan trọng với bạn?"; "Bạn có thể chỉ mình xem bạn đã làm thế nào không?"
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cột trái là ba câu nên tránh, còn cột phải là bốn câu mồi để xin một câu chuyện rồi hỏi sâu.
  - Cả ba câu avoid đều có vấn đề:
    - “Có dùng tính năng đổi khung giờ không?” hỏi về hành vi giả định, và dẫn người trả lời về phía tính năng.
    - “Có thấy bước chọn giờ khó hiểu không?” đặt sẵn đáp án vào miệng họ.
    - “Bao lâu một lần?” là câu đóng, cho chúng ta con số mà không cho lý do.
  - Chuỗi probe đi theo một nhịp: xin một lần cụ thể gần nhất, hỏi chuyện gì xảy ra sau đó, hỏi vì sao điều đó quan trọng, rồi xin họ chỉ cho xem. Đi theo nhịp này, câu trả lời chúng ta nhận được là chuyện thật chứ không phải ý kiến.
  - Lưu ý: các câu trên là ví dụ minh hoạ cho case app giao đồ ăn.

  > Chúng ta hay hỏi câu avoid nào, và có thể viết lại thành câu xin câu chuyện thế nào?
- 🎨 Visual hint: SCHEMATIC. Hai cột; cột trái trơn, cột phải nền ink với chữ trắng.

---

### PROCESS · Pilot with a colleague
- Kicker: Trước khi hẹn người thật
- Title: Chạy thử *với đồng nghiệp*
- On-slide:
  - 01 · AI soạn mười câu từ một research question, kèm nhánh follow-up
  - 02 · Bạn cắt còn năm: bỏ câu lặp ý, sửa câu dẫn dắt
  - 03 · Thử với đồng nghiệp: hỏi thử, nghe lại, sửa trước khi hẹn khách
  - Trước buổi thật: nói rõ ba điều và xin phép (ghi hình, dùng nội bộ, không chia sẻ ra ngoài)
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói AI giúp soạn plan, câu hỏi và script. Slide này trả lời vì sao chúng ta phải chạy thử trước khi hẹn người thật, và nói gì với người tham gia.
  - Có ba bước:
    - AI soạn mười câu từ một research question, kèm các nhánh follow-up dạng “nếu user nói X thì hỏi Y”.
    - Chúng ta cắt còn năm câu, bằng cách bỏ câu lặp ý và đổi những câu đang hướng người trả lời tới đáp án mong muốn.
    - Chúng ta thử với một đồng nghiệp: nghe họ trả lời, ghi lại chỗ họ khựng lại hoặc hiểu sai câu hỏi, rồi sửa guide.
  - Chạy thử là bước bắt buộc vì AI yếu ở khâu thử với người thật. Chúng ta giữ vai moderator, còn công cụ chỉ giữ cấu trúc. Chỉ khi thử xong chúng ta mới hẹn khách thật, vì với khách thật chúng ta chỉ có một lần.
  - Về consent, trước buổi thật chúng ta nói rõ ba điều là ghi hình, dùng nội bộ và không chia sẻ ra ngoài, rồi xin phép. Nếu người tham gia từ chối ghi hình, chúng ta ghi chú tay. Nếu công ty có chính sách riêng thì chúng ta làm theo chính sách đó.

  > Trước buổi phỏng vấn thật, chúng ta có thể chạy thử câu hỏi với ai?
- 🎨 Visual hint: SCHEMATIC. Hàng card nối nhau bằng mũi tên; card cuối tô purple.

---

### NUMBERED · Four assumption types
- Kicker: Định nghĩa
- Title: Bốn loại *assumption*
- On-slide:
  - User: "Khách mới là người đi làm, hay đặt đồ ăn giờ tan ca."
  - Problem: "Khách bỏ đơn vì không đổi được khung giờ giao."
  - Solution: "Cho đổi khung giờ sau khi đặt sẽ giữ khách lại."
  - Business: "Khách chịu trả thêm phí để chọn khung giờ giao."
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước đã nói giả định là gì. Một brief thường trộn nhiều loại giả định, và mỗi loại cần một cách kiểm chứng khác nhau.
    - User là điều chúng ta tin về việc người dùng là ai và họ đang ở bối cảnh nào.
    - Problem là điều chúng ta tin về vấn đề, rằng nó có thật và đủ cấp bách.
    - Solution là điều chúng ta tin về giải pháp, rằng nó sẽ hiệu quả.
    - Business là điều chúng ta tin về thị trường, giá hoặc quy định.
  - Lưu ý: các câu trên slide là ví dụ minh hoạ cho app giao đồ ăn, chưa phải dữ liệu của case. Khi liệt kê giả định cho dự án thật, việc gắn loại cho từng cái giúp chúng ta thấy team đang dồn vào một loại, thường là Solution, và bỏ quên User hay Problem.

  > Trong brief gần nhất, loại giả định nào xuất hiện nhiều nhất, và loại nào bị bỏ quên?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink.

---

### IMAGE · From product to assumption
- Kicker: Ví dụ
- Title: Từ sản phẩm đến *assumption*
- On-slide:
  - Ảnh màn hình sản phẩm Travel Buddy và giả định rút ra từ màn hình đó
  - Hai ô kèm theo: bằng chứng (chưa có dữ liệu) và mức quan trọng (cao)
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là một giả định đi từ màn hình sản phẩm đến công thức, trên case app du lịch Travel Buddy.
  - Chúng ta đọc từ màn hình bên trái sang giả định bên phải. Đầu tiên là một màn hình có thật, từ đó chúng ta nhìn ra điều team đang tin về nó, rồi viết theo công thức. Đây là kiểu giả định về hành vi tin tưởng: khách tin ai hơn.
  - Hai ô nhỏ bên dưới là hai thứ cần ghi kèm mỗi giả định:
    - Bằng chứng cho biết hiện đang có gì. Ở đây chưa có dữ liệu nào cho thấy khách tin tip hơn mô tả.
    - Mức quan trọng cho biết nếu giả định sai thì thiết kế đổ vỡ đến đâu. Ở đây là cao.
  - Chính hai thứ này quyết định giả định nằm ở đâu trên bản đồ giả định. Dấu hiệu trong ví dụ chỉ là gợi ý của khoá, chúng ta thay bằng dấu hiệu mà team thật sự theo dõi được.

  > Trong sản phẩm của chúng ta, màn hình nào đang chứa một niềm tin chưa ai kiểm chứng?
- 🎨 Visual hint: REAL. Một ảnh, gần full bleed; chữ trong ảnh giữ nguyên tiếng Anh.

---

### COMPARE · Weak and strong research questions
- Kicker: Kỹ thuật
- Title: Research question *tốt và chưa tốt*
- On-slide:
  - Trái, Weak: "Người dùng có thích sản phẩm của mình không?"; "Người dùng muốn tính năng nào?"; "Vì sao người dùng không tin chúng ta?"
  - Phải, Strong: "Khoảnh khắc nào trong lần đặt đầu tiên khiến khách không quay lại, và lúc đó họ tin điều gì?"; "Khách xoay xở thế nào khi cần dời khung giờ giao, và điều đó cho thấy nhu cầu nào chưa được đáp ứng?"; "Khách tìm những tín hiệu nào trước khi bấm đặt?"
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Cả ba câu weak đều trượt theo những cách quen thuộc.
    - “Có thích sản phẩm không?” là câu hỏi về sở thích, và chỉ trả lời được có hoặc không.
    - “Muốn tính năng nào?” đang nhờ người dùng làm việc của designer.
    - “Vì sao không tin chúng ta?” đã coi như họ không tin, nên là câu dẫn dắt.
  - Ba câu strong thì hỏi về hành vi và khoảnh khắc cụ thể: họ làm gì, vào lúc nào, và tin điều gì. Vì vậy câu trả lời chúng ta nhận được là chuyện thật, không phải ý kiến.
  - Chúng ta có một phép thử nhanh. Câu này có trả lời được bằng một chữ có hoặc không không? Nó đang nói về sản phẩm thay vì người dùng không? Nó có thiếu một giả định để gắn vào không? Nếu một trong ba câu trả lời là có, chúng ta viết lại.
  - Lưu ý: các câu strong là ví dụ minh hoạ cho case app giao đồ ăn.

  > Hãy chọn một câu weak chúng ta từng viết hoặc từng nghe. Chúng ta sẽ viết lại thành câu strong thế nào?
- 🎨 Visual hint: SCHEMATIC. Hai cột; cột trái trơn, cột phải nền ink với chữ trắng.

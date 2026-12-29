---
title: "Test, Report & Wrap-up"
summary: "Test prototype theo cặp, gộp vào một audit report, sửa đúng layer, handoff và nhìn lại cả khoá."
subtitle: "Test in pairs, merge everything into one report, hand over the UX foundation, and look back at the course"
type: lesson
program: ai-design-workflow
tags: [deliver, validate, usability-testing, handoff, ai-workflow]
level: intermediate
duration: "90 min"
date: 2026-12-13
draft: true
slides: "https://claude.ai/artifact/FfGv8zMrXGUg6PvpdsfE1A"
previous-session: "Audit & Test Plan"
---
Đầu buổi chúng ta chữa bài về nhà của [Lesson 11](../../11-test-with-real-users/materials/test-with-real-users-lesson.md): audit report và test plan. Sau đó bạn học cách gộp kết quả vào một report và sửa đúng layer (mục 1), cách handoff (mục 2), rồi test theo cặp trên lớp ([bài practice](report-handoff-practice.md)). 10 đến 15 phút cuối buổi là wrap-up cả khoá.

> AI soạn bản nháp, bạn kiểm tra rồi quyết định. AI không thay người dùng thật và không chấm severity thay bạn.

## Nội dung buổi học

1. Một report, làm việc với dev và chia sẻ trên hub: gộp finding, chốt severity, sửa đúng layer, soạn ticket, tóm tắt cho stakeholder
2. Handoff và nhìn lại cả khoá: bàn giao UX foundation, và nhìn lại đóng góp của từng tuần

## Sau buổi học, bạn có thể

1. Gộp kết quả test vào audit report, kiểm phần phân tích của AI với ghi chú gốc, và xếp finding theo severity
2. Biến severity thành việc cho dev: sửa ở đúng layer, soạn ticket với AI, và test lại
3. Gom gói handoff, đưa trang Findings lên hub, và nêu mỗi tuần đóng góp gì cho design outcome và business outcome (đóng góp có thể có, chưa phải kết quả đã đo)

---

## 1. One report, working with dev, and sharing on the hub

Mọi thứ đi quanh một file `audit-report.md`, và AI giúp ở ba việc: gộp kết quả test (1.1), soạn ticket cho dev (1.4) và tóm tắt cho stakeholder trên hub (1.5). Severity (1.2) và layer (1.3) là phần bạn quyết định ở giữa.

### 1.1 Kéo kết quả test vào audit report

Bạn không viết báo cáo test riêng. Finding từ test đi vào cùng bảng với finding từ audit, thêm hai cột: **nguồn** (audit, test hoặc cả hai) và **trạng thái**.

1. Đưa AI `audit-report.md` và các finding đã có timestamp từ test.
2. AI khớp từng finding của test với finding của audit theo màn và ID tiêu chí.
3. Finding audit mà test xác nhận: nguồn thành "cả hai", và AI đề xuất nâng severity kèm lý do.
4. Điều test thấy mà audit không thấy: một dòng mới, nguồn "test", kèm timestamp và lời trích nguyên văn.
5. Finding audit mà test không thấy: giữ nguyên, ghi "mẫu test chưa cho thấy". Không xoá, vì test chỉ có 3 đến 5 người.
6. Bạn mở timestamp của mọi dòng đổi, rồi chốt severity.

Ví dụ trong Delivery App: audit ghi F1 "không hiện cut-off" ở mức 3. Hai trong năm participant thanh toán xong rồi hỏi "sao không đổi được giờ", ở P2-08:15 và P4-11:40. AI đề xuất nâng F1 lên 4; bạn xem lại video rồi đồng ý.

Xếp finding theo severity, không theo số người nhắc: một vấn đề chỉ một người gặp nhưng khiến họ bỏ dở task vẫn quan trọng hơn một khó chịu nhỏ năm người cùng nhắc. Mỗi finding đi kèm một dòng nêu mẫu của bạn không cho biết điều gì, và ý kiến trái chiều giữ cùng trang.

### 1.2 Severity thành việc cho dev

*[to confirm]* Bảng này là mặc định của chương trình. Nhóm của bạn có thể có quy tắc riêng.

| Severity | Việc dev làm |
|---|---|
| 4 | Chặn release; sửa trước khi phát hành |
| 3 | Sửa trước khi flow đó ra |
| 2 | Vào backlog; sửa khi chạm đến màn đó |
| 1 | Tuỳ chọn, khi còn thời gian |
| 0 | Bỏ khỏi báo cáo |

Với sản phẩm bị quy định (healthcare, finance), một đề xuất là lỗi accessibility mức A hoặc AA ở flow chính tối thiểu là severity 3, vì có thể là rủi ro pháp lý. Bạn đề xuất cùng PO; dev nêu chi phí sửa.

### 1.3 Sửa ở đúng layer

Dùng lại layer ladder ở Lesson 9 (chỗ sửa, không phải sáu layer audit ở 2.3). Hỏi: lỗi này có sai ở nhiều hơn một màn không?

| Lỗi lặp ở nhiều màn | Sửa ở |
|---|---|
| Màu, cỡ chữ, khoảng cách sai | Token |
| Một component hoạt động sai | Component |
| Điều hướng sai ở mọi màn | Shell |
| Cả loại trang sai bố cục | Template |
| Chỉ một màn hình | Màn hình đó |

```mermaid
flowchart LR
  T["Token<br/>mọi màn"] --> C["Component<br/>mọi chỗ dùng"] --> SH["Shell<br/>mọi loại màn"] --> TP["Template<br/>mọi màn cùng loại"] --> SC["Màn hình<br/>chỉ màn đó"]
```

Chọn bậc rộng nhất mà lỗi còn đúng (đọc từ trái sang phải). Hai cách sai: **fix too low** (sửa từng màn, các bản lệch nhau thêm) và **push too high** (đưa vào hệ thống thứ chỉ một màn cần). Sau khi sửa ở nguồn, dựng lại phần bị ảnh hưởng và test lại đường chính một lần ngắn.

Atlassian là ví dụ ở quy mô lớn. Theo blog của Atlassian (tháng 12/2025), họ audit toàn hệ thống component, ưu tiên component dùng nhiều nhất, và sửa ở token màu và chữ để component sau tự thừa hưởng; họ công bố hơn 6.000 issue được xử lý từ tháng 6/2024 đến tháng 6/2025. Con số do Atlassian tự công bố, không chia theo mức nghiêm trọng, và bài không nhắc đến AI.

### 1.4 Để AI soạn ticket cho dev

1. Đưa AI `audit-report.md` đã chốt severity.
2. AI nhóm finding theo layer (ba lỗi focus ở ba màn thường là một việc ở token), rồi soạn một ticket cho mỗi finding hoặc nhóm.
3. Mỗi ticket có ba thứ: lỗi ở đâu, sửa ở layer nào, khi nào coi là xong. Điều kiện nghiệm thu dẫn ID tiêu chí, ví dụ "P33 pass trên mọi màn".
4. Bạn đọc lại, kiểm xem AI gộp finding có cùng nguyên nhân không; dev thêm chi phí sửa.
5. Sau khi dev sửa, bạn dựng lại phần bị ảnh hưởng và chạy lại đúng dòng tiêu chí đó.

Cập nhật `design-system-notes.md` và rules file trong cùng lượt khi đổi token hoặc component.

### 1.5 Chia sẻ trên hub

Audit report nằm trong markdown để AI đọc; hub là chỗ đưa nó ra cho stakeholder và team. Trang Findings nhận phần tóm tắt từ `audit-report.md`:

- Số finding theo severity, và các rủi ro lớn nhất.
- Trạng thái accessibility: ba lượt đã làm gì, và dòng nào còn "cần người".
- Điều đã sửa, điều chưa sửa, và quyết định đang chờ stakeholder (ví dụ "PO chọn mức hành động cho F5").

Principle dùng ID (P1, P33…), nên hub tự nối finding với principle và cảnh báo khi có chỗ gãy. AI có thể soạn phần tóm tắt; bạn đọc lại như một stakeholder và bỏ những gì dễ gây hiểu nhầm.

---

## 2. Handoff and the whole course

### 2.1 Handoff không còn là bàn giao màn hình

Handoff pack và measurement plan kiểu cũ không còn trong chương trình. Điều cần bàn giao là **UX foundation**, vì người implement sau (developer, product owner hay chính AI của họ) dễ chồng tính năng lên nhau mà không biết nền UX đang giữ điều gì.

| Mục | Dùng để |
|---|---|
| Rules file, design system (token, component) và các file tiêu chí (principle, accessibility) | Người implement dùng đúng nền, và AI của họ kiểm theo cùng tiêu chí bạn đã dùng |
| Decision log | Biết vì sao chọn hướng này, để không đảo quyết định vô tình |
| Audit report, kèm finding chưa sửa và trạng thái accessibility | Biết vấn đề nào còn tồn tại, và dòng nào của checklist chưa được kiểm bằng người |
| Danh sách điều chưa làm (state, nội dung, màn thiếu) | Không nhầm một bản chưa xong là bản hoàn chỉnh |
| Một câu "điều không được phá" cho mỗi flow | Có chuẩn để kiểm khi thêm tính năng |

Người implement cho AI của họ đọc chính gói này, như bạn đưa rules file cho AI ở Lesson 9. Sau khi bản build ra, bạn có thể audit lại bằng cùng quy trình ở Lesson 11; đây là phần mở rộng, chưa phải nội dung chính.

### 2.2 Cả khoá: mỗi tuần đóng góp gì

Lesson này là lesson cuối. Bảng dưới nối từng tuần với business question của Delivery App từ Lesson 3 (khách mới không đặt lại sau đơn đầu tiên; tỷ lệ đặt đơn thứ hai trong 30 ngày là 41%). Bản một trang: [course-contribution.html](../../11-test-with-real-users/assets/course-contribution.html).

| Tuần | Đóng góp cho design outcome | Đóng góp cho business outcome |
|---|---|---|
| 1 | Làm việc với AI trong một workspace có thể dùng lại, không đưa dữ liệu nhạy cảm vào công cụ AI công khai | Giảm rủi ro dữ liệu và tuân thủ, để công ty dùng AI một cách an toàn |
| 2 | Biết đúng vấn đề đáng giải và có chuẩn chung để đánh giá thiết kế | Thống nhất business question và metric với business trước khi build, tránh build sai vấn đề |
| 3 | Hiểu người dùng bằng persona, journey map, opportunity có evidence | Quyết định dựa trên evidence thay vì niềm tin của team (ví dụ "giá là lý do chính") |
| 4 | Chọn được hướng giải pháp có lý do và vẽ rõ flow phía sau màn hình | Chọn hướng trước khi tốn công của developer, thấy sớm việc chạm đến team nào |
| 5 | Trải nghiệm nhất quán nhờ design system và rules file | Có prototype nhanh để test sớm, giảm làm lại giữa design và developer |
| 6 | Bắt lỗi UX và accessibility trước khi ship, và giữ UX foundation khi người khác implement | Giảm lỗi sau launch và tránh chồng tính năng lên nền yếu; có tín hiệu về task success cho quyết định đầu tư |

Bảng này nói **đóng góp có thể có**, không phải kết quả đã đo: prototype đã test cho tín hiệu về trải nghiệm nhưng không chứng minh tỷ lệ đặt đơn thứ hai tăng; điều đó phải đo sau launch, ngoài phạm vi khoá.

Điều bạn làm được bây giờ: cùng product và business xác định vấn đề cần giải quyết, dùng AI để làm nhanh mà vẫn tự kiểm tra và tự quyết định.

---

## Common mistakes

| Sai lầm | Biểu hiện | Cách sửa |
|---|---|---|
| Xếp finding theo số người nhắc | Vấn đề nghiêm trọng một người gặp bị bỏ | Xếp theo severity |
| Sửa từng màn | Lỗi lặp lại sau khi sửa | Sửa ở layer rộng nhất mà lỗi còn đúng |
| Bàn giao chỉ màn hình | Người implement chồng tính năng, nền UX mất | Bàn giao cả gói UX foundation |

---

## Giới hạn của bài học

- Bảng severity thành việc cho dev ở mục 1.2 đang chờ Winnie xác nhận.
- Bảng đóng góp ở mục 2.2 là suy luận của chương trình, chưa đo.
- Delivery App và các ví dụ là hư cấu, do chương trình tự dựng.

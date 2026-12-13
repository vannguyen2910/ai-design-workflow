# Design: chia khoá thành 12 lesson

Ngày: 13/12/2026. Trạng thái: Winnie đã duyệt ngày 13/12/2026. Chỗ ghi "(đề xuất)" là Claude tự điền, Winnie chưa quyết.

## Vì sao

- Học viên đã feedback.
- Buổi lý thuyết có quá nhiều thứ để dạy trong một buổi, nên một phần phải chuyển sang buổi sau.

## Mục tiêu

- Tuần là cấp cao nhất. Mỗi tuần có hai lesson, đánh số liên tục từ 1 đến 12.
- Lesson lẻ: cả 90 phút dành cho lý thuyết, phần lớn nội dung của tuần nằm ở đây, kèm homework.
- Lesson chẵn chỉ nhận một hoặc hai mục lý thuyết.
- Lesson chẵn (90 phút): review homework 15 đến 20 phút, lý thuyết khoảng 30 phút, practice đúng phần vừa học trong thời gian còn lại (khoảng 40 phút), rồi homework.
- Áp dụng cho Batch 1 đang học. Lịch thứ Năm và Chủ nhật giữ nguyên.

## Không làm

- Không viết lại lý thuyết. Chỉ tách và chuyển chỗ, trừ đoạn chuyển giữa hai lesson.
- Không để link mà học viên đang dùng bị hỏng.
- Không để một phần lý thuyết nằm ở cả hai lesson.

## Cách làm đã cân nhắc

| Cách | Đánh đổi |
|---|---|
| Giữ folder theo tuần, một lesson doc chia hai phần | Ít đổi link, nhưng tên folder không trùng số lesson. |
| **Mỗi lesson một folder (đã chọn)** | Nhìn rõ từng lesson. Phải tách file và sửa site. |

## Folder và link

URL trên site lấy theo slug, không lấy theo số. Vì vậy lesson lẻ giữ slug cũ, link và deck hiện có không đổi. Lesson chẵn có slug mới.

| Tuần | Lesson | Folder |
|---|---|---|
| 1: AI Foundation | 1 Set Up Your AI Workspace | `01-design-process-with-ai` |
| | 2 AI Agent | `02-ai-agent` (mới) |
| 2: Discover the Problem | 3 Break the Brief | `03-discover-the-problem` |
| | 4 Ingest Data & AI Principles | `04-ingest-data` (mới) |
| 3: Turn Research into Insights You Can Trust | 5 Insights, Persona & Opportunity | `05-research-you-can-trust` |
| | 6 Insight Hub | `06-insight-hub` (mới) |
| 4: Explore Ideas | 7 Explore Ideas | `07-explore-ideas` |
| | 8 Visual Direction | `08-visual-direction` (mới) |
| 5: AI Prototyping | 9 Design System in Code | `09-ai-prototyping` |
| | 10 Build the Prototype | `10-build-prototype` (mới) |
| 6: Test with Real Users | 11 Audit & Test Plan | `11-test-with-real-users` |
| | 12 Test, Report & Wrap-up | `12-report-handoff` (mới) |

- Đổi số tất cả folder trong một lượt (đề xuất).
- Folder lesson chẵn được tạo khi làm tới tuần đó. Trước lúc đó, sidebar thiếu số, còn lesson lẻ vẫn chứa nội dung của cả tuần (đề xuất).
- Tên lesson 5 đến 12 là đề xuất.
- `00-program-intro` giữ nguyên.

Mỗi lesson có lesson doc, practice, slide outline và một deck riêng.

## Site

- Sidebar gom lesson dưới "Tuần N: tên tuần".
- Card ở tab Tổng quan theo từng lesson. Lesson lẻ: Lý thuyết, Homework. Lesson chẵn: Review homework, Lý thuyết, In class, Homework.
- Bỏ phần hỗ trợ deck thứ hai (`slides-session-2`) sau khi tuần 1 đã tách xong.
- Sửa test của `site/scripts` theo cấu trúc mới.
- Sửa bảng lộ trình và mô tả cách học trong `course/introduction.md`, `course/project/brief.md`, `course/preparation.md`, hai file README và skill `new-batch`.

## Tuần 1 (đã dạy xong, chỉ tách file)

| | Lý thuyết | In class | Homework |
|---|---|---|---|
| Lesson 1 | §1 đến §6, deck buổi 1 | | Dựng project folder, push Git và bật trang live |
| Lesson 2 | §7 Agents, §8 Data safety, deck buổi 2 | Practice agent và skill | Lọc hub, rules data safety, tìm skill để đóng gói |

## Tuần 2

**Lesson 3, Break the Brief (17/12)**

- Lý thuyết: §1 Context library (tên trên sơ đồ của phần "Feed"), §2 Break the brief, §3 Research plan, §4 Understand our users (khoảng 15 phút).
- Homework: break the brief, research plan, chuẩn bị và phỏng vấn user. Phỏng vấn làm hết ở nhà.
- Ai không hẹn được user thật thì phỏng vấn cặp với bạn cùng lớp trước Chủ nhật, và ghi rõ đó là buổi tập (đề xuất).

**Lesson 4, Understand Users (20/12)**

- Review homework của Lesson 3, 15 đến 20 phút.
- Lý thuyết nhẹ: §5 Ingest data, §6 Design Principles ("AI principles" trên sơ đồ).
- In class: ingest data.
- Homework (đề xuất): viết principles nháp cho project (chuyển khỏi bài break the brief vì lúc đó chưa học), đóng gói cách ingest thành skill, đưa kết quả lên hub.

§7 (đưa gì lên hub) và §8 (worked example) chia theo phần liên quan của hai lesson. Appendix đi theo phần mà nó bổ sung.

## Tuần 3 đến 6 (đề xuất)

Số § là số mục trong lesson doc hiện tại của tuần đó.

| Lesson | Lý thuyết | In class | Homework |
|---|---|---|---|
| 5 | §1 Synthesis, §3 Persona, §4 Journey map, §5 Opportunity | | Synthesis, persona, journey map, opportunity map |
| 6 | §2 Insight hub, §6 bốn câu hỏi về AI | Build Insight Hub | Hoàn thiện Insight Hub |
| 7 | §1 From opportunity to solution, §2 User flow, §3 Concept sketching | | Solution, flow, hai concept sketch |
| 8 | §4 Visual concept ideation | Moodboard và visual direction | Key screens |
| 9 | §1 The Aim, §2 One View, §3 Design system vào code, §4 Rules và skill, §5.1 Dựng One View | | Chuẩn bị, build One View |
| 10 | §5.2 đến §5.7 (The Second View), §6 Share | Build prototype | Hoàn thiện và publish prototype |
| 11 | §1 Validate, §2 UX Audit, §3 Accessibility, §4 Usability test | | Audit prototype, soạn test plan, hẹn người test |
| 12 | §5 Report và làm việc với dev, §6 Handoff | Test, synthesis và report | Sửa prototype, lưu vào project, chuẩn bị bài trình bày |

- Các mục nâng cao và tuỳ chọn (§4.10, §5.3, §5.8, §5.9 của tuần 5) để học viên tự đọc.
- Wrap-up nằm ở 10 đến 15 phút cuối Lesson 12, không có buổi thứ 13.
- §7, appendix và phần giới hạn đi theo mục mà chúng bổ sung.

## Deck

- Mỗi lesson một deck. Tiêu đề, cover và kicker ghi "Lesson 1" đến "Lesson 12".
- Deck tuần 1 đã tách sẵn, chỉ đổi nhãn. Deck từ tuần 2 được tách và đổi nhãn cùng lượt với lesson đó.
- Lesson chẵn mở bằng review homework, sau đó tới lý thuyết và activity.

## Thứ tự làm

1. Folder, site và tài liệu chung.
2. Tách tuần 1 và đổi nhãn hai deck.
3. Lesson 3, xong trước 17/12.
4. Lesson 4, xong trước 20/12.
5. Tuần 3 đến 6, làm lần lượt từng tuần, mỗi tuần một plan.

## Kiểm tra

- Test của `site/scripts` pass và site build được.
- Link cũ của lesson và deck vẫn mở được.
- Lesson, outline, deck và practice của từng lesson khớp nhau.
- `check-layout.sh` pass. `lint_vi.py` không còn ERROR trên các file đã đổi.

## Người làm tự quyết

- Cách đặt tên file trong folder mới, theo mẫu `<slug>-lesson.md` hiện có.
- Câu chữ của đoạn chuyển giữa hai lesson.

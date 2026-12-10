# Lesson 2: đổi thứ tự các phần

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lesson 2 đi một mạch từ điều team đã biết đến điều học được từ user, rồi mới đặt chuẩn cho AI.

**Architecture:** Chỉ chuyển khối và sửa chữ chuyển tiếp, số mục. Không viết nội dung mới, không xoá slide.

**Spec:** yêu cầu của Winnie ngày 2026-12-10: thứ tự hiện tại chưa đúng và chưa mượt để dạy.

## Thứ tự mới

| Mới | Phần | Cũ | Câu hỏi phần đó trả lời |
|---|---|---|---|
| 01 | Context Library | 01 | Chúng ta đã biết gì? |
| 02 | Break the brief | 03 | Brief còn thiếu và đang giả định gì? |
| 03 | Research plan | 04 | Mỗi điều chưa biết thì tìm hiểu bằng cách nào? |
| 04 | Understand our users | 05 | Hỏi người thật thế nào? |
| 05 | Ingest data | 06 | Đưa điều nghe được về library thế nào? |
| 06 | Principles for AI | 02 | AI sẽ đối chiếu công việc tiếp theo với chuẩn nào? |

## Vì sao

- Principles đang chen giữa Context Library và Break the brief, dù Break the brief và Research plan không dùng đến nó.
- Mục 2.4 của lesson nói AI soạn principles "từ research và scope", nhưng scope đến tận phần sau mới có.
- Principles được dùng làm ràng buộc và phép kiểm từ Lesson 3 trở đi, nên đặt cuối buổi thì nó là cầu sang Lesson 3.
- Ràng buộc business vẫn có sớm: năm câu của scope đã hỏi ràng buộc.
- Nguồn ngoài chỉ ủng hộ một phần. [NN/g](https://www.nngroup.com/articles/7-tips-discovery/) khuyên đóng khung vấn đề trước khi research (mới đọc qua kết quả tìm kiếm). [Digital.gov](https://digital.gov/guides/research-collaboration/design-goals/hypotheses-principles) dựng principles từ research đã có, nhưng không nói phải làm trước hay sau phỏng vấn. Chưa thấy nguồn nào quy định một thứ tự cố định, nên đây là lựa chọn sư phạm.

**Đánh đổi:** phần cuối buổi dễ bị cắt khi quá giờ. Nếu thiếu giờ, mang principles sang practice (đã có sẵn trong Homework).

## Global Constraints

- Theo `CLAUDE.md` của project: deck, slide outline, lesson đồng bộ trong cùng lượt; practice `.md` khớp deck practice.
- Slide tiếng Anh, speaker notes tiếng Việt, xưng "chúng ta".
- Giữ nguyên số liệu, ID, nguồn, `[to confirm]`.
- Slide chỉ được chuyển, không xoá. Không commit nếu Winnie chưa yêu cầu.

## Review Focus

- Speaker notes còn câu "slide trước", "phần sau" trỏ sai chỗ sau khi chuyển.
- Số mục cũ còn sót trong lesson 2 và lesson 3 ("mục 3", "mục 5.3", "mục 6").
- Hai trang quiz đứng liền nhau ở cuối buổi.
- Chữ "principles trước" còn trong summary, subtitle, lời mở đầu và bảng hub.
- Hai slide nền tối đứng liền nhau tại chỗ ghép mới.

## Tasks

### Task 1: Lesson và các tham chiếu

**Files:** Modify `lessons/02-discover-the-problem/materials/discover-the-problem-lesson.md`, `lessons/03-research-you-can-trust/materials/research-you-can-trust-lesson.md`

- [ ] Chuyển mục Design Principles xuống sau Ingest data. Số mới: 1 Feed, 2 Break the brief, 3 Research plan, 4 Understand our users, 5 Ingest data, 6 Principles.
- [ ] Thêm một đoạn mở mục 6: đã có tài liệu, scope và transcript; trước khi AI phân tích ở Lesson 3, chúng ta viết chuẩn để đối chiếu.
- [ ] Sửa `summary`, `subtitle`, `tags`, lời mở đầu, "Nội dung buổi học", thứ tự mục tiêu học, bảng "What goes into the hub", ví dụ Delivery App và mọi "mục N".
- [ ] Lesson 3: "mục 6" → "mục 5", "mục 5.3" → "mục 4.3".
- [ ] Kiểm: `grep -n "mục [0-9]\|Lesson 2, mục"` trên hai file, mỗi tham chiếu trỏ đúng đề mục; chạy `lint_vi.py`, không có lỗi mới.

### Task 2: Slide outline và deck

**Files:** Modify `discover-the-problem-slide-outline.md`; deck https://claude.ai/artifact/5imC8V6rhuh6XrztMw32F6

- [ ] Đọc lại version deck và `deck.json` trước khi sửa, vì deck đã được chỉnh sau lần lưu trước.
- [ ] Thứ tự: intro, ai, brief, plan, users, ingest, principles (`s08` đến `rules-example`), `quiz-opener-end`, `quiz-discover`, `quiz-principles`, phần còn lại. `quiz-opener` xuống cuối Appendix.
- [ ] Số trang mở mục: `s17` 02, `rp-divider` 03, `s34` 04, `ingest-divider` 05, trang mở Principles 06.
- [ ] Agenda `s02` đổi thứ tự sáu dòng và notes.
- [ ] Đọc notes ở đầu và cuối mỗi phần, sửa câu chuyển tiếp.
- [ ] Làm tương tự trong slide outline, cập nhật `last_synced`.
- [ ] Kiểm: đọc lại `deck.json`, số slide không đổi; xem các chỗ ghép không có hai slide tối liền nhau.

### Task 3: Practice và trang web

**Files:** Modify `discover-the-problem-practice.md`; deck practice https://claude.ai/artifact/JTUcHD6X2rccouLmAYjZ1Z

- [ ] Trong mục 1 (Homework), chuyển bullet principles xuống cuối và ghi "viết principles nháp sau khi đã có scope". Dòng "Bạn sẽ có gì" đổi thứ tự tương ứng.
- [ ] Deck practice: lần trước không mở được (404). Vẫn không mở được thì báo Winnie đoạn cần sửa tay.
- [ ] Chạy `node site/scripts/lesson-overviews.mjs` và `lint_vi.py`.

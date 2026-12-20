---
title: "Ingest Your Data"
summary: "Làm sạch transcript với AI trên lớp, rồi viết product và design principles ở nhà."
type: practice
program: ai-design-workflow
lesson: ingest-data
draft: true
---

## Bạn sẽ có gì

- Transcript sạch, đã đưa lên repo chung của lớp
- Bộ product principles và design principles

Đầu buổi chúng ta xem lại buổi phỏng vấn và bản nháp bạn làm ở Lesson 3.

| Phần | Làm ở đâu | Hạn nộp |
|---|---|---|
| Review bài nộp | In class | Trong buổi học |
| 1. Ingest data | In class | 20:00 thứ 3 22/12 |
| 2. Product và design principles | Homework | 20:00 thứ 3 22/12 |

## Trước khi bắt đầu

- Mang theo raw transcript từ bài về nhà của Lesson 3.
- **Ẩn danh trên máy rồi mới đưa cho AI.** Bản gốc có tên thật để ngoài chỗ AI đọc.

## Việc cần làm

Cách làm và cách sắp xếp file là do bạn chọn.

### 1. Ingest data (In class)

**Làm sạch transcript.**

- Bỏ chữ đệm (uh, ah) và ẩn danh người nói trong một transcript, rồi bạn so với bản trước khi làm sạch. Chưa có transcript của mình thì dùng [transcript mẫu](../../../assets/starter-files/course-case/transcript-before-clean/I01-before-clean.txt) và ghi rõ đó là dữ liệu mẫu.
- Giữ mã transcript và số lượt, vì Lesson 5 trích quote theo số lượt.

**Clone repo của lớp và dùng.** Repo: `https://github.com/vannguyen2910/ai-design-workflow-batch-1`. Bạn nhờ công cụ AI làm từng bước:

1. Clone repo, đặt cạnh folder project của bạn, không đặt bên trong.
2. Mở folder vừa clone trong công cụ AI.
3. Đặt transcript của bạn vào `raw/transcripts/`, tên file có handle của bạn (dạng `<handle>-interview-01.md`).
4. Commit, pull rồi push.

Khi cả lớp đã đưa lên:

5. Pull bản mới nhất.
6. Copy các transcript bạn cần về folder project của bạn (chỉ các file, không copy cả repo).

**Review transcript trên repo** để chắc ba điều: cùng giọng, cùng cách đặt tên file, và mỗi file có metadata.

**Package potential skills.** Chọn một việc bạn vừa làm lặp lại, có thể thành skill sau này.

### 2. Product và design principles (Homework, sau buổi)

- Viết product principles: sản phẩm ưu tiên điều gì khi hai hướng đều nghe hợp lý.
- Viết design principles cho trải nghiệm.
- Mỗi principle đủ cụ thể để AI đối chiếu được một thiết kế với nó.
- Lưu cả hai thành file AI đọc được.
- Công ty chưa có principles thì viết bản nháp từ những gì bạn đã biết: research và pain point, business (mission, brand value, PRD), các quyết định team đã đưa ra. Ghi mỗi principle là `assumed` (chưa có bằng chứng) hoặc `supported` (đã có ít nhất một bằng chứng).

## Ví dụ tham khảo

Dùng, đổi hoặc bỏ. Travel Buddy là project mẫu, một phần dữ liệu là mô phỏng.

| Bạn đang cần | Xem |
|---|---|
| Transcript trước và sau khi làm sạch | [Trước](../../../assets/starter-files/course-case/transcript-before-clean/I01-before-clean.txt), [sau](../../../assets/starter-files/course-case/raw/I01.txt) |
| Kiểm bản sạch bằng chương trình | [Instruction mẫu](../../../assets/starter-files/course-case/check-clean-instruction.md) |
| Principles | [Principle checks](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/standards/principle-checks.md) |

## Tự kiểm trước khi nộp

- [ ] AI chỉ thấy bản transcript đã ẩn danh.
- [ ] File transcript trên repo có handle trong tên và có metadata.
- [ ] Mỗi principle đảo ngược được ít nhất một quyết định thiết kế.
- [ ] Mỗi principle có nhãn `assumed` hoặc `supported`.

## Troubleshooting

- **Chưa có transcript của mình:** dùng transcript mẫu của khoá và ghi rõ đó là dữ liệu mẫu.

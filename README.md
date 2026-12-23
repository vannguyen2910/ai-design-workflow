---
body: false
lessons_total: 12
practices_total: 12
description: "Chương trình 12 buổi trong 6 tuần cho designer mid và senior: một project, một workflow AI dùng lại được và One shared brain của project."
---

# AI Design Workflow

Chương trình 12 buổi trong 6 tuần dành cho designer mid và senior. Mỗi tuần hai buổi 90 phút: một lesson lẻ nặng lý thuyết, rồi một lesson chẵn có chữa bài và practice. Lesson 12 kết khoá bằng phần test và wrap-up. Học viên làm một project, một workflow AI dùng lại được, và dựng dần One shared brain của project qua từng buổi.

## Bắt đầu nhanh

1. Đọc [`docs/research/plan.md`](docs/research/plan.md): các quyết định chính của khoá. Phần lịch và trạng thái trong đó còn theo cấu trúc cũ, nên cấu trúc 12 lesson thì xem bảng bên dưới và [spec 12 lesson](docs/superpowers/specs/2026-12-13-course-12-lessons-design.md).
2. Đọc [`CLAUDE.md`](CLAUDE.md): quy tắc viết tiếng Việt, đồng bộ file và Git.
3. Mở lesson cần làm trong bảng bên dưới. Mỗi lesson có sẵn lesson, slide outline, practice và deck.

## Skill dùng trong repo

Repo này dùng hai plugin `teaching` và `vietnamese-writing` từ repo [`vannguyen2910/skills`](https://github.com/vannguyen2910/skills#readme). Skill của plugin không nằm trong repo này. Bạn set up một lần trên máy bằng ba lệnh, rồi mở phiên Claude Code mới:

```bash
claude plugin marketplace add vannguyen2910/skills
claude plugin install teaching@skills
claude plugin install vietnamese-writing@skills
```

Một số skill hay dùng:

| Skill | Dùng khi |
|---|---|
| `/vietnamese-writing:vi-edit` | Viết hoặc sửa tiếng Việt |
| `/teaching:build-lesson` | Soạn lesson mới |
| `/teaching:teaching-slide-deck` | Làm hoặc sửa slide, speaker notes |
| `/teaching:review` | Rà lesson hoặc slide outline trước khi dạy |

Repo này còn có bốn skill riêng, nằm trong `.claude/skills/`:

| Skill | Dùng khi |
|---|---|
| `/homework-check` | Xem homework của cả lớp hoặc một học viên |
| `/session-playback` | Đưa recap, Q&A và video của buổi vừa học lên trang playback |
| `/new-batch` | Mở một đợt học mới |
| `/publish-hub` | Đưa thay đổi lên hub public (chỉ chạy khi Winnie gõ lệnh) |

Danh sách đầy đủ của hai plugin nằm trong README của repo `skills`. Bạn cũng có thể gõ `/` trong ô chat để xem, hoặc mô tả việc cần làm để Claude chọn skill.

## Lessons

Mỗi buổi là một lesson, 12 lesson trong 6 tuần. Tiền tố của tên thư mục là số lesson.

| Tuần | Lesson | Thư mục | Nội dung | Deck | Trạng thái |
|---|---|---|---|---|---|
| 1 | 1 | [`design-process-with-ai`](lessons/01-design-process-with-ai/materials/design-process-with-ai-lesson.md) | Khái niệm AI cốt lõi, file, folder và rules, skill, One shared brain, GitHub | [Slides](https://claude.ai/artifact/Dmc6zgaZrHQYunwHCeCVXa) | ✅ Đã dạy (Batch 1) |
| 1 | 2 | [`ai-agent`](lessons/02-ai-agent/materials/ai-agent-lesson.md) | Agent, đội AI, data safety | [Slides](https://claude.ai/artifact/RVnNdxjpRYLFYYQn8RS6qk) | ✅ Đã dạy (Batch 1) |
| 2 | 3 | [`discover-the-problem`](lessons/03-discover-the-problem/materials/discover-the-problem-lesson.md) | Context library, break the brief, research plan, phỏng vấn user | [Slides](https://claude.ai/artifact/5imC8V6rhuh6XrztMw32F6) | ✅ Đã dạy (Batch 1) |
| 2 | 4 | [`ingest-data`](lessons/04-ingest-data/materials/ingest-data-lesson.md) | Ingest data, design principles | [Slides](https://claude.ai/artifact/Av9UQW5vPqNd7BPg2ohNy4) | ✅ Đã dạy (Batch 1) |
| 3 | 5 | [`research-you-can-trust`](lessons/05-research-you-can-trust/materials/research-you-can-trust-lesson.md) | Synthesis, persona, journey map, opportunity; mỗi dòng có mã để tìm lại nguồn | [Slides](https://claude.ai/artifact/4AFDgey1QNAkFuXdiRGvvu) | 🚧 Đang soạn |
| 3 | 6 | [`insight-hub`](lessons/06-insight-hub/materials/insight-hub-lesson.md) | Insight hub, bốn câu hỏi về giới hạn của AI trong research | [Slides](https://claude.ai/artifact/1Wy4E1oBRUytK8DYL7b1h9) | 🚧 Đang soạn |
| 4 | 7 | [`explore-ideas`](lessons/07-explore-ideas/materials/explore-ideas-lesson.md) | Từ opportunity đến solution, user flow và process map, concept sketching | [Slides](https://claude.ai/artifact/4w6AdUVyfeuq8A3RJeMV18) | 🚧 Đang soạn |
| 4 | 8 | [`visual-direction`](lessons/08-visual-direction/materials/visual-direction-lesson.md) | Moodboard, visual direction, dựng key screens từ concept sketch | [Slides](https://claude.ai/artifact/3yLf33Fx85mnMJTitfndDd) | 🚧 Đang soạn |
| 5 | 9 | [`ai-prototyping`](lessons/09-ai-prototyping/materials/ai-prototyping-lesson.md) | Design system trong code, rules file và skill, dựng One View | [Slides](https://claude.ai/artifact/XeNWGZiasHHRgF1Sai5bak) | 🚧 Đang soạn |
| 5 | 10 | [`build-prototype`](lessons/10-build-prototype/materials/build-prototype-lesson.md) | Dựng The Second View, sửa đúng layer, share prototype | [Slides](https://claude.ai/artifact/LgfijAcJGCY6MWqRqFScL4) | 🚧 Đang soạn |
| 6 | 11 | [`test-with-real-users`](lessons/11-test-with-real-users/materials/test-with-real-users-lesson.md) | UX audit với tiêu chí markdown, accessibility, test plan và usability test | [Slides](https://claude.ai/artifact/XnVV5JPT8DdVUhCyCKop2v) | 🚧 Đang soạn |
| 6 | 12 | [`report-handoff`](lessons/12-report-handoff/materials/report-handoff-lesson.md) | Gộp audit report, ticket cho dev, chia sẻ trên hub, handoff, test trên lớp và wrap-up | [Slides](https://claude.ai/artifact/FfGv8zMrXGUg6PvpdsfE1A) | 🚧 Đang soạn |

Chi tiết từng lesson nằm trong [`docs/research/lesson-details.md`](docs/research/lesson-details.md) (còn đánh số theo cấu trúc cũ).

## Layout

```
README.md  CLAUDE.md
course/          phần chung của khoá: introduction, preparation, project/, landing/ (trang đăng ký), classes/ (từng đợt học), guest-lectures/
lessons/         các lesson (xem bên dưới)
assets/          starter-files, method-cards, templates, diagrams, ảnh, tài liệu tham khảo dùng từ hai lesson trở lên
site/            website Astro dựng từ nội dung lesson
docs/            research/: kế hoạch, research, method, brief từng lesson, voice sample, workflow-design-log; examples/ (ví dụ làm sẵn), reference/ (desk research, report), tooling/ (có hub_quote_check)
                 superpowers/: plan và spec (plans/, specs/)
.claude/         settings của project (plugin teaching và vietnamese-writing từ repo skills), skills/ (skill riêng của repo)

lessons/<NN>-<slug>/
  materials/     <slug>-lesson.md, <slug>-slide-outline.md, <slug>-practice.md, <slug>-reference.md,
                 (*-overview.mdx, *-slides.mdx, *-video.mdx, *-qa.md do script của site tạo ra: không sửa tay, không commit)
  assets/        ảnh và file chỉ dùng cho lesson này
  demo/          video demo (chỉ một số lesson)
  references/    tài liệu tham khảo riêng của lesson (chỉ lesson 2)
  slides/        đang trống (chỉ lesson 1 có folder này); deck là Artifact Slides, link ở bảng trên
```

Quy ước:
- **File chỉ dùng cho một lesson** để trong `assets/` của lesson. **File dùng từ hai lesson trở lên** để trong `assets/` của chương trình.
- File chính phải là `<slug>-lesson.md`. Lesson, slide outline và deck của cùng một buổi chỉ đồng bộ khi Winnie yêu cầu. Sửa file nào thì chỉ sửa file đó, rồi nhắc file nào đang lệch.
- Trang nào hiện trên site do `site/src/content.config.ts` quyết định, thứ tự menu nằm trong `site/astro.config.mjs`.
- Slug và URL của site không có số (`discover-the-problem`) vì build bỏ tiền tố số.

## Course case và test

Project mẫu của khoá là **Delivery App** (app giao đồ ăn, hư cấu), nằm ở [`assets/starter-files/course-case/`](assets/starter-files/course-case/README.md): brief, transcript, insight, persona, journey map và các instruction kiểm tra. Bộ này là dữ liệu hư cấu, không đại diện cho dữ liệu thật.

Các phép kiểm tra bằng chương trình có script tham chiếu và test trong `docs/research/tooling/hub_quote_check/`:

```bash
cd docs/research/tooling/hub_quote_check && python3 -m unittest discover
```

Các script này chỉ để chứng minh instruction đủ chính xác cho một công cụ AI coding làm theo, không dùng trong lớp.

## Viết tiếng Việt

Mọi chữ tiếng Việt (lesson, slide outline, practice, chữ trên slide và speaker notes) đi qua skill `vi-edit` của plugin `vietnamese-writing@skills`, rồi chạy lint. Quy trình đầy đủ nằm trong [`CLAUDE.md`](CLAUDE.md). Xưng hô trong deck và speaker notes là "chúng ta" cho cả nhóm và "bạn" khi nói với học viên.

## Deck dạy học

Deck của mỗi lesson là một Artifact Slides (link ở bảng Lessons). Sửa deck thì đọc lại đúng file trước khi lưu, vì deck có thể đang được chỉnh trên trang. Outline và lesson chỉ sửa theo khi Winnie yêu cầu đồng bộ.

## Thêm một lesson

1. Tạo `lessons/<NN>-<slug>/{materials,assets}` (NN là số lesson, hai chữ số). Chỉ tạo thư mục khi bắt đầu lesson: build site liệt kê mọi thư mục tìm thấy, nên thư mục rỗng sẽ hiện thành lesson trống.
2. Tạo `<slug>-lesson.md` và `<slug>-slide-outline.md` trong `materials/`, đặt `program: ai-design-workflow` và `draft: true` trong front matter.
3. Cập nhật bảng Lessons ở trên.
4. Tạo deck Artifact Slides và ghi link vào trường `slides:` trong front matter của lesson.

## Workspace cho học viên

Học viên nhận một repo mẫu để làm project, không cần biết Git: tải ZIP hoặc bấm Use this template. Repo này nằm riêng, ngang hàng với repo hiện tại: `~/Developer/ai-design-workflow-class/workspace-template` (GitHub: `vannguyen2910/ai-design-workflow-template`). Đó là nơi duy nhất để sửa template; repo này không giữ bản sao nên không có hai bản lệch nhau.

Bài tập về nhà của mentee không lưu ở đây.

## Git

Chỉ commit hoặc push khi được yêu cầu. Push lên `main` kích hoạt deploy site (`.github/workflows/deploy.yml`). Không đưa các file đang sửa dở vào commit nếu chưa quyết định.

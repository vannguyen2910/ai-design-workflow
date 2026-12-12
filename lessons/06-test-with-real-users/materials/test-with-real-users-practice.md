---
title: "Audit, Test and Fix"
summary: "Audit prototype cùng AI, test theo cặp, sửa đúng layer rồi đưa lên hub."
type: practice
program: ai-design-workflow
lesson: test-with-real-users
duration: "Một ngày, làm ở nhà rồi tiếp tục trên lớp"
slides: "https://claude.ai/artifact/JP7ZHchipQZvPpbCJ5ASdz"
draft: true
---

## Bạn sẽ có gì

- Một audit report gộp audit, accessibility và test, đã chốt severity
- Test plan và ticket cho dev
- Prototype đã sửa, kèm trang Findings và gói handoff trên hub

Bạn làm trước ở nhà, gửi bản nháp trước buổi practice (hạn 20:00 thứ 7), rồi làm tiếp và sửa trên lớp.

| Phần | Làm ở đâu |
|---|---|
| 1. Audit prototype | Homework |
| 2. Test, synthesis và report | In class |
| 3. Lưu vào project | In class |
| Review và tự kiểm | In class |

## Trước khi bắt đầu

- Mang theo prototype và rules file từ Practice 5, cùng principles từ Practice 2.
- Mời người đúng nhóm người dùng test sớm nếu hẹn được. Trên lớp bạn test theo cặp với bạn cùng lớp.
- **Xin phép trước khi ghi hình, và ẩn danh trước khi đưa cho AI.**
- AI soạn nháp, bạn chốt severity. AI không đóng vai người dùng.

## Việc cần làm

Cách làm và format báo cáo là do bạn chọn.

### 1. Audit prototype (Homework)

- Tự rà prototype trước, rồi audit với các principles của project.
- Chạy checklist accessibility cùng AI. Phần nào cần người kiểm thì bạn tự làm.

### 2. Test, synthesis và report (In class)

- Hai bạn vào breakout room, test prototype của nhau rồi đổi vai: một bạn làm task, một bạn quan sát và không giúp giữa chừng.
- Xin phép trước khi ghi âm, và ghi rõ trong transcript đây là buổi tập, vì bạn cùng lớp chưa chắc là user thật.
- Ẩn danh transcript rồi nhờ AI synthesis. Có người đúng nhóm người dùng test ngoài lớp thì gộp thêm vào.
- Gộp vào một audit report và chốt severity.

### 3. Lưu vào project (In class)

- Lưu audit report và test plan dưới dạng markdown.
- Sửa prototype ở layer rộng nhất mà lỗi còn đúng.
- Review và update Insight Hub.

## Ví dụ tham khảo

Dùng, đổi hoặc bỏ. Travel Buddy là project mẫu, kết quả test của project này là **dữ liệu mô phỏng**.

| Bạn đang cần | Xem |
|---|---|
| Kết quả audit trông ra sao | [UX issues viewer](https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/heuristic-evaluation/ux-issues-viewer.html), [whiteboard heuristic evaluation](https://vannguyen2910.github.io/ai-design-workflow-template/project/food-deliver-app-public/work/heuristic-evaluation/heuristic-whiteboard.html) |
| Bộ tiêu chí | [Principle checks](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/standards/principle-checks.md), [accessibility rules](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/context/accessibility-rules.md) |
| Thang severity | [Severity levels](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/standards/severity-levels.md) |
| Test plan | [Test plan](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/work/test-plan.md) |
| Findings và handoff | [Findings](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/work/findings.md), [handoff](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/travel-app/work/handoff.md) |
| Skill | [User testing](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/skills/user-testing/SKILL.md), [Handoff](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/skills/handoff/SKILL.md) |

## Tự kiểm trước khi nộp

- [ ] Bạn tự rà trước khi nhờ AI.
- [ ] Mỗi finding có ID tiêu chí, evidence và severity.
- [ ] Accessibility đủ ba lượt (công cụ, AI, bạn), hoặc ghi rõ chỗ còn hở.
- [ ] Transcript đã ẩn danh trước khi đưa cho AI.
- [ ] Chỉ có một audit report.
- [ ] Lỗi được sửa ở layer rộng nhất còn đúng.

## Troubleshooting

- **Không tìm được người đúng nhóm:** mời người quen có thói quen gần giống, và ghi rõ đây là giới hạn của test.
- **AI audit trả nhiều finding chung chung:** bỏ finding nào không chỉ được màn hình, tiêu chí và evidence.
- **Không đủ thời gian:** test ít nhất ba người và ghi rõ số người trong report.

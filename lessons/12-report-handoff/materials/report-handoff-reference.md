---
title: "Tài liệu tham khảo"
summary: "Mẫu prompt và method cards cho Lesson 12."
type: reference
program: ai-design-workflow
lesson: report-handoff
---

## Mẫu prompt

Các mẫu dưới đây là bản nháp để bạn sửa theo project, chưa chạy thử với lớp.

### 1. Gộp kết quả test vào audit report

```markdown
Đây là audit-report.md và các finding từ test (kèm participant code, timestamp và lời trích nguyên văn).
1. Khớp từng finding của test với finding của audit theo màn và ID tiêu chí. Nêu căn cứ khớp.
2. Finding audit được test xác nhận: đổi cột Nguồn thành "cả hai" và đề xuất severity mới kèm lý do. Không tự đổi; chỉ đề xuất.
3. Điều test thấy mà audit không thấy: thêm một dòng mới, Nguồn "test", kèm timestamp và lời trích nguyên văn.
4. Finding audit mà test không thấy: giữ nguyên, ghi "mẫu test chưa cho thấy".
5. Cuối cùng liệt kê điều participant nói hoặc làm mà chưa được đưa vào finding nào.
Không gộp hai finding chỉ vì giống nhau về chữ; chỉ gộp khi cùng nguyên nhân.
```

### 2. Soạn ticket cho dev

```markdown
Đây là audit-report.md đã chốt severity. Nhóm finding theo layer cần sửa, rồi soạn một ticket cho mỗi finding hoặc nhóm finding cùng nguyên nhân.
Mỗi ticket có: tiêu đề, lỗi ở đâu (màn, evidence), layer cần sửa, điều kiện nghiệm thu dẫn ID tiêu chí (ví dụ "P33 pass trên mọi màn"), severity và việc dev làm theo bảng severity của nhóm.
Không đổi severity. Nếu hai finding có vẻ cùng nguyên nhân nhưng bạn không chắc, để riêng và ghi câu hỏi.
```

### 3. Tóm tắt trang Findings cho hub

```markdown
Từ audit-report.md, soạn phần tóm tắt cho trang Findings gồm: số finding theo severity; ba rủi ro lớn nhất; trạng thái accessibility (ba lượt đã làm gì, dòng nào còn "cần người"); điều đã sửa; điều chưa sửa; quyết định đang chờ stakeholder.
Giữ ID tiêu chí trong text. Chỉ dùng điều có trong báo cáo; không thêm số liệu hay kết luận mới.
```

## Method cards

- [Handoff pack](../../../assets/method-cards/04-deliver/02-handoff/handoff-pack.md)
- [Measurement plan](../../../assets/method-cards/04-deliver/02-handoff/measurement-plan.md)

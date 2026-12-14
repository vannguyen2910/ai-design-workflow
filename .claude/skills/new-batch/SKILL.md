---
name: new-batch
description: Use when mở một đợt học mới của khoá, ví dụ "tạo batch 2", "setup lớp mới", "đổi lịch khai giảng cho đợt sau", "thêm học viên đợt mới lên hub".
---

# new-batch

Tạo trang của đợt học mới trên hub và đổi các chỗ còn dẫn link đợt trước. Hub và repo đều public.

## Hỏi trước, một lần

Số batch, ngày khai giảng, lịch học, thời lượng, mentor, số học viên tối đa, project chung, và link mới của Zoom, Discord, board Figma, feedback form. Link nào chưa có thì ghi `[to confirm]` trong báo cáo và hỏi giữ hay ẩn link cũ. Không tự đoán ngày hay link.

## Tạo folder đợt mới

Chỉ cần hai file trong `course/classes/batch-<N>/`. Chép khung từ `batch-1`.

- `about.md`: các dòng thông tin lớp. File này được dán thẳng vào MDX, nên không dùng `{` hay `<`.
- `mentees.md`: mỗi dòng `- Tên`, có link publish thì `- [Tên](https://...)`. Tên hiện công khai, nên chỉ ghi tên học viên đã đồng ý.

Không tạo sẵn `playback/`, `qa/` hay `private/`. Sidebar tự hiện đợt mới, đợt mới nhất đứng đầu. Sau mỗi buổi dùng `session-playback`.

## Đổi các chỗ gắn với đợt trước

| Chỗ | Đổi gì |
|---|---|
| `site/src/components/Sidebar.astro`, mảng `links` | Zoom, Discord, board Practice, Feedback |
| `course/preparation.md` | Ngày khai giảng, link Zoom và Discord, tên đợt trong các bước vào Discord |
| `site/scripts/lessons.mjs`, `AFTER_DUE_BY_WEEK` | Hạn bài về nhà của buổi Chủ nhật ở tuần nào khác 20:00 Thứ 4 (Batch 1: tuần 2, 3 vì buổi dời sang thứ 4; tuần 6 chưa có hạn). Đợt mới không có tuần nào khác thì để `{}` |
| `lessons/02-ai-agent/materials/` | Link board Figma trong file practice và slide outline, rồi sửa deck cho khớp |

Sidebar và trang chuẩn bị chỉ có **một** bộ link. Đợt cũ còn đang học thì hỏi người dùng trước khi đổi.

Trước khi sửa, tìm lại vì có thể đã có chỗ mới:

```bash
grep -rnE "Batch <N-1>|batch-<N-1>|zoom\.us|discord\.gg|forms\.gle|figma\.com/board" course lessons/*/materials site/src
```

Landing page, giá và form đăng ký (`course/landing/`) là việc riêng. Chỉ báo chỗ còn ghi đợt cũ, muốn sửa thì dùng `teaching:landing-page`.

## Kiểm tra

1. `cd site && npm run build && node --test scripts/*.test.mjs`.
2. Mở `classes/batch-<N>/` trong preview: đúng thông tin lớp, đủ tên học viên, sidebar có đợt mới.
3. Báo lại file đã sửa và những chỗ còn `[to confirm]`. Commit chỉ khi người dùng yêu cầu.

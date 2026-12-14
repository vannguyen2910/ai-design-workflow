# AI Design Workflow: lessons

Các lesson của chương trình **AI Design Workflow** nằm trong thư mục này. Kế hoạch, research, method, pitch deck, thứ tự lesson và cách thêm lesson nằm ở program: [`README.md`](../README.md).

Mỗi lesson là một thư mục `<NN>-<slug>`, NN là số lesson (00 là phần giới thiệu chương trình, 01 đến 12 là các lesson), theo layout chuẩn của thư viện. Tuần của một lesson là NN chia 2, làm tròn lên. Lesson lẻ nặng lý thuyết, lesson chẵn có chữa bài và practice trên lớp.

```
<NN>-<slug>/
  materials/    <slug>-lesson.md       lesson, hiện trên hub
                <slug>-practice.md     phiếu làm việc cho buổi practice, hiện trên hub
                <slug>-slide-outline.md  tài liệu dạy, không hiện trên hub (source of truth của slide)
  slides/       chỉ chứa deck đã build
  assets/       ảnh chỉ dùng cho lesson này
  demo/         video làm mẫu, mỗi video một folder (file quay gốc và video xuất ra không commit)

../docs/        plan và spec
../.claude/skills/publish-hub/check-layout.sh  kiểm tra chỗ đặt file
```

Trang nào hiện trên site do `site/src/content.config.ts` quyết định: lesson, practice và reference, không có outline. Practice viết cho học viên (xem `_system/learning templates/_template-practice.md`); ghi chú coaching cho giảng viên nằm ở `docs/research/`.

Hiện có: 01 đến 05, 07, 09 và 11. Lesson 6, 8, 10 và 12 được tạo khi tách tuần tương ứng.

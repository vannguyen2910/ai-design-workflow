# AI Design Workflow: lessons

Các lesson của chương trình **AI Design Workflow** nằm trong thư mục này. Kế hoạch, research, method, thứ tự lesson và cách thêm lesson nằm ở program: [`README.md`](../README.md).

Mỗi lesson là một thư mục `<NN>-<slug>`, NN là số lesson (00 là phần giới thiệu chương trình, 01 đến 12 là các lesson), theo layout chuẩn của thư viện. Tuần của một lesson là NN chia 2, làm tròn lên. Lesson lẻ nặng lý thuyết, lesson chẵn có chữa bài và practice trên lớp.

```
<NN>-<slug>/
  materials/    <slug>-lesson.md       lesson, hiện trên hub
                <slug>-practice.md     phiếu làm việc cho buổi practice, hiện trên hub
                <slug>-slide-outline.md  tài liệu dạy, không hiện trên hub (khi đồng bộ thì đối chiếu deck đang chạy trước)
  slides/       đang trống (chỉ lesson 1 có); deck là Artifact Slides, link ở README của program
  assets/       ảnh chỉ dùng cho lesson này
  demo/         video làm mẫu, mỗi video một folder (file quay gốc và video xuất ra không commit)
  references/   tài liệu tham khảo riêng của lesson (chỉ lesson 2)

../docs/        plan và spec
../.claude/skills/publish-hub/check-layout.sh  kiểm tra chỗ đặt file
```

Trang nào hiện trên site do `site/src/content.config.ts` quyết định: lesson, practice và reference, không có outline. Practice viết cho học viên; ghi chú coaching cho giảng viên nằm ở `docs/research/`.

Hiện có: 00 đến 12.

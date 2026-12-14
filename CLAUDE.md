# ai-design-workflow

Khoá AI Design Workflow của Winnie: lesson, slide outline, practice (trong `lessons/`) và deck dạy học (Artifact Slides).

## Viết và sửa tiếng Việt

Mọi chữ tiếng Việt trong repo này (lesson, slide outline, practice, và chữ trên slide hoặc speaker notes trong deck) đi qua skill **`vi-edit`** của plugin `vietnamese-writing@skills`. Plugin được khai báo trong `.claude/settings.json`, nên Winnie không cần gửi folder skill.

- Khi được nhờ viết, sửa, "chỉnh văn phong", "nghe kỳ", "nghe như dịch" bằng tiếng Việt: gọi `vi-edit` trước khi sửa bất cứ gì. Không tự chọn vài skill rời.
- Không dùng `vietnamese-copy-polish` cho nội dung dạy học. Skill đó chỉ dành cho copy marketing và bài đăng mạng xã hội.
- Dùng bản skill trong plugin `vietnamese-writing:`. Bỏ qua các bản trùng tên ở `anthropic-skills:` hay `userSettings:`.
- Sửa xong phải chạy `scripts/lint_vi.py` (nằm trong skill `vi-edit`) trên các file đã đổi và sửa hết ERROR. Báo kết quả lint trong câu trả lời.
- Xưng hô trong deck và speaker notes: **"chúng ta"** cho cả nhóm, "bạn" khi nói trực tiếp với học viên. Không dùng "mình" cho cả nhóm.
- Giữ nguyên số liệu, nguồn, ID, tên file, `[to confirm]` và mức chắc chắn của evidence. Chỉ đổi cách diễn đạt.
- Không ghi thời lượng trên slide (trừ slide milestone của activity). Không dùng tên công cụ AI cụ thể trong lesson, trừ khi là tên nguồn trích. Dùng "công cụ AI".

## Đồng bộ

**Chỉ đồng bộ khi Winnie yêu cầu** (ví dụ "đồng bộ outline"). Không tự đồng bộ. Được nhờ sửa file nào (deck, slide outline, lesson hay practice) thì chỉ sửa file đó, rồi nhắc một dòng là file nào đang lệch. Rule này đứng trên bước đồng bộ ghi trong các skill (`vi-edit`, `vi-voice`, `teaching-slide-deck`).

Khi được yêu cầu đồng bộ:

- Deck, slide outline và lesson của cùng một buổi phải khớp nhau. Winnie hay sửa thẳng trên deck, nên đối chiếu deck đang chạy trước.
- Deck practice và file practice `.md` phải khớp nhau, nhất là phần nào làm ở nhà và phần nào làm trên lớp. Mỗi mục trong "Việc cần làm" ghi "(Homework)", "(In class)" hoặc "(Homework, sau buổi)" đúng như deck.

## File mới để ở đâu

| Loại file | Chỗ |
|---|---|
| Lesson, outline, practice, reference của một buổi | `lessons/<NN>-<slug>/materials/` |
| Ảnh, file chỉ dùng cho một buổi | `lessons/<NN>-<slug>/assets/` |
| Video demo | `lessons/<NN>-<slug>/demo/` |
| File dùng từ hai buổi trở lên | `assets/` |
| Desk research, report, ghi chú nghiên cứu | `docs/research/reference/` |
| Plan và spec | `docs/superpowers/plans/`, `docs/superpowers/specs/` |
| Nội dung chung của khoá, đợt học | `course/` |

- Không tạo folder mới ở root. Không chỗ nào hợp thì hỏi Winnie.
- Không tạo `_archive/` hay bản sao `-pre-...-<ngày>`. Git là lịch sử.

## Git

Chỉ commit hoặc push khi Winnie yêu cầu. Không đưa các file đang sửa dở của Winnie vào commit nếu chưa được nói.

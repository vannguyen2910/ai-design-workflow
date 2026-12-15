---
name: session-playback
description: Use when một buổi học vừa xong và cần đưa lên trang playback của lớp, hoặc khi nói "recap buổi học", "Q&A buổi này", "làm sạch transcript buổi học", "gắn video buổi học".
---

# session-playback

Từ transcript Zoom, chat và link video của một buổi, làm ra trang playback của lớp. Repo và hub đều **public**, nên mọi file được commit đều coi như ai cũng đọc được.

## Cần có

Số batch, lesson, ngày học, file `.vtt`, file chat, link video (có thể chưa có). Thiếu transcript thì hỏi, các thứ còn lại suy ra từ `course/classes/<batch>/about.md`.

## File làm ra

`<NN>-<slug>` trùng folder trong `lessons/`.

| File | Nội dung | Lên git |
|---|---|---|
| `course/classes/<batch>/private/session-<n>-transcript.md` và `-raw.txt` | Transcript biên tập và bản gộp nguyên văn | Không (đã gitignore) |
| `course/classes/<batch>/playback/<NN>-<slug>.md` | Frontmatter `video`, `slides`, và recap | Có |
| `course/classes/<batch>/qa/<NN>-<slug>.md` | Q&A của một lesson, hiện ở tab Q&A của lesson đó, của playback tuần đó và trên trang Q&A của batch | Có |

Chép khung từ playback và Q&A của `batch-1`, Lesson 1.

Một file playback chứa cả tuần: buổi thứ Năm là lesson của tên file, buổi Chủ nhật là lesson kế tiếp (`video-session-2`). File Q&A thì tách theo buổi: Q&A buổi Chủ nhật của tuần 1 nằm ở `qa/02-ai-agent.md`, không gộp vào `qa/01-design-process-with-ai.md`.

## Quy trình

1. **Transcript.** Gọi `vietnamese-writing:vietnamese-transcript-cleaner`. Lưu bản gộp trước, rồi viết bản biên tập: giữ ý, người nói, mốc `[hh:mm:ss]`, bỏ chỗ lặp. Chỗ nghe không rõ ghi `[?]`. Chạy `git check-ignore` trên cả hai file.
2. **Recap**, dưới `## Ghi chú sau buổi học`, đúng các mục `###`: Buổi này học gì · Homework · Link trong buổi học · Buổi tới. Homework đối chiếu với file practice và deck, gồm đủ mọi mục "(Homework)", rồi link sang trang Thực hành. Không đăng link feedback form.
3. **Q&A.** Lấy câu hỏi từ cả transcript lẫn chat. Nhóm theo `##`, mỗi câu một mục đóng mở:

   ```markdown
   <details>
   <summary>Vì sao dùng GitHub mà không dùng Google Drive?</summary>

   Câu trả lời ngắn, viết bằng markdown.

   </details>
   ```

   Giữ dòng trống sau `</summary>` và trước `</details>`, thiếu thì markdown bên trong không render.
4. **Video.** Dán link YouTube vào `video:`.
5. **Slides.** Tab Slides tự nhúng bản copy trong `site/public/decks/<slug>/`. Deck có sửa sau lần import cuối (`git log -1 -- site/public/decks/<slug>`) thì hỏi người dùng có import lại bằng `site/scripts/import-deck.mjs` không.
6. **Chữ tiếng Việt.** Chạy `vietnamese-writing:vi-edit` trên recap và Q&A, lint hết ERROR.
7. **Build và xem.** `cd site && npm run build && node --test scripts/*.test.mjs`, rồi mở tab Slides và Q&A trong preview, bấm mở một câu.

## Trang public được ghi gì

| | Recap | Q&A |
|---|---|---|
| Tên học viên, công ty, chuyện cá nhân | Không | Không |
| Tên mentor | Được | Không, viết chung ("mentor", "có công ty…") |
| Nội dung không được nói trong lớp | Không | Không |

Trước khi báo xong, grep tên học viên và công ty (lấy từ transcript) trên `playback/`, `qa/` và mọi file được commit trong lượt này, kể cả plan. Không chép danh sách tên đó vào file nào trong repo.

## Báo lại cho người dùng

- Video có đoạn học viên tự giới thiệu hay chuyện riêng thì nhắc cắt trong YouTube Studio trước khi publish. Link unlisted nằm trên hub vẫn ai cũng xem được.
- Số chỗ `[?]` còn lại, và việc nào chưa làm được (chưa có video, deck chưa import).
- Commit hoặc push chỉ khi người dùng yêu cầu.

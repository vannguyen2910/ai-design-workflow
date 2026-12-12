# Video hướng dẫn homework Lesson 1.1

## Mục đích

Học viên xem rồi làm theo được hai bài về nhà trước buổi Chủ nhật: dựng project folder có context của project brief, nhờ Claude soạn README và AGENTS.md, push lên GitHub và bật trang live.

## Yêu cầu của Winnie

- Video gắn vào slide Homework của deck Lesson 1.1, và lưu trong folder `demo/` của repo khoá học.
- Không có giọng nói, có chú thích bằng chữ.
- Tổng tối đa 2 phút, chia thành đoạn ngắn.
- Context lấy từ trang project brief: https://vannguyen2910.github.io/ai-design-workflow/project/brief/ (nút "Tải brief và context (.zip)", gồm `brief.md` và `context.md`).
- README và AGENTS.md soạn ngay trong một phiên Claude.

## Cách làm

Winnie bấm quay. Đoạn 1 làm trên máy: công cụ AI trỏ thẳng vào folder local. Claude không điều khiển được app Claude, nên Winnie tự làm các bước trong app.

## Ba đoạn (mỗi đoạn tối đa 40 giây sau khi cắt)

| Đoạn | File | Nội dung | Ai thao tác |
|---|---|---|---|
| 1 | `01-setup-with-claude.mp4` | Mở trang Project brief cho thấy chỗ tải, tải và unzip; tạo folder `my-projects` trên Desktop (đây là folder project); mở app Claude, tab Code, chọn folder `my-projects`; đính kèm `brief.md`, `context.md`; dán prompt; đọc đề xuất, gõ OK; mở Finder xem kết quả | Winnie |
| 2 | `02-publish-github.mp4` | GitHub Desktop: thêm folder, tạo repository, commit, publish dạng Public | Claude (hỏi trước khi publish) |
| 3 | `03-go-live.mp4` | Repo trên github.com: Settings, Pages, Deploy from a branch, `main`, `/(root)`, Save; mở link live | Claude nếu extension kết nối, không thì Winnie |

Prompt đoạn 1:

```
These are my project context files. Suggest a folder structure with README.md and AGENTS.md. Wait for my OK.
```

README.md và AGENTS.md viết bằng tiếng Việt, theo ngôn ngữ của brief. Công cụ AI tự đề xuất cấu trúc, nên tên folder của mỗi người có thể khác video. File đính kèm có được chép nguyên văn vào folder hay không: `[to confirm]` lúc quay.

Trang live hiện README.md (GitHub Pages tự dựng trang từ README khi folder không có `index.html`) `[to confirm]` lúc quay đoạn 3.

## Chuẩn bị trước khi quay

1. Dọn bản quay dở: đóng cửa sổ TextEdit không lưu, bỏ folder `Desktop/my-projects` (Claude hỏi trước khi bỏ).
2. Bật Do Not Disturb, ẩn hoặc đóng app có thông tin riêng, đóng sidebar của Claude.
3. Đăng nhập GitHub Desktop; đăng nhập github.com trong Chrome.
4. Kết nối extension Claude in Chrome nếu muốn Claude tự bấm ở đoạn 3.
5. Mỗi đoạn: `Cmd+Shift+5`, Record Selected Portion, khung vừa khít cửa sổ đang dùng, lưu vào `lessons/01-design-process-with-ai/demo/raw/`.

## Hậu kỳ

- `ffmpeg` cắt khoảng chết, tua nhanh phần chờ, xuất H.264, mỗi file dưới 20 MB.
- Máy không có bộ lọc chữ của ffmpeg, nên chú thích dựng thành ảnh PNG bằng Chrome headless rồi chồng lên video. Chú thích bằng tiếng Anh, khớp chữ trên slide.
- Mỗi video một ảnh bìa lấy từ khung cuối.
- Claude xem lại từng khung để tìm email, thông báo, tên file riêng trước khi upload. Thấy thì cắt hoặc che.

## Đầu ra

- `lessons/01-design-process-with-ai/demo/`: ba video, `README.md` ghi các bước, prompt, link repo mẫu và trang live. `lessons/01-design-process-with-ai/demo/raw/` (video gốc) không commit.
- Ba slide mới ngay sau slide Homework (`0d00e120`) của deck Lesson 1.1, mỗi slide một video, chạy khi bấm.
- Repo `my-projects` (Public) trên GitHub của Winnie, chứa các file trong folder `my-projects`.
- Slide outline và lesson cập nhật cùng lượt. Commit và push chỉ khi Winnie yêu cầu.

## Rủi ro

- Video, deck và repo `my-projects` đều public; asset đã upload lên deck không gỡ được.
- Tên tài khoản GitHub `vannguyen2910` hiện trong video. Brief và context đã public trên site khoá học nên không lộ gì thêm.
- Tab Code của app Claude cần gói trả phí; cách làm cho tài khoản miễn phí: `[to confirm]`.

## Ngoài phạm vi

Giọng đọc, nhạc nền, phiên bản Windows, đăng lên YouTube.

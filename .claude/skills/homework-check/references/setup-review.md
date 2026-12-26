# Review bài setup (skill, agent, hub)

Dùng khi đề là bài setup. Bảng Đạt, Chưa đạt chỉ trả lời “có hay không”. Phần này trả lời “làm tốt tới đâu”, và không đổi kết quả trong bảng.

Đọc hết file agent, từng `SKILL.md`, rules của project, `README.md`, `lesson-learned/` và trang hub trước khi viết ý nào.

## Câu hỏi

**Agent**
- Có đúng một vai, một việc lặp lại? Số task có khớp với số skill?
- Có khai `tools` đúng với vai? Còn `Bash`, `Write`, `Edit` mà việc không cần? Giới hạn chỉ viết bằng lời?
- Có chỗ dừng chờ người duyệt?
- Description chỉ nói làm gì và khi nào gọi, hay ôm cả cách làm?

**Skill**
- Description có dài (trên khoảng 450 ký tự) hoặc trùng việc nhau?
- Có nói khi nào không dùng?
- Đã chạy thử chưa, kết quả đã commit chưa?
- Claim có nguồn, thiếu dữ liệu thì ghi gì?
- Có bước nào tốn token quá mức, hoặc còn template mẫu chưa xoá?

**Hub**
- Người xem lần đầu có biết product cho ai, giải vấn đề gì, đang tới đâu?
- Có trang trống hoặc link tới file chưa viết?
- Kết quả làm được nhiều nhất đã có trên hub chưa?
- Có mục nào chỉ người làm project mới cần?

Không có agent, skill hoặc hub thì bỏ nhóm đó, không viết cho đủ.

## Kiểm chứng trước khi viết

- Mỗi ý phải dựa trên file và dòng đã đọc. Mentor hỏi thì chỉ được ngay chỗ đó.
- Trước khi ghi “chưa làm” hoặc “chưa chạy”, tìm dấu vết ở file khác (`lesson-learned/`, `README.md`, log commit). Có dấu vết thì ghi “chưa commit”.
- Số trang, số mục, độ dài description đếm bằng lệnh, khớp giữa bảng và feedback.
- Điều nói về cách công cụ hoạt động thì kiểm tài liệu chính thức và gắn link.
- Điều không kiểm được nằm ở “Không kiểm tra được”.

## Giọng feedback

- Phần học viên đọc **không xưng hô**: không “em”, “bạn”, “mình”. Viết thẳng vào việc: “Thêm `.obsidian/` vào `.gitignore`.”
- Nói thấy gì, vì sao quan trọng, làm gì. Ý trừu tượng thì thêm một ví dụ ngắn.
- **Concrete nhưng generic.** Viết ở mức cách làm, để học viên tag lại và dùng cho bài sau, không viết thành chi tiết của riêng bài này. Không dẫn insight ID, mã quote, số section hay tên file cụ thể (như `I01`, `P04-040`, `O1`) trong cả phần học viên đọc lẫn "Ghi chú cho mentor". Ngoại lệ là tên file khi cần chỉ chỗ phải sửa. Mỗi ý kết thúc bằng một takeaway dùng lại được, ví dụ "insight nào cũng kèm ai nói ngược lại".
- **Thuật ngữ business, product, design giữ tiếng Anh**: section, folder, participant, problem, trip, organiser, reviewer, turn, insight, recommendation, human in charge. Động từ và liên từ giữ tiếng Việt. Nếu `lint_vi.py` báo ERROR vì một thuật ngữ tiếng Anh đúng quy tắc này, giữ nguyên thuật ngữ, tránh dùng chữ đó trong report và báo mentor sửa rule, không đổi sang tiếng Việt.
- **Bài có AI soạn thì phải có human in charge.** Kiểm cột "Who" (hoặc tương đương) có tên một người cụ thể, có dòng reviewer kèm ngày, và mỗi recommendation có quyết định Accept, Change hoặc Drop (hay lý do chưa quyết). Thiếu thì ghi vào "What needs to improve".
- Không khen chung chung. Mỗi ý “What went well” chỉ ra một việc học viên đã làm.

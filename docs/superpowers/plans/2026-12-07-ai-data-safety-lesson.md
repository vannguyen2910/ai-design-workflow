# AI Data Safety Lesson Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sau 60 phút, người không chuyên dùng được AI an toàn, từ prompt tay cho đến tự set up một automation.

**Architecture:** Đi từ prompt tay đến automation trên cùng một sơ đồ Input → Process → Output. Bài thực hành chính là rà một automation.

**Tech Stack:** Markdown trong `lessons/`, Artifact Slides cho deck.

**Spec:** `learning/reference/data-safety/AI an toàn cho non tech.md`, `learning/reference/data-safety/ai-data-safety.md`, `learning/reference/data-safety/ai-data-safety-activity.md`

## Global Constraints

- Nội dung tiếng Việt đi qua skill `vi-edit`; `lint_vi.py` phải còn 0 ERROR.
- Xưng hô: "chúng ta" cho cả nhóm, "bạn" cho học viên.
- Không dùng tên công cụ AI cụ thể trong lesson, trừ khi là tên nguồn trích.
- Không ghi thời lượng trên slide, trừ slide milestone của activity.
- Lớp có cả designer và người làm product, nên ví dụ không gắn với một vai trò.
- Giữ nguyên mức chắc chắn của evidence trong research. Không đưa số [chưa kiểm chứng] lên slide.
- Vẽ lại hai sơ đồ theo style của deck. Không đưa ảnh chụp từ video lên slide.

## Review Focus

- Học viên tưởng chỉ prompt mới chứa dữ liệu mật: sơ đồ phải chỉ ra cả file đính kèm, context, tool và output.
- Học viên ra về sợ hơn lúc vào: mỗi rủi ro đi kèm một việc làm được.
- Học viên kể dữ liệu mật thật trong activity: chỉ kể loại thông tin.
- Người không dùng repo bị lạc ở phần guardrail: phần repo ghi rõ dành cho ai.
- Học viên tin rằng tắt train là an toàn: nói rõ dữ liệu vẫn được lưu.
- Học viên set up automation rồi quên: mỗi automation có người phụ trách, cách tắt và lịch rà.

## Khung 60 phút

| Phút | Phần | Học viên mang về | Cách dạy |
|---|---|---|---|
| 0-5 | Mở đầu | Không bấm gì vẫn có thể lộ dữ liệu | Chuyện EchoLeak |
| 5-9 | Nỗi lo của chúng ta | Mình đang lo gì | Một câu hỏi: bạn định paste hay kết nối gì rồi lại thôi? |
| 9-19 | Input → Process → Output | Dữ liệu mật nằm ở đâu, đi đâu | Dựng sơ đồ từng lớp, gộp Monitor, Track, Show |
| 19-29 | Manual prompting | Xanh, vàng, đỏ và cách che dữ liệu | Phân loại thẻ theo cặp, sửa một prompt lộ dữ liệu |
| 29-45 | Automation | Set up automation có giới hạn | Ba điều kiện nguy hiểm, rồi cặp rà một automation |
| 45-54 | Guardrail | Rào không phụ thuộc trí nhớ, và việc cần làm khi lỡ lộ | Workspace và repo |
| 54-60 | Kết và Q&A | Một thói quen và một guardrail sẽ làm tuần này | Mỗi người ghi hai dòng |

Checklist set up chi tiết chuyển thành tài liệu mang về trong practice.

**Nguồn cho phần mở đầu.** EchoLeak (CVE-2025-32711) do Aim Security công bố tháng 06/2025: một email được soạn sẵn có thể khiến trợ lý AI trong bộ văn phòng gửi dữ liệu ra ngoài mà người nhận không bấm gì. Lỗi đã được vá. Microsoft cho biết chưa ghi nhận bị khai thác ngoài thực tế ([The Hacker News](https://thehackernews.com/2025/06/zero-click-ai-vulnerability-exposes.html), [bài phân tích](https://arxiv.org/html/2509.10540v1)) [tóm tắt, mở lại nguồn trước khi lên slide].

## Hướng visual

| Visual | Giải chỗ khó nào |
|---|---|
| Một system map Input → Process → Output, lớn dần qua bốn layer: bản đồ, chấm đỏ dữ liệu mật, ba điều kiện nguy hiểm, ổ khoá | Học viên chỉ học cách đọc một lần |
| Cây bản sao | Monitor, track, show |
| Cây quyết định "paste được không?" | Bảng ba màu |
| Prompt trước và sau, tô đỏ phần lộ | Che dữ liệu |
| Ba vòng tròn giao nhau | Ba điều kiện nguy hiểm |
| Flow trước và sau khi thêm cổng duyệt | Bài automation |
| Timeline bốn bước | Lỡ gửi nhầm |

Bản đồ đủ ổ khoá xuất thành một trang mang về. Không dùng chart số liệu.

## Nội dung ba phần chính

**Input → Process → Output**

| Lớp | Gồm gì | Ví dụ dữ liệu mật |
|---|---|---|
| Input | Prompt, file đính kèm, context và quy tắc, tài liệu được truy xuất (RAG) | Hợp đồng, danh sách khách, cách làm riêng của công ty |
| Process | Model, bộ nhớ, tool, agent gọi thêm agent | Chat được lưu, agent đọc cả folder |
| Output | Câu trả lời, file mới, thư gửi đi, dữ liệu ghi vào database | Bản tóm tắt vẫn còn tên khách, link chia sẻ mở công khai |

Bạn ghi Input và Process. Mình thêm Output vì dữ liệu còn đi tiếp từ đó, như các mũi tên đi ra trong hình 1. Dữ liệu train nằm ngoài tầm tay người dùng, trừ cài đặt cho hay không cho train.

**Monitor, Track, Show** (rút gọn từ hình 2 cho người không chuyên)

| Việc | Câu tự hỏi |
|---|---|
| Monitor | Mình đưa gì vào và lấy gì ra: upload, download, copy-paste? |
| Track | Bản sao nào được tạo ra, và đang nằm ở đâu? |
| Show | Nếu được hỏi, mình kể lại được dữ liệu đã đi đâu và ai xem được không? |

Hàng "Workload" trong hình 2 là việc của người làm hệ thống, nên chỉ nhắc một câu.

**Automation**

Ba điều kiện nguy hiểm, theo [Simon Willison](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) [tóm tắt]: agent đọc được dữ liệu mật, đọc nội dung lạ, và gửi được ra ngoài. Có đủ cả ba thì một câu lệnh gài sẵn có thể lấy được dữ liệu. Hãy bỏ ít nhất một, thường dễ nhất là đường gửi ra ngoài.

| Bước set up | Câu tự hỏi |
|---|---|
| Quyền đọc | Automation có cần đọc cả hộp thư hay cả folder không? |
| Nội dung lạ | Email, trang web, file của người ngoài lọt vào ở đâu? |
| Quyền làm | Việc nào không hoàn tác được (gửi, xoá, đăng, trả tiền) và ai duyệt? |
| Connector, plugin | Ai làm ra, đòi quyền gì? |
| Chạy thử | Đã chạy bằng dữ liệu giả chưa? |
| Tắt và rà | Ai phụ trách, tắt ở đâu, xem log ở đâu, khi người đó nghỉ thì thu hồi quyền thế nào? |

Bài thực hành (In class): mỗi cặp nhận automation "đọc email khách, tóm tắt, tự trả lời", đánh dấu dữ liệu mật, chỗ nội dung lạ lọt vào và chỗ cần người duyệt, rồi sửa lại. Cặp làm được là đạt outcome của buổi.

**Guardrail**

| Cho ai | Rule |
|---|---|
| Mọi người | Tài khoản công ty, bật MFA, bảng ba màu, một người để hỏi |
| Có repo | Chỉ owner tạo repo public, bắt buộc 2FA, bật push protection, `.env` vào `.gitignore`, hạn mức chi tiêu cho key |

Phần "hack vào repo" chỉ dạy cách phòng, không dạy cách tấn công.

## File

- Create: `lessons/07-ai-data-safety/ai-data-safety-lesson.md`: lý thuyết, sơ đồ, ví dụ cho học viên.
- Create: `lessons/07-ai-data-safety/ai-data-safety-slide-outline.md`: slide và speaker notes.
- Create: `lessons/07-ai-data-safety/ai-data-safety-practice.md`: bài tập, ghi "(Homework)" hoặc "(In class)".
- Create: deck Artifact Slides theo outline.

Số `07` là tạm. Đổi nếu lesson này đứng ở chỗ khác trong khoá, hoặc là workshop rời.

### Task 1: Slide outline

**Files:** Create `lessons/07-ai-data-safety/ai-data-safety-slide-outline.md`

- [ ] Đọc slide outline của một lesson gần nhất để theo đúng format field.
- [ ] Viết outline theo bảng "Khung 60 phút", theo khung này, có kiểm tra lại nguồn của phần mở đầu và speaker notes.
- [ ] Chạy `vi-edit`, rồi `lint_vi.py <file>`. Kỳ vọng: 0 ERROR.
- [ ] Gửi Winnie duyệt trước khi làm tiếp.

### Task 2: Lesson và practice

**Files:** Create `ai-data-safety-lesson.md`, `ai-data-safety-practice.md`

- [ ] Viết lesson khớp từng phần với outline đã duyệt.
- [ ] Viết practice: (In class) phân loại thẻ và rà một automation; (Homework) rà cài đặt tài khoản và link chat đã chia sẻ, rà một automation của chính mình. Kèm checklist set up làm tài liệu mang về.
- [ ] Chạy `lint_vi.py lessons/07-ai-data-safety`. Kỳ vọng: 0 ERROR.

### Task 3: Deck

- [ ] Dựng deck bằng skill `teaching:teaching-slide-deck`, vẽ lại hai sơ đồ.
- [ ] Đối chiếu từng slide với outline và lesson, rồi sửa cho khớp.

Commit chỉ khi Winnie yêu cầu.

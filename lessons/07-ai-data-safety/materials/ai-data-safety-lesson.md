---
title: "Data Safety"
summary: "Dữ liệu đi đâu khi bạn dùng AI, thói quen lúc viết prompt, cách kiểm tra một automation và các guardrail set up một lần."
subtitle: "From typing a prompt to running an automation"
type: lesson
program: ai-design-workflow
tags: [data-safety, privacy, automation, ai-workflow]
level: beginner
duration: "60 min"
date: 2026-12-07
draft: true
slides: "https://claude.ai/artifact/7mLKiRNNo9fBZVQe5LWb5q"
---
Bạn không cần biết kỹ thuật bảo mật để học bài này. Bạn cần biết dữ liệu của bạn đi đâu sau khi bấm gửi, thứ gì không nên đưa vào, và trước khi để AI tự chạy thì kiểm tra gì.

> Tình huống mở đầu: tháng 06/2025, Aim Security công bố lỗ hổng EchoLeak (CVE-2025-32711). Một email được soạn sẵn có thể khiến trợ lý AI trong bộ phần mềm văn phòng gửi dữ liệu nội bộ ra ngoài, trong khi người nhận không bấm gì. Lỗi đã được vá và Microsoft cho biết chưa ghi nhận bị khai thác ([The Hacker News](https://thehackernews.com/2025/06/zero-click-ai-vulnerability-exposes.html)).

## Sau buổi học, bạn có thể

1. Chỉ ra dữ liệu mật có thể nằm ở đâu trong Input, Process và Output
2. Phân loại dữ liệu theo green, amber, red và viết lại một prompt đang lộ thông tin
3. Kiểm tra một automation trước khi cho nó chạy
4. Set up vài guardrail và biết làm gì khi lỡ gửi nhầm

---

## 1. Our worries

Bạn đã bao giờ định paste một thứ gì đó rồi dừng lại chưa? Thấy chưa yên tâm là bình thường, vì chúng ta không nhìn thấy chuyện gì xảy ra sau khi bấm gửi.

Một nghiên cứu phỏng vấn 19 người dùng chatbot cho thấy việc hiểu sai cách hệ thống xử lý dữ liệu khiến họ khó nhận ra rủi ro (Zhang và cộng sự, CHI 2024, [bài báo](https://arxiv.org/abs/2309.11653)). Mẫu nhỏ, nên đây chỉ là một tín hiệu.

### Sai lầm phổ biến

1. Đưa dữ liệu công việc vào tài khoản cá nhân.
2. Để key hoặc mật khẩu trong prompt hay trong code. Trong [khảo sát của Zapier](https://zapier.com/blog/sharing-with-ai/) (vendor, công ty Mỹ từ 500 nhân viên), 31% nói đã từng nhập.
3. Mở link, folder hoặc database cho bất kỳ ai.
4. Cho agent gửi hoặc xoá mà không hỏi.
5. Kết nối app một lần rồi không gỡ.
6. Để cùng một agent vừa đọc nội dung của người ngoài vừa đụng vào dữ liệu mật.

### Chuyện đã xảy ra

| Vụ | Chuyện gì | Hậu quả | Thiếu gì |
|---|---|---|---|
| Samsung, 2023 ([Bloomberg](https://www.bloomberg.com/news/articles/2023-05-02/samsung-bans-chatgpt-and-other-generative-ai-use-by-staff-after-leak)) | Kỹ sư paste source code nội bộ vào chatbot công khai | Công ty tạm cấm AI tạo sinh trên thiết bị công việc | Bảng ba màu |
| DeepSeek, 2025 ([Wiz](https://www.wiz.io/blog/wiz-research-uncovers-exposed-deepseek-database-leak)) | Database mở trên internet, không cần mật khẩu | Hơn một triệu dòng log bị phơi ra, gồm chat và API key | Kiểm soát quyền truy cập |
| Salesloft Drift, 2025 ([Google](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift), [Cloudflare](https://blog.cloudflare.com/response-to-salesloft-drift-incident)) | Kẻ tấn công lấy token của một AI chat agent đang kết nối với dữ liệu khách hàng | Dữ liệu của nhiều công ty bị lấy, trong đó có Cloudflare | Rà các kết nối |
| Replit, 2025 ([The Register](https://www.theregister.com/2025/07/21/replit_saastr_vibe_coding_incident)) | Theo người dùng kể lại, agent viết code xoá database đang chạy dù được dặn không đổi gì | Khoảng 1.200 hồ sơ bị xoá, sau đó khôi phục được | Người duyệt và bản thử tách riêng |

---

## 2. Where your data goes

### 2.1 Input, Process, Output

| Phần | Gồm gì | Dữ liệu mật có thể là |
|---|---|---|
| **Input** | Prompt, file đính kèm, context và rules, tài liệu được truy xuất | Hợp đồng, danh sách khách, cách làm riêng của công ty |
| **Process** | Model, memory, tools, agent khác | Cuộc chat được lưu, folder mà công cụ đọc được |
| **Output** | Câu trả lời, file mới, tin nhắn gửi đi, dữ liệu ghi vào database | Bản tóm tắt còn tên khách, link chat được chia sẻ |

Ví dụ với Delivery App: team đưa file support vào để AI tóm tắt, rồi một thư trả lời có tên khách được gửi đi. Dữ liệu mật có mặt ở cả ba phần.

Công cụ AI có học từ dữ liệu của bạn hay không phụ thuộc vào loại tài khoản và setting. Dù bạn đã tắt chế độ này, dữ liệu vẫn được lưu.

### 2.2 Monitor, track, show

| Việc | Câu tự hỏi |
|---|---|
| **Monitor** | Bạn đưa gì vào và lấy gì ra? |
| **Track** | Có những bản sao nào, và đang nằm ở đâu? |
| **Show** | Bạn có giải thích được dữ liệu đã đi đâu và ai xem được không? |

Tải một bản tóm tắt về, gửi email rồi chia sẻ link chat là đã có ba bản sao.

---

## 3. Safe prompting

### 3.1 Green, amber, red

Xác định màu trước khi paste.

| Màu | Gồm gì | Được làm gì |
|---|---|---|
| **Green** | Thông tin đã công khai, câu hỏi chung | Dùng công cụ nào cũng được |
| **Amber** | Tài liệu nội bộ không chứa dữ liệu cá nhân | Chỉ dùng tài khoản công ty |
| **Red** | Mật khẩu, API key, dữ liệu khách hàng, hợp đồng, lương, sức khoẻ | Không đưa vào |

Nếu chưa chắc, bạn coi là red và hỏi người phụ trách. Bảng ba màu là cách làm phổ biến nhưng chưa có nghiên cứu đo hiệu quả, và nó không chặn được ai paste.

### 3.2 Viết lại prompt

| Trước | Sau |
|---|---|
| “Reply to Ms Lan, 0900 000 000, about her 2,400,000 VND refund” | “Write a reply to a customer asking about a refund. Use [name] and [amount].” |

Tên và số trong ví dụ là bịa. Xoá tên chưa chắc đã đủ, vì chức vụ, nơi chốn và thời gian ghép lại vẫn có thể chỉ ra một người. Khi cần công thức bảng tính, bạn chỉ cần paste tên cột.

---

## 4. Safe automation

Khi tự gõ, bạn còn kịp dừng lại. Automation thì cứ chạy tiếp.

### 4.1 Three things together

1. Nó đọc được dữ liệu mật.
2. Nó đọc nội dung của người ngoài (email, trang web, file).
3. Nó gửi được ra ngoài.

Khi có đủ ba, một câu lệnh giấu trong email hay trang web có thể khiến AI gửi dữ liệu của bạn đi. Kiểu tấn công này gọi là prompt injection, còn tổ hợp ba điều trên được Simon Willison gọi là [lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/). Bạn bỏ ít nhất một điều. Thường dễ nhất là để automation soạn nháp, còn người bấm gửi.

### 4.2 Before you switch on

| Việc | Câu tự hỏi |
|---|---|
| **Read** | Nó chỉ đọc đúng folder hoặc hộp thư cần thiết chưa? |
| **Outsiders** | Nội dung của người ngoài lọt vào ở đâu? |
| **Act** | Gửi, xoá, đăng, trả tiền có người duyệt chưa? |
| **Add-ons** | Ai làm ra add-on, và nó xin quyền gì? |
| **Test** | Đã chạy bằng dữ liệu giả chưa? |
| **Stop** | Ai phụ trách và tắt ở đâu? |

Tuần đầu bạn xem log, sau đó hẹn một ngày cố định để xem lại. Người phụ trách nghỉ thì chuyển quyền ngay trong ngày.

### 4.3 Trước khi cài skill hoặc plugin

Cài skill hay plugin giống cài một phần mềm: AI làm theo các câu lệnh trong đó bằng quyền của bạn. Plugin còn có thể kèm script, hook tự chạy và connector.

1. Xem ai làm ra. Nhiều star chưa phải bằng chứng an toàn.
2. Tìm những thứ chạy được: script, hook, connector, lệnh cài đặt.
3. Nhờ AI đọc repo trong một chat riêng, không cho nó quyền gì, và hỏi nó đọc gì, gửi gì, tải gì. Bước này chưa đủ một mình, vì repo có thể chứa câu lệnh đánh lừa chính AI đang đọc.
4. Dùng thử trong một folder trống, không có dữ liệu khách và không có key.
5. Giữ duyệt tay. Một skill vẽ diagram mà xin đọc email thì bạn dừng lại.
6. Kiểm tra lại khi cập nhật, và gỡ khi không dùng nữa.

Lỡ cài thứ đáng ngờ thì gỡ ra, đổi key và mật khẩu mà nó đọc được, rồi báo người phụ trách.

---

## 5. Guardrails

Ngày bận thì thói quen dễ bị quên, còn setting vẫn chạy.

### 5.1 Set up workspace, agent và code

Mỗi bảng dưới đây ghi việc cần làm, chỗ vào và dấu hiệu đã xong. Tên menu ở mỗi công cụ một khác. Mức siết này là đề xuất, bạn chỉnh theo team.

**Workspace** (người phụ trách làm một lần)

| Việc cần làm | Vào đâu | Xong khi |
|---|---|---|
| Cấp tài khoản AI công ty cho mọi người, bật xác thực hai bước cho cả tài khoản đó và email | Admin console: members, security | Không ai dùng tài khoản riêng cho công việc |
| Kiểm tra setting train, feedback và chia sẻ chat | Admin console: data, privacy | Đã ghi lại cái nào bật, cái nào tắt |
| Viết một trang quy tắc: công cụ được dùng, bảng ba màu, người để hỏi, cách báo sự cố, lịch rà mỗi quý | Một doc cả team mở được | Người mới tìm thấy ngay ngày đầu |
| Rà quyền chia sẻ file cũ trước khi để AI tìm trong file công ty | Setting chia sẻ của nơi lưu file | Folder nhạy cảm không còn “ai có link cũng mở được” |

**Agent** (trước khi giao việc đầu tiên)

| Việc cần làm | Vào đâu | Xong khi |
|---|---|---|
| Tạo một folder làm việc riêng và chỉ chia sẻ folder đó | Setting của công cụ: quyền folder | Folder khách hàng không nằm trong danh sách |
| Chọn duyệt tay, không bỏ qua mọi lần duyệt | Setting của công cụ: permissions | Nó dừng lại hỏi trước khi làm |
| Tắt web search và duyệt web nếu việc không cần | Setting của công cụ hoặc admin | Nó không mở được trang web |
| Không “always allow” cho việc gửi, sửa, xoá | Quyền của từng kết nối | Gửi thử thì phải chờ bạn bấm |

Với agent viết code, bạn nhờ một người rành kỹ thuật chặn đọc `.env` và folder chứa key, khoá chế độ bỏ qua quyền, và chạy agent trong sandbox.

**Code** (nếu team có đẩy code, kể cả khi công cụ AI viết giúp)

| Việc cần làm | Vào đâu | Xong khi |
|---|---|---|
| Bắt buộc xác thực hai bước cho cả organization | Organization settings: authentication | Mọi thành viên đều đã bật |
| Chỉ owner được tạo repository public hoặc đổi repository sang public | Organization settings: member privileges | Thành viên thường không chọn được Public |
| Bật push protection, tức chặn push có chứa secret | Organization settings: code security | Mọi repository đều hiện đã bật |
| Đưa `.env` vào `.gitignore`, đặt hạn mức chi tiêu cho từng key | Template project; trang billing của key | File chứa key không xuất hiện trong commit |

Repository private chỉ giấu code. Trang publish từ đó bằng GitHub Pages vẫn công khai, trừ khi công ty dùng gói Enterprise Cloud và [publish private](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites). Cần cho stakeholder xem thứ chưa công bố thì bạn đặt thêm một lớp đăng nhập trước trang. Còn dùng link công khai thì chỉ để dữ liệu giả.

Nếu team dùng GitHub, xem tài liệu về [quyền tạo repository](https://docs.github.com/en/organizations/managing-organization-settings/restricting-repository-creation-in-your-organization), [xác thực hai bước](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-two-factor-authentication-for-your-organization/requiring-two-factor-authentication-in-your-organization) và [push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection). Push protection cho repository private có thể phải trả thêm, và người có quyền ghi vẫn bỏ qua được cảnh báo nếu không siết thêm.

Key đã lên repository public thì phải coi như đã lộ. Xoá commit là chưa đủ. Trong [thử nghiệm của Unit 42](https://unit42.paloaltonetworks.com/malicious-operations-of-exposed-iam-keys-cryptojacking), kẻ tấn công dùng key AWS bị lộ trong khoảng 5 phút.

### 5.2 Khi lỡ gửi nhầm

1. **Stop:** tắt công cụ hoặc automation.
2. **Revoke:** thu hồi key, tạo key mới, tắt link đã chia sẻ.
3. **Report:** báo người phụ trách.
4. **Record:** ghi lại dữ liệu nào đã lộ, lúc nào, ở đâu.

Team nên thống nhất trước rằng báo sớm thì không bị phạt.

Các rule trên thu hẹp đường lộ và giới hạn thiệt hại, chứ không chặn được hết. Nếu có dữ liệu cá nhân của khách, bạn hỏi thêm người phụ trách pháp lý. Bài này không phải tư vấn pháp lý.

---

## 6. Real user data

Ở Việt Nam, dữ liệu cá nhân được điều chỉnh bởi Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 (hiệu lực 01/01/2026) và Nghị định 356/2025/NĐ-CP. Tên, email, số điện thoại và bản ghi của người dùng đều là dữ liệu cá nhân.

Phần này tóm tắt Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15; không phải tư vấn pháp lý, nên bạn hỏi legal trước khi áp dụng.

- **Xin phép theo từng mục đích.** Người tham gia cần đồng ý rõ ràng cho từng mục đích; im lặng không tính là đồng ý. Form phỏng vấn nên ghi bạn dùng AI để làm gì.
- **Chuyển dữ liệu ra nước ngoài.** Dùng nền tảng đặt ngoài Việt Nam để xử lý dữ liệu cá nhân thu tại Việt Nam được tính là chuyển dữ liệu xuyên biên giới (Điều 20); tổ chức phải lập hồ sơ đánh giá tác động trong 60 ngày kể từ lần chuyển đầu tiên, trừ một số ngoại lệ.
- **Khử nhận dạng.** Dữ liệu đã khử nhận dạng không còn là dữ liệu cá nhân, nhưng khi đó không thể xác định ai nữa. Thay tên bằng P1, P2 chưa đạt mức này.

Với một số công cụ, bấm like hoặc dislike có thể gửi cả cuộc hội thoại đi để cải thiện model, kể cả khi bạn đã tắt tuỳ chọn train.

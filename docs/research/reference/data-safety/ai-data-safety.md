# AI data safety cho người không chuyên ở startup và SME

Tra cứu ngày 07/12/2026. Điều khoản của nhà cung cấp và văn bản pháp lý thay đổi nhanh, vì vậy bạn nên kiểm tra lại trước khi đưa lên slide.

Ký hiệu độ chắc chắn:

- **[A]** đã mở trang gốc và đối chiếu.
- **[B]** chỉ thấy qua tóm tắt tìm kiếm hoặc nguồn thứ cấp.
- **[Suy luận]** nhận định của người viết, không phải phát hiện từ nguồn.

## Tóm tắt

1. Ở micro-story về API key, công cụ chặn đã có sẵn, nhưng mặc định chưa đủ chặt. Người đẩy code tự tắt hoặc vượt qua được.
2. Key đã lên public thì phải coi như đã lộ. Trong thử nghiệm của Unit 42, kẻ tấn công dùng key AWS trong vòng 5 phút [A].
3. Ở micro-story về paste vào prompt, không có cách nào kiểm soát hết. Cách giảm được nhiều nhất là cấp tài khoản công ty, chia dữ liệu thành ba màu và nói rõ màu đỏ gồm những gì [Suy luận].
4. Nỗi lo của người dùng một phần đến từ việc hiểu sai cách AI xử lý dữ liệu [A]. Giải thích đúng "ai giữ, giữ bao lâu, có dùng để train không" có thể giúp họ bớt hoang mang [Suy luận, chưa kiểm chứng].

## 1. Người dùng không chuyên đang nghĩ gì?

- Zhang và cộng sự (CHI 2024) phỏng vấn 19 người dùng chatbot. Hiểu sai về cách hệ thống xử lý dữ liệu và thiết kế kiểu dark pattern khiến họ khó nhận ra rủi ro [A]. Mẫu nhỏ. [Nguồn](https://arxiv.org/abs/2309.11653)
- Chưa tìm được nghiên cứu nào đo "panic" của người không chuyên khi dùng AI. Đây là khoảng trống, nên phỏng vấn học viên.

## 2. Bức tranh sự cố

**Số liệu chung**

- Verizon DBIR 2026: tỷ lệ nhân viên dùng AI chưa được công ty duyệt tăng từ 15% lên 45% trong một năm [A]. [Nguồn](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds)
- Cũng theo DBIR 2026, yếu tố con người có mặt trong 62% vụ xâm phạm, và 67% người dùng AI làm việc qua tài khoản không thuộc công ty [B]. [Nguồn](https://www.helpnetsecurity.com/2026/05/25/lessons-from-verizon-dbir-2026-findings/)
- IBM 2025: một phần năm tổ chức báo có sự cố liên quan shadow AI. Mức dùng shadow AI cao đi kèm chi phí sự cố cao hơn khoảng 670.000 USD [B]. [Nguồn](https://newsroom.ibm.com/2025-07-30-ibm-report-13-of-organizations-reported-breaches-of-ai-models-or-applications,-97-of-which-reported-lacking-proper-ai-access-controls)

**Phân loại theo nguyên nhân**

| Nguyên nhân | Ví dụ | Người dùng kiểm soát được? |
|---|---|---|
| Paste dữ liệu mật vào chatbot | Kỹ sư Samsung đưa source code vào ChatGPT, 2023 [B, chưa tra lại lần này] | Có |
| Bấm chia sẻ đoạn chat | Khoảng 4.500 chat chia sẻ của ChatGPT hiện trên Google, 07/2025 [B] | Có |
| App bên thứ ba cấu hình sai | App Chat & Ask AI lộ khoảng 300 triệu tin nhắn, đầu 2026 [B] | Một phần, qua việc chọn app |
| Đẩy key lên repo public | Xem mục 3 | Có |
| Lỗi hoặc prompt injection ở công cụ | Check Point công bố lỗ hổng rò dữ liệu của ChatGPT, đã vá 02/2026 [B] | Gần như không |

Nguồn của hai dòng giữa và dòng cuối là tổng hợp thứ cấp ([danh sách](https://topaithreats.com/incidents/INC-25-0006-chatgpt-shared-links-indexed-data-exposure/)). Tra báo gốc trước khi giảng.

## 3. Micro-story 1: lỡ đẩy API key lên public repo

**Quy mô**

- GitGuardian: khoảng 29 triệu secret mới trên GitHub public trong 2025, tăng 34%. Secret của các dịch vụ AI tăng 81% [A].
- Commit có Claude Code hỗ trợ lộ secret ở mức khoảng 3,2%, gấp đôi mức nền [A]. Số này chưa chứng minh công cụ là nguyên nhân.
- 64% secret còn hiệu lực từ 2022 vẫn chưa bị thu hồi vào 2026 [A]. [Nguồn](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026-pr/)

**GitHub đang chặn đến đâu** [A] ([push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection), [cho cá nhân](https://docs.github.com/en/code-security/how-tos/secure-your-secrets/prevent-future-leaks/push-protection-for-users))

- Push protection cho cá nhân được bật sẵn khi đẩy lên repo public, nhưng người dùng tự tắt được.
- Push protection ở cấp repo hoặc org mặc định tắt. Admin phải bật.
- Mặc định, ai có quyền ghi đều bỏ qua được cảnh báo sau khi chọn lý do. Muốn chặt hơn thì bật delegated bypass.
- Với repo private, tính năng cấp repo cần GitHub Secret Protection. Giá chưa kiểm tra.

**Mức siết đề xuất cho team không có security** [Suy luận]

1. Trong org, giới hạn quyền tạo repo public và đổi visibility cho một đến hai người.
2. Bật push protection cho toàn org và delegated bypass nếu gói hỗ trợ.
3. Thêm pre-commit scan (gitleaks hoặc tương đương) vào template repo. Người dùng bỏ qua được hook này, nên đây chỉ là lớp phụ.
4. Để key trong biến môi trường, thêm `.env` vào `.gitignore` sẵn trong template.
5. Đặt hạn mức chi tiêu cho từng API key để thiệt hại có trần.

**Khi đã lộ**

1. Thu hồi key ngay và tạo key mới. Xoá commit hoặc chuyển repo về private là chưa đủ.
2. Kiểm tra log sử dụng và hoá đơn.
3. Báo cho người phụ trách, không đổ lỗi, để lần sau người ta còn dám báo.

AWS có thể tự gắn chính sách cách ly cho key bị lộ, nhưng chính sách đó chỉ chặn một số dịch vụ [A]. [Nguồn](https://unit42.paloaltonetworks.com/malicious-operations-of-exposed-iam-keys-cryptojacking)

## 4. Micro-story 2: dặn không paste nhưng không kiểm soát hết

**Điều khoản theo gói**

| Công cụ | Tài khoản cá nhân | Tài khoản doanh nghiệp |
|---|---|---|
| ChatGPT | Mặc định dùng chat để train, tắt được ở "Improve the model for everyone" [A] | Mặc định không train [A]. Chat đã xoá được gỡ trong 30 ngày [A] |
| Claude | Cho train thì giữ 5 năm, không cho thì giữ 30 ngày [A] | Gói thương mại và API không áp dụng chính sách này [A] |
| Gemini | Có người review một phần chat, bản đã review giữ đến 3 năm. Google dặn đừng nhập thông tin mật [A] | Workspace không dùng dữ liệu để train hay cho người review ngoài domain khi chưa được phép [B] |

Nguồn: [OpenAI](https://openai.com/enterprise-privacy), [Anthropic](https://www.anthropic.com/news/updates-to-our-consumer-terms), [Gemini](https://support.google.com/gemini/answer/13594961), [Workspace](https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub).

"Không train" khác với "không lưu". Dữ liệu vẫn nằm trên máy chủ của nhà cung cấp.

**Traffic light** (khung phổ biến trong tài liệu của các đơn vị tư vấn, chưa thấy nghiên cứu đo hiệu quả) [B]

| Màu | Gồm gì | Được làm gì |
|---|---|---|
| Xanh | Thông tin đã công khai, câu hỏi chung | Dùng công cụ AI nào cũng được |
| Vàng | Tài liệu nội bộ không chứa dữ liệu cá nhân | Chỉ dùng tài khoản công ty |
| Đỏ | Mật khẩu, API key, dữ liệu khách hàng, hợp đồng, lương, sức khoẻ | Không paste |

**Cảnh báo ngay lúc gõ có hiệu quả không?**

- Rescriber, một extension che thông tin cá nhân trong prompt, giúp giảm chia sẻ thừa trong thử nghiệm 12 người [B]. [Nguồn](https://arxiv.org/html/2410.11876v3)
- Một nghiên cứu về nhắc nhở thời gian thực nêu nguy cơ người dùng quen dần rồi bỏ qua, và chưa chứng minh được thay đổi hành vi [B]. [Nguồn](https://arxiv.org/pdf/2609.26865)

Bằng chứng còn mỏng, vì vậy không nên hứa với học viên rằng cài công cụ là an toàn.

**Thứ tự nên làm** [Suy luận]

1. Cấp tài khoản AI của công ty, để người ta không phải dùng tài khoản riêng.
2. Dán bảng ba màu cạnh nơi làm việc.
3. Dạy cách thay tên và số thật bằng dữ liệu giả trước khi paste. Ví dụ: thay tên khách và mức ngân sách bằng "một khách hàng lớn muốn thương lượng lại hợp đồng", hoặc chỉ paste tên cột của bảng tính rồi hỏi công thức ([video](https://www.youtube.com/watch?v=QM8Jy72Oyok)) [B].
4. Tắt train và rà các link chat đã chia sẻ.
5. Chỉ định một người để hỏi khi phân vân.

## 5. Chính sách một trang cho team nhỏ

[Suy luận] Một trang là đủ để bắt đầu:

- Công cụ nào được dùng, bằng tài khoản nào.
- Bảng ba màu, mỗi màu hai ba ví dụ của chính công ty.
- Lỡ paste hoặc lỡ đẩy key thì báo ai, trong bao lâu.
- Ai được tạo repo public.
- Rà lại mỗi quý.

## 6. Pháp lý tại Việt Nam

Phần này không phải tư vấn pháp lý.

- Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 và Nghị định 356/2025/NĐ-CP có hiệu lực từ 01/01/2026. Nghị định 356 thay Nghị định 13/2023 [B].
- Hồ sơ đánh giá tác động chuyển dữ liệu cá nhân xuyên biên giới phải làm trong 60 ngày kể từ ngày chuyển [A, theo trang tổng hợp nghị định]. Đưa dữ liệu khách hàng vào công cụ AI đặt máy chủ ở nước ngoài có thể thuộc diện này [Suy luận, cần luật sư xác nhận].
- Doanh nghiệp nhỏ và khởi nghiệp được hoãn một số nghĩa vụ trong 5 năm, doanh nghiệp siêu nhỏ và hộ kinh doanh không giới hạn thời gian. Ngoại lệ không áp dụng nếu kinh doanh dịch vụ xử lý dữ liệu, xử lý dữ liệu nhạy cảm, hoặc xử lý từ 100.000 chủ thể trở lên [A, theo trang tổng hợp]. [Nguồn](https://luatnguyen.vn/van-ban-phap-luat/nghi-dinh-356-2025-nd-cp-huong-dan-luat-bao-ve-du-lieu-ca-nhan-2574.html)
- Có nguồn nêu mức phạt tới 5% doanh thu cho vi phạm chuyển dữ liệu ra nước ngoài [B, chưa kiểm chứng].

## 7. Takeaway từ video

Cả ba video đều là nguồn thứ cấp [B]. Nội dung được đọc từ transcript tự động, chưa xem hình.

**[AI Is Exposing Your Data](https://www.youtube.com/watch?v=kyJ1vd7yEPc)** (IBM Technology, Jeff Crume, 27/09/2026)

- Dữ liệu mật đi qua prompt, file đính kèm, RAG, system prompt, tool, và agent gọi thêm agent.
- Có hai luồng cần theo dõi: bên trong hệ thống AI, và thao tác của nhân viên (upload, download, copy-paste, file phái sinh).
- Dùng được cho bài giảng: sơ đồ đơn giản "dữ liệu của bạn đi đâu".
- Cẩn thận: video nói dữ liệu gửi lên chatbot public sẽ thành thông tin công khai, nói quá so với điều khoản ở mục 4. Con số 31% không nêu nghiên cứu nào, nên đừng dùng. Giải pháp trong video nhắm vào doanh nghiệp lớn.

**[How to Keep Company Data Secure When Using AI](https://www.youtube.com/watch?v=QM8Jy72Oyok)** (MeetGeek, video quảng bá sản phẩm)

- Sáu việc: mặc định không paste dữ liệu mật; cân nhắc model tự host; chọn công cụ cho doanh nghiệp; kiểm tra SSO, chứng chỉ và chính sách lưu trữ; đào tạo team; tắt train.
- Đây là video sát người không chuyên nhất.
- Cẩn thận: tắt train rồi thì dữ liệu vẫn được lưu. Tự host quá sức với team nhỏ không có người làm kỹ thuật.

**[Securing AI Systems](https://www.youtube.com/watch?v=2A94Mxn3jAc)** (IBM Technology, Jeff Crume, 27/05/2025)

- Khung bốn việc: Discover, Assess, Control, Report. Discover gồm cả shadow AI.
- Theo video, OWASP xếp prompt injection là kiểu tấn công số một vào LLM.
- Bản rút gọn cho SME [Suy luận]: liệt kê công cụ đang dùng, xem cài đặt, đặt quy tắc ba màu, rà mỗi quý.

**Điểm chung** [Suy luận]: cả ba bắt đầu từ việc biết dữ liệu nào là mật và nó đi đâu. Không video nào bàn về nỗi lo của người dùng hay chuyện lỡ đẩy API key.

## 8. Còn thiếu

- Nghiên cứu về nỗi lo và hành vi của người không chuyên tại Việt Nam.
- Bằng chứng đo hiệu quả của bảng ba màu và chính sách một trang.
- Văn bản gốc của Luật 91/2025 (trang Thư viện Pháp luật chặn truy cập tự động) và Luật Dữ liệu 2024 (chưa tra).
- Giá các gói có push protection cho repo private.

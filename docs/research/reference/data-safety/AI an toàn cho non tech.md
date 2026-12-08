# Team nhỏ cần lối đi an toàn trước

Người không chuyên không thờ ơ với dữ liệu. Trong một khảo sát vendor, 85% nói họ thường cân nhắc trước khi nhập, nhưng 89% đã từng đưa dữ liệu công ty vào AI và 36% không chắc được chia sẻ gì ([Zapier](https://zapier.com/blog/sharing-with-ai/)) [đọc gốc, vendor]. Vì vậy team không có người làm security nên bắt đầu bằng ba việc: cấp tài khoản AI của công ty, ghi rõ dữ liệu nào không được đưa vào, và giới hạn những gì agent được đọc và làm [suy luận]. Thói quen cá nhân giúp thêm một layer, nhưng bằng chứng cho từng thói quen còn mỏng. Chưa tìm được nghiên cứu nào đo riêng người dùng ở startup và SME, nhất là tại Việt Nam.

Ký hiệu dùng trong bài:

| Ký hiệu | Ý nghĩa |
|---|---|
| [đọc gốc] | Đã mở trang nguồn |
| [tóm tắt] | Chỉ thấy qua kết quả tìm kiếm hoặc nguồn thứ cấp |
| [vendor] | Bên công bố có bán sản phẩm liên quan |
| [chưa kiểm chứng] | Nguồn mâu thuẫn hoặc không mở được |
| [suy luận] | Nhận định của người viết |

## Người dùng vừa lo vừa vẫn paste

Có hai nhóm lo khác nhau, và chúng ta không nên gộp lại. Nhóm đầu là công việc. **52% người lao động Mỹ lo về tác động của AI tại nơi làm việc** và 32% nghĩ cơ hội việc làm của họ sẽ ít đi ([Pew, 2025](https://www.pewresearch.org/social-trends/2025/02/25/u-s-workers-are-more-worried-than-hopeful-about-future-ai-use-in-the-workplace/)) [tóm tắt]. Mẫu này gồm cả người hầu như không dùng AI. Một khảo sát năm 2024 còn cho thấy 52% người dùng AI ngại nhận là đã dùng nó cho việc quan trọng ([Forbes AU, về Microsoft Work Trend Index](https://www.forbes.com.au/news/leadership/workers-dont-want-bosses-knowing-they-use-ai/)) [tóm tắt, vendor].

Nhóm thứ hai là dữ liệu. 72% lo tổ chức bị lộ dữ liệu hoặc vi phạm tuân thủ do nhân viên dùng AI ([Zapier](https://zapier.com/blog/sharing-with-ai/)) [đọc gốc, vendor]. Mẫu là 1.005 người ở công ty Mỹ từ 500 nhân viên, nên không đại diện cho SME. Phỏng vấn 19 người dùng chatbot cho thấy họ hiểu sai cách hệ thống xử lý dữ liệu, vì vậy khó nhận ra rủi ro ([Zhang và cộng sự, CHI 2024](https://arxiv.org/abs/2309.11653)) [đọc gốc, mẫu nhỏ]. Chưa có khảo sát nào đo việc người dùng có hiểu agent đang làm gì hay không.

Hành vi thì rõ hơn, dù con số dao động theo cách định nghĩa. **Tỷ lệ nhân viên dùng AI chưa được duyệt tăng từ 15% lên 45% trong một năm** ([Verizon DBIR 2026](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds)) [đọc gốc, vendor]. Trong khảo sát Zapier, 31% đã nhập mật khẩu hoặc API key. Dữ liệu LayerX được trích lại cho thấy 77% nhân viên paste dữ liệu vào prompt, phần lớn qua tài khoản cá nhân ([Cloud Security Alliance](https://labs.cloudsecurityalliance.org/wp-content/uploads/2026/05/CSA_research_note_shadow_ai_apps_enterprise_20260530-csa-styled.pdf)) [tóm tắt, vendor]. Với agent, một thí nghiệm tình huống 205 người thấy họ cấp quyền lúc quá rộng, lúc quá hẹp ([Wu và cộng sự](https://arxiv.org/abs/2511.17959)) [tóm tắt]. Nghiên cứu này không đo chuyện bấm "cho phép" mà không đọc.

Ở Việt Nam, 38% người lao động dùng AI tạo sinh hằng ngày, so với 14% toàn cầu ([PwC Việt Nam](https://www.pwc.com/vn/vn/publications/vietnam-publications/hopes-fears-vietnam-2025.html)) [tóm tắt]. Chưa có số liệu nào đo họ đưa gì vào đó.

Quy định và đào tạo có giúp không? Trong khảo sát Zapier, 82% người tự tin hoàn toàn đã được đào tạo chính thức, so với 46% ở nhóm không chắc. Đây chỉ là tương quan. Một khảo sát khác nói 92% nhân viên ở công ty đã có quy định vẫn làm lộ dữ liệu ([WEF, dẫn Oliver Wyman](https://www.weforum.org/stories/jobs-and-the-future-of-work/how-companies-can-mitigate-the-risk-of-ai-in-the-workplace/)) [chưa kiểm chứng, trang gốc chặn truy cập]. Chưa có thử nghiệm đối chứng nào cho thấy đào tạo làm giảm shadow AI.

## Set up workspace một lần, bắt đầu từ tài khoản công ty

Tài khoản quyết định điều khoản. Với ChatGPT cá nhân, chat được dùng để train theo mặc định và bạn tắt được ([OpenAI](https://openai.com/enterprise-privacy)) [đọc gốc]. Claude cá nhân giữ dữ liệu 5 năm nếu bạn cho train, 30 ngày nếu không ([Anthropic](https://www.anthropic.com/news/updates-to-our-consumer-terms)) [đọc gốc]. Gemini cá nhân có người review một phần chat và giữ bản đã review đến 3 năm ([Google](https://support.google.com/gemini/answer/13594961)) [đọc gốc]. "Không train" cũng chưa phải là "không lưu".

| Gói | Điều đã biết | Điều cần tự kiểm tra |
|---|---|---|
| ChatGPT Business | Mặc định không train. Admin không tắt được shared link cho cả workspace ([OpenAI](https://help.openai.com/en/articles/8798634-managing-data-in-chatgpt-business)) [đọc gốc] | Giá, SSO, MFA, connector, retention |
| Claude Team | Mặc định không train, trừ khi người dùng gửi feedback hoặc tự cho phép. Owner tắt được "Rate chats" ([Anthropic](https://privacy.claude.com/en/articles/7996868)) [đọc gốc]. 25 USD mỗi người mỗi tháng, hoặc 20 USD khi trả theo năm, tối thiểu 2 người, chưa gồm thuế ([bảng giá](https://support.claude.com/en/articles/9266767)) [đọc gốc] | Retention, memory, connector, sharing |
| Google Workspace Business | Bảng bật tắt Gemini trong Gmail, Docs không liệt kê gói Business ([Google](https://knowledge.workspace.google.com/admin/gemini/manage-access-to-gemini-features-in-workspace-services?hl=en)) [đọc gốc]. App Gemini tắt riêng được ([Google](https://support.google.com/a/answer/14571493?hl=en)) [tóm tắt] | Mở admin console xem gói của bạn có gì |
| Microsoft 365 Copilot Business | Mua thêm trên gói đủ điều kiện ([Microsoft](https://learn.microsoft.com/en-us/copilot/plan/copilot-license-options)) [đọc gốc] | Giá, quyền admin, và ai đang đọc được gì trong SharePoint |

Chọn theo bộ công cụ văn phòng team đang dùng, rồi làm hết checklist dưới đây. Mức siết trong checklist là đề xuất của người viết [suy luận].

**Tài khoản và quy tắc (người phụ trách làm)**

- [ ] Mỗi người có tài khoản AI của công ty. Bật MFA cho AI, email và nơi lưu code.
- [ ] Kiểm tra mặc định train. Với Claude Team thì tắt "Rate chats".
- [ ] Viết một trang quy tắc: công cụ được dùng, bảng ba màu, người để hỏi, cách báo sự cố, lịch rà mỗi quý.
- [ ] Nếu dùng Copilot, rà quyền chia sẻ cũ trước khi bật. Copilot có thể lôi ra file mà nhân viên vốn mở được nhưng chưa từng thấy.

| Màu | Gồm gì | Được làm gì |
|---|---|---|
| Xanh | Thông tin công khai, câu hỏi chung | Công cụ nào cũng được |
| Vàng | Tài liệu nội bộ không có dữ liệu cá nhân | Chỉ tài khoản công ty |
| Đỏ | Mật khẩu, API key, dữ liệu khách hàng, hợp đồng, lương, sức khoẻ | Không đưa vào |

Mỗi màu nên có hai ba ví dụ của chính công ty. Khung ba màu phổ biến trong tài liệu tư vấn, nhưng chưa thấy nghiên cứu đo hiệu quả.

**Agent (làm trước khi giao việc đầu tiên)**

- [ ] Tạo một folder làm việc riêng. Agent chỉ được thấy folder đó, không thấy folder khách hàng.
- [ ] Chọn duyệt tay. Không dùng chế độ bỏ qua mọi lần duyệt.
- [ ] Nếu không cần, owner tắt web search và Claude in Chrome cho cả tổ chức.
- [ ] Không đặt "Always allow" cho tool gửi, sửa hoặc xoá qua connector.

Với Cowork, quyền đọc file local giới hạn trong folder bạn kết nối, nhưng computer use không bị giới hạn như vậy. Giới hạn network cũng không áp dụng cho web search, web fetch và MCP ([Anthropic](https://support.claude.com/en/articles/13364135-using-cowork-safely)) [đọc gốc]. Các công cụ agent khác chưa được tra.

Nếu team dùng Claude Code, nhờ một người rành kỹ thuật chặn đọc `.env` và folder chứa key, đồng thời khoá chế độ bỏ qua quyền. Rule chặn lệnh shell không đủ làm rào bảo mật, nên cần thêm sandbox ([tài liệu quyền](https://code.claude.com/docs/en/permissions)) [đọc gốc].

**Code và API key (nếu team có đẩy code)**

- [ ] Chỉ owner được tạo repo public. GitHub cho owner tắt quyền tạo repo của member ([GitHub](https://docs.github.com/en/organizations/managing-organization-settings/restricting-repository-creation-in-your-organization)) [đọc gốc]. Quyền đổi visibility của repo cũ phải chặn riêng.
- [ ] Bắt buộc 2FA cho cả organization ([GitHub](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-two-factor-authentication-for-your-organization/requiring-two-factor-authentication-in-your-organization)) [đọc gốc].
- [ ] Bật push protection cho organization. Mặc định nó tắt ở cấp repo và org, và người có quyền ghi vẫn bỏ qua cảnh báo được ([GitHub](https://docs.github.com/en/code-security/concepts/secret-security/push-protection)) [đọc gốc]. Repo private cần trả thêm, khoảng 19 USD mỗi active committer mỗi tháng ([GitHub](https://github.blog/changelog/2025-03-04-introducing-github-secret-protection-and-github-code-security/)) [tóm tắt, giá 2025].
- [ ] Đưa `.env` vào `.gitignore` trong template. Đặt hạn mức chi tiêu cho từng key.

Key đã lên public thì coi như đã lộ. Trong một thử nghiệm, key AWS bị khai thác trong vòng 5 phút ([Unit 42](https://unit42.paloaltonetworks.com/malicious-operations-of-exposed-iam-keys-cryptojacking)) [đọc gốc, vendor].

**Pháp lý tại Việt Nam.** Luật 91/2025 và Nghị định 356/2025 có hiệu lực từ 01/01/2026 [tóm tắt]. Doanh nghiệp nhỏ được hoãn một số nghĩa vụ, nhưng có ngoại lệ ([bản tổng hợp nghị định](https://luatnguyen.vn/van-ban-phap-luat/nghi-dinh-356-2025-nd-cp-huong-dan-luat-bao-ve-du-lieu-ca-nhan-2574.html)) [đọc trang tổng hợp, không phải văn bản gốc]. Đưa dữ liệu khách hàng vào AI đặt ở nước ngoài có thể cần hồ sơ đánh giá tác động [suy luận, hỏi luật sư].

## Thói quen đi theo từng thời điểm dùng AI

Prompt injection là chuyện một trang web, email hay file chứa câu lệnh làm AI làm sai ý bạn. Cơ quan an ninh mạng Anh cho rằng lỗi này có thể không bao giờ chặn được hoàn toàn ([NCSC](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection)) [tóm tắt]. Do đó thói quen tốt nên giới hạn thiệt hại, thay vì trông vào mắt người phát hiện bẫy.

| Khi nào | Thói quen | Căn cứ |
|---|---|---|
| Trước khi paste | Xem đang dùng tài khoản nào và dữ liệu màu gì | Mẫu chính sách ([Fisher Phillips](https://www.fisherphillips.com/a/web/du6wach1kmRuPCgDcMLJ5Z/ai-policy.pdf)), chưa đo hiệu quả |
| Trước khi paste | Đổi tên, số tiền, ngày thành "Khách A", "[Dự án X]", và chỉ paste đoạn cần hỏi | Che thông tin ít làm giảm chất lượng trả lời ([Pasch và Cha](https://aclanthology.org/2025.privatenlp-main.3)) [tóm tắt] |
| Khi prompt | Không nhập mật khẩu, key, số giấy tờ, thông tin ngân hàng hay sức khoẻ | Bảng ba màu [suy luận] |
| Khi AI đọc nguồn ngoài | Yêu cầu AI báo lại câu lệnh nó thấy, không làm theo | [NCSC](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection), nguyên tắc chắc hơn thói quen cụ thể |
| Khi agent xin quyền | Đọc tên file, người nhận, nơi gửi đến. Đừng chỉ đọc câu tóm tắt của agent | Ý kiến người làm nghề ([CIO](https://www.cio.com/article/4227762/5-things-i-would-never-let-an-ai-agent-do-without-a-second-approval.html)), yếu |
| Khi cài extension AI | Xem nó có đòi đọc mọi trang không. Không cần thì đừng cài | Một số extension thu cả nội dung form ([nghiên cứu UC Davis](https://arxiv.org/html/2503.16586v2)) [tóm tắt] |
| Khi bật bot ghi họp | Báo cho mọi người trong cuộc họp | Có vụ kiện đang chờ xử ([NPR](https://www.npr.org/2025/08/15/g-s1-83087/otter-ai-transcription-class-action-lawsuit)), chưa có phán quyết |
| Trước khi chia sẻ | Kiểm tra ai mở được link. Cắt tab, thông báo, tên người khỏi screenshot | Lời khuyên thực hành, yếu |
| Mỗi quý | Gỡ connector, extension, quyền folder và shared link không còn dùng | [suy luận] |

Che tên không đủ để ẩn danh. Vai trò, địa điểm và thời gian gộp lại vẫn có thể chỉ ra một người, và nghiên cứu gần đây cho thấy LLM làm việc này khá tốt ([RAT-Bench](https://arxiv.org/html/2602.12806v1)) [tóm tắt, preprint].

Khi lỡ tay, làm theo thứ tự này [suy luận]. Nếu lộ key, thu hồi ngay, tạo key mới, rồi xem log và hoá đơn; xoá commit là chưa đủ. Nếu paste nhầm, dừng lại, xoá chat hoặc link chia sẻ nếu được, rồi báo người phụ trách. Nếu agent làm điều lạ, dừng nó và ghi lại nó đã đụng vào đâu. Người báo sớm không bị trách, để lần sau họ còn báo.

## Nhắc ngắn, lặp lại đáng thử hơn một buổi học

Một meta-analysis về đào tạo cybersecurity thấy hiệu quả tích cực, nhưng phần cải thiện về kiến thức và thái độ lớn hơn phần hành vi ([Prümmer và cộng sự, 2024](https://www.universiteitleiden.nl/en/research/research-output/governance-and-global-affairs/assessing-the-effect-of-cybersecurity-training-on-end-users-a-meta-analysis)) [tóm tắt]. Một nghiên cứu về phishing thấy lợi ích chủ yếu đến từ việc được nhắc định kỳ, còn nội dung bài học thì ít người đọc ([Lain và cộng sự](https://arxiv.org/html/2409.01378v1)) [tóm tắt, preprint]. Cả hai không nghiên cứu thói quen dùng AI.

Với người học, ba thói quen đủ để bắt đầu: xem màu dữ liệu trước khi paste, che tên và số, đọc hành động thật trước khi bấm duyệt. Dán ba câu này cạnh màn hình và nhắc lại trong họp team hằng tuần [suy luận, chưa thử với lớp thật].

Đừng chỉ ra lệnh cấm. Một bài báo VnExpress nhận định cấm thường đẩy việc dùng AI sang điện thoại cá nhân ([VnExpress](https://vnexpress.net/dan-bi-mat-vao-o-chat-ai-5103117.html)) [đọc gốc, nhận định báo chí].

## Kết luận

Câu hỏi nên đặt cho team nhỏ là "đường an toàn có dễ đi hơn đường tắt không?". Tài khoản công ty, folder riêng cho agent và quyền repo chỉ cần set up một lần và không phụ thuộc trí nhớ của ai. Thói quen thì phụ thuộc, vì vậy nên giữ danh sách thật ngắn [suy luận].

Khoảng trống lớn nhất là chính người học. Năm câu hỏi về việc họ đưa gì vào AI, thu ẩn danh trong lớp, sẽ cho dữ liệu mà các nguồn ở trên chưa có. Trước khi đưa số liệu lên slide, hãy mở lại nguồn gốc của mọi con số gắn [tóm tắt] hoặc [chưa kiểm chứng].

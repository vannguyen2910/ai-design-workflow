# Desk research: designer và người làm product tự build micro tool bằng AI

Ngày làm: 2026-12-06. Làm bằng tìm kiếm web và đọc trang công khai, không đăng nhập. Mục đích: trả lời sáu câu của Winnie về chuyện designer và người làm product tự build tool nhỏ (HTML, GitHub Pages) để thay công cụ của bên thứ ba, và kiểm giả thuyết "tự build là in-house nên rủi ro bảo mật thấp hơn". Sản phẩm nhỏ làm cho người dùng bên ngoài nằm ở file kia: [desk-research-ai-micro-products.md](desk-research-ai-micro-products.md).

Nhãn độ tin cậy: **[nghiên cứu hoặc khảo sát, đã đọc nguồn chính]** là số liệu từ trang gốc; **[tài liệu chính thức]** là trang tài liệu hoặc văn bản của chính bên ban hành; **[blog/vendor]** là bài của bên bán hoặc bên có sản phẩm liên quan; **[case tự kể]** là người build tự kể, không có số liệu sử dụng; **[phát biểu của người trong ngành]** là lời của người có lợi ích; **[suy luận của chương trình]** là điều chúng ta rút ra, không phải kết quả nghiên cứu. Hàng nào ghi **chưa đọc nguồn chính** thì chúng ta chỉ thấy qua đoạn trích tìm kiếm, bài đăng lại hoặc trang trả lỗi. Nguồn có năm xuất bản trước 2025-12 ghi "cũ", vì số liệu về AI coding đổi theo tháng.

Kết luận ngắn: giả thuyết "in-house thì ít rủi ro hơn" chưa được chứng minh, và cũng chưa bị bác. Bằng chứng đi cả hai hướng (mục 4).

## 1. Mức phổ biến: ai đang tự build?

| Phát hiện | Nguồn, năm, cỡ mẫu | Nhãn |
|---|---|---|
| Khoảng một nửa số designer được khảo sát nói họ đã đưa code do AI viết lên production. Tháng khảo sát không được nêu. | Designer Fund, AI in Design 2026, tháng 5 năm 2026, hơn 900 designer ở hơn 60 nước. https://designerfund.com/blog/ai-in-design-2026 | [nghiên cứu hoặc khảo sát, đã đọc nguồn chính] |
| Designer dùng AI cho việc thiết kế hằng tuần tăng từ 54% (2025) lên 91% (2026). Đây là mức dùng AI, chưa phải mức tự build tool. | Cùng báo cáo Designer Fund, cùng cỡ mẫu. https://designerfund.com/blog/ai-in-design-2026 | [nghiên cứu hoặc khảo sát, đã đọc nguồn chính] |
| Trong khảo sát của Stack Overflow, 14,1% dùng AI agent mỗi ngày và 9% mỗi tuần. Mẫu là developer, không phải người ngoài ngành kỹ thuật, nên chỉ làm nền so sánh. | Stack Overflow Developer Survey 2025 (cũ), 31.877 người. https://survey.stackoverflow.co/2025/ai | [nghiên cứu hoặc khảo sát, đã đọc nguồn chính] |
| Trong mẫu của Anthropic Economic Index, khoảng 30% người trả lời thuộc nhóm máy tính và toán, tức khoảng 70% làm nghề khác. Trang không đưa ra tỉ lệ người dùng Claude Code không phải kỹ sư. | Anthropic Economic Index, tháng 6 năm 2026, khoảng 9.700 người trả lời. https://anthropic.com/research/economic-index-june-2026-report | [nghiên cứu hoặc khảo sát, đã đọc nguồn chính] |
| Figma khảo sát 2.500 product builder ở bảy nước. Số riêng cho designer không đọc được trên trang chính (nằm sau form), nên không có tỉ lệ designer ở đây. | Figma, báo cáo AI 2025 (cũ), 2.500 người. https://figma.com/reports/ai-2025/ | [nghiên cứu hoặc khảo sát, đã đọc nguồn chính] |

Chúng ta không tìm được con số nào về tỉ lệ người không phải kỹ sư tự build tool, ngoài khảo sát của Designer Fund. Khảo sát đó đo việc "đưa code AI lên production" chứ không đo việc thay một công cụ bên thứ ba. Mẫu cũng là designer đã quan tâm tới AI, nên chưa đại diện cho cả nghề. **[suy luận của chương trình]**

## 2. Case thật: tool nhỏ do designer hoặc người làm product tự build

| Phát hiện | Nguồn, năm, cỡ mẫu | Nhãn |
|---|---|---|
| Một designer build tool usability test không moderator, ghi lại việc hoàn thành task, thời gian, lượt bấm gợi ý và feedback. Dùng Next.js trên Vercel, Notion làm database, thay cho Maze hoặc Sprig ở mức nhẹ. Tác giả nói phạm vi còn nhỏ và công cụ AI đôi lúc hiểu sai ý. Bài có quảng bá newsletter. | Bài trên Substack, tháng 8 năm 2025 (cũ), một người. https://designbuddy.substack.com/p/i-built-a-usability-testing-tool | [case tự kể] |
| Một người build checker độ tương phản màu, kiểm WCAG 2.1 và 2.2 mức AA và AAA, gợi ý màu gần với brand. Bài không nêu giới hạn và có quảng bá tool của tác giả. | Bài trên dev.to, tháng 3 năm 2026, một người. https://dev.to/danishmk1286/i-got-tired-of-color-contrast-tools-that-break-brand-colors-so-i-built-my-own-4ani | [case tự kể] |
| Một developer (không phải designer) build accessibility checker bản beta trong một tuần, quét URL hoặc HTML tải lên rồi gợi ý cách sửa, đặt cạnh Lighthouse, WAVE và axe DevTools. Tác giả tự nói tool "còn xa mới hoàn hảo". Bài là lời kêu gọi dùng thử. | Bài trên dev.to, tháng 10 năm 2025 (cũ), một người. https://dev.to/aethelsoftware/i-built-an-accessibility-checker-in-a-week-beta-launch-feedback-wanted-1ac | [case tự kể] |
| Form đồng ý và feedback bằng HTML tĩnh trên GitHub Pages, gửi dữ liệu vào Google Sheets qua Apps Script, thay cho SurveyMonkey hoặc Typeform trong một buổi demo ở trường đại học. Bài tự nêu giới hạn: không có dashboard thời gian thực, không tải file lên, không xác thực, có hạn mức của Apps Script. Giọng bài thiên về cổ vũ. | Wiki cá nhân, tháng 5 năm 2026, một trường hợp. https://weihaoqu.github.io/learnAIDoc/wiki/github-pages-google-sheets-survey/ | [case tự kể] |

Bốn case đều do người build tự kể, không có số liệu sử dụng, và hai trong bốn có yếu tố quảng bá. Chúng ta không rút ra tỉ lệ từ bốn case này. Ba trong bốn case tự nêu giới hạn, nên chúng ta có thể dùng chính những giới hạn đó để dạy: tool thay được phần việc nhẹ, chưa thay được dịch vụ đầy đủ. **[suy luận của chương trình]**

Một bài về AI trả lời câu hỏi trên dữ liệu nghiên cứu UX (2023) và một repo cá nhân gồm các tool HTML (không ghi dịch vụ nào bị thay) bị bỏ khỏi bảng, vì quá cũ hoặc không đủ thông tin.

## 3. Build thay vì mua: công ty có thay SaaS bằng tool AI viết không?

| Phát hiện | Nguồn, năm, cỡ mẫu | Nhãn |
|---|---|---|
| 35% người được hỏi đã thay ít nhất một công cụ SaaS bằng bản tự build, và 78% dự định build thêm trong 2026. Mẫu gồm cả khách hàng của chính Retool nên có thể lệch về phía build. | Retool, báo cáo build hay mua 2026, khảo sát cuối 2025, 817 người. https://retool.com/blog/ai-build-vs-buy-report-2026 | [blog/vendor] |
| Theo đoạn trích tìm kiếm, khoảng 32% trong 1.719 người trả lời nói tổ chức của họ đã quyết định không mua một phần mềm hoặc tính năng vì công cụ agentic coding có thể tự build. Đây là ý định tự khai, không phải số giao dịch mua. | McKinsey, State of AI, khảo sát 4/5 đến 8/6/2026, 1.719 người. https://www.mckinsey.com/the-state-of-ai | [nghiên cứu hoặc khảo sát], chưa đọc nguồn chính |
| Trong nghiên cứu ETR tháng 2 năm 2026 với 152 người ra quyết định IT, AI chưa gây ra làn sóng bỏ SaaS. Các tỉ lệ thay một phần 62%, dùng thêm 67%, thay hoàn toàn 26% tính trong các ca có AI tham gia, không tính trên tất cả người trả lời. | Futurum đăng lại số liệu ETR, tháng 6 năm 2026, 152 người. https://futurumgroup.com/press-release/the-hidden-moat-why-operational-depth-defeats-the-build-it-yourself-narrative/ | [blog/vendor], nguồn thứ hai, chưa đọc nguồn chính (ETR) |
| Fynd ngừng thuê New Relic và PagerDuty, dựng lại observability bằng công cụ mã nguồn mở, tiết kiệm hơn 13 crore rupee mỗi năm. Bài không nói AI được dùng thế nào, nên không chứng minh được vai trò của AI. | Blog kỹ thuật của Fynd, tháng 7 năm 2026, một công ty. https://www.fynd.com/blog/why-fynd-stopped-renting-part-of-our-engineering-stack | [case tự kể] |
| CEO Klarna nói Klarna đã đóng Salesforce và Workday nhưng không thay SaaS bằng LLM. CX Today ghi chức năng chuyển sang các ứng dụng SaaS khác. Ca này còn tranh cãi. | CX Today, tháng 3 năm 2025 (cũ), một công ty. https://www.cxtoday.com/uncategorized/klarna-ceo-tremendously-embarrassed-by-salesforce-fallout-explains-what-really-happened/ | [phát biểu của người trong ngành] |
| Một principal analyst của Forrester cho rằng con lắc có thể quay về hướng tự build để lấy lại quyền kiểm soát, nhưng không phải tự build mọi thứ. Không có số liệu thay thế. | Forrester, blog, tháng 10 năm 2025 (cũ). https://www.forrester.com/blogs/the-roi-pendulum-build-vs-buy-in-the-age-of-ai/ | [phát biểu của người trong ngành] |

Số liệu duy nhất vừa có cỡ mẫu vừa đọc được nguồn chính là của Retool, mà Retool bán nền tảng build tool nội bộ. Hai khảo sát còn lại (McKinsey, ETR) chưa đọc được trang gốc. Điều chúng ta nói được: một phần tổ chức đã thay hoặc cân nhắc thay một số công cụ SaaS, và chưa có bằng chứng độc lập về quy mô. **[suy luận của chương trình]**

## 4. Chất lượng và rủi ro

Giả thuyết cần kiểm: "tự build là in-house nên rủi ro bảo mật thấp hơn dịch vụ ngoài". Bảng chia thành hai nhóm.

### 4a. Rủi ro khi tự build (chống lại giả thuyết)

| Phát hiện | Nguồn, năm, cỡ mẫu | Nhãn |
|---|---|---|
| Code do AI viết có lỗ hổng bảo mật trong 45% trường hợp. Veracode là hãng bán công cụ bảo mật code nên cần đọc có cân nhắc. | Veracode, báo cáo GenAI, tháng 7 năm 2025 (cũ), 80 task code và hơn 100 mô hình. https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/ | [blog/vendor] |
| Người dùng trợ lý AI viết code kém an toàn hơn và tự tin hơn rằng code của họ an toàn. Chúng ta chỉ đọc phần tóm tắt, nên không ghi cỡ mẫu và số task. | Stanford, Perry và cộng sự, bản preprint tháng 11 năm 2022 (cũ). https://arxiv.org/abs/2211.03622 | [nghiên cứu hoặc khảo sát], mới đọc abstract |
| Repo nội bộ có khả năng chứa secret viết cứng trong code cao gấp 6 lần repo công khai (32,2% so với 5,6% repo có ít nhất một secret). Phép so sánh chỉ giữa repo nội bộ và repo công khai, không so với dịch vụ bên thứ ba. | GitGuardian, State of Secrets Sprawl 2026, tháng 3 năm 2026. https://www.gitguardian.com/state-of-secrets-sprawl-report-2026 | [blog/vendor] |
| Có khoảng 28,65 triệu secret mới trong commit công khai trên GitHub năm 2025. Trang có con số tăng 34%, nhưng không ghi rõ so với năm trước. | GitGuardian, cùng báo cáo. https://www.gitguardian.com/state-of-secrets-sprawl-report-2026 | [blog/vendor] |
| Commit có đồng tác giả là Claude Code làm lộ secret ở mức khoảng gấp đôi mức nền trên GitHub công khai (3,2% so với 1,5%) trong 2025. | GitGuardian, blog, tháng 4 năm 2026. https://blog.gitguardian.com/ai-secrets-spread-fast/ | [blog/vendor] |
| Code trùng lặp 5 dòng trở lên tăng 8 lần trong 2024 khi việc refactor giảm. Đây là rủi ro bảo trì của code do AI viết. Trang gốc bị chặn, chỉ có bài báo đăng lại. | GitClear, phân tích 211 triệu dòng code thay đổi, 2020 đến 2024, công bố tháng 2 năm 2025 (cũ). https://www.gitclear.com/ai_assistant_code_quality_2025_research | [blog/vendor], chưa đọc nguồn chính |
| Năm 2017, GOV.UK thử 10 công cụ kiểm accessibility tự động trên một trang có 143 rào cản cố ý. 29% rào cản không công cụ nào phát hiện. | GOV.UK, tháng 2 năm 2017 (cũ), 10 công cụ. https://accessibility.blog.gov.uk/2017/02/24/what-we-found-when-we-tested-tools-on-the-worlds-least-accessible-webpage/ | [nghiên cứu hoặc khảo sát, đã đọc nguồn chính] |
| Phân tích hơn 2.000 lượt audit (trên 13.000 trang) cho thấy test tự động của axe bao phủ trung bình 57% vấn đề accessibility, và chỉ phủ 16 trên 50 tiêu chí WCAG 2.1 AA. Deque là hãng làm axe. | Deque, tháng 3 năm 2021 (cũ), hơn 2.000 audit. https://www.deque.com/blog/automated-testing-study-identifies-57-percent-of-digital-accessibility-issues | [blog/vendor] |

### 4b. Rủi ro khi dùng dịch vụ ngoài (ủng hộ giả thuyết)

| Phát hiện | Nguồn, năm, cỡ mẫu | Nhãn |
|---|---|---|
| Bên thứ ba có mặt trong 30% vụ vi phạm dữ liệu, gấp đôi mức 15% của năm trước. Nói ngược lại, hệ thống nội bộ không liên quan tới 70% vụ. Verizon vừa làm báo cáo vừa bán dịch vụ bảo mật. | Verizon, DBIR 2025, tháng 4 năm 2025 (cũ), 12.195 vụ vi phạm đã xác nhận. https://www.verizon.com/about/news/2025-data-breach-investigations-report | [blog/vendor] |
| Năm 2025, kẻ tấn công lấy OAuth token của tích hợp Salesloft Drift rồi kéo dữ liệu từ các hệ thống Salesforce (ít nhất từ 8 đến 18/8/2025), phạm vi sau đó mở sang cả Drift Email. | Google Threat Intelligence, tháng 8 năm 2025 (cũ), một sự cố. https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift | [blog/vendor] |

### Kết luận của mục 4

Bằng chứng chưa phân xử được giả thuyết. Hai bên đo hai thứ khác nhau:

- Dữ liệu của GitGuardian so repo nội bộ với repo công khai, không so tool tự build với dịch vụ ngoài. Nó cho thấy "nội bộ" chưa chắc là sạch secret.
- Dữ liệu của Verizon và vụ Salesloft Drift cho thấy dịch vụ bên thứ ba là một đường vào thật của kẻ tấn công. Chúng không nói tool tự build an toàn hơn.
- Dữ liệu về code AI viết (Veracode, GitGuardian) và về công cụ accessibility tự động (GOV.UK, Deque) chỉ nói tool tự build có thể sai. Chúng không so sánh với dịch vụ ngoài.

Điều chúng ta nói được: rủi ro đổi chỗ, chưa chắc giảm. Dịch vụ ngoài có rủi ro chuỗi cung ứng, còn tool tự build mất đi review và bản cập nhật của một đội chuyên trách. **[suy luận của chương trình]**

Với accessibility, công cụ tự động chỉ bắt một phần lỗi (57% trong dữ liệu của Deque, 29% bị bỏ sót bởi cả 10 công cụ của GOV.UK). Vì vậy một checker tự build không thay được audit của người, và chúng ta không nên dạy như thể nó thay được. **[suy luận của chương trình]**

## 5. Dữ liệu người tham gia khi designer tự host test trên GitHub Pages

Mục này đối chiếu với `desk-research-data-safety.md`.

| Phát hiện | Nguồn, năm, cỡ mẫu | Nhãn |
|---|---|---|
| GitHub Pages là dịch vụ host trang tĩnh: phục vụ file HTML, CSS và JavaScript, không chạy code phía server. | Tài liệu GitHub. https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages | [tài liệu chính thức] |
| Repo công khai ai trên internet cũng đọc được, nên dữ liệu người tham gia commit vào đó là lộ ra cho mọi người. | Tài liệu GitHub. https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories | [tài liệu chính thức] |
| Muốn publish site Pages ở chế độ riêng tư, tổ chức phải dùng GitHub Enterprise Cloud. Site Pages thông thường là công khai. | Tài liệu GitHub. https://docs.github.com/en/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site | [tài liệu chính thức] |
| Trang tĩnh không tự xử lý được dữ liệu form. Một hướng dẫn của Cloudflare nói site trong bài đó không có server để xử lý dữ liệu, nên phải có dịch vụ hoặc backend bên thứ ba để nhận câu trả lời. Chúng ta không khái quát ra mọi static host. | Cloudflare Pages, hướng dẫn dùng Formspree. https://developers.cloudflare.com/pages/tutorials/add-an-html-form-with-formspree/ | [blog/vendor] |
| GDPR Điều 5 yêu cầu dữ liệu cá nhân chỉ giới hạn ở mức cần thiết cho mục đích xử lý (tối thiểu hoá dữ liệu). | GDPR, Điều 5. https://gdpr-info.eu/art-5-gdpr/ | [tài liệu chính thức] |
| Nghị định 13/2023 của Việt Nam định nghĩa sự đồng ý là sự thể hiện rõ ràng, tự nguyện của chủ thể dữ liệu (Điều 2, khoản 8). Đồng ý phải ở dạng in hoặc sao chép được bằng văn bản, kể cả dạng điện tử (Điều 11, khoản 5). Chúng ta đọc bản dịch tiếng Anh không chính thức. | Nghị định 13/2023/NĐ-CP, tháng 4 năm 2023 (cũ), bản dịch. https://english.luatvietnam.vn/decree-no-13-2023-nd-cp-dated-april-17-2023-of-the-government-on-personal-data-protection-249791-doc1.html | [tài liệu chính thức] |
| Nielsen Norman Group gọi các form đồng ý "ô dù", bao cả nghiên cứu hiện tại lẫn tương lai, là rất có vấn đề, vì quá mơ hồ và dễ bị lạm dụng. | Nielsen Norman Group, tháng 7 năm 2022 (cũ). https://www.nngroup.com/articles/informed-consent/ | [blog/vendor] |

Từ các hàng trên, chúng ta rút ra một điều: nếu designer host form trên GitHub Pages rồi commit video, câu trả lời hoặc email vào repo công khai, ai cũng đọc được dữ liệu đó. Vì vậy cần một nơi lưu riêng, một form consent nêu rõ mục đích từng cuộc test, và chỉ thu những gì cần. **[suy luận của chương trình]** Chúng ta chưa tìm được hướng dẫn riêng cho trường hợp này, nên các điểm trên là suy luận ghép từ tài liệu GitHub và quy định về dữ liệu cá nhân, chưa phải lời khuyên pháp lý.

## 6. Tầm nhìn của ngành AI

Mục này tách hai loại: (a) phát biểu của người có lợi ích, và (b) việc các hãng đã làm ra sản phẩm.

### 6a. Phát biểu và quan điểm (người nói đều có lợi ích)

| Phát hiện | Nguồn, năm, cỡ mẫu | Nhãn |
|---|---|---|
| Satya Nadella (Microsoft) nói logic của ứng dụng doanh nghiệp sẽ chuyển sang AI agent. Cụm "ứng dụng SaaS có thể sụp đổ" là lời của bài báo, không phải của ông. Cần nhớ Microsoft bán cả agent lẫn SaaS. | Outlook Business, tháng 1 năm 2025 (cũ), một phát biểu trên podcast. https://www.outlookbusiness.com/artificial-intelligence/microsoft-ceo-satya-nadella-reveals-how-ai-agents-will-disrupt-saas-models | [phát biểu của người trong ngành] |
| Sam Altman (OpenAI) nói làm phần mềm giờ dễ hơn nhiều, nên một số công ty phần mềm sẽ bị ảnh hưởng, số khác vẫn giữ được giá trị. Báo chí trích ông tại một hội nghị AI ở Ấn Độ. Trang gốc bị chặn. | Dataconomy, tháng 2 năm 2026. https://dataconomy.com/2026/02/20/sam-altman-ai-will-be-quite-bad-for-some-software-companies/ | [phát biểu của người trong ngành], chưa đọc nguồn chính |
| Andrej Karpathy gọi bước chuyển tiếp theo là "Software 3.0": viết chương trình bằng tiếng tự nhiên với mô hình ngôn ngữ. Câu "English is the hottest programming language" trên trang chỉ là link tới một tweet năm 2023, không phải câu trong bài nói. | Latent Space, tháng 6 năm 2025 (cũ), bài nói của Karpathy. https://www.latent.space/p/s3 | [phát biểu của người trong ngành] |
| Marc Benioff (Salesforce) bác ý "SaaS sắp chết": ông cho rằng agent làm tăng nhu cầu SaaS. Ông đứng về phía một hãng SaaS. Chúng ta chỉ thấy tiêu đề và đoạn trích, vì trang gốc đã gỡ. | AOL, tháng 2 năm 2026. https://www.aol.com/articles/marc-benioff-downplays-software-apocalypse-152605092.html | [phát biểu của người trong ngành], chưa đọc nguồn chính |
| Ben Thompson (Stratechery) cho rằng SaaS sẽ là một hỗn hợp, ai nói phần mềm về giá không là sai, và system of record là nhóm an toàn hơn. Đây là quan điểm của nhà phân tích, không bán sản phẩm AI. | Stratechery, phỏng vấn, tháng 2 năm 2026. https://stratechery.com/2026/an-interview-with-ben-thompson-by-john-collison-on-the-cheeky-pint-podcast/ | [phát biểu của người trong ngành] |
| Gartner ước tính 234 tỉ USD chi tiêu ứng dụng doanh nghiệp có nguy cơ vì agentic AI, khoảng 20% đến 2030. Chỉ có đoạn trích tìm kiếm. | Gartner, thông cáo, tháng 7 năm 2026. https://www.gartner.com/en/newsroom/press-releases/2026-07-01-gartner-says-us-dollars-234-billion-in-enterprise-application-software-spend-is-at-risk-from-agentic-artificial-intelligence | [phát biểu của người trong ngành], chưa đọc nguồn chính |
| Gartner cũng nói AI sẽ không thay các ứng dụng lõi như ERP và CRM đến 2030: chỉ 22% xem lại các hệ thống đó, so với 51% xem lại point solution. Chỉ có đoạn trích tìm kiếm. | Gartner, bài phân tích, tháng 10 năm 2026. https://www.gartner.com/en/articles/enterprise-applications-ai | [phát biểu của người trong ngành], chưa đọc nguồn chính |

### 6b. Việc các hãng đã làm (sản phẩm)

| Phát hiện | Nguồn, năm, cỡ mẫu | Nhãn |
|---|---|---|
| OpenAI ra "apps trong ChatGPT" xây trên MCP qua Apps SDK, với đối tác như Booking.com, Figma và Spotify. Ứng dụng bên thứ ba được đưa vào bên trong sản phẩm AI. | OpenAI, tháng 10 năm 2025 (cũ). https://openai.com/index/introducing-apps-in-chatgpt/ | [blog/vendor] |
| Anthropic cho đối tác nhúng cả ứng dụng vào Claude qua "interactive connectors" xây trên MCP Apps, với Asana, Canva, Dropbox và các đối tác khác. Cũng là đưa dịch vụ bên thứ ba vào bên trong sản phẩm AI. | Anthropic, tháng 11 năm 2026. https://claude.com/blog/interactive-connectors-full-tool | [blog/vendor] |
| Google AI Studio có chế độ Build để tạo app từ mô tả, và tại I/O 2026 thêm khả năng tạo app Android. Trang nói "con đường nhanh nhất từ prompt tới app production", không nói tạo được app đầy đủ chỉ từ một prompt. | Google, tháng 5 năm 2026. https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-studio-io-2026/ | [blog/vendor] |

### Điều tìm được và chưa tìm được

- Chúng ta không tìm thấy nguồn nào công bố kế hoạch loại bỏ dịch vụ bên thứ ba. Các phát biểu ở 6a là dự đoán của người có lợi ích, không phải kế hoạch.
- Các sản phẩm ở 6b làm điều ngược lại với "thay thế": chúng đưa ứng dụng bên thứ ba vào bên trong sản phẩm AI. Google AI Studio là ngoại lệ, vì nó giúp người dùng tự tạo app.
- Phát biểu và Gartner chia hai phía (SaaS sẽ bị thay, SaaS sẽ ở lại). Chưa nguồn nào trong nhóm này có dữ liệu sử dụng để phân xử. **[suy luận của chương trình]**

## Chỗ dùng trong khoá

Chỉ là gợi ý, chưa sửa lesson, slide hay outline nào. Lesson 5 (prototype) và Lesson 1 (skill, agent và bối cảnh làm việc) là hai chỗ gần nhất. **[suy luận của chương trình]**

1. **Lesson 5, phần prototype:** dùng bốn case ở mục 2 để nói rằng prototype và tool nhỏ có thể tự build, nhưng phần lớn kết quả vẫn là lời tự kể. Hỏi lớp: tool này thay được phần nào của công cụ gốc, và còn thiếu gì?
2. **Lesson 5, hoạt động rule-break hunt:** dùng các số về accessibility (57% và 29%) để cho học viên thử tìm lỗi mà một checker tự động bỏ sót. Nó khớp với ý "công cụ chỉ bắt một phần".
3. **Lesson 1, phần dữ liệu và hub private:** dùng bảng mục 5 để nhắc rằng repo công khai không phải chỗ để dữ liệu người tham gia. Đọc cùng `desk-research-data-safety.md` và quy tắc hub mặc định private.
4. **Lesson 1, phần "AI nói gì về tương lai":** đặt 6a cạnh 6b để học viên tập phân biệt phát biểu của người có lợi ích với việc các hãng đã làm. Không nên dạy "SaaS sẽ chết".
5. **Bài tập ở nhà (tuỳ chọn):** học viên liệt kê ba việc họ định tự build và trả lời hai câu: dữ liệu nào đi vào tool, ai đọc được dữ liệu đó. Không cần tên công cụ cụ thể.

## Giới hạn

- Chỉ tìm kiếm web công khai và đọc trang công khai, không đăng nhập. Vì vậy chúng ta bỏ qua LinkedIn, X và các trang sau tường đăng nhập.
- Có 7 trên 44 hàng chưa đọc nguồn chính: McKinsey, ETR (qua Futurum), GitClear, Altman, Gartner (hai hàng) và Benioff. Các hàng này đã ghi rõ ở bảng.
- Hàng Stanford chỉ đọc abstract. Số người tham gia và số task không được xác nhận nên đã bỏ khỏi bảng.
- Không tìm được con số về người không phải kỹ sư tự build tool ngoài khảo sát của Designer Fund. Số Figma theo designer không đọc được.
- Bốn case ở mục 2 là lời tự kể, không đại diện, và một số có yếu tố quảng bá. Chúng ta không có số liệu về mức dùng thật, và case thất bại thường không được đăng.
- Retool, Veracode, GitGuardian, Deque và Verizon đều bán sản phẩm hoặc dịch vụ liên quan, nên số liệu của họ có thể lệch về phía câu chuyện của chính họ.
- Nhiều nguồn cũ hơn một năm (đã ghi "cũ"). Số liệu về AI coding đổi theo tháng, nên cần kiểm lại trước khi đưa lên lớp.
- Chưa tìm được nghiên cứu nào so trực tiếp mức rủi ro bảo mật của tool tự build với dịch vụ bên thứ ba. Giả thuyết ở đầu file vẫn chưa được trả lời.

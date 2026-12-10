# Desk research: micro product trong thời AI

Ngày làm: 2026-12-06. Làm bằng tìm kiếm web và đọc trang công khai, không đăng nhập. Mục đích: hiểu "micro product" là gì, mức phổ biến, cách validate nhu cầu, các case có người dùng thật và rủi ro khi ra mắt. File này tách khỏi [desk-research-ai-built-micro-tools.md](desk-research-ai-built-micro-tools.md), file nói về tool nội bộ thay dịch vụ bên thứ ba.

Nhãn độ tin cậy: **[nghiên cứu hoặc khảo sát]** là số liệu từ trang gốc của nghiên cứu hoặc khảo sát; **[blog/vendor]** là bài của bên bán hoặc bên có sản phẩm liên quan; **[case tự kể]** là người build tự kể; **[phát biểu của người trong ngành]** là lời của người có lợi ích hoặc quan điểm cá nhân; **[suy luận của chương trình]** là điều chúng ta rút ra, không phải kết quả nghiên cứu. Hàng nào ghi **chưa đọc nguồn chính** thì chúng ta chỉ thấy qua đoạn trích tìm kiếm, bài đăng lại hoặc trang trả lỗi. Nguồn có năm xuất bản trước 2025-12 ghi "cũ".

Kết luận ngắn: build bằng AI rẻ và nhanh hơn, nhưng không có nguồn nào cho thấy nó chứng minh được nhu cầu. Chúng ta cũng không tìm được số liệu gốc về tỉ lệ sống sót của micro-SaaS do một người làm.

## 1. Định nghĩa và khác gì tool nội bộ

Trong file này, micro product là một công cụ, workflow hoặc micro-agent nhỏ, build nhanh bằng AI, giải đúng một vấn đề hẹp. Người build thường là một người hoặc một đội rất nhỏ. Mục tiêu là đưa ra cho người thật dùng sớm để xem có ai cần không, trước khi đầu tư vào bản lớn. Đây là định nghĩa làm việc của chương trình, không phải định nghĩa chuẩn từ nguồn nào. **[suy luận của chương trình]**

File kia nói về tool nội bộ thay dịch vụ bên thứ ba: người dùng là chính mình hoặc đồng nghiệp, câu hỏi là "tự build có rẻ và an toàn hơn mua không". Micro product thì người dùng là người ngoài, câu hỏi là "có ai cần và có ai trả tiền không". Chuyện bảo mật của tool nội bộ và dữ liệu người tham gia nằm ở file kia, nên chúng ta không lặp lại ở đây.

## 2. Mức phổ biến

| Phát hiện | Nguồn, năm, cỡ mẫu | Nhãn |
|---|---|---|
| Founder làm một mình chiếm 63% số C corp lập trong Q2 2026 (mức cao nhất từ trước tới nay). Con số đếm các công ty đăng ký qua Atlas, không phải mọi sản phẩm mới. Top 10% founder một mình có doanh thu sáu tháng đầu gấp 61 lần mức trung vị năm 2025. Cỡ mẫu chính xác không được nêu. | Stripe, tháng 5 năm 2026. https://stripe.com/blog/top-solo-founder-traits | [blog/vendor] |
| Theo Stack Overflow, 84% developer dùng hoặc định dùng công cụ AI, 46% không tin độ chính xác của kết quả, 30,9% dùng agent khi làm việc. Mẫu là developer, không phải designer hay người làm product. Trang nói AI agent chưa phải xu hướng chính thống. | Stack Overflow Developer Survey 2025 (cũ), tháng 7 năm 2025. https://survey.stackoverflow.co/2025/ai | [nghiên cứu hoặc khảo sát] |
| Khoảng 36% startup lập trên Carta năm 2025 do một người dẫn dắt (31% năm 2024 theo báo cáo 2026, và hai báo cáo của Carta mâu thuẫn nhau). Trang trả lỗi 403, số lấy từ đoạn trích tìm kiếm, cỡ mẫu không rõ. | Carta, tháng 12 năm 2025. https://carta.com/data/solo-founders-report | [blog/vendor], chưa đọc nguồn chính |
| Khoảng 560.000 app mới lên App Store trong nửa đầu 2026, so với khoảng 600.000 cả năm 2025, trong khi lượt tải chỉ tăng 2%. Chưa tìm được tỉ lệ app build bằng AI. | Sensor Tower, qua 9to5mac, tháng 7 năm 2026. https://9to5mac.com/2026/07/20/report-app-store-added-nearly-as-many-new-apps-in-h1-2026-as-in-all-of-2025 | [blog/vendor], chưa đọc nguồn chính |
| 28% SaaS độc lập có MRR dưới 1.000 USD (469 founder, cuối 2023). Chưa tìm được bảng số liệu 2025. | MicroConf, tháng 1 năm 2024 (cũ). https://microconf.com/saas-this-year | [nghiên cứu hoặc khảo sát], chưa đọc nguồn chính |
| Một phân tích 5.079 sản phẩm có Stripe xác nhận cho ra doanh thu tháng trung vị 169 USD trên mọi dự án. Số do cộng đồng tự báo, cách làm chưa kiểm được, trang trả lỗi 403. | Indie Hackers, năm không rõ. https://www.indiehackers.com/post/i-analyzed-5-079-stripe-verified-startups-f0f6bd053f | [case tự kể], chưa đọc nguồn chính |

Số của Stripe nói về việc lập công ty, không nói về sản phẩm sống hay chết. Mẫu của Stack Overflow là developer. Chúng ta không tìm được dữ liệu gốc nào về tỉ lệ sống sót của micro-SaaS do một người làm. Mấy con số "bao nhiêu phần trăm chết" đang lưu hành không truy được về nguồn chính, nên chúng ta không dùng. **[suy luận của chương trình]**

## 3. Cách validate nhu cầu

### 3a. Phương pháp có sẵn

| Phát hiện | Nguồn, năm, cỡ mẫu | Nhãn |
|---|---|---|
| Lean Startup coi MVP là vòng build, measure, learn, và đơn vị của tiến bộ là validated learning. Trang nói: "The unit of progress for Lean Startups is validated learning". | Eric Ries, The Lean Startup (cũ), 2011. https://theleanstartup.com/principles | [phát biểu của người trong ngành] |
| The Mom Test: hỏi khách về hành vi trong quá khứ, đừng hỏi họ về ý tưởng của bạn. Trang không có câu nào trích được. | Rob Fitzpatrick (cũ), 2013. https://www.momtestbook.com/ | [phát biểu của người trong ngành], chưa đọc nguồn chính |
| Paul Graham khuyên đi tìm người dùng đầu tiên bằng tay thay vì chờ ra mắt lớn: "You have to go out and get them." | Paul Graham, Do Things that Don't Scale (cũ), 2013. https://paulgraham.com/ds.html | [phát biểu của người trong ngành] |
| Pieter Levels cho rằng validation thật là có người trả tiền, nên ra mắt nhanh và nhìn xem có ai trả không. Trang nói: "The only real validation is people paying for your product". | Pieter Levels (cũ), 2019. https://levels.io/idea-validation | [phát biểu của người trong ngành] |
| NN/g: sửa prototype giấy rẻ hơn sửa code, nên test trước khi build. Trang nói: "Ripping up a prototype is not, especially if it's just a piece of paper." | Nielsen Norman Group (cũ), 2016. https://www.nngroup.com/articles/ux-prototype-hi-lo-fidelity/ | [blog/vendor] |
| Virzi: prototype độ trung thực thấp tìm được ít vấn đề hơn bản độ trung thực cao nhưng vẫn có ích. Không đọc được tháng hội nghị từ trang. | Virzi, CHI 1996 (cũ). https://chi1996.acm.org/proceedings/papers/Virzi/RAVtext.html | [nghiên cứu hoặc khảo sát], chưa đọc nguồn chính |
| Theo bài đăng lại của Fortune (nguồn thứ hai), khoảng 42% founder startup thất bại nêu lý do thiếu nhu cầu thị trường, và 29% nêu hết tiền. | CB Insights qua Fortune (cũ), tháng 9 năm 2014. https://fortune.com/2014/09/25/why-startups-fail-according-to-their-founders | [nghiên cứu hoặc khảo sát], chưa đọc nguồn chính |

Các phương pháp này đều có trước thời AI. Chúng ta dùng các phương pháp này làm khung tham chiếu, chưa coi chúng là bằng chứng về hiệu quả với micro product. Lean Startup, Mom Test, Graham và Levels là quan điểm của người có sách, blog hoặc sản phẩm riêng.

### 3b. Điều AI đổi

| Phát hiện | Nguồn, năm, cỡ mẫu | Nhãn |
|---|---|---|
| James Lin lập luận rằng AI giảm thời gian build nhưng không cho biết có nhu cầu hay không. Ông nói công luận vẫn coi prototype làm trong một cuối tuần là bằng chứng product-market fit. | dev.to, tháng 7 năm 2026, một người. https://dev.to/james_lin/ai-can-ship-your-prototype-in-a-weekend-it-still-wont-tell-you-if-you-built-the-wrong-thing-363g | [phát biểu của người trong ngành] |

Chúng ta không tìm được nghiên cứu nào đo xem build prototype nhanh bằng AI có làm đổi kết quả validate hay không. Điều chúng ta nói được chỉ là suy luận: AI làm bước build rẻ hơn, còn bước hỏi người dùng thì vẫn do con người làm. Build nhanh cho chúng ta nhiều lần thử hơn, nhưng mỗi lần thử vẫn cần một cách đọc tín hiệu nhu cầu. **[suy luận của chương trình]**

## 4. Case có người dùng thật

Cả bốn case đều do chính người build tự kể. Chúng ta chọn cả case thất bại, vì case thành công dễ được đăng hơn.

| Phát hiện | Nguồn, năm, cỡ mẫu | Nhãn |
|---|---|---|
| Một người build tool tạo caption bằng AI, báo 0 USD MRR và năm người dùng, toàn bạn bè và người nhà. Tác giả nói phân phối khó hơn build. Trang ghi: "Five users. Friends and family." | dev.to, tháng 6 năm 2026, một người. https://dev.to/alyosha_kim/how-to-vibe-code-an-ai-saas-fix-google-cloud-bugs-and-hit-an-explosive-0-mrr-1p85 | [case tự kể] |
| App chat với PDF kiếm 320,83 USD từ 11.600 lượt truy cập. Tác giả nhận mình làm theo kiểu side project, marketing yếu, và mức giá 4,99 USD một lần khiến người dùng nặng bỏ đi. | dev.to, tháng 9 năm 2023 (cũ), một người. https://dev.to/farez/i-built-and-launched-an-ai-saas-lessons-observations-and-metrics-hci | [case tự kể] |
| Một micro-tool Next.js tối giản bán 5 USD một lần. Bài không có doanh thu, số người dùng hay thất bại, nên chỉ cho thấy cách build. | dev.to, tháng 7 năm 2025, một người. https://dev.to/idearik/building-my-first-micro-saas-using-vibe-coding-and-nextjs-545b | [case tự kể] |
| Theo đoạn trích tìm kiếm, một công cụ quản lý dự án tụt từ 837 USD MRR xuống 0 trong khoảng ba tháng. Tác giả đổ cho value proposition không rõ. Trang trả lỗi 403. | Indie Hackers, năm không rõ. https://www.indiehackers.com/post/837-mrr-0-in-3-months-why-my-successful-saas-died-and-the-4-brutal-lessons-thats-save-your-startup-99ec07e2b9 | [case tự kể], chưa đọc nguồn chính |

Bốn case không đủ để rút tỉ lệ. Hai case có số người dùng hoặc doanh thu đều nhỏ. Cả hai tác giả đều chỉ vào phân phối và giá, không chỉ vào khâu build. Đây là điểm đáng để lớp thảo luận. **[suy luận của chương trình]**

## 5. Rủi ro khi ra mắt cho người dùng thật

### 5a. Bảo mật

| Phát hiện | Nguồn, năm, cỡ mẫu | Nhãn |
|---|---|---|
| UpGuard tìm thấy 16.326 database Supabase có bảng đọc được công khai, hơn một nửa chứa thông tin cá nhân. Bảng tạo qua API (cách coding agent làm) mặc định không có row-level security. | UpGuard, tháng 9 năm 2026. https://www.upguard.com/labs/research/everything-everywhere-systemic-data-exposure-in-supabase-apps | [blog/vendor] |
| Wiz tìm thấy key Supabase production viết cứng trong code và không có row-level security ở một app mạng xã hội AI "vibe-code". Lộ khoảng 1,5 triệu token agent, email người dùng và API key bên thứ ba dạng chữ thường. Wiz nói: "without RLS policies, this key grants full database access to anyone who has it." | Wiz, tháng 2 năm 2026, một app. https://www.wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys | [blog/vendor] |
| Một nhà nghiên cứu tìm 16 lỗ hổng (6 lỗ hổng nghiêm trọng) ở một app host trên Lovable, lộ 18.697 bản ghi người dùng. Logic xác thực do AI viết bị đảo ngược. Lovable nói người dùng phải xử lý kết quả quét trước khi publish (theo The Register). | The Register, tháng 2 năm 2026, một app. https://www.theregister.com/2026/02/27/lovable_app_vulnerabilities | [phát biểu của người trong ngành] |

Cả ba hàng là ca cụ thể hoặc quét theo một nền tảng, không phải tỉ lệ trên mọi micro product. Hai trong ba tác giả là hãng bán dịch vụ bảo mật. Điều rút ra được: khi người ngoài dùng app thật, lỗi cấu hình mặc định (như thiếu row-level security) là một rủi ro đã xảy ra. **[suy luận của chương trình]**

### 5b. Phụ thuộc nền tảng

| Phát hiện | Nguồn, năm, cỡ mẫu | Nhãn |
|---|---|---|
| Báo chí nói các nhà cung cấp AI đang bỏ giá trọn gói không giới hạn, ảnh hưởng developer build trên các API đó. Chỉ có đoạn trích, không có thông báo gốc từ nhà cung cấp. | Fast Company, năm không rõ. https://www.fastcompany.com/91524498/the-end-of-all-you-can-eat-ai | [phát biểu của người trong ngành], chưa đọc nguồn chính |

### 5c. Chưa nghiên cứu

Chúng ta chưa nghiên cứu nghĩa vụ về dữ liệu cá nhân khi micro product thu dữ liệu của người dùng ngoài, cũng như gánh nặng bảo trì lâu dài của một sản phẩm một người. Về dữ liệu người tham gia, xem mục 5 của [desk-research-ai-built-micro-tools.md](desk-research-ai-built-micro-tools.md). Đó là chuyện người tham gia nghiên cứu, chưa chắc áp được cho người dùng trả tiền.

## Chỗ dùng trong khoá

Chỉ là gợi ý, chưa sửa lesson, slide hay outline nào. **[suy luận của chương trình]**

1. **Bài về prototype:** cho học viên viết một câu "điều gì khiến bạn tin có người cần cái này" trước khi build, rồi so với tín hiệu thật (người dùng thật, người hỏi mua). Dùng mục 3 làm khung.
2. **Thảo luận lớp:** đặt hai case thất bại ở mục 4 cạnh nhau và hỏi: lỗi nằm ở build, phân phối hay giá?
3. **Hoạt động hỏi người dùng:** thử Mom Test với một micro product học viên đã có. Hỏi về việc họ đã làm, không hỏi họ có thích ý tưởng không.
4. **Nhắc trước khi ra mắt:** dùng mục 5a để nhắc rằng app có người dùng thật cần kiểm cấu hình dữ liệu trước khi chia sẻ link. Không cần tên công cụ cụ thể.
5. **Bài tập ở nhà (tuỳ chọn):** học viên liệt kê ba cách validate không cần build, và nói bước nào AI giúp được, bước nào vẫn cần gặp người.

## Giới hạn

- Chỉ tìm kiếm web công khai và đọc trang công khai, không đăng nhập. Vì vậy một số trang (Carta, Indie Hackers) trả lỗi 403 và chúng ta không đọc được.
- Trong 22 hàng, 13 đọc được nguồn chính và 9 chưa: Carta, Sensor Tower, MicroConf, Indie Hackers (hai hàng), Fast Company, Mom Test, Virzi, CB Insights. Các hàng này đã ghi rõ ở bảng.
- Không tìm được dữ liệu gốc về tỉ lệ sống sót của micro-SaaS do một người làm. Chúng ta không dùng các con số "tỉ lệ chết" không truy được nguồn.
- Số của Stripe đếm các công ty lập qua Atlas, và mẫu của Stack Overflow là developer, nên cả hai chỉ là nền, chưa phải mức phổ biến của micro product.
- Không tìm được nghiên cứu nào đo việc prototype nhanh bằng AI có đổi kết quả validate hay không.
- Bốn case ở mục 4 là lời tự kể, không đại diện. Chúng ta không có số liệu về mức dùng thật, và cũng không có số liệu tin được về tỉ lệ thành công.
- Stripe, Carta, UpGuard và Wiz đều bán sản phẩm hoặc dịch vụ liên quan, nên số liệu của họ có thể lệch về phía câu chuyện của chính họ.
- Chưa nghiên cứu nghĩa vụ dữ liệu cá nhân và gánh nặng bảo trì (mục 5c).
- Nhiều nguồn cũ hơn một năm (đã ghi "cũ"). Các phương pháp validate ở mục 3a cũng có trước thời AI.

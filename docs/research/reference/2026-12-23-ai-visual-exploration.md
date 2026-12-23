---
status: private working notes
date: 2026-12-23
topic: AI cho moodboard, design variations, brand imagery và concept generation
used_by:
  - lessons/07-explore-ideas
  - lessons/08-visual-direction
extends:
  - docs/research/reference/2026-12-12-visual-concept-ideation-with-ai.md
  - docs/research/reference/2026-12-18-moodboard-to-style-with-ai.md
  - docs/research/reference/2026-12-22-ai-explore-mistakes.md
verification: Gần như chưa mở được nguồn web nào trong đợt này vì network của session chặn host. Phần lớn claim mới chỉ dựa trên tóm tắt kết quả tìm kiếm do máy viết. Trong đợt này chỉ mở được hai trang của Anthropic (vendor). Các dòng ghi "đã đọc phiên trước" lấy trạng thái từ note cũ, chưa mở lại.
---

# Dùng AI để khám phá ý tưởng và hình ảnh

**Khoá nên giữ thứ tự "bạn trước, AI sau", thêm cách kiểm tra output, và thêm một phần ngắn về brand imagery vì Lesson 8 chưa có.** Concept generation thuộc Lesson 7. Moodboard, design variations và brand imagery thuộc Lesson 8. Một số nghiên cứu cho thấy AI có thể nâng điểm của từng ý nhưng làm cả tập ý hẹp lại, còn UI dựng từ prompt không ràng buộc thường na ná nhau. Chưa nghiên cứu nào chúng ta tìm được đo đúng chuỗi của khoá, từ moodboard đến vài bản style rồi key screens. Riêng brand imagery có thêm rủi ro về niềm tin, bản quyền và nghĩa vụ gắn nhãn. Vì gần như chưa đọc được trang gốc, con số mới trong note này **chưa nên đưa lên slide**.

| Chủ đề | Bằng chứng | Nơi đưa vào (đề xuất) |
|---|---|---|
| Moodboard | Mỏng. Chưa thấy nghiên cứu nào so đủ board làm tay với board làm cùng AI | Lesson 8, mục 1.1 và 1.2 |
| Design variations | Vừa phải cho ý "làm nhiều bản", yếu cho cách prompt cụ thể | Lesson 8, mục 1.4 |
| Brand imagery | Nhiều claim nhưng đều chưa đọc trang | Lesson 8, thêm khối "Imagery" |
| Concept generation | Khá nhất, dù ít nghiên cứu đúng về product design | Lesson 7, mục 1 |

**Cách đọc bảng.** **primary** là bài nghiên cứu, cơ quan nhà nước, toà án hoặc tổ chức nghiên cứu (NN/g). **secondary** là báo, bài của người làm nghề hoặc hãng luật. **lead** là tài liệu của vendor. "chưa đọc trang" nghĩa là chỉ thấy tóm tắt từ kết quả tìm kiếm, nên URL có thể gắn nhầm claim và số liệu phải kiểm tra lại.

## 1. Moodboard

AI giúp được việc mở rộng và diễn tả board, nhưng chưa có bằng chứng rằng board làm cùng AI truyền đạt tốt hơn. Hai bằng chứng gần nhất vẫn là hai nghiên cứu đã có trong khoá.

| # | Claim | Nguồn | Tier | Status |
|---|---|---|---|---|
| M1 | 60 người sketch ý tưởng: nhóm dùng AI tạo ảnh bám ví dụ đầu nhiều hơn, ra ít ý hơn, kém đa dạng và kém gốc hơn. Task không phải moodboard | [Wadinambiarachchi và cộng sự, CHI 2024](https://arxiv.org/html/2403.11164v1) | primary | đã đọc phiên trước (chưa đọc nguyên văn phần giới hạn) |
| M2 | Board cảm hứng do AI tạo ảnh ra nhiều hình nhưng đa dạng hạn chế so với cách truyền thống | [Ranscombe và cộng sự, 2024](https://www.cambridge.org/core/journals/proceedings-of-the-design-society/article/inspiration-or-indication-evaluating-the-qualities-of-design-inspiration-boards-created-using-text-to-image-generative-ai/283F61879086563CC07E89DF25FB4BB9) | primary | đã đọc phiên trước, chỉ abstract; số người tham gia `[to confirm]` |
| M3 | Đính ảnh chụp một board Pinterest kèm prompt rộng thì công cụ prototype ra thiết kế giống phong cách board, không chính xác từng pixel | [NN/g, AI Prototyping](https://www.nngroup.com/articles/ai-prototyping/) | primary | chưa đọc trang `[to confirm]`; chưa rõ ý này nằm ở bài này hay bài M4 |
| M4 | Gọi đúng tên một style cho kết quả tốt hơn dùng từ mơ hồ như "clean", "modern". Công cụ không nhận ảnh thì nhờ chatbot tả style thành chữ | [NN/g, Prompt to Design Interfaces](https://www.nngroup.com/articles/vague-prototyping/) | primary | chưa đọc trang `[to confirm]` |
| M5 | Trong đồng sáng tạo giữa designer và AI, cảm giác sở hữu tương quan với độ sáng tạo (r=0,43, p<0,001). Không đo trên moodboard | [PMC13113106](https://pmc.ncbi.nlm.nih.gov/articles/PMC13113106/) | primary | chưa đọc trang `[to confirm]` |
| M6 | Trong một nghiên cứu ý tưởng theo nhóm, người tham gia nhìn chung thấy ảnh AI làm riêng cho task không hữu ích hoặc không liên quan | [E&PDE 2025](https://www.designsociety.org/download-publication/48545/influence_of_image_stimuli_on_design_creativity_exploration_of_generative_ai_in_group_ideation) | primary | chưa đọc trang `[to confirm]` |

**Reference và bản quyền.** Lưu ảnh vào board không đồng nghĩa với được dùng lại ảnh đó.

| # | Claim | Nguồn | Tier | Status |
|---|---|---|---|---|
| R1 | Pinterest cấm scrape hoặc thu thập dữ liệu, nội dung theo cách không được phép | [Pinterest Terms](https://policy.pinterest.com/en/terms-of-service) | primary | chưa đọc trang `[to confirm]` |
| R2 | Pinterest có điều khoản mới hiệu lực 12/11/2026, thêm quy định dùng GenAI | [Pinterest, Changes to our policies](https://help.pinterest.com/en/article/changes-to-our-policies) | primary | chưa đọc trang `[to confirm]` |
| R3 | Trên Dribbble, tác giả giữ bản quyền; người dùng khác được xem qua dịch vụ, không được dùng lại | [Dribbble Terms](https://dribbble.com/terms) | primary | chưa đọc trang `[to confirm]`; bản được lập chỉ mục có thể đã khoảng 2 năm |
| R4 | Bài của hãng luật cho rằng dùng riêng làm reference thường ít rủi ro, còn đưa vào pitch, portfolio công khai thì rủi ro cao hơn; ghi credit không phải là giấy phép. Chưa thấy phán quyết nào ở Mỹ về moodboard | [Kai Smith Law](https://kaismithlaw.com/resources/are-pinterest-images-copyright-free) | secondary (marketing của hãng luật) | chưa đọc trang `[to confirm]` |

**Suy luận.** Học viên nên ghi link, tác giả, giấy phép cho từng hình và không đặt reference vào UI cuối. Câu "đổi ít nhất hai yếu tố" ở Lesson 8, mục 1.6 nên được hiểu là cách học từ reference. Chưa nguồn nào trong đợt này nói rằng làm vậy thì dùng lại là hợp pháp. Việc tải tác phẩm của người khác lên công cụ AI làm style reference là câu hỏi riêng, chưa tìm thấy nguồn trả lời.

## 2. Design variations

Làm vài bản trước khi nhận feedback có cơ sở, nhưng xin AI nhiều bản chưa chắc ra nhiều hướng khác nhau. Không nghiên cứu nào chúng ta tìm được cho ra số bản tối ưu; 2 đến 3 là quy ước dạy học.

| # | Claim | Nguồn | Tier | Status |
|---|---|---|---|---|
| V1 | 33 người làm banner quảng cáo: làm song song đạt 445,0 so với 397,9 click trên một triệu lượt hiển thị khi làm tuần tự, và các bản đa dạng hơn. Người mới, một đề bài, chưa đo việc xin AI nhiều bản | [Dow và cộng sự, 2010](https://hci.stanford.edu/publications/2010/parallel-prototyping/ParallelPrototyping2010-final.pdf) | primary | chưa đọc trang `[to confirm]` |
| V2 | Thiết kế được xem một mình thì người dùng chấm cao hơn và ít chê hơn so với khi xem cùng các bản khác | [Tohidi và cộng sự, CHI 2006](https://www.microsoft.com/en-us/research/publication/getting-the-design-right-and-the-right-design-testing-many-is-better-than-one/) | primary | chưa đọc trang `[to confirm]` |
| V3 | Qua 15 model, độ khác biệt trung bình của UI là 0,581 so với 0,902 giữa các cặp do người làm | [Design Creativity Bench, 2026](https://arxiv.org/abs/2610.11539) | primary, preprint | chưa đọc trang `[to confirm]` |
| V4 | 73 website làm bằng một công cụ: 6 kiểu "house style" chiếm 64 site (88%). Một khoá học, một công cụ | [One Tool, One Taste?, 2026](https://arxiv.org/abs/2609.38183) | primary, preprint | chưa đọc trang `[to confirm]` |
| V5 | Trong một task làm UI giới hạn thời gian, người tham gia thấy điểm xuất phát do AI làm thu hẹp khám phá, và các giao diện giống nhau hơn. Chưa biết số người | [Kobiella và cộng sự, CHI 2026](https://dl.acm.org/doi/full/10.1145/3772318.3790758) | primary | chưa đọc trang `[to confirm]` |
| V6 | Model nêu 3 phương án theme rồi mới sinh code thì screenshot khác nhau hơn (similarity 0,68 xuống 0,54, 168 prompt, LLM chấm) | [Vibe design agents](https://arxiv.org/abs/2609.15078) | primary, preprint; tác giả thuộc Google Labs | đã đọc phiên trước |
| V7 | Cũng bài V6: các phiên bản v1 và v3 báo cáo khác nhau, và A/B test thật không cho thay đổi có ý nghĩa thống kê | [Vibe design agents](https://arxiv.org/abs/2609.15078) | primary, preprint | chưa đọc trang trong đợt này `[to confirm]` |
| V8 | Nên nêu rõ hướng typography, màu, motion, nền và các mặc định cần tránh. Model vẫn có thể rơi vào mặc định mới. Không có số đo | [Claude blog](https://claude.com/resources/articles/improving-frontend-design-through-skills) | lead | đã đọc (một model nhỏ trích từ trang) |
| V9 | Prompt mẫu yêu cầu đổi theme, font, phong cách giữa các bản; minh hoạ bằng ảnh trước và sau, không có số đo | [Claude cookbook](https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics) | lead | đã đọc (một model nhỏ trích từ trang) |

**Chọn bản nào.** Câu hỏi "thích bản nào" không cho biết bản nào dùng được.

| # | Claim | Nguồn | Tier | Status |
|---|---|---|---|---|
| E1 | So 2 đến 3 biến thể thì khác biệt phải rõ với người không làm thiết kế, ít yếu tố thay đổi, đảo thứ tự. Test 5 giây đủ cho ấn tượng về style, không đủ để đọc chữ | [NN/g, Testing Visual Design](https://www.nngroup.com/articles/testing-visual-design/) | primary | đã đọc phiên trước |
| E2 | Người dùng thích đúng bản chạy tốt nhất khoảng 70% số lần | [NN/g, Satisfaction vs Performance](https://www.nngroup.com/articles/satisfaction-vs-performance-metrics/) | primary | chưa đọc trang `[to confirm]` |
| E3 | Một bài năm 2023 thấy khả năng nhận thức và độ phức tạp của hình tác động đến ấn tượng 5 giây, và phê bình cách method này đang được dùng | [Behaviour & Information Technology](https://www.tandfonline.com/doi/full/10.1080/0144929X.2023.2272747) | primary | chưa đọc trang `[to confirm]` |
| E4 | 983 màn mobile: cách dùng LLM để critique vẫn kém xa người chấm | [UICrit, 2024](https://arxiv.org/pdf/2407.08850) | primary | chưa đọc trang `[to confirm]` |

**Suy luận.** Trước khi dựng, bạn viết từ mood và 2 đến 3 điều kiện bắt buộc (đọc được chữ, tìm ra hành động chính, đúng brand). Bản nào không đạt thì loại, rồi mới xem 5 giây và so cạnh nhau. Với 3 đến 5 người xem, kết quả chỉ để định hướng.

## 3. Brand imagery

Lesson 8 hiện dừng ở màu, chữ, hình khối và mật độ. Ảnh và minh hoạ cần quy tắc riêng, vì giữ nhất quán qua nhiều ảnh còn khó. Toàn bộ claim trong mục này **chưa đọc trang**.

### 3.1 Từ imagery guide đến prompt

| # | Claim | Nguồn | Tier | Status |
|---|---|---|---|---|
| B1 | Photography style guide gồm ánh sáng, tông màu, bố cục, phong cách chỉnh sửa và chỉ đạo người mẫu | [Shopify](https://www.shopify.com/blog/photography-style-guide) | secondary | chưa đọc trang `[to confirm]` |
| B2 | Có brand ghi cả danh sách loại trừ, ví dụ không dùng ảnh trông như stock hoặc dàn dựng | [Forrester](https://go.forrester.com/brand/design-system/photography/) | primary | chưa đọc trang `[to confirm]` |
| B3 | Chi tiết nhỏ như tàn nhang hay logo trên áo có thể không khớp ảnh reference | [Midjourney, Omni Reference](https://docs.midjourney.com/hc/en-us/articles/36285124473997-Omni-Reference) | lead | chưa đọc trang `[to confirm]` |
| B4 | Model vẫn có thể gặp khó khi đặt chữ chính xác và rõ. Tài liệu của Google lại nói model của họ render chữ tốt | [OpenAI](https://developers.openai.com/api/docs/guides/image-generation), [Google](https://ai.google.dev/gemini-api/docs/image-generation) | lead | chưa đọc trang `[to confirm]`; hai vendor nói khác nhau |
| B5 | Lấy style từ ảnh reference hay kéo theo cả nội dung của ảnh đó | [Only-Style](https://arxiv.org/html/2506.09916) | primary, preprint | chưa đọc trang `[to confirm]` |
| B6 | Benchmark sinh bộ ảnh thấy mọi model được test đều còn thiếu nhất quán đáng kể | [arXiv 2506.23275](https://arxiv.org/html/2506.23275) | primary, preprint | chưa đọc trang `[to confirm]` |
| B7 | Custom model cần khoảng 10 đến 30 ảnh đại diện và người dùng phải xác nhận quyền với ảnh | [Adobe Help](https://helpx.adobe.com/firefly/web/custom-models/get-started-with-custom-models/train-custom-models.html) | lead | chưa đọc trang `[to confirm]`; kích thước ảnh tối thiểu khác nhau giữa các trang Adobe |

**Suy luận.** Mỗi mục của imagery guide thành một đoạn prompt cố định (chủ thể và con người, ánh sáng, màu theo vai trò, bố cục và chỗ cho headline, chất liệu minh hoạ, điều cần loại). Bạn giữ nguyên đoạn đó, đính một style reference và chỉ đổi dòng chủ thể. Logo và chữ đặt trong công cụ thiết kế. Icon nên lấy từ icon library, AI chỉ để thử ý.

### 3.2 Phản ứng của người xem và case

| # | Claim | Nguồn | Tier | Status |
|---|---|---|---|---|
| T1 | Khi không được báo, người xem không đánh giá ảnh AI thấp hơn ảnh stock; khi nghi là AI, họ có thể phản ứng xấu | [NN/g](https://www.nngroup.com/articles/ai-generated-images/) | primary | chưa đọc trang `[to confirm]` |
| T2 | Hơn 2.000 người: quảng cáo AI (video) bị đánh giá khó chịu, nhàm và khó hiểu hơn | [NielsenIQ, 2024](https://nielseniq.com/global/en/news-center/2024/niq-research-uncovers-hidden-consumer-attitudes-toward-ai-generated-ads/) | primary, công ty thương mại | chưa đọc trang `[to confirm]` |
| T3 | Banner AI cạnh tranh được với stock chuyên nghiệp; CTR cao hơn đến 50% so với một ảnh do người làm, trên hơn 173.000 lượt hiển thị | [Hartmann và cộng sự, IJRM](https://www.sciencedirect.com/science/article/pii/S0167811624000843) | primary | chưa đọc trang `[to confirm]` |
| T4 | Coca-Cola: các bản remake bằng AI 2024 và 2025 bị chê "soulless". Năm 2026, quảng cáo ở Mỹ dùng diễn viên thật, còn bản ở Anh vẫn do AI tạo | [Fast Company](https://www.fastcompany.com/91647554/coca-cola-ditched-the-ai-for-its-new-holiday-ad), [Adweek](https://www.adweek.com/creativity/ai-is-off-the-festive-dinner-menu-in-cokes-2026-holiday-ad/) | secondary | chưa đọc trang `[to confirm]` |
| T5 | McDonald's Hà Lan rút quảng cáo Giáng sinh làm bằng AI (12/2025) sau khi bị chê | [Wikipedia](https://en.wikipedia.org/wiki/It%27s_the_Most_Terrible_Time_of_the_Year) | secondary | chưa đọc trang `[to confirm]` |
| T6 | Quảng cáo Guess trên Vogue (8/2025) dùng người mẫu AI kèm disclaimer nhỏ và vẫn bị chỉ trích | [DesignRush](https://news.designrush.com/7-worst-ai-advertising-backfires-2025) | secondary | chưa đọc trang `[to confirm]` |

Case thành công tìm được đều do vendor công bố và chưa được kiểm toán độc lập, nên note này không đưa vào. Nhiều case backlash là video, hợp để bàn về cảm nhận hơn là làm bằng chứng cho ảnh tĩnh trong product.

### 3.3 Bản quyền và gắn nhãn

| # | Claim | Nguồn | Tier | Status |
|---|---|---|---|---|
| L1 | Ở Mỹ, chỉ viết prompt chưa đủ để là tác giả; phần người chọn, sắp xếp, chỉnh sửa có thể được bảo hộ | [US Copyright Office, Part 2](https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf) | primary | chưa đọc trang `[to confirm]` |
| L2 | Việt Nam, Luật 131/2025/QH15 (hiệu lực 1/4/2026): sản phẩm có AI cần đóng góp đáng kể của con người; có ngoại lệ giới hạn cho việc dùng dữ liệu công khai để huấn luyện AI | [Lexology](https://www.lexology.com/library/detail.aspx?g=52135869-d11f-4291-875a-06ddc6311705) | secondary | chưa đọc trang `[to confirm]`; số điều khác nhau giữa các nguồn |
| L3 | Điều khoản công cụ có thể giao output cho người dùng, nhưng chỉ trong phạm vi luật cho phép và vẫn tuỳ quyền của bên thứ ba | [Midjourney Terms](https://docs.midjourney.com/hc/en-us/articles/32083055291277-Terms-of-Service) | lead | chưa đọc trang `[to confirm]` |
| L4 | EU AI Act Article 50 áp dụng từ 2/8/2026. Ảnh người hoặc sản phẩm chân thực có thể bị xem là deep fake; nội dung rõ ràng hư cấu nằm ngoài | [Bird & Bird](https://www.twobirds.com/en/insights/2026/european-commission-adopts-final-guidelines-on-ai-act-article-50-transparency-obligations-first-impr) | secondary | chưa đọc trang `[to confirm]` |
| L5 | Việt Nam, Nghị định 142/2026/NĐ-CP (hiệu lực 1/5/2026): bên triển khai phải gắn nhãn nhìn thấy được cho ảnh, âm thanh, video AI mô phỏng người thật hoặc tái hiện sự kiện thật | [LuatVietnam](https://english.luatvietnam.vn/legal-updates/mandatory-labels-required-for-ai-generated-content-892-109041-article.html) | secondary | chưa đọc trang `[to confirm]`; các nguồn ghi số điều khác nhau (18 hoặc 19) |
| L6 | Metadata C2PA thường bị mất khi đăng lên mạng xã hội; không có credential thì không kết luận được gì | [Wikipedia](https://en.wikipedia.org/wiki/Content_Credentials) | secondary | chưa đọc trang `[to confirm]` |

**Suy luận.** Ảnh "khách hàng", "thành viên team" hay ảnh sản phẩm chân thực do AI tạo là trường hợp nên gắn nhãn rõ nhất. Đây không phải tư vấn pháp lý, và luật ở Mỹ về disclosure chưa được tìm hiểu.

### 3.4 Checklist cho một ảnh brand (suy luận, chưa được kiểm chứng)

1. Ảnh có đúng màu, ánh sáng, bố cục và từ mood trong imagery guide không?
2. Đặt 6 ảnh cạnh nhau, nhân vật, style, nét và phối cảnh có nhất quán không?
3. Tay, mặt, chữ, logo, chi tiết sản phẩm và bóng đổ có lỗi không?
4. Ảnh có hứa điều sản phẩm không làm được, hoặc dựng khách hàng, testimonial giả không?
5. Ảnh có lặp lại stereotype, hoặc dùng gương mặt người thật chưa đồng ý không?
6. Bạn có quyền với reference đã tải lên, và gói đang dùng có cho phép mục đích này không?
7. Người xem có thể tưởng là ảnh thật không? Nếu có thì kiểm tra nghĩa vụ gắn nhãn.
8. Đã ghi công cụ, ngày, prompt, reference và phần người sửa chưa?
9. Ảnh thật, stock có giấy phép hoặc hình vẽ tay có an toàn hơn cho chỗ này không?

## 4. Concept generation

AI thường giúp từng ý được chấm cao hơn, còn cả tập ý thì hẹp lại. Thời điểm đưa AI vào và việc ai chọn ý đều ảnh hưởng đến kết quả.

| # | Claim | Nguồn | Tier | Status |
|---|---|---|---|---|
| C1 | Meta-analysis 28 nghiên cứu: người có AI hơn người không có AI (g = 0,27) nhưng đa dạng ý giảm (g = -0,86; 95% CI -1,23 đến -0,49) | [Holzner và cộng sự, 2025](https://arxiv.org/abs/2505.17241) | primary, preprint | chưa đọc trang `[to confirm]` |
| C2 | Meta-analysis 106 thí nghiệm: trung bình tổ hợp người và AI kém hơn bên tốt hơn trong hai bên; phần kém chủ yếu ở task ra quyết định, task sáng tạo có vẻ khả quan hơn | [Vaccaro và cộng sự, 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11659167/) | primary | chưa đọc trang `[to confirm]` |
| C3 | 776 người ở P&G: cá nhân có AI đạt gần bằng nhóm hai người không có AI; ý top 10% đến từ nhóm có AI nhiều khoảng gấp 3 so với cá nhân không có AI. Đo chất lượng, không đo đa dạng | [Dell'Acqua và cộng sự](https://www.nber.org/papers/w33641) | primary | chưa đọc trang `[to confirm]`; bản journal được báo là 791 người |
| C4 | 60 người viết ý tưởng: tự viết trước thì sở hữu (4,99 so với 3,97) và tự chủ (4,40 so với 3,42) cao hơn dùng LLM từ đầu. Task viết | [Timing Matters, CHI 2025](https://dl.acm.org/doi/10.1145/3706598.3713146) | primary | chưa đọc trang `[to confirm]` |
| C5 | 148 nhóm ba người: cùng 15 phút dùng model, dùng ở lúc chọn thay vì lúc tìm ý thì điểm sáng tạo thấp hơn 0,62 SD | [Too Late to Prune, 2026](https://arxiv.org/pdf/2610.14984) | primary, preprint | chưa đọc trang `[to confirm]` |
| C6 | Bốn nghiên cứu: dùng AI sinh ý làm giảm đa dạng, dùng AI để chọn giữ đa dạng gần mức chỉ có người | [MIT SMR, 2026](https://store.hbr.org/product/the-hidden-cost-of-ai-assisted-creativity/SR0514) | secondary | chưa đọc trang `[to confirm]` |
| C7 | Model sinh ý từng bước (chain-of-thought) giảm fixation; kết hợp persona thì đa dạng cao nhất. Bản v1 viết dè dặt hơn v2 | [arXiv 2602.20408](https://arxiv.org/html/2602.20408v2) | primary, preprint | chưa đọc trang `[to confirm]` |
| C8 | Prompt theo Design Thinking, C-K hay SCAMPER hiếm khi hơn prompt đơn giản một cách có ý nghĩa | [IDEAFix, 2026](https://arxiv.org/pdf/2606.00875) | primary, preprint | chưa đọc trang `[to confirm]` |
| C9 | Người sàng lọc được AI gợi ý loại một phương án nhiều hơn khoảng 9 điểm phần trăm; lời giải thích của AI thuyết phục cả chuyên gia lẫn người mới | [The Narrative AI Advantage?, 2025](https://mackinstitute.wharton.upenn.edu/wp-content/uploads/2025/04/WTIC.2025_Lane-Jacqueline_The-Narrative-AI-Advantage.pdf) | primary, working paper | chưa đọc trang `[to confirm]` |
| C10 | Hai thí nghiệm, 1.100 người: kết quả tốt hơn khi có LLM giúp, nhưng sau đó khi tự làm thì kém hơn | [Kumar và cộng sự, CHI 2025](https://arxiv.org/html/2410.03703v2) | primary | chưa đọc trang `[to confirm]` |

C5 và C6 nhìn như ngược nhau, nhưng C5 đo điểm sáng tạo còn C6 đo độ đa dạng của tập ý. **Suy luận:** một quy tắc hợp cả hai là mỗi người viết trước, AI mở rộng tập ý rồi nhóm mới lọc, và không thêm ý AI sau khi đã lọc.

## 5. Đề xuất cho khoá

Mọi đề xuất dưới đây là **suy luận của chương trình**, chưa dạy thử. Chưa file lesson nào được sửa.

### Lesson 7: Explore Ideas

| Ưu tiên | Đề xuất | Dựa vào |
|---|---|---|
| 1 | Giữ "bạn trước, AI sau". Có thể ghi thêm rằng một nghiên cứu trên task viết ủng hộ thứ tự này | C4 |
| 2 | Ở phần "Ai chọn ý", mỗi người chấm trước khi xem điểm hay lời giải thích của AI | C9 |
| 3 | Thêm một lượt vào prompt: xin nhiều tên ý ngắn, rồi yêu cầu thay các ý gần trùng bằng ý khác hẳn, có thể theo 2 đến 3 vai người dùng | C7 |
| 4 | Không giới thiệu SCAMPER như cách đã được chứng minh làm output AI tốt hơn | C8 |
| 5 | Sau khi đã lọc ý thì không xin AI thêm ý | C5 |

Prompt "đi ngược giả định" hiện có trong lesson vẫn giữ được, nhưng chưa thấy nghiên cứu nào đo nó.

### Lesson 8: Visual Direction

| Ưu tiên | Đề xuất | Dựa vào |
|---|---|---|
| 1 | Thêm khối "Imagery" vào trang visual direction: chủ thể, ánh sáng, bố cục, kiểu minh hoạ, điều cần loại | B1, B2; suy luận |
| 2 | Thêm quy tắc reference: ghi link, tác giả, giấy phép; không đặt reference vào UI cuối | R1 đến R4 |
| 3 | Thêm checklist ảnh AI (mục 3.4) làm handout, kèm câu hỏi về gắn nhãn | L4, L5, T1 |
| 4 | Ở bước dựng màn, liệt kê các mặc định cần tránh và dựng mỗi hướng trong một lượt riêng. Nếu chỉ khác màu nhấn thì viết lại mô tả | V3, V4, V8; suy luận |
| 5 | Viết 2 đến 3 điều kiện bắt buộc trước khi dựng, và nói rõ test 5 giây chỉ chọn style, không chứng minh màn dùng được | E1, E3 |
| 6 | Ở câu trích arXiv 2609.15078, ghi thêm tác giả thuộc vendor và A/B test thật không có thay đổi có ý nghĩa | V7 |
| 7 | Nếu còn giờ, thử prompt tả style của board thành chữ (không tả nội dung, layout), rồi người sửa | M4 |

Activity của Lesson 8 vốn chưa dạy thử, nên brand imagery hợp làm handout hoặc homework hơn là thêm một activity trên lớp. Homework có thể là: tạo 6 ảnh từ cùng một khối Imagery, chấm theo checklist, giữ tối đa 2 ảnh và ghi lý do.

## 6. Câu hỏi mở cho người dạy

- Winnie muốn brand imagery là một phần của Lesson 8, một buổi riêng, hay tài liệu đọc thêm?
- Project của học viên có cần ảnh người hoặc ảnh sản phẩm chân thực không? Câu trả lời quyết định mức cần dạy về gắn nhãn.
- Có cho phép session mở các domain chính để đọc trang không (arxiv.org, dl.acm.org, cambridge.org, nngroup.com, copyright.gov, english.luatvietnam.vn, helpx.adobe.com)?
- Ai kiểm tra bản gốc của Nghị định 142/2026 và Luật 131/2025 trước khi đưa cho học viên?

## 7. Chưa tìm được và chỗ cần lưu ý

- Chưa thấy nghiên cứu so moodboard làm tay với moodboard làm cùng AI về giao tiếp với stakeholder hay cảm giác sở hữu.
- Chưa thấy nghiên cứu về số biến thể tối ưu, prompt song song so với tuần tự cho UI, hay rubric đã được kiểm chứng để chọn style.
- Chưa thấy case product design nào có kết quả đo độc lập cho chuỗi moodboard đến nhiều bản style của một màn.
- Chưa thấy nghiên cứu về ảnh AI trong product UI, icon, minh hoạ, độ chính xác màu brand, hay người dùng Việt Nam.
- Link Dow 2010 có ba biến thể giữa các note (bản `-final`, bản không hậu tố, bản `-submitted`). Claim V1 vẫn là `[to confirm]`.
- Note cũ ghi V6 đã xác minh; đợt này chỉ thấy tóm tắt có thêm V7, nên cần đọc lại cả bài.
- Ngoài các bảng trên, research note còn có số liệu về prompting (arXiv 2402.01727) mà chiều của metric chưa rõ, nên note này không dùng.

## 8. Nguồn

Truy cập 2026-12-23, trừ các dòng đọc ở phiên trước.

| URL | Claim | Tier | Đã đọc trang |
|---|---|---|---|
| https://arxiv.org/html/2403.11164v1 | M1 | primary | có, phiên trước |
| https://www.cambridge.org/core/journals/proceedings-of-the-design-society/article/inspiration-or-indication-evaluating-the-qualities-of-design-inspiration-boards-created-using-text-to-image-generative-ai/283F61879086563CC07E89DF25FB4BB9 | M2 | primary | một phần (abstract), phiên trước |
| https://www.nngroup.com/articles/ai-prototyping/ | M3 | primary | không |
| https://www.nngroup.com/articles/vague-prototyping/ | M4 | primary | không |
| https://pmc.ncbi.nlm.nih.gov/articles/PMC13113106/ | M5 | primary | không |
| https://www.designsociety.org/download-publication/48545/influence_of_image_stimuli_on_design_creativity_exploration_of_generative_ai_in_group_ideation | M6 | primary | không |
| https://policy.pinterest.com/en/terms-of-service | R1 | primary | không |
| https://help.pinterest.com/en/article/changes-to-our-policies | R2 | primary | không |
| https://dribbble.com/terms | R3 | primary | không |
| https://kaismithlaw.com/resources/are-pinterest-images-copyright-free | R4 | secondary (marketing của hãng luật) | không |
| https://hci.stanford.edu/publications/2010/parallel-prototyping/ParallelPrototyping2010-final.pdf | V1 | primary | không |
| https://www.microsoft.com/en-us/research/publication/getting-the-design-right-and-the-right-design-testing-many-is-better-than-one/ | V2 | primary | không |
| https://arxiv.org/abs/2610.11539 | V3 | primary, preprint | không |
| https://arxiv.org/abs/2609.38183 | V4 | primary, preprint | không |
| https://dl.acm.org/doi/full/10.1145/3772318.3790758 | V5 | primary | không |
| https://arxiv.org/abs/2609.15078 | V6, V7 | primary, preprint; tác giả thuộc Google Labs | có, phiên trước |
| https://claude.com/resources/articles/improving-frontend-design-through-skills | V8 | lead | có |
| https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics | V9 | lead | có |
| https://www.nngroup.com/articles/testing-visual-design/ | E1 | primary | có, phiên trước |
| https://www.nngroup.com/articles/satisfaction-vs-performance-metrics/ | E2 | primary | không |
| https://www.tandfonline.com/doi/full/10.1080/0144929X.2023.2272747 | E3 | primary | không |
| https://arxiv.org/pdf/2407.08850 | E4 | primary | không |
| https://www.shopify.com/blog/photography-style-guide | B1 | secondary | không |
| https://go.forrester.com/brand/design-system/photography/ | B2 | primary | không |
| https://docs.midjourney.com/hc/en-us/articles/36285124473997-Omni-Reference | B3 | lead | không |
| https://developers.openai.com/api/docs/guides/image-generation | B4 | lead | không |
| https://ai.google.dev/gemini-api/docs/image-generation | B4 | lead | không |
| https://arxiv.org/html/2506.09916 | B5 | primary, preprint | không |
| https://arxiv.org/html/2506.23275 | B6 | primary, preprint | không |
| https://helpx.adobe.com/firefly/web/custom-models/get-started-with-custom-models/train-custom-models.html | B7 | lead | không |
| https://www.nngroup.com/articles/ai-generated-images/ | T1 | primary | không |
| https://nielseniq.com/global/en/news-center/2024/niq-research-uncovers-hidden-consumer-attitudes-toward-ai-generated-ads/ | T2 | primary, công ty thương mại | không |
| https://www.sciencedirect.com/science/article/pii/S0167811624000843 | T3 | primary | không |
| https://www.fastcompany.com/91647554/coca-cola-ditched-the-ai-for-its-new-holiday-ad | T4 | secondary | không |
| https://www.adweek.com/creativity/ai-is-off-the-festive-dinner-menu-in-cokes-2026-holiday-ad/ | T4 | secondary | không |
| https://en.wikipedia.org/wiki/It%27s_the_Most_Terrible_Time_of_the_Year | T5 | secondary | không |
| https://news.designrush.com/7-worst-ai-advertising-backfires-2025 | T6 | secondary | không |
| https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf | L1 | primary | không |
| https://www.lexology.com/library/detail.aspx?g=52135869-d11f-4291-875a-06ddc6311705 | L2 | secondary | không |
| https://docs.midjourney.com/hc/en-us/articles/32083055291277-Terms-of-Service | L3 | lead | không |
| https://www.twobirds.com/en/insights/2026/european-commission-adopts-final-guidelines-on-ai-act-article-50-transparency-obligations-first-impr | L4 | secondary | không |
| https://english.luatvietnam.vn/legal-updates/mandatory-labels-required-for-ai-generated-content-892-109041-article.html | L5 | secondary | không |
| https://en.wikipedia.org/wiki/Content_Credentials | L6 | secondary | không |
| https://arxiv.org/abs/2505.17241 | C1 | primary, preprint | không |
| https://pmc.ncbi.nlm.nih.gov/articles/PMC11659167/ | C2 | primary | không |
| https://www.nber.org/papers/w33641 | C3 | primary | không |
| https://dl.acm.org/doi/10.1145/3706598.3713146 | C4 | primary | không |
| https://arxiv.org/pdf/2610.14984 | C5 | primary, preprint | không |
| https://store.hbr.org/product/the-hidden-cost-of-ai-assisted-creativity/SR0514 | C6 | secondary | không |
| https://arxiv.org/html/2602.20408v2 | C7 | primary, preprint | không |
| https://arxiv.org/pdf/2606.00875 | C8 | primary, preprint | không |
| https://mackinstitute.wharton.upenn.edu/wp-content/uploads/2025/04/WTIC.2025_Lane-Jacqueline_The-Narrative-AI-Advantage.pdf | C9 | primary, working paper | không |
| https://arxiv.org/html/2410.03703v2 | C10 | primary | không |

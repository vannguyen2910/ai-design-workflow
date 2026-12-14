# AI-built Micro Tools Research Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (hoặc superpowers:subagent-driven-development nếu Winnie chọn) để làm plan này từng task. Steps dùng checkbox `- [ ]`.

**Goal:** Một file desk research về việc designer và người làm product tự build micro tool bằng AI (HTML, GitHub Pages) để thay công cụ của bên thứ ba, có nguồn, ngày và mức chắc chắn cho từng ý.

**Architecture:** Sáu chủ đề, mỗi chủ đề một worker tìm và đọc nguồn công khai, trả về bản ghi theo cùng một schema. Một bước kiểm lại nguồn gốc cho các ý sẽ được trích. Một bước tổng hợp viết ra file duy nhất theo đúng khuôn các file `desk-research-*.md` đang có.

**Tech Stack:** WebSearch, WebFetch, `grep` để kiểm hàng bảng. Không thêm code.

**Spec:** Yêu cầu của Winnie trong chat ngày 2026-12-06 (tool bằng AI thay third party, ví dụ accessibility tool và unmoderated testing tool bằng HTML và GitHub), và khuôn của `learning/reference/desk-research-publish-markdown-hub.md`.

## Global Constraints

- Model: `haiku` cho worker tìm và đọc nguồn; `sonnet` cho tổng hợp và viết. Không dùng `opus` hay `fable`. Không đổi model của session chính.
- Chỉ trang công khai, đọc bằng WebSearch và WebFetch. Không đăng nhập, không vượt tường đăng nhập (LinkedIn, X), không crawl hàng loạt, theo ToS của từng trang.
- Mỗi ý trong file có URL, năm xuất bản, và nhãn: **[nghiên cứu hoặc khảo sát, đã đọc nguồn chính]**, **[blog/vendor]**, **[case tự kể]**, **[phát biểu của người trong ngành]**, **[suy luận của chương trình]**. Chưa đọc nguồn chính thì ghi rõ chưa đọc.
- Trích dẫn nguyên văn tối đa 15 từ, có dẫn nguồn. Còn lại diễn đạt lại bằng lời của mình.
- Tên người build chỉ ghi khi họ tự công khai tool và tên của chính họ trên trang đó. Không ghi thông tin cá nhân khác.
- File viết bằng tiếng Việt, đi qua skill `vi-edit`, lint không còn ERROR.
- Không đưa tên công cụ AI cụ thể vào lesson. Ở file reference thì tên công cụ ghi theo nguồn.
- Không sửa lesson, slide hay outline trong plan này. Chỉ đề xuất chỗ dùng.
- Không commit, không push khi chưa được yêu cầu.

## Câu hỏi nghiên cứu

Giả thuyết của Winnie (2026-12-06): vì tự build là in-house nên rủi ro bảo mật thấp hơn dùng dịch vụ ngoài. Plan này kiểm giả thuyết đó ở câu 4 và 5, không coi là đã đúng.

1. **Mức phổ biến:** Có số liệu khảo sát nào cho thấy designer, PM và người làm product tự build tool hoặc ship code? Mẫu bao nhiêu, năm nào?
2. **Case thật:** Có những ví dụ công khai nào về tool nhỏ do designer hoặc người làm product tự build, kiểu accessibility checker hay unmoderated testing chạy bằng HTML và GitHub Pages? Họ thay công cụ nào, và còn thiếu gì?
3. **Build thay vì mua:** Các công ty có đang thay SaaS bằng tool nội bộ do AI viết không? Nguồn là khảo sát hay chỉ là nhận định?
4. **Chất lượng và rủi ro:** Code do AI viết và tool tự build có những rủi ro nào đã có nghiên cứu: bảo mật, bảo trì, độ chính xác (ví dụ accessibility checker tự build có bỏ sót lỗi so với công cụ chuyên dụng không)?
5. **Dữ liệu người tham gia:** Tool testing tự build giữ dữ liệu người dùng ở đâu, cần consent và lưu trữ thế nào (đối chiếu với `desk-research-data-safety.md`)?
6. **Tầm nhìn của ngành AI:** Các hãng AI và lãnh đạo ngành có nói công khai về việc phần mềm và dịch vụ bên thứ ba sẽ bị thay bằng agent hoặc phần mềm tạo theo yêu cầu không? Ai nói, năm nào, và họ có lợi ích gì khi nói vậy?

## Review Focus

- Blog và post của vendor bán công cụ vibe coding dễ bị đọc như bằng chứng. Mỗi ý lấy từ nguồn như vậy phải mang nhãn **[blog/vendor]**.
- Case “tôi thay công cụ X bằng tool của tôi” là lời tự kể, không có số liệu sử dụng. Gắn nhãn **[case tự kể]** và không rút ra tỉ lệ từ vài case.
- Số liệu về vibe coding đổi theo tháng. Hàng nào không có năm hoặc quá một năm thì ghi “cũ” hoặc bỏ.
- Accessibility: công cụ tự động chỉ bắt một phần lỗi WCAG. Không viết như thể tool tự build thay được audit của người.
- Giả thuyết “in-house thì rủi ro bảo mật thấp hơn” chưa có chứng cứ. Tool tự build không qua review, dễ lộ secret và thiếu cập nhật. Phải có hàng cả hai chiều: rủi ro khi dùng dịch vụ ngoài và rủi ro khi tự build.
- Tầm nhìn của hãng AI là phát biểu của bên có lợi ích bán sản phẩm, không phải kế hoạch đã công bố. Gắn nhãn **[phát biểu của người trong ngành]** và chỉ nói “có nói” khi có trích nguồn.
- Unmoderated testing: dữ liệu người tham gia (video, câu trả lời, email) đi vào repo công khai là rủi ro lộ dữ liệu. Phải có hàng riêng ở phần rủi ro.

---

### Task 1: Khung file và schema bản ghi

**Files:**
- Create: `learning/reference/desk-research-ai-built-micro-tools.md`
- Create: `<scratchpad>/microtools/candidates.tsv` (không commit)

**Interfaces:**
- Produces: dòng trong `candidates.tsv` có đúng tám cột, tab ngăn cách: `theme`, `claim`, `url`, `published`, `accessed`, `kind`, `quote`, `read_primary`.
  - `theme` là một trong `prevalence`, `cases`, `build-vs-buy`, `risks`, `participant-data`, `vision`.
  - `kind` là một trong `survey`, `study`, `vendor`, `anecdote`, `statement`.
  - `read_primary` là `yes` hoặc `no`.
  - `quote` tối đa 15 từ, hoặc để trống.

- [ ] **Step 1:** Tạo file reference với tiêu đề, đoạn mở đầu (ngày làm, cách làm, nhãn độ tin cậy như Global Constraints) và sáu mục rỗng đúng thứ tự sáu câu hỏi, cộng mục “Chỗ dùng trong khoá” và mục “Nguồn”.
- [ ] **Step 2:** Tạo `candidates.tsv` với dòng tiêu đề tám cột. Chạy `head -1 candidates.tsv | awk -F'\t' '{print NF}'`, kết quả phải là `8`.

### Task 2: Thu thập, sáu worker song song

**Files:**
- Modify: `<scratchpad>/microtools/candidates.tsv`

**Interfaces:**
- Consumes: schema của Task 1.
- Produces: mỗi chủ đề từ 6 đến 10 dòng; tổng ít nhất 30 dòng.

- [ ] **Step 1:** Gửi sáu worker `haiku`, mỗi worker một `theme`, cùng một prompt khuôn: câu hỏi của chủ đề, giới hạn “chỉ trang công khai”, schema tám cột, yêu cầu trả về dòng TSV và ghi `read_primary=yes` chỉ khi đã mở đúng trang gốc. Gợi ý nơi tìm cho từng chủ đề:
  - `prevalence`: khảo sát Designer Fund / Foundation Capital, Figma, Stack Overflow Developer Survey, báo cáo của Anthropic và các hãng khác về cách dùng AI để viết code.
  - `cases`: Show HN, GitHub repo có GitHub Pages, bài blog của designer, Product Hunt, Reddit r/UXDesign và r/ProductManagement (chỉ phần công khai).
  - `build-vs-buy`: báo cáo về internal tools và SaaS (Retool, a16z, Gartner, Forrester), bài phân tích về “build thay vì mua”.
  - `risks`: nghiên cứu về bảo mật code do AI viết (ví dụ Veracode), nghiên cứu về độ chính xác của công cụ kiểm accessibility tự động (ví dụ GOV.UK, Deque), bài về bảo trì.
  - `vision`: phát biểu và sản phẩm của các hãng AI và lãnh đạo ngành (Microsoft, OpenAI, Anthropic, Google, Karpathy), báo cáo của Gartner và các hãng phân tích, bài về “SaaS” và “agent thay app”. Tách rõ phát biểu của bên có lợi ích khỏi số liệu độc lập.
  - `participant-data`: hướng dẫn của GDPR/Nielsen Norman Group về consent trong test, tài liệu GitHub về repo công khai và secret.
- [ ] **Step 2:** Gộp kết quả vào `candidates.tsv`. Chạy `awk -F'\t' 'NF!=8' candidates.tsv`, mong đợi không có dòng nào in ra. Chạy `cut -f1 candidates.tsv | sort | uniq -c`, mong đợi mỗi chủ đề có ít nhất 6 dòng.

### Task 3: Kiểm nguồn gốc

**Files:**
- Modify: `<scratchpad>/microtools/candidates.tsv`

**Interfaces:**
- Consumes: các dòng `read_primary=no`.
- Produces: mọi dòng sẽ được trích có `read_primary=yes`, hoặc bị đánh dấu `drop`.

- [ ] **Step 1:** Với mỗi dòng `survey` và `study` chưa đọc nguồn chính, một worker `haiku` mở trang gốc, đối chiếu con số, cỡ mẫu và năm với `claim`, rồi sửa dòng hoặc đổi `read_primary` thành `yes`. Dòng không tìm được trang gốc thì đổi `claim` thành bắt đầu bằng `DROP:`.
- [ ] **Step 2:** Chạy `awk -F'\t' '($6=="survey"||$6=="study") && $8!="yes" && $2!~/^DROP:/' candidates.tsv`, mong đợi không in ra dòng nào.

### Task 4: Tổng hợp và viết file

**Files:**
- Modify: `learning/reference/desk-research-ai-built-micro-tools.md`

**Interfaces:**
- Consumes: các dòng không `DROP:` trong `candidates.tsv`.
- Produces: mỗi mục là một bảng `Phát hiện | Nguồn, năm, cỡ mẫu | Nhãn`, rồi đoạn “Suy luận của chương trình” viết riêng, tách khỏi phần có nguồn.

- [ ] **Step 1:** Worker `sonnet` viết sáu mục theo thứ tự câu hỏi. Mỗi hàng bảng có URL và nhãn. Phần suy luận không dùng số liệu mới.
- [ ] **Step 2:** Viết mục “Chỗ dùng trong khoá”: ba đến năm gợi ý ngắn, mỗi gợi ý ghi lesson nào có thể dùng (ví dụ Lesson 5 về prototype, hay Lesson 1 mục skill và agent) và vì sao. Đây chỉ là gợi ý.
- [ ] **Step 3:** Viết mục “Giới hạn”: những gì chưa tìm được, những gì chỉ đọc qua kết quả tìm kiếm, và những case có thể là bài quảng bá.
- [ ] **Step 4:** Kiểm hàng bảng. Chạy `grep -c '^|' learning/reference/desk-research-ai-built-micro-tools.md` rồi `grep '^|' learning/reference/desk-research-ai-built-micro-tools.md | grep -v -E 'https?://' | grep -v -E '^\|[- |]+\|$|Phát hiện'`, mong đợi lệnh sau không in ra hàng nào thiếu URL.

### Task 5: Biên tập và lint

**Files:**
- Modify: `learning/reference/desk-research-ai-built-micro-tools.md`

- [ ] **Step 1:** Chạy chuỗi `vi-edit` trên file.
- [ ] **Step 2:** Chạy `python3 /Users/winnie.nguyen/Developer/skills/plugins/vietnamese-writing/skills/vi-edit/scripts/lint_vi.py learning/reference/desk-research-ai-built-micro-tools.md`, mong đợi `0 lỗi (ERROR)`. WARN thì đọc lại và ghi lý do giữ.
- [ ] **Step 3:** Báo Winnie: số nguồn đã đọc nguồn chính trên tổng số, các ý còn ở mức blog hoặc tự kể, và những chỗ nên kiểm trước khi đưa lên lớp. Không commit.

---
title: "Build the Prototype"
summary: "Dựng The Second View từ One View và flow, sửa ở đúng layer, rồi share cho team."
subtitle: "Build the real prototype from One View and your flow, then share it"
type: lesson
program: ai-design-workflow
tags: [prototyping, design-systems, ai-in-ux, ux-class, intermediate]
level: intermediate
duration: "90 min"
date: 2026-12-13
draft: true
slides: "https://claude.ai/artifact/LgfijAcJGCY6MWqRqFScL4"
previous-session: "Design System in Code"
next-session: "Audit & Test Plan"
---
Đầu buổi chúng ta chữa bài về nhà của [Lesson 9](../../09-ai-prototyping/materials/ai-prototyping-lesson.md): design system dạng code và One View. Sau đó bạn học cách dựng The Second View (mục 1) và cách share prototype (mục 2), rồi dựng prototype trên lớp ([bài practice](build-prototype-practice.md)).

> **AI soạn nháp. Bạn kiểm tra. Bạn quyết định.** Bạn giữ các quyết định; AI lắp ráp.

## Nội dung buổi học

1. Build The Second View: dựng, kiểm và sửa ở đúng layer
2. Share prototype: đưa prototype đến tay team

## Sau buổi học, bạn có thể

1. Thấy một màn sai ở đâu và nên sửa ở chỗ nào
2. Gửi prototype cho team theo cách hợp với tình huống

---

## 1. Build The Second View

### 1.1 Dựng The Second View

Có One View rồi, lượt hai là: rules, flow, dựng từng màn, review.

1. **Rules:** viết hoặc nhận rules file trước, vì nó quyết định mọi thứ được dựng.
2. **Flow:** đưa user flow hoặc process map từ Lesson 7 vào, không để AI tự nghĩ ra flow. Nếu bạn đã viết flow narrative thì đưa kèm. Thêm một màn tham chiếu (ảnh hoặc frame) và dữ liệu mẫu giống thật: [NN/g](https://www.nngroup.com/articles/ai-prototyping/) thấy prompt chi tiết kèm tài liệu thiết kế cho kết quả sát hơn, dù bài không nêu số lần thử.
3. **Dựng:** AI dựng từng màn của journey, dùng shell và template đã có trong One View.
4. **Review:** bạn mở các file đã đổi và mở trang ra dùng, đối chiếu với rules file. Xem thêm phân cấp, độ tương phản và khoảng cách, ba chỗ NN/g thấy AI còn yếu.

```mermaid
flowchart TD
  OV["One View"] --> F["Flow<br/>(từ Lesson 7)"] --> B["Dựng từng màn"] --> RV["Review"]
  RV -. "sửa ở layer rộng nhất<br/>mà lỗi còn đúng" .-> OV
```

Skill `prototype` của toolkit có thêm các điểm kiểm tra Check A đến E (đối chiếu kế hoạch, bàn phím, hai độ rộng, giá trị thô), dùng ở bài tập là tuỳ chọn.

**Hai prompt để bắt đầu** khi One View đã sẵn. Prompt đầu chỉ xin Screen plan, để bạn sửa kế hoạch trước khi có màn nào:

```text
Tôi muốn dựng prototype cho một journey: [mô tả journey].
Người dùng: [ai]. Câu hỏi tôi muốn kiểm: [câu hỏi].
Chưa viết code. Hãy đưa tôi Screen plan: mỗi màn gồm mục đích,
template, component, state. Dùng shell và template đã có.
```

Sửa Screen plan xong thì dựng từng màn, và dừng để kiểm:

```text
Dựng màn 1 theo Screen plan. Chỉ dùng shell, template, component và token đã có.
Dừng lại để tôi xem trước khi làm màn 2.
```

**Đưa gì cho AI: flow hoặc PRD.** Có flow hay process map từ Lesson 7 thì đưa vào kèm các nhánh, và dặn AI hỏi lại ở bước chưa có nguồn. Có PRD thì chuyển nó sang file markdown trong project, viết acceptance criteria theo Given, when, then để kiểm tra từng dòng:

```markdown
# Delivery type
## User story
As a buyer, I choose how I get my order.
## Requirements
- FR-001: Offer pick up and delivery
- FR-002: Delivery adds its fee to the total
## Acceptance criteria
1. Given pick up, when I choose Delivery, then an address field shows
2. Given no address, when I tap Complete, then I see "Enter a delivery address"
3. Given a past date, when I tap Complete, then I see an error under the date
## Out of scope
- Subscription schedule changes
## Open
- Time slots [to confirm]
```

Slide trên lớp có một PRD mẫu, bạn chỉ cần nhìn các phần của nó: tóm tắt, vấn đề, người dùng, user story, rồi bảng requirement kèm tiêu chí nghiệm thu. Đoạn markdown trên là bản ngắn viết cho khoá, dựa trên một file pattern của project mẫu. Cấu trúc tham khảo [spec template của GitHub Spec Kit](https://github.com/github/spec-kit/blob/main/templates/spec-template.md).

### 1.2 Gắn requirement vào element (mẫu Link, tuỳ chọn)

Một cách một số designer dùng để kiểm prototype: mỗi requirement có một ID (R1, R2, R3), và mỗi element mang ID của requirement nó thể hiện. Ví dụ màn thanh toán của Delivery App có R1 áp dụng mã giảm giá, R2 thanh toán một chạm, R3 hiển thị phí vận chuyển; AI dựng ô nhập mã mang R1 và nút Thanh toán mang R2, nhưng không element nào mang R3.

**Requirement chưa có element nào gắn là chỗ hở:** màn trông đủ nhưng thiếu một thứ nó phải có. Element không mang ID nào là chỗ để hỏi: nó thể hiện requirement nào? Bạn, không phải AI, quyết định bổ sung chỗ hở hay bỏ requirement. Mục này là tuỳ chọn.

Xem sơ đồ ở [ai-pattern-link.html](../../09-ai-prototyping/assets/ai-pattern-link.html).

### 1.3 Ví dụ: thiết kế Figma và bản dựng

Màn "Delivery type" của Urban Farm có hai bản: thiết kế trong Figma và prototype chạy được. Bản dựng có thêm tiêu đề lớn, thẻ bọc từng khối, phí giao €3,90, ba quầy khác nhau, và danh sách quầy dùng radio thay cho checkbox. Với mỗi chỗ khác, bạn hỏi: đây là quyết định đã ghi trong pattern hay rules file, hay AI tự thêm?

### 1.4 Sửa ở đúng layer

Báo cáo của AI chỉ là bản tóm tắt; bằng chứng là trang bạn mở ra và so với quy tắc. Một lượt dựng cả journey cho ra nhiều chỗ cần sửa, nên review là phần dài nhất.

Quy tắc: sửa ở **layer rộng nhất mà lỗi còn đúng**. Hỏi: lỗi này có sai ở nhiều hơn một màn không? Có hai cách sai:

- **Fix too low:** sửa lại ở từng màn hình, và các bản lệch nhau thêm sau mỗi lần sửa.
- **Push too high:** hệ thống mang một thứ mà chỉ một màn hình cần.

**Layer ladder**, từ rộng đến hẹp:

| Layer | Áp dụng cho |
|---|---|
| Token | Mọi màn |
| Component | Mọi chỗ dùng |
| Template | Shell: mọi màn. Template theo loại màn: các màn cùng loại |
| Màn hình | Chỉ màn đó |

Màn hình không dẫn đi đâu thì sửa ở flow.

### 1.5 The Second View là gì

**The Second View** là prototype thật: chạy được trong trình duyệt, dựng từ One View, là thứ bạn sửa, test và đưa cho người khác. One View cho biết "đúng" trông thế nào; The Second View áp nó vào flow của bạn.

### 1.6 Sửa ở One View, rồi cập nhật The Second View theo quy tắc

Một thay đổi ở One View có thể cập nhật sang The Second View, nhưng **chỉ layer token tự động cập nhật**: cả `design-system.html` và các màn hình đều dùng `tokens.css`. Với component và template (gồm cả shell), thay đổi được đưa sang qua một prompt có kiểm soát, theo quy tắc đã viết. Quy tắc của chương trình: sửa ở nguồn trước, dựng lại phần bị ảnh hưởng, rồi review.

```mermaid
flowchart TD
  OV["Đổi ở One View"] --> TK["Token"]
  OV --> OT["Component, template"]
  TK -- "tự động qua tokens.css" --> SV["The Second View"]
  OT -- "qua prompt có kiểm soát,<br/>theo quy tắc đã viết" --> SV
```

### 1.7 Hook: bước kiểm tra tự chạy (nâng cao)

Rules file là lời nhắc, và AI có thể bỏ sót khi dựng nhiều màn liên tiếp. Hook là bước kiểm tra tự chạy mỗi khi AI làm xong một việc, không cần ai nhớ. Ví dụ ở Delivery App: AI vừa dựng xong màn Chọn thời gian giao, hook tự kiểm tra màn đó có đủ state loading, empty, error và không có mã màu viết tay ngoài token; thiếu thì báo ngay.

Mỗi hook có hai phần: sự kiện kích hoạt (AI sửa xong một file, xong một lượt việc) và việc tự chạy theo (một lệnh kiểm tra, một thông báo). Thường developer cài; phần của bạn là quyết định kiểm tra cái gì, tức các quy tắc ở mục 4.3 của Lesson 9. Hook chỉ bắt được lỗi có đúng sai rõ, như thiếu state, token sai, nhãn lệch.

Hook chia theo thời điểm chạy: trước khi AI làm (chặn, ví dụ chặn sửa file token), sau mỗi lần AI sửa (kiểm: màu và cỡ chữ ngoài token, component ngoài inventory, tương phản, vùng chạm 44 px, một h1), và khi AI xong lượt việc (nhắc ghi điều chưa làm, thông báo cho team). Bạn chỉ cần nói được mình muốn kiểm gì ở thời điểm nào; tên gọi và cách cài khác nhau theo công cụ. Mức cơ sở: một số công cụ AI dạng agent có hook; cách ghép với design system là đề xuất của khoá, chưa đo. Hook tự chạy lệnh trên máy bạn nên security thường xem kỹ: nhờ developer cài, và cho security xem lệnh trước khi dùng.

### 1.8 Bản đồ cả hệ thống

Cả buổi gói trong một hình. Đây là cách khoá xếp lại, chưa phải chuẩn ngành.

```mermaid
flowchart TD
  Q["Câu hỏi cần trả lời"] --> IN
  subgraph IN[" "]
    OV["One View<br/>token, component, template + shell"] ~~~ FR["Flow + requirement"] ~~~ RS["Rules + skill"]
  end
  IN --> AI["AI dựng"]
  H["Hook (nâng cao)"] --> AI
  AI --> SV["The Second View"]
  SV --> RV["Review, chia sẻ, test"]
  RV -. "sửa ở layer<br/>rộng nhất mà<br/>lỗi còn đúng" .-> OV
```

AI nằm ở giữa và chỉ lắp ráp. Phần bạn quyết định là đầu vào và chỗ mỗi lỗi quay về; lỗi chỉ của một màn thì sửa ở màn đó.

---

## 2. Share prototype

Prototype chạy được rồi thì bước tiếp theo là đưa nó đến người cần xem.

### 2.1 Vì sao prototype code cần cách chia sẻ riêng

Với Figma, bạn gửi link file và người xem comment ngay. Prototype code không có sẵn bước đó, nên bạn phải chọn cách chia sẻ; stakeholder cần xem prototype chạy được.

### 2.2 Ba cách chia sẻ

| Cách | Là gì | Dùng khi |
|---|---|---|
| 1. File HTML | Gửi một file qua Slack, email hoặc Drive | Bản nháp nhanh, một người xem |
| 2. Live site | Host trên GitHub, một link duy nhất | Mặc định nên dùng |
| 3. Prototype hub (tuỳ chọn) | Một trang chung liệt kê mọi prototype của product | Product có nhiều prototype và khó tìm |

### 2.3 Cách 1: gửi file HTML

File HTML mở được ngay trên trình duyệt nên nhanh nhất. Vấn đề là theo dõi: sau vài vòng sửa, bạn có `prototype.html`, `prototype_v2.html` và `prototype_final.html` rải rác ở Slack, email và Drive, và không biết người xem đang mở bản nào. Không dùng cho bản stakeholder cần xem nhiều lần; file quá lớn thì chuyển sang live site.

### 2.4 Cách 2: live site trên GitHub

Ba bước: push prototype lên repo GitHub, bật GitHub Pages để repo thành website có một link, rồi gửi link. Bạn push bản mới thì mọi người cùng thấy bản mới, nên đây là mặc định. Cần cẩn thận: với repo public, GitHub Pages khiến cả prototype và mọi dữ liệu trong đó đều public. Bạn chỉ đưa dữ liệu giả hoặc đã ẩn danh lên, và kiểm tra ai mở được site trước khi đưa bất kỳ thứ gì thật. Repo public hay private tuỳ chính sách công ty `[to confirm]`; Pages với repo private có thể cần gói trả phí `[to confirm]`. Vercel hay Netlify cũng được, nguyên tắc giống nhau. Cách làm nằm trong guide GitHub ở [bài practice](build-prototype-practice.md). Không đưa secret key vào repo, và kiểm tra cả mặc định public hay private của công cụ bạn host.

Hai số liệu cho thấy đây không phải lo xa, nhưng cả hai đều không đo prototype HTML tĩnh: hãng bảo mật RedAccess nói trong khoảng 380.000 app public do AI dựng, khoảng 5.000 app lộ dữ liệu nhạy cảm của công ty ([Security Boulevard](https://securityboulevard.com/2026/05/thousands-of-vibe-coded-apps-exposing-corporate-personal-data-redaccess/), số của hãng, không tả cách đo, các nền tảng phản đối); một [preprint](https://arxiv.org/html/2606.23130v4) kiểm 200 web app vibe-code đã deploy thấy 182 app có ít nhất một lỗ hổng.

Câu để thảo luận: prototype đang có dữ liệu khách thật mà stakeholder cần xem ngay, bạn có gửi link không? Cách nên theo là thay bằng dữ liệu giả hoặc đã ẩn danh rồi mới gửi.

### 2.5 Cách 3: prototype hub

Hub là một trang chung liệt kê mọi prototype của product, mỗi prototype có link, ngày cập nhật và người phụ trách. Là tuỳ chọn: product chỉ có vài prototype thì live site là đủ; cần hub khi bạn mất thời gian tìm link hoặc phải trả lời "đây có phải bản mới nhất không?". Hub có thể là một trang mở rộng của One shared brain hoặc một hub riêng `[to confirm]`.

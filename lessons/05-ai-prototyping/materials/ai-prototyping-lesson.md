---
title: "AI Prototyping"
summary: "Dựng prototype từ design system riêng bằng rules file, thay vì để AI tự vẽ lại từng màn hình."
subtitle: "Dựng prototype từ design system riêng bằng rules file, thay vì để AI tự vẽ lại từng màn hình"
type: lesson
program: ai-design-workflow
tags: [prototyping, design-systems, ai-in-ux, ux-class, intermediate]
level: intermediate
duration: "90 min"
date: 2026-10-28
draft: true
slides: "https://claude.ai/artifact/XeNWGZiasHHRgF1Sai5bak"
practice_slides: "https://claude.ai/artifact/WXz6yTMvjSHV3pT8jx3WLW"
previous-session: "Explore Ideas (Lesson 4 và Practice 4)"
next-session: "Practice 5: Build prototype main flow"
---
Chúng ta dựng prototype từ design system riêng bằng rules file, thay vì để AI tự vẽ lại từng màn hình. Bạn học bốn layer của Design Pattern, phân biệt One View với The Second View, và viết rules file mà công cụ AI phải làm theo trước mỗi lần dựng.

> **AI soạn nháp. Bạn kiểm tra. Bạn quyết định.** Chất lượng prototype phụ thuộc vào bộ context đưa cho AI trước khi dựng, nhiều hơn là cách viết một prompt. Bạn giữ các quyết định; AI lắp ráp.

## Nội dung buổi học

1. The Aim: vì sao dựng từng màn hình thì lệch dần
2. One View: nền chuẩn và bốn layer
3. The Second View: prototype thật
4. Các lớp kiểm soát: Rules, Skill và Hook
5. Share prototype: đưa prototype đến tay team

## Sau buổi học, bạn có thể

1. Giải thích vì sao dựng từng màn hình từ đầu thì kết quả lệch dần, và vì sao Design Pattern đi trước màn hình
2. Phân biệt token, component, template và shell, gọi tên cả bộ là Design Pattern, và chỉ ra layer nào còn thiếu trong design system đang có
3. Phân biệt One View (nền chuẩn) với The Second View (prototype thật), và nêu vì sao thay đổi ở nguồn chỉ tự cập nhật sang ở layer token
4. Nêu vai trò của Rules, Skill và Hook, và hai nhóm quy tắc của một rules file (quy tắc hệ thống, quy tắc làm việc)
5. Nhận ra một màn hình do AI dựng vi phạm quy tắc bằng cách đối chiếu với rules file và component có sẵn, và nêu giới hạn của prototype: là bản tham chiếu và thứ để test
6. Chọn cách chia sẻ prototype (file HTML, live site hoặc hub) phù hợp với tình huống

---

## 1. The Aim

### 1.1 Dựng từng màn hình từ đầu thì lệch dần

Quy trình thường gặp: mô tả một màn, để AI dựng, rồi sang màn kế. Màn một và hai thường ổn; từ màn ba, bốn vấn đề bắt đầu xuất hiện:

- **Component bị lệch.** Nút ở màn một hơi khác nút ở màn ba; mỗi màn một kiểu điều hướng.
- **Không có trí nhớ giữa các prompt.** Mỗi yêu cầu bắt đầu lại từ đầu.
- **Trạng thái bị quên.** Trạng thái rỗng, đang tải, lỗi thường chỉ lộ ra sau khi ra mắt.
- **Mỗi lần làm lại đều tốn token.**

Khi thiết kế đổi, mọi màn đều phải sửa lại. Với Delivery App, ba màn "Giỏ hàng", "Chọn thời gian giao" và "Thanh toán" dựng ở ba lần prompt riêng dễ cho ra ba thanh điều hướng khác nhau và màu nút chính lệch. Sửa từng màn không chặn được lỗi tiếp theo; phải đổi thứ AI được đưa vào trước khi dựng. Mô tả này đến từ thực hành của chương trình, chưa có số đo.

### 1.2 Pattern first

Design system là **đầu vào** của prototype, không phải đầu ra của việc thiết kế. Bắt đầu từ thứ đã có: component (kể cả trạng thái) và cách các màn nối với nhau; mỗi màn chỉ là một cách sắp xếp những thứ đã tồn tại. Trong chương trình, bộ nền này gọi là **Design Pattern**. Bốn vấn đề ở 1.1 có cùng một cách sửa:

| Vấn đề | Cách sửa |
|---|---|
| Mọi thứ lệch dần | Template cho mọi màn cùng một bố cục |
| AI quên hết | Một pattern viết sẵn, được đọc lại ở mỗi prompt |
| Trạng thái bị quên | Component inventory ghi mọi trạng thái ngay từ đầu |
| Làm lại tốn token | Ít phải suy lại thì ít phải thử lại |

Giống lập trình: định nghĩa một mẫu một lần, dùng lại nhiều lần, chỉ tuỳ chỉnh phần khác biệt. Mỗi màn do AI dựng là một bản sao của cùng một mẫu.

### 1.3 Tư duy hệ thống: AI-assisted, không phải AI-generated

Tư duy hệ thống nghĩa là bạn giữ các quyết định: định nghĩa hệ thống, đặt ràng buộc, review từng màn; AI lắp ráp.

### 1.4 Các đội lớn đưa gì cho AI

Điểm chung ở các nguồn công khai: đội không để AI tự nghĩ ra giao diện mà đưa design system vào dạng AI đọc được trước.

| Đội | Điều nguồn mô tả | Mức nguồn |
|---|---|---|
| Stripe | Công cụ nội bộ cho designer và PM: bộ rules file, khung điều hướng và design system mở qua MCP, nên đầu ra dùng component thật. Người xây công cụ nói nó "đến 80%" và designer vẫn lái hướng | Lời kể trong podcast qua tóm tắt thứ cấp, chưa có transcript |
| Atlassian | Bộ skill cài vào repo kèm một chỉ dẫn ngắn trong `AGENTS.md`; CLI và MCP server công khai; bố cục dựng từ một Root bọc các vùng cố định | Tài liệu chính thức; bộ skill chỉ dành cho nhân viên |
| Vercel | Registry đóng gói component và block để AI đọc, nối MCP để dùng ở nhiều tool | Blog của vendor, không có số liệu |
| Uber | Agent đọc design system và tạo spec accessibility ba nền tảng trong dưới 2 phút | Số liệu của chính Uber, không có số đo độ chính xác |

Thông điệp rút ra là suy luận của chương trình: chất lượng đầu ra phụ thuộc vào bộ context đưa vào trước khi dựng, hơn là cách viết một prompt.

**Giới hạn của bằng chứng.** Phần lớn nguồn là tài liệu của vendor hoặc lời kể của một người; chưa có nghiên cứu độc lập đo hiệu quả. Chưa nguồn nào đo thứ tự shell, template rồi màn hình; đây là phương pháp của chương trình cộng suy luận từ cấu trúc của các hệ thống thiết kế.

---

## 2. One View

### 2.1 One View là gì

**One View** là nền chuẩn mà mọi prototype xuất phát từ nó: cùng parent prototype, cấu trúc folder, component và content voice, gồm bốn layer (2.2) và một journey chuẩn (2.4). Trong khoá AI Prototype Development, One View là trang `design-system.html`: gom token, component inventory, template và shell để bạn kiểm tra hệ thống trước khi dựng màn hình. The Second View là prototype dựng từ trang này.

**Content voice** là cách đặt nhãn, thông báo và thuật ngữ nhất quán giữa các màn hình. Ví dụ trong Delivery App: luôn gọi là "Đơn hàng", không lúc "Đơn" lúc "Order".

### 2.2 Bốn layer

| Layer | Là gì | Ví dụ trong Delivery App | Ai định nghĩa |
|---|---|---|---|
| **Token** | Màu, cỡ chữ, khoảng cách, bo góc | Màu chính, cỡ chữ tiêu đề | Design system |
| **Component** | Đơn vị nhỏ nhất | Nút, ô nhập, thẻ chọn | Design system |
| **Shell** (còn gọi shared layout) | Khung lặp ở mọi màn hình | Header và menu của app | Từng product |
| **Template** | Bố cục một loại trang | Trang danh sách, trang chi tiết | Từng product |

```mermaid
flowchart LR
  subgraph OV["One View (design-system.html)"]
    T["Token"] --> C["Component"] --> SH["Shell"] --> TP["Template"]
  end
  TP --> SV["The Second View<br/>các màn hình của journey"]
```

**Design Pattern** là tên chung cho cả bộ bốn layer. **Experience pattern** là cụm component lặp ở nhiều màn (search, navigation, bộ lọc, trạng thái rỗng), khác với Design Pattern; dựng nó ở bài tập về nhà là tuỳ chọn. Design system dùng làm chuẩn trong buổi này chỉ có token và component; shell và template thuộc về từng product, nên bạn tự định nghĩa.

### 2.3 Tên gọi khác nhau theo hệ thống

| Hệ thống | Cách gọi shell | Cách gọi template |
|---|---|---|
| Shopify Polaris | Khung admin do nền tảng cấp; app chỉ dựng nội dung trong khung | Template là mẫu trang đầy đủ (Homepage, Index, Details, Settings); composition là nhóm component nhỏ |
| Material Design 3 | Layout scaffold | Canonical layout: feed, list-detail, supporting pane |
| Atomic Design | Header là một organism | Template là bộ khung cấp trang, chưa có nội dung cuối; trang mới là nơi kiểm tra hệ thống |

Mỗi nơi gọi khác nhau, nên bộ từ của buổi này là bộ ở 2.2.

### 2.4 Một journey: một đường đi từ đầu đến thành công

Phạm vi của prototype ở buổi này là **một shell và một journey**: đường chính từ lúc người dùng bắt đầu đến lúc đạt mục tiêu, ví dụ từ mở app đến đặt xong một đơn. Prototype là thứ để test đường chính, không phải bằng chứng cho toàn bộ trải nghiệm. Theo quan sát của chương trình, journey thứ hai tốn ít công hơn journey đầu; chưa có số đo.

### 2.5 Vì sao thứ tự này

- **Phát hiện:** Material khuyên tạo layout mới bằng scaffold, bắt đầu từ một canonical layout, và kiểm tra qua các breakpoint. Brad Frost mô tả template là bộ khung cấp trang, và nội dung thật là nơi kiểm tra hệ thống: nội dung làm vỡ một pattern thì quay lại sửa layer dưới.
- **Suy luận:** layer càng thấp càng ít thay đổi và càng nhiều thứ phụ thuộc, nên cố định trước. Đổi shell là đổi mọi màn; đổi một màn thì không ảnh hưởng layer nào.
- **Phương pháp của chương trình:** cố định quy tắc, rồi shell, rồi đưa flow vào, rồi dựng. Chưa có nghiên cứu đo hiệu quả của thứ tự này.

### 2.6 Ví dụ: cùng một màn hình, hai prompt

Cùng màn hình "Chọn thời gian giao", hai kết quả dựng khác nhau. Bản một từ prompt mơ hồ: AI tự chọn màu, tự thêm thanh điều hướng và đặt tên nút theo ý nó. Bản hai từ prompt kèm rules file: đúng token, đúng component trong inventory, nằm trong shell đã có. Hai bản được dựng sẵn trước buổi dạy. Bạn thử chỉ ra bản nào dùng đúng design system trước khi mở file ra đối chiếu.

---

## 3. The Second View

### 3.1 The Second View là gì

**The Second View** là prototype thật: chạy được trong trình duyệt, dựng từ One View, là thứ bạn sửa, test và đưa cho người khác. One View cho biết "đúng" trông thế nào; The Second View áp nó vào flow của bạn.

### 3.2 Sửa ở One View, rồi cập nhật The Second View theo quy tắc

Một thay đổi ở One View có thể cập nhật sang The Second View, nhưng **chỉ layer token tự động cập nhật**: cả `design-system.html` và các màn hình đều dùng `tokens.css`. Với component, shell và template, thay đổi được đưa sang qua một prompt có kiểm soát, theo quy tắc đã viết. Quy tắc của chương trình: sửa ở nguồn trước, dựng lại phần bị ảnh hưởng, rồi review.

```mermaid
flowchart LR
  OV["Đổi ở One View"] --> TK["Token"]
  OV --> OT["Component, shell, template"]
  TK -- "tự động qua tokens.css" --> SV["The Second View"]
  OT -- "qua prompt có kiểm soát,<br/>theo quy tắc đã viết" --> SV
```

### 3.3 Thứ tự dựng

Rules, shell, flow, dựng, review:

1. **Rules:** viết hoặc nhận rules file trước, vì nó quyết định mọi thứ được dựng.
2. **Shell:** dựng màn hình số 0 là shell trống (header, điều hướng, vùng nội dung trống), kiểm ở độ rộng điện thoại và máy tính.
3. **Flow:** đưa user flow hoặc process map từ Practice 4 vào, không để AI tự nghĩ ra flow. Nếu bạn đã viết flow narrative thì đưa kèm.
4. **Dựng:** AI dựng cả journey trong shell, dùng template đã chọn.
5. **Review:** bạn mở các file đã đổi và mở trang ra dùng, đối chiếu với rules file.

```mermaid
flowchart LR
  R["1. Rules"] --> SH["2. Shell"] --> F["3. Flow<br/>(từ buổi 4)"] --> B["4. Dựng"] --> RV["5. Review"]
  RV -. "sửa ở layer rộng nhất<br/>mà lỗi còn đúng" .-> SH
```

Skill `prototype` của toolkit có thêm các điểm kiểm tra Check A đến E (đối chiếu kế hoạch, bàn phím, hai độ rộng, giá trị thô), dùng ở bài tập là tuỳ chọn.

### 3.4 Sửa ở đúng layer

Báo cáo của AI chỉ là bản tóm tắt; bằng chứng là trang bạn mở ra và so với quy tắc. Một lượt dựng cả journey cho ra nhiều chỗ cần sửa, nên review là phần dài nhất.

Quy tắc: sửa ở **layer rộng nhất mà lỗi còn đúng**. Hỏi: lỗi này có sai ở nhiều hơn một màn không? Có hai cách sai:

- **Fix too low:** sửa lại ở từng màn hình, và các bản lệch nhau thêm sau mỗi lần sửa.
- **Push too high:** hệ thống mang một thứ mà chỉ một màn hình cần.

**Layer ladder**, từ rộng đến hẹp:

| Layer | Áp dụng cho |
|---|---|
| Token | Mọi màn |
| Component | Mọi chỗ dùng |
| Shell | Mọi loại màn |
| Template | Mọi màn cùng loại |
| Màn hình | Chỉ màn đó |

Màn hình không dẫn đi đâu thì sửa ở flow.

### 3.5 Gắn requirement vào element (mẫu Link, tuỳ chọn)

Một cách một số designer dùng để kiểm prototype: mỗi requirement có một ID (R1, R2, R3), và mỗi element mang ID của requirement nó thể hiện. Ví dụ màn thanh toán của Delivery App có R1 áp dụng mã giảm giá, R2 thanh toán một chạm, R3 hiển thị phí vận chuyển; AI dựng ô nhập mã mang R1 và nút Thanh toán mang R2, nhưng không element nào mang R3.

**Requirement chưa có element nào gắn là chỗ hở:** màn trông đủ nhưng thiếu một thứ nó phải có. Element không mang ID nào là chỗ để hỏi: nó thể hiện requirement nào? Bạn, không phải AI, quyết định bổ sung chỗ hở hay bỏ requirement. Mục này là tuỳ chọn.

Xem sơ đồ ở [ai-pattern-link.html](../assets/ai-pattern-link.html).

### 3.6 Prototype là gì, và cái gì đi cùng nó

- **Là:** bản tham chiếu cho developer và thứ để test với người dùng.
- **Không là:** code production, hay bằng chứng rằng thiết kế đúng. Prototype chạy được chỉ cho thấy ý tưởng **có thể** hoạt động, chưa cho thấy nó **có** hoạt động; buổi test ở Lesson 6 mới cho thấy điều đó.

Khi chuyển cho người khác, ba thứ đi cùng prototype: link chạy được, rules file, và danh sách điều chưa làm (state chưa dựng, nội dung giả, màn hình thiếu).

---

## 4. Các lớp kiểm soát: Rules, Skill và Hook

### 4.1 Ba lớp kiểm soát

| Lớp | Là gì | Dùng để |
|---|---|---|
| **Rules** | Rules file: các quy tắc AI đọc trước mỗi lần dựng | Giữ AI trong One View |
| **Skill** | Các bước và prompt mà công cụ AI làm theo | Làm quy trình có thể dùng lại |
| **Hook** | Bước kiểm tra máy tự chạy mỗi khi AI làm xong một việc | Bắt lỗi có đúng sai rõ mà không cần ai nhớ |

Ba lớp nằm ở ba thời điểm: rules trước khi dựng, skill trong lúc dựng, hook sau mỗi việc. Việc cần phán đoán, như màn này có dễ dùng không, vẫn là của bạn.

Atlassian cài bộ skill vào repo kèm một chỉ dẫn ngắn trong `AGENTS.md`; Uber dùng skill riêng cho từng loại spec. Cả hai giữ cho quy trình không nằm trong trí nhớ của một người.

### 4.2 Rules là gì

Rules file là file quy tắc mà AI đọc trước mỗi lần dựng; mỗi dòng là một quy tắc kiểm tra được. Không có nó thì AI quay về default của nó. Ví dụ ở Delivery App, quy tắc 1: thiếu component trong inventory thì yêu cầu thêm trước, rồi mới dựng. Bộ mẫu gồm mười quy tắc (mục 4.3). Rules chỉ là lời nhắc; phần chạy tự động là hook (mục 4.8).

### 4.3 Mười quy tắc của rules file

Bộ mẫu của buổi này gồm mười quy tắc, chia hai nhóm: năm quy tắc về hệ thống (AI được phép dùng gì) và năm quy tắc về cách làm việc.

**Năm quy tắc hệ thống**

1. Chỉ dùng component trong inventory. Thiếu thì yêu cầu thêm vào inventory trước, rồi mới dựng.
2. Không dùng giá trị thô, không ngoại lệ: chỉ dùng token, và báo những gì chưa tồn tại.
3. Màn hình kế thừa template và nằm trong shell, không tách nhánh.
4. Mỗi lần dựng mang theo flow context.
5. Nội dung thật, đúng content voice đã chốt, không lorem ipsum.

**Năm quy tắc làm việc**

6. Mỗi lần sửa một layer, nêu tên layer trong prompt.
7. Chỉ đính kèm file mà bước đó cần.
8. Báo, không bịa: mỗi lần dựng kết thúc bằng những gì chưa làm được.
9. Lưu trước khi sửa cấu trúc.
10. WCAG 2.1 AA ở mọi màn hình: độ tương phản, focus nhìn thấy, kích thước vùng chạm.

> **Ghi chú:** quy tắc 1 đến 3 cần nhấn nhất; quy tắc 1 và 2 cùng trả lời "đừng dùng gì ngoài design system", và vế sau của quy tắc 2 ngăn một token còn thiếu biến thành mã màu tự bịa mà trông vẫn ổn. Quy tắc 3 giúp cập nhật thay đổi xuống các màn khả thi về sau. Quy tắc 7 ngược trực giác: thêm context chỉ mở rộng phạm vi tool có thể sửa. Quy tắc 10: màn do AI dựng thường có focus không nhìn thấy và độ tương phản sát ngưỡng; áp lúc dựng không tốn gì, kiểm sau thì tốn cả một buổi. Quy tắc 9: "lưu" là lưu một checkpoint (skill `prototype` dùng lệnh "Lưu lại").

### 4.4 Phải cập nhật cùng design system

Rules file và design system có thể lệch nhau khi một bên đổi mà bên kia không đổi (kinh nghiệm của một agency, chưa phải kết quả đo). Quy tắc của chương trình: khi thêm component hoặc đổi token, cập nhật `design-system-notes.md` và rules file trong cùng lượt.

### 4.5 Quy tắc nhận từ người khác chưa thuộc về bạn

Bộ quy tắc mẫu đến từ kinh nghiệm của người khác. Nó chỉ thuộc về bạn sau khi bạn dựng một lần, thấy quy tắc nào AI vẫn vi phạm hoặc còn thiếu, và viết lại bằng lời riêng. Quy tắc không bắt được gì chưa chắc là sai: đánh dấu, đừng xoá, xem lại sau journey thứ hai.

### 4.6 Biến pattern thành định luật thiết kế

Nếu chỉ đưa AI một đoạn HTML mẫu của danh sách khung giờ, AI biết nó trông thế nào nhưng không biết khi nào dùng, và khi không chắc thì quay về default. Viết thành một dòng bốn phần thì AI có lý do để chọn. Ví dụ ở màn Chọn thời gian giao:

| Phần | Ví dụ |
|---|---|
| Khi | Có hơn 5 khung giờ để chọn |
| Dùng | Danh sách cuộn (scrolling) |
| Vì | Chip bị chồng trên small screen |
| Không dùng cho | Chọn ngày giao |

Còn hai việc đi kèm:

- **Ghi ra những thứ AI hay tự thêm**, như nền cream với serif, font Inter, card grid kiểu icon, đánh số 01/02/03 không có thứ tự thật. Mỗi thứ được giải thích trong một câu hoặc bị thay; không cần cấm.
- **Ghi lại mỗi lần bạn loại một kết quả của AI:** trường hợp, lý do, cách kiểm tra, rồi chuyển dần thành dòng trong rules file.

Giữ rules file là một file markdown của bạn, đưa vào mọi project. Thấy AI lặp lại một lỗi thì ghi vào rules file ngay, ví dụ chữ trắng trên nền vàng khó đọc, hoặc khoảng cách không nhỏ hơn 16px.

Mười quy tắc nói AI không được làm gì; dòng bốn phần nói khi nào chọn pattern nào. Không cần cấm mọi default của AI, chỉ không để chúng xuất hiện ngẫu nhiên. Nguồn: lời kể của người dùng trên Reddit, chưa phải nghiên cứu đo.

### 4.7 Skill là gì

Skill là các bước và prompt mà công cụ AI làm theo, gói thành một quy trình dùng lại được. Rules là quy tắc cố định; skill là các bước của một quy trình. Skill `prototype` của toolkit đi từ design system, shell, Screen plan và journey, đến review và Known gaps, với một chỗ kiểm tra sau mỗi bước (Check A đến E, xem Practice 5). Skill là file nằm trong folder của bạn nên không tự đổi; bạn nên ghi phiên bản hoặc ngày vào đầu `SKILL.md`. Nhiều công ty cũng không cho skill, plugin hay connector tự cập nhật, vì phần được nạp vào có thể đổi sau khi đã được duyệt.

### 4.8 Hook: bước kiểm tra tự chạy (nâng cao)

Rules file là lời nhắc, và AI có thể bỏ sót khi dựng nhiều màn liên tiếp. Hook là bước kiểm tra tự chạy mỗi khi AI làm xong một việc, không cần ai nhớ. Ví dụ ở Delivery App: AI vừa dựng xong màn Chọn thời gian giao, hook tự kiểm tra màn đó có đủ state loading, empty, error và không có mã màu viết tay ngoài token; thiếu thì báo ngay.

Mỗi hook có hai phần: sự kiện kích hoạt (AI sửa xong một file, xong một lượt việc) và việc tự chạy theo (một lệnh kiểm tra, một thông báo). Thường developer cài; phần của designer là quyết định kiểm tra cái gì, tức các quy tắc ở mục 4.3. Hook chỉ bắt được lỗi có đúng sai rõ, như thiếu state, token sai, nhãn lệch.

Hook chia theo thời điểm chạy: trước khi AI làm (chặn, ví dụ chặn sửa file token), sau mỗi lần AI sửa (kiểm: màu và cỡ chữ ngoài token, component ngoài inventory, tương phản, vùng chạm 44 px, một h1), và khi AI xong lượt việc (nhắc ghi điều chưa làm, thông báo cho team). Designer chỉ cần nói được mình muốn kiểm gì ở thời điểm nào; tên gọi và cách cài khác nhau theo công cụ. Mức cơ sở: một số công cụ AI dạng agent có hook; cách ghép với design system là đề xuất của khoá, chưa đo. Hook tự chạy lệnh trên máy bạn nên security thường xem kỹ: nhờ developer cài, và cho security xem lệnh trước khi dùng.

### 4.9 Package trong toolkit (tuỳ chọn)

Toolkit của khoá có sẵn hai lớp đầu trong `skills/prototype/`: rules là `starter/project-rules.md` (mười quy tắc để copy vào `AGENTS.md` hoặc file rules mà công cụ của bạn đọc, rồi viết lại) và skill là `SKILL.md`. Cách dùng: copy thư mục `starter` thành `work/prototype/`, đưa `project-rules.md` cho công cụ AI ở mỗi lần dựng, và chạy các bước của skill theo thứ tự. Không bắt buộc. Toolkit chưa có hook mẫu. Skill `prototype` còn ở trạng thái bản nháp, chưa thử với lớp thật.

Khi cần cập nhật skill, bạn đọc phần thay đổi, thử trên project mẫu rồi mới đưa vào project thật; với skill từ nguồn ngoài, không bật cập nhật tự động mà giữ một phiên bản đã đọc.

Bộ này là cách khoá xếp lại các thực hành có thật, không phải một package có sẵn của các công ty lớn: họ phát hành skill và MCP qua npm hoặc registry, để rules trong repo, và kiểm tra bằng lint, CI hoặc hook. Chưa tìm thấy case study công khai nào dùng đủ cả bộ.

---

## 5. Share prototype

Prototype chạy được rồi thì bước tiếp theo là đưa nó đến người cần xem.

### 5.1 Vì sao prototype code cần cách chia sẻ riêng

Với Figma, bạn gửi link file và người xem comment ngay. Prototype code không có sẵn bước đó, nên bạn phải chọn cách chia sẻ; stakeholder cần xem prototype chạy được.

### 5.2 Ba cách chia sẻ

| Cách | Là gì | Dùng khi |
|---|---|---|
| 1. File HTML | Gửi một file qua Slack, email hoặc Drive | Bản nháp nhanh, một người xem |
| 2. Live site | Host trên GitHub, một link duy nhất | Mặc định nên dùng |
| 3. Prototype hub (tuỳ chọn) | Một trang chung liệt kê mọi prototype của product | Product có nhiều prototype và khó tìm |

### 5.3 Cách 1: gửi file HTML

File HTML mở được ngay trên trình duyệt nên nhanh nhất. Vấn đề là theo dõi: sau vài vòng sửa, bạn có `prototype.html`, `prototype_v2.html` và `prototype_final.html` rải rác ở Slack, email và Drive, và không biết người xem đang mở bản nào. Không dùng cho bản stakeholder cần xem nhiều lần; file quá lớn thì chuyển sang live site.

### 5.4 Cách 2: live site trên GitHub

Ba bước: push prototype lên repo GitHub, bật GitHub Pages để repo thành website có một link, rồi gửi link. Bạn push bản mới thì mọi người cùng thấy bản mới, nên đây là mặc định. Cần cẩn thận: với repo public, GitHub Pages khiến cả prototype và mọi dữ liệu trong đó đều public. Bạn chỉ đưa dữ liệu giả hoặc đã ẩn danh lên, và kiểm tra ai mở được site trước khi đưa bất kỳ thứ gì thật. Repo public hay private tuỳ chính sách công ty `[to confirm]`; Pages với repo private có thể cần gói trả phí `[to confirm]`. Vercel hay Netlify cũng được, nguyên tắc giống nhau. Các bước làm nằm ở Step 9 của practice.

### 5.5 Cách 3: prototype hub

Hub là một trang chung liệt kê mọi prototype của product, mỗi prototype có link, ngày cập nhật và người phụ trách. Là tuỳ chọn: product chỉ có vài prototype thì live site là đủ; cần hub khi bạn mất thời gian tìm link hoặc phải trả lời "đây có phải bản mới nhất không?". Hub có thể là một trang mở rộng của One shared brain hoặc một hub riêng `[to confirm]`.

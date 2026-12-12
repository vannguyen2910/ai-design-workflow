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
Chúng ta dựng prototype từ design system riêng bằng rules file, thay vì để AI tự vẽ lại từng màn hình. Bạn học ba layer của design system, phân biệt One View với The Second View, và viết rules file mà công cụ AI phải làm theo trước mỗi lần dựng.

> **AI soạn nháp. Bạn kiểm tra. Bạn quyết định.** Chất lượng prototype phụ thuộc vào bộ context đưa cho AI trước khi dựng, và một prompt cụ thể vẫn cần. Bạn giữ các quyết định; AI lắp ráp.

## Nội dung buổi học

1. The Aim: vì sao dựng từng màn hình thì lệch dần
2. One View: nền chuẩn và ba layer
3. Đưa design system vào code: từ Figma hoặc open kit
4. Rules cho AI: scope, rules và skill
5. Build and check: dựng One View, rồi The Second View
6. Share prototype: đưa prototype đến tay team

## Sau buổi học, bạn có thể

1. Hiểu vì sao các màn AI dựng ra càng làm càng lệch nhau
2. Tách thiết kế thành những mảnh dùng lại được, và thấy mình đang thiếu mảnh nào
3. Dặn AI trước khi nó dựng: được dùng gì, phải theo gì
4. Chuẩn bị nền trước, rồi mới dựng màn hình
5. Thấy một màn sai ở đâu và nên sửa ở chỗ nào
6. Gửi prototype cho team theo cách hợp với tình huống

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

Design system là **đầu vào** của prototype, không phải đầu ra của việc thiết kế. Bắt đầu từ thứ đã có: component (kể cả trạng thái) và cách các màn nối với nhau; mỗi màn chỉ là một cách sắp xếp những thứ đã tồn tại. Bộ nền này là design system của bạn. Bốn vấn đề ở 1.1 có cùng một cách sửa:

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
| BILL | Storybook là nguồn gốc; design system mở cho AI qua CLI, MCP server và skill. Designer có skill để tự set up project prototype. Token đầu vào giảm 45% ([bài của BILL](https://www.bill.com/engineering/how-we-made-our-design-system-bilingual), 2026-08) | Bốn task tự chọn, mỗi task chấm một lượt, chấm bởi engineer của chính BILL |
| Atlassian | Hai template khởi đầu đã gồm navigation, kèm một file `guidelines.md`; khoảng 70% đúng design system trong một lượt từ ảnh chụp màn hình ([bài về templates](https://www.atlassian.com/blog/how-we-build/turning-handoffs-into-handshakes-integrating-design-systems-for-ai-prototyping-at-scale), 2025-11). Bộ skill cài vào repo kèm một chỉ dẫn ngắn trong `AGENTS.md` | Bài không nói cách đo con số 70%; bộ skill chỉ dành cho nhân viên |
| Vercel | Một file `design.md`, một stylesheet và vòng đánh giá: 39 lỗi so với 91 khi không có file ([bài của Vercel](https://vercel.com/blog/how-our-agents-build-on-brand-pages-with-design-md), 2026-08) | Chỉ sáu trang; trang nào cũng còn lỗi đủ nặng để chưa phát hành được; chỉ đếm những lỗi đội đã biết |
| Uber | Agent đọc design system và tạo spec accessibility ba nền tảng trong dưới 2 phút | Số liệu của chính Uber, không có số đo độ chính xác ([bài của Uber](https://www.uber.com/us/en/blog/automate-design-specs/)); ví dụ này là viết spec, chưa phải dựng prototype |

Một file markdown không phải lúc nào cũng tốt nhất. Atlassian thử [DESIGN.md](https://www.atlassian.com/blog/how-we-build/atlassians-design-md-is-here-what-we-learned-testing-portable-design-context-in-practice) (2026-06) và thấy nó kém hơn cách cho AI tra cứu qua MCP server và skill, tốn token và thời gian hơn. Họ chỉ thử trên một task đơn giản và nói kết quả chưa kết luận được.

Đọc bảng này theo ba mức chắc chắn:

- **Các công ty đang làm:** đưa design system và guideline cho AI trước khi nó dựng.
- **Khoá đề xuất:** ba layer, shell là template gốc, cách xếp folder.
- **Chưa ai đo:** thứ tự rules, shell, flow, build.

Thông điệp rút ra là suy luận của chương trình: chất lượng đầu ra phụ thuộc vào bộ context đưa vào trước khi dựng, và một prompt cụ thể vẫn cần.

**Giới hạn của bằng chứng.** Mọi số trong bảng do chính công ty công bố, trên mẫu nhỏ hoặc không nói cách đo; chưa có nghiên cứu độc lập. Chưa nguồn nào đo thứ tự rules, shell, flow, build; đây là phương pháp của chương trình cộng suy luận từ cấu trúc của các hệ thống thiết kế.

### 1.5 Prototype trả lời câu hỏi nào

Trước khi dựng, bạn viết một dòng: prototype trả lời câu hỏi nào, ai xem, họ sẽ làm gì. Câu hỏi quyết định loại prototype:

| Câu hỏi | Cách dựng | Người xem làm gì |
|---|---|---|
| Nên chọn ý tưởng nào? | Thô, nhiều bản, chưa cần design system | Phản ứng với ý tưởng |
| Nó hoạt động ra sao? | Một bản, đủ trạng thái, dựng từ One View | Làm thử một việc |

Cả hai đều đúng. Loại đầu là lớp sketch và concept đã học ở buổi 4. Phần còn lại của buổi dạy loại thứ hai.

### 1.6 Prototype là gì, và cái gì đi cùng nó

- **Là:** bản tham chiếu cho developer và thứ để test với người dùng.
- **Không là:** code production, hay bằng chứng rằng thiết kế đúng. Prototype chạy được chỉ cho thấy ý tưởng **có thể** hoạt động, chưa cho thấy nó **có** hoạt động; buổi test ở Lesson 6 mới cho thấy điều đó.

Khi chuyển cho người khác, ba thứ đi cùng prototype: link chạy được, rules file, và danh sách điều chưa làm (state chưa dựng, nội dung giả, màn hình thiếu).

---

## 2. One View

### 2.1 One View là gì

**One View** là nền chuẩn mà mọi prototype xuất phát từ nó: cùng parent prototype, cấu trúc folder, component và content voice, gồm ba layer (2.2) và một journey chuẩn (2.4). Trong khoá AI Prototype Development, One View là trang `design-system.html`: gom token, component inventory và template (gồm cả shell) để bạn kiểm tra hệ thống trước khi dựng màn hình. The Second View là prototype dựng từ trang này.

**Content voice** là cách đặt nhãn, thông báo và thuật ngữ nhất quán giữa các màn hình. Ví dụ trong Delivery App: luôn gọi là "Đơn hàng", không lúc "Đơn" lúc "Order".

### 2.2 Ba layer

| Layer | Là gì | Ví dụ trong Delivery App | Ai định nghĩa |
|---|---|---|---|
| **Token** | Màu, cỡ chữ, khoảng cách, bo góc | Màu chính, cỡ chữ tiêu đề | Design system |
| **Component** | Đơn vị nhỏ nhất | Nút, ô nhập, thẻ chọn | Design system |
| **Template** | Bố cục dùng lại được | Header và menu của app (shell), trang danh sách, trang chi tiết | Từng product |

Template là bố cục dùng lại được. Template gốc, còn gọi là shell, là khung bao mọi màn hình; các template theo loại màn nằm bên trong nó.

**Page** là template đã có nội dung thật. Đây là chỗ thử cả ba layer chứ không thêm layer nào: tên dài, thiếu ảnh hay không có kết quả sẽ cho thấy layer nào chưa chịu được. Khi page vỡ, bạn sửa ở layer bên dưới rồi dựng lại page.

```mermaid
flowchart LR
  subgraph OV["One View (design-system.html)"]
    T["Token"] --> C["Component"] --> TP["Template<br/>(shell + loại màn)"]
  end
  TP --> SV["The Second View<br/>các màn hình của journey"]
```

Ba layer token, component, template là phần của design system mà chúng ta dùng lại. **Experience pattern** là cụm component lặp ở nhiều màn (search, navigation, bộ lọc, trạng thái rỗng); dựng nó ở bài tập về nhà là tuỳ chọn. Design system dùng làm chuẩn trong buổi này chỉ có token và component; template, gồm cả shell, thuộc về từng product, nên bạn tự định nghĩa.

### 2.3 Tên gọi khác nhau theo hệ thống

| Hệ thống | Cách gọi shell | Cách gọi template |
|---|---|---|
| Shopify Polaris | Khung admin do nền tảng cấp; app chỉ dựng nội dung trong khung | Template là mẫu trang đầy đủ (Homepage, Index, Details, Settings); composition là nhóm component nhỏ |
| Material Design 3 | Layout scaffold | Canonical layout: feed, list-detail, supporting pane |
| Atomic Design | Header là một organism | Template là bộ khung cấp trang, chưa có nội dung cuối; trang mới là nơi kiểm tra hệ thống |

Mỗi nơi gọi khác nhau, nên bộ từ của buổi này là bộ ở 2.2. Cột shell trong bảng ứng với template gốc của khoá.

### 2.4 Vì sao thứ tự này

- **Phát hiện:** Material khuyên tạo layout mới bằng scaffold, bắt đầu từ một canonical layout, và kiểm tra qua các breakpoint. Brad Frost mô tả template là bộ khung cấp trang, và nội dung thật là nơi kiểm tra hệ thống: nội dung làm vỡ một pattern thì quay lại sửa layer dưới.
- **Suy luận:** layer càng thấp càng ít thay đổi và càng nhiều thứ phụ thuộc, nên cố định trước. Đổi shell là đổi mọi màn; đổi một màn thì không ảnh hưởng layer nào.
- **Phương pháp của chương trình:** cố định quy tắc, rồi shell, rồi đưa flow vào, rồi dựng. Chưa có nghiên cứu đo hiệu quả của thứ tự này. Điều các công ty ở 1.4 đang làm là đưa design system cho AI trước; cách chia ba layer và thứ tự dựng là đề xuất của khoá.

---

## 3. Đưa design system vào code

### 3.1 Đưa design system từ Figma sang code

Phần này dành cho người không code. Bạn export, giao việc và kiểm bằng mắt; phần cài đặt thì công cụ AI làm. Cách làm theo thực hành của các team design system engineering: token nằm trong file JSON theo định dạng [DTCG](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/) (báo cáo của một W3C Community Group, chưa phải W3C Standard), CSS được build tự động từ đó.

| Bước | Bạn làm | Công cụ AI làm | Kiểm |
|---|---|---|---|
| 1. Export token | Mở Variables trong Figma, [Export modes](https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables), lưu vào folder `tokens` | | Đủ collection và mode |
| 2. Build token | Dán prompt | Cài và chạy [Style Dictionary](https://styledictionary.com/info/dtcg/), sinh CSS | Đọc danh sách lỗi và phần thiếu |
| 3. Component | Chọn cái journey cần, mỗi lần một cái | Viết component và trang xem thử (Storybook) | Đặt cạnh Figma: màu, chữ, khoảng cách, state |
| 4. Template | Duyệt shell, rồi các khung màn dùng lại | Dựng từ component đã có | Xem ở độ rộng điện thoại và máy tính |

**Dựng một lần bằng một prompt.** Kết nối công cụ AI với Figma qua [Figma MCP](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/) (làm một lần), copy link frame design system, rồi dán prompt này. Chỗ trong ngoặc vuông là bạn điền.

```text
I am a designer and I don't code. Here is our design system in Figma:
[paste the link]
Build it as web pages I can open in my browser, in three parts:
1. Colours, text styles and spacing
2. Buttons, inputs and cards
3. The frame every screen shares: header and menu
After each part, show me the page, tell me what to compare with Figma, and wait.
Use only what is in my file. If something is missing, ask me.
```

Sau mỗi phần, bạn so với Figma rồi mới cho làm tiếp. Không kết nối được thì đính ảnh chụp các frame và kiểm màu kỹ hơn, hoặc làm theo từng bước ở bảng trên với file export.

**Đưa luôn file `.fig` cho AI được không?** Không nên. File từ Save local copy là định dạng riêng của Figma, và [Figma khuyên không đưa nó cho công cụ bên thứ ba](https://help.figma.com/hc/en-us/articles/8403626871063) vì có thể đọc sai. Token thì đưa file JSON, component và màn hình thì đưa link từng frame.

Prompt token:

```text
Tôi không biết code. Folder tokens có các file JSON export từ Figma variables.
Hãy set up những gì cần để biến chúng thành CSS (Style Dictionary) và tự chạy.
Giải thích từng bước bằng lời thường và hỏi tôi trước khi cài đặt.
Không đổi giá trị nào. Liệt kê phần bị lỗi hoặc còn thiếu.
```

Prompt component:

```text
Làm một component: [tên]. Đúng theo frame Figma này: [link].
Chỉ dùng token trong CSS. Làm trang xem thử hiện đủ variant và state (Storybook).
Chạy kiểm accessibility, nói tôi cần xem gì, rồi dừng.
```

Màu hay spacing sai thì sửa ở Figma rồi export lại, đừng sửa file CSS sinh ra.

Ba điều chưa chắc: mode trong Figma có từ gói Professional trở lên, còn gói nào export được thì trang hướng dẫn không ghi riêng [to confirm]; file export có thể không gồm text style và shadow [to confirm]; Style Dictionary [chưa hỗ trợ đầy đủ](https://styledictionary.com/info/dtcg/) DTCG 2025.10, nên có thể có token build lỗi.

Khi design system dùng cho sản phẩm thật, phần đóng gói, phiên bản, test tự động và Code Connect cần engineer. Ví dụ Urban Farm ở mục sau chưa theo cách này: token được trích thẳng ra CSS, không có file JSON nguồn.

### 3.2 Chưa có design system, hoặc nhiều team dùng chung

**Chưa có design system.** Đừng viết component từ đầu. Chọn một bộ mã nguồn mở:

| Bộ | License | Cách dùng | Hợp khi |
|---|---|---|---|
| shadcn/ui | MIT | Chép code component vào repo của bạn, bạn tự bảo trì | Muốn sửa sâu, muốn giao diện riêng |
| Mantine | MIT | Cài package, đổi theme | Cần nhiều component chạy ngay |
| Material UI | MIT | Cài package, đổi theme | Team quen Material Design |
| Ant Design | MIT | Cài package, đổi theme | Sản phẩm quản trị, nhiều bảng và form |

Thứ tự làm: chọn một bộ, đổi token (màu, chữ, khoảng cách, bo góc), giữ những component mà journey đang cần, rồi viết rule "chỉ dùng component đã có". Đừng trộn hai bộ. License của code không đồng nghĩa bạn được dùng logo hay thương hiệu của họ `[to confirm]`.

**Ví dụ: tìm được repo Ant Design trên mạng.**

1. Đọc repo: license (MIT), bản phát hành gần nhất (6.7.3, xem ngày 2026-12-08), còn ai bảo trì không.
2. Thử component trên trang ant.design, tìm đúng những cái journey cần.
3. Cài bằng `npm install antd`. Không fork cả repo, vì fork thì bạn phải tự bảo trì cả thư viện.
4. Đổi token một chỗ:

```jsx
<ConfigProvider theme={{ token: { colorPrimary: '#2f6b3a', borderRadius: 20, fontSize: 16, controlHeight: 40 } }}>
  <App />
</ConfigProvider>
```

5. Viết rule: chỉ dùng component của antd và các token này. Đổi màu xong thì kiểm tra lại contrast.

![Cùng một thẻ, trước và sau khi đổi token](../assets/ant-design/ant-demo.png)

**Một team, một repo.** Để design system ngay trong repo của dự án là đủ.

**Nhiều team, nhiều repo.** Tách design system thành một repo riêng và phát hành theo phiên bản. Repo của từng team cài một phiên bản cụ thể, không chép tay.

| Cách lấy | Team nhận được gì | Hợp khi |
|---|---|---|
| Package có phiên bản (mặc định) | Bản đóng gói, không sửa trực tiếp | Nhiều team cần giống nhau |
| Registry | Code được chép vào repo | Mỗi team cần chỉnh riêng, chấp nhận dễ lệch |
| Git submodule | Cả repo, ghim ở một commit | Không muốn dựng registry |

Rule về design system đi cùng package; `AGENTS.md` của team chỉ cần ghi đọc rule đó trước khi dựng. Token đăng nhập để lấy package private không được commit.

Khi team cần component chưa có:

1. Dựng tạm trong repo của mình, đánh dấu là tạm.
2. Mở issue ở repo design system: cần gì, màn nào, vì sao component hiện có không đủ.
3. Gửi pull request vào repo design system để người phụ trách duyệt.
4. Khi có phiên bản mới, nâng lên và xoá bản tạm.

Phải có một người chốt quyết định cuối. Xem sơ đồ và nguồn ở [báo cáo research](../../../docs/research/reference/2026-12-08-shared-design-system.md).

---

## 4. Rules cho AI: scope, rules và skill

### 4.1 Một journey: một đường đi từ đầu đến thành công

Phạm vi của prototype ở buổi này là **một shell và một journey**: đường chính từ lúc người dùng bắt đầu đến lúc đạt mục tiêu, ví dụ từ mở app đến đặt xong một đơn. Prototype là thứ để test đường chính, không phải bằng chứng cho toàn bộ trải nghiệm. Theo quan sát của chương trình, journey thứ hai tốn ít công hơn journey đầu; chưa có số đo.

### 4.2 Ví dụ thật: Urban Farm

Urban Farm là một prototype thật cho app đặt rau củ. Các ví dụ dưới đây nằm rải trong deck, ngay sau khái niệm tương ứng.

- **Folder:** `AGENTS.md`, `rules/`, `design-system/`, `templates/`, `patterns/`, và `KNOWN-GAPS.md` ghi phần chưa làm.
- **Ba layer:** màu lấy từ `tokens.css`, các màn dùng chung một nút, Cart và Check out chung một bố cục.
- **Sửa đúng layer:** Figma vẽ nút Check out màu xanh, bản dựng ra màu tối ở mọi màn. `Btn` trong `design-system/components/actions.js` không truyền màu, nên chỗ cần sửa là component.
- **Trông ổn mà sai:** nút ghi €20,00 gồm €10,00 phụ thêm, giỏ hàng không hiện khoản đó. Lỗi tìm thấy khi kiểm tra prototype; chưa dựng lại được ở bản hiện tại `[to confirm]`.
- **Rules và pattern:** `AGENTS.md` ngắn và chỉ đường sang từng rule file. `patterns/delivery-choice.md` ghi đủ When, Use, Because, Not for.

### 4.3 Prototype cần set up rule nào

Tám rule dưới đây lấy từ prototype Urban Farm. Viết dần theo giai đoạn, không cần đủ ngay.

| Viết khi nào | Rule | Giữ cho điều gì |
|---|---|---|
| Ngay từ đầu | Scope | Chỉ dựng flow sẽ đem test |
| Ngay từ đầu | Tokens | Không tự bịa màu, spacing |
| Ngay từ đầu | Components | Chỉ dùng component có sẵn |
| Ngay từ đầu | Done | Kiểm tra và ghi phần chưa làm |
| Có màn thứ hai | Layout | Mọi màn chung một khung |
| Có màn thứ hai | Data and content | Giá, ngày, chữ không lệch giữa các màn |
| Bấm được | States | Có trạng thái rỗng, đang tải, lỗi |
| Trước khi cho dùng thử | Accessibility | WCAG 2.1 AA: tương phản, focus, vùng chạm |

Khi làm với công cụ AI: mỗi lần sửa một layer và nêu tên layer, chỉ đính kèm file bước đó cần, lưu checkpoint trước khi sửa cấu trúc.

### 4.4 Rules và skill: xem ví dụ thật

Rules và skill đã học ở Lesson 1, ở đây chúng ta chỉ xem ví dụ thật và chọn cái cần set up. Hook thì xem ở mục 5.8.

Câu để thảo luận trước khi vào phần rules: AI dựng một màn đẹp hơn design system của team bạn, bạn giữ bản đó hay bắt nó làm lại? Nếu giữ, ai là người thêm nó vào hệ thống?

### 4.5 Một rule ở Delivery App

Thiếu component trong inventory thì yêu cầu thêm trước, rồi mới dựng. Prototype cần rule nào thì xem mục 4.3.

### 4.6 Phải cập nhật cùng design system

Rules file và design system có thể lệch nhau khi một bên đổi mà bên kia không đổi (kinh nghiệm của một agency, chưa phải kết quả đo). Quy tắc của chương trình: khi thêm component hoặc đổi token, cập nhật `design-system-notes.md` và rules file trong cùng lượt.

### 4.7 Quy tắc nhận từ người khác chưa thuộc về bạn

Bộ quy tắc mẫu đến từ kinh nghiệm của người khác. Nó chỉ thuộc về bạn sau khi bạn dựng một lần, thấy quy tắc nào AI vẫn vi phạm hoặc còn thiếu, và viết lại bằng lời riêng. Quy tắc không bắt được gì chưa chắc là sai: đánh dấu, đừng xoá, xem lại sau journey thứ hai.

### 4.8 Biến pattern thành định luật thiết kế

**Design pattern** là cách giải đã dùng được cho một việc của người dùng, ví dụ chọn khung giờ giao ([GOV.UK Design System](https://design-system.service.gov.uk/patterns/)). Template cho biết mỗi thứ đặt ở đâu. Pattern cho biết người dùng làm việc đó ra sao, kể cả khi không còn khung giờ nào hợp. Một pattern có thể trải qua nhiều màn.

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

Rules giữ giới hạn chung; dòng bốn phần nói khi nào chọn pattern nào. Không cần cấm mọi default của AI, chỉ không để chúng xuất hiện ngẫu nhiên. Nguồn: lời kể của người dùng trên Reddit, chưa phải nghiên cứu đo.

### 4.9 Skill cho một prototype

Ví dụ skill Build a screen: chọn template, đọc pattern, dựng màn, kiểm tra, ghi phần chưa làm. Skill `prototype` của toolkit thì rộng hơn, đi từ design system, shell, Screen plan và journey, đến review và Known gaps, với một chỗ kiểm tra sau mỗi bước (Check A đến E, xem Practice 5). Skill là file nằm trong folder của bạn nên không tự đổi; bạn nên ghi phiên bản hoặc ngày vào đầu `SKILL.md`. Nhiều công ty cũng không cho skill, plugin hay connector tự cập nhật, vì phần được nạp vào có thể đổi sau khi đã được duyệt.

**Prototype cần build skill nào.** Rule là điều lúc nào cũng đúng; skill là các bước bạn chạy lại nhiều lần.

| Skill | Gọi khi | Kết quả |
|---|---|---|
| Set up design system | Bắt đầu dự án | File token và component lấy từ Figma |
| Build a screen | Thêm một màn | Chọn template, đọc pattern, dựng, tự kiểm tra |
| Write a pattern | Một cách tương tác lặp lại | File When, Use, Because, Not for |
| Review the prototype | Trước khi gửi link | Danh sách lỗi và known gaps |

Mới làm thì viết Build a screen và Review the prototype trước. Bốn skill này là đề xuất của khoá, chưa thử với lớp thật.

Ví dụ một bộ skill đầy đủ hơn cho một prototype. Bạn không cần viết đủ tám cái ngay từ đầu.

| Skill | Dùng khi | Nó làm gì |
|---|---|---|
| `ds-audit` | Mới nhận một file Figma hoặc code | Liệt kê token, component đã có và còn thiếu so với màn hình thật |
| `ds-extract-tokens` | Lấy token từ Figma | Xuất ra `tokens.css`, đo contrast, báo giá trị lệch |
| `ds-wrap-component` | Thêm một component | Viết test trước, bọc cho dùng được bàn phím, thêm tài liệu |
| `ds-docs-page` | Làm trang tài liệu | Mỗi component một trang: dùng khi nào, trạng thái, code, lỗi đã biết |
| `prototype-setup` | Bắt đầu prototype mới | Tạo sẵn folder, `AGENTS.md`, `rules/`, `check.js` |
| `prototype-screen` | Thêm một màn hình | Chọn template, đọc pattern, làm đủ trạng thái, chạy check |
| `prototype-verify` | Trước khi báo xong hoặc đem đi test | Chạy check, mở từng màn hình ở bề rộng điện thoại, ghi chỗ chưa làm |
| `prototype-test-prep` | Chuẩn bị usability test | Từ câu hỏi nghiên cứu ra task, tiêu chí đạt và phiếu ghi chép |

### 4.10 Package trong toolkit (tuỳ chọn)

Toolkit của khoá có sẵn hai lớp đầu trong `skills/prototype/`: rules là `starter/project-rules.md` (file rules mẫu để copy vào `AGENTS.md` hoặc file rules mà công cụ của bạn đọc, rồi viết lại) và skill là `SKILL.md`. Cách dùng: copy thư mục `starter` thành `work/prototype/`, đưa `project-rules.md` cho công cụ AI ở mỗi lần dựng, và chạy các bước của skill theo thứ tự. Không bắt buộc. Toolkit chưa có hook mẫu. Skill `prototype` còn ở trạng thái bản nháp, chưa thử với lớp thật.

Khi cần cập nhật skill, bạn đọc phần thay đổi, thử trên project mẫu rồi mới đưa vào project thật; với skill từ nguồn ngoài, không bật cập nhật tự động mà giữ một phiên bản đã đọc.

Bộ này là cách khoá xếp lại các thực hành có thật, không phải một package có sẵn của các công ty lớn: họ phát hành skill và MCP qua npm hoặc registry, để rules trong repo, và kiểm tra bằng lint, CI hoặc hook. Chưa tìm thấy case study công khai nào dùng đủ cả bộ.

---

## 5. Build and check: One View, rồi The Second View

### 5.1 Dựng One View từ concept page

Dựng prototype là dựng hai lượt. Lượt một dựng One View từ các **concept page**: những trang bạn đã thiết kế trong Figma hoặc có ảnh chụp. Lượt hai dựng The Second View (mục 5.2) từ One View và flow. Phần 3 mới đưa token và component vào code, còn shell, template và page thì dựng ở đây.

Ví dụ là 11 màn concept của Urban Farm (`assets/urban-farm/concept-pages.webp`). Bạn thường chỉ cần năm đến mười màn để thấy chỗ lặp lại.

**Bước 1: nhờ AI tách ra, chưa dựng.** Đính các trang (mỗi màn một frame hoặc một ảnh) rồi dán prompt:

```text
Here are the concept pages of our app. I don't code.
Don't build yet. Break them down for me:
1. Colours, text styles and spacing
2. Components that repeat
3. The shell: what stays on every screen
4. Templates: group pages with the same layout
Tell me what looks inconsistent or missing, and ask me.
```

Đọc danh sách và sửa. Lỗi hay gặp: AI tạo mỗi trang một template. Một app cỡ này thường chỉ cần hai đến bốn template, bạn bảo nó gộp lại. Concept có chỗ hai màn làm khác nhau thì AI nên hỏi, đừng để nó tự chọn. Chỉ có ảnh mà không có design system thì AI phải đoán màu và khoảng cách, nên dặn nó đánh dấu giá trị đoán.

**Bước 2: xem bản phân rã.** Gợi ý cho Urban Farm (đề xuất để dạy, bạn sẽ khác):

| Nhóm | Màn | Ý |
|---|---|---|
| Browse | Main, Explore, Activities | Lướt xem, nội dung xếp thành hàng |
| Summary | Cart, Check out, Success | Đọc thông tin rồi làm một bước tiếp |
| Form | Delivery type, Payment | Chọn hoặc nhập rồi gửi |
| Bạn quyết | Curated details, Account, Subscription | Gộp vào template có sẵn hay thêm mới |

Shell chỉ có một: thanh đầu trang, cộng phần đáy tuỳ màn (thanh tab hoặc nút hành động). Prototype thật của Urban Farm có một shell và ba template Browse, Summary, Form; Browse hiện còn là bản nháp, chưa màn nào dùng.

**Bước 3: dựng từ dưới lên.** Tách thì đi từ trên xuống, dựng thì đi từ dưới lên: token và component (phần 3), shell, template, rồi page.

```text
Build in this order: tokens, components, shell, templates, pages.
Stop after each one. Show me the page next to my concept and wait.
```

Page lệch concept thì sửa ở bộ phận bên dưới, đừng vá riêng trang đó.

**Bước 4: One View xong khi** (1) trang nào cũng ráp từ cùng bộ phận, trang trông giống ảnh mà dùng nút riêng thì chưa đạt; (2) thử nội dung thật: tên dài, giá thật, thiếu ảnh; (3) có đủ trạng thái trống, đang tải, lỗi, vì concept thường chỉ vẽ đường thuận; (4) có một trang xem được hết token, component và template (trong khoá là `design-system.html`).

Thứ tự "tách từ trên xuống, dựng từ dưới lên" là phương pháp của khoá. Atomic Design của Brad Frost nói chương trình thiết kế không đi thẳng một chiều, và các hướng dẫn của Figma và Claude Code khuyên đưa từng frame nhỏ, xin kế hoạch trước khi viết code, rồi so ảnh chụp với concept. Không nguồn nào quy định thứ tự này, và chưa có nghiên cứu đo hiệu quả.

### 5.2 Dựng The Second View

Có One View rồi, lượt hai là: rules, flow, dựng từng màn, review.

1. **Rules:** viết hoặc nhận rules file trước, vì nó quyết định mọi thứ được dựng.
2. **Flow:** đưa user flow hoặc process map từ Practice 4 vào, không để AI tự nghĩ ra flow. Nếu bạn đã viết flow narrative thì đưa kèm. Thêm một màn tham chiếu (ảnh hoặc frame) và dữ liệu mẫu giống thật: [NN/g](https://www.nngroup.com/articles/ai-prototyping/) thấy prompt chi tiết kèm tài liệu thiết kế cho kết quả sát hơn, dù bài không nêu số lần thử.
3. **Dựng:** AI dựng từng màn của journey, dùng shell và template đã có trong One View.
4. **Review:** bạn mở các file đã đổi và mở trang ra dùng, đối chiếu với rules file. Xem thêm phân cấp, độ tương phản và khoảng cách, ba chỗ NN/g thấy AI còn yếu.

```mermaid
flowchart LR
  OV["One View"] --> F["Flow<br/>(từ buổi 4)"] --> B["Dựng từng màn"] --> RV["Review"]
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

**Đưa gì cho AI: flow hoặc PRD.** Có flow hay process map từ buổi 4 thì đưa vào kèm các nhánh, và dặn AI hỏi lại ở bước chưa có nguồn. Có PRD thì chuyển nó sang file markdown trong project, viết acceptance criteria theo Given, when, then để kiểm tra từng dòng:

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

Slide trên lớp dùng PRD cho tab Plan của Travel Buddy làm ví dụ: mỗi yêu cầu Must have đi kèm tiêu chí nghiệm thu. Đoạn markdown trên là bản ngắn viết cho khoá, dựa trên file pattern của Urban Farm. Cấu trúc tham khảo [spec template của GitHub Spec Kit](https://github.com/github/spec-kit/blob/main/templates/spec-template.md).

### 5.3 Gắn requirement vào element (mẫu Link, tuỳ chọn)

Một cách một số designer dùng để kiểm prototype: mỗi requirement có một ID (R1, R2, R3), và mỗi element mang ID của requirement nó thể hiện. Ví dụ màn thanh toán của Delivery App có R1 áp dụng mã giảm giá, R2 thanh toán một chạm, R3 hiển thị phí vận chuyển; AI dựng ô nhập mã mang R1 và nút Thanh toán mang R2, nhưng không element nào mang R3.

**Requirement chưa có element nào gắn là chỗ hở:** màn trông đủ nhưng thiếu một thứ nó phải có. Element không mang ID nào là chỗ để hỏi: nó thể hiện requirement nào? Bạn, không phải AI, quyết định bổ sung chỗ hở hay bỏ requirement. Mục này là tuỳ chọn.

Xem sơ đồ ở [ai-pattern-link.html](../assets/ai-pattern-link.html).

### 5.4 Ví dụ: thiết kế Figma và bản dựng

Màn "Delivery type" của Urban Farm có hai bản: thiết kế trong Figma và prototype chạy được. Bản dựng có thêm tiêu đề lớn, thẻ bọc từng khối, phí giao €3,90, ba quầy khác nhau, và danh sách quầy dùng radio thay cho checkbox. Với mỗi chỗ khác, bạn hỏi: đây là quyết định đã ghi trong pattern hay rules file, hay AI tự thêm?

### 5.5 Sửa ở đúng layer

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

### 5.6 The Second View là gì

**The Second View** là prototype thật: chạy được trong trình duyệt, dựng từ One View, là thứ bạn sửa, test và đưa cho người khác. One View cho biết "đúng" trông thế nào; The Second View áp nó vào flow của bạn.

### 5.7 Sửa ở One View, rồi cập nhật The Second View theo quy tắc

Một thay đổi ở One View có thể cập nhật sang The Second View, nhưng **chỉ layer token tự động cập nhật**: cả `design-system.html` và các màn hình đều dùng `tokens.css`. Với component và template (gồm cả shell), thay đổi được đưa sang qua một prompt có kiểm soát, theo quy tắc đã viết. Quy tắc của chương trình: sửa ở nguồn trước, dựng lại phần bị ảnh hưởng, rồi review.

```mermaid
flowchart LR
  OV["Đổi ở One View"] --> TK["Token"]
  OV --> OT["Component, template"]
  TK -- "tự động qua tokens.css" --> SV["The Second View"]
  OT -- "qua prompt có kiểm soát,<br/>theo quy tắc đã viết" --> SV
```

### 5.8 Hook: bước kiểm tra tự chạy (nâng cao)

Rules file là lời nhắc, và AI có thể bỏ sót khi dựng nhiều màn liên tiếp. Hook là bước kiểm tra tự chạy mỗi khi AI làm xong một việc, không cần ai nhớ. Ví dụ ở Delivery App: AI vừa dựng xong màn Chọn thời gian giao, hook tự kiểm tra màn đó có đủ state loading, empty, error và không có mã màu viết tay ngoài token; thiếu thì báo ngay.

Mỗi hook có hai phần: sự kiện kích hoạt (AI sửa xong một file, xong một lượt việc) và việc tự chạy theo (một lệnh kiểm tra, một thông báo). Thường developer cài; phần của bạn là quyết định kiểm tra cái gì, tức các quy tắc ở mục 4.3. Hook chỉ bắt được lỗi có đúng sai rõ, như thiếu state, token sai, nhãn lệch.

Hook chia theo thời điểm chạy: trước khi AI làm (chặn, ví dụ chặn sửa file token), sau mỗi lần AI sửa (kiểm: màu và cỡ chữ ngoài token, component ngoài inventory, tương phản, vùng chạm 44 px, một h1), và khi AI xong lượt việc (nhắc ghi điều chưa làm, thông báo cho team). Bạn chỉ cần nói được mình muốn kiểm gì ở thời điểm nào; tên gọi và cách cài khác nhau theo công cụ. Mức cơ sở: một số công cụ AI dạng agent có hook; cách ghép với design system là đề xuất của khoá, chưa đo. Hook tự chạy lệnh trên máy bạn nên security thường xem kỹ: nhờ developer cài, và cho security xem lệnh trước khi dùng.

### 5.9 Bản đồ cả hệ thống

Cả buổi gói trong một hình. Đây là cách khoá xếp lại, chưa phải chuẩn ngành.

```mermaid
flowchart TD
  Q["Câu hỏi cần trả lời"] --> OV["One View<br/>token, component, template + shell"]
  Q --> FR["Flow + requirement"]
  Q --> RS["Rules + skill"]
  OV --> AI["AI dựng"]
  FR --> AI
  RS --> AI
  H["Hook (nâng cao)"] --> AI
  AI --> SV["The Second View"]
  SV --> RV["Review, chia sẻ, test"]
  RV -. "sửa ở layer rộng nhất mà lỗi còn đúng" .-> OV
```

AI nằm ở giữa và chỉ lắp ráp. Phần bạn quyết định là đầu vào và chỗ mỗi lỗi quay về; lỗi chỉ của một màn thì sửa ở màn đó.

---

## 6. Share prototype

Prototype chạy được rồi thì bước tiếp theo là đưa nó đến người cần xem.

### 6.1 Vì sao prototype code cần cách chia sẻ riêng

Với Figma, bạn gửi link file và người xem comment ngay. Prototype code không có sẵn bước đó, nên bạn phải chọn cách chia sẻ; stakeholder cần xem prototype chạy được.

### 6.2 Ba cách chia sẻ

| Cách | Là gì | Dùng khi |
|---|---|---|
| 1. File HTML | Gửi một file qua Slack, email hoặc Drive | Bản nháp nhanh, một người xem |
| 2. Live site | Host trên GitHub, một link duy nhất | Mặc định nên dùng |
| 3. Prototype hub (tuỳ chọn) | Một trang chung liệt kê mọi prototype của product | Product có nhiều prototype và khó tìm |

### 6.3 Cách 1: gửi file HTML

File HTML mở được ngay trên trình duyệt nên nhanh nhất. Vấn đề là theo dõi: sau vài vòng sửa, bạn có `prototype.html`, `prototype_v2.html` và `prototype_final.html` rải rác ở Slack, email và Drive, và không biết người xem đang mở bản nào. Không dùng cho bản stakeholder cần xem nhiều lần; file quá lớn thì chuyển sang live site.

### 6.4 Cách 2: live site trên GitHub

Ba bước: push prototype lên repo GitHub, bật GitHub Pages để repo thành website có một link, rồi gửi link. Bạn push bản mới thì mọi người cùng thấy bản mới, nên đây là mặc định. Cần cẩn thận: với repo public, GitHub Pages khiến cả prototype và mọi dữ liệu trong đó đều public. Bạn chỉ đưa dữ liệu giả hoặc đã ẩn danh lên, và kiểm tra ai mở được site trước khi đưa bất kỳ thứ gì thật. Repo public hay private tuỳ chính sách công ty `[to confirm]`; Pages với repo private có thể cần gói trả phí `[to confirm]`. Vercel hay Netlify cũng được, nguyên tắc giống nhau. Các bước làm nằm ở Step 9 của practice. Không đưa secret key vào repo, và kiểm tra cả mặc định public hay private của công cụ bạn host.

Hai số liệu cho thấy đây không phải lo xa, nhưng cả hai đều không đo prototype HTML tĩnh: hãng bảo mật RedAccess nói trong khoảng 380.000 app public do AI dựng, khoảng 5.000 app lộ dữ liệu nhạy cảm của công ty ([Security Boulevard](https://securityboulevard.com/2026/05/thousands-of-vibe-coded-apps-exposing-corporate-personal-data-redaccess/), số của hãng, không tả cách đo, các nền tảng phản đối); một [preprint](https://arxiv.org/html/2606.23130v4) kiểm 200 web app vibe-code đã deploy thấy 182 app có ít nhất một lỗ hổng.

Câu để thảo luận: prototype đang có dữ liệu khách thật mà stakeholder cần xem ngay, bạn có gửi link không? Cách nên theo là thay bằng dữ liệu giả hoặc đã ẩn danh rồi mới gửi.

### 6.5 Cách 3: prototype hub

Hub là một trang chung liệt kê mọi prototype của product, mỗi prototype có link, ngày cập nhật và người phụ trách. Là tuỳ chọn: product chỉ có vài prototype thì live site là đủ; cần hub khi bạn mất thời gian tìm link hoặc phải trả lời "đây có phải bản mới nhất không?". Hub có thể là một trang mở rộng của One shared brain hoặc một hub riêng `[to confirm]`.

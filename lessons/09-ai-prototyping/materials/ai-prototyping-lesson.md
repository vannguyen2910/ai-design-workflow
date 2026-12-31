---
title: "Design System in Code"
summary: "Build design system bằng code để AI dùng được: chọn design system, dựng token và component, rồi viết rules. Lesson 10 mới build prototype."
subtitle: "Build a design system that AI can use, before you build the prototype"
type: lesson
program: ai-design-workflow
tags: [prototyping, design-systems, ai-in-ux, ux-class, intermediate]
level: intermediate
duration: "90 min"
date: 2026-10-28
draft: true
slides: "https://claude.ai/artifact/XeNWGZiasHHRgF1Sai5bak"
practice_slides: "https://claude.ai/artifact/WXz6yTMvjSHV3pT8jx3WLW"
previous-session: "Visual Direction"
next-session: "Build the Prototype"
---
Buổi này chỉ làm một việc: build design system bằng code để AI dùng được. Design system ở đây gồm token, component và rules. [Lesson 10](../../10-build-prototype/materials/build-prototype-lesson.md) mới build prototype dựa trên design system đó.

> **AI soạn nháp. Bạn kiểm tra. Bạn quyết định.** Bạn chọn design system, duyệt danh sách cần dựng và so kết quả bằng mắt. Phần code để AI làm.

## Nội dung buổi học

| Phần | Bạn làm gì | Kết quả |
|---|---|---|
| 1. See what changes | Xem vì sao AI cần design system | Biết hôm nay sẽ làm ra thứ gì |
| 2. Plan the design system | Chọn một design system có sẵn, xem project cần gì từ đó | Tên design system bạn sẽ dùng |
| 3. Build the design system | Nhờ AI dựng token và component, kiểm tra từng bước | Folder `design-system` và trang `design-system.html` |
| 4. Write rules and patterns | Viết hướng dẫn để AI dùng design system đúng cách | `AGENTS.md` có năm rule, và một pattern |

## Sau buổi học, bạn có thể

1. Giải thích vì sao nên có design system trong code trước khi nhờ AI dựng màn hình
2. Phân biệt token với component, và biết lỗi nào sửa ở đâu
3. Chọn một design system để bắt đầu và liệt kê những gì key screens cần từ đó
4. Nhờ AI dựng token và component theo cách hợp với thứ bạn đang có, rồi kiểm tra trên một trang
5. Viết năm rule và một pattern để AI dùng đúng design system

---

## Đi tiếp từ Lesson 7 và 8

| Bạn đã có | Từ đâu | Dùng để làm gì |
|---|---|---|
| Solution đã chọn và flow narrative | Lesson 7 | Giữ lại cho Lesson 10, khi dựng màn hình |
| Visual direction | Lesson 8 | Chọn design system gần nhất, và đổi token cho đúng style |
| 5 đến 7 key screens | Lesson 8 | Cho biết project cần những token và component nào |

Chưa làm xong thì dùng bản đang có, phần còn thiếu bổ sung trong homework.

---

## 1. See what changes

### 1.1 Cùng một yêu cầu, có và không có design system

Yêu cầu gửi cho AI: "Add a list page, a detail page and a saved page."

- **Không có design system:** AI tự chọn màu và kiểu nút cho từng màn. Xem riêng từng màn thì ổn, đặt cạnh nhau mới thấy lệch.
- **Có design system:** nội dung ba màn khác nhau, còn màu, nút và menu giống nhau vì AI dùng lại cái có sẵn.

Khi thiếu design system, bốn lỗi này hay xuất hiện. Danh sách đến từ thực hành của chương trình, chưa có số đo.

| Lỗi | Cách sửa |
|---|---|
| Mỗi màn một sắc độ màu | Mọi màn lấy màu từ token |
| Cùng một việc mà mỗi màn một kiểu nút | Chỉ dùng component đã có |
| Menu và tên gọi thay đổi | Ghi thành rule |
| Muốn đổi một thứ phải sửa từng màn | Sửa ở token hoặc component |

Trong khảo sát 2025 của [Stack Overflow](https://survey.stackoverflow.co/2025/ai), 31.476 developer kể họ khó chịu điều gì khi dùng AI. Câu được chọn nhiều nhất, 66%, là kết quả "gần đúng nhưng chưa đúng".

### 1.2 Trước đây và khi có AI

| | Trước đây | Khi có AI |
|---|---|---|
| Ai dùng design system | Designer và developer | Designer, developer và AI |
| Nằm ở đâu | Thư viện Figma và tài liệu | Code, kèm một file rules |
| Làm một màn mới | Designer vẽ, developer dựng | AI dựng, designer kiểm tra |
| Prototype | Các frame gắn link | Các trang chạy trên trình duyệt |
| Việc chính của bạn | Vẽ từng màn | Quyết định component và kiểm tra kết quả |

Phần không đổi vẫn là token, component và cách đặt tên rõ ràng.

UX Tools [khảo sát 1.478 designer và builder](https://www.uxtools.co/survey/2026/state-of-prototyping) vào tháng 3 và 4/2026: 43,8% dành hơn nửa thời gian dựng sản phẩm cho code do AI tạo, còn 37,7% chưa dùng cách này. Đây là khảo sát tự nguyện.

### 1.3 AI làm đúng design system nhất khi nào

**Nghiên cứu cho thấy.** [Cha và cộng sự (CHI EA 2026)](https://doi.org/10.1145/3772363.3798616) thử ba cách đưa design system cho AI trên sáu giao diện: đưa cả tài liệu hướng dẫn, chỉ đưa phần liên quan, và đưa component dựng sẵn. Cách thứ ba đúng design system nhiều nhất, khoảng 95%. Nghiên cứu này nhỏ, phần thử với người chỉ có chín người làm nghề, nên con số không áp dụng cho mọi dự án.

**Khoá đề xuất.** Dựng design system trước, rồi mới nhờ AI dựng màn hình.

Vài công ty cũng công bố cách làm tương tự. Mọi số trong bảng do chính công ty đưa ra, trên mẫu nhỏ hoặc không nói cách đo.

| Đội | Điều nguồn mô tả | Giới hạn |
|---|---|---|
| BILL | Design system mở cho AI qua CLI, MCP server và skill. Token đầu vào giảm 45% ([bài của BILL](https://www.bill.com/engineering/how-we-made-our-design-system-bilingual), 2026-08) | Bốn task tự chọn, chấm bởi engineer của chính BILL |
| Atlassian | Template khởi đầu kèm file `guidelines.md`; khoảng 70% đúng design system trong một lượt từ ảnh chụp màn hình ([bài của Atlassian](https://www.atlassian.com/blog/how-we-build/turning-handoffs-into-handshakes-integrating-design-systems-for-ai-prototyping-at-scale), 2025-11) | Không nói cách đo con số 70% |
| Vercel | Một file `design.md` và vòng đánh giá: 39 lỗi so với 91 khi không có file ([bài của Vercel](https://vercel.com/blog/how-our-agents-build-on-brand-pages-with-design-md), 2026-08) | Chỉ sáu trang, trang nào cũng còn lỗi cần sửa |

### 1.4 Chọn công cụ nào

Hiện chưa có công cụ nào là chuẩn chung để làm AI prototype. Có ba nhóm:

- **Code:** bạn mở folder của project và nhờ AI sửa thẳng vào file. Cách này kiểm soát được nhiều nhất, nhưng phải quen với folder và file.
- **Design canvas:** bạn nhìn và chỉnh màn hình trực tiếp, gần với cách designer vẫn làm.
- **App builder:** bạn chat và có ngay một app chạy trên trình duyệt, không phải cài gì.

Cách nào cũng cần design system và rules trước, sau đó mới dựng màn hình và kiểm tra bằng mắt. Đổi công cụ thì bạn vẫn mang theo được những thứ này.

Trong [khảo sát AI in Design 2026](https://stateofaidesign.com) với 906 designer (tháng 3/2026), 49% đã tìm được vài công cụ nhưng vẫn đang tìm thêm, 37% đã có bộ công cụ rõ ràng. Người trả lời có thể dùng AI nhiều hơn designer bình thường.

Prompt trong bài viết cho công cụ mở được folder. Dùng cách khác thì bạn tải cùng những file đó lên, hoặc kết nối repo GitHub nếu công cụ cho phép.

---

## 2. Plan the design system

### 2.1 Token và component

| | Là gì | Ví dụ |
|---|---|---|
| **Token** | Giá trị thiết kế được đặt tên | `color-primary`, `text-title`, `space-16` |
| **Component** | Phần giao diện dựng một lần rồi dùng lại ở nhiều màn | Button, input, choice card |

Công ty đổi màu thương hiệu thì bạn đổi giá trị `color-primary` một lần, mọi màn cập nhật theo. Không có token thì phải tìm và sửa trên từng màn, rất dễ sót.

Component lấy màu và cỡ chữ từ token, nên đổi token thì component cũng đổi theo. Mỗi component có nhiều state, ví dụ bị khoá, đang tải hoặc báo lỗi. Đây là những trường hợp product owner hay ghi trong acceptance criteria.

[Sparkbox](https://sparkbox.com/foundry/design_system_roi_impact_of_design_systems_business_value_carbon_design_system) cho 8 developer dựng cùng một trang form theo hai cách. Dùng design system có sẵn nhanh hơn 47% so với code từ đầu. Đây là một thử nghiệm nhỏ.

### 2.2 Bắt đầu từ một design system có sẵn

Chúng ta không vẽ lại từ đầu. Có ba nơi để bắt đầu:

1. **File Figma của team bạn:** đã có màu, chữ và component thì dùng luôn.
2. **Một bộ Figma tải về:** thiết kế được ngay, nhưng còn thiếu code.
3. **Một bộ có cả Figma và code:** nên chọn nếu bạn chưa có design system, vì component đã có người viết code và kiểm thử.

| Design system | File Figma | Code |
|---|---|---|
| Carbon | [File chính thức của IBM](https://carbondesignsystem.com/designing/kits/figma/) | [React, Apache 2.0](https://github.com/carbon-design-system/carbon) |
| Ant Design | [File miễn phí của cộng đồng](https://www.figma.com/community/file/831698976089873405) | [React, MIT](https://github.com/ant-design/ant-design) |
| Material UI | [Bản miễn phí chính thức](https://mui.com/material-ui/design-resources/material-ui-for-figma/) | [React, MIT](https://github.com/mui/material-ui) |
| shadcn/ui | [Các file miễn phí của cộng đồng](https://ui.shadcn.com/docs/figma) | [React, MIT](https://github.com/shadcn-ui/ui) |

Chọn bộ gần với visual direction của bạn nhất thì phải sửa ít nhất. Đừng trộn hai bộ. File Figma và code có thể lệch phiên bản, nhất là file do cộng đồng làm, nên bạn so thử vài component trước khi dùng. Thông tin trong bảng xem ngày 29/12/2026.

License của code không đồng nghĩa bạn được dùng logo hay thương hiệu của họ `[to confirm]`.

### 2.3 Vì sao cần xem trước mình cần gì

Một design system có rất nhiều component, còn bạn chỉ cần một phần. Mở key screens của Lesson 8 và liệt kê trước khi dựng:

- **See what repeats:** màn danh sách và màn đã lưu đều có card. Đó là một component, dựng một lần.
- **Agree on names:** bạn, team và AI gọi cùng một tên.
- **Decide before building:** hai card làm cùng một việc thì giữ một. Quyết định trên danh sách nhanh hơn là dựng xong rồi sửa.

Bạn không phải tự viết danh sách này từ đầu. Prompt ở phần 3 yêu cầu AI liệt kê trước, bạn gộp, đổi tên và sửa rồi mới cho dựng.

Trong [thử nghiệm của Figma](https://www.figma.com/blog/measuring-the-value-of-design-systems/), designer có design system xong việc nhanh hơn 34%. Figma nói đây là mức cao nhất có thể đạt được, vì design system trong thử nghiệm rất khớp với bài làm.

### 2.4 Lỗi có ở mọi màn thì sửa ở đâu

Màu thương hiệu sai trên mọi màn thì sửa token, vì màu nằm ở đó. Sửa từng màn thì màn dựng sau vẫn sai. Nút nào cũng sai state thì sửa component. Chỉ khi lỗi nằm riêng ở một màn mới sửa màn đó.

---

## 3. Build the design system

Bạn không cần biết code. AI làm phần kỹ thuật, bạn xem kết quả và nói chỗ nào chưa đúng.

Cách nào cũng đi qua bốn bước:

1. AI đọc key screens và liệt kê token, component cần dựng.
2. Bạn duyệt danh sách: gộp, đổi tên, bỏ bớt.
3. AI dựng token, bạn kiểm tra trên `design-system.html`.
4. AI dựng component, bạn kiểm tra lại trên cùng trang đó.

### 3.1 Đã có design system trong Figma

Có ba cách dựng, chọn theo thứ bạn đang có. Cả ba đều cho ra token và component trong code.

| Bạn đang có | Cách làm |
|---|---|
| Figma, gói trả phí | Kết nối AI với Figma qua Figma MCP |
| Figma, gói free | Lưu file `.fig` rồi đưa cho AI |
| Chưa có design system | Dùng lại một repo mã nguồn mở và đổi token (mục 3.2) |

Theo [tài liệu của Figma](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/) (xem 27/12/2026), gói free chỉ gọi được MCP 20 lượt mỗi tháng nên rất dễ hết.

**Cách một: Figma MCP.** Kết nối công cụ AI với Figma, chỉ làm một lần. Copy link đúng frame design system, đừng lấy link cả file. Tạo một folder có key screens rồi dán prompt:

```text
I am a designer and I don't code. Read my key screens in this folder first.
List the tokens and components my key screens need, and wait for my ok.
Our design system is in Figma: [paste the link]
Then build only that list, in a design-system folder:
1. Colours, text styles and spacing
2. Components, with their states
I can't read code. Show it all on design-system.html.
Stop after each step. I check the page, then say "next".
If something is not in Figma, ask me.
```

Sau mỗi bước, mở `design-system.html` và so với Figma. Chưa đúng thì nói bằng lời bình thường, ví dụ "góc nút tròn hơn bản Figma". Không kết nối được thì đính kèm ảnh chụp frame. Lúc này AI phải đoán mã màu nên bạn cần kiểm tra màu kỹ hơn.

**Cách hai: file `.fig`.** Trong Figma, chọn File rồi Save local copy. Bỏ file vào cùng folder với key screens, thêm ảnh chụp các frame chính để so, rồi dán prompt vào công cụ AI mở được folder:

```text
I am a designer and I don't code. Read my key screens and design-system.fig in this folder.
If you need to install something, tell me what it is and wait for my ok.
List the tokens and components my key screens need, and which ones you found
in the .fig file. If you can't read something, say so. Don't guess.
When I say ok, build only that list in a design-system folder: tokens first, then components.
Show them on one page, design-system.html. Stop after each step until I say "next".
```

[Figma khuyên không đưa file `.fig` cho công cụ bên ngoài](https://help.figma.com/hc/en-us/articles/8403626871063) vì đây là định dạng riêng và có thể bị đọc sai. Cách này phù hợp để làm bài tập, và bạn phải so từng component. File của công ty thì hỏi trước khi đưa cho công cụ AI. Bạn có thể thử với [file .fig mẫu](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/urban-farming/work/prototype/assets/Urban%20Farm.fig).

### 3.2 Chưa có design system: dùng lại một repo

Lấy bộ bạn đã chọn ở phần 2, đổi token theo visual direction, và chỉ giữ những component mà key screens cần. Ví dụ với Ant Design:

1. **Kiểm tra repo.** Trên [trang GitHub](https://github.com/ant-design/ant-design), xem license và lần cập nhật gần nhất. Ant Design dùng license MIT, bản mới nhất vào ngày 2026-12-08 là 6.7.3.
2. **Kiểm tra component.** Trên [trang Components](https://ant.design/components/overview/), tìm nút, ô nhập, card mà key screens cần.
3. **Dán prompt** trong folder có key screens và visual direction:

```text
I am a designer and I don't code. Read my key screens and visual direction in this folder first.
List the tokens and components my key screens need, and wait for my ok.
Reuse this public design system. Install it as a package, don't copy the repo:
github.com/ant-design/ant-design
Change only its tokens to match my visual direction. Save it in a design-system folder,
and show the components on that list on one page, design-system.html.
Check text contrast. If a component is missing, ask me.
```

4. **So với visual direction.** Màu hoặc góc bo chưa đúng thì nhờ AI sửa token, đừng sửa từng nút.

Muốn dùng repo khác thì thay link và kiểm tra license trước. Thiếu component thì thêm vào design system, đừng để AI tự vẽ cái mới trên màn.

![Cùng một thẻ, trước và sau khi đổi token](../assets/ant-design/ant-demo.png)

**Đổi token xong phải kiểm tra độ tương phản.** Trong lần chạy thử của khoá, chữ trắng trên nút xanh lá chỉ đạt 3,1:1. Đổi sang màu đậm hơn trong cùng bảng màu thì đạt 9,5:1. Chữ cỡ này cần ít nhất 4,5:1 theo WCAG AA. [WebAIM](https://webaim.org/projects/million/) kiểm tra một triệu trang chủ trong năm 2026, 83,9% có chữ không đủ tương phản.

**Công ty đã có design system** thì theo design system của công ty. Visual direction của bạn không thay token của công ty.

### 3.3 Kiểm tra trên design-system.html

AI làm việc với folder code, còn bạn mở trang `design-system.html` bằng trình duyệt. Trang này cần có:

- **Token:** màu, chữ và khoảng cách, mỗi giá trị một tên
- **Component:** đủ những component bạn đã duyệt
- **State:** mặc định, bị khoá, báo lỗi

Xem [trang mẫu](https://vannguyen2910.github.io/ai-design-workflow-template/project/urban-farming/work/prototype/design-system/docs/design-system.html) và [folder của nó](https://github.com/vannguyen2910/ai-design-workflow-template/tree/main/project/urban-farming/work/prototype/design-system). Product owner và developer cũng góp ý được trên trang này mà không cần mở code.

### 3.4 Nhiều team dùng chung

Một team, một project thì để design system ngay trong project là đủ. Nhiều team dùng chung thì tách ra một repo riêng:

- Mỗi lần cập nhật có một version mới, từng team tự chọn lúc nào chuyển sang version đó.
- Team nào cần thêm component thì gửi đề xuất về repo chung, gọi là pull request. Phải có một người chốt quyết định cuối.

Xem [danh sách version](https://github.com/ant-design/ant-design/releases) và [đề xuất](https://github.com/ant-design/ant-design/pulls) thật của Ant Design. Sơ đồ và nguồn nằm ở [báo cáo research](../../../docs/research/reference/2026-12-08-shared-design-system.md).

---

## 4. Write rules and patterns

Có token và component rồi, AI vẫn cần biết dùng chúng thế nào. File hướng dẫn giúp giảm lỗi, nhưng bạn vẫn phải kiểm tra: trong thử nghiệm của Vercel ở mục 1.3, trang nào cũng còn lỗi cần sửa.

### 4.1 Năm rule để bắt đầu

Rules là những điều AI phải theo ở mọi màn. Viết trong file `AGENTS.md`, mỗi rule một dòng.

| Rule | Nói gì với AI | Ví dụ |
|---|---|---|
| **Scope** | Chỉ dựng flow bạn sẽ test | Nhờ làm màn danh sách thì không tự thêm màn cài đặt |
| **Tokens** | Không tự thêm màu hoặc khoảng cách mới | Chỉ lấy giá trị trong `design-system` |
| **Components** | Dùng component có sẵn, thiếu thì hỏi | Không tự vẽ thêm một kiểu card |
| **Layout** | Màn cùng kiểu thì dùng cùng layout | Màn đã lưu làm theo màn danh sách |
| **Done** | Kiểm tra trước khi báo xong | Nói rõ phần nào chưa làm |

Xem [AGENTS.md mẫu](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/urban-farming/work/prototype/AGENTS.md). Project đó lớn nên file dài hơn, bạn chưa cần viết nhiều như vậy.

Viết ngắn, chỉ ghi quy định riêng của project. Một [nghiên cứu năm 2026 về AGENTS.md](https://arxiv.org/abs/2602.11988) cho thấy AI làm theo hướng dẫn trong file khá tốt, nhưng file này thường không giúp AI hoàn thành nhiều việc hơn, còn chi phí chạy tăng hơn 20%. Nghiên cứu thử trên việc sửa code, chưa thử trên giao diện.

### 4.2 Pattern: cách xử lý một tình huống

Rule áp dụng cho mọi màn. Pattern chỉ cách xử lý một tình huống cụ thể, viết bằng bốn dòng. Ví dụ màn đã lưu khi người dùng chưa lưu gì:

| Dòng | Nội dung |
|---|---|
| **When** | Danh sách chưa có gì |
| **Use** | Một câu thông báo và một nút |
| **Because** | Người dùng cần biết làm gì tiếp theo |
| **Not for** | Lúc đang tải hoặc bị lỗi |

Cách viết này gần với acceptance criteria, không cần biết code vẫn viết được. Mỗi pattern để một file riêng trong folder `patterns`.

### 4.3 Nhờ AI lưu rules và làm thử

Mở `design-system.html` và hỏi: AI không được tự đổi những gì? Viết bốn dòng pattern cho một tình huống hay gặp, rồi dán prompt:

```text
Read design-system first. Write AGENTS.md with five short rules:
1. Scope: build only the flow we test
2. Tokens: use only values in design-system
3. Components: use what exists, ask if one is missing
4. Layout: same type of screen, same layout
5. Done: check, then say what is not built
Save my pattern in a patterns folder and point to it from AGENTS.md:
[paste When, Use, Because, Not for]
Then test it: build one test screen, a list with no items.
Tell me which rules and which pattern you used.
```

Màn thử chỉ để kiểm tra rules, chưa phải prototype. Kết quả chưa đúng thì sửa câu trong rule rồi cho dựng lại. Chỉ sửa màn đó thì lần sau AI vẫn làm sai.

### 4.4 Khi project lớn hơn

Mỗi rule có thể tách thành một file riêng với năm mục: Applies when, Why, Do, Don't, Check. Ví dụ `tokens.md` và `states.md` trong [folder rules mẫu](https://github.com/vannguyen2910/ai-design-workflow-template/tree/main/project/urban-farming/work/prototype/rules). Mục Do có cả ví dụ đúng và ví dụ sai. Bạn cũng có thể viết rule từ lỗi mà AI vừa làm.

Ba pattern thật để tham khảo. Bạn không cần hiểu project này, chỉ cần xem file ghi gì:

| Pattern | Điều file ghi rõ |
|---|---|
| [browse-and-search.md](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/urban-farming/work/prototype/patterns/browse-and-search.md) | Dùng ô search và nút filter nào, gọi đúng tên component |
| [cart-editing.md](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/urban-farming/work/prototype/e2e-high-level-flow/urban-farm/patterns/cart-editing.md) | Đổi số lượng và xoá món là hai việc khác nhau |
| [payment-and-place-order.md](https://github.com/vannguyen2910/ai-design-workflow-template/blob/main/project/urban-farming/work/prototype/e2e-high-level-flow/urban-farm/patterns/payment-and-place-order.md) | Thiếu thông tin thì chưa đặt hàng, lỗi hiện ngay dưới ô còn trống |

### 4.5 AI làm khác design system thì giữ hay bỏ

AI tự thêm một kiểu card trông đẹp hơn card team đang dùng. Chỉ để test ý tưởng thì có thể giữ. Developer sẽ dùng tiếp thì nên bỏ, hoặc thêm card đó vào design system trước. Quyết định xong thì ghi vào file rules.

### 4.6 Design system sẵn sàng khi nào

- **Enough components:** nút, card, ô nhập nào trên key screens cũng đã có.
- **Real content:** đã thử với tên dài, số thật và trường hợp thiếu ảnh.
- **All states:** có đủ lúc trống, đang tải và báo lỗi. Bản thiết kế thường thiếu ba trường hợp này.
- **One place to look:** một trang xem được mọi token và component.

---

## Xem trước Lesson 10

Cuối buổi, demo gửi lại đúng yêu cầu ở mục 1.1, lần này AI đã có design system và rules. Ba màn có nội dung khác nhau nhưng dùng chung component và layout. Lớp chỉ xem, chưa cần làm theo.

Ở Lesson 10, bạn đưa design system, key screens và flow cho AI để build prototype.

## Bài tập về nhà

Build design system cho project của bạn, xong trước Lesson 10. Chưa cần dựng màn hình nào. Chi tiết từng bước nằm trong [bài practice](ai-prototyping-practice.md).

Làm tất cả trong cùng một folder, vì prompt sau cần đọc file của bước trước. Giữ folder này lại, Lesson 10 chúng ta build prototype ngay trong đó. Folder mẫu để tải về: [workspace template](https://github.com/vannguyen2910/ai-design-workflow-template).

Design system của công ty có thể là thông tin mật. Nếu không chắc, dùng bản của giảng viên.

## Lưu ý về bằng chứng

- Phần lớn số liệu trong bài đến từ thử nghiệm nhỏ hoặc do chính công ty công bố. Chúng cho thấy hướng nên làm, chưa đủ để dự đoán kết quả cho project của bạn.
- Thứ tự chọn design system, dựng token, dựng component rồi viết rules là phương pháp của khoá. Chưa có nghiên cứu nào đo hiệu quả của thứ tự này.
- Các prompt trong bài chưa được chạy thử nguyên văn với lớp `[to confirm]`.

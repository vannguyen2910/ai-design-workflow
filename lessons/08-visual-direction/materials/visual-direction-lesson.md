---
title: "Visual Direction"
summary: "Chọn visual direction bằng moodboard, rồi dựng key screens từ concept sketch."
subtitle: "Choose a visual direction with a moodboard, then build key screens from your concept sketch"
type: lesson
program: ai-design-workflow
tags: [develop, moodboard, visual-direction, key-screens]
level: intermediate
duration: "90 min"
date: 2026-12-13
draft: true
previous-session: "Explore Ideas"
next-session: "AI Prototyping"
---
Buổi này đầu giờ chữa bài về nhà của [Lesson 7](../../07-explore-ideas/materials/explore-ideas-lesson.md). Sau đó bạn học cách chọn visual direction bằng moodboard và dựng key screens (mục 1), rồi làm moodboard và visual direction trên lớp ([bài practice](visual-direction-practice.md)). Key screens là bài tập về nhà.

> **AI soạn nháp. Bạn kiểm tra. Bạn quyết định.** Bạn chọn reference trước, AI mở rộng sau. Mỗi bước dùng output của bước trước làm input.

## Nội dung buổi học

1. Moodboard, visual direction và key screens

## Sau buổi học, bạn có thể

1. Dựng moodboard từ reference bạn chọn, viết visual direction, và dùng AI mở rộng sau khi bạn đã có board của mình
2. Dựng 5 đến 7 key screens từ concept sketch cộng visual direction, bằng Figma hoặc bằng AI

---

## 1. Visual concept ideation

Concept sketch cho biết ý tưởng là gì. Chưa ai biết nó trông ra sao. Buổi này thêm bước nằm giữa sketch và prototype: chọn visual direction bằng moodboard, rồi dựng key screens từ concept sketch. Mỗi bước dùng output của bước trước làm input:

| # | Bước | Bạn đưa vào (input) | Bạn có sau bước (output) |
|---|---|---|---|
| 1 | Solution | Map của Lesson 5 | Map có solution |
| 2 | User flow, process map | Map có solution, flow narrative đã kiểm | Flow |
| 3 | Concept sketch | Một khoảnh khắc trong flow | Sketch có nhãn |
| 4 | Moodboard | Sketch, flow, 4 đến 5 từ mood | Board kèm lý do cho từng hình |
| 5 | Visual direction | Board kèm lý do | Một trang visual direction, kèm khối "Carry to Lesson 9" |
| 6 | Key screens | **Bộ input**: sketch có nhãn, đoạn flow tương ứng, trang visual direction | 5 đến 7 màn hình tĩnh |

Không bước nào chạy một mình. Ở bước 6, ba thứ trong bộ input được đưa vào cùng một lần, cho AI hoặc cho chính bạn khi dựng trong Figma. Output của buổi này là input của Lesson 9: key screens là các concept page để dựng One View, và visual direction là hạt giống của token. Chúng chưa phải design system; design system dựng ở Lesson 9. Trên lớp bạn làm moodboard và visual direction; key screens là bài tập về nhà.

| | |
|---|---|
| **What** | Chọn hướng nhìn (visual direction) cho concept bằng moodboard, rồi dựng key screens theo hướng đó |
| **Why** | Cả nhóm thống nhất cảm giác của sản phẩm trước khi dựng màn hình, và key screens bám đúng concept thay vì để AI hay mẫu có sẵn quyết định |
| **When** | Sau khi có concept sketch, trước prototype và design system |
| **How with AI** | Bạn chọn reference và viết từ mood trước; AI thêm biến thể, mood ngược lại, hoặc dựng key screens từ concept sketch của bạn |
| **AI không làm** | Chọn visual direction thay bạn, hoặc nghĩ concept thay bạn |

### 1.1 Moodboard: chọn hướng nhìn

Mood board là collage ảnh, khung video, pattern hoặc chữ, cho thấy một cảm giác trong cái nhìn đầu tiên. Nó dùng sớm khi làm sản phẩm mới hoặc khi đổi lớn một sản phẩm cũ, và chỉ nói về hình ảnh, không nói về tính năng (NN/g, Lillian Yang, 2023). Quy trình sáu bước của NN/g: xem tài liệu đã có, chọn công cụ, chọn mood, thu thập hình, sắp xếp, chia sẻ. NN/g khuyên chọn 4 đến 5 từ chỉ mood và làm nhiều board để thử nhiều mood. Với nhóm làm từ xa, board số hoá hợp hơn board vật lý.

Reference lấy từ nhiều nguồn: Pinterest để khám phá phong cách, Dribbble và Behance để xem tác phẩm kèm bối cảnh, Mobbin hoặc các thư viện giao diện để xem cách người ta làm màn hình thật (nguồn là các bài hướng dẫn của người làm nghề, chưa phải nghiên cứu). Mỗi hình đưa vào board kèm một dòng ghi vì sao bạn chọn, và ghi nguồn. Chọn từ ít nhất hai nguồn để board không chỉ phản ánh một phong cách.

*Ví dụ trong Urban Farming (bản nháp, demo chưa chốt `[to confirm]`):* concept The Seasonal Pack. Bốn từ mood: tươi, êm, địa phương, ấm. Board gồm ảnh rau theo mùa từ Pinterest, hai giao diện mua theo gói từ Dribbble, một bảng màu đất. Mỗi hình có một dòng lý do, ví dụ "viền bo tròn cho cảm giác thân thiện".

**Prompt mẫu: từ mood.** Dùng khi bạn đã chọn từ mood và muốn kiểm xem chúng có mâu thuẫn nhau không, trước khi tìm hình:

```
I am designing [product, one line] for [who]. My concept sketch shows [one line].
Here are my mood words: [4 to 5 words].
Do not suggest images yet. For each word, tell me what it looks like in colour, shape and type, and tell me if any two words pull in different directions.
Ask me up to 3 questions before you continue.
```

Bạn kiểm: mô tả AI đưa ra có khớp điều bạn hình dung không; từ nào bị AI hiểu khác thì đổi từ. Không dùng được công cụ AI thì tự viết mỗi từ một dòng: màu, hình khối, kiểu chữ.

Hai board mẫu của Tubik, một [style board](../assets/moodboard-tubik-style-1.webp) và một [UI board](../assets/moodboard-tubik-ui-2.webp), dùng để thấy board truyền thống trông ra sao. Cách bạn sắp xếp board (một hình chủ đạo ở giữa, nhóm hình theo từ mood) là việc của bạn, không có mẫu duy nhất.

### 1.2 AI mở rộng sau khi bạn đã chọn

Nghiên cứu CHI 2024 (60 người, đã nêu ở Lesson 7): nhóm dùng AI tạo ảnh bám vào ví dụ đầu nhiều hơn, ra ít ý hơn và ít đa dạng hơn. Một nghiên cứu khác về board cảm hứng (Ranscombe và cộng sự, Design Society 2024) cho thấy board do AI tạo ảnh ra nhiều hình nhưng đa dạng hạn chế so với cách truyền thống, và AI hợp với nội suy ý tưởng hơn ngoại suy. Cả hai là tín hiệu từ nghiên cứu nhỏ, chưa phải kết luận chung `[to confirm]` (chưa đọc hết bài thứ hai).

**Suy luận của chương trình:** vì vậy bạn có board và từ mood của mình trước, rồi mới dùng AI để thêm. Ba cách nhờ AI, theo thứ tự nên thử:

| Cách | Bạn đưa gì | Bạn nhận gì |
|---|---|---|
| Biến thể | Một hình trong board và lý do chọn | Vài biến thể giữ nguyên mood |
| Mood ngược lại | Bốn từ mood của bạn | Hướng nhìn đi ngược lại, để bạn thấy mình đang loại bỏ gì |
| Gom pattern | Cả board | Những điểm chung (màu, bố cục, nhịp) và hình nào lạc mood |

Bạn quyết định giữ hay bỏ, và ghi lý do. Hình AI đề xuất chỉ vào board khi bạn gắn được với một từ mood.

**Prompt mẫu: mở rộng board.** Dùng sau khi board của bạn đã có hình và lý do:

```
Here is my moodboard [attach images] and my one-line reason for each [paste].
1. Variants: describe three variants of image [n] that keep the same mood.
2. Opposite: describe a board for the opposite of my words, so I can see what I am leaving out.
3. Patterns: what do my images share (colour, layout, rhythm), and which image does not fit my words?
Do not add images to my board. I decide what to keep.
```

Bạn kiểm: mỗi biến thể có gắn được với một từ mood không; mood ngược lại cho bạn thấy điều gì mình đang loại. Công cụ AI không đọc được ảnh thì dán mô tả mỗi hình thay cho ảnh.

### 1.3 Visual direction

Visual direction là một trang ghi lại điều board đã chốt: bốn đến năm từ mood, bảng màu, kiểu chữ, phong cách hình (bo góc, đổ bóng, mật độ), và lý do cho từng lựa chọn. Đủ để người khác dựng màn hình theo mà không phải hỏi lại. Đây là input của key screens và là một phần input của design system ở Lesson 9.

**Carry to Lesson 9.** Cuối trang visual direction thêm một khối ba dòng, để Lesson 9 dùng lại mà không phải làm lại:

- **Token hạt giống:** màu theo vai trò (primary, background, text, accent), hai kiểu chữ (heading, body), bo góc, mật độ.
- **Thành phần lặp lại** bạn thấy trên các key screens: ít nhất nút, thẻ, ô nhập.
- **Open kit gần nhất** nếu bạn chưa có design system trong Figma (xem Lesson 9, mục 3.2).

Đây mới là hạt giống, chưa phải design system: chưa có component kèm trạng thái, chưa có template.

**Prompt mẫu: viết visual direction.**

```
Here is my moodboard [attach], my mood words [paste] and my reasons [paste].
Write a one-page visual direction: mood words, colour palette with roles (primary, background, text, accent), two type styles (heading, body), shape (corner radius, shadow, density), and one line of why for each choice.
Use only what you can see on my board. If something is missing, ask me.
End with a list of the parts that repeat (buttons, cards, inputs) and the closest open design kit, so I can carry them to the next lesson.
```

Bạn kiểm: mỗi lựa chọn có gắn về một hình trên board không; chỗ AI tự thêm mà board không có thì xoá. Đường dự phòng: tự viết trang này, rồi nhờ AI chỉ kiểm chỗ thiếu.

### 1.4 Key screens từ concept sketch

Key screens là năm đến bảy màn hình tĩnh cho các khoảnh khắc chính trong concept sketch. Chưa phải prototype bấm được, chưa phải design system.

**Bộ input và output giống nhau cho cả hai cách.** Bước này không chạy một mình: thiếu một trong ba thứ dưới thì quay lại bước trước làm cho xong.

- Input (đưa vào cùng một lần): concept sketch có nhãn (từ bài tập về nhà Lesson 7), đoạn flow narrative tương ứng, trang visual direction.
- Output: 5 đến 7 màn hình tĩnh, mỗi màn ghi nó thuộc bước nào của flow và dùng điểm nào của visual direction.

**Cách một, dựng trong Figma** (hợp với bạn làm thiết kế): bạn dựng từ sketch, áp màu, chữ và phong cách từ visual direction. Ví dụ Urban Farming: màn chọn gói theo mùa, màu đất, bo tròn, đúng như trang visual direction.

**Cách hai, đưa vào AI** (hợp với bạn làm sản phẩm hoặc muốn dựng nhanh): đưa concept sketch, visual direction và đoạn flow narrative tương ứng, và yêu cầu AI hỏi lại chỗ chưa rõ trước khi dựng. Bạn kiểm từng màn với sketch: có đúng khoảnh khắc không, có nhãn nào bị bỏ, có theo visual direction không.

**Prompt mẫu: key screens.**

```
Here is my concept sketch with labels [attach], the flow rows for these steps [paste] and my visual direction [paste].
Before you build, ask me what is unclear.
Then build [5 to 7] static screens as web pages I can open, one per key moment in the flow.
For each screen, say which step of the flow it comes from and which part of the direction it uses.
Do not add features that are not on my sketch.
```

Đường dự phòng: dựng trong Figma từ cùng bộ input. Công cụ AI không đọc được ảnh sketch thì viết ra mỗi nhãn một dòng và dán vào.

Bằng chứng cho bước này còn mỏng. Một nghiên cứu so sánh vẽ phác với vẽ ngữ nghĩa để ra mockup (Politecnico di Torino, 13 người) cho kết quả: vẽ phác trực quan và biểu đạt hơn, còn vẽ ngữ nghĩa cho chất lượng và độ trung thực cao hơn `[to confirm]` (chưa đọc bài). Sketch2Code (đã nêu ở Lesson 7) cho thấy mô hình vẫn đọc layout từ sketch thô chưa chính xác. Từ đó chương trình suy ra (không phải kết quả của bài): sketch có nhãn, ghi chú ý đồ và visual direction cộng bước cho AI hỏi lại sẽ cho key screens ổn hơn sketch trơn. Chưa có nghiên cứu nào đo đúng quy trình này.

Khi lấy cảm hứng, bạn học vì sao một hình hợp mood rồi đổi ít nhất hai yếu tố, thay vì chép lại, và ghi nguồn reference vào board.

**Bài tập về nhà:** 5 đến 7 key screens từ concept sketch ở Lesson 7 và trang visual direction bạn làm trên lớp (bằng Figma hoặc bằng AI, bạn chọn). Mỗi key screen ghi input bạn đã dùng.

**Recap cuối mục (slide Recap trên deck).** Bạn chọn trước, AI mở rộng sau; một trang visual direction có lý do cho từng lựa chọn; một bộ input (sketch có nhãn, đoạn flow, visual direction) ra 5 đến 7 màn. Dừng ở đây để hỏi thêm trước Q&A.

---

## 2. Common mistakes

| Sai lầm | Biểu hiện | Cách sửa |
|---|---|---|
| Moodboard toàn hình đẹp, không có từ mood | Không ai nói được vì sao chọn hình | Viết 4 đến 5 từ mood trước, mỗi hình có một dòng lý do |
| Để AI dựng board hoặc key screens trước | Hình đầu tiên của AI thành hướng nhìn | Bạn chọn reference và viết visual direction trước, AI thêm biến thể sau |
| Key screens không theo concept sketch | Màn hình đẹp nhưng sai khoảnh khắc hoặc thiếu nhãn | Đối chiếu từng màn với sketch và visual direction |

---

## Giới hạn của bài học

- Buổi về moodboard và key screens được thiết kế lại ngày 2026-12-12, chưa dạy thử. Thời lượng từng phần là ước tính `[to confirm]`.
- Bằng chứng về moodboard với AI dựa trên NN/g và vài nghiên cứu nhỏ (research ghi ở docs/research/reference/2026-12-12-visual-concept-ideation-with-ai.md); chưa có nghiên cứu nào đo đúng quy trình sketch cộng moodboard để ra key screens, phần đó là suy luận của chương trình. Dự án demo (Urban Farming hay project học viên) chưa chốt `[to confirm]`.

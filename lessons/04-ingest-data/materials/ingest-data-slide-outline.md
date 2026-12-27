---
title: "Ingest Data & AI Principles"
lesson_file: "ingest-data-lesson.md"
level: ""
slide_count: 32
duration: "90 min (chia thời gian [to confirm])"
status: draft
built_deck: "https://claude.ai/artifact/Av9UQW5vPqNd7BPg2ohNy4"
last_synced: 2026-12-27

---

## Slides

---

### COVER
- Kicker: 2026 · UX Level Up
- Title: Understand your users
- On-slide:
  - Discover
  - Turn interviews into clean data, then set the standard AI checks against.
  - Ảnh: Two people sitting across a round table, one of them telling a story
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes: (không có)
- 🎨 Visual hint: Cover layout, cố định, cùng ảnh bìa Lesson 3.

---

## 1. Opening

---

### NUMBERED · Agenda
- Kicker: Roadmap
- Title: What we’ll cover\n*today*
- On-slide:
  - 01 · Ingest data
  - 02 · Principles for AI
  - 03 · Practice
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đầu giờ chúng ta chữa bài về nhà của Lesson 3. Sau đó buổi học gồm ba phần.
  - 1. Ingest data
    - Đi từ recording đến transcript sạch: ẩn danh trên máy trước, nhờ AI làm sạch sau, rồi chạy chương trình kiểm tra.
  - 2. Principles for AI
    - AI sẽ đối chiếu theo chuẩn nào, ai viết chuẩn đó và viết lúc nào.
  - 3. Practice
    - Bạn làm sạch transcript của chính mình ngay trên lớp.
- 🎨 Visual hint: TYPOGRAPHIC. Numbered.

---

## 3. Ingest data

---

### SECTION DIVIDER · Ingest data
- Num: 01
- Kicker: Part one
- Title: Ingest\n*data*
- On-slide:
  - Sub: From recording to a cleaned-up transcript
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta sang phần Ingest data, đi từ recording đến transcript sạch.
  - Phần này gồm bốn việc theo đúng thứ tự: phiên âm, ẩn danh trên máy, AI làm sạch, rồi kiểm tra bằng chương trình.
  - Đầu ra là một file transcript sạch cho mỗi buổi phỏng vấn, có mã và số lượt. Còn việc viết evidence note và rút insight từ các file này thuộc về Lesson 5.
  - Đây cũng là lần đầu chúng ta áp dụng quy tắc ở Lesson 1: bản gốc không bị sửa, mỗi nguồn một mã, và lời người nói được giữ nguyên văn.

  > bạn đang có sẵn transcript hoặc tài liệu nào để ingest?

  > Mọi người đã nghe chữ ingest data chưa?

  > Theo bạn, vì sao không đưa thẳng bản phiên âm thô cho AI phân tích?
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### PROCESS · Four ingest steps
- Kicker: Ingest data
- Title: Four steps, in order
- On-slide:
  - Recording (Approved tool): The original with real names
  - Anonymize (AI and you): The P1, P2 version, not yet through AI
  - Clean up (AI): The clean version with turn numbers
  - Review (Script): List of passes and fails
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Giờ xem bốn việc này đi theo thứ tự nào, và vì sao lại theo thứ tự đó.
  - 1. Recording (approved tool)
    - Phiên âm bằng công cụ phiên âm mà công ty cho phép.
    - Kết quả là bản gốc có tên thật, nằm ngoài vùng AI đọc.
  - 2. Anonymize (AI and you)
    - Chúng ta tự làm trên máy bằng find and replace rồi đọc lại.
    - Kết quả là bản P1, P2 chưa qua AI.
  - 3. Clean up (AI)
    - AI bỏ chữ đệm đã khai báo, sửa dấu câu, tách lượt và đánh số.
    - Kết quả là bản sạch.
    - AI chỉ thấy dữ liệu từ bước 3, và chỉ thấy bản đã ẩn danh. Bản gốc có tên thật luôn nằm ngoài vùng AI đọc.
  - 4. Review (script)
    - Chương trình so bản sạch với bản đã ẩn danh và ra danh sách pass và fail.
  - Vì sao ẩn danh phải đứng trước? Như đã nói ở phần dữ liệu, chúng ta không nhờ AI ẩn danh giúp, vì làm vậy là AI đã đọc dữ liệu gốc rồi. Nếu công ty chúng ta có công cụ được duyệt để xử lý dữ liệu chưa ẩn danh, chúng ta theo quy định công ty, còn mặc định của khoá là ẩn danh trên máy trước.
  - Vì sao cần bước kiểm tra? Làm sạch là việc nhỏ nên chúng ta dễ bỏ qua phần kiểm tra. Nhưng nếu AI gọt một câu cho gọn, lời người nói đã bị đổi trước khi chúng ta trích nó ở Lesson 3.

  > trong quy trình hiện tại, chúng ta đưa recording hoặc transcript cho AI ở bước nào, và lúc đó đã ẩn danh chưa?
  - Sau buổi này bạn làm sạch transcript của buổi phỏng vấn. Bạn chưa có transcript thì tập trên transcript mẫu của khoá.
- 🎨 Visual hint: SCHEMATIC. Bốn card nối nhau bằng mũi tên, mỗi card một hình line-art, canh giữa theo chiều dọc.

---

### COMPARE · What AI may change
- Kicker: Ingest data
- Title: What AI may and may not change
- On-slide:
  - May change: remove filler words declared in advance (um, uh and the Vietnamese equivalents); fix punctuation and capitals; split into turns, with speaker and turn number
  - Must not change: add, remove or swap any other word; merge or cut ideas, or rephrase a sentence to tidy it; anything possibly misheard: mark it [?], we replay the recording and decide
  - Potential skill: package these two rules as a transcript clean-up skill; write it once, use it for every interview
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Giờ xem trong transcript, AI được đổi gì và không được đổi gì.
  - 1. May change
    - AI chỉ đổi chữ đệm mà chúng ta khai báo trước, dấu câu, chữ hoa, cách tách lượt và số lượt.
  - 2. Must not change
    - Mọi chữ khác đều giữ nguyên.
    - Gộp hai ý, cắt bớt cho gọn hay sửa ngữ pháp của lời nói đều là đổi dữ liệu.
    - Ví dụ, người tham gia nói “Tôi không nghĩ là lúc đó tôi có đang ngồi ở bàn làm việc hay không”. Nếu AI “làm cho gọn” thành “Tôi không nghĩ tới việc ngồi ở bàn làm việc” thì câu đó đã khác lời họ nói. Lesson 3 trích quote từ chính bản sạch này, nên khi đó quote không còn nguyên văn.
    - Công cụ phiên âm có thể nghe nhầm tên riêng, từ chuyên ngành hoặc từ tiếng Anh xen trong câu tiếng Việt. Gặp những chỗ đó, AI không tự sửa mà đánh dấu [?]. Chúng ta nghe lại recording, sửa ở bản đã ẩn danh trước, rồi sửa đúng chỗ đó ở bản sạch.
    - Làm sạch cũng không có nghĩa là gắn label và summarise. Những step đó chúng ta sẽ làm ở bước Synthesis insight
  - 3. Potential skill
    - Làm sạch lặp lại ở mọi buổi phỏng vấn, nên hợp để gói thành skill.

  > trong transcript của chúng ta, câu nào AI dễ muốn gọt nhất?
- 🎨 Visual hint: TWO CARDS. Hai line-art feature card Được đổi và Không được đổi, cùng nền trắng, hình line-art đen, bullet bên dưới; một dòng potential skill dưới tiêu đề.

---

### IMAGE · A real transcript, raw and cleaned
- Kicker: Example
- Title: A real transcript, *raw* and cleaned
- On-slide:
  - Trái: ảnh file .vtt gốc từ một recording (`../../03-discover-the-problem/assets/real-transcript-raw-vtt.png`), nhãn “Raw: auto-generated .vtt from a recording”
  - Phải: ảnh bản đã chỉnh của cùng buổi, tên mentee được che (`../../03-discover-the-problem/assets/real-transcript-clean.png`), nhãn “Cleaned version (names hidden)”
- Ví dụ: có (hình; xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là một transcript thật, từ một buổi recording, trước và sau khi chỉnh. Tên mentee trong ảnh bên phải đã được che.
  - 1. Raw: auto-generated .vtt
    - Đây là file xuất thẳng từ công cụ phiên âm. Mỗi đoạn có số cue, timestamp và một khối chữ.
    - Chữ nghe nhầm hiện ngay ở đây, ví dụ “sortting” hay “migation” bị gạch chân đỏ, và tên riêng hay thuật ngữ tiếng Anh xen trong câu tiếng Việt là chỗ hay sai nhất. Những chỗ như vậy là lý do chúng ta đánh dấu [?] và nghe lại recording, không tự đoán.
  - 2. Cleaned: dễ đọc hơn
    - Bên phải dễ đọc hơn nhiều: chia theo phần, bỏ số cue, timestamp gọn lại.
    - Nhưng bản này đã được chỉnh nhiều hơn mức quy tắc của chúng ta cho phép. Câu được gộp và diễn đạt lại, nên nếu trích quote từ đây thì không còn nguyên lời người nói.
  - Quy tắc của chúng ta hẹp hơn: AI chỉ bỏ chữ đệm đã khai báo, sửa dấu câu, tách lượt và đánh số. Mọi chữ khác giữ nguyên, và tên người đã được ẩn danh thành P1, P2 trước khi AI chạm vào. Trong ảnh này chúng ta phải che tên bằng tay, vì bản gốc chưa ẩn danh.

  > nếu bạn trích một câu từ bản bên phải, câu đó có còn là lời người nói không?
- 🎨 Visual hint: IMAGE. Hai ảnh chụp đặt cạnh nhau, mỗi click hiện một ảnh.

---

### SPLIT · Skill to clean a transcript
- Kicker: Ingest data
- Title: A skill for cleaning a *transcript*
- On-slide:
  - Trái: ảnh skill vietnamese-transcript-cleaner (ducpt, MIT), chú thích “Example skill: vietnamese-transcript-cleaner (ducpt, MIT).”
  - Steps in order: normalize the file first, then clean the language paragraph by paragraph.
  - [?] instead of fixing: unclear spots are marked, not guessed. We replay the recording.
  - A script for the mechanical part: a bundled script merges the cues, so AI only handles the language.
  - Ours adds a closed filler list and numbered turns. Run it on one transcript, run the check program, then ask your AI assistant to **create a skill**.
- Ví dụ: có (ảnh skill mẫu của tác giả khác)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta đã biết AI được chạm vào những gì. Giờ xem một skill làm sạch transcript trông như thế nào, để chúng ta biết một prompt đã được đóng gói gồm những phần gì.
  - 1. Skill mẫu
    - Ảnh bên trái là skill vietnamese-transcript-cleaner của một tác giả khác (giấy phép MIT), dùng làm ví dụ để xem cấu trúc. Chúng ta không dùng nguyên bản này cho dữ liệu của mình.
    - Phần đầu có tên, mô tả khi nào dùng, giấy phép. Phần thân chia thành các bước.
  - 2. Steps in order
    - Bước 1 là chuẩn hoá file, bước 2 là làm sạch ngôn ngữ từng đoạn: thêm dấu khi chắc nghĩa, thêm dấu câu, bỏ chữ đệm không mang nghĩa.
  - 3. [?] instead of fixing
    - Chỗ thật sự không rõ thì skill đánh dấu [?] thay vì đoán. Đây cũng là nguyên tắc của chúng ta: nghi nghe sai thì đánh dấu rồi nghe lại recording.
  - 4. A script for the mechanical part
    - Skill có kèm một script để gộp các dòng phụ đề thành đoạn. Phần máy làm được thì để script làm, AI chỉ lo phần ngôn ngữ.
  - Skill của chúng ta còn cần thêm hai thứ mà bản mẫu chưa có: danh sách chữ đệm đóng, để AI chỉ bỏ đúng những chữ trong đó, và mỗi lượt nằm trên một dòng có số, vì Lesson 3 trích quote bằng mã transcript và số lượt.
  - Chúng ta chạy trước rồi mới đóng gói: chạy trên một transcript, chạy chương trình kiểm tra, sửa cho tới khi không còn lượt không đạt, rồi mới nhờ công cụ AI tạo thành skill. Nếu công cụ không có skill, chúng ta lưu prompt thành file để dán lại.

  > danh sách chữ đệm của chúng ta gồm những chữ nào, cả tiếng Việt và tiếng Anh?
- 🎨 Visual hint: SPLIT. Trái: ảnh skill mẫu; phải: ba ý hiện theo click; một câu chốt bên dưới.

---

### RECAP · Ingest data
- Kicker: Recap · Ingest data
- Title: Four steps\n*in order*
- On-slide:
  - Record, hide names on your machine, AI cleans up, a program checks the result.
  - AI may only remove declared fillers, fix punctuation and split turns. Anything unclear is marked [?].
  - Run it once and check it, then package the cleaning as a skill to reuse.
  - Khung dưới (tím nhạt): Your turn · type it in chat · Which of the four steps do you skip today?
- Ví dụ: None.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng ở đây trước khi sang phần Principles for AI. Phần Ingest data có ba ý.
  - 1. Bốn việc theo thứ tự: ghi lại, ẩn danh trên máy, AI làm sạch, rồi chương trình kiểm tra.
  - 2. AI chỉ được bỏ chữ đệm đã khai báo, sửa dấu câu và tách lượt. Chỗ nào nghe không rõ thì đánh dấu [?] rồi nghe lại recording.
  - 3. Chạy một lần và kiểm tra xong thì chúng ta mới đóng gói bước làm sạch thành skill để dùng lại.
  - Chỗ này dành cho câu hỏi của bạn. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > trong bốn bước này, bước nào hiện giờ bạn hay bỏ qua?
- 🎨 Visual hint: LIST. Nền trắng. Ba hàng khung viền ink, mỗi hàng một icon line-art bên trái, hiện mỗi click một hàng; khung Your turn tô tím nhạt ở dưới hiện cuối.

---

## 6. Hub, Q&A, homework and close

---

## 4. Principles for AI

---

### MILESTONE · Discussion: Ai quyết định
- Title: Who decides?
- On-slide:
  - Sub: At your company, when two people pick two different directions, who decides, and on what basis?
- Kiểu thảo luận: So với thực tế
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi sang phần Principles, chúng ta nghe vài bạn kể. Designer, PM hay dev đều có chuyện để kể. Bạn nào muốn nói thì bật mic hoặc gõ vào chat.
  - Câu trả lời hay gặp:
    - Người có chức cao nhất quyết.
    - Ai thuyết phục hơn thì thắng.
    - Xem data, hoặc chạy A/B test.
    - Không ai quyết, chuyện cứ kéo dài.
  - Nếu lớp còn hứng, hỏi tiếp: lần đó, nếu team có sẵn một câu chuẩn mà ai cũng đã đồng ý, chuyện có xong nhanh hơn không?
  - Câu chuẩn đó chính là principle. Con người còn cần nó để chọn, thì AI càng cần, vì AI không biết team ưu tiên điều gì. Đó là phần tiếp theo: Principles cho AI.

  > ở công ty bạn, khi hai người chọn hai hướng khác nhau, ai quyết định và dựa vào đâu?
- 🎨 Visual hint: Nền tím như slide Activity; line-art trắng hai người đang trò chuyện, hai bong bóng có ký hiệu theo nội dung; tiêu đề lớn và một câu căn giữa.

---

### PRACTICE · Clean your transcript
- Kicker: Practice · In class
- Title: Clean your *transcript*
- On-slide:
  - 01 · Anonymise on your machine: Swap names and personal details before AI sees the file.
  - 02 · Clean it with AI: Follow the cleaning rules. Keep the transcript code and turn numbers.
  - 03 · Check it against the original: Compare turn by turn. Fix what fails, then check again.
  - Where we work: Your raw transcript and your project folder
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Bây giờ bạn làm sạch transcript của chính bạn ngay trên lớp.
  - 1. Anonymise on your machine
    - Bạn thay tên và thông tin cá nhân trên máy trước, ví dụ thành P1 và P2. AI chỉ được thấy bản đã ẩn danh.
  - 2. Clean it with AI
    - Bạn nhờ AI làm sạch theo đúng quy tắc vừa học, và giữ mã transcript cùng số lượt.
  - 3. Check it against the original
    - Bạn chạy chương trình kiểm tra, hoặc so từng lượt với bản đã ẩn danh. Lượt nào không đạt thì sửa rồi kiểm lại.
    - Chưa có transcript của bạn thì dùng transcript mẫu của khoá.

  > AI đã đổi chỗ nào mà đáng ra phải giữ nguyên?
- 🎨 Visual hint: CARDS. Ba card line-art cùng cấp, số tím, tiêu đề đậm, mô tả xám; hiện theo click.

---

### IMAGE · Practice demo video
- Title: (không có, video tràn slide)
- On-slide:
  - Video demo phủ kín slide, phát khi click, có tiếng (`../demo/practice-1-shared-repo/`)
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes: Không có trên deck.
- 🎨 Visual hint: Video toàn màn hình.

---

### SECTION DIVIDER · Principles for AI
- Num: 02
- Kicker: Part two
- Title: Principles for AI
- On-slide:
  - Sub: Set the standard before AI runs
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Principle ở đây khác với các AI rules mà mình đã set up ở
  - Muốn kiểm tra được AI, chúng ta cần một chuẩn để đối chiếu.
  - Phần này trả lời ba câu: chuẩn đó là gì, ai viết, và viết lúc nào.

  > Mọi người đã nghe tới design principles chưa?

  > Theo bạn, principles cho AI dùng để làm gì?

  > Team bạn đang dựa vào chuẩn nào để nói một output là đạt, ví dụ?
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### IMAGE · AI responsibility
- Kicker: AI responsibility
- Title: AI helps us make more. *We’re still responsible for what we ship.*
- On-slide:
  - Ảnh nền: A yellow measuring tape stretched across a pale wall (`../../03-discover-the-problem/assets/ai-responsibility-measure.jpg`)
  - Cuối slide: Inspired by Dan Saffer, UX Planet
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi vào principles của sản phẩm, có một điều áp dụng cho chính cách chúng ta dùng AI.
  - AI giúp chúng ta làm được nhiều việc hơn, nhưng sản phẩm đến tay người dùng vẫn là trách nhiệm của team.
  - Ý này lấy cảm hứng từ bài của Dan Saffer trên UX Planet về nguyên tắc dùng AI trong design.
  - Điều này chúng ta sẽ có được một kim chỉ nam cho mọi cái decision về product cả mình
- 🎨 Visual hint: IMAGE. Ảnh thước dây phủ kín slide, chữ nằm ở khoảng trống phía trên bên trái.

---

### NUMBERED · AI principles
- Kicker: Definition
- Title: What are *AI principles?*
- On-slide:
  - What: Rules for choosing when every direction sounds reasonable. Specific to the product we’re designing; each one can be checked with a yes or no question; few, and ordered by priority
  - Why: AI and people check against one standard. Not gut feel or each person’s own knowledge; “Simple and easy to use” fits every product, so it picks nothing; e.g. changing your mind should be easier than committing
  - When: Before AI runs any step. Saved as a markdown file AI can work from; about 3 to 5 for one case; they settle which wins when two directions clash
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - 1. WHAT
    - Principle là quy tắc giúp chúng ta chọn khi mọi direction đều hợp lý, và nó chỉ đúng với sản phẩm này.
    - Ví dụ như chúng ta muốn product của chúng ta “Đơn giản và dễ dùng” đúng với gần như mọi sản phẩm nên không giúp chúng ta trong việc make decision
  - 2. WHY
    - AI và chúng ta cùng đối chiếu theo một chuẩn mà chúng ta và team setup
    - Thay vì dựa vào cảm giác hay kiến thức riêng của mỗi người.
  - 3. WHEN
    - Chúng ta viết trước khi AI chạy bất kỳ bước nào, rồi lưu thành file markdown để AI dựa vào.
    - Một principle tốt có ba đặc điểm:
    - Nó cụ thể, tức là kiểm tra được bằng một câu hỏi có hoặc không.
    - Nó có thứ tự ưu tiên, nói rõ cái nào thắng khi có nhiều ý kiến trái chiều.
    - Và số lượng ít: khoảng ba đến năm cái cho một case, tối đa bảy đến mười cái cho mỗi loại.
    - **Càng nhiều principles thì product và decision của chúng ta càng kém linh hoạt.**
    - Principle khác design system ở chỗ design system là thành phần và quy tắc hình thức, còn principle là cách chọn khi hai hướng đều nghe có lý
- 🎨 Visual hint: TYPOGRAPHIC. Ba cột What, Why, When, mỗi cột hai dòng; kicker Định nghĩa, tiêu đề có accent ở dòng 2.

---

### COMPARE · Principles first
- Kicker: Rules
- Title: Principles first,\n*then use AI to keep later research consistent*
- On-slide:
  - Trái, Without principles: run 1 gives ten findings, nine of them “make it clearer”; run 2 gives a completely different set; no one knows which set is right
  - Phải, With principles: every finding ties to a principle; run it again and the results are close; checking a finding takes a few dozen seconds
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Nếu chúng ta nhờ AI làm research mà chưa có principles thì chuyện gì xảy ra?
  - 1. Without principles
    - Thử hình dung chúng ta nhờ AI evaluate cùng một màn hình thanh toán hai lần, nhưng không đưa principle hay tiêu chuẩn thiết kế nào.
    - Lần đầu, AI đưa ra 10 findings, trong đó có 9 ý chỉ xoay quanh việc “làm cho rõ ràng hơn”.
    - Lần thứ hai, kết quả lại khác hẳn. Vậy chúng ta nên tin lần nào?
  - 2. With principles
    - Nếu đưa file principles.md trước, AI có một bộ tiêu chuẩn nhất quán để dựa vào, nên kết quả giữa các lần chạy gần nhau hơn.
    - Mỗi khi kiểm tra một finding, chúng ta hỏi: finding này đang vi phạm principle nào? Với feature mới thì hỏi feature đó thoả hay đi ngược các principles đã đặt.
    - Nếu không gắn được finding với principle nào, có thể đó chỉ là nhận xét chung chung, chưa đủ cơ sở để ưu tiên. Kiểm tra từng finding cũng nhanh hơn, vài chục giây thay vì vài phút đánh giá lại từ đầu.
    - Bộ principles này không chỉ dùng một lần. Team có thể dùng nó làm chuẩn tham chiếu cho các hoạt động research và đánh giá experience về sau.
- 🎨 Visual hint: DIAGRAM. Hai card cùng kiểu: màn hình đưa vào AI hai lần, không có principles thì hai kết quả lệch, có principles.md thì khớp; ba ý chữ bên dưới.

---

### COMPARE · Two kinds of standard
- Kicker: Framework
- Title: Standard for AI
- On-slide:
  - Design principles
  - Design rules specific to your product, written and agreed by you and your team
  - Example
  - Be open about your actions and decisions
  - Help me know what to expect and when
  - Business principles
  - Constraints and priorities the design must not break: mission, brand values, compliance, KPIs, guardrails.
  - Example
  - Re-use information we already have
  - Ask for what we need, when we need it
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Biết principle là gì rồi, giờ đến hai loại chuẩn mà chúng ta cho AI.
  - 1. Design principles
    - Là các principle riêng của sản phẩm, do chúng ta và team viết và thống nhất.
    - Trong đó có service principles: những gì sản phẩm hứa với người dùng về cách phục vụ họ. Hai ví dụ trên slide, “Be open about your actions and decisions” và “Help me know what to expect and when”, là hai service principle. Ở slide ví dụ sau, chúng ta sẽ thấy một file service-principles.md mẫu.
  - 2. Business principles
    - Là những ràng buộc và ưu tiên của business mà thiết kế không được vi phạm, như mission, brand value, compliance, KPI và guardrail.
    - Chúng ta lấy business principle từ high level business hoặc PRD, vision và mission của product.
    - Hai loại này đôi lúc conflict với nhau, ví dụ thanh toán đơn hàng dễ hơn thì tỷ lệ huỷ đơn có thể tăng. Ở những conflict như vậy, chúng ta cho AI chỉ ra, rồi chính chúng ta kiểm tra lại.
- 🎨 Visual hint: SCHEMATIC. Hai cột; cột trái trơn, cột phải nền ink với chữ trắng.

---

### NUMBERED · Design principles at large companies
- Kicker: Reference
- Title: Design principles at *large companies*
- On-slide:
  - 1 · Clear and simple: Apple “Clarity” · Google “Simplicity is powerful” · IBM “Carefully considered”
  - 2 · Focused: Apple “Deference to content” · Microsoft “Built for focus”
  - 3 · Consistent: Apple “Consistency” · IBM “Uniquely unified” · Airbnb “Unified”
  - 4 · Inclusive: Microsoft “One for all, all for one” · Airbnb “Universal” · Google “Design for the world”
  - 5 · Trustworthy: Google “Be worthy of people’s trust” · Atlassian “Build trust in every interaction”
- Ví dụ: có (xem on-slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta đã chia chuẩn thành design principles và business principles. Giờ xem các công ty lớn đã công bố những design principles nào, để có chỗ tham khảo khi tự viết.
  - Năm chủ đề lặp lại nhiều nhất nằm ở đây. Phần giải thích là cách hiểu của khoá, còn câu trong ngoặc kép là lời công ty công bố. Câu “Với AI” là cách khoá gắn principle vào output của AI, chưa phải kết quả đo.
  - 1. Clear and simple
    - Người dùng nhìn vào là hiểu màn hình này cho họ làm gì, không phải đọc những thứ thừa.
    - Với AI: làm tiêu chí để AI chỉ ra màn hình thừa chữ, thừa bước.
  - 2. Focused
    - Mỗi màn hình phục vụ một việc chính, và giao diện nhường chỗ cho nội dung.
    - Với AI: AI kiểm mỗi màn hình có một việc chính không và gợi ý bỏ phần phụ.
  - 3. Consistent
    - Cùng một hành động thì trông và hoạt động giống nhau ở mọi nơi, nên người dùng không phải học lại.
    - Với AI: AI so các màn hình với pattern đã có, đánh dấu chỗ cùng hành động mà làm khác nhau.
  - 4. Inclusive
    - Thiết kế dùng được cho nhiều người khác nhau, kể cả khi họ khác về khả năng, ngôn ngữ hay thiết bị.
    - Với AI: AI thêm các trường hợp ít gặp (ngôn ngữ, thiết bị, khả năng) khi soạn hoặc kiểm thiết kế.
  - 5. Trustworthy
    - Người dùng tin được rằng sản phẩm nói đúng, giữ an toàn dữ liệu và làm đúng điều đã hứa.
    - Với AI: AI chỉ ra chỗ nói quá, thiếu thông tin hoặc đòi dữ liệu không cần thiết.
  - Ở slide AI principles, chúng ta đã thấy “đơn giản và dễ dùng” đúng với gần như mọi sản phẩm nên không giúp chọn gì. Năm chủ đề này cũng vậy: nhiều công ty cùng có, nên chúng chỉ là điểm xuất phát. Principle của chúng ta phải cụ thể cho sản phẩm và có thứ tự ưu tiên, đủ để chọn giữa hai hướng đều hợp lý.
- 🎨 Visual hint: TYPOGRAPHIC. Năm hàng đánh số, mỗi hàng một nhóm và lời các công ty.

---

### NUMBERED · How large companies decide
- Kicker: Reference
- Title: How large companies *make decisions*
- On-slide:
  - 1 · Start with the customer: Amazon “Customer Obsession” · Google “Focus on the user” · Shopify “Build what most merchants need”
  - 2 · Do less, do it well: Google “One thing really, really well” · Amazon “Invent and Simplify”
  - 3 · Fast, but reversible: Amazon “Bias for Action” · Google “Fast is better than slow”
  - 4 · Data informs, judgment decides: Shopify “Data informed, not data driven” · Netflix “Judgment”
  - 5 · High quality bar: Amazon “Insist on the Highest Standards” · Shopify “Great UX and polish”
- Ví dụ: có (xem on-slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Còn đây là phần tham khảo: các business principles mà công ty lớn đang hướng tới.
  - Năm chủ đề lặp lại nhiều nhất nằm ở đây. Phần giải thích là cách hiểu của khoá, còn câu trong ngoặc kép là lời công ty công bố. Các câu “Với AI” là cách chúng ta gắn mỗi principle vào output của AI khi viết vào prompt hoặc rules file. Đây là suy luận của khoá, chưa phải kết quả đo.
  - 1. Start with the customer
    - Bắt đầu từ vấn đề của khách hàng rồi mới đi ngược về giải pháp.
    - Với AI: khi principle này nằm trong prompt, AI phải bắt đầu từ vấn đề của khách và nêu nguồn. Brief thành vấn đề hay research question gắn với một hành vi khách có thật, thay vì nhảy sang tính năng.
  - 2. Do less, do it well
    - Chọn ít việc hơn và làm cho thật tốt, thay vì cứ thêm tính năng.
    - Với AI: principle này cho AI mindset cải thiện những gì đang có, hơn là nghĩ thêm nhiều problem hay solution mới. Khi phản biện scope hay gợi ý hướng làm, AI ưu tiên chỉ ra chỗ scope quá rộng và chỗ đang hỏng cần sửa.
  - 3. Fast, but reversible
    - Với quyết định đảo ngược được, chúng ta làm nhanh. Với quyết định khó đảo ngược, chúng ta cân nhắc kỹ.
    - Với AI: principle này giúp AI phân loại quyết định đảo ngược được hay không. Việc đảo ngược được thì AI đề xuất thử nhanh. Việc khó đảo ngược thì AI nêu rủi ro và đưa thành câu hỏi để hỏi người thật trước. Nó ảnh hưởng tới cách AI phản biện scope và đánh dấu việc cần xác nhận.
  - 4. Data informs, judgment decides
    - Dữ liệu giúp hiểu tình hình, còn người vẫn là bên đưa ra quyết định.
    - Với AI: AI đưa bằng chứng và nói rõ chỗ dữ liệu còn thiếu, nhưng không tự quyết. Output của AI là danh sách giả thuyết kèm nguồn để chúng ta quyết, và chỗ chưa có nguồn thì ghi “chưa có nguồn”.
  - 5. High quality bar
    - Đặt chuẩn chất lượng cao và không phát hành thứ chưa đạt chuẩn.
    - Với AI: principle này là tiêu chí để kiểm bản AI soạn. Nội dung nào không có nguồn hoặc chưa đạt chuẩn thì bị đánh dấu để sửa, chứ không đi thẳng vào hub.
  - Phần lớn trong số này là giá trị văn hoá và leadership, chỉ Shopify viết thẳng thành quy tắc ra quyết định sản phẩm. Vì vậy chúng ta không nên chép nguyên văn principle của công ty khác vào project, mà chọn điều chúng ta cần rồi viết lại cho sản phẩm.
- 🎨 Visual hint: TYPOGRAPHIC. Năm hàng đánh số, cùng kiểu với slide trước.

---

### CARDS · No principles yet? Start from what you know
- Kicker: Principles · Starting point
- Title: No principles yet? *Start from what you know*
- On-slide:
  - 01 · Research and pain points: Group them into themes, write one principle per theme, add one or two lines of evidence
  - 02 · Business inputs: Mission, brand value, PRD: direction and constraints. Mark it assumed
  - 03 · Decisions already made: Test each early principle against recent debates. Does it settle the choice?
  - Company already has principles? Use them as input and note where they differ from what users said.
- Ví dụ: Có (Delivery App: "đổi ý phải dễ hơn cam kết", rút từ lượt 06 của I01, ghi assumed vì mới có một người nói).
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Nhiều team không có principle nào để lấy. Việc đầu tiên là hỏi công ty đã có gì: brand value, mission, hay principles của team khác.
  - Có thì dùng làm đầu vào, và ghi lại chỗ nào lệch với những gì chúng ta nghe ở user interview.
  - Chưa có gì thì chúng ta tự viết principle từ những gì đã biết, bản đầu chưa cần chắc.
  - Các hướng dẫn đã đọc (digital.gov, Trussworks) đều đi theo thứ tự này: từ research và quyết định có sẵn, gom theme, viết 3 đến 5 principle, mỗi cái kèm một đến hai câu bằng chứng.
  - 1. Research và pain point
    - Gom theme, mỗi theme thành một principle. Ví dụ Trussworks: theme “cùng một thông tin bị hỏi nhiều lần” thành principle “hỏi một lần và nhớ lại”.
    - Rủi ro: ít phỏng vấn thì theme mỏng, nên ghi mức chắc chắn.
  - 2. Business
    - Mission và brand value cho hướng đi và ràng buộc. Theo NN/g, principle là phần mở rộng của mission, dùng để chọn khi mọi phương án đều hấp dẫn.
    - Đây là ngữ cảnh, chưa phải bằng chứng về hành vi người dùng, nên ghi assumed.
  - 3. Quyết định đã đưa ra
    - Thử principle nháp với các tranh luận gần đây: nó có giúp chốt phương án không, có mâu thuẫn với principle khác không. Chỉ HeyMarvin trong các nguồn đã đọc dùng cách này.
- 🎨 Visual hint: SCHEMATIC. Ba card cùng cấp viền ink, mỗi card một hình line-art nét mỏng (tài liệu và kính lúp, toà nhà và lá cờ, cái cân), số tím 01 đến 03, tiêu đề đậm, mô tả xám; hiện lần lượt theo click, câu về công ty đã có principles ở đáy hiện sau cùng.

---

### IMAGE · Product principles at Box
- Kicker: Example
- Title: Product principles *at Box*
- On-slide:
  - Hình bảng bảy product principle của Box, có cột Versus
  - Nguồn: Hustle Badger, https://www.hustlebadger.com/what-do-product-teams-do/product-principles/
- Ví dụ: có (hình)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là product principles của Box, lấy từ bài tổng hợp của Hustle Badger.
  - Điểm đáng học là mỗi principle đi kèm cột Versus, nói rõ điều gì bị xếp sau. Ví dụ, bảo vệ dữ liệu khách hàng được đặt trên việc tập trung kiếm doanh thu, và sự đơn giản được đặt trên việc có thật nhiều tính năng.
  - Nhờ viết như vậy, khi hai hướng đều hợp lý, team biết nên chọn hướng nào. Đây cũng là điều chúng ta đã nói ở slide AI principles: một principle tốt có thứ tự ưu tiên.
  - Lưu ý: chúng ta lấy nội dung từ bài của Hustle Badger và chưa kiểm tra với trang của Box xem hiện nay còn dùng bản này hay không.

  > nếu thêm cột Versus cho một principle của sản phẩm bạn đang làm, bạn sẽ ghi gì?
- 🎨 Visual hint: IMAGE. Một hình lớn ở giữa, dòng nguồn bên dưới.

---

### IMAGE · Product principles at Airbnb
- Kicker: Example
- Title: Product principles *at Airbnb*
- On-slide:
  - Hình bảng năm product principle của Airbnb, có cột Explainer
  - Nguồn: Hustle Badger, https://www.hustlebadger.com/what-do-product-teams-do/product-principles/
- Ví dụ: có (hình)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là product principles của Airbnb, cũng lấy từ bài tổng hợp của Hustle Badger. Bản này viết theo kiểu khác: mỗi principle đi kèm phần giải thích cách làm.
  - Chúng ta xem hai ví dụ. “Start with the ideal end state” là bắt đầu từ trải nghiệm tốt nhất có thể hình dung rồi đi ngược về. “Metrics chase strategy” là đi từ vấn đề đến chiến lược trước, rồi mới dùng metric để xem chiến lược có hiệu quả không.
  - Một principle hợp với công ty này vẫn có thể không hợp với sản phẩm khác. Ví dụ, “Stack the bricks” khuyên gom lại phát hành một lần thay vì cải tiến từng chút, trong khi nhiều team lại chọn làm ngược lại.
  - Lưu ý: chúng ta lấy nội dung từ bài của Hustle Badger và chưa kiểm tra với trang của Airbnb xem hiện nay còn dùng bản này hay không.

  > trong hai cách viết, kèm cột Versus hay kèm phần giải thích, cách nào giúp team của bạn chọn nhanh hơn?
- 🎨 Visual hint: IMAGE. Một hình lớn ở giữa, dòng nguồn bên dưới.

---

### IMAGE · Principles as markdown files
- Kicker: Example
- Title: Principles saved as *file markdown*
- On-slide:
  - Trái: ảnh file business-principles.md (`../../03-discover-the-problem/assets/example-principles-business.png`)
  - Phải: ảnh file service-principles.md (`../../03-discover-the-problem/assets/example-principles-service.png`)
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là hai file principles của một project mẫu, mỗi file là một file markdown trong folder standards. Bạn không cần hiểu project này, chỉ cần nhìn cách viết: mỗi principle một dòng, kèm một câu hỏi có hoặc không.
  - 1. Business principles
    - Bên trái là business principles: quyết định sản phẩm làm gì, thu tiền cho cái gì và từ chối cái gì.
  - 2. Service principles
    - Bên phải là service principles: những gì sản phẩm hứa với người dùng.
    - Sau đó chúng ta sẽ có 1 rules là các decision, suggest hãy validate lúc nào cũng nên cross check với Principles để đưa ra các kết quả sát nhất

  > principle nào của sản phẩm bạn đang làm viết được thành câu hỏi có hoặc không?
- 🎨 Visual hint: IMAGE. Hai ảnh chụp đặt cạnh nhau, tên file ở trên; mỗi click hiện một ảnh.

---

### IMAGE · Principles on the hub
- Kicker: Example
- Title: Principles on the hub
- On-slide:
  - Ảnh: Trang Standards trên hub của Travel Buddy, có năm thẻ, trong đó có Business principles và Service principles.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là trang Standards trên hub của một project mẫu.
  - Trang này gom các chuẩn để đối chiếu: gates, principle checks, mức severity, business principles và service principles.
  - Mỗi trang đến từ một file markdown trong folder standards. Bạn thả thêm một file .md vào folder thì hub có thêm một trang.
  - Nhờ vậy cả team và AI cùng đọc một nguồn.

---

### IMAGE · A principle page on the hub
- Kicker: Example
- Title: A principle page on the hub
- On-slide:
  - Ảnh: Bảng business principles của Travel Buddy từ B1 đến B6, mỗi dòng có mức Hard limit hoặc Default và một câu hỏi có hoặc không.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là bảng business principles mở trên hub. Trên trang có ghi rõ đây là bản nháp đề xuất, product owner chưa đồng ý.
  - Mỗi principle có một ID, một mức và một câu hỏi có hoặc không.
  - Hard limit thì không được vượt. Chỉ product owner đổi được giới hạn đó.
  - Default thì đánh đổi được, nhưng phải nêu principle và lý do, rồi chờ product owner đồng ý.

  > sản phẩm của bạn có điều gì nên là hard limit?

---

### RECAP · Principles for AI
- Kicker: Recap · Principles for AI
- Title: Standards\n*before AI runs*
- On-slide:
  - A principle is a specific, prioritised rule for choosing when every direction sounds reasonable.
  - Two kinds: design principles and business principles, saved as principles.md for AI to work from.
  - With principles, findings tie to a standard and runs stay close. We are still responsible for what we ship.
  - Khung dưới (tím nhạt): Your turn · type it in chat · Which principle would you write first?
- Ví dụ: None.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta dừng ở đây trước khi sang phần quiz nhỏ. Phần Principles có ba ý.
  - 1. Principle là quy tắc cụ thể, có thứ tự ưu tiên, giúp chúng ta chọn khi hướng nào cũng nghe hợp lý.
  - 2. Có hai loại là design principles và business principles. Chúng ta lưu thành principles.md để AI dựa vào.
  - 3. Có principles thì finding gắn được với một chuẩn, và kết quả giữa các lần chạy gần nhau hơn. Nhưng sản phẩm đến tay người dùng vẫn là trách nhiệm của chúng ta.
  - Chỗ này dành cho câu hỏi của bạn. Câu nào còn lại, chúng ta để đến phần Q&A cuối buổi.

  > principle nào bạn sẽ viết đầu tiên cho project của mình?
- 🎨 Visual hint: LIST. Nền trắng. Ba hàng khung viền ink, mỗi hàng một icon line-art bên trái, hiện mỗi click một hàng; khung Your turn tô tím nhạt ở dưới hiện cuối.

---

## 5. Quick check, practice and close

---

### PRACTICE · Take it home
- Kicker: Practice
- Title: Take it *home*
- On-slide:
  - Finish ingest (Homework): finish cleaning your interview transcript; check it, then put it into your folders
  - Principles (Homework): write your product and design principles; save them as a file AI can read
  - Due Tuesday 22/12, 20:00
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Sau buổi này, bạn có hai việc làm ở nhà, nộp trước 20:00 thứ 5 24/12.
  - 1. Finish ingest (Homework)
    - Phần làm sạch transcript bạn đã bắt đầu trên lớp, về nhà bạn làm nốt.
    - Kiểm lại xong thì đưa vào folders của project, không cần đưa lên live hub.
  - 2. Principles (Homework)
    - Product principles nói sản phẩm ưu tiên điều gì khi hai hướng đều nghe hợp lý.
    - Design principles là quy tắc cho trải nghiệm, đủ cụ thể để AI đối chiếu được. Bạn lưu cả hai thành file AI đọc được.

  > bạn sẽ làm việc nào trước?
- 🎨 Visual hint: TWO CARDS. Hai card viền ink, mỗi card một nhãn pill Homework, theo slide “Take it home” của Lesson 2.

---

### SPLIT · Q&A
- Title: Q&A
- On-slide:
  - What would you like to ask about
  - Ingest data
  - Principles
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi về, chúng ta dành vài phút cho Q&A.
  - 1. Ingest data
    - Nếu lớp im lặng, chúng ta gợi: transcript có chỗ nghe không rõ thì xử lý sao? Bạn đánh dấu [?] rồi nghe lại bản ghi.
  - 2. Principles
    - Nếu lớp im lặng, chúng ta gợi: chưa gặp được business thì viết principle ra sao? Bạn ghi đó là nháp và nêu người cần xác nhận.
  - Câu hỏi cho lớp: trước khi làm ở nhà, bạn còn muốn hỏi điều gì?
- 🎨 Visual hint: SPLIT. Nửa trái nền tím đậm, nửa phải hai card.

---

### STATEMENT · Next lesson: Synthesize the problem
- Kicker: Next lesson
- Title: Synthesize *the problem*
- On-slide:
  - Trái: ảnh Venn Delta Lake MERGE (`../../03-discover-the-problem/assets/delta-merge-venn.png`), chú thích “Delta Lake MERGE, a sketch of the idea. Source: THE BRICK LEARNING, Medium.”
  - Phải: Each new interview either strengthens an insight we already have, or opens a new one.
- Ví dụ: có (hình; xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Làm xong homework, bạn sẽ có transcript sạch, đánh số lượt, nằm trong folders. Giờ mở sang Lesson 5, Synthesize the problem: từ transcript sạch đến evidence và insight.
  - Quay lại hình MERGE trên slide. Ở Lesson 5, mỗi đoạn quote mới cũng đi vào đúng hai nhánh này.
    - Khớp với một insight đã có thì quote đó củng cố insight, chúng ta cập nhật độ chắc chắn của nó.
    - Không khớp insight nào thì quote đó mở ra một insight mới, hoặc là một tín hiệu cần xem lại.
  - Mỗi quote đều ghi mã transcript và số lượt, ví dụ I01, turn 04, nên chúng ta kiểm tra lại được AI ghép quote vào insight có đúng không.
  - AI đề xuất cách ghép, chúng ta là người quyết định insight nào đủ chắc để đi tiếp.

  > từ các buổi phỏng vấn bạn đã làm, điều nào bạn nghe lặp lại nhiều lần nhất?
- 🎨 Visual hint: IMAGE. Ảnh Venn bên trái, một câu message lớn bên phải; câu hiện theo click.

---

### END · Takeaway
- Kicker: Takeaway
- Title: Ask real people, then set the standard before AI runs.
- On-slide:
  - Sign: Winnie Nguyen
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta mang về ba điều: hỏi người thật, tách điều họ nói khỏi điều mình đoán, và đặt chuẩn trước khi AI phân tích.
  - Tiếp theo là homework principles và transcript sạch, rồi đến Lesson 5, nơi chúng ta đi từ transcript sạch đến insight.
  - Nguyên tắc làm việc của chúng ta là AI soạn nháp, còn bạn kiểm tra rồi quyết định.
- 🎨 Visual hint: TYPOGRAPHIC. Nền paper-deeper, câu takeaway lớn, chữ ký ở cuối.

---

## Appendix. Outside the 90 minutes

---

### SECTION DIVIDER · Appendix
- Num: A
- Kicker: Appendix
- Title: Appendix
- On-slide:
  - Sub: Beyond the 90-minute session
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đây là phần phụ lục, nằm ngoài 90 phút của buổi học. Chúng ta dùng khi còn thời gian hoặc khi lớp hỏi thêm.
  - Phụ lục có một chủ đề: AI làm được gì với bộ principles, và đóng gói nó thành rules file và skill.
- 🎨 Visual hint: TYPOGRAPHIC. Nền vàng, số phần lớn ở góc trên trái, tiêu đề giữa, một dòng phụ.

---

### NUMBERED · What AI does with principles
- Kicker: Where AI helps
- Title: What AI can do with *your principles*
- On-slide:
  - 01 · Write principles. AI does: drafts principles from research and scope, vision, mission, or how AI understands our product; points out principles that conflict. You do: choose and decide each principle
  - 02 · Cross-check. AI does: checks findings against principles. You do: double-check, because AI often pins the wrong principle on a finding
  - 03 · Review. AI does: scores AI output against a rubric built from the principles. You do: write observable criteria and run a few rounds before you trust it
- Ví dụ: có (xem speaker notes)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Khi đã có principles, AI làm được nhiều việc hơn là chỉ đọc. Slide này trả lời ở từng bước, AI làm phần nào và chúng ta làm phần nào.
  - 1. Write principles
    - AI soạn nháp từ research và scope, rồi chỉ ra hai principle đang mâu thuẫn nhau.
    - Chúng ta có thể nhờ AI chấm lại theo bốn tiêu chí của một principle tốt, sau đó tự chọn và quyết từng cái.
  - 2. Cross-check
    - AI cross-check finding với principle, ví dụ so finding “khách không tìm thấy nút đổi khung giờ” với principle “đổi ý phải dễ hơn cam kết”.
    - Chúng ta kiểm tra lại, vì AI dễ gán sai principle cho finding.
  - 3. Review
    - AI chấm output của chính nó hoặc của AI khác theo rubric viết từ bộ principles.
    - Chúng ta viết tiêu chí sao cho quan sát được, và chạy thử vài vòng trước khi tin.
  - Lưu ý: AI rất giỏi biến principle thành những nhận xét nghe chắc chắn, như “vi phạm nhất quán”, mà không hỏi sự không nhất quán đó có giải quyết một vấn đề thật hay không. Principle giúp AI bám chuẩn, còn quyết định vẫn là của chúng ta.

  > trong những việc này, việc nào bạn đang tự làm tay mỗi lần?
- 🎨 Visual hint: TYPOGRAPHIC. Numbered, các mục đánh số lớn; số in purple, nhãn in ink. Nền tím, chữ trắng, card trắng.

---

### DIAGRAM · Principles to rules and skill
- Kicker: Package it
- Title: From *principles.md* to rules and a skill
- On-slide:
  - principles.md becomes a Rules file (loaded at the start of every step) and a Skill (loaded only when the task needs it), used in every later research step
- Trạng thái: đang ẩn trên deck
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - AI làm được gì với principles thì chúng ta đã xem. Vậy làm sao để AI dùng lại bộ principles mà chúng ta không phải dán lại mỗi lần?
  - 1. principles.md
    - Đây là file gốc. Chúng ta đóng gói nó theo hai cách, và dùng cả hai cùng nhau.
  - 2. Rules file
    - Là file ngắn, được nạp ở đầu mỗi bước, chứa những điều luôn đúng như principle và ràng buộc business.
    - Chúng ta giữ file dưới khoảng 200 dòng và viết đủ cụ thể để kiểm chứng được.
  - 3. Skill
    - Là một thư mục gói một quy trình lặp lại, ví dụ “đối chiếu một flow với principles.md”.
    - Tên và mô tả của skill luôn có sẵn, còn nội dung đầy đủ chỉ được nạp khi cần, nên không chiếm chỗ khi không dùng.
  - 4. Every later research step
    - Cả hai đều phục vụ các bước research về sau. Cách chọn khá đơn giản: điều luôn đúng đặt vào rules file, còn việc lặp lại nhiều bước làm thành skill.
  - Khi viết, chúng ta lưu ý ba điều. Câu chữ phải đủ cụ thể để kiểm chứng, ví dụ “đổi ý phải dễ hơn cam kết” thì kiểm tra được, còn “dễ dùng” thì không. Không để hai quy tắc mâu thuẫn nhau. Và rà lại định kỳ để bỏ những quy tắc đã cũ.
  - Tất nhiên, rules file chỉ là ngữ cảnh cho AI chứ không phải ràng buộc cứng, nên chúng ta vẫn kiểm tra output ở các bước sau.

  > bộ principles của bạn nên là rules luôn được nạp, hay là skill chỉ nạp khi cần đối chiếu?
- 🎨 Visual hint: SCHEMATIC. Diagram line-art đen trắng, accent purple ở phần được nhấn.

---

## Không có trong deck hiện tại (giữ để tham khảo)

---

### PRACTICE · Review, then improve
- Kicker: Homework review
- Title: Review, *then improve*
- On-slide:
  - Where we work: your interview notes and your project folder
  - 01 · Look at interviews and drafts
  - 02 · Comment on another draft
  - 03 · Note what you will change
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Đầu giờ chúng ta chữa bài về nhà. Chúng ta xem buổi phỏng vấn và bản nháp bạn đã làm sau Lesson 3.
  - 1. Look at interviews and drafts
    - Bạn mở bản ghi hoặc ghi chú phỏng vấn cùng bản nháp câu hỏi, rồi đánh dấu câu nào không thu được gì.
    - Chưa phỏng vấn được thì bạn xem bản nháp câu hỏi và dùng transcript mẫu của khoá.
  - 2. Comment on another draft
    - Chúng ta xem một vài bài đã nộp và góp ý cho nhau.
  - 3. Note what you will change
    - Bạn ghi lại góp ý nào bạn sẽ áp dụng.
  - Câu hỏi cho lớp: câu trả lời nào trong buổi phỏng vấn làm bạn bất ngờ nhất?
- 🎨 Visual hint: SPLIT. Trái là tiêu đề và khung “Where we work”, phải là ba dòng đánh số.

---

### IMAGE · Transcript before and after cleaning
- Kicker: Example
- Title: A transcript before and after *cleaning*
- On-slide:
  - Trái, Before: anonymised, not yet cleaned. Lượt 01 đến 04 của `assets/starter-files/course-case/transcript-before-clean/I01-before-clean.txt`, timestamp và chữ đệm gạch ngang
  - Phải, After: the clean version with turn numbers. Lượt 01 đến 04 của `assets/starter-files/course-case/raw/I01.txt`
  - Cuối slide: Fictional sample data. Only timestamps and filler words are removed; the speaker’s words are unchanged.
- Ví dụ: có (trên slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói AI được đổi gì và không được đổi gì. Slide này cho thấy đúng bốn lượt đầu của một buổi phỏng vấn, trước và sau khi làm sạch. Đây là dữ liệu mẫu hư cấu của khoá, về app giao đồ ăn.
  - 1. Before: anonymised, not yet cleaned
    - Bên trái là bản đã ẩn danh trên máy, xuất từ công cụ phiên âm.
    - Mỗi lượt còn timestamp và chữ đệm, người tham gia đã mang tên P1.
  - 2. After: clean, with turn numbers
    - Bên phải là bản sạch. Timestamp được thay bằng số lượt, chữ đệm Um và Uh đã bỏ, chữ đứng sau được viết hoa lại.
    - Mọi chữ còn lại giữ nguyên.
    - Số lượt là thứ chúng ta dùng ở Lesson 5 để chỉ đúng chỗ một quote được lấy ra.

  > so hai bên, có chữ nào bị đổi ngoài chữ đệm không?
- 🎨 Visual hint: SPLIT. Hai khung chữ mono đặt cạnh nhau; mỗi click hiện một khung, click cuối hiện dòng chốt.

---

### COMPARE · The check program
- Kicker: Ingest data
- Title: A program compares the two versions
- On-slide:
  - The anonymised version and the cleaned-up version, compared turn by turn
  - Ask an AI coding tool to write the script from instructions, with the filler list and the name list
  - What does the program report? Turn 02 passed; turn 04 passed; turn 08 failed: a word was changed; turn 11 failed: the name Lan is still there
  - It proves: AI changed no word other than the declared fillers; no name on the list remains
  - It doesn’t prove: all indirect identifiers are gone; the transcription matches the recording
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói về cách viết prompt. Slide này trả lời: làm sao biết AI không đổi lời người nói?
  - Câu chuyện của slide đi theo bốn nhịp: so sánh cái gì, ai làm việc so sánh, kết quả trông thế nào, và kết quả đó nói được gì.
  - Hai khối trên cùng là hai bản của cùng một buổi phỏng vấn: bản đã ẩn danh trước khi qua AI, và bản AI vừa làm sạch. Mũi tên “so từng lượt” là việc của chương trình.
  - Chúng ta nhờ công cụ AI coding viết một script nhỏ theo instruction trong check-clean-instruction.md, kèm danh sách chữ đệm đã khai báo và danh sách tên cần chắc chắn đã bị xoá, rồi chạy nó. Script ghép từng lượt của bản sạch với dòng tương ứng của bản đã ẩn danh và kiểm tra: số lượt tăng đều, người nói giống nhau, dãy chữ giống hệt sau khi bỏ khác biệt về dấu câu, chữ hoa, khoảng trắng và chữ đệm đã khai báo, không còn [?], và không còn tên nào trong danh sách.
  - Kết quả là danh sách từng lượt, như card “Chương trình báo gì?”. Trong ví dụ, lượt 08 không đạt vì chữ bị đổi, kiểu “I did not” thành “I didn’t” như ở slide trước, và lượt 11 không đạt vì còn tên Lan. Lượt không đạt thì chúng ta mở hai bản ở đúng lượt đó, sửa, rồi chạy lại cho tới khi không còn lượt nào không đạt.
  - Đây là phép so khớp chuỗi do chương trình làm, không phải một AI khác đánh giá. Lý do là một AI duyệt giúp có thể bỏ qua chỗ bị đổi theo đúng cách mà AI đầu tiên đã đổi nó. Đây là suy luận, không phải kết quả đo.
  - Script tham chiếu có mười test và đạt trên bản mẫu I01 (16 lượt). Chúng ta chưa thử với một công cụ AI tự viết script từ instruction.
  - Phép kiểm tra này không thay được việc của chúng ta. Chúng ta vẫn đọc lại bản ẩn danh để tìm thông tin định danh gián tiếp như nơi làm, chức danh, chi tiết hiếm, và nghe lại recording ở những câu sẽ trích.
  - Bản sạch đã qua kiểm là thứ chúng ta đưa vào hub, và Lesson 5 bắt đầu từ đó.

  > Trong transcript của chúng ta, ngoài tên riêng thì chi tiết nào có thể làm lộ người tham gia?
- 🎨 Visual hint: SCHEMATIC. Hàng trên: hai card transcript nối bằng mũi tên; hàng dưới: card kết quả và card chứng minh.

---

### IMAGE · Check program output
- Kicker: Ingest data
- Title: The check *program*
- On-slide:
  - Trái, A correct clean version: output of running `docs/research/tooling/hub_quote_check/check_clean.py` on sample I01, turns 01 to 06 and a combined line for 07 to 16, all OK
  - Phải, After deliberately editing one sentence in turn 04: turn 04 reports `NOT OK turn 04: words differ at word 15: draft 'did not think', clean 'didn't think about'`
  - Cuối slide: The sentence changed for the test: “I did not think about whether I would be at my desk.” became “I didn’t think about being at my desk.”
- Ví dụ: có (trên slide)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Làm sạch xong, chúng ta cho một chương trình so từng lượt của bản sạch với bản đã ẩn danh. Slide này cho thấy kết quả thật khi chạy trên buổi phỏng vấn mẫu I01, dữ liệu hư cấu của khoá.
  - 1. A correct clean version
    - Bên trái là bản sạch đúng: cả 16 lượt đều OK.
  - 2. After deliberately editing one sentence in turn 04
    - Bên phải là cùng bản đó sau khi chúng ta cố ý sửa một câu ở lượt 04 cho gọn.
    - Chương trình báo NOT OK, chỉ ra lượt nào, chữ thứ mấy và hai bên khác nhau ra sao. 15 lượt còn lại vẫn OK.
  - 3. The sentence changed for the test
    - Câu gốc là “I did not think about whether I would be at my desk”, và bị gọt thành “I didn’t think about being at my desk”.
    - Gặp một dòng NOT OK, chúng ta mở đúng lượt đó, so với bản đã ẩn danh rồi sửa.
    - Cả 16 lượt OK cũng chưa chứng minh bản phiên âm khớp recording, nên chỗ nghi ngờ vẫn phải nghe lại.

  > một câu bị gọt như vậy, đọc bằng mắt thì chúng ta có nhận ra không?
- 🎨 Visual hint: SPLIT. Hai khung chữ mono; dòng NOT OK tô purple; mỗi click hiện một khung, click cuối hiện câu đã sửa.

---

### MILESTONE · Quick check cuối buổi
- Title: Quick check
- On-slide: Không có câu phụ.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Trước khi vào practice, chúng ta ôn phần Principles bằng một câu hỏi. Quiz này không chấm điểm.
  - Mỗi người gõ đáp án vào chat.
- 🎨 Visual hint: Nền tím; line-art trắng hai người đang trò chuyện phía trên tiêu đề.

---

### NUMBERED · Quick check principles
- Kicker: Quick check
- Title: What do product principles *help you do?*
- On-slide:
  - A · AI and the team check output against the same standard
  - B · You have a basis for choosing when several directions sound reasonable
  - C · You no longer need a design system because principles cover the UI
  - D · AI will stop producing wrong findings
  - E · When two principles conflict, AI decides for the team
  - Hiện sau một click: Answer: A, B. Principles help you choose a direction, while components and visual rules still live in the design system.
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Câu này có hơn một đáp án đúng, nên mỗi người gõ các chữ cái vào chat. Cho lớp khoảng 1 phút.
  - Đáp án hiện ở lần click kế tiếp, đó là A và B.
    - A đúng vì AI và cả team cùng đối chiếu output theo một chuẩn.
    - B đúng vì khi nhiều direction đều ổn, principles cho chúng ta lý do để chọn.
    - C sai vì design system mới là nơi lo component và quy tắc hình thức, còn principles là cách chọn khi hai hướng đều hợp lệ.
    - D sai vì AI vẫn dễ gán sai principle, nên chúng ta vẫn kiểm tra lại.
    - E sai vì chỗ xung đột do team quyết, AI chỉ nêu nó ra.

  > set principles cho product giúp chúng ta làm được gì?
- 🎨 Visual hint: TYPOGRAPHIC. Năm lựa chọn chữ cái tím, ngăn bằng đường kẻ mảnh; khung đáp án ở dưới hiện sau một click.

---

### PRACTICE · Clean up data
- Kicker: Practice · In class · 1
- Title: Clean up *data*
- On-slide:
  - 10 mins
  - Clean up transcript
    - Clean up uh ah
    - Anonymise the identity
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Bây giờ bạn làm sạch transcript của chính bạn ngay trên lớp.
  - 1. Clean up uh ah
    - Bạn nhờ AI bỏ chữ đệm theo đúng quy tắc vừa học, và giữ mã transcript cùng số lượt.
  - 2. Anonymise the identity
    - Bạn thay tên và thông tin cá nhân trên máy trước, ví dụ thành P1 và P2. AI chỉ được thấy bản đã ẩn danh.
  - Chưa có transcript của bạn thì dùng transcript mẫu của khoá và ghi rõ đó là dữ liệu mẫu.
  - Câu hỏi cho lớp: AI đã đổi chỗ nào mà đáng ra phải giữ nguyên?
- 🎨 Visual hint: Thẻ trắng có nhãn bước ở góc trên trái, nhãn thời lượng đỏ ở góc trên phải, tiêu đề đậm và hai gạch đầu dòng.

---

### PRACTICE · Clone repo and use
- Kicker: Practice · In class · 2
- Title: Clone repo *and use*
- On-slide:
  - 15 mins
  - Hình: sơ đồ "How a repo works" và ảnh chụp trang GitHub của repo lớp
  - How to do
    - 1. Open https://github.com/vannguyen2910/ai-design-workflow-batch-1 and ask your AI tool to clone it (next to your project folder, not inside it)
    - 2. Open the cloned folder in your AI tool
    - 3. Put your transcript in `raw/transcripts/`; put your handle in the file name
    - 4. Ask your AI tool to commit, pull, then push
    - When everyone has uploaded: 5. Ask your AI tool to pull the latest version
    - 6. Ask it to copy the transcripts you need into your project folder (only the files, not the whole repo)
- Ví dụ: Có (xem on-slide).
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Transcript sạch của cả lớp nằm chung một repo, để lớp dùng dữ liệu của nhau ở các buổi sau.
  - 1. Đưa transcript của bạn lên
    - Bạn nhờ công cụ AI clone repo, đặt cạnh folder project của bạn, không đặt bên trong. Rồi bạn đặt transcript vào `raw/transcripts/`, tên file có handle của bạn, và nhờ AI commit, pull, push.
  - 2. Lấy transcript của bạn khác
    - Khi cả lớp đã đưa lên, bạn pull bản mới nhất rồi copy về project các transcript bạn cần. Chỉ copy file, không copy cả repo.
  - Chỗ chưa chắc: chữ trên ảnh nhỏ, các bước 1 đến 6 chép theo ảnh deck, chưa đối chiếu với deck gốc.
- 🎨 Visual hint: Thẻ trắng; bên trái sơ đồ và khối "How to do" sáu bước, bên phải ảnh chụp trang GitHub.

---

### PRACTICE · Review
- Kicker: Practice · In class · 3
- Title: Review
- On-slide:
  - 5 mins
  - Review transcripts to make sure
    - the same voice
    - the same file name
    - have metadata for the file
  - Hình: cây folder `transcripts` và một file có metadata; ba ô "Name"
- Ví dụ: Có (ảnh minh hoạ trên slide).
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chúng ta xem lại transcript trên repo trước khi dùng.
  - 1. The same voice
    - Các transcript cùng cách ghi người nói và cùng kiểu làm sạch.
  - 2. The same file name
    - Cùng cách đặt tên, có handle của người nộp.
  - 3. Metadata
    - Mỗi file có metadata đầu file, để người sau biết file này của ai, buổi nào.
  - Ba ô "Name" ở dưới là chỗ ghi tên người review từng file [to confirm].
- 🎨 Visual hint: Thẻ trắng; ba gạch đầu dòng, bên dưới ảnh cây folder và hai khung ảnh minh hoạ file.

---

### PRACTICE · Package potential skills
- Kicker: Practice · In class · 4
- Title: Package *potential skills*
- On-slide:
  - Package potential skills
- Ví dụ: Không cần.
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Chọn một việc bạn vừa làm lặp lại, có thể thành skill sau này. [to confirm] Slide này mới có tiêu đề, chưa có nội dung.
- 🎨 Visual hint: Thẻ trắng có nhãn số 4 ở góc trên trái; nội dung chưa có.

---

### IMAGE · Rules file and skill example
- Kicker: Example
- Title: What a rules file and a skill *look like*
- On-slide:
  - Trái, Rules file: CLAUDE.md (`../../01-design-process-with-ai/assets/example-claude-md.webp`)
  - Phải, Skill: một folder có SKILL.md (`../../01-design-process-with-ai/assets/example-skill-md.webp`)
- Ví dụ: có (hình)
- Câu hỏi hay gặp: None.
- Speaker notes:
  - Slide trước nói principles.md được đóng gói thành rules file và skill. Slide này cho thấy hai thứ đó ngoài thực tế.
  - 1. Rules file: CLAUDE.md
    - Đây là một file CLAUDE.md đặt ở gốc folder, chứa loại điều luôn đúng. Ví dụ: sửa lesson thì phải kiểm tra slide outline.
    - Công cụ AI load file này ở đầu mỗi session.
  - 2. Skill: a folder with a SKILL.md
    - Đây là skill competitor-research. Mỗi skill là một folder có file SKILL.md, đầu file ghi name và description, bên dưới là các bước làm.
    - Tên và mô tả luôn có sẵn, còn nội dung đầy đủ chỉ load khi cần đến.

  > điều nào trong principles của bạn nên nằm trong rules file, và việc nào nên thành skill?
- 🎨 Visual hint: IMAGE. Hai ảnh chụp đặt cạnh nhau, tên loại ở trên; mỗi click hiện một ảnh.

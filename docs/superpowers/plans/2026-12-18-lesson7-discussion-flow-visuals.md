# Lesson 7: discussion, user flow, hình và demo (Implementation Plan)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (hoặc superpowers:subagent-driven-development) to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deck Lesson 7 có ba điểm discussion, chỉ một quiz, phần user flow và process map thuyết phục hơn nhờ diagram và demo, và các slide theo đúng Design System.

**Architecture:** Chỉ sửa deck đang chạy (slug `1fd8c363-0686-41df-ad0d-c057e3a16807`, "Lesson 7 - Explore Ideas"). Slide bị bỏ thì chuyển xuống appendix, không xoá file. Demo nằm trong `lessons/07-explore-ideas/demo/`.

**Tech Stack:** Artifact Slides (`project/deck.json`, `project/slides/*.html`), SVG inline, HTML tĩnh cho demo, Chrome headless để chụp kiểm tra.

**Spec:** không có file spec. Yêu cầu là tin nhắn ngày 2026-12-18 và các câu trả lời đã chốt, ghi đủ ở Global Constraints.

## Global Constraints

- Chỉ sửa deck. Outline, lesson và practice để nguyên, báo cáo ghi rõ là đang lệch.
- Giữ đúng 1 quiz (`quiz-2`, câu "solution không dẫn về opportunity"). Ba điểm discussion đặt ở đầu ba phần: solution, flow, sketch.
- Chuẩn thiết kế là "Winnie's Teaching Deck System": token trong `project/ds/winnie-s-teaching-deck-system/tokens.json`, layout trong artifact DS `AKUoXfs39EcJxMicbz77gd`.
- Chữ trên slide tiếng Anh, speaker notes tiếng Việt qua `vi-edit`, chạy `lint_vi.py` và sửa hết ERROR.
- Xưng hô "chúng ta" cho cả nhóm, "bạn" cho học viên. Không ghi thời lượng trên slide. Không nêu tên công cụ AI trong lời bài, trừ khi là tên nguồn.
- Nền vàng chỉ cho slide chuyển phần. Không để hai slide nền đậm liền nhau.
- Thời gian được cắt ở lý thuyết solution. Tổng dự kiến 89 phút.
- Model: tìm kiếm và đọc file dùng `haiku`; viết slide, dựng demo, rà soát dùng `sonnet`. Không dùng `opus` hay `fable`.
- Không commit nếu chưa được yêu cầu.

## Bằng chứng đã có và chưa có

- **Chưa có** nghiên cứu nào chứng minh đưa user flow hay process map cho AI thì kết quả tốt hơn. Slide không được nói như vậy.
- **Chưa tìm được** case nào kết luận rằng bỏ qua flow dẫn tới làm lại. Deck dùng hai ca AI hỏng (Cursor, DPD) làm câu hỏi cho lớp và câu chuyện của học viên ở discussion 2.
- Tín hiệu gần nhất: arXiv:2609.03028 (preprint, 2026): yêu cầu đến sau khi agent đã sửa code đi kèm khoảng gấp đôi phần bị làm lại. Đây là tương quan, không phải kết quả về flow.

## Review Focus

- Học viên chưa từng vẽ flow vẫn trả lời được discussion 2.
- Demo A/B chỉ chạy một lần mỗi bên: slide và notes ghi rõ "one run", không kết luận chung.
- Link demo phải mở được từ máy học viên, không chỉ từ máy Winnie.
- Ảnh không ghi giấy phép thì chỉ đặt link, không chép vào deck.
- Deck có thể đã được sửa từ lúc đọc: đọc lại từng file trước khi ghi đè.

---

### Task 1: Đọc hiện trạng và template

**Files:** Read: mọi file trong `project/slides/`, artifact DS `AKUoXfs39EcJxMicbz77gd`.

**Produces:** bảng `slide | layout DS tương ứng | chỗ lệch`, lưu trong scratchpad.

- [ ] **Step 1:** Đọc các slide chưa đọc và layout của DS.
- [ ] **Step 2:** Chụp toàn bộ deck thành một ảnh lưới.
- [ ] **Step 3:** Lập bảng. Mỗi slide có đúng một layout DS, hoặc ghi "giữ".

### Task 2: Cấu trúc, discussion và quiz

**Files:** Modify: `project/deck.json`, `ice-breaker.html`, `quiz-2.html`, `ai-diversity.html`. Create: `discuss-flow.html`, `discuss-sketch.html`.

- [ ] **Step 1:** `ice-breaker` là discussion 1, giữ nguyên câu hỏi.
- [ ] **Step 2:** Thêm `discuss-flow` ngay sau `divider-04`, chữ trên slide: "Tell us about a time a build went wrong because nobody had drawn the flow." Notes có câu dự phòng cho người chưa vẽ flow: kể một lần bàn giao mà hai người hiểu một task theo hai cách.
- [ ] **Step 3:** Thêm `discuss-sketch` ngay sau `divider-03`, chữ trên slide: "When did a rough sketch change what your team was talking about?"
- [ ] **Step 4:** Cả hai dùng layout của slide mở activity (nền tím, hình nét, một tiêu đề, một câu). Notes kết bằng một câu chuyển sang slide kế tiếp.
- [ ] **Step 5:** Chuyển `quiz-opener`, `quiz-1`, `ai-explore-limits` xuống sau `divider-a`. Đưa câu "No ideas of your own yet → You cling to AI's first idea" vào notes của `ai-diversity`.
- [ ] **Step 6:** Kiểm tra `order`: đúng một quiz trước appendix, ba discussion đứng đầu ba phần.

### Task 3: Vì sao cần flow khi làm với AI

**Files:** Create: `lessons/07-explore-ideas/demo/flow-ab/{prompt-a.md,prompt-b.md,a.html,b.html,index.html}`, slide `flow-ab.html`, `blueprint-example.html`. Modify: `draw-or-table.html`, `processmap-read.html`, `table-to-diagram.html`.

- [ ] **Step 1:** Viết hai prompt cho task "đổi ngày giao" của Delivery App. A là một câu. B là câu đó cộng flow narrative lấy từ `narrative-real`.
- [ ] **Step 2:** Giao mỗi prompt cho một subagent `sonnet` riêng, không cho thêm ngữ cảnh. Lưu nguyên kết quả vào `a.html`, `b.html`, không sửa tay.
- [ ] **Step 3:** Đếm trên mỗi kết quả: số nhánh lỗi được xử lý, số bước AI tự thêm, số bước có trong flow mà bị thiếu. Nếu A và B không khác nhau đáng kể thì báo đúng như vậy và hỏi Winnie có giữ slide không.
- [ ] **Step 4:** `index.html` đặt hai màn cạnh nhau, bấm được. Slide `flow-ab` có ảnh chụp, ba số đếm, nhãn "one run" và link.
- [ ] **Step 5:** `blueprint-example`: tự vẽ service blueprint của cùng task bằng SVG, bốn lane Customer, App, Kitchen, Driver, đánh dấu handoff, wait và unknown.
- [ ] **Step 6:** Vẽ lại diagram ở ba slide phải sửa bằng cùng một bộ ký hiệu (bước, quyết định, lỗi, chờ).

### Task 4: Ví dụ về AI

Chỉ dùng ví dụ về AI. Không dùng ví dụ sách giáo khoa hay sketch và diagram truyền thống.

**Files:** Create: `ai-tools-try.html`, `ai-agent-flow.html`, `ai-fail.html`. Modify: `sketch-ai-reads.html`, `sketch-examples.html`, `sketch-examples-2.html`.

- [ ] **Step 1:** `ai-tools-try`, ba link để bấm thử: figma.com/solutions/ux-flow-generator (mô tả bằng prompt, ra flow và prototype), taskade.com/generate/ai/flowchart (gõ mô tả, ra flowchart), flowchart-to-mermaid.vercel.app (tải ảnh flow lên, ra Mermaid). Mở từng link và ghi có cần đăng nhập không.
- [ ] **Step 2:** `ai-agent-flow`: vẽ lại bằng SVG flow agent hỗ trợ đơn hàng theo arbisoft.com (xác thực, lấy đơn, lấy tracking, trả lời, chuyển người), ghi nguồn là blog của công ty dịch vụ. Đặt sau `processmap-read`.
- [ ] **Step 3:** `ai-fail`: hai ca, bot hỗ trợ của Cursor bịa chính sách (The Register, 2025-04-18) và chatbot DPD chửi khách (The Register, 2024-01-23). Slide hỏi: "Which step was missing?". Notes ghi rõ bài báo không kết luận lỗi do thiếu flow; câu hỏi là để lớp suy đoán. Đặt ngay sau `discuss-flow`.
- [ ] **Step 4:** Ba slide sketch dùng ví dụ AI đọc sketch: chụp một lần chạy thật của một subagent `sonnet` nhận ảnh sketch Delivery App và dựng màn HTML. Ảnh sketch do chúng ta vẽ, lưu trong `demo/sketch-ai/`.
- [ ] **Step 5:** Ảnh chụp trang của người khác không ghi giấy phép thì không chép vào deck, chỉ đặt link.

### Task 5: Làm lại slide theo Design System

**Files:** Modify: các slide Task 1 ghi là lệch.

- [ ] **Step 1:** Sửa theo từng phần (solution, flow, sketch, đóng buổi), đúng layout và token đã ghép ở Task 1. Giữ nguyên ý, số liệu và nguồn.
- [ ] **Step 2:** Slide nhiều chữ thì chuyển chữ xuống notes, thay bằng diagram hoặc ví dụ Delivery App.
- [ ] **Step 3:** Sau mỗi phần, chụp lại và so với ảnh lưới ở Task 1: không tràn chữ, không chồng phần tử.

### Task 6: Kiểm tra và báo cáo

- [ ] **Step 1:** Chạy `lint_vi.py` trên các slide đã đổi. Expected: 0 ERROR.
- [ ] **Step 2:** Chạy một reviewer `sonnet` với plan này và Review Focus. Sửa lỗi Critical và Important một lượt.
- [ ] **Step 3:** Cộng phút trong notes. Expected: không quá 90.
- [ ] **Step 4:** Báo cáo: file đã đổi, kết quả demo, chỗ chưa kiểm, outline, lesson và practice đang lệch, cách chia sẻ link demo (trang tạo ra là riêng tư cho tới khi Winnie bật chia sẻ).

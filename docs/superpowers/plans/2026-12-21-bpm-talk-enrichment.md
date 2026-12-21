# BPM Guest Lecture: Làm dày phần talk Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Buổi 9/1/2027 không có Activity, chỉ có talk và khán giả đặt câu hỏi, nên làm dày phần talk bằng nội dung từ research và lesson của khoá: thêm 3 đến 4 slide mỗi theme và notes dày hơn.

**Architecture:** Mỗi theme thêm một cụm slide theo thứ tự: câu chuyện từ lớp học, số liệu đã đối chiếu, ví dụ hình lớn, rồi một điểm dừng cho câu hỏi của khán giả. Số liệu chỉ lên slide khi đã mở được nguồn gốc. Chất liệu gom vào một file `talk-stories.md` trước, rồi mới dựng slide từ file đó.

**Tech Stack:** Artifact Slides (inline deck, Design System `winnie-s-teaching-deck-system`), `check_deck.py`, `lint_vi.py`.

**Spec:** [brief.md](../../../course/guest-lectures/2027-01-09-bpm-ai-outlook/brief.md), [evidence-and-moments.md](../../../course/guest-lectures/2027-01-09-bpm-ai-outlook/evidence-and-moments.md). Deck: https://claude.ai/artifact/PcXmtCpFSUKvnybLUPwDsL (slug `b71f0c2a-8175-420b-8faf-b17373522e87`).

## Quyết định của Winnie (2026-12-21)

- Talk nhấn vào bốn hướng: câu chuyện từ lớp học, số liệu và nghiên cứu, thị trường Việt Nam, mental model về AI.
- Mỗi theme thêm 3 đến 4 slide.
- Số liệu thứ cấp: mở lại nguồn gốc rồi mới dùng. Số nào không mở được thì ghi `[to confirm]` và không đưa lên slide.
- Hình: dùng bất kỳ thứ gì liên quan. Ảnh có học viên (Zoom, bài nộp) cần qua Task 6 trước khi chiếu.
- Buổi không có Activity: bỏ chat chip, poll, breakout room và slide "Find your step". Thay bằng điểm dừng "Questions from you" cuối mỗi theme. **[to confirm với Winnie: bỏ hết, hay giữ một poll mở đầu?]**

## Global Constraints

- Chữ trên slide bằng tiếng Anh, speaker notes bằng tiếng Việt. Nhóm là "chúng ta", học viên là "bạn", không dùng "mình" cho cả nhóm.
- Không ghi tên hội nghị "AI Outlook 2026". Ghi nguồn là "recap của một hội nghị AI ở Australia".
- Không dùng tên công cụ AI cụ thể, trừ khi là tên nguồn trích. Không ghi thời lượng trên slide.
- Mỗi số liệu trên slide ghi tên nguồn và năm ngay trên slide đó.
- Chữ nhỏ nhất 24px. Thang cỡ chữ: kicker 24, h2 72, tiêu đề mục 40 đến 44, body 28. Nền vàng chỉ cho divider, hai slide nền đậm không đứng liền nhau.
- Giữ nguyên `[to confirm]`, ID, tên file và mức chắc chắn của evidence.
- Đọc lại file slide trên artifact ngay trước mỗi lần lưu và giữ chỉnh sửa tay của Winnie. Không commit, không đồng bộ outline hay lesson nếu Winnie chưa yêu cầu.

## Review Focus

- Số liệu trên slide lệch nguồn gốc (làm tròn, trộn hai số 14% khác nhau của BCG). Người nghe phát hiện được ngay.
- Câu chuyện lớp học lộ danh tính học viên hoặc trích lời mà chưa được phép.
- Slide dày chữ hơn Design System cho phép (dưới 24px, hoặc khối pinned tràn quá 952px).
- Notes dài mà không có chỗ dừng cho câu hỏi, nên buổi thành bài giảng một chiều.
- Slide còn sót khung chat hoặc poll dù buổi không có Activity.

## Danh sách slide thêm (khung của plan)

| Theme | Slide mới (id) | Nội dung và nguồn | Hình |
|---|---|---|---|
| 1 Vai trò design | `t1-vn-market` | Tin tuyển dụng Product Designer ở Việt Nam nhắc AI thế nào. Nguồn: `docs/research/reference/vietnam-design-hiring-ai-2026.md` mục 2 đến 4. Ghi rõ mẫu 20 tin, bản đầu, chưa ai review. | Vẽ line-art, không chụp tin tuyển dụng thật |
| | `t1-numbers` | NN/g State of UX 2026 (adaptable generalists), Designer Fund (91%, 75%), Figma 2025 (78% so với 47%, nếu mở được nguồn) | Số lớn, nền trắng |
| | `t1-story` | Câu hỏi bất ngờ của cấp trên, hỏi ngược "đang ngầm tin điều gì" (Lesson 3, mục 2.3) | `lessons/03-discover-the-problem/assets/example-assumptions.png` |
| | `t1-ask` | Questions from you | Line-art |
| 2 Human judgement | `t2-mental-model` | AI giỏi gì, yếu ở đâu, và cách nghĩ khi giao việc. Nguồn: `ai-strengths-and-limits.md`, `ai-mental-model.md` | Line-art hai cột |
| | `t2-numbers` | NN/g "never rely on AI for all your analysis"; Lesson 5 mục 1.5 (36 đến 47% đồng thuận gắn code); Dell'Acqua (BCG) 84% so với 60 đến 70% | Số lớn |
| | `t2-story` | AI trả 18 dòng assumption, 17 dòng đạt, một dòng trích sai (Lesson 3, mục 2.3) | `lessons/03-discover-the-problem/assets/source-check.html` chụp thành ảnh |
| | `t2-ask` | Questions from you | |
| 3 Adoption | `t3-amplifier` | DORA 2025 (AI khuếch đại đội), McKinsey 2025 (6% high performer, nếu mở được nguồn) | Số lớn |
| | `t3-story` | Các đội lớn đưa design system và rule chung cho AI thay vì mỗi người tự học (Lesson 9 mục 1.4; Lesson 3 Context Library) | `lessons/09-ai-prototyping/assets/grab/`, `ant-design/`, `lessons/03-discover-the-problem/assets/example-context-library.webp` |
| | `t3-rework` | BetterUp và Stanford (HBR 09/2025): khoảng 40% nhận sản phẩm AI trông xong nhưng thiếu, mỗi lần mất khoảng hai giờ | Số lớn |
| | `t3-ask` | Questions from you | |
| 4 Trust | `t4-numbers` | Kim và cộng sự CHI 2025 (arXiv 2502.08554), Carnegie Mellon 2025, Lesson 5 mục 1.6 | Số lớn |
| | `t4-story` | Phép thử tắt AI: giải thích insight và chỉ ra mã quote làm căn cứ (Lesson 5 mục 1.6 và 1.7) | `lessons/05-research-you-can-trust/assets/insight-chain.html` |
| | `t4-fatigue` | Mệt vì kiểm tra output: BCG "Brain Fry" (HBR 03/2026) và điều học viên chia sẻ, ẩn danh | Line-art |
| | `t4-ask` | Questions from you | |
| 5 Speed | `t5-metr` | METR 07/2025 (16 developer, 246 task, chậm 19%) kèm giới hạn "công cụ đầu 2025"; DORA 2025 | Số lớn |
| | `t5-three-screens` | Ba màn hình dựng ở ba lần prompt, ba thanh điều hướng khác nhau (Lesson 9 mục 1.1) | Chụp từ Delivery App trong `lessons/09-ai-prototyping/assets/` |
| | `t5-trad-vs-ai` | So cách làm truyền thống với AI; Meincke 2025 (ý trùng 94%) | `lessons/07-explore-ideas/demo/traditional-vs-ai/*.png` |
| | `t5-ask` | Questions from you | |

---

### Task 1: Đối chiếu số liệu thứ cấp

**Files:**
- Modify: `course/guest-lectures/2027-01-09-bpm-ai-outlook/evidence-and-moments.md`

**Interfaces:**
- Produces: bảng "Số dùng được trên slide" ở cuối file, cột `số | nguồn | năm | nhãn`. Nhãn là `[Đã đối chiếu]` hoặc `[to confirm]`. Các task slide chỉ lấy số có nhãn `[Đã đối chiếu]`.

- [ ] **Step 1:** Mở bản gốc của Figma AI report 2025, McKinsey State of AI 2025, Kim và cộng sự (arXiv 2502.08554), Carnegie Mellon (Cash và Oppenheimer 2025), BCG và HBR "Brain Fry" (05/03/2026), BetterUp và Stanford (HBR 09/2025). Mỗi nguồn ghi lại con số đúng chữ của nguồn, không làm tròn.
- [ ] **Step 2:** Sửa nhãn trong file từ `[Thứ cấp]` sang `[Đã đối chiếu]` cho số đã khớp, giữ `[Thứ cấp]` kèm lý do cho số chưa mở được (ví dụ HBR bị chặn).
- [ ] **Step 3:** Thêm bảng "Số dùng được trên slide". Kiểm tra: mỗi dòng có đủ năm cột, và không có số BCG 14% nào lẫn giữa "nỗ lực tinh thần" với "tỷ lệ gặp brain fry".

### Task 2: Gom câu chuyện lớp học thành `talk-stories.md`

**Files:**
- Create: `course/guest-lectures/2027-01-09-bpm-ai-outlook/talk-stories.md`
- Read: `lessons/03-discover-the-problem/materials/discover-the-problem-lesson.md` (mục 2.3), `lessons/05-research-you-can-trust/materials/research-you-can-trust-lesson.md` (mục 1.5 đến 1.7), `lessons/07-explore-ideas/materials/explore-ideas-lesson.md` (mục 1.4), `lessons/09-ai-prototyping/materials/ai-prototyping-lesson.md` (mục 1.1, 1.4), `docs/research/reference/ai-strengths-and-limits.md`, `docs/research/reference/ai-mental-model.md`

**Interfaces:**
- Produces: mỗi slide ở bảng trên có một mục `## <slide id>` gồm bốn dòng: `Câu chuyện` (3 đến 5 câu kể theo giọng nói, ví dụ trước khái niệm), `Số hoặc ý chính`, `Nguồn trong repo` (đường dẫn file và mục), `Câu hỏi để khán giả đặt` (một câu hỏi mở để Winnie gợi nếu chưa ai hỏi).

- [ ] **Step 1:** Đọc các mục lesson trong danh sách Files và đối chiếu mô tả trong `evidence-and-moments.md`, vì file đó ghi một số mục là "mới đọc tiêu đề" (Lesson 9 mục 1.4 và 4.7).
- [ ] **Step 2:** Viết 19 mục theo bảng slide, qua skill `vi-edit`. Mục `t1-vn-market` lấy từ `vietnam-design-hiring-ai-2026.md` và nhắc nguồn chỉ là 20 tin LinkedIn.
- [ ] **Step 3:** Chạy `python3 /Users/winnie.nguyen/.claude/plugins/cache/skills/vietnamese-writing/1.4.1/skills/vi-edit/scripts/lint_vi.py course/guest-lectures/2027-01-09-bpm-ai-outlook/talk-stories.md`. Expected: 0 ERROR.

### Task 3: Dựng slide Theme 1 và Theme 2

**Files:**
- Create (artifact): `project/slides/t1-vn-market.html`, `t1-numbers.html`, `t1-story.html`, `t1-ask.html`, `t2-mental-model.html`, `t2-numbers.html`, `t2-story.html`, `t2-ask.html`
- Modify (artifact): `project/deck.json` (`order`, đặt mỗi cụm sau slide chính của theme)

**Interfaces:**
- Consumes: `talk-stories.md` (mục theo slide id) và bảng số của Task 1.
- Produces: slide dùng cùng khuôn với `t4-trace` (kicker, h2 72px, danh sách số hoặc ảnh lớn, notes đánh số theo thứ tự click). Slide `*-ask` dùng khuôn `t2-statement` nhưng nền trắng: một câu "What would you ask?" và line-art, không có khung chat.

- [ ] **Step 1:** Dựng 8 slide theo bảng, nền xen kẽ trắng và tím, không có hai slide đậm liền nhau. Ảnh upload bằng `upload_asset` (đường dẫn trong worktree).
- [ ] **Step 2:** Viết notes cho từng slide: câu dẫn vào slide, ý chính theo thứ tự click, và câu cuối là câu Winnie hỏi lại khán giả (lấy từ `talk-stories.md`).
- [ ] **Step 3:** Chạy `lint_vi.py` trên thư mục slide và `check_deck.py` trên thư mục project. Expected: 0 ERROR (WARN của `t1-shift` là cố ý).
- [ ] **Step 4:** Đưa lên artifact bằng `publish_files` (base_version mới nhất), xem lại slide trong khung xem. Ghi rõ slide nào chưa xem được.

### Task 4: Dựng slide Theme 3, 4, 5

**Files:**
- Create (artifact): `t3-amplifier`, `t3-story`, `t3-rework`, `t3-ask`, `t4-numbers`, `t4-story`, `t4-fatigue`, `t4-ask`, `t5-metr`, `t5-three-screens`, `t5-trad-vs-ai`, `t5-ask` (mỗi cái là `project/slides/<id>.html`)
- Modify (artifact): `project/deck.json`

**Interfaces:**
- Consumes: giống Task 3. `t4-fatigue` chỉ dùng điều học viên chia sẻ ở dạng ẩn danh ("một học viên Batch 1") và ghi rõ đây là bằng chứng định tính, không chứng minh nhân quả.

- [ ] **Step 1:** Dựng 12 slide, giữ nhịp nền như Task 3. `t5-metr` có dòng giới hạn "công cụ đầu 2025" trên cùng slide.
- [ ] **Step 2:** Viết notes như Task 3.
- [ ] **Step 3:** Chạy `lint_vi.py` và `check_deck.py`. Expected: 0 ERROR.
- [ ] **Step 4:** Đưa lên artifact và xem lại. Kiểm tra: không slide nào có chữ dưới 24px, không khối pinned nào tràn quá 952px.

### Task 5: Bỏ phần Activity khỏi deck cũ và brief

**Files:**
- Modify (artifact): `project/slides/t3-share.html`, `t4-poll.html`, `t4-trace.html` (đã bỏ chip), `t5-pick.html`, `t6-prompt.html`, `t7-habit.html`, `t8-course.html`, `cover.html` (notes), `project/deck.json`
- Modify: `course/guest-lectures/2027-01-09-bpm-ai-outlook/brief.md`

- [ ] **Step 1:** Quyết định với Winnie cho từng slide có khung chat hoặc poll: bỏ, hoặc đổi thành slide kể chuyện. Mặc định: `t6-prompt` bỏ, `t4-poll` đổi thành slide số liệu, `t3-share` và `t5-pick` đổi thành slide "Questions from you".
- [ ] **Step 2:** Xoá chip chat và sửa notes còn câu "gõ vào chat, chờ tôi đếm đến ba". Giữ link để lại thông tin ở `t8-course`, vì đó là lời mời quảng bá khoá, không phải Activity.
- [ ] **Step 3:** Sửa `brief.md`: bỏ phần "Cách tạo ping-pong" bằng poll và phòng nhỏ, thay bằng "Hỏi và đáp theo từng theme"; viết lại bảng khung 120 phút theo số slide mới.
- [ ] **Step 4:** `grep -rn "chat\|poll\|breakout\|phòng nhỏ" <thư mục slide>` rồi đọc từng kết quả. Expected: chỉ còn link thông tin ở `t8-course` và lời mời đặt câu hỏi.

### Task 6: Kiểm tra quyền dùng ảnh lớp học

**Files:**
- Read: `course/classes/batch-1/private/homework/`, ảnh Zoom trong `~/Desktop` do Winnie chọn

- [ ] **Step 1:** Chỉ dùng ảnh lớp học hoặc bài nộp khi Winnie chỉ rõ file và xác nhận học viên đồng ý. Không tự mở thư mục `private/homework/` để chọn.
- [ ] **Step 2:** Với ảnh được chọn: che tên, avatar, tên file trước khi upload. Kiểm tra: xem ảnh sau khi che, không còn tên người nào đọc được.
- [ ] **Step 3:** Ảnh chưa có xác nhận thì thay bằng ví dụ Delivery App hoặc line-art.

### Task 7: Kiểm tra cuối

- [ ] **Step 1:** Chạy `check_deck.py` trên bản tải về của cả deck và `lint_vi.py` trên mọi file Vietnamese đã đổi. Expected: 0 ERROR.
- [ ] **Step 2:** Đọc lại toàn bộ notes một lượt theo thứ tự slide, bắt chỗ lặp khuôn câu và chỗ nào Winnie nói quá 3 phút không có điểm dừng.
- [ ] **Step 3:** Báo Winnie: số slide mới, số `[to confirm]` còn lại, slide nào chưa xem hình, file nào lệch (brief, outline). Không commit.

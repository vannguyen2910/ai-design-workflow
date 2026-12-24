# BPM Talk: Storytelling Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Biến bài nói từ một danh sách năm theme thành một câu chuyện có mở, có căng, có trả lời.

**Architecture:** Một khoảnh khắc chạy suốt bài: AI trả 18 dòng, một dòng không đạt. Nó mở bài, được giải ở Theme 02 và quay lại ở slide cuối. Trong Theme 01, 02, 03 và 05, slide được xếp lại để tình huống đi trước, số liệu đi sau. Thêm hai slide, ẩn ba slide, không xoá gì.

**Tech Stack:** Slides artifact `b71f0c2a-8175-420b-8faf-b17373522e87`, file `project/deck.json` và `project/slides/<id>.html`.

**Spec:** Yêu cầu của Winnie ngày 2026-12-24: đặt mình vào vị trí người nói trước đông người ở một hội nghị và xem lại cách kể chuyện. Quyết định trước đó: câu cần nhớ là "Quy trình giữ, đầu ra đổi" và nằm ở đầu bài, nói 90 phút, hỏi đáp 30 phút, không có activity, link khoá học chỉ ở chat.

## Nhận xét khi nghe như khán giả

1. **Mở bài chưa có chuyện gì xảy ra.** Bốn slide đầu là nội quy hỏi đáp, lý lịch, câu kết luận và mục lục. Tình huống thật đầu tiên nằm ở slide 11.
2. **Câu hỏi chính chưa được trả lời.** Slide `themes` hỏi "vai trò của chúng ta nằm ở đâu?". Bài kết bằng bản đồ, một việc cho tuần này rồi cảm ơn, không quay lại câu hỏi đó.
3. **Chuyện hay nhất bị nói trước kết quả.** `t2-statement` kể luôn "18 dòng, một dòng sai", bốn slide sau `t2-story` mới kể chuyện đó.
4. **Sau Theme 05, bài nói bắt đầu lại.** `qa-5` nói "năm theme đã xong", rồi thêm bảy slide kỹ năng trước khi tới divider 06.
5. **Hỏi quá nhiều.** 48 trên 52 slide có "Câu hỏi cho lớp". Nghe đến lần thứ mười, người nghe không trả lời nữa.
6. **Giọng còn là giọng lớp học.** Notes vẫn có bài tập, đếm đến ba, "cả lớp", và nhiều đoạn "Giới hạn" đọc thành tiếng làm hụt ý chính.

Chỗ đã tốt, giữ nguyên: câu chuyển ở cuối mỗi `qa-*`, các slide một câu, thứ tự năm theme.

## Thứ tự mới

| Phần | Slide theo thứ tự |
|---|---|
| Mở | `cover`, **`t0-open`** (mới), `t1-statement`, `intro-winnie`, `themes` |
| 01 | `divider-01`, `t1-story`, `t1-shift`, `t1-process`, `t1-findings`, `t1-vn-market`, `t1-global-posts`, `qa-1` |
| 02 | `divider-02`, `t2-story`, `t2-statement`, `t2-mental-model`, `t2-brief`, `t2-junior`, `t2-junior-numbers`, `qa-2` |
| 03 | `divider-03`, `t3-rework`, `t3-share`, `t3-amplifier`, `t3-story`, `qa-3` |
| 04 | `divider-04`, `t4-trust-gap`, `t4-numbers`, `t4-story`, `t4-trace`, `t4-fatigue`, `qa-4` |
| 05 | `divider-05`, `t5-three-screens`, `t5-metr`, `t5-business-view`, `t5-trad-vs-ai`, `t5-pick`, `qa-5` |
| 06 | `divider-06`, `t8-bottleneck`, `t8-skills-map`, `t8-judge`, `t8-setup`, `t8-protect`, `t6-map`, `t8-one-task`, **`t9-close`** (mới), `end` |

Ẩn thêm: `t2-numbers`, `t8-hallucination`, `t8-data-numbers`. Deck còn 51 slide đang hiện. Các slide đang ẩn từ trước vẫn ẩn, giữ chỗ cạnh slide đứng trước nó.

## Global Constraints

- Chữ trên slide tiếng Anh, notes tiếng Việt qua `vietnamese-writing:vi-edit`, rồi `lint_vi.py` 0 ERROR. "chúng ta" cho cả nhóm, "bạn" cho người nghe.
- `t1-statement` vẫn là slide thứ 3, giữ nguyên chữ.
- Không thêm số mới, không bịa chuyện của Winnie, công ty hay học viên. Giữ nguồn, cỡ mẫu và `[to confirm]`.
- Không hoạt động lớp, không ghi thời lượng trên slide hay trong notes, không tên công cụ AI ngoài nguồn trích.
- Hai slide mới dùng kiểu slide một câu đã duyệt: nền trắng, chữ 96 đến 119px, một hình line-art, chữ nhỏ nhất 24px, khối cuối kết thúc trước y=952.
- Đọc lại bản đang chạy ngay trước khi lưu, giữ chữ Winnie vừa sửa.
- Không commit, không đồng bộ outline hay `brief.md` khi chưa được yêu cầu.

## Review Focus

- Notes nhắc sai chỗ sau khi đổi thứ tự ("slide sau", "phần vừa rồi", "tôi quay lại ở theme cuối"): mỗi câu như vậy phải đúng với slide đứng cạnh nó. Kiểm ở Task 2.
- Kể lộ kết quả: số 17 và cách tìm ra dòng lỗi chỉ xuất hiện từ `t2-story` trở đi. Kiểm ở Task 1.
- Bỏ câu nói về giới hạn làm số liệu nghe chắc hơn thật: giới hạn được chuyển chỗ, không bị xoá. Kiểm ở Task 3.
- Hai slide nền đậm đứng liền nhau sau khi đổi thứ tự: `check_deck.py` phải 0 WARN.
- Slide ẩn vẫn được nhắc trong notes: tìm nội dung của ba slide vừa ẩn trong notes còn lại.

---

### Task 1: Mở bài và kết bài

**Files:**
- Create: `project/slides/t0-open.html`, `project/slides/t9-close.html`
- Modify: `project/deck.json`, notes của `cover`, `t1-statement`, `intro-winnie`, `themes`, `end`

**Interfaces:**
- Produces: hình 18 dòng giống hệt nhau (lưới 3 cột, 6 hàng). `t0-open` để cả 18 dòng màu `#1a1325`; `t9-close` dùng lại hình đó, một dòng màu `#6b3fee`.

- [ ] **Step 1: `t0-open`.** Câu chính `AI gave us 18 rows.`, click 1 `One did not check out.` (tím). Notes: kể trong lớp, chúng ta nhờ AI tìm assumption trong một brief mẫu; vài giây sau có 18 dòng, dòng nào cũng gọn và có trích dẫn; một dòng không đạt; nhìn bằng mắt thì không biết dòng nào; "lát nữa tôi kể chúng ta tìm ra nó thế nào".
- [ ] **Step 2: `t9-close`.** Câu chính `The outputs changed.`, click 1 `The judgement is still yours.` (tím). Notes: quay lại 18 dòng; AI làm ra chúng trong vài giây, nhưng có người mở từng dòng ra đối chiếu; đó là câu trả lời cho câu hỏi đầu buổi về vai trò của chúng ta; dừng ở đó, không thêm ý mới.
- [ ] **Step 3: Notes bốn slide mở.** `cover`: một câu chào, bỏ câu hỏi và nội quy. `t1-statement`: bắt đầu từ 18 dòng vừa kể. `intro-winnie`: còn hai câu, một về việc đang làm, một về việc dạy. `themes`: thêm cách hỏi đáp và nguồn của năm theme (hai ý này đang ở `cover`), bỏ câu "mỗi theme có ba phần".
- [ ] **Step 4: `end`:** đổi "cả lớp" thành "các bạn", giữ link khoá học trong chat và mục `[to confirm]`.
- [ ] **Step 5: Kiểm tra.** Lint 0 ERROR, `check_deck.py` 0 ERROR 0 WARN, xem hai slide mới ở bề ngang 960px. Tìm "17" trong notes từ `cover` đến `divider-02`: không có.
- [ ] **Step 6: Lưu vào deck, gửi link và dừng lại** cho Winnie đọc thành tiếng phần mở và phần kết.

### Task 2: Xếp lại từng theme

**Files:**
- Modify: `project/deck.json` theo bảng "Thứ tự mới"; ba slide cần ẩn; notes của các slide đổi chỗ và slide đứng cạnh chúng

**Interfaces:**
- Consumes: `t0-open`, `t9-close` từ Task 1.

- [ ] **Step 1: Đổi `order` và ẩn ba slide.** Ý cần giữ chuyển sang: `t2-numbers` vào `t2-mental-model`, `t8-hallucination` vào `t4-trace`, `t8-data-numbers` vào `t8-protect`, đều nằm dưới dòng "Nếu có người hỏi:".
- [ ] **Step 2: Theme 01.** `t1-story` mở theme. `t1-shift` rút bài học từ câu hỏi bất ngờ vừa kể và bỏ mục 3, 4 (viết câu vai trò, gõ chat). `t1-vn-market` bỏ câu "Trước khi nói chuyện toàn cầu".
- [ ] **Step 3: Theme 02.** `divider-02` bỏ câu "Hai slide sau sẽ cho bạn tự thử". `t2-story` mở bằng "Quay lại 18 dòng lúc đầu buổi". `t2-statement` bỏ đoạn 18 dòng và bài tập hai bản nháp, chỉ còn bài học rút ra.
- [ ] **Step 4: Theme 03.** `t3-rework` mở theme bằng cảm giác của người nhận một bản trông như đã xong. `t3-story` kết theme bằng cách sửa: đưa cho AI một nguồn chung.
- [ ] **Step 5: Theme 05.** `t5-three-screens` mở theme. `t5-pick` là câu chốt sau số liệu, bỏ câu "Phần trước nói về lòng tin".
- [ ] **Step 6: Phần 06.** `qa-5` dẫn vào divider 06. `divider-06` mở bằng câu hỏi "vậy chúng ta đứng ở đâu?". `t8-bottleneck` trả lời: chỗ hẹp giờ là bước kiểm tra, tức là chỗ của chúng ta. `t8-skills-map` không nhắc Judge, Set up, Protect như ba nhóm riêng.
- [ ] **Step 7: Kiểm tra** như Task 1 Step 5. Đếm slide đang hiện: 51. Đọc notes liền mạch từ đầu đến cuối và sửa mọi câu nhắc sai slide đứng cạnh. Lưu.

### Task 3: Giọng người đứng nói

**Files:**
- Modify: notes của mọi slide đang hiện

**Interfaces:**
- Consumes: thứ tự ở Task 2.

- [ ] **Step 1: Bớt câu hỏi.** "Câu hỏi cho lớp" chỉ còn ở năm slide `qa-*`. Câu hỏi có sẵn trên divider thì đọc như câu hỏi tu từ. Các câu khác xoá khỏi notes.
- [ ] **Step 2: Bỏ dấu vết lớp học.** Xoá mọi câu đếm đến ba và bấm Enter, bài tập, "ở Lesson N" khi không cần cho câu chuyện.
- [ ] **Step 3: Chuyển phần giới hạn.** Các mục "Giới hạn", "Mức chắc chắn" và chi tiết phương pháp chuyển xuống cuối notes, dưới dòng "Nếu có người hỏi:". Giữ một câu nói thành tiếng ở `t5-metr` (kết quả cũ, đầu 2025), `t5-business-view` (hai khảo sát khác nhau) và `t1-vn-market` (20 tin, mẫu nhỏ).
- [ ] **Step 4: Kiểm tra.** Lint 0 ERROR. "Câu hỏi cho lớp" có ở đúng 5 slide. "bấm Enter" có ở 0 slide. Mọi con số và `[to confirm]` trước Task 3 vẫn còn trong notes sau Task 3, trừ câu bị xoá ở Step 1 và Step 2. Lưu.

## Winnie tập trước buổi nói

- Đọc thành tiếng `t0-open` và `t9-close` đến khi không cần nhìn notes.
- Chạy một lượt có bấm giờ. Nếu quá 90 phút, bỏ theo thứ tự: `t1-global-posts`, `t3-story`, `t8-setup`, `t5-trad-vs-ai`.
- Bốn câu chuyện của bạn vẫn để sau. Khi có, một chuyện ở công việc có thể thay `t0-open`, vì chuyện của chính bạn mạnh hơn chuyện trong lớp.

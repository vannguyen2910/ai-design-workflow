# BPM Talk: Diagrams and One-Message Slides Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Làm buổi nói cuốn hơn bằng cách đổi 12 slide nhiều chữ thành sơ đồ hoặc slide một câu.

**Architecture:** Đổi tại chỗ, không thêm slide, không đổi thứ tự. Deck vẫn hiện 52 slide. Số liệu và chi tiết rời khỏi slide thì chuyển vào speaker notes. Dựng ba slide mẫu trước, Winnie duyệt kiểu vẽ rồi mới làm chín slide còn lại.

**Tech Stack:** Slides artifact `b71f0c2a-8175-420b-8faf-b17373522e87`, file `project/slides/<id>.html`, sơ đồ vẽ bằng inline SVG.

**Spec:** Yêu cầu của Winnie ngày 2026-12-24 ("Improve bằng các diagram, system map, relationship map và các slide one message, tôi muốn cái talk more engaging") và các quyết định cùng ngày: câu chốt "The process barely changed. The outputs did.", nói 90 phút và hỏi đáp 30 phút, một lời kêu gọi ở cuối bài.

## Vì sao chọn 12 slide này

Xem cả deck cạnh nhau thì thấy ba kiểu lặp nhiều: hàng số lớn, danh sách bên trái và hàng ba card. Mỗi theme nên có đủ ba nhịp: **một câu, một hình, một câu chuyện**, rồi tới "Your questions".

| Theme | Một câu | Hình | Câu chuyện (giữ nguyên) |
|---|---|---|---|
| 01 | `t1-findings` | `t1-process`: handoff map | `t1-story` |
| 02 | `t2-junior-numbers` | `t2-brief`: relationship map | `t2-story` |
| 03 | `t3-rework` (giữ) | `t3-share`: vòng lan; `t3-amplifier`: sơ đồ khuếch đại | `t3-story` |
| 04 | `t4-story`, `t4-numbers`, `t4-fatigue` | `t4-trust-gap` (giữ) | `t4-trace` |
| 05 | `t5-pick` (giữ) | `t5-three-screens` (giữ) | `t5-trad-vs-ai` |
| Kỹ năng | `t8-judge` | `t8-bottleneck`: vẽ lại | không có |
| Kết | `t8-one-task` (giữ) | `t6-map`: system map | không có |

## Global Constraints

- Slide tiếng Anh, notes tiếng Việt qua `vietnamese-writing:vi-edit`, rồi `lint_vi.py` 0 ERROR. "chúng ta" cho cả nhóm, "bạn" cho người nghe.
- Slide một câu: tối đa 12 từ ở câu chính, cỡ chữ 96 đến 119px, một hình line-art, một dòng nguồn 24px. Không card, không danh sách.
- Sơ đồ: tối đa 9 node, 12 mũi tên, 4 lần click. Node nền trắng, viền `2px solid #1a1325`, bo 22px. Mũi tên `#1a1325`. Màu tím `#6b3fee` chỉ dành cho phần nói về con người hoặc đầu ra mới.
- Nền trắng cho cả 12 slide. Hai slide nền đậm không đứng liền nhau. Chữ nhỏ nhất 24px, khối cuối kết thúc trước y=952.
- Chữ trong sơ đồ là thẻ `<p>` đặt trên SVG, để Winnie sửa được trong deck.
- Giữ nguồn, năm, cỡ mẫu và `[to confirm]`. Không thêm số mới. Không bịa chuyện của Winnie, công ty hay học viên.
- Không hoạt động lớp, không ghi thời lượng.
- Đọc bản đang chạy ngay trước khi lưu. File nào Winnie vừa sửa thì giữ chữ của Winnie.
- Không commit, không đồng bộ outline hay `brief.md` khi chưa được yêu cầu.

## Review Focus

- Số liệu mất khi slide rút còn một câu: mọi số trên slide cũ phải còn trên slide mới hoặc trong notes. Kiểm bằng `check_numbers.py` ở từng task.
- Sơ đồ nhỏ quá khi xem qua Zoom: xem ảnh chụp ở bề ngang 960px, chữ nào không đọc được thì bớt node.
- Click không khớp lời nói: số mục trong notes bằng số lần click.
- Người nghe hỏi vặn "quy trình không đổi, sao công ty giỏi lại thiết kế lại workflow?": notes `t3-amplifier` phải có sẵn câu trả lời.
- Cùng một câu hiện trên hai slide: tìm từng câu chính trong cả deck, chỉ được thấy một lần.

---

### Task 1: Ba slide mẫu để duyệt kiểu vẽ

**Files:**
- Create: `<scratchpad>/viz/check_numbers.py`
- Modify: artifact `project/slides/t6-map.html`, `t2-brief.html`, `t4-story.html`

**Interfaces:**
- Produces: kiểu node, mũi tên và slide một câu mà Task 2 và Task 3 dùng lại; lệnh `check_numbers.py <old_dir> <new_dir>`, in `OK` hoặc liệt kê `<slide>: <số>` bị mất.

- [ ] **Step 1: Viết `check_numbers.py`.** Lấy mọi chuỗi khớp `\d[\d.,]*%?` trong phần chữ của slide cũ, bỏ qua SVG, thuộc tính style và số thứ tự đứng riêng. Báo lỗi nếu chuỗi không có trong slide mới hoặc notes mới. Tự kiểm: xoá `94` khỏi một bản sao thì script phải báo.

- [ ] **Step 2: `t6-map`, system map.** Title `Six steps, two layers`. Sáu trạm nằm trên một đường ngang, mũi tên vòng từ Test về Discover. Bốn click: trạm, lớp AI bên dưới, lớp You judge bên trên (tím), vai.

| Trạm | You judge (trên) | AI is faster (dưới) | Vai |
|---|---|---|---|
| Discover | Pick the question | Gathers material | BA · PO |
| Define | Choose the problem | Writes first insights | PO · BA |
| Explore ideas | Think first, then pick | Expands ideas | Designer |
| Visual direction | Pick the direction | Suggests styles | Designer |
| Prototype | Hold the rules | Builds screens | Designer · PO |
| Test | Watch users, decide | Groups feedback | BA · PO · Designer |

- [ ] **Step 3: `t2-brief`, relationship map.** Title giữ nguyên. Click 1, bên trái: `Product` → `Brief` → `Design`, dòng dưới `Fast, but you may solve the wrong problem`. Click 2, bên phải: `Product`, `Business`, `Design` ở ba góc tam giác, mũi tên hai chiều giữa từng cặp, ở giữa là `The problem` (tím), dòng dưới `Slower, but it’s the right problem`. Trong notes, bỏ hai câu tự nhắc "Đừng hứa là cuộc họp đó…" và "Nếu quá giờ…".

- [ ] **Step 4: `t4-story`, một câu.** Câu chính `Switch AI off.` và `Can you still explain it?` (tím). Hình: công tắc đang tắt. Năm điều làm insight nghe mạnh hơn thực tế và chuỗi insight, quote, transcript chuyển hết vào notes.

- [ ] **Step 5: Kiểm tra.** `lint_vi.py`: 0 ERROR. `check_deck.py` trên cả deck: 0 ERROR. `check_numbers.py`: `OK`. Chụp từng slide ở bề ngang 960px và đọc được mọi chữ.

- [ ] **Step 6: Lưu ba slide vào deck, gửi link và dừng lại.** Chỉ làm Task 2 khi Winnie đồng ý với kiểu vẽ.

### Task 2: Bốn sơ đồ còn lại

**Files:**
- Modify: artifact `project/slides/t1-process.html`, `t3-share.html`, `t3-amplifier.html`, `t8-bottleneck.html`

**Interfaces:**
- Consumes: kiểu node, mũi tên và `check_numbers.py` từ Task 1.

- [ ] **Step 1: `t1-process`, handoff map.** Title `New outputs`. Bốn node trên một hàng: `Research` → `PO and BA` → `Designer` → `Developers`. Mỗi mũi tên có đầu ra cũ màu xám ở dưới và đầu ra mới màu tím ở trên, mỗi click một mũi tên.

| Mũi tên | Before | Now |
|---|---|---|
| Research → PO and BA | Sticky notes, Powerpoint report | AI groups, you check the transcript |
| PO and BA → Designer | Notion or Confluence page | Markdown file |
| Designer → Developers | Figma file | HTML handoff |

Giữ dòng chốt `What do you hand over now?`. Thứ tự mục trong notes đổi theo sơ đồ.

- [ ] **Step 2: `t3-share`, vòng lan.** Title giữ nguyên. Bốn vòng tròn đồng tâm, từ trong ra ngoài: `Only me`, `One friend`, `The team channel`, `A team demo` (tím), mỗi click một vòng. Bỏ ảnh nền và dòng ghi nguồn ảnh.

- [ ] **Step 3: `t3-amplifier`, sơ đồ khuếch đại.** Title giữ nguyên. Hai hàng, mỗi click một hàng: `Strong team` → `AI` → `Faster`; `Team with problems` → `AI` → `Bigger problems`. Click 3: `~3× more likely to have redesigned their workflows`, ghi rõ là nhóm AI high performers của McKinsey. Số `~6%` chuyển vào notes. Nguồn trên slide giữ cả McKinsey và DORA. Thêm vào notes: các bước vẫn vậy, còn cách làm và người làm trong từng bước thì đổi.

- [ ] **Step 4: `t8-bottleneck`, tự vẽ lại.** Hai ống nằm ngang, mỗi click một ống. `Before AI`: ống hẹp ở `Implementation`. `After AI`: `Implementation` rộng, hẹp ở `Checking` (tím), các chấm dồn lại trước đoạn hẹp. Bỏ hai ảnh chưa rõ tác giả. Notes vẫn nói đây là hình minh hoạ, ý tưởng lấy từ một hình lưu truyền trên mạng, không phải số liệu.

- [ ] **Step 5: Kiểm tra** như Task 1 Step 5, rồi lưu bốn slide.

### Task 3: Năm slide một câu còn lại

**Files:**
- Modify: artifact `project/slides/t1-findings.html`, `t2-junior-numbers.html`, `t2-junior.html`, `t4-numbers.html`, `t4-fatigue.html`, `t8-judge.html`

**Interfaces:**
- Consumes: kiểu slide một câu và `check_numbers.py` từ Task 1.

- [ ] **Step 1: Dựng năm slide.** Mọi chi tiết khác trên slide cũ chuyển vào notes.

| Slide | Câu chính | Hình | Dòng nguồn |
|---|---|---|---|
| `t1-findings` | `91%` rồi `of surveyed designers use AI every week` | lịch bảy ngày có dấu tích | Survey of 900+ designers, 2026 · 54% a year earlier |
| `t2-junior-numbers` | How you use AI matters more than whether you do. | hai lối đi từ một điểm | Shen and Tamkin, Anthropic, 2026 · 52 developers, early result |
| `t4-numbers` | Ask for sources, not explanations. | trang giấy có dấu dẫn nguồn | Kim et al., CHI 2025 · 308 people (abstract read) |
| `t4-fatigue` | Checking is work. Plan time for it. | đồng hồ cạnh danh sách kiểm | BCG in HBR, March 2026 · 1,488 US workers, self-reported |
| `t8-judge` | Not checked yet? Not ready to send. | phong bì chưa dán | Judgement · Validation · Critical thinking |

- [ ] **Step 2: `t2-junior`:** bỏ dòng `Not a verdict: how you use AI matters more than whether you do.` trên slide, vì slide sau nói câu đó.

- [ ] **Step 3: Kiểm tra** như Task 1 Step 5. Tìm từng câu chính trong cả deck, mỗi câu chỉ hiện trên một slide. Lưu sáu file.

- [ ] **Step 4: Xem cả deck cạnh nhau** (52 slide đang hiện) và báo Winnie chỗ nào còn ba slide liền nhau cùng một kiểu bố cục.

## Winnie cần đưa

Sơ đồ giúp người nghe dễ theo, còn câu chuyện mới giữ họ ở lại. Bốn câu chuyện sau chưa có và không ai viết thay được: một lần ở công việc đầu ra đổi mà quy trình giữ, chỗ học viên hay vấp, một quan niệm về AI bạn không đồng ý, và một điều bạn còn lo. Khi có, đưa vào notes của `t1-process`, `t4-trace`, `t5-pick` và `t8-one-task`.

# BPM Junior and Fresher Slide Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thêm vào deck BPM một slide chính và một slide số liệu giải thích vì sao AI đang gây khó cho Junior và Fresher, dựa trên nguồn đã mở lại.

**Architecture:** Hai slide mới nằm cuối Theme 02 (Human judgement), sau `t2-story` và trước `t2-ask`. Slide chính theo mẫu "danh sách số" (ba hàng, một ý mỗi hàng), slide số liệu theo hàm `stats()` trong `gen6.py`, nền trắng để không đứng cạnh `t2-numbers` (nền tím). Một thứ nổi nhất mỗi slide.

**Tech Stack:** Artifact Slides (`project/slides/<id>.html`, `deck.json`), `gen6.py` trong scratchpad, `lint_vi.py`, `check_deck.py`.

**Spec:** Tin nhắn của Winnie ngày 2026-12-21 (ba ý về Junior và Fresher), `docs/superpowers/plans/2026-12-21-bpm-talk-enrichment.md`, `course/guest-lectures/2027-01-09-bpm-ai-outlook/evidence-and-moments.md`.

## Global Constraints

- Slide tiếng Anh, notes tiếng Việt. Xưng hô "chúng ta" cho cả nhóm, "bạn" khi nói trực tiếp.
- Không ghi thời lượng trên slide. Không dùng tên công cụ AI cụ thể. Tên Anthropic chỉ xuất hiện như tên nguồn trích.
- Chữ nhỏ nhất 24px. Chỉ dùng cỡ đã có: kicker 24, title 72, item 40 đến 44, body 28, số 119.
- Hai slide nền đậm không đứng liền nhau. Nền vàng chỉ cho divider.
- Giữ `[to confirm]` và mức chắc chắn của nguồn. Không nêu tên hay dữ liệu học viên.
- Chỉ sửa khi Winnie yêu cầu đồng bộ. Không commit.

## Kết quả research (đã mở lại nguồn gốc, 2026-12-21)

| Ý của Winnie | Bằng chứng | Mức chắc chắn |
|---|---|---|
| 1. Chưa đủ kinh nghiệm để biết đúng sai | Shen và Tamkin (Anthropic), 29/1/2026: 52 lập trình viên chủ yếu là junior học một thư viện mới. Nhóm có AI đạt 50% bài kiểm tra, nhóm tự code đạt 67% (trang gốc ghi cả "about 65%" trên biểu đồ). Khác biệt lớn nhất ở câu debug. Thời gian làm bài không khác biệt có ý nghĩa. Tác giả ghi rõ: mẫu nhỏ, đo ngay sau bài, kết quả sơ bộ. | Đã đọc trang gốc |
| 2. Tin tuyệt đối kết quả AI | Xu và cộng sự, Nature Medicine 2026 (qua MIT News, 4/8/2026): người không chuyên tin lời giải thích của AI dù đúng hay sai, và tự tin hơn khi sai. Bác sĩ không bị kéo theo câu trả lời sai và làm tốt nhất khi chỉ thấy dự đoán. Người phụ thuộc nhiều nhất là người kém nhất khi không có AI. Cỡ mẫu không có trong bài báo. | Đã đọc bản tin của MIT, chưa đọc paper |
| 3. Vào team có sẵn AI chỉ dùng lại setup của người khác | Không tìm thấy nghiên cứu đo trực tiếp ý này, càng không với designer. Có lập luận gần nhất: BCG X cho rằng junior "ship code without understanding it" và vòng học việc cũ (việc nhỏ, debug, code review) đang mất. Cùng bài ghi 38% lãnh đạo kỹ thuật nói AI giảm thời gian mentor trực tiếp cho junior (LeadDev, gần 900 kỹ sư). Anthropic: ba kiểu dùng giao hết cho AI điểm dưới 40%. | BCG chỉ đọc qua bản tóm tắt, số LeadDev chưa mở. Coi ý 3 là **quan sát và lập luận, không phải số liệu** |
| Bối cảnh tuyển dụng | Stanford Digital Economy Lab, bản 12/8/2026: người 22 đến 25 tuổi trong nghề phơi nhiễm AI cao có việc làm thấp hơn 19% so với nhóm ít phơi nhiễm, dữ liệu lương ADP của Mỹ đến tháng 6/2026. Giảm chủ yếu qua việc tuyển ít người trẻ. Tác giả gọi đây là chỉ báo sớm, mô tả, không phải nhân quả. Khoảng cách thu hẹp khi tính đến học vấn và có xu hướng trước khi AI phổ biến. | Đã đọc trang gốc, số của Mỹ |
| Nên bỏ | D&AD 2026 (64% nhà nghề nói AI đổi vai trò junior): trang Campaign trả 403, chưa mở được. Các số "71% tin UX entry-level giảm" từ LinkedIn không có nguồn. Số Adaptavist "bảy trên mười lo junior phụ thuộc" chỉ thấy qua tóm tắt tìm kiếm, bài ITPro không chứa số đó. | Không dùng trên slide |

**Điểm cân bằng nên giữ:** Anthropic ghi "dùng AI không đảm bảo điểm thấp". Ba kiểu dùng giữ được việc học (hỏi khái niệm, yêu cầu code kèm giải thích, sinh code rồi hỏi lại) đạt từ 65% trở lên, nhưng mỗi nhóm chỉ 2 đến 7 người. MIT gợi ý để người dùng tự đưa giả thuyết trước rồi mới xem gợi ý của AI.

## Review Focus

- Người nghe là BA, PO, Designer, nhiều người là senior hoặc lead đang mentor junior: slide phải có phần dành cho họ, không chỉ nói về junior.
- Nghiên cứu về lập trình viên và bác sĩ bị đọc thành "designer cũng vậy": notes phải nói rõ đây là nghiên cứu ngành khác.
- Số 19% của Mỹ bị đọc thành thị trường Việt Nam: slide ghi rõ "US payroll data".
- Slide gây hoảng cho fresher trong phòng: có một dòng chốt "cách dùng quan trọng hơn việc có dùng hay không".
- Ý 3 bị đọc như một kết quả nghiên cứu: notes ghi đây là quan sát của Winnie và lập luận từ BCG, kèm `[to confirm]`.

## Nội dung đề xuất

### Slide A: `t2-junior` (nền trắng, mẫu danh sách số)

- Kicker: `Theme 02 · Early career`
- Title: `The junior gap`
- Ba hàng, mỗi hàng một số, tên ý 40px, một dòng mô tả 28px:
  1. **No yardstick yet** / Too little experience to tell right from wrong
  2. **Trust by default** / A confident answer becomes the answer
  3. **Someone else’s setup** / On a team with AI built in, you reuse it without knowing why it works
- Dòng chốt 28px: `Not a verdict: how you use AI matters more than whether you do.`
- Nguồn 24px: `Shen and Tamkin 2026 · Xu et al., Nature Medicine 2026 · other fields, small samples`
- Click: hàng 1, 2, 3, rồi dòng chốt.

Notes (tiếng Việt, đọc được ngay):

> Phần này tôi muốn nói riêng về các bạn Junior và Fresher, và cho những ai đang dẫn dắt họ.
>
> 1. No yardstick yet
> - Muốn kiểm tra kết quả của AI thì bạn cần biết đúng trông như thế nào. Người mới chưa có thước đo đó vì chưa gặp đủ trường hợp sai.
>
> 2. Trust by default
> - Khi không có thước đo, câu trả lời nghe chắc chắn sẽ thành câu trả lời. Một nghiên cứu về chẩn đoán da liễu, đăng trên Nature Medicine năm 2026, cho thấy người không chuyên tin lời giải thích của AI dù đúng hay sai, còn bác sĩ thì không bị kéo theo câu sai. Đây là nghiên cứu ngành y, nhưng cơ chế thì chúng ta quen: càng ít kinh nghiệm càng dễ tin.
>
> 3. Someone else’s setup
> - Nhiều bạn vào team đã có sẵn AI, có prompt chung, có rule, có design system dựng sẵn. Các bạn chạy được ngay, nhưng đang dùng lại setup của người khác và chưa hiểu vì sao nó chạy. Khi setup đó sai hoặc không hợp với bài toán mới, bạn không biết chỗ nào để sửa. [to confirm: đây là quan sát và lập luận, chưa có nghiên cứu đo trực tiếp với designer. BCG X viết gần ý này về junior kỹ thuật]
>
> Đừng đọc đây là bản án. Nghiên cứu của Anthropic năm 2026 với 52 lập trình viên cho thấy kiểu dùng quyết định kết quả: ai hỏi AI để hiểu thì giữ được việc học, ai giao hết cho AI thì điểm thấp. Mẫu nhỏ, đo ngay sau bài, nên kết quả còn sơ bộ.
>
> Câu hỏi cho lớp: nếu bạn dẫn một Junior, bạn sẽ để bạn ấy tự làm trước hay dùng AI trước?

### Slide B: `t2-junior-numbers` (nền trắng, hàm `stats()`)

- Kicker: `Theme 02 · The evidence`
- Title: `What studies show`
- Hai số 119px:
  - `50% vs 67%` / quiz score, AI group against hand-coding group, 52 mostly junior developers learning a new library
  - `19%` / lower employment for ages 22 to 25 in AI-exposed jobs than in less-exposed ones, US payroll data to June 2026
- Dòng 28px: `Both are early signals. The authors call them preliminary or descriptive, not causal.`
- Nguồn: `Shen and Tamkin, Anthropic, Jan 2026 · Brynjolfsson, Chandar and Chen, Stanford, Aug 2026`

Notes: nêu từng số, nói rõ mẫu nhỏ, đo ngay sau bài, số của Mỹ, khoảng cách thu hẹp khi tính đến học vấn. Ở Việt Nam chúng ta chưa có số tương đương. Kết bằng câu hỏi cho lớp có dấu hỏi.

## Tasks

### Task 1: Dựng hai slide trong `gen6.py`

**Files:**
- Modify: `/private/tmp/claude-503/s/432928399991/scratchpad/deck2/gen6.py`
- Create: `p6/slides/t2-junior.html`, `p6/slides/t2-junior-numbers.html`

**Interfaces:**
- Consumes: `stats(id,dark,k,title,items,source,notes,quote)`, `rows(l,top,w,items,rh,start,tsz)`, `P`, `kick`, `h2`, `sec`, `foot`, `NB`
- Produces: hai file slide, id `t2-junior` và `t2-junior-numbers`

- [ ] **Step 1: Thêm `t2-junior`** bằng `rows(96,300,1728,[...],170,1,40)` cho ba hàng, dòng chốt pinned `top:820` cỡ 28px màu `#3d3552`, `foot(...)` ở `top:900`, `data-build-in` đến `rise 4`.
- [ ] **Step 2: Thêm `t2-junior-numbers`** bằng `stats('t2-junior-numbers',False,...)` với hai số trên.
- [ ] **Step 3: Chạy** `python3 gen6.py`. Expected: hai file mới trong `p6/slides/`, không lỗi.

### Task 2: Notes, lint, kiểm tra

**Files:**
- Modify: hai file slide vừa tạo (phần `<aside>`)

- [ ] **Step 1: Viết notes** theo phần "Nội dung đề xuất", đi qua chuỗi `vi-edit`.
- [ ] **Step 2: Lint.** Run: `python3 /Users/winnie.nguyen/.claude/plugins/cache/skills/vietnamese-writing/1.4.1/skills/vi-edit/scripts/lint_vi.py p6/slides` Expected: `0 lỗi (ERROR)`.
- [ ] **Step 3: Xem bố cục** bằng `view.py` và trang xem thử cục bộ. Expected: một thứ nổi nhất mỗi slide, không đè dòng nguồn, `top+height <= 952`.
- [ ] **Step 4: Kiểm tra deck.** Run: `python3 /Users/winnie.nguyen/.claude/plugins/cache/skills/teaching/1.7.5/skills/teaching-slide-deck/scripts/check_deck.py chk2` Expected: `0 ERROR`.

### Task 3: Đưa lên artifact

**Files:**
- Modify: `project/deck.json` (artifact `b71f0c2a-8175-420b-8faf-b17373522e87`), thêm hai file slide

- [ ] **Step 1: Đọc lại `deck.json` live** và `get_artifact` lấy version mới nhất, vì Winnie sửa trực tiếp.
- [ ] **Step 2: Gửi hai file** bằng `publish_files` mode `patch`, không truyền `shared_live`.
- [ ] **Step 3: Chèn vào `order`** sau `t2-story`, trước `t2-ask`, bằng `edit_version` với đoạn khớp chính xác.
- [ ] **Step 4: Kiểm tra** không có hai slide nền đậm liền nhau quanh vị trí chèn (`t2-numbers` tím, `t2-story` trắng, hai slide mới trắng).

### Task 4: Ghi nguồn vào file bằng chứng

**Files:**
- Modify: `course/guest-lectures/2027-01-09-bpm-ai-outlook/evidence-and-moments.md`

- [ ] **Step 1: Thêm bốn dòng** (Anthropic, Nature Medicine qua MIT News, Stanford, BCG X) vào bảng "Số dùng được trên slide", kèm mức chắc chắn và giới hạn trong bảng research ở trên.
- [ ] **Step 2: Chạy lint** trên file. Expected: 0 ERROR.

## Câu hỏi cần Winnie quyết

1. Một slide hay hai? Tôi đề xuất hai: slide A nói ba ý của bạn, slide B giữ số liệu để slide A khỏi nặng chữ. Nếu chỉ muốn một, bỏ slide B và giữ nguồn ở dòng cuối slide A.
2. Vị trí: cuối Theme 02 (hai ý đầu thuộc "phán đoán"), hay tách ý 3 sang Theme 03 (văn hoá đội)? Tôi đề xuất giữ cả ba ở Theme 02 để slide không bị cắt đôi.
3. Ý 3 là quan sát của bạn. Bạn có ví dụ thật nào, ẩn danh, để thay cho lập luận?

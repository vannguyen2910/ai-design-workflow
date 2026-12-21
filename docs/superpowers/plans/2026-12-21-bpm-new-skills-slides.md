# BPM New Skills Slides Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thêm một cụm slide trả lời câu hỏi "để hội nhập với AI, chúng ta cần chuẩn bị những kỹ năng mới nào", gom tám kỹ năng của Winnie cùng vài kỹ năng bổ sung từ research.

**Architecture:** Một slide tổng quan `t8-skills-map` (statement hoặc bản đồ ba nhóm), rồi ba slide nhóm dạng ba hàng đánh số (cùng khuôn `t2-junior`), và một slide số liệu riêng cho Data safety. Mỗi kỹ năng có một dòng nói "việc cụ thể bạn làm", gắn với bài của khoá khi có.

**Tech Stack:** Artifact Slides (`project/slides/<id>.html`, `deck.json`), `gen6.py` trong scratchpad (`jrow`, `stats`, `NB`), `lint_vi.py`, `check_deck.py`.

**Spec:** Tin nhắn của Winnie ngày 2026-12-21 (tám kỹ năng và yêu cầu research thêm), `lessons/*/materials/*-lesson.md` (bảng đối chiếu bên dưới).

## Global Constraints

- Slide tiếng Anh, notes tiếng Việt. "chúng ta" cho cả nhóm, "bạn" khi nói trực tiếp.
- Không thời lượng trên slide. Không tên công cụ AI cụ thể (tên nguồn trích như Anthropic được phép).
- Chữ nhỏ nhất 24px. Cỡ đã có: kicker 24, title 72, item 40 đến 44, body 28, số 119.
- Tiêu đề 2 đến 3 chữ. Prompt và câu hỏi role-neutral (phòng có BA, PO, Designer).
- Mỗi slide một thứ nổi nhất. Hai slide nền đậm không liền nhau. Nền vàng chỉ cho divider.
- Giữ `[to confirm]`, nguồn và mức chắc chắn. Không commit, không đồng bộ outline hoặc lesson khi chưa được yêu cầu.

## Tám kỹ năng của Winnie, đối chiếu với khoá học

| Kỹ năng | Đã có trong khoá | Ghi chú |
|---|---|---|
| GitHub | Lesson 1 mục 6: từ vựng, repo, publish hub thành live site | Dạng "đọc được repo, commit, pull request", chưa cần gõ lệnh |
| Automation workflow | Lesson 2 mục 2.4 Safe automation; có prompt injection và "lethal trifecta" | Khoá dạy kiểm tra trước khi cho chạy |
| Judgement | Lesson 0 (theme Human Judgement), Lesson 1 | Trùng Theme 02 của buổi nói |
| Validation | Lesson 5 (validator thật ở hai điểm), Lesson 3 | Phép thử: tắt AI đi, giải thích được insight và chỉ ra mã quote |
| Rules và skills cho AI | Lesson 1 mục 2 và mục 4 (rules file, SKILL.md, README, AGENTS.md) | Có sẵn |
| AI principles | Chưa thấy bài riêng. Lệnh tìm "principles" chỉ khớp từ chung | [to confirm: Winnie muốn nói nguyên tắc cá nhân khi dùng AI, chính sách công ty, hay đạo đức AI] |
| Data safety | Lesson 2 mục 2: dữ liệu đi đâu, thứ không nên đưa vào, guardrail | Có sẵn |
| Critical thinking | Lesson 5 (câu về người tin AI nhiều hơn tự báo cáo ít tư duy phản biện) | Gần Judgement và Validation, nên gom nhóm |

## Research thêm: kỹ năng nên bổ sung

Tôi chỉ đọc phần tóm tắt trong kết quả tìm kiếm, **chưa mở trang gốc**. Mỗi số hoặc khung dưới đây phải mở nguồn rồi mới đưa lên slide (Task 1).

| Gợi ý bổ sung | Căn cứ | Mức chắc chắn |
|---|---|---|
| **Delegation**: quyết định việc nào giao cho AI, việc nào tự làm | Khung AI Fluency của Anthropic (Dakan và Feller) có bốn năng lực: Delegation, Description, Discernment, Diligence. Tài liệu Anthropic ghi giấy phép CC BY-NC-SA 4.0 | Khung chính thức, cần mở PDF gốc. Bản tóm tắt của UT ghi nhầm định nghĩa Diligence, không dùng bản đó |
| **Description và context**: mô tả mục tiêu và đưa đúng ngữ cảnh cho AI | Cùng khung 4D. Bài viết của practitioner phân biệt "context stuffing" với "context engineering" | Khung: chắc. Bài practitioner: quan điểm, không phải nghiên cứu |
| **Discernment**: đánh giá output có đúng và có ích không | Cùng khung 4D. Gần như là tên khác của Judgement cộng Validation | Nên gộp vào nhóm Judge, không thêm hàng riêng |
| **Diligence và accountability**: chịu trách nhiệm cho thứ mình dùng và chia sẻ | Cùng khung 4D. Một bài về PM nói lớp judgement phụ thuộc vào bối cảnh và trách nhiệm giải trình | Khung: chắc. Bài PM: quan điểm |
| **Analytical thinking, curiosity, resilience** | WEF Future of Jobs 2025 (công bố 7/1/2025): analytical thinking là core skill số một, khoảng 7 trên 10 công ty xếp thiết yếu; resilience, flexibility, agility xếp hai; AI và big data tăng nhanh nhất | Lấy từ trang tóm tắt của WEF trong kết quả tìm, cần mở báo cáo gốc. Số "69%" trên LinkedIn là bản chép lại, không dùng |
| **Data safety (số liệu)** | Nhiều khảo sát 2026: PagerDuty (4/2026, 1.250 người), Zapier (5/2026, 1.005 người Mỹ, 79% từng nhập thông tin nhạy cảm như đăng nhập), BlackFog (49% dùng AI không xin phép), CybSafe (52% chưa được đào tạo dùng AI an toàn) | Khảo sát do vendor tài trợ, mẫu và cách hỏi khác nhau, không so được với nhau. Chỉ dùng một khảo sát, ghi rõ nguồn và mẫu |

Chưa tìm được nghiên cứu nào nói riêng về designer. Phần lớn nguồn về PM là blog và quan điểm. Notes nói rõ đây là khung và quan điểm nghề, không phải kết quả đo.

## Review Focus

- Người nghe thấy tám đến mười một kỹ năng và không nhớ gì: gom thành ba nhóm, mỗi nhóm một câu hỏi, không quá ba hàng mỗi slide.
- "Phải học thêm GitHub, automation" nghe như áp lực với BA và PO: notes nói mức cần là đọc hiểu và biết hỏi, không phải thành dev.
- Slide thành danh sách "việc phải học" khô: mỗi hàng có một việc cụ thể làm được trong tuần này.
- Kỹ năng trùng Theme 02, 04, 05 đã nói trước đó: slide tổng quan ghi rõ "đã gặp ở Theme N", không giảng lại.
- Số liệu data safety bị đọc thành số của Việt Nam: ghi mẫu là người đi làm ở Mỹ.
- Slide quảng bá khoá quá lộ: chỉ ghi "có trong Lesson N" ở footer, không bán trong thân slide.

## Nội dung đề xuất

### Cách gom

| Nhóm | Câu hỏi | Kỹ năng | Đã gặp ở |
|---|---|---|---|
| **Judge** | Tôi biết output này đúng không? | Judgement, Validation, Critical thinking (gộp Discernment) | Theme 02 |
| **Set up** | Tôi dạy AI làm việc theo cách của team thế nào? | Rules and skills, GitHub, Automation workflow (thêm Delegation, Context) | Theme 03, Theme 04 |
| **Protect** | Tôi dùng AI mà không gây hại cho người khác và cho mình? | Data safety, AI principles (thêm Accountability) | Theme 04 |

### Slide 1: `t8-skills-map` (nền trắng, statement kèm ba cột)

- Kicker: `Theme 06 · Skills`. Title: `Three new skills`.
- Ba khối pinned, mỗi khối: tên nhóm 44px, câu hỏi 28px, ba kỹ năng 28px.
- Dòng chốt 28px: `Learn to judge, set up and protect. The tools will keep changing.`
- Click: Judge, Set up, Protect, dòng chốt.

### Slide 2: `t8-judge` (ba hàng đánh số)

| Hàng | Tiêu đề | Việc cụ thể |
|---|---|---|
| 01 | Judgement | Quyết định cái nào quan trọng với người dùng, AI không tự biết |
| 02 | Validation | Đối chiếu kết quả với nguồn gốc, ví dụ transcript, trước khi tin |
| 03 | Critical thinking | Hỏi "dựa vào đâu" trước khi chấp nhận một câu trả lời trôi chảy |

Footer: `Lessons 0, 3, 5 of the course`. Liên hệ `t2-junior`: đây là chỗ bạn Junior thiếu thước đo.

### Slide 3: `t8-setup` (ba hàng đánh số)

| Hàng | Tiêu đề | Việc cụ thể |
|---|---|---|
| 01 | Rules and skills | Viết quy tắc làm việc thành file để AI đọc, không nhắc lại mỗi lần |
| 02 | GitHub | Đọc được repo, biết commit và pull request để review thứ AI làm |
| 03 | Automation | Kiểm tra trước khi cho chạy, để AI soạn nháp còn người bấm gửi |

Footer: `Lessons 1, 2 of the course`.

### Slide 4: `t8-protect` (ba hàng đánh số)

| Hàng | Tiêu đề | Việc cụ thể |
|---|---|---|
| 01 | Data safety | Biết dữ liệu đi đâu sau khi bấm gửi, thứ nào không đưa vào |
| 02 | AI principles | [to confirm: nguyên tắc cá nhân, chính sách công ty hay đạo đức AI] |
| 03 | Accountability | Mình ký tên dưới thứ mình gửi đi, dù AI viết |

Footer: `Lesson 2 of the course`. Hàng 02 chờ Winnie trả lời câu hỏi 3.

### Slide 5 (tuỳ chọn): `t8-data-numbers` (nền trắng)

Một số lớn lấy từ **một** khảo sát đã mở nguồn (nguồn đang xét: Zapier 5/2026, 79% từng nhập thông tin nhạy cảm vào AI), một dòng nói mẫu và giới hạn, dòng chốt "Most had no rule to follow." chỉ dùng nếu nguồn nói vậy.

### Notes mẫu cho `t8-skills-map` (tiếng Việt)

> Phần trước chúng ta nói AI làm nhanh phần nháp, còn phán đoán là việc của người. Slide này trả lời câu: vậy chuẩn bị gì? Tôi gom thành ba nhóm.
>
> 1. Judge
> - Biết output đúng hay sai: phán đoán, kiểm chứng, tư duy phản biện. Nhóm này chúng ta đã gặp ở Theme 02.
>
> 2. Set up
> - Dạy AI làm việc theo cách của team: viết rules và skills, dùng GitHub để review, và dựng automation. Bạn không cần thành dev, chỉ cần đọc hiểu và biết hỏi.
>
> 3. Protect
> - Dùng AI mà không làm lộ dữ liệu của người khác, và chịu trách nhiệm cho thứ mình gửi đi.
>
> Công cụ sẽ còn đổi, ba nhóm này thì ít đổi hơn. [to confirm: đây là cách gom của Winnie và tôi, dựa trên khung AI Fluency và nội dung khoá, chưa phải kết quả khảo sát]
>
> Câu hỏi cho lớp: trong ba nhóm này, nhóm nào bạn thấy mình đang yếu nhất?

## Tasks

### Task 1: Mở nguồn gốc trước khi dùng

**Files:**
- Modify: `course/guest-lectures/2027-01-09-bpm-ai-outlook/evidence-and-moments.md` (thêm mục "Kỹ năng mới (đối chiếu 2026-12-21)")

- [ ] **Step 1:** Mở PDF khung AI Fluency của Anthropic, chép đúng định nghĩa bốn năng lực và giấy phép.
- [ ] **Step 2:** Mở báo cáo WEF Future of Jobs 2025 mục Skills outlook, xác nhận "analytical thinking top core skill" và tỷ lệ công ty.
- [ ] **Step 3:** Chọn **một** khảo sát data safety, mở trang gốc, ghi mẫu, thời điểm, nhà tài trợ. Bỏ số nào không đọc được trang gốc.
- [ ] **Step 4:** Chạy lint. Run: `python3 /Users/winnie.nguyen/.claude/plugins/cache/skills/vietnamese-writing/1.4.1/skills/vi-edit/scripts/lint_vi.py <file>` Expected: `0 lỗi (ERROR)`.

### Task 2: Dựng slide trong `gen6.py`

**Files:**
- Modify: `/private/tmp/claude-503/s/432928399991/scratchpad/deck2/gen6.py`
- Create: `p6/slides/t8-skills-map.html`, `t8-judge.html`, `t8-setup.html`, `t8-protect.html`, (tuỳ chọn) `t8-data-numbers.html`

**Interfaces:**
- Consumes: `sec`, `kick`, `h2`, `P`, `foot`, `NB`, `jrow(top,n,t,d,k)`, `stats(...)`
- Produces: các file slide với id như trên

- [ ] **Step 1:** `t8-judge`, `t8-setup`, `t8-protect` theo đúng khuôn `t2-junior` (ba `jrow`, dòng chốt tại top 760, footer tại 900).
- [ ] **Step 2:** `t8-skills-map` với ba khối pinned `left 96/672/1248`, rộng 480, `rise 1..3`, dòng chốt `rise 4`.
- [ ] **Step 3:** Notes theo nội dung đề xuất, qua chuỗi `vi-edit`, mỗi click một đoạn, câu hỏi cho lớp kết thúc bằng "?".
- [ ] **Step 4:** Chạy `python3 gen6.py`. Expected: có đủ file trong `p6/slides/`.

### Task 3: Kiểm tra bố cục và lint

- [ ] **Step 1:** Lint từng file. Expected: `0 lỗi (ERROR)`.
- [ ] **Step 2:** Xem bằng `view.py` và `http.server` cục bộ. Expected: một thứ nổi nhất mỗi slide, `top+height <= 952`.
- [ ] **Step 3:** `check_deck.py chk2`. Expected: `0 ERROR`, không có hai slide nền đậm liền nhau.

### Task 4: Đưa lên artifact

- [ ] **Step 1:** `get_artifact` và đọc lại `project/deck.json` (Winnie sửa trực tiếp).
- [ ] **Step 2:** `publish_files` mode `patch`, chỉ gửi file mới, không truyền `shared_live`.
- [ ] **Step 3:** `edit_version` chèn các id vào `order`. Vị trí khuyến nghị: sau `t5-trad-vs-ai`, trước `divider-06`.
- [ ] **Step 4:** Báo "đã tạo hoặc cập nhật artifact", nêu phần chưa xem trong deck thật.

## Câu hỏi cần Winnie quyết

1. Số slide: bản đầy đủ (tổng quan, ba nhóm, tuỳ chọn một slide số liệu) hay chỉ một slide tổng quan?
2. Vị trí: sau `t5-trad-vs-ai` (khuyến nghị, trước bản đồ vai trò) hay ngay sau `t2-junior`?
3. "AI principles" bạn muốn nói gì: nguyên tắc cá nhân khi dùng AI, chính sách của công ty, hay đạo đức AI?
4. Bổ sung nào bạn muốn giữ: Delegation, Context, Accountability? Tôi đang đề xuất cả ba, gộp Discernment vào nhóm Judge.

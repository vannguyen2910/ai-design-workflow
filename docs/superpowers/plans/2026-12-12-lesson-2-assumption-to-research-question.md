# Lesson 2.1: từ Assumption sang Research question Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Lớp thấy rõ ba assumption hàng đầu trở thành research question thế nào, AI giúp ở đâu, và danh sách đó đi thẳng vào research plan.

**Architecture:** Thêm 3 slide (định nghĩa, prompt cho AI, bảng output) vào đoạn research question của deck 2.1 và sửa 2 slide để output của bước trước đúng là input của bước sau.

**Tech Stack:** artifact Slides `2639488e-7454-4772-b2e1-84b5ed72dcc5`; outline và lesson trong `lessons/02-discover-the-problem/materials/`.

**Spec:** yêu cầu của Winnie ngày 2026-12-12 (chat): thiếu chuyển giao từ assumption sang research question; thiếu slide research question là gì, vì sao nối với assumption, cách dùng AI để liệt kê; output của bước trước là input của bước sau.

## Global Constraints

- Chữ trên slide tiếng Anh, speaker notes tiếng Việt qua `vi-edit`, xưng "chúng ta".
- Chữ nhỏ nhất 24px; card viền 2px `#1a1325`, bo 22px, nền trắng; không ghi thời lượng; không nêu tên công cụ AI.
- Đọc bản đang chạy của từng file ngay trước khi sửa. Không commit nếu Winnie chưa bảo.

## Cần Winnie chốt: ba assumption hàng đầu

Lesson (mục 3.4) và deck Chủ nhật đã dùng ba research question về **đổi khung giờ, giá, thời điểm đặt lại**. Bản đồ tôi vừa làm lại chọn **thông báo đẩy, giá, tăng 9 điểm**, nên chuỗi bị đứt. Đề xuất: sửa bản đồ theo ba câu đã có.

| Assumption (Test first) | Evidence hiện có | Research question | Decision |
|---|---|---|---|
| Customers abandon orders because they can’t change the delivery slot | ít: vài người | What do customers do when they need to move a slot? | Có làm luồng đổi khung giờ không |
| Price is the main reason customers leave | trái ngược | Where does price sit in why they don’t order again? | Sửa vấn đề nào trước |
| A day-7 reminder brings customers back | chưa có nguồn | When do customers order again? | Gửi nhắc vào ngày nào |

"Push notifications" xuống ô Watch later (đổi kênh nhắc được). Mức tăng 9 điểm là câu hỏi cho stakeholder, không đặt lên map.

## Thứ tự sau khi sửa

`assumption-zoom` → `discuss-ai-user` → **`rq-def`** → `s47` (công thức) → `rq-compare` (câu yếu, viết lại) → **`rq-ai`** → **`rq-list`** → `rq-link` → `rp-divider`

## Review Focus

- Map, `rq-list`, lesson 3.4 và deck Chủ nhật phải dùng cùng ba câu, đúng từng chữ.
- `mine-examples` chấm "đổi khung giờ" là Passed. Notes của map phải giải thích Passed chưa có nghĩa là đủ evidence.
- Assumption day-7 chưa xuất hiện trong `mine-examples`; notes của map nói nó lấy từ phần giải pháp của brief.
- Buổi thứ 5 đã dài, thêm 2 slide (54 slide trở lên sẽ khó kịp giờ).

### Task 1: Sửa bản đồ cho khớp

**Files:** Modify `project/slides/assumption-map.html`.

- [ ] Test first: ba assumption trong bảng trên. Watch later: "New customers turn on push notifications". Check early: trống.
- [ ] Notes: nói hai điểm ở Review Focus; câu cuối "Ba assumption này là đầu vào của bước viết research question".
- [ ] Kiểm: render ảnh, không note nào chồng nhau.

### Task 2: Ba slide mới

**Files:** Create `project/slides/rq-def.html`, `rq-ai.html`, `rq-list.html`; Modify `project/deck.json`; Delete `s30.html` (định nghĩa cũ ở appendix).

**Produces:** `rq-list` là đầu vào của `rp-divider` trở đi.

- [ ] `rq-def`: kicker "Definition", tiêu đề "What is a research question?", câu định nghĩa "What we need to learn to confirm or reject an assumption." và hai cột so sánh Assumption / Research question: Is (something we believe / something we need to learn), Form (a statement / an open question), Settled by (not yet / evidence from users, data or stakeholders). Dòng cuối: "Each question ties to one assumption and one decision."
- [ ] `rq-ai`: kicker "Prompt", tiêu đề "Let AI draft the questions". Card prompt:
  `Here are our top 3 assumptions, the scope and the decision each one affects: [paste]`
  `For each, write one research question: what we need to learn about behaviour, problem or context to make that decision.`
  `No yes/no, preference or hypothetical questions. Do not answer them.`
  `Return a table: Assumption | Research question | Decision.`
  Bên cạnh ba việc kiểm: one assumption and one decision each · none of the four weak types · no answer hidden in the question.
- [ ] `rq-list`: kicker "Output", tiêu đề "Three assumptions, three questions", bảng ở mục "Cần Winnie chốt" (Assumption, Research question, Decision), dòng cuối "This list is the input of the research plan."
- [ ] Kiểm: render 3 ảnh; `deck.json` đúng thứ tự, 55 slide.

### Task 3: Nối input và output

**Files:** Modify `project/slides/move-chain.html`, `rp-sources.html`, `discuss-ai-user.html` (chỉ notes).

- [ ] `move-chain`: dưới mỗi ô thêm một dòng output: "Problem statement", "Checked scope", "Top 3 assumptions", ô kết quả "Research questions → research plan".
- [ ] Notes `rp-sources` mở bằng "Đầu vào là ba research question vừa chốt."; notes `discuss-ai-user` câu cuối dẫn sang định nghĩa research question.

### Task 4: Đồng bộ và kiểm

**Files:** Modify `discover-the-problem-slide-outline.md`, `discover-the-problem-lesson.md` (mục 2.4).

- [ ] Outline: 3 block mới, sửa block map và move-chain, xoá block "Research question" ở appendix, `slide_count: 55`.
- [ ] Lesson 2.4: thêm prompt và bảng ba câu; 3.4 giữ nguyên câu chữ.
- [ ] Kiểm: `lint_vi.py` trên 2 file, không thêm ERROR mới; `node --test site/scripts/*.test.mjs` 0 fail.

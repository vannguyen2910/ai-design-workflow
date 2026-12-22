# Lesson 7: thêm các lỗi hay gặp với AI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lesson 7 nói thêm ba lỗi chưa có (tin lời khen, để AI chọn, không kiểm sơ đồ) và gom các lỗi vào một slide để học viên tự soát.

**Architecture:** Bốn slide mới trong deck, mỗi slide đặt ngay chỗ lỗi đó xảy ra, riêng slide gom lỗi đặt cuối bài. Các lỗi deck đã có thì không viết lại.

**Tech Stack:** Artifact Slides (deck `1fd8c363-0686-41df-ad0d-c057e3a16807`), `check_deck.py`, `lint_vi.py`.

**Spec:** `docs/research/reference/2026-12-22-ai-explore-mistakes.md`

## Global Constraints

- Chữ trên slide bằng tiếng Anh, speaker notes bằng tiếng Việt ("chúng ta" / "bạn"), lint 0 ERROR.
- Title 2 đến 3 từ, một từ accent `#6b3fee`, nền trắng, chữ nhỏ nhất 24px.
- Chỉ dùng số có trong spec. Preprint ghi rõ "Preprint" trên slide. Nguồn nằm ở notes.
- Không dùng tên công cụ AI.
- Deck mở cho khách ngoài. Đọc version mới nhất trước khi lưu, chỉ gửi file đã đổi.
- Chỉ sửa deck. Không sửa outline, lesson; không commit.

## Review Focus

- Nghiên cứu về thái độ chính trị bị hiểu thành nghiên cứu về thiết kế: notes nói rõ đề tài đã đo.
- "Tương quan" bị đọc thành "gây ra" (lỗi 6): không đưa câu nhân quả lên slide.
- Nghiên cứu BPMN chỉ có một quy trình: notes ghi điều đó.
- Slide gom lỗi quá dày: sáu dòng, mỗi dòng một lỗi và một cách sửa.
- Buổi học dài thêm khoảng 10 phút: Winnie quyết có bỏ slide nào không.

---

### Task 1: Ba slide lỗi tại chỗ

**Files:** Create `project/slides/ai-agrees.html`, `ai-picks.html`, `check-diagram.html`; Modify `project/deck.json`

| Slide | Đặt sau | Kicker · Title | Nội dung trên slide |
|---|---|---|---|
| `ai-agrees` | `ask-order` | Common mistake · Agreeable **AI** | Hai cột. "Don't ask: Is my idea good?" / "Ask: Why would this fail? What evidence is missing?" Dưới: "Preprint: people who chatted with agreeable bots held their views more strongly" |
| `ai-picks` | `ai-diversity` | Common mistake · Who **picks**? | Ba bước: AI lists criteria and risks → Team scores alone → Team decides. Dưới: "Preprint: AI judges agreed weakly with 678 creatives" |
| `check-diagram` | `demo-map` | Common mistake · Looks **complete** | Checklist bốn dòng: Every decision has two paths · Failure paths exist · No step you cannot find in the real product · Each actor is named |

- [ ] **Step 1:** Tải deck hiện tại, ghi version, viết ba slide theo khuôn có sẵn trong deck (`ask-order.html` cho hai cột, `sketch-how.html` cho các bước).
- [ ] **Step 2:** Notes mỗi slide: nghiên cứu nào, đo cái gì, giới hạn, ví dụ Delivery App (bản nháp), một "Câu hỏi cho lớp:".
- [ ] **Step 3:** Thêm ba id vào `order`.

### Task 2: Slide gom lỗi

**Files:** Create `project/slides/ai-mistakes.html` (sau `recap-sketch`); Modify `project/deck.json`

Kicker "Check yourself", title "Common **mistakes**", sáu dòng "lỗi → cách sửa":

| Mistake | Fix |
|---|---|
| First answer becomes the idea | Write yours first |
| "Is it good?" | "Why would it fail?" |
| AI picks the winner | The team picks |
| A neat diagram looks done | Walk every branch |
| Trusting a confident answer | Check it against your evidence |
| Ideating alone with AI | Bring ideas to the team |

- [ ] **Step 1:** Viết slide; notes kết bằng "Câu hỏi cho lớp: bạn đã mắc lỗi nào trong sáu lỗi này? Kể một lần."
- [ ] **Step 2:** Thêm id vào `order`.

### Task 3: Kiểm và lưu

- [ ] **Step 1:** `python3 <skill>/scripts/check_deck.py <project>`. Expected: không có ERROR mới ngoài nền vàng của break-time.
- [ ] **Step 2:** `python3 <vi-edit>/scripts/lint_vi.py <4 file>`. Expected: `0 lỗi (ERROR)`.
- [ ] **Step 3:** Chụp bốn slide, xem bố cục, rồi lưu bằng `publish_files`.

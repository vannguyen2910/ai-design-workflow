# Lesson 5 Speaker Notes: English Terms Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** In the speaker notes of Lesson 5, switch terminology, technical nouns and method names from Vietnamese to English, leaving the sentences around them in Vietnamese.

**Architecture:** Edit one file only. A glossary table (Task 1) is built from the file itself and approved by Winnie (Task 2) before any bulk edit (Task 3). Deck, lesson, practice and reference files are not touched.

**Tech Stack:** Markdown, `grep`, `python3 lint_vi.py`.

**Spec:** Winnie's request in chat (2026-12-20): "trong notes tôi muốn các terminology, danh từ chuyên môn và các methods được chuyển qua tiếng anh". Scope answers: Lesson 5 only; Claude builds the term list, Winnie reviews it. Related rules: `vi-voice.md` section "Chữ nên để tiếng Anh", memory `feedback-english-terms-and-methods`.

## Global Constraints

- File: `lessons/05-research-you-can-trust/materials/research-you-can-trust-slide-outline.md`, 130 slides, 130 `- Speaker notes:` blocks.
- Edit only text inside `- Speaker notes:` blocks. Do not touch `Kicker`, `Title`, `On-slide`, `Ví dụ`, `Câu hỏi hay gặp`, `Visual hint`.
- Only terms Winnie approved in Task 2. A word not on the approved table stays as it is.
- Keep "ẩn danh" in Vietnamese (`lint_vi.py` flags "anonymise").
- Do not use the word "nối". Keep numbers, IDs, file names, quotes and `[to confirm]` unchanged.
- Notes stay Vietnamese sentences with English terms inside, no extra English added for style. No lesson-wide rewrite of voice.
- No sync (CLAUDE.md): deck Artifact `4AFDgey1QNAkFuXdiRGvvu` and `research-you-can-trust-lesson.md` are not edited. Say in the final message that they now differ.
- No commit or push unless Winnie asks.

## Review Focus

- A general word that is not a term (nguồn, nhóm, chủ đề, ghi chú, tổng hợp, phân tích, kết luận): must stay Vietnamese unless Winnie approves it.
- "phỏng vấn" as a verb ("đi phỏng vấn") vs the method: the method becomes `interview`, the verb stays unless the whole phrase reads naturally with `interview`.
- A term inside a quote a participant says: unchanged, it is their words.
- Grammar after the swap: "cuộc phỏng vấn" becomes "interview", not "cuộc interview"; no doubled classifier ("cái assumption" is removed, see `vi-voice.md`).
- A term already in English in the same block: do not produce a mixed pair ("assumption (giả định)").

---

### Task 1: Build the candidate glossary

**Files:**
- Modify: this plan, section "Candidate glossary" at the end.

**Interfaces:**
- Produces: a table `| Vietnamese now | English | Count in notes | Example line |` that Task 2 and Task 3 read.

- [ ] **Step 1: Extract notes only.** Run: `awk '/^- Speaker notes:/{f=1;next} /^- (🎨|Visual hint)/{f=0} /^### /{f=0} f' <file> > $SCRATCH/l5-notes.txt` and confirm `wc -l` is above 0.
- [ ] **Step 2: Count each seed term in `l5-notes.txt` (not the whole file)** with `grep -o -i`. Seed list: giả định, câu hỏi nghiên cứu, phỏng vấn, bằng chứng, phạm vi, người tham gia, giả thuyết, bản ghi, độ tin cậy, trạng thái, khảo sát, đối thủ, nhận định, ưu tiên. Add any other term found by reading the notes of the 130 slides once.
- [ ] **Step 3: Fill the table** for every term with count above 0, one real line from the notes as the example, and a proposed English form (assumption, research question, interview, evidence, scope, participant, hypothesis, transcript, confidence level, status, survey, competitor, insight or signal, priority). Mark general words (nguồn, nhóm, chủ đề, ghi chú, tổng hợp, phân tích, kết luận) as "không đổi" by default.
- [ ] **Step 4: Verify.** Run the same `grep -c` per term again; counts in the table equal the counts from the command.

### Task 2: Winnie reviews the glossary (gate)

**Files:** none.

- [ ] **Step 1:** Show the table in chat. Ask Winnie to strike terms she wants kept Vietnamese and add missing ones.
- [ ] **Step 2:** Stop until she answers. Record her final table in this plan under "Approved glossary". Do not start Task 3 without it.

### Task 3: Apply the approved glossary to the notes

**Files:**
- Modify: `lessons/05-research-you-can-trust/materials/research-you-can-trust-slide-outline.md` (speaker notes lines only).

**Interfaces:**
- Consumes: "Approved glossary" from Task 2.
- Produces: the edited outline file, same 130 slides, same field order.

- [ ] **Step 1: Take a baseline.** Save `grep -c "Speaker notes"` (expected 130) and `git diff --stat` (expected empty).
- [ ] **Step 2: Replace term by term inside notes only.** A short Python script reads the file, tracks "inside a `- Speaker notes:` block", and applies each approved row with whole-word, case-aware matching (keep a capital at sentence start). It skips text inside quotation marks (participants' words). Lines starting with `> ` are the class question and count as notes. Run it once per approved row so each row's count is checkable.
- [ ] **Step 3: Fix grammar by hand** where the swap left a classifier ("cuộc", "cái", "bản") or a mixed pair, using the Review Focus list. Read every changed line once.
- [ ] **Step 4: Verify scope.** `git diff -U0 | grep '^[-+]' | grep -v '^[-+][-+]'` shows only lines that were inside a Speaker notes block. Total changed lines equal the sum of counts in the approved table, within the hand fixes of Step 3.

### Task 4: Lint and hand-off

**Files:** none changed.

- [ ] **Step 1: Run lint.** `python3 /Users/winnie.nguyen/Developer/skills/plugins/vietnamese-writing/skills/vi-edit/scripts/lint_vi.py lessons/05-research-you-can-trust/materials/research-you-can-trust-slide-outline.md`. Expected: 0 ERROR. Fix any WARN that the swap introduced; leave warnings that were there before.
- [ ] **Step 2: Report.** Say which terms were changed and how many lines, the lint result, and one line: the deck Artifact and `research-you-can-trust-lesson.md` still use the old wording until Winnie asks to sync. No commit.

## Candidate glossary

Counts are whole-word, case-insensitive, inside Speaker notes only (1131 note lines). Line numbers refer to the outline file. The notes already use English for insight, opportunity, persona, journey map, theme, quote, transcript, assumption (54 times), statement and others, so this table lists only what is still Vietnamese.

### A. Đề xuất đổi (thuật ngữ và methods)

| Vietnamese now | English | Count | Example (line) |
|---|---|---|---|
| giả định | assumption | 7 | "Mới có vài phỏng vấn thì gọi nó là giả định." (735) |
| câu hỏi nghiên cứu | research question | 3 | "chỉ có transcript và câu hỏi nghiên cứu" (209) |
| phỏng vấn | interview | 28 | "màu xanh là phỏng vấn" (250) |
| bằng chứng | evidence | 7 | "Bảng theme là bằng chứng nằm trong research report" (216) |
| phạm vi | scope | 4 | "1. Chốt phạm vi" (1011) |
| người tham gia | participant | 1 | "điều người tham gia đã nói" (366) |
| giả thuyết | hypothesis | 8 | "giả thuyết cần kiểm" (1036) |
| khảo sát | survey | 5 | "màu vàng là kết quả khảo sát" (250) |
| đối thủ | competitor | 1 | "store review của app đối thủ" (386) |
| điểm đau | pain point | 5 | "Journey map đã đủ để tìm điểm đau" (2044) |
| ràng buộc | constraint | 9 | "trong [ràng buộc], để [outcome đo được]" (1598) |
| trạng thái | status | 8 | "Front matter ghi loại problem-brief và trạng thái" (1703) |
| ưu tiên | priority | 4 | "Rank là thứ tự ưu tiên giữa các insight" (388) |
| chủ đề | theme | 8 | "gom các note thành cụm theo chủ đề" (251) |

### B. Phân vân, cần bạn chọn

| Vietnamese now | Option | Count | Vì sao phân vân (line) |
|---|---|---|---|
| nhu cầu | need | 67 | Slide dùng nhãn "Need" trong insight statement, nhưng "nhu cầu" cũng là chữ thường ("một nhu cầu đáng giải", 501) |
| người dùng | user | 51 | Là chữ chung; "User" chỉ là nhãn trong insight statement (314) |
| giải pháp | solution | 40 | Chữ chung ("chưa nói tới giải pháp", 312) |
| vấn đề | problem | 31 | "problem statement" đã là tiếng Anh; "vấn đề" còn là chữ chung (156) |
| mục tiêu | goal | 22 | Có chỗ là goal của persona, có chỗ là mục tiêu buổi học (126) |
| hành vi | behavior | 20 | Chữ chung, ví dụ "nhóm hành vi" (671) |
| nhãn | label | 12 | "nhãn A, B, C, D", "nhãn chủ đề" (772, 765) |
| bản đồ | map | 8 | Chỉ đổi khi là tên method; "bản đồ này" (161) là bản đồ workflow |
| tổng hợp | synthesis | 5 | Vừa là danh từ method vừa là động từ ("tổng hợp từ nhiều nguồn", 386) |
| kiểm chứng (được) | testable | 5 | "Câu này không kiểm chứng được" (1184) |
| kế hoạch | plan | 5 | Chữ chung |
| khách hàng | customer | 4 | "hành trình khách hàng" (1436) |
| hành trình | journey | 3 | "hành trình của họ" (884) chưa phải tên method |
| độ tin cậy | reliability | 1 | Dễ nhầm với Confidence ở dòng 388 (1921) |
| bản ghi | recording | 2 | Nghĩa là bản ghi lần dùng app, không phải transcript (2853) |

### C. Giữ tiếng Việt (chữ chung, không phải thuật ngữ)

dữ liệu, kết quả, nguồn, nhóm, mẫu, bảng, khung (giờ), kết luận, ghi chú, tuyên bố, kỳ vọng, rào cản, ẩn danh.

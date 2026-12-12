# Course project: Delivery App (fictional)

**Everything in this folder is invented.** No real company, person, review or number.

Use it when:
- your company bans AI tools, or your own project is too sensitive for class;
- you missed a week and need to catch up;
- you want a safe project to practise on.

| File | Used in | Notes |
|---|---|---|
| `case-card.md` | Week 1 demo and fallback project | One page |
| `po-case-pack.md` | Retired, not used in class | For the student who has no PO to talk to. **The PO-only section is for the person playing the PO** |
| `source-notes.md` | Retired for class use: the old 24 one-line notes. Kept only for `blind-synthesis` history and `source-notes-answer-key.md` | 24 fictional one-line source notes with IDs, from three kinds of source. Replaced by the transcripts in `raw/`, and Week 3 (2026-11-20) |
| `raw/I01.txt`, `raw/I02.txt` | Week 2, Practice 2, Ingest data | Two fictional anonymised interview transcripts. Each turn starts with its number so a quote can point to it |
| `check-clean-instruction.md` | Week 2, Practice 2, Ingest data | Instruction for an AI coding tool to write a script that compares a cleaned transcript with the anonymised draft, turn by turn |
| `transcript-before-clean/I01-before-clean.txt`, `names-to-check.txt` | Week 2, Practice 2, Ingest data | The anonymised draft of interview I01 before cleaning (timestamps and fillers still in), and a sample list of names the check must not find |
| `check-synthesis-instruction.md` | Week 3, Practice 3, Synthesis | Instruction for an AI coding tool to write a script that checks every quote in the synthesis file (`"quote" (I-02)`) against the raw transcript, using the index table at the end of that file |
| `insight-set.md` | Week 3 | Nine fictional insights with insight IDs, quote codes (`I-02`; the table at the end of `synthesis-example.md` shows which transcript and turn it is) and strength; the input for persona, journey map and opportunity. Written before `synthesis-example.md`, so the two differ (see that file) |
| `synthesis-example.md` | Week 3 | Một research report hoàn chỉnh của Delivery App, làm thẳng từ hai transcript sạch (không qua lớp note): summary of key insights, objectives và methodology, insight list, detailed findings and evidence (theme, insight, Challenge), recommendations (chỗ đau nhất, opportunity, việc cần research thêm), limitations, chỉ mục quote. Đầu ra chính của hai bước Theme và Insight. Chạy thật bằng AI, chưa có validator người |
| `insight-file-example.md` | Week 3 | Một insight file (IN-01) tách riêng để lưu vào hub: insight, nguồn, quote, nguồn này không cho biết, Challenge, Decision. Dùng id nguồn cũ (R, F, I), cần cập nhật sang mã lượt (`I-02`) |
| `problem-brief-example.md` | Week 3 | Một problem brief của Delivery App: outcome, design challenge DC-1, opportunity xếp hạng, trạng thái đồng ý. Do chương trình soạn, chưa review |
| `insight-hub-rules.md` | Week 3 | Bộ rule mẫu để AI dựng insight hub: cổng vào, so khớp (REINFORCE, NEW, CONTRADICT, UNSURE), hành động, log. Chưa thử trên lớp thật |
| `persona-ai-draft.md` | Week 3 activity | A six-line persona an AI might write; some lines have an insight behind them, some do not. Answer key inside, instructor only |
| `competitors/` | Week 2 demo | Three fictional competitor pages |
| `brief-notes-plain.txt` | Week 2, Break the brief | 10 dòng brief của business dạng `ID | text` (B01 đến B10), có giả định ngầm và hai chỗ mâu thuẫn |
| `research-plan-moves.md` | Week 2, Research plan | Ba prompt và kết quả đã lưu: kiểm library, chọn method, phản biện plan |
| `break-the-brief-moves.md` | Week 2, Break the brief | Prompt và kết quả đã lưu của bốn cách dùng AI trên brief mẫu, kèm giới hạn |
| `insights-plain.txt`, `persona-draft-plain.txt`, `journey-map-draft.md`, `opportunities-draft-plain.txt` | Week 3, cách dùng AI | Chín insight có ID (căn cứ là mã lượt `I-02`), sáu dòng persona nháp, một journey map nháp và năm opportunity nháp, dạng `ID | text`, cho bảy cách dùng AI |
| `quotes-plain.txt` | Week 3, Cách dùng AI 4 | 10 quote chính từ hai transcript, mỗi quote một dòng, có mã lượt |
| `define-moves.md` | Week 3, cách dùng AI | Prompt và kết quả đã lưu của sáu cách dùng AI (persona, journey map, opportunity), kèm giới hạn |
| `source-notes-answer-key.md` | Instructor only | The intended themes, the traps, and what a good answer looks like. **Do not share with students before the exercise** |

Old note files (the `evidence/` folder with RET-01 to RET-10, `check-evidence-instruction.md`) were archived on 2026-11-30, when Lesson 3 dropped the separate note layer. Bản cũ ở git, tag `pre-cleanup-2026-12-08`.

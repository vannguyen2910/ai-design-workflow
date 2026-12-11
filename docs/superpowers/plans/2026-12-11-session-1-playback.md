# Session 1 Playback Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Làm sạch transcript buổi 1 (10/12/2026, Batch 1), đăng recap và Q&A lên trang playback của lớp.

**Architecture:** Transcript sạch là nguồn, nằm ngoài git. Recap điền vào tab "Ghi chú sau buổi học" đã có. Q&A là tab thứ năm của playback, đọc từ `course/classes/<batch>/qa/NN-<slug>.md`, chỉ hiện khi file tồn tại.

**Tech Stack:** Astro Starlight (`site/`), `node --test`, skill `vietnamese-transcript-cleaner` và `vi-edit`.

**Spec:** Yêu cầu của Winnie ngày 11/12/2026. Trong lớp (02:17) Winnie đã hứa: trang playback sẽ có recording và một file Q&A.

**Nguồn:**
- `~/Downloads/GMT20261210-121606_Recording.transcript (1).vtt`
- `~/Downloads/GMT20261210-121606_RecordingnewChat.txt`

## Global Constraints

- Repo và hub đều **public**. Transcript và chat không được commit, vì có chỗ làm, tình trạng việc làm và kế hoạch đổi việc của học viên.
- Recap và Q&A không ghi tên học viên (ghi "một bạn hỏi"), không ghi tên công ty của học viên hay mentor, không ghi chuyện cá nhân. Recap được ghi tên mentor; Q&A không ghi tên ai.
- Không thêm kiến thức ngoài những gì được nói trong lớp. Chỗ nghe không rõ thì ghi `[to confirm]`.
- Tiếng Việt đi qua `vi-edit`; chạy `lint_vi.py` và sửa hết ERROR. "chúng ta" cho cả nhóm, "bạn" cho học viên.
- Không ghi thời lượng. Dùng "công cụ AI", trừ khi câu hỏi nói về đúng một công cụ (Figma, FigJam, Miro, GitHub).
- Chỉ commit khi Winnie yêu cầu. Không đưa các file đang sửa dở (README, Lesson 2) vào commit.

## Review Focus

- Tên người hoặc công ty lọt vào recap hay Q&A.
- ASR nghe sai thuật ngữ rồi thành "kiến thức" trên hub (ví dụ "gigabitube" là GitHub, "ru" là rule, "MCB" là MCP).
- Playback chưa có file Q&A mà vẫn hiện tab, bấm vào ra 404.
- File `qa/` bị đọc nhầm thành một playback mới.
- Transcript bị `git add -A` cuốn theo.

---

### Task 1: Transcript sạch

**Files:**
- Modify: `.gitignore` (thêm `course/classes/*/private/`)
- Create: `course/classes/batch-1/private/session-1-transcript.md`

**Interfaces:**
- Produces: các đoạn có dạng `[hh:mm:ss] Tên: ...`, Task 2 và 3 trích theo mốc giờ này.

- [ ] **Step 1:** Thêm dòng ignore, chạy `git check-ignore course/classes/batch-1/private/session-1-transcript.md`. Expected: in ra đúng đường dẫn.
- [ ] **Step 2:** Gộp cue: `python3 /Users/winnie.nguyen/Developer/skills/plugins/vietnamese-writing/skills/vietnamese-transcript-cleaner/scripts/clean_subs.py "<vtt>"`.
- [ ] **Step 3:** Làm sạch theo `SKILL.md` của skill, từng đợt khoảng 150 dòng, giữ đủ lời và mốc giờ. Bỏ từ đệm, câu lặp và chuỗi ký tự lặp do ASR. Gộp các câu liền nhau của cùng một người. Glossary: GitHub, repo, README, markdown, HTML, rule, skill, agent, MCP, plugin, hook, gate, token, context window, compact, local folder, commit, push, pull request, merge, branch, localhost, knowledge hub, FigJam, Figma, Miro, Claude, Cursor, Codex, Confluence, Daphne ("Dương"), Winnie ("Winny").
- [ ] **Step 4:** Kiểm tra: mốc cuối vẫn quanh `02:18`; `grep -c '\[?\]'` để báo Winnie số chỗ cần nghe lại.

### Task 2: Recap

**Files:**
- Modify: `course/classes/batch-1/playback/01-design-process-with-ai.md` (thay "Chưa có ghi chú.")

**Interfaces:**
- Consumes: transcript của Task 1.

- [ ] **Step 1:** Viết dưới `## Ghi chú sau buổi học`, gồm đúng các mục `###` sau, mỗi mục vài gạch đầu dòng:
  - `Buổi này học gì`: năm điều cần giữ khi làm việc với AI; context window và token; local folder, GitHub, repo, README; markdown và HTML; rule, hook, gate; skill; MCP; plugin; knowledge hub.
  - `Homework (trước Chủ nhật 13/12)`: đối chiếu với `lessons/01-design-process-with-ai/materials/design-process-with-ai-practice.md` và link sang trang Thực hành, không chép lại đề. Lớp nói khác file thì hỏi Winnie.
  - `Link được chia sẻ trong lớp`: hub, `https://github.com/cathrynlavery/diagram-design` (kèm lời dặn kiểm tra nguồn trước khi cài skill). Không đăng link feedback form.
  - `Buổi tới`: theo đúng lời cuối buổi (khoảng 02:03).
- [ ] **Step 2:** `vi-edit`, rồi lint. Tên khái niệm khớp với deck Lesson 1 (mục knowledge hub dùng tên hiện tại trên deck).

### Task 3: Tab Q&A

**Files:**
- Create: `course/classes/batch-1/qa/01-design-process-with-ai.md`
- Modify: `site/scripts/lessons.mjs`, `site/src/content.config.ts`, `site/src/components/PageTitle.astro`
- Test: `site/scripts/lessons.test.mjs`, `site/scripts/links.test.mjs`

**Interfaces:**
- Produces: `listBatches()[i].playbacks[j].qa: boolean`; `PLAYBACK_PAGES` thêm `['qa', 'Q&A']` ở cuối; `PLAYBACK_ROUTE` nhận thêm đoạn `qa`; route `classes/<batch>/playback/<slug>/qa`.

- [ ] **Step 1: Sửa test trước**

```js
assert.deepEqual('classes/batch-1/playback/a-b/qa'.match(PLAYBACK_ROUTE).slice(1), ['batch-1', 'a-b', 'qa']);
assert.deepEqual(PLAYBACK_PAGES.map(([, label]) => label), ['Tổng quan', 'Video', 'Slides', 'Ghi chú sau buổi học', 'Q&A']);
```

Trong `links.test.mjs`, thêm `'qa/'` vào danh sách tab của playback `batch-1/design-process-with-ai` (theo đúng dạng các phần tử đang có).

- [ ] **Step 2:** `cd site && node --test scripts/*.test.mjs`. Expected: FAIL ở hai assert mới.
- [ ] **Step 3:** Code:
  - `lessons.mjs`: thêm `qa` vào regex và `PLAYBACK_PAGES`; trong `listBatches`, `qa: existsSync(join(dir, 'qa', f))`.
  - `content.config.ts`: thêm pattern `course/classes/*/qa/*.md` và map `classes/<batch>/qa/NN-<slug>.md` thành `classes/<batch>/playback/<slug>/qa`.
  - `PageTitle.astro`: bỏ tab `qa` khi playback đó có `qa` bằng false.
- [ ] **Step 4:** Viết file Q&A. Frontmatter `title: "Q&A · Lesson 1"`, `description`. Mỗi câu là một `<details>` đóng mở được, trả lời ngắn, nhóm theo `##` dưới đây. Mốc giờ để người viết tra transcript, không đăng lên trang.

| Nhóm | Câu hỏi | Mốc |
|---|---|---|
| Công cụ | FigJam có thay bằng Miro hay công cụ khác được không? | 00:34 |
| Công cụ | Khi làm thật còn dùng Figma để design không? | 00:34 |
| Folder và repo | Vì sao dùng GitHub mà không dùng Google Drive? | 00:49–00:52 |
| Folder và repo | Dùng nhiều công cụ AI trên cùng một repo thì cần mấy file rule? | 00:49 |
| Folder và repo | Đang làm mà thấy folder rối thì nhờ AI sắp xếp lại được không? | 02:03 |
| Skill | Skill khác gì phần instruction trong project của công cụ chat? | 02:11 |
| Knowledge hub | Ba đội (business, design, technical) dùng chung một repo hay tách ra? | 01:52 |
| Knowledge hub | Ai phụ trách knowledge hub? | chat 01:59 |
| Làm chung | Designer sửa giao diện rồi đưa lên production theo quy trình nào? | 02:06 |

- [ ] **Step 5:** `vi-edit` và lint. Chạy `cd site && npm run build && node --test scripts/*.test.mjs`. Expected: build xong, test PASS.
- [ ] **Step 6:** Mở `classes/batch-1/playback/design-process-with-ai/qa` trong preview: đủ năm tab, mục lục đúng câu hỏi.
- [ ] **Step 7:** `grep -rnwE "<tên học viên và công ty, lấy từ transcript, không ghi vào repo>" course/classes/batch-1/playback course/classes/batch-1/qa`. Expected: không có kết quả. Đọc lại một lượt để bắt tên bị viết khác đi.

## Ngoài phạm vi

- Link video: đã gắn vào frontmatter `video:` của playback Lesson 1.

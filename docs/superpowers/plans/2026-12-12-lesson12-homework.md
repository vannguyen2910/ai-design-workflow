# Homework sau buổi Lesson 1.2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lesson 1.2 có ba bài làm sau buổi: lọc lại hub, viết rules về data safety, hỏi AI skill nào đóng gói được. Deck, outline, lesson, file practice và week card trên site khớp nhau.

**Architecture:** Ba mục mới nằm trong file practice (nguồn của week card) và trên một slide mới của deck. Bài sau buổi dùng nhãn riêng `(After class)`, vì nhãn `(Homework)` đang hiện dưới nhóm "Trước Chủ nhật".

**Tech Stack:** Markdown, Node test runner (`site/scripts`), artifact Slides `c6601d93-f8d2-4ab0-adda-accae4f05b47`.

**Spec:** yêu cầu của Winnie (2026-12-12): (1) tiếp tục iterate hub để chỉ show những gì quan trọng liên quan tới product, không phải cái nào cũng show; (2) viết rules ngăn các vấn đề data safety; (3) hỏi AI về các skill có thể đóng gói từ quá trình đã làm.

## Global Constraints

- Chữ tiếng Việt đi qua skill `vietnamese-writing:vi-edit`, sau đó `lint_vi.py` phải 0 ERROR.
- Chữ trên slide tiếng Anh, speaker notes tiếng Việt; "chúng ta" cho cả nhóm, "bạn" cho học viên. Không dùng "mình" cho cả nhóm.
- Không ghi thời lượng trên slide. Không nêu tên công cụ AI. Không nêu tên mentee.
- Không commit hay push nếu Winnie chưa yêu cầu. Không đụng `classes/`.
- Đọc lại file trên deck ngay trước khi publish; lấy `get_artifact` version làm `base_version`, `mode: "patch"`.
- Ba mục pre-session (1, 2) và in class (3 đến 7) giữ nguyên chữ và nhãn.

## Review Focus

- Học viên tưởng "không show trên hub" là đã private. Repo public thì mọi file vẫn mở được: mục 8 và notes phải nói rõ.
- File nhạy cảm đã push trước đó: xoá ở commit mới vẫn còn trong lịch sử. Rule phải bảo dừng và báo mentor.
- Rule trong `AGENTS.md` chỉ là lời dặn: mục 9 phải có bước thử.
- AI bịa skill không có trong việc đã làm: mục 10 bắt mỗi skill chỉ ra một việc thật.
- Week card: bài sau buổi không được hiện dưới "Trước Chủ nhật" (test ở Task 1).

---

### Task 1: Nhãn `(After class)` cho week card

**Files:**
- Modify: `site/scripts/lessons.mjs:61-78`
- Modify: `site/src/components/WeekCard.astro`
- Modify: `CLAUDE.md` (mục Đồng bộ)
- Test: `site/scripts/lessons.test.mjs`

**Interfaces:**
- Produces: `parseWeekTasks` trả `kind: 'after'` cho heading kết thúc `(After class)`; `weekGroups` có nhóm `{ kind: 'after', title: 'Practice sau buổi (After class)', when: 'Sau Chủ nhật' }`, đứng sau `inclass`.

- [ ] **Step 1: Thêm test**

```js
test('After class tasks get their own group after the in-class one', () => {
	const tasks = parseWeekTasks('## Việc cần làm\n### 8. A (After class)\n');
	assert.deepEqual(tasks, [{ title: 'A', kind: 'after' }]);
	assert.deepEqual(weekGroups('design-process-with-ai', tasks)[1], {
		kind: 'after', title: 'Practice sau buổi (After class)', when: 'Sau Chủ nhật', tasks: ['A'],
	});
});
```

- [ ] **Step 2:** Run `node --test site/scripts/lessons.test.mjs`. Expected: FAIL (`kind: null`).
- [ ] **Step 3:** Trong `parseWeekTasks`, nhận thêm `after class` trong regex và câu cảnh báo; map `homework → 'homework'`, `after class → 'after'`, còn lại `'inclass'`. Thêm nhóm vào `weekGroups`.
- [ ] **Step 4:** Trong `WeekCard.astro`, thêm `'after'` vào kiểu `kind`, và thêm `h3.after::before { background: var(--status-homework); }`.
- [ ] **Step 5:** Trong `CLAUDE.md`, đổi câu thành: mỗi mục trong "Việc cần làm" ghi "(Homework)", "(In class)" hoặc "(After class)" đúng như deck.
- [ ] **Step 6:** Run `node --test site/scripts/lessons.test.mjs`. Expected: tất cả PASS.

### Task 2: File practice và lesson

**Files:**
- Modify: `lessons/01-design-process-with-ai/materials/design-process-with-ai-practice.md`
- Modify: `lessons/01-design-process-with-ai/materials/design-process-with-ai-lesson.md` (cuối mục "Practice: đề tài chung của khoá", quanh dòng 455)

**Interfaces:**
- Consumes: nhãn `(After class)` từ Task 1.
- Produces: tên ba mục mà slide ở Task 3 phải khớp.

- [ ] **Step 1:** Thêm vào cuối "## Việc cần làm", sau mục 7:

```markdown
### 8. Lọc lại hub (After class)

- Mở trang hub như một người lần đầu xem. Trang nào không giúp họ hiểu product thì bỏ khỏi hub.
- Giữ lại những gì trả lời được: product cho ai, đang giải vấn đề gì, đã biết gì, đã quyết gì, còn chưa rõ gì.
- Nhờ AI đề xuất danh sách giữ và bỏ, kèm lý do. Bạn là người quyết.

> Bỏ khỏi trang hub không làm file thành private. Repo public thì ai cũng mở được mọi file trong đó. File không được công khai thì để ngoài repo.

### 9. Viết rules về data safety (After class)

- Bổ sung data rules đã viết ở mục 1: cái gì không được đưa cho AI, không được vào repo, không được lên hub.
- Thêm bước kiểm trước khi push: AI liệt kê các file sắp đưa lên và chờ bạn đồng ý.
- Ghi việc cần làm khi lỡ đưa lên: dừng lại và báo mentor. Xoá file ở commit sau chưa đủ, vì lịch sử vẫn giữ bản cũ.
- Ghi vào `AGENTS.md`, rồi thử bằng dữ liệu giả: bảo AI làm một việc bị cấm và xem nó có dừng không. Rules chỉ là lời dặn, nên bạn vẫn tự kiểm.

### 10. Hỏi AI skill nào đóng gói được (After class)

- Nhờ AI đọc project folder và những việc bạn đã làm, rồi đề xuất các skill có thể đóng gói.
- Mỗi đề xuất ghi: tên, khi nào dùng, input, output và việc thật nào bạn đã làm mà nó dựa vào.
- Chọn một skill đáng dựng trước và ghi lý do. Chưa cần dựng.
```

- [ ] **Step 2:** Cập nhật phần còn lại của file practice:
  - `summary`: thêm "Sau buổi, lọc lại hub, viết rules về data safety và tìm skill nên đóng gói." vào cuối.
  - "Bạn sẽ có gì": thêm "- Hub đã lọc, data rules đã thử, và danh sách skill nên đóng gói".
  - Bảng "Phần | Làm ở đâu": thêm ba dòng 8, 9, 10 với "After class".
  - "Tự kiểm trước khi nộp": thêm "- [ ] Người lạ mở hub hiểu product đang giải gì.", "- [ ] Bạn đã thử rules bằng một yêu cầu bị cấm.", "- [ ] Mỗi skill đề xuất chỉ ra được một việc bạn đã làm thật."
- [ ] **Step 3:** Trong lesson, sau danh sách "Bài về nhà, làm trước buổi Chủ nhật", thêm:

```markdown
Bài làm sau buổi 2:

- **Lọc lại hub (After class):** chỉ giữ những gì giúp người xem hiểu product.
- **Viết rules về data safety (After class):** cái gì không được đưa cho AI, vào repo hay lên hub, và thử lại bằng dữ liệu giả (mục 7).
- **Tìm skill nên đóng gói (After class):** hỏi AI về các skill rút ra được từ việc bạn đã làm, chọn một (mục 3).
```

- [ ] **Step 4:** Chạy `vi-edit` cho phần mới, rồi `python3 /Users/winnie.nguyen/Developer/skills/plugins/vietnamese-writing/skills/vi-edit/scripts/lint_vi.py <hai file>`. Expected: 0 ERROR.
- [ ] **Step 5:** Run

```bash
node -e "import('./site/scripts/lessons.mjs').then(m=>console.log(m.parseWeekTasks(require('fs').readFileSync('lessons/01-design-process-with-ai/materials/design-process-with-ai-practice.md','utf8'))))"
```

Expected: 10 mục; mục 8, 9, 10 là `kind: 'after'`; không có cảnh báo.

### Task 3: Slide Homework trên deck và outline

**Files:**
- Create: `project/slides/homework.html` trên artifact
- Modify: `project/deck.json` trên artifact (chèn `"homework"` vào `order`, sau `"practice"`, trước `"qa"`)
- Modify: `lessons/01-design-process-with-ai/materials/design-process-with-ai-session-2-slide-outline.md`

**Interfaces:**
- Consumes: ba mục 8 đến 10 của Task 2.

Chữ trên slide:

| | Tiêu đề dòng | Mô tả |
|---|---|---|
| Kicker | `Homework · After class` | |
| Title | `Keep building<br>your <span style="color:#6b3fee">hub</span>` | |
| 01 | Curate your hub | Keep only what explains the product |
| 02 | Write data safety rules | What never goes to AI, repo or hub |
| 03 | Find your next skills | Ask AI what your work can become |

Speaker notes (`<aside>`, các đoạn cách nhau bằng `<br><br>`):

```text
1. Curate your hub
- Bạn mở hub như người lần đầu xem. Trang nào không giúp hiểu product thì bỏ.
- Bỏ khỏi trang hub không làm file thành private. Repo public thì ai cũng mở được, nên file nhạy cảm phải để ngoài repo.

2. Write data safety rules
- Bạn ghi rõ cái gì không được đưa cho AI, vào repo hay lên hub, rồi thử bằng dữ liệu giả xem AI có dừng không.
- Lỡ push file nhạy cảm thì dừng lại và báo mentor, vì lịch sử vẫn giữ bản cũ.

3. Find your next skills
- Bạn nhờ AI nhìn lại việc đã làm và đề xuất skill. Skill nào không gắn với việc thật thì bỏ.
- Chọn một skill đáng dựng trước. Câu hỏi cho lớp: việc nào bạn đã làm lại từ hai lần trở lên?
```

- [ ] **Step 1:** Đọc `project/slides/practice.html` và `project/deck.json` bản mới nhất. Tạo `homework.html` (`<section id="homework">`) theo đúng khuôn của `practice.html`: cùng font, màu và cột trái (bỏ khung "Where we work"); ba dòng đặt ở `top` 273, 450, 627 với `data-build-in="rise 1..3"`, dòng cuối không có `border-bottom`.
- [ ] **Step 2:** Tải deck về scratchpad, chạy `check_deck.py` (bản mới nhất của skill `teaching-slide-deck`) và chụp slide bằng headless Chrome. Expected: không có lỗi mới ở `homework`; chữ không tràn.
- [ ] **Step 3:** `publish_files` hai file đã đổi.
- [ ] **Step 4:** Trong outline, chèn block `### PROCESS · Homework` sau block `### PROCESS · Build our AI team`, cùng cấu trúc (Kicker, Title, On-slide, Speaker notes, Visual hint), chữ lấy từ bảng và notes ở trên. Đổi `slide_count: 18`, `last_synced: 2026-12-12`.
- [ ] **Step 5:** Run `lint_vi.py` trên outline. Expected: 0 ERROR. Đếm `order` trong `deck.json`: 18.

# Week Card Groups Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Người học nhìn card "Tuần này bạn cần" là biết việc nào là lý thuyết, việc nào là practice ở nhà, việc nào là practice trên lớp, và làm vào ngày nào.

**Architecture:** Một hàm thuần `weekGroups` chia task thành nhóm có tiêu đề và ngày. `WeekCard.astro` vẽ từng nhóm và bỏ chip ở mỗi dòng, vì tiêu đề nhóm đã nói thay.

**Tech Stack:** Astro, `node --test`.

**Spec:** yêu cầu trong chat: "Nhìn cái list không biết cái nào là Lý thuyết, cái nào là Practice, practice thì có homework và practice in class".

## Card sau khi sửa (Lesson 1)

```
Tuần này bạn cần

● Lý thuyết                              Thứ 5 và Chủ nhật
  ☐ Học lý thuyết

● Practice ở nhà (Homework)              Trước Chủ nhật
  ☐ Dựng project folder
  ☐ Push project folder lên Git và bật trang live

● Practice trên lớp (In class)           Chủ nhật
  ☐ Brainstorm agent cho từng milestone
  ☐ ... (đủ 5 việc, giữ nguyên thứ tự)
```

Lesson 2 đến 6 giống vậy, riêng nhóm Lý thuyết ghi "Thứ 5".

## Global Constraints

- Giữ nguyên tên từng task: checkbox đã tick được lưu theo tên.
- Ngày theo `course/preparation.md`: Thứ 5 theory, Chủ nhật practice, bài ở nhà nộp trước buổi Chủ nhật. Riêng Lesson 1 (`design-process-with-ai`), Chủ nhật có cả lý thuyết agent.
- Không đổi file practice `.md` và cách đặt nhãn "(Homework)" / "(In class)".
- Chữ tiếng Việt mới phải qua `lint_vi.py`, không còn ERROR.

## Review Focus

- Task thiếu nhãn (`kind: null`): vẫn phải hiện, trong nhóm "Practice".
- Lesson không có task homework: không hiện tiêu đề nhóm rỗng.
- Màn hình hẹp (375px): ngày xuống dòng, card không tràn ngang.
- Screen reader: mỗi nhóm có `h3` đứng trước danh sách của nó.
- Checkbox đã tick từ trước: vẫn còn tick sau khi đổi layout.

---

### Task 1: Chia card theo nhóm

**Files:**
- Modify: `site/scripts/lessons.mjs` (cạnh `parseWeekTasks`)
- Modify: `site/src/components/WeekCard.astro`
- Test: `site/scripts/lessons.test.mjs`

**Interfaces:**
- Consumes: `parseWeekTasks(text) -> { title, kind: 'homework' | 'inclass' | null }[]`
- Produces: `weekGroups(slug: string, tasks) -> { kind: 'theory' | 'homework' | 'inclass' | 'other', title: string, when: string, tasks: string[] }[]`

- [ ] **Step 1: Viết test**

```js
test('weekGroups: theory, homework, in class; empty groups are left out', () => {
	const tasks = [{ title: 'A', kind: 'homework' }, { title: 'B', kind: 'inclass' }, { title: 'C', kind: null }];
	assert.deepEqual(weekGroups('design-process-with-ai', tasks), [
		{ kind: 'theory', title: 'Lý thuyết', when: 'Thứ 5 và Chủ nhật', tasks: ['Học lý thuyết'] },
		{ kind: 'homework', title: 'Practice ở nhà (Homework)', when: 'Trước Chủ nhật', tasks: ['A'] },
		{ kind: 'inclass', title: 'Practice trên lớp (In class)', when: 'Chủ nhật', tasks: ['B'] },
		{ kind: 'other', title: 'Practice', when: '', tasks: ['C'] },
	]);
	assert.deepEqual(weekGroups('discover-the-problem', []), [
		{ kind: 'theory', title: 'Lý thuyết', when: 'Thứ 5', tasks: ['Học lý thuyết'] },
	]);
});
```

- [ ] **Step 2: Chạy test, thấy fail**

Run (trong `site/`): `node --test scripts/lessons.test.mjs`
Expected: FAIL, `weekGroups` chưa được export.

- [ ] **Step 3: Viết `weekGroups(slug, tasks)` trong `site/scripts/lessons.mjs`**

Trả về đúng các nhóm, thứ tự và chữ như trong test; lọc bỏ nhóm không có task.

- [ ] **Step 4: Chạy test, thấy pass**

Run: `node --test scripts/*.test.mjs`
Expected: `fail 0`.

- [ ] **Step 5: Sửa `WeekCard.astro`**

Gọi `weekGroups(lesson, tasks)`. Mỗi nhóm là một `h3` (chấm màu theo `kind`: theory `var(--text)`, homework `--status-homework`, inclass `--status-inclass`, other `--status-neutral`; `when` nằm bên phải, `flex-wrap`) rồi một `ul`. Giữ `input[data-task]` và script lưu tick. Xoá `KIND`, `THEORY_DAYS` và CSS `.chip`. Lý thuyết và practice trên lớp phải khác màu chấm.

- [ ] **Step 6: Kiểm**

Run: `npm run build && node --test scripts/*.test.mjs`
Expected: build xong, `fail 0`.
Mở `/ai-design-workflow/lessons/design-process-with-ai/overview/` ở desktop và 375px: đúng sơ đồ trên, không tràn ngang, tick một ô rồi tải lại vẫn còn.
Chạy `lint_vi.py` trên plan này và đọc lại chữ trên card.

- [ ] **Step 7: Commit (chỉ khi Winnie yêu cầu)**

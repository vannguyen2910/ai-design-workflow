# Repo Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Gom các folder lẻ, xoá thứ đã cũ, và có rule kèm script để file mới vào đúng chỗ.

**Architecture:** Chỉ `git mv` và `git rm`, cộng một script kiểm layout. Git tag giữ bản trước khi dọn.

**Tech Stack:** git, bash.

**Spec:** Yêu cầu của Winnie ngày 2026-12-08: "clean up folders, remove stale folder/files hay không related, có rules để files mới vào đúng folders".

## Global Constraints

- Không commit hay push nếu Winnie chưa yêu cầu. Các bước dưới chỉ sửa working tree.
- Không đụng nội dung dạy học trong `lessons/*/materials/`.
- Không xoá worktree còn thay đổi chưa commit hoặc commit chưa merge.

## Review Focus

- `npm run sync`: file đã xoá trong repo vẫn còn trên Drive. Script chỉ báo "missing"; máy khác chưa có `.sync-state.json` sẽ chép lại từ Drive.
- Worktree đang được một session khác mở: không xoá.
- `.obsidian/workspace.json` trỏ tới file đã dời: bỏ qua, Obsidian tự ghi lại.
- Link tương đối bên trong file bị dời sẽ gãy: kiểm ở Task 3.
- Site phải còn đủ trang sau khi dời: build và test ở Task 3.

## Kết quả mong muốn

Root chỉ còn: `assets/ course/ docs/ learning/ lessons/ scripts/ site/` và `README.md`, `CLAUDE.md`.

---

### Task 1: Dọn rác không nằm trong git (khoảng 2 GB)

**Files:** không đổi file tracked.

- [ ] **Step 1:** Xoá `lessons/01-your-first-agent/` (rỗng), `lessons/graphify-out/`, `graphify-out/`, `site/dist/`, `.superpowers/sdd/2026-12-01-site-revamp/`, mọi `.DS_Store`.
- [ ] **Step 2:** Với từng worktree sau (đã merge hết), xem `git -C <path> status --short`: `ai-design-workflow-hub-0bb6c2`, `daph-td-merge-permissions-46e81d`. Nếu chỉ có `.claude/` hoặc `classes/` sinh tự động thì `git worktree remove --force .claude/worktrees/<tên>`. Có gì khác thì giữ.
- [ ] **Step 3:** Giữ nguyên 7 worktree còn lại và báo Winnie:

| Worktree | Còn gì chưa lưu |
|---|---|
| `landing-v6` | 6 commit chưa merge |
| `lesson-1-teaching-order-9ca5e1` | 1 commit và 3 file sửa dở |
| `lesson-4-ai-development-5d851c` | 6 commit chưa có trên nhánh hiện tại |
| `keen-williams-6f7774` | `demo/video-src/`, plans chưa commit |
| `localhost-setup-e8ff66` | 3 ảnh lesson 2 chưa commit |
| `nervous-wilbur-19cbea` | 3 file lesson 1 sửa dở |
| `qa-practice-templates-4ee856` | 4 slide outline sửa dở |

- [ ] **Step 4:** Chạy `git worktree list`. Expected: không còn hai worktree ở Step 2.

### Task 2: Xoá file cũ trong git

- [ ] **Step 1:** `git tag pre-cleanup-2026-12-08`. Lấy lại file bằng `git checkout pre-cleanup-2026-12-08 -- <path>`.
- [ ] **Step 2:** `git rm -r _archive lessons/*/_archive learning/tooling/hub_quote_check/_archive`
- [ ] **Step 3:** `git rm assets/images/*` (10 ảnh stock, 36 MB, không file nào tham chiếu) và bỏ dòng tương ứng trong `assets/SOURCES.md`. `round-3.html` có chữ `assets/images`: mở kiểm, nếu trỏ tới ảnh này thì giữ ảnh đó.
- [ ] **Step 4:** Sửa câu còn trỏ tới `_archive/`: `README.md` (dòng 42, 50, 81), `lessons/README.md:15`, `learning/plan.md` (dòng 3, 137), `learning/lesson-details.md:14`, `learning/research.md:120`, `assets/starter-files/course-case/README.md:33`, `learning/reference/ai-mental-model.md:5`. Thay bằng "bản cũ ở git, tag `pre-cleanup-2026-12-08`". Bỏ `'_archive'` khỏi danh sách trong `site/scripts/sync.mjs:45` và comment dòng 7.

### Task 3: Gom folder lẻ

| Từ | Đến |
|---|---|
| `research/reports/*`, `research/*.md`, `research/research_notes/*` | `learning/reference/data-safety/` (giữ nguyên tên file) |
| `demo/lesson-01/raw/` | `lessons/01-design-process-with-ai/demo/raw/` |
| `lessons/hub/how-the-hub-works.md` | `learning/reference/how-the-hub-works.md` |
| `lessons/03-research-you-can-trust/notes/*` | `learning/reference/` |
| `learning/plans/*-design.md` | `docs/superpowers/specs/` |
| `learning/plans/*` còn lại | `docs/superpowers/plans/` |

- [ ] **Step 1:** `git mv` theo bảng.
- [ ] **Step 2:** `git grep -nE "research/(reports|research_notes|ai-data)|lessons/hub|notes/synthesis|demo/lesson-01|learning/plans"` rồi sửa mọi đường dẫn còn trỏ chỗ cũ, gồm cả link tương đối trong các file vừa dời. Expected sau khi sửa: không còn kết quả.
- [ ] **Step 3:** `cd site && npm run build && node --test scripts/*.test.mjs`. Expected: build xong, test pass.
- [ ] **Step 4:** Cập nhật memory `project-demo-videos-zoom.md`: video nằm ở `lessons/<NN>-<slug>/demo/`.

### Task 4: Rule đặt file

**Files:** Create `scripts/check-layout.sh`; Modify `CLAUDE.md`, `.claude/skills/land/SKILL.md`, `README.md` (mục Layout).

- [ ] **Step 1:** Thêm vào `CLAUDE.md`:

```markdown
## File mới để ở đâu

| Loại file | Chỗ |
|---|---|
| Lesson, outline, practice, reference của một buổi | `lessons/<NN>-<slug>/materials/` |
| Ảnh, file chỉ dùng cho một buổi | `lessons/<NN>-<slug>/assets/` |
| Video demo | `lessons/<NN>-<slug>/demo/` |
| File dùng từ hai buổi trở lên | `assets/` |
| Desk research, report, ghi chú nghiên cứu | `learning/reference/` |
| Plan và spec | `docs/superpowers/plans/`, `docs/superpowers/specs/` |
| Nội dung chung của khoá, đợt học | `course/` |

- Không tạo folder mới ở root. Không chỗ nào hợp thì hỏi Winnie.
- Không tạo `_archive/` hay bản sao `-pre-...-<ngày>`. Git là lịch sử.
```

- [ ] **Step 2:** Tạo `scripts/check-layout.sh`:

```bash
#!/bin/sh
# Fails when a tracked or new file sits outside the layout in CLAUDE.md.
cd "$(dirname "$0")/.." || exit 1
bad=$(git -c core.quotePath=false ls-files --cached --others --exclude-standard |
  grep -vE '^(assets|course|docs|learning|lessons|scripts|site|\.claude|\.github|\.obsidian)/|^(README\.md|CLAUDE\.md|\.gitignore)$' ;
  git -c core.quotePath=false ls-files --cached --others --exclude-standard |
  grep -E '(^|/)_archive/|^lessons/[^/]+/[^/]+' |
  grep -vE '^lessons/[0-9]{2}-[^/]+/(materials|assets|demo|slides|references)/')
[ -z "$bad" ] || { echo "Sai chỗ, xem 'File mới để ở đâu' trong CLAUDE.md:"; echo "$bad"; exit 1; }
```

- [ ] **Step 3:** Chạy `sh scripts/check-layout.sh; echo $?`. Expected: `0`. Rồi `mkdir tmp && touch tmp/x && sh scripts/check-layout.sh`. Expected: báo `tmp/x`, exit 1. Xoá `tmp/`.
- [ ] **Step 4:** Thêm vào `land` một bước sau lint: chạy `sh scripts/check-layout.sh`, lỗi thì dừng.
- [ ] **Step 5:** Cập nhật mục Layout và "Thêm một lesson" trong `README.md`, và khối layout trong `lessons/README.md`: bỏ `_archive`, thêm `docs/`, `scripts/`.

---

## Không đụng tới

- `assets/references/` (25 MB): nhiều file không được link nhưng là tài liệu nguồn.
- `site/public/brand-explorations/`: đang có URL công khai trên site.
- `site/public/videos/`, `site/public/decks/`: site đang dùng.
- `assets/starter-files/`, `assets/templates/`: brief và lesson đang tham chiếu.

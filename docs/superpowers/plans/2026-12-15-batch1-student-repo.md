# Batch 1 Student Repo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tạo một repo GitHub riêng cho batch 1 để học viên tập push lên `main`, có folder `skills/` dùng chung (học viên được đóng góp) và folder `raw/` chứa transcript, preference cho cả lớp xem.

**Architecture:** Repo mới nằm ngoài repo khoá học, ở `/Users/winnie.nguyen/Developer/ai-design-workflow-batch-1`. Mỗi học viên chỉ sửa folder của mình (`students/<handle>/`) và thêm skill mới trong `skills/<ten-skill>/`, nên cả lớp push thẳng `main` mà không đạp lên nhau. Skill seed copy từ `/Users/winnie.nguyen/Developer/skills/plugins/*/skills/*`.

**Tech Stack:** Git, GitHub (`gh` CLI), bash. Không build step.

**Spec:** Chưa có file spec. Quyết định chốt trong chat ngày 2026-12-15: repo GitHub riêng; tất cả push vào `main`; học viên được đóng góp skill; raw data cả lớp xem được hết.

## Global Constraints

- **Người mới là chuẩn:** giả định học viên chưa từng dùng Git. Mỗi bước trong hướng dẫn là một hành động; có hai đường song song, **GitHub Desktop (bấm chuột)** là đường chính, terminal là đường phụ. Từ kỹ thuật (clone, commit, push, rebase) phải có giải nghĩa một dòng ở lần đầu và có trong `GLOSSARY.md`. Mỗi folder có `README.md` ngắn trả lời "folder này để làm gì, bạn làm gì ở đây".
- Tên repo: `ai-design-workflow-batch-1`, **private**, học viên vào bằng collaborator.
- Mọi chữ tiếng Việt (README, hướng dẫn, CONTRIBUTING) đi qua skill `vi-edit`, rồi chạy `scripts/lint_vi.py` của skill đó và sửa hết ERROR. Xưng hô "chúng ta" cho cả nhóm, "bạn" cho học viên.
- Không dùng tên công cụ AI cụ thể trong tài liệu dạy học, dùng "công cụ AI". Tên công cụ kỹ thuật bắt buộc (Git, GitHub) thì giữ.
- Không commit, push, tạo repo hay mời collaborator khi Winnie chưa nói. Task 4 là bước duy nhất ra ngoài máy, và phải hỏi trước.
- Không copy `course/classes/batch-1/private/` hay bất cứ thứ gì đang bị `.gitignore` của repo khoá học loại ra.
- Tên file, ID, số liệu trong raw data giữ nguyên. Chỉ đổi phần định danh người thật (xem Task 3).

## Review Focus

- Hai học viên push `main` cùng lúc: README phải dặn `git pull --rebase` trước khi push; test ở Task 4 mô phỏng đúng tình huống này.
- Học viên sửa nhầm folder của người khác: `scripts/check.sh` in cảnh báo (không chặn) nếu commit chạm vào `students/<handle-khác>/`, so với `git config user.name`; test bằng một commit giả trong self-test.
- Skill đóng góp thiếu `SKILL.md` hoặc thiếu `name`/`description` trong frontmatter: `scripts/check.sh` phải fail.
- Người mới gặp lỗi `rejected` khi push, hoặc không biết mình đang ở folder nào: `TROUBLESHOOTING.md` có đúng thông báo lỗi đó kèm cách xử lý, và Task 4 có một lượt thử với người chưa dùng Git. (`check.sh` vẫn fail khi hai skill cùng `name`.)
- Raw data còn tên thật, số điện thoại, email: bước quét ở Task 3 phải bắt được trước khi commit.

---

## Cấu trúc file

```
ai-design-workflow-batch-1/
├── README.md                 # 10 dòng: repo là gì, bắt đầu ở START-HERE.md
├── START-HERE.md             # push lần đầu, hai đường: GitHub Desktop và terminal
├── GLOSSARY.md               # clone, commit, push... giải nghĩa một dòng
├── TROUBLESHOOTING.md        # lỗi hay gặp: push bị từ chối, nhầm folder, conflict
├── CONTRIBUTING.md           # cách thêm skill vào skills/ (có skill mẫu)
├── .gitignore
├── scripts/check.sh          # kiểm tra skills/ và cảnh báo sửa nhầm folder
├── students/_template/       # README.md, profile.md, hello.md (bài push đầu tiên)
├── skills/                   # skill dùng chung
│   ├── README.md             # bảng skill: tên, ai làm, dùng khi nào
│   ├── _example-skill/       # skill mẫu có chú thích từng dòng, để copy
│   └── <ten-skill>/SKILL.md
└── raw/
    ├── README.md             # nguồn, đã anonymise chưa, "chỉ đọc, đừng sửa"
    ├── transcripts/
    └── preferences/
```

---

### Task 1: Khung repo và hướng dẫn push

**Files:**
- Create: `/Users/winnie.nguyen/Developer/ai-design-workflow-batch-1/` với `README.md`, `START-HERE.md`, `GLOSSARY.md`, `TROUBLESHOOTING.md`, `.gitignore`, `students/README.md`, `students/_template/{README,profile,hello}.md`

**Interfaces:**
- Produces: quy ước `students/<handle>/` (handle = tên GitHub viết thường). Task 2 và Task 4 dựa vào quy ước này.

- [ ] **Step 1: Khởi tạo repo local**

Run: `mkdir -p /Users/winnie.nguyen/Developer/ai-design-workflow-batch-1 && cd /Users/winnie.nguyen/Developer/ai-design-workflow-batch-1 && git init -b main`
Expected: `Initialized empty Git repository`

- [ ] **Step 2: Viết `README.md` và `START-HERE.md` bằng skill `vi-edit`**

`README.md` tối đa 10 dòng: repo để làm gì, rồi một link duy nhất tới `START-HERE.md`. `START-HERE.md` là bài push đầu tiên, năm bước, mỗi bước một hành động và một câu "bạn sẽ thấy gì khi đúng": (1) tải và đăng nhập GitHub Desktop, (2) clone repo, (3) copy `students/_template` thành `students/<handle>` và mở `hello.md` điền một câu, (4) commit với message "add hello", (5) Pull rồi Push. Dưới mỗi bước có khối "Dùng terminal" với lệnh tương ứng (`git clone`, `cp -r`, `git add` + `git commit`, `git pull --rebase` + `git push`), mỗi lệnh một code block. Cuối file: link `TROUBLESHOOTING.md` và `GLOSSARY.md`.

- [ ] **Step 3: Viết `GLOSSARY.md`, `TROUBLESHOOTING.md`, `students/` và `.gitignore`**

`GLOSSARY.md`: repo, clone, commit, push, pull, branch, conflict, mỗi từ một câu, ví dụ lấy từ lớp. `TROUBLESHOOTING.md`: ba lỗi, mỗi lỗi có thông báo nguyên văn học viên sẽ thấy và cách xử lý: `! [rejected] ... fetch first` (Pull rồi Push lại), nhầm sang folder của người khác (hoàn tác bằng Discard changes), mở file thấy `<<<<<<<` (conflict, báo Winnie, đừng xoá bừa). `students/README.md`: "mỗi người một folder, chỉ sửa folder của bạn". `students/_template/`: `README.md` (một dòng giới thiệu bạn), `profile.md` (vai trò, công cụ, mục tiêu học), `hello.md` (một câu chào, là file để push lần đầu). `.gitignore` chứa `.DS_Store`.

- [ ] **Step 4: Lint tiếng Việt**

Run: `python3 <vi-edit>/scripts/lint_vi.py README.md START-HERE.md GLOSSARY.md TROUBLESHOOTING.md students/README.md students/_template/*.md`
Expected: 0 ERROR.

- [ ] **Step 5: Commit local**

```bash
git add -A && git commit -m "feat: repo skeleton and beginner start-here guide"
```

---

### Task 2: Folder `skills/` dùng chung và script kiểm tra

**Files:**
- Create: `skills/README.md`, `CONTRIBUTING.md`, `scripts/check.sh`, `skills/<seed>/SKILL.md` (copy)
- Test: `scripts/check.sh` tự là test; thêm `scripts/check-selftest.sh`

**Interfaces:**
- Consumes: quy ước `students/<handle>/` từ Task 1.
- Produces: `scripts/check.sh` (exit 0 khi mọi `skills/*/SKILL.md` có `name:` và `description:` trong frontmatter và không có hai `name` trùng; exit 1 kèm tên folder lỗi). Task 4 chạy script này.

- [ ] **Step 1: Viết `scripts/check-selftest.sh` trước (test fail)**

Tạo thư mục tạm có ba skill: một hợp lệ, một thiếu `description`, hai cái trùng `name`. Assert `check.sh` exit 1 và in đúng tên folder lỗi; với thư mục chỉ có skill hợp lệ thì exit 0.

- [ ] **Step 2: Chạy, xác nhận fail**

Run: `bash scripts/check-selftest.sh`
Expected: FAIL, `check.sh` chưa có.

- [ ] **Step 3: Implement `scripts/check.sh [skills-dir]`**

Nhận thư mục skills làm tham số (mặc định `skills`). Dùng `awk` đọc frontmatter, không thêm dependency. Thêm đoạn cảnh báo (không fail): nếu `git diff --name-only origin/main...HEAD` chạm `students/<x>/` mà `x` khác `git config user.name`, in cảnh báo.

- [ ] **Step 4: Chạy self-test, xác nhận pass**

Run: `bash scripts/check-selftest.sh`
Expected: PASS.

- [ ] **Step 5: Seed skills**

Hỏi Winnie chọn skill nào (gợi ý: `product-workspace/*`, `prototype/*`; không đưa `teaching/*` và `vietnamese-writing/*` vì dùng riêng cho việc dạy). Copy từng folder đã chọn vào `skills/`. Mỗi skill một dòng trong `skills/README.md` (tên, nguồn Winnie hay học viên, dùng khi nào). Tạo thêm `skills/_example-skill/SKILL.md`: skill mẫu 15 dòng, mỗi dòng frontmatter và mỗi mục có chú thích "dòng này để làm gì", để người mới copy rồi sửa. `check.sh` bỏ qua folder bắt đầu bằng `_`.

- [ ] **Step 6: Viết `CONTRIBUTING.md` bằng `vi-edit`**

Viết cho người chưa từng viết skill. Ba bước thêm skill, bước đầu là copy `skills/_example-skill/`: tạo `skills/<ten-skill>/SKILL.md` với frontmatter `name`, `description`; chạy `bash scripts/check.sh`; thêm một dòng vào `skills/README.md`. Dặn: không sửa skill của người khác, muốn đổi thì nhắn tác giả hoặc tạo skill mới.

- [ ] **Step 7: Chạy `check.sh` trên `skills/` thật, lint, commit local**

Run: `bash scripts/check.sh && git add -A && git commit -m "feat: shared skills folder and check script"`
Expected: exit 0.

---

### Task 3: Folder `raw/` cho transcript và preference

**Files:**
- Create: `raw/README.md`, `raw/transcripts/*`, `raw/preferences/*`

**Interfaces:**
- Consumes: nguồn trong repo khoá học: `course/classes/batch-1/playback/`, `course/classes/batch-1/mentees.md`, `assets/starter-files/course-case/raw/`.
- Produces: không task nào phụ thuộc.

- [ ] **Step 1: Liệt kê nguồn và hỏi Winnie chốt**

Đọc `playback/`, `mentees.md`, `course-case/raw/`. Lập bảng: file nào đưa vào `raw/transcripts/`, file nào vào `raw/preferences/`. Không đụng `private/`. Dừng và hỏi Winnie xác nhận bảng này.

- [ ] **Step 2: Quét định danh trước khi copy**

Run: `grep -rniE "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}|(\+?84|0)[0-9]{9,10}" <file đã chọn>`
Expected: không match. Có match thì thay bằng mã `M01`, `M02` (cùng mã cho cùng một người trong mọi file) rồi quét lại.

- [ ] **Step 3: Xác nhận đồng ý chia sẻ**

Vì cả lớp thấy hết preference và transcript, hỏi Winnie đã báo học viên và được họ đồng ý chưa. Chưa thì chỉ đưa data giả của Delivery App vào `raw/`.

- [ ] **Step 4: Copy và viết `raw/README.md`**

Copy file đã duyệt. `raw/README.md` ghi: nguồn từng file, đã anonymise chưa, quy tắc "đọc, không sửa", và dặn dán vào công cụ AI thì dùng bản này, không dùng bản gốc. Mở đầu bằng "Folder này chỉ để đọc. Muốn thử sửa, copy sang folder của bạn." Mỗi file trong `raw/` có tên dạng `<loại>-<mô tả ngắn>.md` để người mới đoán được nội dung.

- [ ] **Step 5: Lint tiếng Việt và commit local**

```bash
git add -A && git commit -m "feat: raw transcripts and preferences"
```

---

### Task 4: Đưa lên GitHub và chạy thử push như học viên

**Files:**
- Không file mới. Dùng `gh` CLI (GitHub MCP đang lỗi 400).

**Interfaces:**
- Consumes: `scripts/check.sh` (Task 2), quy ước `students/<handle>/` (Task 1).

- [ ] **Step 1: Hỏi Winnie xác nhận trước khi tạo repo và mời người**

Nêu rõ: tạo repo private `ai-design-workflow-batch-1` dưới tài khoản `vannguyen2910` và push toàn bộ nội dung. Danh sách handle GitHub của học viên lấy từ Winnie. Đợi yes.

- [ ] **Step 2: Tạo repo và push**

Run: `gh repo create vannguyen2910/ai-design-workflow-batch-1 --private --source . --push`
Expected: repo tạo xong, `main` đã push.

- [ ] **Step 3: Mời collaborator (quyền write)**

Run: `gh api -X PUT repos/vannguyen2910/ai-design-workflow-batch-1/collaborators/<handle> -f permission=push` cho từng handle.
Expected: HTTP 201 hoặc 204.

- [ ] **Step 4: Chạy thử hai người push cùng lúc**

Clone hai bản vào thư mục tạm. Mỗi bản copy `students/_template` sang `students/test-a` và `students/test-b`, commit. Bản A push trước. Bản B chạy `git push` (kỳ vọng bị từ chối), rồi `git pull --rebase && git push`.
Expected: B bị từ chối lần một, thành công lần hai, không conflict vì khác folder.

- [ ] **Step 5: Thử với một người chưa dùng Git**

Nhờ một người chưa từng dùng Git làm đúng `START-HERE.md` bằng GitHub Desktop, không ai chỉ thêm. Ghi lại chỗ họ dừng hoặc hỏi. Mỗi chỗ kẹt là một chỗ sửa trong `START-HERE.md` hoặc `TROUBLESHOOTING.md` trước khi mời cả lớp.
Expected: người đó push được `students/<handle>/hello.md` không cần hỏi.

- [ ] **Step 6: Dọn dữ liệu thử**

Run: `git rm -r students/test-a students/test-b && git commit -m "chore: remove push rehearsal" && git push`
Expected: push thành công, `students/` chỉ còn `_template`.

---

## Self-review

- Spec coverage: repo riêng (Task 1, 4), push `main` (Task 1 README, Task 4 Step 4), học viên đóng góp skill (Task 2), raw cho cả lớp xem (Task 3). Đủ.
- Rủi ro cần Winnie biết: "thấy hết" cộng với "push thẳng main" nghĩa là ai có quyền write cũng sửa hoặc xoá được `raw/` và skill của người khác. Plan không chặn bằng branch protection (phải bỏ quyền push main mới chặn được, mâu thuẫn với lựa chọn của bạn); `check.sh` chỉ cảnh báo. Git history cho phép khôi phục.
- Type và tên nhất quán: `students/<handle>/`, `skills/<ten-skill>/SKILL.md`, `scripts/check.sh` dùng đúng một cách ở mọi task.

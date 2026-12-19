# Practice 1 Shared-Repo Video Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Một video walkthrough ~3:30 (không giọng, chữ tiếng Anh, giống practice 1.1 nhưng **nhạc nền khác**: nhịp nhanh hơn, sáng hơn) dạy học viên dùng repo của người khác: clone `ai-design-workflow-batch-1`, thêm transcript raw của mình, push, rồi pull và copy transcript của bạn khác về project.

**Architecture:** Winnie quay màn hình bằng Zoom, Claude dựng bằng skill `teaching-video` (`type: walkthrough`) trong một folder demo mới cạnh `practice-1.1/`. Không đụng code hay file practice `.md`.

**Tech Stack:** Skill `teaching-video` (`video.py`, Remotion), Git/GitHub, công cụ AI của học viên.

**Spec:** Không có file spec. Quyết định chốt trong chat 2026-12-17: kiểu giống 1.1 (không voice, caption + nhạc) nhưng nhạc mới, nhịp nhanh hơn, chỉ áp dụng cho video này; ~3:30 phút, gồm cả phần "khi cả lớp đã upload"; học viên gõ câu lệnh cho công cụ AI (không GitHub Desktop); quyền vào repo xử lý ngoài video.

## Global Constraints

- Nhạc: style mới tự tổng hợp trong `scripts/music.py` (không dùng file bên thứ ba, không licence). Chỉ video này dùng, qua khoá `"music": "upbeat"` trong `video.json`; video không khai báo vẫn ra đúng nhạc cũ, nên `practice-1.1` không phải render lại.
- Chữ trên video bằng tiếng Anh, caption ngắn theo kiểu `cut-list.md` của 1.1 ("Ask AI to clone the repo next to your project folder"). Không phụ đề chạy theo lời, không giọng AI.
- Bốn bước "How to do" và hai bước "When everyone has uploaded" của Winnie là xương sống; mỗi bước một đoạn, thứ tự không đổi. Câu prompt hiện trên màn hình phải đúng câu học viên sẽ gõ.
- Không dùng tên công cụ AI cụ thể trên video: che hoặc crop thanh tên công cụ nếu lộ. Nếu Winnie muốn để giao diện thật hiện tên công cụ thì Winnie nói, bỏ rule này chỉ cho video này.
- `raw/` và `out/` không commit (đã có `.gitignore` kiểu 1.1). Không đưa file Zoom gốc cho học viên. Không ghi passcode Zoom.
- Không push, tạo file, hay mời ai vào repo `ai-design-workflow-batch-1` khi Winnie chưa nói (Task 1 Step 3 và Task 2 phải hỏi trước).
- Không tạo folder `practice-1.2` (đã chốt không tạo lại). Không sửa deck, outline, lesson hay `design-process-with-ai-practice.md`; chỉ nhắc một dòng nếu cần đồng bộ.
- Dữ liệu trong video là dữ liệu giả hoàn toàn. Chữ tiếng Việt trong README mới đi qua `vi-edit`, rồi chạy `scripts/lint_vi.py`, sửa hết ERROR.

## Review Focus

- Repo đang là **PUBLIC** (`gh repo view` ngày 2026-12-17), trong khi plan 2026-12-15 ghi private. Public thì ai cũng đọc được `raw/transcripts/`: Task 1 Step 1 buộc Winnie chọn (đổi sang private + collaborator, hoặc giữ public và transcript phải anonymise sạch).
- Học viên clone **vào trong** folder project (video phải nói rõ "next to, not inside"): đoạn 1 có cảnh folder cạnh nhau trong Finder, và caption nhắc.
- Học viên `push` bị từ chối vì người khác push trước: đoạn 4 quay đủ thứ tự commit → pull → push, không chỉ push.
- Học viên copy cả repo vào project thay vì chỉ file: đoạn cuối chỉ copy đúng `raw/transcripts/<file>`, caption "only the files, not the whole repo".
- Lộ thông tin riêng trong lúc quay: tên tài khoản GitHub, Finder sidebar, folder mentoring, handle thật của học viên khác. Task 4 dùng `blurRegions` và `banned` như 1.1.

---

## Cấu trúc file

```
lessons/01-design-process-with-ai/demo/practice-1-shared-repo/
├── .gitignore        # raw/ và out/ (chép từ practice-1.1/.gitignore)
├── video.json        # sinh bởi V new, điền tay phần items
├── cut-list.md       # sinh bởi V cutlist, đừng sửa tay
├── raw/              # file Zoom, không commit
└── out/              # video render, không commit
```

Thêm một mục vào `lessons/01-design-process-with-ai/demo/README.md` (Task 5). Nhạc mới là thay đổi ở repo skills, không nằm trong folder này.

---

### Task 1: Chuẩn bị trước khi quay

**Files:**
- Create: `lessons/01-design-process-with-ai/demo/practice-1-shared-repo/` qua `V new`
- Read: `lessons/01-design-process-with-ai/demo/practice-1.1/video.json` làm mẫu

**Interfaces:**
- Produces: folder video có `video.json` khung, `.gitignore`, kịch bản quay 6 đoạn (bảng dưới) để Winnie làm theo.

`V` = `python3 "/Users/winnie.nguyen/Developer/skills/plugins/teaching/skills/teaching-video/scripts/video.py"`.

- [ ] **Step 1: Hỏi Winnie chốt quyền repo.** Repo `vannguyen2910/ai-design-workflow-batch-1` hiện PUBLIC. Hỏi: giữ public (transcript phải anonymise sạch, không cần mời ai) hay đổi sang private (phải mời collaborator trước buổi học). Kết quả hiện lên trong README mới ở Task 5, không lên video.
- [ ] **Step 2: Khung video.** Chạy `V new lessons/01-design-process-with-ai/demo/practice-1-shared-repo --type walkthrough`, rồi `cp lessons/01-design-process-with-ai/demo/practice-1.1/.gitignore` sang folder mới. Verify: `git check-ignore -v .../practice-1-shared-repo/raw/x.mp4` in ra rule từ `.gitignore`.
- [ ] **Step 3: Chuẩn bị đồ quay (hỏi Winnie trước khi push gì lên repo).**
  - Một thư mục project giả (`my-delivery-project`) và một file `interview-01.md` toàn dữ liệu bịa, tên file theo `<handle>-interview-01.md` hoặc đúng quy ước repo, cùng handle demo (không phải handle học viên thật).
  - Để quay đoạn 6 cần ít nhất một transcript của "bạn khác" trong `raw/transcripts/`. Hỏi Winnie dùng file thật của học viên đã anonymise, hoặc đẩy một file giả `demo-02-interview-01.md` rồi xoá sau khi quay.
- [ ] **Step 4: In kịch bản quay cho Winnie.** Một đoạn một dòng, kèm prompt mẫu và cảnh cần thấy:

| # | Đoạn | Cảnh phải thấy | Prompt hiện trên màn hình |
|---|---|---|---|
| 1 | Open the repo, ask AI to clone it | trang GitHub, rồi Finder cho thấy repo nằm **cạnh** folder project | "Clone https://github.com/vannguyen2910/ai-design-workflow-batch-1 next to my project folder, not inside it" |
| 2 | Open the cloned folder in your AI tool | mở folder đã clone | (không) |
| 3 | Put your transcript in `raw/transcripts/` | kéo file vào, tên có handle | (không) |
| 4 | Commit, pull, then push | AI chạy ba lệnh, kết quả ở terminal | "Commit my new file, pull the latest, then push" |
| 5 | Check it on GitHub | file mới hiện trong `raw/transcripts/` trên GitHub | (không) |
| 6 | When everyone has uploaded: pull, copy only the files you need | pull, rồi copy 1 đến 2 file về `my-delivery-project/` | "Pull the latest, then copy the transcripts I need into my project folder (only the files, not the whole repo)" |

- [ ] **Step 5: Commit** (chỉ khi Winnie nói): `git add lessons/01-design-process-with-ai/demo/practice-1-shared-repo/{video.json,.gitignore}` rồi `git commit -m "demo: scaffold practice 1 shared-repo video"`.

---

### Task 2: Winnie quay màn hình bằng Zoom (việc của Winnie)

**Files:**
- Create: `.../practice-1-shared-repo/raw/practice-1-shared-repo-full.mp4` (copy từ Zoom, không commit)

**Interfaces:**
- Consumes: kịch bản 6 đoạn ở Task 1 Step 4.
- Produces: một file quay liền, nói thời điểm "cấm" (lộ tên tài khoản, folder mentoring, handle học viên thật) để Task 4 đưa vào `banned`.

- [ ] **Step 1: Quay một lượt liền theo bảng**, chỉ quay cửa sổ công cụ AI, trình duyệt và Finder; ẩn Dock và thanh menu nếu lộ tên. Đọc `references/zoom-recording.md` của skill trước khi quay.
- [ ] **Step 2: Báo Claude** đường dẫn file, danh sách thời điểm cần bỏ hoặc che. Claude chép file vào `raw/` và chạy `V sheets <folder>` để kiểm tra có đọc được hết 6 đoạn.

---

### Task 3: Nhạc nền mới (sửa skill `teaching-video`)

**Files:**
- Modify: `/Users/winnie.nguyen/Developer/skills/plugins/teaching/skills/teaching-video/scripts/music.py`
- Modify: `.../scripts/video.py:101` (chỗ gọi `make`)
- Modify: `.../references/video-json.md` (ghi khoá `music`)
- Test: `.../scripts/tests/test_media.py`

Skill nằm trong repo `skills`, không phải repo khoá học: commit riêng ở đó, chỉ khi Winnie nói.

**Interfaces:**
- Produces: `make(seconds: float, out: str | Path, style: str = "calm") -> None`; `style` thuộc `{"calm", "upbeat"}`, giá trị khác raise `ValueError`. `video.py` gọi `make(..., style=v.get("music", "calm"))`.

- [ ] **Step 1: Viết test fail** trong `test_media.py`: `test_make_calm_is_unchanged` (WAV `calm` của `make(2, tmp)` có cùng byte với trước khi sửa, lưu hash trong test), `test_make_upbeat_differs_and_length` (WAV `upbeat` khác hash `calm`, dài 2s ±0.05, mono 32000 Hz), `test_make_unknown_style_raises` (`pytest.raises(ValueError)`).
- [ ] **Step 2: Chạy test, thấy fail.** Run: `python3 -m pytest scripts/tests/test_media.py -v -k make`. Expected: FAIL (`make` chưa nhận `style`).
- [ ] **Step 3: Implement style `upbeat` trong `music.py`.** Giữ nguyên nhánh `calm` y hệt (cùng seed, cùng hợp âm). `upbeat`: nhịp 112 BPM, bar 4 beat, kick sin giảm tần số trên beat 1 và 3, hi-hat noise ngắn trên mỗi nửa beat, bass một nốt gốc mỗi bar, chuỗi hợp âm trưởng sáng (ví dụ C–G–Am–F), pluck 8 nốt mỗi bar từ thang pentatonic. Vẫn chuẩn hoá peak 0.8, vẫn một file WAV mono, không sample ngoài.
- [ ] **Step 4: Nối `video.py`.** Đọc `v.get("music", "calm")`; thêm `"music"` vào các khoá hợp lệ của `spec.validate` nếu `validate` từ chối khoá lạ. Ghi khoá này vào `video-json.md`.
- [ ] **Step 5: Chạy lại toàn bộ test.** Run: `python3 -m pytest scripts/tests -v`. Expected: tất cả PASS.
- [ ] **Step 6: Nghe thử cho Winnie duyệt.** `python3 scripts/music.py` không có CLI style, nên chạy `python3 -c "from music import make; make(30,'<scratchpad>/upbeat.wav','upbeat')"` từ `scripts/`, gửi file cho Winnie nghe. Chưa ưng thì chỉnh BPM, âm sắc, rồi nghe lại. Lưu ý: `theme.music.volume` là 0.16; nếu nhịp trống làm nhạc to hơn bản cũ thì giảm biên độ trong `music.py`, không đổi theme dùng chung.

---

### Task 4: Dựng video

**Files:**
- Modify: `.../practice-1-shared-repo/video.json`
- Create (sinh): `.../practice-1-shared-repo/cut-list.md`, `out/practice-1-shared-repo.mp4`

**Interfaces:**
- Consumes: `raw/practice-1-shared-repo-full.mp4`, danh sách che/cấm từ Task 2; `make(..., style)` từ Task 3.
- Produces: `video.json` có `"music": "upbeat"`, `kicker: "Practice 1"`, `title: "Use someone else's repo and share your transcript"`, `highlight`, `subtitle: "Watch one part, then do it on your computer"`, `outro`, `blurRegions`, `blurs`, `banned`, `privacyNote`, `items` (sáu đoạn `s01` đến `s06`, mỗi đoạn có `caption`, `ranges`, `out`, `zoom` khi cần nhãn bấm). Tổng thời lượng sau `out` ≈ 3:30 (khoảng 210s, mỗi đoạn 25 đến 40s; đoạn 4 và 6 dài nhất).

- [ ] **Step 1: Đề xuất danh sách đoạn, vùng che, đoạn cấm cho Winnie duyệt** (đọc `references/privacy.md`, `references/video-json.md`). Thời điểm và toạ độ lấy từ frame đã xem trong `out/sheets/`, không đoán. Ghi mỗi đoạn có hai chia part: "Upload your transcript" (đoạn 1 đến 5) và "When everyone has uploaded" (đoạn 6).
- [ ] **Step 2: Điền `video.json`.** Caption dùng đúng câu của bảng ở Task 1 và hai bước "When everyone has uploaded". `outro.title`: "Is your transcript on GitHub?"; `outro.lines`: "Your handle is in the file name", "Only copy the files you need, not the whole repo". Giữ cấu trúc như `practice-1.1/video.json`.
- [ ] **Step 3: Cắt và dựng.** Chạy `V cut <folder>`, xem lại đoạn đã cắt để đặt `zoom` vào chỗ nhãn bấm, rồi `V render <folder>`. Verify: tạo ra `out/practice-1-shared-repo.mp4`, độ dài trong khoảng 3:20 đến 3:40 (`ffprobe -v error -show_entries format=duration -of csv=p=0 <file>`).
- [ ] **Step 4: Soát.** Chạy `V check <folder>`, mở từng tấm trong `out/check/`, tìm tên tài khoản, Finder sidebar, handle thật còn lộ. Sửa `blurs` hoặc `banned`, render lại cho tới khi sạch. Báo rõ phần chưa xem (frame tĩnh không thay được xem cả video và nghe nhạc).
- [ ] **Step 5: Sinh cut-list.** `V cutlist <folder>`; verify `cut-list.md` có đúng 6 hàng và các caption khớp bảng.
- [ ] **Step 6: Commit** (chỉ khi Winnie nói): `git add .../practice-1-shared-repo/video.json .../practice-1-shared-repo/cut-list.md` rồi `git commit -m "demo: practice 1 shared-repo walkthrough"`. Không add `raw/` và `out/`.

---

### Task 5: Ghi vào README demo và giao video

**Files:**
- Modify: `lessons/01-design-process-with-ai/demo/README.md`

**Interfaces:**
- Consumes: kết quả quyết định quyền repo ở Task 1 Step 1, video đã duyệt ở Task 4.

- [ ] **Step 1: Thêm một mục "Practice 1: share your transcript" vào `demo/README.md`**, theo format bảng "Part / What you do" của 1.1: 6 đoạn, một câu lưu ý ("AI may name things differently from the video, read what it proposes before you accept"), dòng quyền truy cập đúng với quyết định (đã mời collaborator, hoặc repo public nên transcript phải anonymise), dòng `Files`. Tiếng Việt nếu có thì qua `vi-edit`.
- [ ] **Step 2: Lint.** Chạy `scripts/lint_vi.py` của skill `vi-edit` trên `demo/README.md`; verify không còn ERROR. Báo kết quả lint.
- [ ] **Step 3: Giao.** Gửi `out/practice-1-shared-repo.mp4` cho Winnie xem. Không đăng, không gửi đi đâu. Nhắc một dòng: file practice `.md` và deck practice cần nhắc đồng bộ link video, chỉ làm khi Winnie yêu cầu.

---

## Self-review

- Spec coverage: 4 bước "How to do" = đoạn 1 đến 5 (bước 4 tách thành push và kiểm tra GitHub); 2 bước "When everyone has uploaded" = đoạn 6. Câu hỏi đã chốt (kiểu, độ dài, quyền, công cụ) đều có chỗ trong plan.
- Review Focus: mỗi mục có đoạn hoặc bước kiểm tra riêng (Task 1 Step 1; đoạn 1 và Task 4 Step 4; đoạn 4; đoạn 6).
- Tên nhất quán: folder `practice-1-shared-repo`, file `practice-1-shared-repo-full.mp4`, `V` đã định nghĩa ở Task 1.
- Plan không có phần code vì sản phẩm là video; lệnh kiểm tra dùng `V`, `ffprobe`, `git check-ignore`.

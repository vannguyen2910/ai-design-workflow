# Lesson 5: Sắp lại thứ tự dạy theo quy trình làm thật

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Học viên đi qua Lesson 5 đúng thứ tự họ sẽ làm khi dựng prototype từ một design system có sẵn.

**Architecture:** Đổi thứ tự slide. Slide phụ được skip (thuộc tính `hidden` trên `<section>`), vẫn nằm ngay cạnh phần liên quan. Không xoá, không dời xuống cuối deck. Lesson và outline sắp lại theo cùng trục.

**Spec:** Câu trả lời của Winnie ngày 2026-12-08: mục tiêu là "dựng prototype từ DS có sẵn"; được đổi thứ tự và cắt bớt; sắp theo quy trình làm thật; gửi đề xuất để duyệt trước khi sửa.

## Global Constraints

- Không sửa gì trên deck, outline hay lesson trước khi Winnie duyệt file này.
- Đọc `deck.json` bản live ngay trước khi publish, vì Winnie hay tự dời slide.
- Slide phụ chỉ skip tại chỗ bằng `hidden`. Không xoá, không tạo Appendix.
- Chữ trên slide tiếng Anh, notes và lesson tiếng Việt. Không tên công cụ AI. Không commit.

## Review Focus

- Quiz phải hỏi đúng những gì đã dạy trước nó.
- Không slide nào nhắc tới khái niệm chưa được dạy (ví dụ slide quy trình nhắc "Rules" trước phần Rules).
- Không có hai slide nền đậm liền nhau sau khi đổi chỗ.
- Notes có câu nhắc tới "slide trước" phải đúng với slide đứng trước mới.
- Ví dụ Urban Farm vẫn đi theo một mạch, không nhảy qua lại.

---

## 1. Chẩn đoán

| # | Vấn đề | Ở đâu | Vì sao học viên bị rối |
|---|---|---|---|
| 1 | Dạy dựng trước, dạy rules và skill sau | Phần 3 (Second View) đứng trước phần 4 (Control) | Slide 29 "Rules, shell, flow, build, review" ghi bước 1 là "Write or adopt a rules file first", nhưng rules phải 10 slide sau mới được dạy. Làm thật thì set up rules trước rồi mới dựng |
| 2 | Phần design system bị chen ngang | Slide 18 đến 24 | Năm slide về design system có sẵn, Ant Design và nhiều repo nằm giữa "Urban Farm: three layers" và "From shell to journey". Mạch "ba layer, rồi scope" bị cắt đôi |
| 3 | Hai slide nói cùng một ý | `ds-starter` và `ds-flow` | Cả hai đều là "chọn bộ, đổi token, giữ ít component" |
| 4 | Nội dung nâng cao chiếm giờ chính | `ds-ant-find`, `ds-ant-theme`, `ds-shared`, `package-optional`, `req-element` | Mục tiêu là dựng từ DS có sẵn. Chọn DS mới hay chia sẻ DS cho nhiều team là chuyện khác |
| 5 | Hook đứng lẫn với rules và skill | Slide 49 | Hook là bước kiểm tra tự động, hợp với phần kiểm tra và sửa hơn |
| 6 | Tổng kết đứng sau quiz | `system-map` sau quiz 2 | Bản đồ hệ thống nên là phần gom lại trước khi kiểm tra |
| 7 | Hai slide cùng tên "Looked fine, was wrong" | Slide 3 và 34 | Nên làm thành cặp mở và đóng có chủ ý: slide 3 đặt câu hỏi, slide 34 trả lời bằng ví dụ thật |
| 8 | Phần mở đầu dài | `big-products`, `two-teams` | Hai slide ví dụ công ty trước khi học viên biết đang học gì |

## 2. Thứ tự đề xuất

Trục: **Vì sao → Chuẩn bị design system → Set up dự án → Dựng và kiểm tra → Chia sẻ.**

| Phần | Slide (id) | Học viên trả lời được câu gì |
|---|---|---|
| Mở đầu | cover, agenda, activity-looked-fine | Hôm nay học gì, vì sao prototype "trông ổn" vẫn sai |
| 1. Vì sao | divider-01, four-problems, the-aim, *big-products*, prototype-question, *two-teams* | Dựng từng màn từ đầu thì lệch thế nào; prototype này trả lời câu hỏi gì |
| 2. Chuẩn bị design system | divider-02, one-view-what, four-layers, token-what, component-what, shell-what, template-what, uf-layers, ds-flow, *ds-starter*, *ds-ant-find*, *ds-ant-theme*, *ds-shared*, **quiz-opener, quiz-1** | Design system có những layer nào; chưa có thì lấy từ đâu |
| 3. Set up dự án | divider-03 (đổi tên thành "Set up"), scope, uf-folder, discuss-keep-drop, gate-rules-skill, rules-what, uf-rules, which-rules, rewrite-rules, rules-as-decisions, uf-pattern, skill-what, which-skills, skills-example, *package-optional* | Dựng journey nào, folder ra sao, set up rule, pattern và skill nào trước khi dựng |
| 4. Dựng và kiểm tra | divider-04 (đổi tên thành "Build and check"), two-prompts, second-view, feed-build, *req-element*, build-process, prototype-limits, fix-layer, uf-button, uf-wrong, hook-what, system-map, quiz-opener-end, quiz-2 | Dựng màn thế nào, sai thì sửa ở layer nào, kiểm tra tự động ra sao |
| 5. Chia sẻ | divider-05, code-vs-figma, three-ways, share-html, live-site, discuss-send-link, proto-hub | Gửi prototype cho người khác bằng cách nào |
| Kết | qa, practice | |

Slide in nghiêng là slide skip: vẫn ở đúng chỗ, bỏ qua khi trình chiếu, bật lại khi lớp cần. Deck vẫn 62 slide, trình chiếu 54.

**Repo design system dùng chung nhiều team (`ds-shared`) để ở đâu:** cuối phần 2, ngay sau hai slide Ant Design. Thứ tự trong phần 2 đi từ nhỏ đến lớn: design system có những layer nào, chưa có thì lấy bộ có sẵn (ví dụ Ant), rồi khi nhiều team cùng dùng thì tách thành repo riêng. Mặc định skip, vì mục tiêu buổi này là dựng từ design system có sẵn; bật lên khi lớp có nhiều người ở công ty có nhiều team. Trong lesson, nó vẫn nằm ở mục 2.7.

**Vì sao quiz 1 dời lên cuối phần 2:** câu hỏi "màu brand sai ở mọi màn, sửa layer nào" trả lời được ngay sau khi học token. Như vậy hai quiz cách nhau xa hơn, mỗi nửa buổi có một lần dừng.

## 3. Việc làm sau khi duyệt

### Task 1: Deck

- [ ] Đọc `deck.json` live. Áp thứ tự ở mục 2.
- [ ] Thêm thuộc tính `hidden` vào thẻ `<section>` của tám slide in nghiêng.
- [ ] Sửa `sections` trong `deck.json` theo năm phần.
- [ ] Đổi tiêu đề divider-03 thành "Set up", divider-04 thành "Build and check"; sửa notes của hai divider.
- [ ] Quiz 1: dòng đáp án bỏ vế "fix at the widest layer" (chưa dạy), chỉ giữ "Brand colour lives in tokens".
- [ ] `uf-wrong`: đổi kicker hoặc notes để nhắc lại câu hỏi của slide 3.
- [ ] Rà notes có chữ "slide trước", "ở trên", "vừa rồi" ở mọi slide đổi chỗ.
- [ ] Chạy `check_deck.py` trên bản tải về. Expected: không có lỗi nền đậm liền nhau, không thiếu file.

### Task 2: Outline và lesson

- [ ] Outline: sắp block theo thứ tự mới, đánh lại số, thêm `(skip)` vào tiêu đề tám block slide skip, `slide_count: 62`.
- [ ] Lesson: sắp lại thành 1 Vì sao, 2 Chuẩn bị design system (gồm 2.7 hiện tại), 3 Set up dự án (phần 4.2 đến 4.7 và 4.11 hiện tại), 4 Dựng và kiểm tra (phần 3 hiện tại và 4.8 Hook, 4.10 Bản đồ), 5 Chia sẻ. Phần Ant Design và nhiều repo giữ ở 2.7, package giữ cạnh phần skill, ghi rõ là phần đọc thêm.
- [ ] Mục "Sau buổi học, bạn có thể": đổi thứ tự cho khớp năm phần.
- [ ] Practice: kiểm tra thứ tự các bước còn khớp thứ tự dạy; chỉ sửa nếu lệch.
- [ ] Chạy `lint_vi.py` trên các file đã đổi. Expected: không thêm ERROR so với trước (hiện 6 ERROR, 4 WARN).

## 4. Cần Winnie quyết

1. Hai slide Ant Design: skip trong deck này, có cần thêm vào deck Practice làm hướng dẫn từng bước không?

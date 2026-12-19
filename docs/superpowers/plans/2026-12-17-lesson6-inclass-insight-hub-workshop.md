# Lesson 6: workshop Build Insight Hub trên lớp

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Một run sheet 30 phút để Winnie chạy phần "Build Insight Hub (In class)" của Lesson 6 như một workshop: mỗi học viên rời lớp với một hub dựng từ insight thật của Lesson 5, có log, tìm và lọc được, và đã demo trước lớp.

**Architecture:** Workshop đi đúng chuỗi trên slide "Build the insight hub by rule": đưa insight đã qua Challenge vào folder card, AI chạy theo bộ rule và ghi log, rồi học viên dựng một trang tìm và lọc được bằng công cụ họ tự chọn trên repo của mình. Winnie đứng ở ba điểm dừng (phút 6, 16, 23) để kiểm, cuối buổi có demo và góp ý chung. Plan này chỉ tạo run sheet, chưa sửa practice, deck hay outline.

**Tech Stack:** Bộ rule [insight-hub-rules.md](../../../assets/starter-files/course-case/insight-hub-rules.md), insight của Lesson 5 (mỗi insight một file markdown, có ID và mã quote), công cụ AI của học viên, repo riêng của từng học viên.

**Spec:** Quyết định của Winnie ngày 2026-12-17 (chat): workshop khoảng 30 phút ở cuối buổi; làm cá nhân; dựng bằng bộ rule cộng AI; công cụ dựng trang do học viên quyết trên repo của họ; bắt buộc có insight thật từ Lesson 5; kết thúc bằng demo trước lớp rồi cả lớp góp ý (không đổi chéo). Nguồn nội dung: [insight-hub-lesson.md](../../lessons/06-insight-hub/materials/insight-hub-lesson.md) mục 1, [insight-hub-practice.md](../../lessons/06-insight-hub/materials/insight-hub-practice.md), slide "Build the insight hub by rule" và slide Practice trong outline.

## Global Constraints

- Lớp 7 đến 8 người, online, có designer, PO, PM. Câu hỏi và hướng dẫn role-neutral.
- Xưng hô: "chúng ta" cho cả lớp, "bạn" cho học viên.
- **AI chỉ thấy dữ liệu đã ẩn danh.** Nhắc ở phút 0.
- Insight vào hub phải qua cổng G1 đến G5 của bộ rule. Mâu thuẫn hoặc không chắc thì AI dừng và báo; decision và thứ hạng do học viên quyết, AI không đặt decision thành accepted.
- Lưu một checkpoint (commit hoặc copy folder) trước mỗi lần AI chạy, và AI ghi log mỗi insight một dòng.
- Công cụ dựng trang do học viên chọn. Ba điều giữ nguyên bất kể công cụ: mỗi insight một card có ID, rule rõ cho gộp, thêm mới và dừng, một trang cả team lọc được.
- Không ghi tên công cụ AI cụ thể trong tài liệu dạy học; dùng "công cụ AI".
- Không đồng bộ practice, deck hay outline khi chưa được yêu cầu. Không commit.

## Tiêu chí xong của workshop

Cuối phút 30, mỗi học viên có:

1. Một folder card: mỗi card một insight đã qua Challenge, có ID, bảng nguồn (mã quote), mức mạnh, tag.
2. Một log chạy rule, mỗi insight một dòng (`ADD`, `REINFORCE`, `CONTRADICT` hoặc `UNSURE`).
3. Một trang có ô tìm theo ID và từ khoá, bộ lọc theo loại card, tag, mức mạnh, và liên kết giữa các card.
4. Ít nhất một card opportunity gắn với insight của nó.

Phần còn lại (thêm hết insight, nhờ một người khác tìm thử) là bài về nhà, giữ nguyên như practice hiện tại.

## Điều kiện trước buổi (Winnie kiểm trước)

- [ ] Học viên đã được dặn mang insight đã kiểm tra và opportunity từ Lesson 5. Ai chưa có thì xử lý ở bài chữa đầu buổi, không để đến workshop (Winnie đã chốt: bắt buộc có insight thật).
- [ ] Bộ rule đang tham chiếu `toolkit/tools/new-item.py` và `build-report.py`, hai script này không nằm trong repo khoá, và nhắc `source-notes.md` (không còn lớp note từ Lesson 3). Winnie quyết sửa rule trước buổi hay dặn học viên bỏ qua hai dòng đó; plan không tự sửa file rule.
- [ ] `insight-file-example.md` còn dùng mã nguồn cũ (R, F, I), cần mã lượt như `I-02` (ghi trong README của course-case). Quyết dùng ví dụ nào làm mẫu card ở phút 3.

## Run sheet

### Task 1: Mở workshop và chốt đích (phút 0 đến 3)

**Winnie làm**
- Nói đích bằng một câu: "Cuối 30 phút, người trong team mở hub lên là tìm được insight mà không cần hỏi bạn."
- Chiếu bốn tiêu chí xong ở trên. Nhắc dữ liệu đã ẩn danh.
- Nhắc ba bước và hai điểm giữ chặt từ slide rule: gộp là gộp nguồn, không xoá ý kiến trái chiều; mâu thuẫn hoặc không chắc thì AI dừng.

**Học viên làm:** mở folder insight Lesson 5 và công cụ AI; tạo (hoặc chọn) repo hoặc folder làm việc.

**Xong khi:** mọi người nói được "hub của tôi có gì" trong một câu (gõ chat).

### Task 2: Chuẩn bị folder card và checkpoint (phút 3 đến 8)

**Học viên làm**
- Chọn các insight đã qua Challenge (chỉ những insight đó). Mỗi insight một file card, có ID, insight statement, bảng nguồn với mã quote, mức mạnh, tag, dòng "nguồn này không cho biết".
- Insight chưa qua Challenge thì để ngoài folder, ghi lại để làm ở nhà.
- Lưu checkpoint (commit hoặc copy folder).

**Winnie làm:** đi qua từng người ở chế độ im lặng (hoặc hỏi chat), kiểm cổng vào G1 đến G5 trên một card mỗi người.

**Điểm dừng 1 (phút 6):** hỏi cả lớp một câu: "Ai có card chưa qua cổng?" Người đó sửa card hoặc để ngoài folder, không lách.

**Xong khi:** mỗi người có tối thiểu 4 card trong folder (3 card làm hub nền, từ 1 card trở lên để chạy rule ở Task 3) và một checkpoint.

### Task 3: Viết rule và cho AI chạy (phút 8 đến 18)

**Học viên làm**
- Lấy bộ rule mẫu làm điểm xuất phát, sửa cho hợp team: giữ cổng vào, ba kết quả (gộp nguồn, thêm card mới, dừng và báo), thêm tiêu chí nếu muốn.
- Chia folder: 3 card đầu là hub nền (đã có card). Các insight còn lại đưa cho AI chạy theo rule từng cái một.
- AI ghi log mỗi insight một dòng. Học viên đọc log: dòng `UNSURE` và `CONTRADICT` do họ quyết, không để AI tự quyết.

**Winnie làm:** đứng ở lỗi hay gặp: AI gộp lời thay vì gộp nguồn; AI bịa source ID; AI làm nhẹ ý kiến trái chiều. Gặp lỗi nào thì chiếu đúng dòng trong "Không bao giờ" của rule.

**Điểm dừng 2 (phút 16):** mỗi người đọc to một dòng log của mình (một dòng hay nhất hoặc khó nhất). Hỏi: "Dòng nào AI dừng lại hỏi bạn, và bạn quyết thế nào?"

**Xong khi:** mỗi người có log hoàn chỉnh và ít nhất một dòng `REINFORCE` hoặc `UNSURE` đã được họ quyết. Nếu bộ insight của ai chỉ ra toàn `ADD`, họ ghi lại một cặp card gần nhau để thử, vì đó là chỗ rule được kiểm.

### Task 4: Dựng trang tìm và lọc (phút 18 đến 23)

**Học viên làm:** dựng một trang từ folder card, bằng công cụ họ chọn. Đủ ba thứ: ô tìm (ID và từ khoá), bộ lọc (loại, tag, mức mạnh), liên kết giữa card. Thêm card opportunity và gắn với insight của nó.

**Winnie làm:** không dạy công cụ cụ thể. Khi ai kẹt công cụ, nhắc lại ba điều bắt buộc và để họ tự đổi cách làm.

**Điểm dừng 3 (phút 23):** mỗi người tự kiểm bằng ba lần tìm cùng một insight: theo ID, theo từ khoá, theo bộ lọc. Ai thiếu một cách thì sửa tên, tag hoặc bộ lọc.

**Xong khi:** mỗi người tìm được cùng một insight bằng cả ba cách trên trang của mình.

### Task 5: Demo trước lớp và góp ý (phút 23 đến 30)

**Winnie làm**
- Chọn hai đến ba người xung phong, mỗi người khoảng hai phút: mở hub, tìm một insight bằng bộ lọc, chỉ một dòng log AI đã dừng lại hỏi.
- Sau mỗi demo, hỏi lớp một câu: "Nếu bạn là người mới vào team, bạn tìm được insight mình cần trong bao lâu?"
- Khép lại bằng một câu: hôm nay xong phần nền; ở nhà thêm hết insight và nhờ một người khác tìm thử mà không hướng dẫn.

**Học viên làm:** demo, hoặc xem rồi gõ chat một điều muốn lấy về dùng.

**Xong khi:** cả lớp đã thấy hub của ít nhất hai người, và mỗi người biết việc về nhà.

## Review Focus

- **Học viên chưa đủ insight để thấy REINFORCE hay CONTRADICT:** hub nền 3 card làm sẵn cho phép rule có cái để so; nếu ai vẫn toàn `ADD`, họ thử một cặp card gần nhau (Task 3).
- **AI gộp lời hoặc xoá ý kiến trái chiều:** kiểm ngay trong điểm dừng 2, đọc dòng log và mở hai card đối chiếu.
- **AI bịa source ID hoặc quote:** cổng G2 ở Task 2; nếu card có ID lạ, bỏ card đó khỏi folder.
- **Công cụ dựng trang không lọc được:** điểm dừng 3 bắt tìm ba cách; ai thiếu thì sửa tag hoặc bộ lọc trước khi demo.
- **Quá giờ ở Task 3 vì tranh luận UNSURE:** cắt ở phút 18, ghi dòng chưa quyết vào log để làm ở nhà; Task 4 và 5 không lùi.
- **Dữ liệu chưa ẩn danh đưa vào AI:** nhắc ở phút 0 và lại ở Task 2.

## Việc chưa nằm trong plan này

- Viết lại phần "Build Insight Hub (In class)" của [insight-hub-practice.md](../../lessons/06-insight-hub/materials/insight-hub-practice.md) thành các bước ở trên.
- Thêm slide hướng dẫn và slide mốc giờ cho workshop vào deck Lesson 6; sửa slide Practice trong outline.
- Sửa bộ rule và file insight mẫu theo ba mục "Điều kiện trước buổi".
- Thay đổi nào cũng chỉ làm khi bạn yêu cầu; hiện practice, deck và outline của Lesson 6 vẫn mô tả workshop cũ (một dòng "đưa insight và opportunity vào một hub").

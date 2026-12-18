# Lesson 7: hình minh hoạ Traditional và AI-assisted

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deck Lesson 7 có ba slide đặt cách làm tay cạnh cách làm có AI: user flow, process map, concept sketch.

**Architecture:** Ảnh làm tay lấy từ research Urban Farming của Winnie. Với user flow và process map, AI vẽ lại đúng case đó thành HTML, chụp PNG, để hai nửa slide so được với nhau. Mỗi slide hiện ảnh làm tay trước, một click hiện ảnh AI.

**Tech Stack:** Slides artifact `1fd8c363-0686-41df-ad0d-c057e3a16807`, `upload_asset`, `publish_files`, `sips`, Chrome headless.

**Spec:** Yêu cầu của Winnie ngày 2026-12-18: "lesson 7 đang thiếu hình minh hoạ traditional và AI assisted, ví dụ như User's flow làm bằng manual và AI như các lesson khác tôi có". Không có spec riêng.

## Giả định cần Winnie xác nhận

- Case cho cả ba cặp là Urban Farming, không phải Delivery App hay Travel Buddy.
- Ảnh Crazy 8s có nét vẽ của người tham gia workshop. Cắt bỏ tên; Winnie xác nhận được dùng trên lớp.
- Không dùng ảnh trong `01_Work` (NAB, Go1) vì là tài liệu công ty, không dùng homework của mentee.

## Nguồn ảnh

Gốc: `~/Library/CloudStorage/GoogleDrive-nguyenphuctuongvan@gmail.com/My Drive/05_Learning/SRH/ UX Practice-based research - Urban Farming/Raw workshop/` (tên folder `SRH/ UX…` có dấu cách ở đầu).

| File | Kích thước | Dùng cho |
|---|---|---|
| `Farmer Flows.png` | 2176×1530 | user flow, chỉ cắt "Flow 2: List my weekly harvest" |
| `Combined Flow.png` | 5123×780 | process map hai lane farmer và consumer |
| `Crazy 8s.png` | 1924×1482 | concept sketch, chỉ cắt các ô vẽ, bỏ tên |

## Global Constraints

- Winnie sửa deck trực tiếp: đọc lại `deck.json` ngay trước khi lưu; dùng `base_version` mới nhất, `shared_live: "already_open_to_outside_guests"`, `artifact_title: "Lesson 7 - Explore Ideas"`; chỉ gửi file đã đổi.
- Chữ trên slide tiếng Anh, notes tiếng Việt qua `vietnamese-writing:vi-edit`, xưng "chúng ta" và "bạn", lint hết ERROR.
- Notes là gạch đầu dòng, có đúng một "Câu hỏi cho lớp:".
- Phần tử `position:absolute` đặt trực tiếp dưới `<section>`. Chữ nhỏ nhất 24px. Nền slide trắng.
- Không tên công cụ AI, không thời lượng. Không nói AI nhanh hơn hay tốt hơn bao nhiêu vì chưa đo.
- Không đồng bộ outline, lesson. Không commit.

## Review Focus

- Flow rộng thu về 1728px thì chữ trong node khó đọc: title và nhãn phải tự nói được ý, notes nói rõ "nhìn hình dạng flow, không đọc từng ô".
- Bản AI thêm bước không có trong bản làm tay: phải đối chiếu từng bước trước khi chụp.
- Học viên tưởng bản AI do người làm tay duyệt: nhãn ghi "AI-assisted (draft)".
- Email, tên người thật hoặc thanh công cụ của board lọt vào ảnh cắt.
- Winnie đã sửa hoặc đổi thứ tự slide giữa chừng: chèn id theo slide đứng trước, không theo số.

---

### Task 1: Ảnh làm tay

**Files:**
- Create: `lessons/07-explore-ideas/assets/trad-user-flow-harvest.png`, `trad-process-map-farming.png`, `trad-crazy8s-farming.png`

- [ ] **Step 1:** Cắt ba ảnh theo bảng "Nguồn ảnh" bằng `sips`/PIL. Không sửa nội dung trong ảnh.
- [ ] **Step 2:** Mở từng PNG kiểm: không còn tên người, không mất node ở mép.

### Task 2: Bản AI-assisted của cùng case

**Files:**
- Create: `lessons/07-explore-ideas/demo/traditional-vs-ai/weekly-harvest-narrative.md`, `user-flow.html`, `process-map.html`
- Create: `lessons/07-explore-ideas/assets/ai-user-flow-harvest.png`, `ai-process-map-farming.png`

**Interfaces:**
- Consumes: hai ảnh làm tay của Task 1.
- Produces: hai PNG `ai-*`, cùng tỉ lệ khung với ảnh làm tay tương ứng.

- [ ] **Step 1:** Chép các bước của Flow 2 thành bảng narrative (#, Step, Who, What happens, Source). Ô không đọc được ghi `[to confirm]`.
- [ ] **Step 2:** Vẽ `user-flow.html` từ bảng: một node một hàng, có đủ các điểm rẽ của bản tay, không thêm bước.
- [ ] **Step 3:** Vẽ `process-map.html` hai lane từ `Combined Flow.png` và `Farmer Flows.png`, giữ tên các giai đoạn ở hàng đầu.
- [ ] **Step 4:** Chụp PNG, đối chiếu số node và nhánh với bản tay. Kỳ vọng: không có node nào không tìm được ở bản tay.

### Task 3: Ba slide trong deck

**Files:**
- Create (artifact): `project/slides/compare-user-flow.html`, `compare-process-map.html`, `compare-sketch.html`
- Modify (artifact): `project/deck.json` (`order`)

| id | Chèn sau | Title | Khối hiện sẵn | Một click |
|---|---|---|---|---|
| `compare-user-flow` | `task-vs-user-flow` | One flow, *two ways* | "By hand" + ảnh tay | "AI-assisted (draft)" + ảnh AI |
| `compare-process-map` | `processmap-what` | The same map, *two ways* | như trên | như trên |
| `compare-sketch` | `sketch-ai-reads` | Sketch by hand, *read by AI* | "Crazy 8s by hand" + ảnh tay | "AI reads it" + ảnh màn hình ở `sketch-examples` `[to confirm]` |

Hai slide flow xếp trên dưới (mỗi khối rộng 1728px). Slide sketch xếp trái phải. Ảnh màn hình ở `sketch-examples` không cùng case Urban Farming; nếu Winnie không đồng ý thì slide này chỉ giữ ảnh Crazy 8s.

- [ ] **Step 1:** `upload_asset` năm PNG, ghi lại `/_blob/<id>`.
- [ ] **Step 2:** Viết ba slide theo bảng. Notes mỗi slide: cách làm tay làm gì, AI làm phần nào, người kiểm phần nào; một câu hỏi về kinh nghiệm của học viên.
- [ ] **Step 3:** Chạy `check_deck.py` (skill `teaching-slide-deck`) và `lint_vi.py`. Kỳ vọng: không ERROR mới, 0 lỗi lint.
- [ ] **Step 4:** Render ba slide ra PNG và xem: ảnh không méo, không tràn khung.
- [ ] **Step 5:** Đọc lại `deck.json`, chèn ba id, `publish_files`. Đọc lại kiểm mỗi id xuất hiện đúng một lần.
- [ ] **Step 6:** Báo link ba slide, nói rõ chưa xem trên claude.ai, outline và lesson đang lệch.

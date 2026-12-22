# Lesson 7: thêm ví dụ minh hoạ Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ba slide lý thuyết đang thiếu hình (How might we, Solution, Concept sketch) và slide "Sketch vs wireframe" có ví dụ thật lấy từ máy Winnie.

**Architecture:** Thêm ba slide ví dụ, mỗi slide một ảnh lớn, ngay sau slide định nghĩa. Sửa một slide có sẵn. Ảnh được cắt từ board gốc rồi upload làm asset của deck.

**Tech Stack:** Artifact Slides (deck `1fd8c363-0686-41df-ad0d-c057e3a16807`), `sips`, `check_deck.py`, `lint_vi.py`.

**Spec:** không có file riêng. Yêu cầu: "Lesson 7 này thiếu các ví dụ minh hoạ, trong máy tôi có các ví dụ potential để sử dụng không?"

## Global Constraints

- Chữ trên slide bằng tiếng Anh, speaker notes bằng tiếng Việt ("chúng ta" / "bạn"), qua `vi-edit`, lint 0 ERROR.
- Title 2–3 từ, một từ accent `#6b3fee`, nền trắng, chữ nhỏ nhất 24px.
- Case: Urban Farming (research của Winnie). Link demo: Travel Buddy (đã public).
- Không dùng ảnh Go1, Ovida, homework của mentee.
- Deck đang mở cho khách ngoài: ảnh đưa lên không được có tên hay mặt người.
- Đọc lại version deck trước khi lưu; chỉ gửi file đã đổi.
- Chỉ sửa deck. Không sửa outline, lesson; không commit.

## Review Focus

- Chữ trong board nhỏ quá, ngồi cuối lớp không đọc được: cắt một cụm, không để cả board.
- Sticky note còn tên người ("Anh", "Name") hoặc ảnh chụp giấy có chữ ký: cắt bỏ.
- Board viết "Urban Farmer" còn các slide trước dùng Delivery App: notes phải nói rõ đây là case khác.
- Winnie đã sửa deck sau version `1797606443-ea1c`: giữ bản mới.
- Link demo bị chết: kiểm trả 200 trước khi gắn.

## Nguồn ảnh

`$D` = `~/Library/CloudStorage/GoogleDrive-*/My Drive/03_Mentoring/library/lessons/03-develop/develop-solutions-ideate/assets`

| Ví dụ | File | Cắt lấy |
|---|---|---|
| HMW | `$D/Ideate workshop - May 2026.png` (2946x1562) | nửa trái: cụm "Make the shopping habit more convenient" và "Affordable pricing" |
| Solution map | `$D/Urban Farming - Opportunity mapping.png` (2646x1488) | cả ảnh, từ Persona đến Solution Elements |
| Concept sketch | `$D/Urban Farming - Concept Sketching.png` (2666x1368) | hàng "The Seasonal Pack" |
| Wireframe | `../workspace-template/project/travel-app/work/wireframes/3-plan.png` | một màn "Plan" bên trái |

Link demo: `https://vannguyen2910.github.io/ai-design-workflow-template/project/travel-app/work/opportunity-mapping-diagram/opportunity-map.html`

---

### Task 1: Ba slide ví dụ

**Files:**
- Create: `project/slides/hmw-example.html`, `solution-map-example.html`, `concept-sketch-example.html`
- Modify: `project/deck.json` (`order`: `hmw-example` sau `hmw-what`, `solution-map-example` sau `solution-what`, `concept-sketch-example` sau `sketch-what`)

| Slide | Kicker | Title | Dòng dưới ảnh |
|---|---|---|---|
| `hmw-example` | Real example | **HMW** board | Each question names an outcome, not a solution |
| `solution-map-example` | Real example | **Solution** map | One opportunity, several solutions · link "Open another map" |
| `concept-sketch-example` | Real example | **Concept** sketch | One idea, a few key moments, rough on purpose |

- [ ] **Step 1:** Tải deck hiện tại về `scratchpad/lesson7/`, ghi lại version.
- [ ] **Step 2:** Cắt ba ảnh theo bảng "Nguồn ảnh" bằng `sips -c <h> <w> --cropOffset <y> <x>`, mở từng ảnh kiểm: chữ đọc được, không có tên hay ảnh người.
- [ ] **Step 3:** Upload ba ảnh (`upload_asset`), viết ba slide theo khuôn `user-flow-examples.html` (một ảnh, một dòng), notes 3–4 gạch đầu dòng gồm một "Câu hỏi cho lớp:".
- [ ] **Step 4:** Thêm ba id vào `order`.

### Task 2: Slide "Sketch vs wireframe"

**Files:** Modify `project/slides/thinking-tool.html`

- [ ] **Step 1:** Giữ title và chữ hiện có, chia hai cột: trái là ảnh concept sketch (một ô của "The Seasonal Pack"), phải là ảnh wireframe "Plan". Nhãn: "Sketch: still asking" và "Wireframe: already deciding".
- [ ] **Step 2:** Thêm một gạch đầu dòng vào notes: hai ảnh từ hai sản phẩm khác nhau, chỉ so mức độ chi tiết.

### Task 3: Kiểm và lưu

- [ ] **Step 1:** `python3 <skill>/scripts/check_deck.py scratchpad/lesson7/project`. Expected: chỉ còn ERROR nền vàng của break-time và các WARN đã có.
- [ ] **Step 2:** `python3 <vi-edit>/scripts/lint_vi.py <4 file slide>`. Expected: `0 ERROR`.
- [ ] **Step 3:** Chụp 4 slide bằng Chrome headless, xem bố cục.
- [ ] **Step 4:** `curl` link demo. Expected: `200`. Lưu deck bằng `publish_files`, `shared_live: already_open_to_outside_guests`.

# Lesson 5: sắp lại thứ tự slide

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thứ tự dạy trong deck Lesson 5 đi từ khái niệm đến cách làm rồi mới đến thử và kiểm.

**Architecture:** Chỉ đổi `order` trong `project/deck.json` và vài câu trong speaker notes đang chỉ sai "slide kế tiếp". Không thêm, không xoá, không đổi chữ trên slide.

**Tech Stack:** Slides artifact `1995df5b-379e-4d5b-a027-1dd0bcd19d22` (thuộc tổ chức khác, quyền Editor), `edit_version`.

**Spec:** Yêu cầu của Winnie (review thứ tự dạy) và bốn câu trả lời ngày 2026-12-15: sửa cả 4 chỗ (journey, scoring, design challenge, persona); định nghĩa insight statement ngay sau activity; bảng bốn khái niệm làm slide ôn; chỉ sắp lại, không cắt.

## Global Constraints

- Winnie sửa deck trực tiếp: đọc lại file ngay trước khi sửa, dùng `base_version` mới nhất, gặp 409 thì đọc lại rồi sửa lại.
- Chữ tiếng Việt trong notes đi qua `vietnamese-writing:vi-edit`, chạy `lint_vi.py`, hết ERROR.
- Xưng hô: "chúng ta" cho cả nhóm, "bạn" cho học viên.
- Không đồng bộ slide outline hay lesson. Không commit.
- Slide đang `hidden` (`syn-check`, `syn-challenge-example`) giữ nguyên.

## Review Focus

- Notes còn câu "Tiếp theo là…" hoặc "vừa xem" trỏ sai slide.
- Số "cách dùng AI" đọc ngược (2 rồi mới 1) sau khi đổi chỗ persona.
- Ví dụ chấm điểm chốt Pick/Drop trước bước reframe: notes phải nói đó là quyết định tạm.
- Danh sách `order` mới mất hoặc trùng slide.
- Hai slide nền tối nằm cạnh nhau.

---

### Task 1: Đổi `order` trong `project/deck.json`

**Files:** Modify: artifact `project/deck.json` (mảng `order`)

**Interfaces:** Produces: thứ tự mới mà Task 2 dựa vào. `sections` không đổi.

- [ ] **Step 1:** Đọc lại `project/deck.json`, lưu bản cũ vào scratchpad.
- [ ] **Step 2:** Đổi đúng các đoạn sau.

| Phần | Thứ tự mới |
|---|---|
| Synthesis | `divider-syn, activity-insight, syn-statement, trad-affinity, syn-steps, synthesis-howto, syn-insight` |
| Persona | `persona-what, persona-example, persona-process, persona-howto, persona-ai-example, m2, m1` |
| Journey | `journey-what, journey-structure, trad-journey, journey-example, journey-evidence, journey-howto, journey-ai-example, m3, m5, recap-understand` |
| Scoring | `opp-tree, score-choose, score-example, reframing, opp-howto` |
| Design challenge | `opp-map-example, opp-levels, dc-what, opp-to-dc, dc-example` (`opp-levels` rời khỏi chỗ giữa `trad-problem-board` và `opp-what`) |

- [ ] **Step 3:** Kiểm: `sorted(new) == sorted(old)`, `len(set(new)) == len(old)`, và từng đoạn trong bảng xuất hiện liền nhau đúng thứ tự. Expected: cả ba đúng.

### Task 2: Sửa notes cho khớp thứ tự mới

**Files:** Modify: `<aside>` của 10 slide trong `project/slides/`.

**Interfaces:** Consumes: thứ tự của Task 1.

- [ ] **Step 1:** Đọc lại 10 slide dưới đây.
- [ ] **Step 2:** Sửa đúng các câu này.

| Slide | Câu đang có | Đổi thành |
|---|---|---|
| `syn-statement` | "Format chỉ giúp diễn đạt, nên chúng ta vẫn cần Challenge và validate." | "Format chỉ giúp diễn đạt, nên viết xong chúng ta vẫn phải phản biện và kiểm lại. Vài slide nữa chúng ta học cách làm.<br><br>- Muốn viết được câu này thì trước hết phải gom quote thành theme. Tiếp theo, chúng ta xem cách gom kiểu truyền thống." |
| `persona-example` | "Tiếp theo là thêm một persona làm kiểu truyền thống, rồi mới tới cách làm." | "Tiếp theo là cách đi từ insight đã kiểm tra đến persona." |
| `m2` | "Cách dùng AI 2 áp lên bước gom nhóm hành vi" | "Cách dùng AI 1 áp lên bước gom nhóm hành vi" |
| `m1` | "Đây là cách dùng AI 1:" | "Đây là cách dùng AI 2:" |
| `score-example` | sau bullet "Cột quyết định luôn đi kèm lý do loại. Khi có evidence mới, chúng ta mở lại đúng lý do đó." | thêm "<br><br>- Đây mới là quyết định tạm. Trước khi chốt, chúng ta reframe nhánh mạnh nhất." |
| `reframing` | "Tiếp theo là bảng chấm và quyết định." | "Reframe xong, chúng ta chốt lại lựa chọn. Tiếp theo là cách nhờ AI dựng cả map này." |
| `trad-opportunity` | "So với cách chúng ta vừa học:" | "So với định nghĩa chúng ta vừa xem:" |
| `opp-map-example` | "Chọn xong một nhánh của cây thì đi tiếp tới design challenge." | "Trước khi sang design challenge, chúng ta ôn lại bốn khái niệm đã gặp." |
| `opp-levels` | "Slide này cho thấy bốn lớp kế tiếp nhau trong Define, qua một câu chuyện Delivery App, theo thứ tự các click." | "Chúng ta ôn lại bốn lớp kế tiếp nhau trong Define, qua một câu chuyện Delivery App, theo thứ tự các click. Ba lớp đầu bạn đã gặp, lớp thứ tư là phần sắp học." |
| `opp-what` | "Chúng ta đi qua năm bước, bắt đầu từ gốc." | "Tiếp theo là một map làm kiểu truyền thống, rồi tới năm bước dựng map." |

- [ ] **Step 3:** Chạy chuỗi `vi-edit`, rồi `lint_vi.py <10 file> --notes-only`. Expected: 0 ERROR.
- [ ] **Step 4:** Publish bằng `edit_version` từng file, rồi đọc lại `deck.json` và 10 slide để xác nhận bản live.

## Ngoài phạm vi

- Slide `map` và agenda không nhắc problem statement.
- Slide outline và lesson sẽ lệch deck thêm (thứ tự và số "cách dùng AI").
- `lessons/04-ingest-data` còn nói Lesson 5 viết evidence note, trái với quy trình hiện tại của deck.

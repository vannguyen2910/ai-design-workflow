# Slide 59 "Opportunity map với AI" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Slide `opp-howto` dạy cách dựng opportunity map với AI từ các artifact markdown rồi vẽ thành diagram, thay cho cách chỉ kiểm nhu cầu hay giải pháp.

**Architecture:** Sửa một file `project/slides/opp-howto.html` trên artifact deck, giữ khung ba bước bên trái và khung prompt bên phải. Không đổi thứ tự slide.

**Tech Stack:** Slides artifact `1995df5b-379e-4d5b-a027-1dd0bcd19d22` ("Lesson 5 - Insights, Persona & Opportunity").

**Spec:** Yêu cầu của Winnie ngày 2026-12-14 (brainstorm bằng file markdown với artifact đã có, dùng skill vẽ diagram để nhìn cây) và phần "Cơ sở" bên dưới.

## Global Constraints

- Chữ trên slide là tiếng Anh (Anh/Úc), notes là tiếng Việt, xưng "chúng ta" và "bạn".
- Không nêu tên công cụ AI. Tên nguồn trích thì được.
- Đọc lại file ngay trước khi sửa. Không đồng bộ outline, lesson.
- Hiện từng khối theo click, `top + height <= 952`.

## Cơ sở

- Cách này có người dùng, nhưng chưa có số liệu nào cho thấy nó phổ biến. Slide và notes không được gọi nó là cách chuẩn.
- Teresa Torres khuyên tự nghĩ trước rồi mới hỏi AI, và kiểm lại kết quả ([Product Talk](https://www.producttalk.org/generative-ai-discovery.md), 2024, cập nhật 2026).
- Đã có sản phẩm dựng bản nháp cây từ phỏng vấn thật để team sửa ([Product Talk](https://www.producttalk.org/the-call-to-adventure.md), 2026). Đây là sản phẩm tác giả có liên quan.
- Phần vẽ cây bằng diagram: chỉ thấy ở các skill do cộng đồng viết, không thấy trong bốn trang Product Talk đã đọc.

## Review Focus

- Học viên chưa có list riêng: prompt không được để AI tự nghĩ opportunity rồi coi như của team.
- Nhánh không có insight ID phải hiện chữ "assumption" trên diagram.
- Chữ prompt tràn khỏi khung bên phải.

---

### Task 1: Viết lại `opp-howto`

**Model:** `sonnet`.

**Files:** Modify `project/slides/opp-howto.html`

- [ ] **Step 1:** Tiêu đề thành "Build the opportunity map **with AI**" (phần đậm màu tím như cũ). Kicker giữ "Using AI · Opportunity".
- [ ] **Step 2:** Ba khối bên trái, giữ kích thước, đổi chữ và icon:

  | Bước | Tiêu đề | Dòng phụ | Icon |
  | --- | --- | --- | --- |
  | 1 | 1. Gather your artefacts | Outcome, insights, journey map, your own list | file (giữ) |
  | 2 | 2. Brainstorm the branches | AI drafts, you push back | khung chat (giữ) |
  | 3 | 3. Draw it, then check | A diagram skill renders the tree | cây ba nhánh |

- [ ] **Step 3:** Khung prompt:

  > Read the attached markdown files: outcome, checked insights, journey map and our opportunity list.
  > Group our list into branches under the outcome, and suggest ones we missed.
  > Write each as a need, not a solution, with its insight ID or “assumption”.
  > Ask before you merge or drop a line.
  > Then draw the tree as a diagram.

- [ ] **Step 4:** Dòng dưới khung prompt: "A starting point to argue with. The team scores and chooses." Bỏ dòng "Saved run on the course case…".
- [ ] **Step 5:** Thay toàn bộ notes bằng:

  > - Cách này là brainstorm cùng AI trên chính các file chúng ta đã có, rồi vẽ thành cây để nhìn.
  > 1. Gom artifact: outcome, file insight đã kiểm tra, journey map, và list opportunity bạn tự nghĩ trước. Teresa Torres khuyên nghĩ xong rồi mới hỏi AI, để AI không dẫn hướng cả cuộc nói chuyện.
  > 2. Brainstorm: AI gom nhánh và gợi ý chỗ còn thiếu. Bạn hỏi lại, bỏ, gộp. Dòng nào là giải pháp, ví dụ “thêm nút huỷ”, thì viết lại thành nhu cầu.
  > 3. Vẽ rồi kiểm: nhờ skill vẽ diagram dựng cây. Mở từng insight ID ra đọc; không có nguồn thì ghi assumption. Trong một lần chạy đã lưu của khoá, 3 trên 5 dòng là giải pháp chứ chưa phải nhu cầu.
  > - Cây AI vẽ trông rất gọn nên dễ tin. Nó mới là bản nháp; chấm và chọn là việc của team.
  > - Đây là một cách làm, chưa có số liệu cho thấy bao nhiêu team dùng.
  > Câu hỏi cho lớp: Nhánh nào trong cây của bạn chưa có insight ID nào phía sau?

- [ ] **Step 6:** Viết notes ra file `.md` trong scratchpad, chạy `lint_vi.py` của skill `vi-edit`. Kết quả mong đợi: 0 ERROR.
- [ ] **Step 7:** `edit_version` với `path`, `base_version` và `shared_live` lấy từ `get_artifact`. Mở Present mode xem khung prompt có tràn không; không mở được thì nói rõ là chưa preview.

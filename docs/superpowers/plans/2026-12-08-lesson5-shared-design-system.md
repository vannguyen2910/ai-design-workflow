# Lesson 5: Design system có sẵn và dùng chung nhiều repo

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thêm vào Lesson 5 hai câu trả lời: chưa có design system thì bắt đầu từ đâu, và nhiều repo dùng chung một design system thế nào.

**Architecture:** Một mục ngắn trong lesson (2.7) và hai slide đứng ngay sau slide "Urban Farm: three layers", trước "From shell to journey". Không đổi practice.

**Spec:** `docs/research/reference/2026-12-08-shared-design-system.md`

## Global Constraints

- Chữ trên slide tiếng Anh; notes và lesson tiếng Việt, "chúng ta" / "bạn". Không tên công cụ AI. Không thời lượng.
- Giữ nguyên `[to confirm]` và mức chắc chắn trong spec.
- Slide: line-art, card trắng viền 2px `#1a1325`, chữ từ 24px, mỗi card một click.
- Deck đang mở cho khách ngoài tổ chức: đọc `deck.json` bản live ngay trước khi publish.
- Không commit.

## Review Focus

- Lớp có cả người không code: mỗi slide phải hiểu được mà không cần biết npm.
- Học viên làm một mình: phải nói rõ "một repo là đủ", không ai bị đẩy sang tách repo.
- Chọn bộ Primer hay Carbon: notes nhắc license code không cho dùng thương hiệu.
- Token đăng nhập: không slide nào khuyến khích commit token.
- Deck dài thêm (57 lên 59): notes ghi hai slide này lướt được nếu thiếu giờ.

---

### Task 1: Lesson mục 2.7

**Files:** Modify `lessons/05-ai-prototyping/materials/ai-prototyping-lesson.md` (chèn trước `## 3. The Second View`).

- [ ] **Step 1:** Thêm `### 2.7 Chưa có design system, hoặc nhiều team dùng chung`, gồm: bảng bộ có sẵn rút còn 4 dòng (shadcn/ui, Mantine, Material UI, Ant Design: license, cách dùng, hợp khi); thứ tự chọn, đổi token, giữ component cần dùng; "một team một repo thì để trong repo"; bảng ba cách lấy design system; bốn bước sửa; link sang file spec.
- [ ] **Step 2:** Chạy `lint_vi.py` của skill `vi-edit` trên lesson. Expected: không thêm ERROR so với trước khi sửa.

### Task 2: Hai slide và outline

**Files:**
- Create: `project/slides/ds-starter.html`, `project/slides/ds-shared.html` (trong scratchpad, publish vào deck `f829ee96-ae9d-4ca4-b7d1-97125373507d`)
- Modify: `project/deck.json` (hai id sau `uf-layers`)
- Modify: `lessons/05-ai-prototyping/materials/ai-prototyping-slide-outline.md` (hai block mới, đánh lại số, `slide_count: 59`)

- [ ] **Step 1: `ds-starter`.** Kicker `No design system yet?`, title `Start from an *open one*`. Ba card line-art: `Pick one` / "shadcn/ui, Mantine, Material UI or Ant Design"; `Make it yours` / "Change colour, type, spacing and radius tokens"; `Keep it small` / "Only the components your journey needs". Notes: shadcn/ui chép code về nên bạn tự bảo trì; ba bộ còn lại cài như thư viện; không trộn hai bộ; kiểm tra license, license code không cho dùng thương hiệu của họ. Câu hỏi cho lớp: "Journey của bạn cần mấy component?"
- [ ] **Step 2: `ds-shared`.** Kicker `Many teams`, title `One design system, *many repos*`. Sơ đồ line-art: một repo `design-system` (tokens, components, rules, skills), mũi tên `versioned release` tới ba repo `Team A`, `Team B`, `Team C`, mũi tên ngược `pull request`. Dòng chốt: "One team, one repo? Keep it in the project." Notes: team cài một phiên bản, không chép tay; cần component mới thì dựng tạm, mở issue, gửi pull request, nâng phiên bản; phải có một người chốt; token đăng nhập không commit. Câu hỏi cho lớp: "Ở team bạn, ai được quyền đổi một component dùng chung?"
- [ ] **Step 3:** Render hai slide bằng Chrome headless 1920x1080 và xem ảnh. Expected: không tràn khung, chữ đọc được.
- [ ] **Step 4:** Publish bằng `publish_files`, cập nhật outline, chạy lint. Expected: `grep -c '^### [0-9]'` ra 59; không thêm ERROR.

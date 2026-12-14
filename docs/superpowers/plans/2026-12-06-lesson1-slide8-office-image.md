# Slide 8 Office Image Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Slide 8 của deck Lesson 1.2 dùng ảnh “AI Agents Office” để giải thích company → project folder và employees → agents.

**Architecture:** Slide `folder-company` thành slide ảnh, chỉ giữ hai ý trên. Bốn ý còn lại (Skill set, Job description, Handbook and org chart, Shared archive) chuyển sang slide mới `folder-company-parts` ngay sau nó.

**Tech Stack:** Slides artifact `c6601d93-f8d2-4ab0-adda-accae4f05b47`, ảnh là asset `/_blob/<id>`.

**Spec:** Yêu cầu trong chat ngày 2026-12-06.

## Bố cục slide 8

```
Analogy
AI Design Workflow as a small company
┌─ my-project/ ───────────────┐   1  Company   → Project folder
│  [ảnh văn phòng đã cắt]     │      One place for everything in a project
│   (Lena · UI/UX) (Paula·PO) │
│        (Max · backend)      │   2  Employees → Agents
└─────────────────────────────┘      One role per agent, starts when you call it
Source: Agustinafassina
```

Click 1: khung `my-project/` quanh ảnh và dòng Company. Click 2: ba nhãn trên nhân vật và dòng Employees.

## Global Constraints

- Chữ trên slide bằng tiếng Anh, speaker notes bằng tiếng Việt, dùng “chúng ta” và “bạn”.
- Chữ nhỏ nhất 24px, không emoji, khối pinned nằm trong canvas 1920x1080.
- Ghi “Source: Agustinafassina” trên slide.
- Chỉ gắn vai đọc được trong ảnh: Max (backend), Lena (UI/UX), Paula (product owner). Quinn không hiện vai nên không gắn nhãn.
- Đọc lại slide ngay trước khi đăng vì Winnie đang sửa trực tiếp. Không commit, không push.

## Review Focus

- Quyền dùng ảnh chưa kiểm: link nguồn và giấy phép `[to confirm]`, trong khi deck có khách mời xem.
- Chiếu trên lớp: chữ trong ảnh quá nhỏ để đọc, nên mọi ý chính phải nằm ở nhãn của slide.
- Nhãn Lena và Paula đứng sát nhau, không được đè lên nhau.
- Học viên tưởng phải có văn phòng 3D mới dựng được agent: notes nói rõ đây chỉ là hình minh hoạ.
- Winnie sửa slide trong lúc đang làm: đăng bị từ chối thì đọc lại rồi làm trên bản mới.

---

### Task 1: Ảnh và hai slide

**Files:**
- Create: `<scratchpad>/c13/office.png` (cắt từ ảnh gốc 1915x928)
- Modify: `project/slides/folder-company.html`
- Create: `project/slides/folder-company-parts.html`
- Modify: `project/deck.json` (chèn `folder-company-parts` sau `folder-company`)

- [ ] **Step 1: Cắt ảnh** vùng x 320–1486, y 0–860 (1166x860), bỏ khung chat, bảng điều khiển và thanh dưới. Mở ảnh kiểm tra: còn đủ Max, Lena, Paula; không còn chữ “LiteLLM”.
- [ ] **Step 2: Upload** `office.png` bằng `upload_asset`, lấy `/_blob/<id>`.
- [ ] **Step 3: Dựng `folder-company`.** Giữ kicker và title. Ảnh tại left 96, top 270, 949x700. Khung 3px `#1a1325`, tab chữ mono `my-project/`. Cột phải left 1096, rộng 728, hai khối đúng chữ như sơ đồ. Nhãn nhân vật (24px, nền trắng, viền `#1a1325`) đặt tại điểm: Max (515, 735), Lena (835, 395), Paula (900, 455). Dòng nguồn ở top 990.
- [ ] **Step 4: Speaker notes** cho `folder-company`, chạy qua chuỗi `vi-edit` trước khi lưu. Bản nháp:

```
- Project folder bạn đã học ở Lesson 1.1. Giờ chúng ta nhìn nó như một công ty nhỏ.

1. Company → Project folder

- Cả văn phòng này là một project folder. Tài liệu, quy định và kết quả của project đều nằm trong đó.

2. Employees → Agents

- Mỗi người trong văn phòng là một agent giữ một vai: Max làm backend, Lena làm UI/UX, Paula làm product owner.

- Agent không tự chạy, bạn gọi tên thì nó mới làm.

- Hình văn phòng chỉ để dễ hình dung. Trong project thật, mỗi agent là một file markdown trong folder.

Câu hỏi cho lớp: Nếu project của bạn là một công ty nhỏ, bạn muốn có những nhân viên nào?
```

- [ ] **Step 5: Dựng `folder-company-parts`** từ bốn hàng hiện có, giữ nguyên chữ, top 290 / 440 / 590 / 740. Kicker “Analogy”, title “What else the company *needs*”. Notes là phần 2–5 của notes cũ, đánh số lại 1–4.
- [ ] **Step 6: Kiểm tra.** Render cả hai slide bằng Chrome headless 1920x1080, xem ảnh: nhãn đúng người, không đè nhau. Chạy `lint_vi.py --notes-only`, mong đợi 0 ERROR.
- [ ] **Step 7: Đăng.** `list_files`, đọc lại `folder-company.html` và `deck.json`, rồi `publish_files` với `base_version` mới nhất.

### Task 2: Đồng bộ outline

**Files:**
- Modify: `lessons/01-design-process-with-ai/materials/design-process-with-ai-session-2-slide-outline.md` (chỉ có trên `origin/main`; worktree này đang cũ)

- [ ] **Step 1:** Hỏi Winnie trước khi đưa `origin/main` vào worktree.
- [ ] **Step 2:** Sửa block của `folder-company`, thêm block `folder-company-parts`, ghi nguồn ảnh. Chạy `lint_vi.py` trên file, không thêm ERROR mới.

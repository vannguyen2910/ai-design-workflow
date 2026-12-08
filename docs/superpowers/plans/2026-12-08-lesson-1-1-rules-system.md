# Lesson 1.1: Rules nhiều tầng Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dạy rằng rules không chỉ là một file: khi nhiều luật thì chia thành folder `rules/`, và việc nào cần dừng AI để người duyệt thì đặt thêm gate.

**Architecture:** Thêm 2 slide vào deck Lesson 1.1 sau slide `rules-how`, trước `divider-03`; thêm mục con cuối mục 2.3 của lesson; đồng bộ outline. Không thêm bài practice, không đổi agenda.

**Spec:** Yêu cầu của Winnie ngày 2026-12-08 và phần "Research" dưới đây.

## Research (đọc tài liệu chính thức, 2026-12-08)

| Điểm | Nguồn |
|---|---|
| Nhiều file rule đặt trong `.claude/rules/`; frontmatter `paths` để rule chỉ load khi làm việc với file khớp; file rules là context, không phải cấu hình bắt buộc | https://code.claude.com/docs/en/memory |
| `.github/instructions/*.instructions.md` với `applyTo`; thêm `AGENTS.md` lồng theo folder | https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions |
| `.clinerules/`, cũng dùng `paths` | https://docs.cline.bot/features/cline-rules |
| `AGENTS.md` lồng trong subproject, file gần nhất thắng | https://agents.md/ |
| Permission `deny` / `ask` / `allow` do chương trình thực thi, không phải model | https://code.claude.com/docs/en/permissions |
| Hook chạy trước một hành động có thể chặn hoặc bắt hỏi người | https://code.claude.com/docs/en/hooks-guide |

**Chỗ cần chỉnh so với ý ban đầu:** folder `rules/` giúp tổ chức và chọn đúng luật để load, nhưng tự nó **không dừng được AI**. Muốn dừng để validate thì cần permission, hook, hoặc bước review của người.

**Chưa xác minh:** tài liệu của Cursor và Codex (URL redirect sang host khác, chưa đọc). Không có số liệu bao nhiêu công ty dùng cách này, nên viết "một số team", không viết "các công ty đều làm". Tầng review/CI là thông lệ chung, không lấy từ các nguồn trên.

## Global Constraints

- Chữ trên slide tiếng Anh (Australian/British spelling), speaker notes tiếng Việt, xưng "chúng ta"/"bạn".
- Không nêu tên công cụ AI trong lesson hay slide; tên công cụ chỉ xuất hiện ở link nguồn.
- Không ghi thời lượng trên slide. Tránh chữ "nối".
- Deck, outline, lesson khớp nhau trong cùng lượt. Không commit khi Winnie chưa yêu cầu.
- Deck thuộc tổ chức khác: đọc bản mới nhất ngay trước khi lưu.

## Review Focus

- Học viên tưởng cứ viết vào `rules/` là AI bị chặn: cả 2 slide và lesson phải nói rõ ngược lại.
- Product people không viết code: ví dụ phải là research, copy, dữ liệu, không phải lint code.
- Công cụ của học viên không đọc folder này: notes nhắc check tài liệu công cụ.
- Chèn slide làm lệch thứ tự click hoặc số trang bên outline.

## Task 1: Lesson và outline

**Files:** Modify `design-process-with-ai-lesson.md` (cuối mục 2.3), `design-process-with-ai-slide-outline.md` (sau block `PROCESS · How to write rules`).

- [ ] Thêm vào lesson, sau đoạn "Ba bước…":

```markdown
**Khi một file không đủ.** Luật nhiều lên thì file rules dài ra và khó rà. Một số team tách thành folder `rules/`, mỗi file một chủ đề, và nếu công cụ hỗ trợ thì ghi file đó chỉ áp dụng cho folder nào. `AGENTS.md` vẫn ngắn: luật chung và đường dẫn tới các file kia. Tên folder và cách khai báo tuỳ công cụ.

| Tầng | Làm gì | Ví dụ trong Delivery App |
|---|---|---|
| **Guide** (rules) | Dặn AI làm thế nào; AI có thể bỏ sót | `rules/research.md`: mỗi insight ghi nguồn |
| **Gate** (permission, hook) | Chương trình chặn hoặc hỏi người trước khi AI làm | Hỏi trước khi gửi tin ra ngoài; chặn đọc folder transcript gốc |
| **Review** (người duyệt) | Kiểm tra kết quả trước khi dùng | PM duyệt PRD trước khi chia sẻ |

Việc sai mà khó sửa thì đừng chỉ dặn trong rules; đặt gate hoặc người duyệt. Gate không phải công cụ nào cũng có, và cài sai thì không chặn được, nên bạn thử bằng dữ liệu giả.

Nguồn: [rules theo folder](https://code.claude.com/docs/en/memory), [instructions theo đường dẫn](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions), [permissions](https://code.claude.com/docs/en/permissions), [hooks](https://code.claude.com/docs/en/hooks-guide).
```

- [ ] Thêm 2 block vào outline, đúng chữ ở Task 2.
- [ ] Chạy `lint_vi.py` của skill `vi-edit` trên 2 file; expected: 0 ERROR ở phần mới.

## Task 2: 2 slide trong deck

**Files:** Deck `676805e4-0125-49ae-af53-3723cb418bc5`: create `project/slides/rules-folder.html`, `project/slides/rules-gate.html`; modify `project/deck.json` (`order`: sau `rules-how`).

- [ ] Slide `rules-folder`, khuôn giống `ex-claude-md` (code block trái, danh sách phải).
  - Kicker `Scaling up`; title `When one file isn't enough`
  - Code:

```
AGENTS.md          short: shared rules + where to look
rules/
  research.md      every insight cites its source
  content.md       tone, terms, banned claims
  privacy.md       what never goes into AI
```

  - Danh sách: `One topic per file` · `Load only what the task needs` · `Each file has an owner who reviews it`
  - Notes: `Luật nhiều lên thì một file khó rà. Chúng ta tách theo chủ đề.<br><br>Tên folder và cách khai báo tuỳ công cụ, nên bạn check xem công cụ của mình đọc ở đâu.<br><br>Tách file giúp gọn, chưa làm AI dừng lại.`
- [ ] Slide `rules-gate`, khuôn 3 card, click reveal `rise 1..3`.
  - Kicker `Guide, gate, review`; title `Rules guide. Gates stop.`
  - Card `Guide` / `Rules files` / `AI reads them and may still miss one`
  - Card `Gate` / `Permissions and hooks` / `The tool blocks or asks you before AI acts`
  - Card `Review` / `A person signs off` / `Nothing ships until someone has checked it`
  - Notes: `Câu hỏi để chọn tầng: nếu AI làm sai, bạn sửa lại được không?<br><br>Sửa được thì rules là đủ. Khó sửa, như gửi tin cho khách hay đụng dữ liệu cá nhân, thì thêm gate hoặc người duyệt.<br><br>Câu hỏi cho lớp: Ở chỗ bạn làm, việc nào AI phải dừng lại chờ người duyệt?`
- [ ] Mở Present, bấm qua 2 slide; expected: không tràn khung, 3 card hiện lần lượt.
- [ ] Gỡ link bản site: không cần dựng lại `site/public/decks/` (bản đó đang cũ); ghi vào báo cáo.

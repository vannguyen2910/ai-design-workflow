---
name: land
description: Commit, push, mở PR và squash merge vào main cho nhánh hiện tại. Chỉ chạy khi Winnie gõ /land.
disable-model-invocation: true
---

# land

Winnie gõ `/land` nghĩa là cô ấy cho phép cả bốn bước dưới đây, không cần hỏi lại giữa chừng. Merge vào `main` kích hoạt deploy site (`.github/workflows/deploy.yml`), nên dừng ở bất kỳ điều kiện dừng nào bên dưới và báo lý do.

## Bước chạy

1. **Xem trạng thái.** Chạy `git status --short` và `git branch --show-current`. Nếu đang ở `main`, dừng và báo; không commit thẳng lên `main`.
2. **Lint tiếng Việt.** Với mỗi file `.md` hoặc `.mdx` đã đổi, chạy `scripts/lint_vi.py` của skill `vi-edit`. Có ERROR mới so với `main` thì dừng. ERROR cũ đã có trên `main` thì bỏ qua và nêu trong báo cáo.
3. **Kiểm tra chỗ đặt file.** Chạy `sh .claude/skills/land/check-layout.sh`. Script báo lỗi thì dừng.
4. **Commit.** Chỉ `git add` các file Winnie đã sửa trong lượt làm việc này (tên file cụ thể, không dùng `git add -A`). File đang sửa dở hoặc chưa rõ thì để lại và hỏi. Thông điệp commit ngắn, nêu thay đổi chính, kết thúc bằng dòng Co-Authored-By theo hướng dẫn attribution của phiên.
5. **Push.** `git push -u origin <nhánh>`. Lỗi mạng thì dừng và báo, không thử cách khác.
6. **Mở PR nếu chưa có.** Kiểm tra bằng `gh pr view --json number,state`. Chưa có thì `gh pr create --base main` với tiêu đề và mô tả tóm tắt các thay đổi, mô tả kết thúc bằng dòng `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.
7. **Kiểm tra trước khi merge.** `gh pr view --json mergeable,mergeStateStatus,statusCheckRollup`. Dừng nếu có conflict, check đang chạy hoặc đã đỏ.
8. **Squash merge.** `gh pr merge --squash --delete-branch=false`. Không xoá nhánh. Không dùng `--admin`.
9. **Báo cáo.** Ghi link PR, commit đã merge, kết quả lint (ERROR cũ nào còn lại), và nhắc rằng site sẽ deploy từ `main`.

## Điều kiện dừng

- Đang ở `main`.
- Lint có ERROR mới.
- `.claude/skills/land/check-layout.sh` báo lỗi.
- Có file sửa dở chưa rõ có nên đưa vào commit không.
- Push lỗi, PR có conflict, hoặc check chưa xanh.

Khi dừng, giữ nguyên phần đã làm (commit, push) và nói rõ còn bước nào chưa chạy.

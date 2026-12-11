---
name: publish-hub
description: Đưa thay đổi của nhánh hiện tại lên hub public (commit, push, PR, squash merge vào main, deploy). Chỉ chạy khi Winnie gõ /publish-hub.
disable-model-invocation: true
---

# publish-hub

Merge vào `main` là hub tự deploy, và hub là trang public. Winnie gõ `/publish-hub` nghĩa là cho phép chạy hết các bước dưới đây, không hỏi lại giữa chừng, trừ khi gặp điều kiện dừng.

## Bước chạy

1. **Xem trạng thái.** `git fetch origin`, `git status --short`, `git branch --show-current`. Đang ở `main` thì dừng.
2. **Xem cái gì sẽ lên hub.** `git log --oneline origin/main..HEAD` và `git diff --stat origin/main...HEAD`, cộng với phần chưa commit. PR mang theo **mọi** commit của nhánh, kể cả commit từ lượt làm việc trước.
3. **Kiểm tra nội dung public.** Trong phần diff đó, tìm tên và công ty của học viên, dữ liệu thật, key, mật khẩu, và link video chưa cắt đoạn riêng tư. `git ls-files '*/private/*'` phải trống.
4. **Lint tiếng Việt.** Chạy `scripts/lint_vi.py` của skill `vi-edit` trên các file `.md`, `.mdx` đã đổi. ERROR mới so với `main` thì dừng. ERROR đã có sẵn trên `main` thì nêu trong báo cáo.
5. **Kiểm tra chỗ đặt file.** `sh .claude/skills/publish-hub/check-layout.sh`.
6. **Build và test.** `cd site && npm run build && node --test scripts/*.test.mjs`. Workflow deploy chỉ build, không chạy test, nên đây là lần kiểm duy nhất.
7. **Commit.** `git add` từng file đã sửa trong lượt làm việc này, không dùng `git add -A`. File đang sửa dở hoặc chưa rõ thì để lại và nêu trong báo cáo. Thông điệp ngắn, nêu thay đổi chính, kèm dòng attribution của phiên.
8. **Push và mở PR.** `git push -u origin <nhánh>`. `gh pr view --json number,state`; chưa có PR đang mở thì `gh pr create --base main`.
9. **Merge.** `gh pr view --json mergeable,mergeStateStatus,statusCheckRollup` phải không conflict và không có check đang chạy hay đỏ. Rồi `gh pr merge --squash --delete-branch=false`. Không dùng `--admin`.
10. **Xem deploy.** `gh run list --workflow deploy.yml --branch main --limit 1`. Chưa xong thì nói là đang chạy, không nói là đã lên.

## Điều kiện dừng

- Đang ở `main`.
- Bước 3 thấy nội dung không nên công khai.
- Lint có ERROR mới, check-layout báo lỗi, hoặc build hay test lỗi.
- File chưa commit mà không rõ có nên đưa vào không, và thiếu nó thì thay đổi không chạy được.
- Push lỗi, PR conflict, hoặc check chưa xanh.

Khi dừng, giữ nguyên phần đã làm và nói rõ còn bước nào chưa chạy.

## Báo cáo

Link PR, danh sách thay đổi đã lên, trạng thái deploy, file còn để lại trong working tree, và ERROR lint cũ nếu có.

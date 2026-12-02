---
title: Landing Page
description: Xem trước landing page của khóa và nơi sửa HTML.
---

<a class="lp-preview" href="/ai-design-workflow/landing-page/index.html" target="_blank" rel="noopener">
  <iframe src="/ai-design-workflow/landing-page/index.html" title="Xem trước landing page" loading="lazy" tabindex="-1"></iframe>
  <span class="lp-preview-cta">Mở toàn trang ↗</span>
</a>
<script is:inline>
  // Scale the 1440px-wide iframe to the width of its frame.
  document.querySelectorAll('.lp-preview').forEach((el) => {
    const fit = () => el.style.setProperty('--s', el.clientWidth / 1440);
    new ResizeObserver(fit).observe(el);
    fit();
  });
</script>

## Sửa landing page

- HTML và CSS: `site/public/landing-page/index.html`
- Ảnh: `site/public/landing-page/img/`
- Token màu và font: `site/public/brand/tokens.css`

Mở file bằng trình duyệt (hoặc chạy `cd site && npm run dev`) để xem thay đổi.

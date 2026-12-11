import { notFound, ui } from '../../data/site.js';
import { baseHead } from '../layout.js';
import { esc } from '../helpers.js';
import { icon } from '../art.js';

export function render404() {
  const u = ui.zh;
  const e = ui.en;
  const zh = notFound.zh;
  const en = notFound.en;
  const description = '这个页面没有找到。Page not found. 回到知鹿首页，或者去探索一个科学问题。';
  return `<!doctype html>
<html lang="zh-CN" class="no-js" data-lang="zh">
<head>
  ${baseHead({ lang: 'zh', title: zh.metaTitle, description, path: '/404.html', noindex: true })}
</head>
<body class="page-404 notfound-page">
  <main id="main" class="notfound-wrap">
    <a class="notfound-brand" href="/" aria-label="${esc(u.brandHome)}">
      <img src="/assets/img/mascot-badge.png" width="56" height="56" alt="">
      <span class="brand-word"><strong>知鹿</strong><span>ZIDEER</span></span>
    </a>
    <div class="notfound-panel">
      <p class="notfound-code">404</p>
      <div class="notfound-lang" lang="zh-CN">
        <p class="eyebrow">${esc(u.notFoundCode)}</p>
        <h1>${esc(zh.title)}</h1>
        <p>${esc(u.notFoundText)}</p>
        <div class="notfound-actions">
          <a class="btn btn-primary" href="/">${esc(u.notFoundHome)}${icon('arrow')}</a>
          <a class="btn btn-ghost" href="/explore.html">${esc(u.notFoundExplore)}</a>
        </div>
      </div>
      <div class="notfound-divider" aria-hidden="true"><span>ZIDEER</span></div>
      <div class="notfound-lang" lang="en">
        <p class="eyebrow">${esc(e.notFoundCode)}</p>
        <h2>${esc(en.title)}</h2>
        <p>${esc(e.notFoundText)}</p>
        <div class="notfound-actions">
          <a class="btn btn-primary" href="/en/">${esc(e.notFoundHome)}${icon('arrow')}</a>
          <a class="btn btn-ghost" href="/en/explore.html">${esc(e.notFoundExplore)}</a>
        </div>
      </div>
    </div>
    <p class="notfound-foot">知鹿 Zideer · <a href="/privacy.html" lang="zh-CN">${esc(u.privacy)}</a> · <a href="/en/privacy.html" lang="en">${esc(e.privacy)}</a></p>
  </main>
</body>
</html>`;
}

import { site, ui, home } from '../data/site.js';
import { themes } from '../data/themes.js';
import { stories } from '../data/stories.js';
import { icon } from './art.js';
import {
  esc, langHome, pathFor, explorePath, storiesPath, aboutPath, privacyPath,
  alternatePath, canonical, docTitle
} from './helpers.js';

function badgePicture(size = 44, cls = 'brand-badge-img') {
  return `<picture>
    <source srcset="/assets/img/mascot-badge-200.webp" type="image/webp">
    <img class="${cls}" src="/assets/img/mascot-badge.png" width="${size}" height="${size}" alt="" decoding="async">
  </picture>`;
}

function brandLogo() {
  return `<picture class="brand-logo">
    <source srcset="/assets/brand/zideer-logo-header.webp" type="image/webp">
    <img src="/assets/brand/zideer-logo-header.png" width="206" height="100" alt="" decoding="async">
  </picture>`;
}

function langSwitch(lang, path) {
  const u = ui[lang];
  const other = lang === 'zh' ? 'en' : 'zh';
  const otherPath = alternatePath(lang, path);
  const otherName = ui[other].localeLabel;
  return `<div class="lang-switch">
    <a class="lang-switch-link" href="${esc(otherPath)}" hreflang="${lang === 'zh' ? 'en' : 'zh-CN'}" lang="${other === 'zh' ? 'zh-CN' : 'en'}" data-lang-link="${other}" aria-label="${esc(u.langSwitch)}: ${esc(otherName)}" title="${esc(u.otherLabel)}">
      <span class="lang-glyph lang-glyph-zh" aria-hidden="true">中</span>
      <span class="lang-glyph lang-glyph-en" aria-hidden="true">EN</span>
    </a>
  </div>`;
}

function header(lang, pageKey, path) {
  const u = ui[lang];
  const links = [
    ['home', langHome(lang), u.nav.home],
    ['explore', explorePath(lang), u.nav.explore],
    ['stories', storiesPath(lang), u.nav.stories],
    ['about', aboutPath(lang), u.nav.about]
  ];
  const navLink = ([key, href, label]) => {
    const active = pageKey === key || (key === 'explore' && pageKey === 'science') || (key === 'stories' && pageKey === 'story');
    return `<a href="${esc(href)}"${active ? ' aria-current="page"' : ''}>${esc(label)}</a>`;
  };
  return `<a class="skip-link" href="#main">${esc(u.skip)}</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${esc(langHome(lang))}" aria-label="${esc(u.brandHome)}">
        ${brandLogo()}
      </a>
      <nav class="desktop-nav" aria-label="${esc(u.navAria)}">
        ${links.map(navLink).join('')}
      </nav>
      <div class="header-actions">
        ${langSwitch(lang, path)}
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" data-open-label="${esc(u.menuOpen)}" data-close-label="${esc(u.menuClose)}" aria-label="${esc(u.menuOpen)}">
          <span class="menu-icon" aria-hidden="true">${icon('menu')}${icon('close')}</span>
        </button>
      </div>
    </div>
    <div class="mobile-menu" id="mobile-menu" hidden>
      <nav class="mobile-nav" aria-label="${esc(u.navAria)}">
        ${links.map(navLink).join('')}
        <a href="${esc(privacyPath(lang))}">${esc(u.privacy)}</a>
      </nav>
      <div class="mobile-menu-foot">
        <p>${esc(home[lang].bubble)}</p>
        ${langSwitch(lang, path)}
      </div>
    </div>
  </header>`;
}

const noAds = {
  zh: '无广告 · 不收集儿童个人信息',
  en: 'No ads · No personal data from children'
};

function footer(lang, path) {
  const u = ui[lang];
  const live = themes.filter((t) => t.status === 'live');
  const topStories = stories.slice(0, 3);
  return `<footer class="site-footer">
    <div class="container footer-top">
      <div class="footer-brand">
        <a class="footer-logo" href="${esc(langHome(lang))}" aria-label="${esc(u.brandHome)}">
          <span class="brand-badge">${badgePicture(40)}</span>
          <span class="brand-word"><strong>${lang === 'zh' ? '知鹿' : 'Zideer'}</strong><span>${lang === 'zh' ? 'ZIDEER' : '知鹿'}</span></span>
        </a>
        <p class="footer-tagline">${esc(u.footerTagline)}</p>
        <p class="footer-age">${esc(u.ageNote)}</p>
      </div>
      <nav class="footer-col" aria-label="${esc(u.footerExplore)}">
        <h2>${esc(u.footerExplore)}</h2>
        ${live.map((t) => `<a href="${esc(pathFor(lang, `/science/${t.entry}.html`))}">${esc(t.name[lang])}</a>`).join('')}
        <a class="footer-all" href="${esc(explorePath(lang))}">${esc(u.exploreCta)} ${icon('arrow')}</a>
      </nav>
      <nav class="footer-col" aria-label="${esc(u.nav.stories)}">
        <h2>${esc(u.nav.stories)}</h2>
        ${topStories.map((s) => `<a href="${esc(pathFor(lang, `/stories/${s.slug}.html`))}">${esc(s[lang].title)}</a>`).join('')}
        <a class="footer-all" href="${esc(storiesPath(lang))}">${esc(u.moreStories)} ${icon('arrow')}</a>
      </nav>
      <div class="footer-col">
        <h2>${esc(u.footerBrand)}</h2>
        <a href="${esc(aboutPath(lang))}">${esc(u.nav.about)}</a>
        <a href="${esc(privacyPath(lang))}">${esc(u.privacy)}</a>
      </div>
    </div>
    <div class="container footer-bottom">
      <div class="footer-legal">
        <p>${esc(site.copyright)}</p>
        <p>${esc(noAds[lang])} · <a href="${esc(privacyPath(lang))}">${esc(u.privacy)}</a></p>
      </div>
      <div class="footer-lang">
        ${lang === 'zh' ? `<span aria-current="true">中文</span><a href="${esc(alternatePath(lang, path))}" hreflang="en" lang="en" data-lang-link="en">English</a>` : `<a href="${esc(alternatePath(lang, path))}" hreflang="zh-CN" lang="zh-CN" data-lang-link="zh">中文</a><span aria-current="true">English</span>`}
      </div>
    </div>
  </footer>`;
}

function head({ lang, title, description, path, ogType = 'website', image, noindex = false, jsonLd = [], homeAlt = '', preload = '' }) {
  const u = ui[lang];
  const url = canonical(path);
  const alt = alternatePath(lang, path);
  const ogImage = site.origin + (image || site.ogImage);
  const pageTitle = docTitle(lang, title);
  const robots = noindex
    ? '<meta name="robots" content="noindex, follow">'
    : '';
  const alternates = noindex ? '' : `<link rel="canonical" href="${esc(url)}">
  <link rel="alternate" hreflang="zh-CN" href="${esc(lang === 'zh' ? url : site.origin + pathFor('zh', path.replace(/^\/en/, '') || '/'))}">
  <link rel="alternate" hreflang="en" href="${esc(lang === 'en' ? url : site.origin + pathFor('en', path))}">
  <link rel="alternate" hreflang="x-default" href="${esc(lang === 'zh' ? url : site.origin + pathFor('zh', path.replace(/^\/en/, '') || '/'))}">`;
  return `<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(pageTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#0B2548">
  <meta name="color-scheme" content="light">
  <meta name="author" content="${esc(u.editorial)}">
  ${robots}
  ${alternates}
  <meta property="og:site_name" content="知鹿 Zideer">
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:title" content="${esc(pageTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="${lang === 'zh' ? 'zh_CN' : 'en_US'}">
  <meta property="og:locale:alternate" content="${lang === 'zh' ? 'en_US' : 'zh_CN'}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(pageTitle)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(ogImage)}">
  <link rel="icon" href="/assets/img/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/img/favicon-32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/assets/img/favicon-16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/img/favicon-180.png">
  ${preload ? `<link rel="preload" as="image" href="${esc(preload)}" type="image/webp">` : ''}
  <link rel="stylesheet" href="/assets/css/site.css">
  <script>document.documentElement.classList.remove('no-js');try{var dl=document.documentElement.dataset.lang,alt=document.documentElement.dataset.homeAlt;var stored=localStorage.getItem('zideer.lang');var bot=/bot|spider|crawl|slurp|bing|google|baidu|yandex/i.test(navigator.userAgent);var stay=location.search.indexOf('stay')>-1;if(alt&&!bot&&!stay){if(stored&&stored!==dl){location.replace(alt);}else if(!stored){var zh=(navigator.language||'en').toLowerCase().indexOf('zh')===0;if((zh&&dl==='en')||(!zh&&dl==='zh')){location.replace(alt);}}}}catch(e){}</script>
  ${jsonLd.map((obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`).join('\n  ')}`;
}

export function baseHead(args) {
  return head(args);
}

export function renderPage({
  lang, pageKey, path, title, description, body, bodyClass = '', ogType = 'website',
  image = '', jsonLd = [], noindex = false, homeAlt = '', preload = '', progress = false
}) {
  const u = ui[lang];
  const homeAttr = homeAlt ? ` data-home-alt="${esc(homeAlt)}"` : '';
  return `<!doctype html>
<html lang="${u.htmlLang}" class="no-js" data-lang="${lang}"${homeAttr}>
<head>
  ${head({ lang, title, description, path, ogType, image, noindex, jsonLd, homeAlt, preload })}
</head>
<body class="page-${pageKey} ${bodyClass}">
  ${header(lang, pageKey, path)}
  ${progress ? '<div class="reading-progress" aria-hidden="true" hidden><span></span></div>' : ''}
  <main id="main">
${body}
  </main>
  ${footer(lang, path)}
  <script src="/assets/js/site.js" defer></script>
</body>
</html>`;
}

export function breadcrumbs(lang, items) {
  const u = ui[lang];
  const list = items.map((item, i) => {
    const last = i === items.length - 1;
    if (last) return `<li><span aria-current="page">${esc(item.label)}</span></li>`;
    return `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>`;
  }).join('');
  return `<nav class="breadcrumbs" aria-label="${esc(u.breadcrumb)}"><ol>${list}</ol></nav>`;
}

export function sectionHead({ eyebrow, title, intro, action, id = '' }) {
  return `<div class="section-head">
    <div class="section-head-text">
      ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
      <h2${id ? ` id="${esc(id)}"` : ''}>${esc(title)}</h2>
      ${intro ? `<p class="section-intro">${esc(intro)}</p>` : ''}
    </div>
    ${action ? `<div class="section-action">${action}</div>` : ''}
  </div>`;
}

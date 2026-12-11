import { site, ui, privacyPage } from '../../data/site.js';
import { renderPage, breadcrumbs } from '../layout.js';
import { esc, langHome, privacyPath } from '../helpers.js';
import { icon } from '../art.js';

export function renderPrivacy(lang) {
  const u = ui[lang];
  const c = privacyPage[lang];
  const body = `
  <div class="container">${breadcrumbs(lang, [
    { label: u.nav.home, href: langHome(lang) },
    { label: u.privacy }
  ])}</div>
  <section class="page-hero page-hero-simple">
    <div class="container privacy-head">
      <p class="eyebrow">${esc(c.eyebrow)}</p>
      <h1 class="display">${esc(c.title)}</h1>
      <p class="lead">${esc(c.lead)}</p>
      <p class="privacy-updated">${esc(c.updated)}</p>
    </div>
  </section>
  <section class="section section-privacy">
    <div class="container privacy-layout">
      <aside class="privacy-aside">
        <div class="privacy-badge">${icon('shield')}<strong>${lang === 'zh' ? '少收集' : 'Collect less'}</strong><span>${lang === 'zh' ? '默认设置' : 'by default'}</span></div>
        <ul class="privacy-points">
          <li>${icon('check')}${lang === 'zh' ? '无需注册' : 'No sign-up'}</li>
          <li>${icon('check')}${lang === 'zh' ? '无广告追踪' : 'No ad tracking'}</li>
          <li>${icon('check')}${lang === 'zh' ? '无儿童账号' : 'No kids’ accounts'}</li>
          <li>${icon('check')}${lang === 'zh' ? '仅保存语言偏好' : 'Language preference only'}</li>
        </ul>
        <p class="privacy-aside-note">${lang === 'zh' ? '本站不设公开评论区，也不会收集儿童个人信息。' : 'No public comments, and no personal data from children.'}</p>
      </aside>
      <div class="privacy-body">
        ${c.sections.map((sec, i) => `<section class="privacy-section">
          <h2 id="privacy-${i + 1}">${esc(sec.title)}</h2>
          ${sec.blocks.map((b) => {
            if (b.p) return `<p>${esc(b.p)}</p>`;
            if (b.list) return `<ul>${b.list.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>`;
            return '';
          }).join('')}
        </section>`).join('')}
        <p class="editorial-note">${esc(u.externalNote)}</p>
      </div>
    </div>
  </section>`;

  const url = site.origin + privacyPath(lang);
  const pageLd = {
    '@type': 'WebPage',
    '@id': url + '#page',
    url,
    name: c.metaTitle,
    description: c.metaDesc,
    inLanguage: u.htmlLang,
    isPartOf: { '@type': 'WebSite', url: site.origin, name: '知鹿 Zideer' }
  };
  const crumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: u.nav.home, item: site.origin + langHome(lang) },
      { '@type': 'ListItem', position: 2, name: u.privacy, item: url }
    ]
  };
  return renderPage({
    lang,
    pageKey: 'privacy',
    path: privacyPath(lang),
    title: c.metaTitle,
    description: c.metaDesc,
    body,
    bodyClass: 'privacy-page',
    jsonLd: [{ '@context': 'https://schema.org', '@graph': [pageLd, crumbs] }]
  });
}

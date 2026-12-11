import { site, ui, aboutPage } from '../../data/site.js';
import { renderPage, breadcrumbs } from '../layout.js';
import { icon } from '../art.js';
import { esc, langHome, aboutPath, privacyPath } from '../helpers.js';

const mascotAlt = {
  zh: '知鹿吉祥物：一只戴着蓝色学士帽、抱着书的小鹿',
  en: 'The Zideer mascot: a small deer wearing a blue graduation cap and holding a book'
};
const logoAlt = {
  zh: '知鹿 Zideer 品牌标志：戴学士帽、抱着书的小鹿，以及 Zideer 字标',
  en: 'The Zideer logo: a deer mascot in a graduation cap holding a book, with the Zideer wordmark'
};
export function renderAbout(lang) {
  const u = ui[lang];
  const c = aboutPage[lang];
  const other = lang === 'zh' ? 'en' : 'zh';

  const body = `
  <div class="container">${breadcrumbs(lang, [
    { label: u.nav.home, href: langHome(lang) },
    { label: u.nav.about }
  ])}</div>
  <section class="page-hero page-hero-about">
    <div class="container page-hero-grid">
      <div class="page-hero-copy">
        <p class="eyebrow">${esc(c.eyebrow)}</p>
        <h1 class="display">${esc(c.title)}</h1>
        <p class="lead">${esc(c.lead)}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#values">${esc(c.valuesTitle)}${icon('arrow')}</a>
          <a class="btn btn-ghost" href="${esc(privacyPath(lang))}">${esc(u.privacy)}</a>
        </div>
      </div>
      <figure class="brand-logo-figure">
        <img src="/assets/brand/zideer-logo.png" width="1536" height="1024" alt="${esc(logoAlt[lang])}" decoding="async">
        <figcaption>知鹿 Zideer · Official mark</figcaption>
      </figure>
    </div>
  </section>

  <section class="section">
    <div class="container about-two-col">
      <div class="about-text">
        <p class="eyebrow">${esc(u.nav.about)}</p>
        <h2>${esc(c.nameTitle)}</h2>
        ${c.nameText.map((p) => `<p>${esc(p)}</p>`).join('')}
      </div>
      <figure class="mascot-figure">
        <div class="mascot-frame">
          <picture>
            <source srcset="/assets/img/mascot-hero.webp" type="image/webp">
            <img src="/assets/img/mascot-hero.png" width="900" height="900" alt="${esc(mascotAlt[lang])}" loading="lazy" decoding="async">
          </picture>
        </div>
        <figcaption>
          <strong>${esc(c.mascotTitle)}</strong>
          ${c.mascotText.map((p) => `<span>${esc(p)}</span>`).join('')}
        </figcaption>
      </figure>
    </div>
  </section>

  <section class="section section-tint" id="values">
    <div class="container">
      <div class="section-head">
        <div class="section-head-text">
          <p class="eyebrow">${esc(u.aboutCta)}</p>
          <h2>${esc(c.valuesTitle)}</h2>
        </div>
      </div>
      <ol class="value-grid">
        ${c.values.map((v, i) => `<li class="value-card">
          <span class="value-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <h3>${esc(v.title)}</h3>
          <p>${esc(v.text)}</p>
        </li>`).join('')}
      </ol>
    </div>
  </section>

  <section class="section">
    <div class="container method-layout">
      <div class="method-intro">
        <p class="eyebrow">${esc(u.editorial)}</p>
        <h2>${esc(c.methodTitle)}</h2>
        <span class="method-rule" aria-hidden="true"></span>
      </div>
      <ol class="about-method">
        ${c.method.map(([title, text], i) => `<li>
          <span class="method-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <div><h3>${esc(title)}</h3><p>${esc(text)}</p></div>
        </li>`).join('')}
      </ol>
    </div>
  </section>

  <section class="section">
    <div class="container about-notes">
      <div class="note-card note-card-grow">
        <p class="eyebrow">${icon('users')}${esc(c.grownupsTitle)}</p>
        <h2>${esc(c.grownupsTitle)}</h2>
        ${c.grownupsText.map((p) => `<p>${esc(p)}</p>`).join('')}
      </div>
      <div class="note-card note-card-lang">
        <p class="eyebrow">${icon('globe')}${esc(c.languageTitle)}</p>
        <h2>${esc(c.languageTitle)}</h2>
        <p>${esc(c.languageText)}</p>
        <p class="lang-pair" lang="${other === 'zh' ? 'zh-CN' : 'en'}">${esc(other === 'zh' ? '两种语言，同一个好奇心。' : 'Two languages, one curiosity.')}</p>
      </div>
    </div>
  </section>

  <section class="section section-quote">
    <div class="container">
      <blockquote class="about-quote">
        ${icon('quote')}
        <p class="quote-main">${esc(c.quote)}</p>
        <p class="quote-alt" lang="${other === 'zh' ? 'zh-CN' : 'en'}">${esc(c.quoteEn)}</p>
      </blockquote>
    </div>
  </section>

  <section class="section section-feedback">
    <div class="container">
      <div class="feedback-panel">
        <div>
          <p class="eyebrow eyebrow-light">${esc(c.feedbackTitle)}</p>
          <h2>${esc(c.feedbackTitle)}</h2>
          <p>${esc(c.feedbackText)}</p>
          <p class="feedback-privacy">${icon('shield')}${lang === 'zh' ? '不收集儿童个人信息，也不设公开评论区。' : 'No personal data from children, no public comment area.'}</p>
        </div>
        <a class="btn btn-cream" href="${esc(privacyPath(lang))}">${esc(u.privacy)}${icon('arrow')}</a>
      </div>
    </div>
  </section>`;

  const url = site.origin + aboutPath(lang);
  const pageLd = {
    '@type': 'AboutPage',
    '@id': url + '#page',
    url,
    name: c.metaTitle,
    description: c.metaDesc,
    inLanguage: u.htmlLang,
    isPartOf: { '@type': 'WebSite', url: site.origin, name: '知鹿 Zideer' },
    about: { '@type': 'Organization', name: 'Zideer', alternateName: '知鹿', url: site.origin }
  };
  const crumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: u.nav.home, item: site.origin + langHome(lang) },
      { '@type': 'ListItem', position: 2, name: u.nav.about, item: url }
    ]
  };
  return renderPage({
    lang,
    pageKey: 'about',
    path: aboutPath(lang),
    title: c.metaTitle,
    description: c.metaDesc,
    body,
    bodyClass: 'about-page',
    jsonLd: [{ '@context': 'https://schema.org', '@graph': [pageLd, crumbs] }]
  });
}

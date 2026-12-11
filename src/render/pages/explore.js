import { site, ui, explorePage, storiesPage } from '../../data/site.js';
import { themes } from '../../data/themes.js';
import { scienceArticles } from '../../data/science.js';
import { curiosityQuestions } from '../../data/curiosity.js';
import { renderPage, sectionHead, breadcrumbs } from '../layout.js';
import { themeCard, articleCard } from '../components.js';
import { icon } from '../art.js';
import {
  esc, langHome, explorePath, storiesPath, alternatePath
} from '../helpers.js';

export function renderExplore(lang) {
  const u = ui[lang];
  const c = explorePage[lang];
  const stats = [
    [String(themes.length), lang === 'zh' ? '个探索方向' : 'directions'],
    [String(scienceArticles.length), lang === 'zh' ? '篇完整科普' : 'explainers'],
    [String(curiosityQuestions.length), lang === 'zh' ? '个好奇问题' : 'big questions']
  ];

  const body = `
  <div class="container">${breadcrumbs(lang, [
    { label: u.nav.home, href: langHome(lang) },
    { label: u.nav.explore }
  ])}</div>
  <section class="page-hero">
    <div class="container page-hero-grid">
      <div class="page-hero-copy">
        <p class="eyebrow">${esc(c.eyebrow)}</p>
        <h1 class="display">${esc(c.title)}</h1>
        <p class="lead">${esc(c.lead)}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#live">${esc(c.liveTitle)}${icon('arrow')}</a>
          <a class="btn btn-ghost" href="${esc(storiesPath(lang))}">${esc(storiesPage[lang].title)}</a>
        </div>
      </div>
      <aside class="stat-board" aria-label="${esc(c.themesTitle)}">
        <img class="stat-art" src="/assets/img/illustrations/theme-space.webp" alt="" loading="lazy" decoding="async">
        <dl>
          ${stats.map(([n, label]) => `<div><dt>${esc(label)}</dt><dd>${esc(n)}</dd></div>`).join('')}
        </dl>
        <p class="stat-note">${esc(u.ageNote)}</p>
      </aside>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${sectionHead({ eyebrow: c.eyebrow, title: c.themesTitle, intro: c.themesIntro, id: 'themes' })}
      <div class="theme-grid theme-grid-page">
        ${themes.map((t) => themeCard(t, lang)).join('')}
      </div>
    </div>
  </section>

  <section class="section section-tint" id="live">
    <div class="container">
      ${sectionHead({ eyebrow: u.available, title: c.liveTitle, intro: c.liveIntro })}
      <div class="article-grid">
        ${scienceArticles.map((a) => articleCard(a, lang)).join('')}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="method-layout">
        <div class="method-intro">
          <p class="eyebrow">${esc(c.methodEyebrow)}</p>
          <h2>${esc(c.methodTitle)}</h2>
          <p class="section-intro">${esc(c.methodIntro)}</p>
          <p class="method-note">${icon('shield')}${esc(c.methodNote)}</p>
        </div>
        <ol class="method-grid">
          ${c.method.map(([title, text], i) => `<li class="method-step">
            <span class="method-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <h3>${esc(title)}</h3>
            <p>${esc(text)}</p>
          </li>`).join('')}
        </ol>
      </div>
    </div>
  </section>

  <section class="section section-closing">
    <div class="container">
      <div class="closing-panel closing-panel-small">
        <div class="closing-copy">
          <h2>${esc(c.ctaTitle)}</h2>
          <p>${esc(c.ctaText)}</p>
          <div class="closing-actions">
            <a class="btn btn-cream" href="${esc(storiesPath(lang))}">${esc(c.cta)}${icon('arrow')}</a>
          </div>
        </div>
        <div class="closing-art" aria-hidden="true">
          <img src="/assets/img/illustrations/theme-math.webp" alt="" loading="lazy" decoding="async">
        </div>
      </div>
    </div>
  </section>`;

  const url = site.origin + explorePath(lang);
  const web = {
    '@type': 'CollectionPage',
    '@id': url + '#page',
    url,
    name: c.metaTitle,
    description: c.metaDesc,
    inLanguage: ui[lang].htmlLang,
    isPartOf: { '@type': 'WebSite', url: site.origin, name: '知鹿 Zideer' }
  };
  const crumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: u.nav.home, item: site.origin + langHome(lang) },
      { '@type': 'ListItem', position: 2, name: u.nav.explore, item: url }
    ]
  };
  return renderPage({
    lang,
    pageKey: 'explore',
    path: explorePath(lang),
    title: c.metaTitle,
    description: c.metaDesc,
    body,
    bodyClass: 'explore',
    jsonLd: [{ '@context': 'https://schema.org', '@graph': [web, crumbs] }]
  });
}

import { site, ui } from '../../data/site.js';
import { themeById } from '../../data/themes.js';
import { curiosityQuestions } from '../../data/curiosity.js';
import { renderPage, breadcrumbs, sectionHead } from '../layout.js';
import { diagramFigure, metaRow, relatedCards, questionChip } from '../components.js';
import { icon, themeArt } from '../art.js';
import { esc, langHome, curiosityPath, explorePath, externalAttrs } from '../helpers.js';

export function renderCuriosity(lang, q) {
  const u = ui[lang];
  const c = q[lang];
  const theme = themeById(q.theme);
  const others = curiosityQuestions.filter((x) => x.slug !== q.slug);
  const body = `
  <article class="curiosity-page">
    <div class="container">${breadcrumbs(lang, [
      { label: u.nav.home, href: langHome(lang) },
      { label: u.categoryCuriosity, href: langHome(lang) + '#daily-curiosity' },
      { label: c.title }
    ])}</div>
    <header class="curiosity-header">
      <div class="container curiosity-head-grid">
        <div class="curiosity-head">
          <p class="card-kicker"><span class="kicker-dot" aria-hidden="true"></span>${esc(u.categoryCuriosity)} · ${esc(theme.name[lang])}</p>
          <h1>${esc(c.title)}</h1>
          <p class="curiosity-dek">${esc(c.dek)}</p>
          ${metaRow(q.readMin[lang], lang)}
        </div>
        <figure class="article-art-frame">
          ${themeArt(q.theme, lang === 'zh' ? `${theme.name.zh}主题插画` : `${theme.name.en} theme illustration`, 'article-art')}
        </figure>
      </div>
    </header>
    <div class="container curiosity-layout">
      <div class="curiosity-main">
        <p class="article-lead">${esc(c.lead)}</p>
        <aside class="guess-card">
          <p class="eyebrow">${icon('sparkle')}${esc(u.curiosityGuess)}</p>
          <p class="guess-question">${esc(c.guess.prompt)}</p>
          <details class="guess-box">
            <summary>${esc(u.curiosityReveal)}${icon('chevronDown')}</summary>
            <p>${esc(c.guess.reveal)}</p>
          </details>
        </aside>
        ${c.sections.map((sec) => `<section class="curiosity-section">
          <h2>${esc(sec.h)}</h2>
          ${sec.blocks.map((b) => (b.p ? `<p>${esc(b.p)}</p>` : '')).join('')}
        </section>`).join('')}
        ${diagramFigure(q.diagramKey, c.diagramCaption, lang)}
        <aside class="fun-fact">
          <p class="eyebrow">${icon('star')}${esc(u.funFact)}</p>
          <p>${esc(c.funFact)}</p>
        </aside>
        <section class="activity-card" aria-labelledby="activity-title">
          <p class="eyebrow">${esc(u.activity)}</p>
          <h2 id="activity-title">${esc(c.activity.title)}</h2>
          <p>${esc(c.activity.text)}</p>
          <p class="safety-note">${icon('shield')}<span><strong>${esc(u.activitySafety)}：</strong>${esc(c.activity.safety)}</span></p>
        </section>
        <section class="takeaways" aria-labelledby="summary-title">
          <h2 id="summary-title">${esc(u.takeaways)}</h2>
          <ul>${c.summary.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        </section>
        <section class="sources" aria-labelledby="sources-title">
          <h2 id="sources-title">${esc(u.sources)}</h2>
          <p class="sources-note">${esc(u.sourcesNote)}</p>
          <ul>${c.sources.map((s) => `<li><a href="${esc(s.url)}" ${externalAttrs()}>${esc(s.label)}${icon('external')}</a></li>`).join('')}</ul>
        </section>
        <div class="article-back">
          <a class="text-link" href="${esc(explorePath(lang))}">${icon('arrow')}${esc(u.backTo)} ${esc(u.nav.explore)}</a>
        </div>
      </div>
    </div>
    <section class="section section-related">
      <div class="container">
        ${sectionHead({ eyebrow: u.related, title: u.related })}
        ${relatedCards(q.related, lang)}
      </div>
    </section>
    <section class="section section-tint">
      <div class="container">
        ${sectionHead({ eyebrow: u.dailyTitle, title: u.allQuestions, intro: u.dailyIntro })}
        <div class="question-chips">${others.map((x) => questionChip(x, lang)).join('')}</div>
      </div>
    </section>
  </article>`;

  const url = site.origin + curiosityPath(lang, q.slug);
  const artLd = {
    '@type': 'Article',
    '@id': url + '#article',
    headline: c.title,
    description: c.dek,
    inLanguage: u.htmlLang,
    mainEntityOfPage: url,
    author: { '@type': 'Organization', name: 'Zideer', url: site.origin },
    publisher: { '@type': 'Organization', name: 'Zideer', url: site.origin, logo: { '@type': 'ImageObject', url: site.origin + '/assets/img/favicon-512.png' } },
    image: site.origin + site.ogImage,
    about: theme.name[lang],
    isAccessibleForFree: true,
    typicalAgeRange: '6-12',
    citation: c.sources.map((s) => s.url)
  };
  const crumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: u.nav.home, item: site.origin + langHome(lang) },
      { '@type': 'ListItem', position: 2, name: u.categoryCuriosity, item: site.origin + langHome(lang) + '#daily-curiosity' },
      { '@type': 'ListItem', position: 3, name: c.title, item: url }
    ]
  };
  return renderPage({
    lang,
    pageKey: 'curiosity',
    path: curiosityPath(lang, q.slug),
    title: c.title,
    description: c.dek,
    body,
    bodyClass: 'curiosity',
    ogType: 'article',
    progress: true,
    jsonLd: [{ '@context': 'https://schema.org', '@graph': [artLd, crumbs] }]
  });
}

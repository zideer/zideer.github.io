import { site, ui, storiesPage } from '../../data/site.js';
import { stories } from '../../data/stories.js';
import { seriesCopy } from '../../data/series.js';
import { renderPage, breadcrumbs, sectionHead } from '../layout.js';
import { storyTile, seriesHub } from '../components.js';
import { storyCover, icon } from '../art.js';
import { esc, langHome, storiesPath, storyPath, explorePath } from '../helpers.js';

export function renderStories(lang) {
  const u = ui[lang];
  const c = storiesPage[lang];
  const stack = [stories[2], stories[1], stories[0]];

  const body = `
  <div class="container">${breadcrumbs(lang, [
    { label: u.nav.home, href: langHome(lang) },
    { label: u.nav.stories }
  ])}</div>
  <section class="page-hero page-hero-stories">
    <div class="container page-hero-grid">
      <div class="page-hero-copy">
        <p class="eyebrow">${esc(c.eyebrow)}</p>
        <h1 class="display">${esc(c.title)}</h1>
        <p class="lead">${esc(c.lead)}</p>
        <p class="story-note">${icon('book')}${esc(c.note)}</p>
      </div>
      <div class="cover-stack" aria-hidden="true">
        ${stack.map((s, i) => `<div class="cover-stack-item cover-stack-${i}">${storyCover(s.cover, '')}</div>`).join('')}
        <span class="cover-stack-spark">${icon('sparkle')}</span>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${sectionHead({ eyebrow: c.eyebrow, title: c.all, intro: c.allIntro, id: 'all-stories' })}
      <div class="story-grid">
        ${stories.map((s, i) => storyTile(s, lang, { featured: i === 0 })).join('')}
      </div>
    </div>
  </section>

  <section class="section section-series">
    <div class="container">
      ${sectionHead({
        eyebrow: seriesCopy[lang].eyebrow,
        title: seriesCopy[lang].title,
        intro: seriesCopy[lang].intro
      })}
      ${seriesHub(lang)}
    </div>
  </section>

  <section class="section section-tint">
    <div class="container writing-layout">
      <div class="writing-copy">
        <p class="eyebrow">${esc(u.editorial)}</p>
        <h2>${esc(c.writingTitle)}</h2>
        <p>${esc(c.writingText)}</p>
        <ul class="value-chips">${c.values.map((v) => `<li>${icon('check')}${esc(v)}</li>`).join('')}</ul>
      </div>
      <blockquote class="writing-quote">
        ${icon('quote')}
        <p>${esc(stories[0][lang].dek)}</p>
        <footer>${esc(u.originalStory)} · ${esc(stories[0][lang].title)}</footer>
      </blockquote>
    </div>
  </section>

  <section class="section section-closing">
    <div class="container">
      <div class="closing-panel closing-panel-small">
        <div class="closing-copy">
          <h2>${esc(c.ctaTitle)}</h2>
          <p>${esc(c.ctaText)}</p>
          <div class="closing-actions">
            <a class="btn btn-cream" href="${esc(explorePath(lang))}">${esc(c.cta)}${icon('arrow')}</a>
          </div>
        </div>
        <div class="closing-art" aria-hidden="true">
          <img src="/assets/img/illustrations/theme-nature.webp" alt="" loading="lazy" decoding="async">
        </div>
      </div>
    </div>
  </section>`;

  const url = site.origin + storiesPath(lang);
  const pageLd = {
    '@type': 'CollectionPage',
    '@id': url + '#page',
    url,
    name: c.metaTitle,
    description: c.metaDesc,
    inLanguage: u.htmlLang,
    isPartOf: { '@type': 'WebSite', url: site.origin, name: '知鹿 Zideer' },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: stories.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: s[lang].title,
        url: site.origin + storyPath(lang, s.slug)
      }))
    }
  };
  const crumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: u.nav.home, item: site.origin + langHome(lang) },
      { '@type': 'ListItem', position: 2, name: u.nav.stories, item: url }
    ]
  };
  return renderPage({
    lang,
    pageKey: 'stories',
    path: storiesPath(lang),
    title: c.metaTitle,
    description: c.metaDesc,
    body,
    bodyClass: 'stories-page',
    jsonLd: [{ '@context': 'https://schema.org', '@graph': [pageLd, crumbs] }]
  });
}

import { site, ui, home as homeCopy, storiesPage } from '../../data/site.js';
import { themes } from '../../data/themes.js';
import { stories } from '../../data/stories.js';
import { curiosityQuestions } from '../../data/curiosity.js';
import { seriesCopy, wonderCopy } from '../../data/series.js';
import { renderPage, sectionHead } from '../layout.js';
import { themeCard, storyFeature, storyMini, dailyCard, questionChip, seriesHub, wonderGrid } from '../components.js';
import { icon } from '../art.js';
import { esc, langHome, explorePath, storiesPath, aboutPath, curiosityPath, joyePath, alternatePath } from '../helpers.js';

const heroAlt = {
  zh: '三个孩子俯身走进一本巨大的书，书页变成有月球、火箭、望远镜和彩虹的奇妙世界',
  en: 'Three children lean into a giant open book whose pages become a wonderland of moons, rockets, leaves and rainbows'
};

export function renderHome(lang) {
  const u = ui[lang];
  const c = homeCopy[lang];
  const featuredQuestion = curiosityQuestions[0];
  const visibleIndex = 0;
  const dailyCards = curiosityQuestions.map((q, i) => dailyCard(q, lang, { hidden: i !== visibleIndex })).join('');

  const body = `
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <div class="hero-hello">
          <img class="hero-hello-avatar" src="/assets/img/mascot-badge-200.webp" width="40" height="40" alt="" decoding="async">
          <p class="hero-hello-text"><strong>${esc(c.helloTitle)}</strong><span>${esc(c.helloText)}</span></p>
          <span class="hero-hello-spark" aria-hidden="true">${icon('sparkle')}</span>
        </div>
        <p class="eyebrow"><span class="eyebrow-rule" aria-hidden="true"></span>${esc(c.eyebrow)}</p>
        <h1 class="hero-title display">${c.title}</h1>
        <p class="hero-sub">${esc(c.subtitle)}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${esc(explorePath(lang))}">${esc(c.ctaExplore)}${icon('arrow')}</a>
          <a class="btn btn-ghost" href="${esc(aboutPath(lang))}">${esc(c.ctaAbout)}</a>
        </div>
        <ul class="hero-notes">
          ${c.notes.map((n) => `<li>${icon('check')}${esc(n)}</li>`).join('')}
        </ul>
        <a class="hero-question-card" href="${esc(curiosityPath(lang, featuredQuestion.slug))}">
          <span class="hqc-kicker">${esc(u.categoryCuriosity)}</span>
          <strong>${esc(featuredQuestion[lang].title)}</strong>
          <span class="hqc-more">${esc(u.readArticle)}${icon('arrow')}</span>
        </a>
      </div>
      <div class="hero-visual">
        <img class="hero-art" src="/assets/img/illustrations/hero-wonder.webp" width="924" height="1234" alt="${esc(heroAlt[lang])}" fetchpriority="high" decoding="async">
      </div>
    </div>
  </section>

  <div class="container hero-ticker">
    <ul class="ticker">
      ${c.ticker.map(([primary, secondary]) => `<li><span class="ticker-word">${esc(primary)}</span><span class="ticker-alt" lang="${lang === 'zh' ? 'en' : 'zh-CN'}">${esc(secondary)}</span></li>`).join('')}
    </ul>
  </div>

  <section class="section section-explore">
    <div class="container">
      ${sectionHead({
        eyebrow: c.exploreEyebrow,
        title: c.exploreTitle,
        intro: c.exploreIntro,
        action: `<a class="text-link" href="${esc(explorePath(lang))}">${esc(u.exploreCta)}${icon('arrow')}</a>`
      })}
      <div class="theme-grid">
        ${themes.map((t) => themeCard(t, lang)).join('')}
      </div>
      <p class="section-note">${esc(u.comingSoonNote)} · ${esc(u.ageNote)}</p>
    </div>
  </section>

  <section class="section section-tint section-wonders" id="wonders">
    <div class="container">
      ${sectionHead({
        eyebrow: wonderCopy[lang].eyebrow,
        title: wonderCopy[lang].title,
        intro: wonderCopy[lang].intro
      })}
      ${wonderGrid(lang)}
    </div>
  </section>

  <section class="section section-stories">
    <div class="container">
      ${sectionHead({
        eyebrow: c.storiesEyebrow,
        title: c.storiesTitle,
        intro: c.storiesIntro,
        action: `<a class="text-link" href="${esc(storiesPath(lang))}">${esc(storiesPage[lang].all)}${icon('arrow')}</a>`
      })}
      <div class="stories-layout">
        ${storyFeature(stories[0], lang)}
        <div class="stories-side">
          ${stories.slice(1, 5).map((s) => storyMini(s, lang)).join('')}
          <p class="stories-side-note">${esc(storiesPage[lang].sideNote)}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-tint section-series">
    <div class="container">
      ${sectionHead({
        eyebrow: seriesCopy[lang].eyebrow,
        title: seriesCopy[lang].title,
        intro: seriesCopy[lang].intro,
        action: `<a class="text-link" href="${esc(joyePath(lang))}">${esc(seriesCopy[lang].joyeCta)}${icon('arrow')}</a>`
      })}
      ${seriesHub(lang)}
    </div>
  </section>

  <section class="section section-daily" id="daily-curiosity">
    <div class="container">
      <div class="daily-grid">
        <div class="daily-intro">
          <p class="eyebrow eyebrow-light">${esc(c.curiosityEyebrow)}</p>
          <h2>${esc(c.curiosityTitle)}</h2>
          <p class="section-intro">${esc(c.curiosityIntro)}</p>
          <p class="daily-note">${icon('sparkle')}${esc(c.guessNote)}</p>
          <div class="daily-art" aria-hidden="true">
            <img src="/assets/img/illustrations/theme-space.webp" alt="" loading="lazy" decoding="async">
          </div>
        </div>
        <div class="daily-stage" data-curiosity-rotator>
          ${dailyCards}
        </div>
      </div>
      <div class="daily-all">
        <p class="eyebrow eyebrow-light">${esc(u.allQuestions)}</p>
        <div class="question-chips">
          ${curiosityQuestions.map((q) => questionChip(q, lang)).join('')}
        </div>
      </div>
    </div>
  </section>

  <section class="section section-why">
    <div class="container why-layout">
      <div class="why-intro">
        <p class="eyebrow">${esc(c.whyEyebrow)}</p>
        <h2>${esc(c.whyTitle)}</h2>
        <p class="section-intro">${esc(c.whyIntro)}</p>
        <a class="text-link" href="${esc(aboutPath(lang))}">${esc(u.aboutCta)}${icon('arrow')}</a>
        <blockquote class="why-quote">${icon('quote')}<p>${esc(c.bubble)}</p></blockquote>
      </div>
      <ol class="why-list">
        ${c.why.map((item) => `<li class="why-item">
          <span class="why-num" aria-hidden="true">${esc(item.n)}</span>
          <div>
            <p class="why-alt" lang="${lang === 'zh' ? 'en' : 'zh-CN'}">${esc(item.en)}</p>
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.text)}</p>
          </div>
        </li>`).join('')}
      </ol>
    </div>
  </section>

  <section class="section section-closing">
    <div class="container">
      <div class="closing-panel">
        <div class="closing-copy">
          <p class="eyebrow eyebrow-light">${esc(c.closingEyebrow)}</p>
          <h2>${esc(c.closingTitle)}</h2>
          <p>${esc(c.closingText)}</p>
          <div class="closing-actions">
            <a class="btn btn-cream" href="${esc(storiesPath(lang))}">${esc(c.closingStory)}${icon('arrow')}</a>
            <a class="btn btn-outline-light" href="${esc(explorePath(lang))}">${esc(c.closingExplore)}</a>
          </div>
        </div>
        <div class="closing-art" aria-hidden="true">
          <img src="/assets/img/illustrations/theme-thinking.webp" alt="" loading="lazy" decoding="async">
        </div>
      </div>
    </div>
  </section>`;

  const org = {
    '@type': 'Organization',
    '@id': site.origin + '/#organization',
    name: 'Zideer',
    alternateName: '知鹿',
    url: site.origin,
    logo: site.origin + '/assets/img/favicon-512.png',
    description: homeCopy[lang].metaDesc
  };
  const web = {
    '@type': 'WebSite',
    '@id': site.origin + '/#website',
    url: site.origin,
    name: lang === 'zh' ? '知鹿 Zideer' : 'Zideer',
    inLanguage: ['zh-CN', 'en'],
    publisher: { '@id': site.origin + '/#organization' },
    description: homeCopy[lang].metaDesc
  };
  return renderPage({
    lang,
    pageKey: 'home',
    path: langHome(lang),
    title: homeCopy[lang].metaTitle,
    description: homeCopy[lang].metaDesc,
    body,
    bodyClass: 'home',
    homeAlt: alternatePath(lang, langHome(lang)),
    preload: '/assets/img/illustrations/hero-wonder.webp',
    jsonLd: [{ '@context': 'https://schema.org', '@graph': [org, web] }]
  });
}

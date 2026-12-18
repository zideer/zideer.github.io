import { site, ui } from '../../data/site.js';
import { joyeVolumes, joyePublished, joyePage, palmTales, dadLetter } from '../../data/series.js';
import { renderPage, breadcrumbs, sectionHead } from '../layout.js';
import { icon } from '../art.js';
import { esc, langHome, joyePath, storiesPath, externalAttrs } from '../helpers.js';

const heroAlt = {
  zh: '开学第一天，于佳宜背着黄色小书包站在幼儿园门口，妈妈和老师微笑着迎接她',
  en: 'Joye arrives at kindergarten with her yellow backpack on the first day, welcomed by her mother and teacher'
};

function volumeCard(v, lang, c) {
  const cover = v.cover
    ? `<img src="${esc(v.cover)}" width="1200" height="669" alt="${esc(v.title[lang])}" loading="lazy" decoding="async">`
    : `<span class="volume-mark" aria-hidden="true">${esc(v.code.replace('-', ' '))}</span>`;
  const body = `<div class="volume-cover${v.cover ? ' has-art' : ''}${v.available ? '' : ' is-soon'}">
      ${cover}
      <span class="volume-code">${esc(v.code)}</span>
      <span class="volume-status ${v.available ? 'is-live' : 'is-soon'}">${v.available ? esc(c.available) : esc(c.soon)}</span>
    </div>
    <div class="volume-body">
      <h3>${esc(v.title[lang])}</h3>
      <p class="volume-meta">${esc(v.grade[lang])} · ${esc(v.term[lang])}${v.age ? ` · ${esc(v.age[lang])}` : ''}</p>
      <p class="volume-summary">${v.available ? esc(v.summary[lang]) : esc(c.soonNote)}</p>
      <div class="volume-foot">
        <span class="volume-address">${esc(v.address)}</span>
        ${v.available ? `<span class="volume-go">${esc(c.readCta)} ${icon('arrow')}</span>` : ''}
      </div>
    </div>`;
  if (!v.available) return `<article class="volume-card is-soon">${body}</article>`;
  return `<article class="volume-card is-live"><a class="volume-link" href="${esc(v.href)}" ${externalAttrs()}>${body}</a></article>`;
}

export function renderJoye(lang) {
  const u = ui[lang];
  const c = joyePage[lang];
  const kindergarten = joyeVolumes.filter((v) => v.stage === 'kindergarten');
  const primary = joyeVolumes.filter((v) => v.stage === 'primary');
  const middle = joyeVolumes.filter((v) => v.stage === 'middle');
  const high = joyeVolumes.filter((v) => v.stage === 'high');
  const stats = [
    [String(joyeVolumes.length), c.stats[0][1]],
    [String(joyePublished.length), c.stats[1][1]],
    [c.stats[2][0], c.stats[2][1]]
  ];
  const first = joyeVolumes.find((v) => v.available);

  const body = `
  <div class="container">${breadcrumbs(lang, [
    { label: u.nav.home, href: langHome(lang) },
    { label: u.nav.stories, href: storiesPath(lang) },
    { label: c.title }
  ])}</div>

  <section class="joye-hero">
    <div class="container joye-hero-grid">
      <div class="joye-hero-copy">
        <p class="eyebrow"><span class="eyebrow-rule" aria-hidden="true"></span>${esc(c.eyebrow)}</p>
        <h1 class="display">${esc(c.title)}</h1>
        <p class="joye-english" lang="${lang === 'zh' ? 'en' : 'zh-CN'}">${esc(c.english)}</p>
        <p class="lead">${esc(c.lead)}</p>
        <ul class="joye-stats">
          ${stats.map(([n, label]) => `<li><strong>${esc(n)}</strong><span>${esc(label)}</span></li>`).join('')}
        </ul>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${esc(first.href)}" ${externalAttrs()}>${esc(c.startCta)}${icon('arrow')}</a>
          <a class="btn btn-ghost" href="#volumes">${esc(c.volumesCta)}</a>
        </div>
        <p class="joye-note">${icon('book')}${esc(c.note)}</p>
      </div>
      <div class="joye-hero-art">
        <img src="/assets/img/series/joye-k1s1.webp" width="1200" height="669" alt="${esc(heroAlt[lang])}" decoding="async">
      </div>
    </div>
  </section>

  <section class="section" id="volumes">
    <div class="container">
      ${sectionHead({ eyebrow: c.volumesEyebrow, title: c.volumesTitle, intro: c.volumesIntro })}
      <h3 class="volume-stage-title">${esc(c.stageKindergarten)}</h3>
      <div class="volume-grid">
        ${kindergarten.map((v) => volumeCard(v, lang, c)).join('')}
      </div>
      <h3 class="volume-stage-title">${esc(c.stagePrimary)}</h3>
      <div class="volume-grid">
        ${primary.map((v) => volumeCard(v, lang, c)).join('')}
      </div>
      <h3 class="volume-stage-title">${esc(c.stageMiddle)}</h3>
      <div class="volume-grid">
        ${middle.map((v) => volumeCard(v, lang, c)).join('')}
      </div>
      <h3 class="volume-stage-title">${esc(c.stageHigh)}</h3>
      <div class="volume-grid">
        ${high.map((v) => volumeCard(v, lang, c)).join('')}
      </div>
      <p class="section-note">${esc(c.footerNote)}</p>
    </div>
  </section>

  <section class="section section-tint section-palm">
    <div class="container">
      <div class="palm-feature">
        <div class="palm-feature-art">
          <img src="${esc(palmTales.cover)}" width="1200" height="745" alt="" loading="lazy" decoding="async">
        </div>
        <div class="palm-feature-copy">
          <p class="eyebrow">${esc(c.palmEyebrow)}</p>
          <h2>${esc(c.palmTitle)}</h2>
          <p class="palm-lead">${esc(c.palmLead)}</p>
          <p>${esc(c.palmText)}</p>
          <p class="palm-meta">${esc(c.palmNote)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${esc(palmTales.href)}" ${externalAttrs()}>${esc(c.palmCta)}${icon('arrow')}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-dad" id="dad">
    <div class="container">
      <div class="dad-letter">
        <figure class="dad-portrait">
          <img src="${esc(dadLetter[lang].art)}" width="900" height="1200" alt="${esc(dadLetter[lang].alt)}" loading="lazy" decoding="async">
          <figcaption>${esc(dadLetter[lang].caption)}</figcaption>
        </figure>
        <div class="dad-copy">
          <p class="eyebrow">${esc(dadLetter[lang].eyebrow)}</p>
          <h2 class="dad-title">${esc(dadLetter[lang].title)}</h2>
          <blockquote class="dad-quote">
            ${dadLetter[lang].paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
          </blockquote>
          <p class="dad-sign">
            <span>${esc(dadLetter[lang].sign)}</span>
            <span class="dad-sign-en">${esc(dadLetter[lang].signEn)}</span>
          </p>
        </div>
      </div>
    </div>
  </section>`;

  const url = site.origin + joyePath(lang);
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
      itemListElement: joyeVolumes.map((v, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${v.code} ${v.title[lang]}`,
        ...(v.available ? { url: site.origin + v.href } : {})
      }))
    }
  };
  const crumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: u.nav.home, item: site.origin + langHome(lang) },
      { '@type': 'ListItem', position: 2, name: u.nav.stories, item: site.origin + storiesPath(lang) },
      { '@type': 'ListItem', position: 3, name: c.title, item: url }
    ]
  };

  return renderPage({
    lang,
    pageKey: 'stories',
    path: joyePath(lang),
    title: c.metaTitle,
    description: c.metaDesc,
    body,
    bodyClass: 'joye-page',
    jsonLd: [{ '@context': 'https://schema.org', '@graph': [pageLd, crumbs] }]
  });
}

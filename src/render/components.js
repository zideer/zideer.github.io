import { ui } from '../data/site.js';
import { themeById } from '../data/themes.js';
import { scienceArticles } from '../data/science.js';
import { stories } from '../data/stories.js';
import { curiosityQuestions } from '../data/curiosity.js';
import { joyePage, palmTales, seriesCopy, wonders } from '../data/series.js';
import { themeArt, storyCover, icon } from './art.js';
import { diagram, diagramTitle } from './diagrams.js';
import { esc, sciencePath, storyPath, curiosityPath, joyePath, externalAttrs } from './helpers.js';

export function themeCard(theme, lang) {
  const u = ui[lang];
  const live = theme.status === 'live';
  const article = live ? scienceArticles.find((a) => a.slug === theme.entry) : null;
  const inner = `<div class="theme-art-wrap">${themeArt(theme.art, "")}</div>
    <div class="theme-card-body">
      <div class="theme-card-top">
        <span class="theme-short">${esc(theme.short[lang])}</span>
        <span class="status-pill ${live ? 'is-live' : 'is-soon'}">${live ? esc(u.available) : esc(u.comingSoon)}</span>
      </div>
      <h3>${esc(theme.name[lang])}</h3>
      <p class="theme-blurb">${esc(theme.blurb[lang])}</p>
      ${live && article
        ? `<div class="theme-card-foot"><span>${esc(u.firstRead)}</span><strong>${esc(article[lang].title)}</strong>${icon('arrow', 'go-icon')}</div>`
        : `<p class="soon-note">${esc(u.comingSoonNote)}</p>`}
    </div>`;
  if (!live || !article) {
    return `<article class="theme-card accent-${theme.accent} is-soon">${inner}</article>`;
  }
  return `<article class="theme-card accent-${theme.accent} is-live">
    <a class="theme-card-link" href="${esc(sciencePath(lang, article.slug))}">${inner}</a>
  </article>`;
}

export function articleCard(article, lang) {
  const u = ui[lang];
  const theme = themeById(article.theme);
  return `<article class="content-card accent-${theme.accent}">
    <a class="content-card-link" href="${esc(sciencePath(lang, article.slug))}">
      <p class="card-kicker"><span class="kicker-dot" aria-hidden="true"></span>${esc(theme.name[lang])}</p>
      <h3>${esc(article[lang].title)}</h3>
      <p class="card-dek">${esc(article[lang].dek)}</p>
      <div class="card-meta">
        <span>${esc(u.minRead(article.readMin[lang]))}</span>
        <span class="card-go" aria-hidden="true">${icon('arrow')}</span>
      </div>
    </a>
  </article>`;
}

function coverBlock(story, lang, extraClass = '') {
  const alt = lang === 'zh'
    ? `《${story.zh.title}》故事插画`
    : `Illustration for “${story.en.title}”`;
  return `<div class="story-cover ${extraClass}">
    ${storyCover(story.cover, alt)}
    <span class="cover-label">${esc(ui[lang].originalStory)}</span>
  </div>`;
}

export function storyFeature(story, lang) {
  const u = ui[lang];
  return `<article class="story-feature">
    <a class="story-feature-link" href="${esc(storyPath(lang, story.slug))}">
      ${coverBlock(story, lang)}
      <div class="story-feature-body">
        <p class="card-kicker"><span class="kicker-dot" aria-hidden="true"></span>${esc(u.categoryStory)} · ${esc(u.minRead(story.readMin[lang]))}</p>
        <h3>${esc(story[lang].title)}</h3>
        <p class="story-dek">${esc(story[lang].dek)}</p>
        <span class="text-link">${esc(u.readStory)} ${icon('arrow')}</span>
      </div>
    </a>
  </article>`;
}

export function storyMini(story, lang) {
  const u = ui[lang];
  return `<article class="story-mini">
    <a class="story-mini-link" href="${esc(storyPath(lang, story.slug))}">
      ${coverBlock(story, lang, 'is-small')}
      <div class="story-mini-body">
        <p class="card-kicker">${esc(u.categoryStory)} · ${esc(u.minRead(story.readMin[lang]))}</p>
        <h3>${esc(story[lang].title)}</h3>
        <p class="story-mini-dek">${esc(story[lang].dek)}</p>
      </div>
    </a>
  </article>`;
}

export function storyTile(story, lang, { featured = false } = {}) {
  const u = ui[lang];
  return `<article class="story-tile${featured ? ' is-featured' : ''}">
    <a class="story-tile-link" href="${esc(storyPath(lang, story.slug))}">
      ${coverBlock(story, lang)}
      <div class="story-tile-body">
        <p class="card-kicker">${featured ? `<span class="featured-tag">${esc(u.featuredStory)}</span>` : ''}${esc(u.categoryStory)} · ${esc(u.minRead(story.readMin[lang]))}</p>
        <h3>${esc(story[lang].title)}</h3>
        <p class="card-dek">${esc(story[lang].dek)}</p>
        <span class="text-link">${esc(u.readStory)} ${icon('arrow')}</span>
      </div>
    </a>
  </article>`;
}

export function dailyCard(q, lang, { hidden = false } = {}) {
  const u = ui[lang];
  return `<article class="daily-card" data-curiosity-item${hidden ? ' hidden' : ''}>
    <p class="daily-kicker">${esc(u.todayLabel)}</p>
    <h3><a href="${esc(curiosityPath(lang, q.slug))}">${esc(q[lang].title)}</a></h3>
    <p class="daily-dek">${esc(q[lang].dek)}</p>
    <details class="guess-box">
      <summary>${esc(u.curiosityGuess)}${icon('chevronDown')}</summary>
      <div class="guess-body">
        <p>${esc(q[lang].guess.prompt)}</p>
        <p class="guess-reveal"><strong>${esc(u.curiosityReveal)}：</strong>${esc(q[lang].guess.reveal)}</p>
      </div>
    </details>
    <a class="text-link" href="${esc(curiosityPath(lang, q.slug))}">${esc(u.readArticle)} ${icon('arrow')}</a>
  </article>`;
}

export function questionChip(q, lang) {
  return `<a class="question-chip" href="${esc(curiosityPath(lang, q.slug))}">${esc(q[lang].title)}${icon('arrow', 'chip-icon')}</a>`;
}

export function seriesHub(lang) {
  const c = seriesCopy[lang];
  const j = joyePage[lang];
  return `<div class="series-hub">
    <article class="series-hub-card">
      <a class="series-hub-link" href="${esc(joyePath(lang))}">
        <div class="series-hub-media">
          <img src="/assets/img/series/joye-g1s1.webp" width="1200" height="669" alt="" loading="lazy" decoding="async">
        </div>
        <div class="series-hub-body">
          <p class="card-kicker"><span class="kicker-dot" aria-hidden="true"></span>${esc(c.joyeMeta)}</p>
          <h3>${esc(j.title)}</h3>
          <p>${esc(j.lead)}</p>
          <span class="text-link">${esc(c.joyeCta)} ${icon('arrow')}</span>
        </div>
      </a>
    </article>
    <article class="series-hub-card">
      <a class="series-hub-link" href="${esc(palmTales.href)}" ${externalAttrs()}>
        <div class="series-hub-media">
          <img src="${esc(palmTales.cover)}" width="1200" height="745" alt="" loading="lazy" decoding="async">
        </div>
        <div class="series-hub-body">
          <p class="card-kicker"><span class="kicker-dot" aria-hidden="true"></span>${esc(c.palmMeta)}</p>
          <h3>${esc(palmTales.title[lang])}</h3>
          <p>${esc(palmTales.lead[lang])}</p>
          <span class="text-link">${esc(c.palmCta)} ${icon('arrow')}</span>
        </div>
      </a>
    </article>
  </div>`;
}

const wonderIcons = {
  space: 'planet',
  science: 'flask',
  body: 'heart',
  money: 'coin',
  mecha: 'gear',
  math: 'compass',
  pedia: 'book'
};

export function wonderGrid(lang) {
  return `<div class="wonder-grid">
    ${wonders.map((w, i) => {
      const num = String(i + 1).padStart(2, '0');
      const tag = w.word.replace(/wonder/i, '').toUpperCase();
      const wide = i === 0 ? ' is-wide' : '';
      return `<article class="wonder-card accent-${w.accent}${wide}">
      <a class="wonder-link" href="${esc(`/${w.slug}/`)}" ${externalAttrs()}>
        <div class="wonder-cover">
          <img src="${esc(w.art)}" alt="" loading="lazy" decoding="async" style="object-position:${esc(w.pos)}">
          <span class="wonder-shade" aria-hidden="true"></span>
          <span class="wonder-num" aria-hidden="true">${num}</span>
          <span class="wonder-badge" aria-hidden="true">${icon(wonderIcons[w.accent])}</span>
          <span class="wonder-tag">${esc(tag)}</span>
        </div>
        <div class="wonder-body">
          <h3>${esc(w.title[lang])}</h3>
          <p class="wonder-meta">${esc(w.meta[lang])}</p>
          <p class="wonder-blurb">${esc(w.blurb[lang])}</p>
          <div class="wonder-foot">
            <span class="wonder-address">${esc('zideer.net/' + w.slug)}</span>
            <span class="wonder-go" aria-hidden="true">${icon('arrow')}</span>
          </div>
        </div>
      </a>
    </article>`;
    }).join('')}
  </div>`;
}

export function metaRow(readMin, lang, extra = '') {
  const u = ui[lang];
  return `<p class="meta-row"><span>${esc(u.minRead(readMin))}</span><span class="meta-sep" aria-hidden="true">·</span><span>${esc(u.age)}</span><span class="meta-sep" aria-hidden="true">·</span><span>${esc(u.editorial)}</span>${extra ? `<span class="meta-sep" aria-hidden="true">·</span><span>${esc(extra)}</span>` : ''}</p>`;
}

export function diagramFigure(key, caption, lang) {
  const u = ui[lang];
  return `<figure class="diagram-figure">
    <div class="diagram-frame">${diagram(key, lang)}</div>
    <figcaption>
      <span class="fig-label">${esc(u.diagram)}</span>
      <span class="fig-title">${esc(diagramTitle(key, lang))}</span>
      <span class="fig-caption">${esc(caption)}</span>
    </figcaption>
  </figure>`;
}

const typeMeta = {
  science: { labelKey: 'categoryScience', href: (lang, slug) => sciencePath(lang, slug) },
  story: { labelKey: 'categoryStory', href: (lang, slug) => storyPath(lang, slug) },
  curiosity: { labelKey: 'categoryCuriosity', href: (lang, slug) => curiosityPath(lang, slug) }
};

export function contentFor(type, slug) {
  if (type === 'science') return scienceArticles.find((a) => a.slug === slug);
  if (type === 'story') return stories.find((s) => s.slug === slug);
  if (type === 'curiosity') return curiosityQuestions.find((q) => q.slug === slug);
  return null;
}

export function relatedCards(list, lang) {
  const u = ui[lang];
  return `<div class="related-grid">${list.map(({ type, slug }) => {
    const item = contentFor(type, slug);
    if (!item) return '';
    const t = typeMeta[type];
    return `<article class="related-card">
      <a href="${esc(t.href(lang, slug))}">
        <p class="card-kicker">${esc(u[t.labelKey])}</p>
        <h3>${esc(item[lang].title)}</h3>
        <span class="card-go" aria-hidden="true">${icon('arrow')}</span>
      </a>
    </article>`;
  }).join('')}</div>`;
}

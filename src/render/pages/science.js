import { site, ui } from '../../data/site.js';
import { themes, themeById } from '../../data/themes.js';
import { scienceArticles } from '../../data/science.js';
import { stories } from '../../data/stories.js';
import { curiosityQuestions } from '../../data/curiosity.js';
import { renderPage, breadcrumbs } from '../layout.js';
import { diagramFigure, metaRow, relatedCards } from '../components.js';
import { icon, themeArt } from '../art.js';
import {
  esc, langHome, explorePath, sciencePath, alternatePath, externalAttrs
} from '../helpers.js';

function buildRelated(article) {
  const themeId = article.theme;
  const seen = new Set();
  const list = [];
  const add = (type, slug) => {
    const key = type + ':' + slug;
    if (seen.has(key)) return;
    seen.add(key);
    list.push({ type, slug });
  };
  scienceArticles.filter((a) => a.theme === themeId && a.slug !== article.slug).forEach((a) => add('science', a.slug));
  stories.filter((s) => s.theme === themeId).forEach((s) => add('story', s.slug));
  curiosityQuestions.filter((q) => q.theme === themeId).forEach((q) => add('curiosity', q.slug));
  scienceArticles.filter((a) => a.slug !== article.slug).forEach((a) => add('science', a.slug));
  curiosityQuestions.forEach((q) => add('curiosity', q.slug));
  stories.forEach((s) => add('story', s.slug));
  return list.slice(0, 3);
}

export function renderScienceArticle(lang, article) {
  const u = ui[lang];
  const a = article[lang];
  const theme = themeById(article.theme);
  const other = lang === 'zh' ? 'en' : 'zh';
  const related = buildRelated(article);
  const toc = [];
  let bodyHtml = '';
  let hCount = 0;
  let diagramPlaced = false;
  const placeDiagram = () => {
    if (diagramPlaced) return;
    diagramPlaced = true;
    bodyHtml += diagramFigure(article.diagramKey, a.diagram.caption, lang);
  };
  for (const block of a.body) {
    if (block.h) {
      hCount += 1;
      if (hCount === 2) placeDiagram();
      const id = `section-${hCount}`;
      toc.push({ id, label: block.h });
      bodyHtml += `<h2 id="${id}">${esc(block.h)}</h2>`;
    } else if (block.p) {
      bodyHtml += `<p>${esc(block.p)}</p>`;
    } else if (block.callout) {
      bodyHtml += `<aside class="callout">
        <p class="callout-title">${icon('sparkle')}${esc(block.callout.title)}</p>
        <p>${esc(block.callout.text)}</p>
      </aside>`;
    }
  }
  if (!diagramPlaced) placeDiagram();
  toc.push({ id: 'myths', label: u.misconceptions });
  toc.push({ id: 'takeaways', label: u.takeaways });
  toc.push({ id: 'quiz', label: u.quiz });
  toc.push({ id: 'activity', label: u.activity });
  toc.push({ id: 'sources', label: u.sources });

  const quizHtml = `<section class="quiz" id="quiz" aria-labelledby="quiz-title"
      data-correct-msg="${esc(u.quizCorrect)}" data-wrong-msg="${esc(u.quizWrong)}">
    <p class="eyebrow">${esc(u.quiz)}</p>
    <h2 id="quiz-title">${esc(article.quiz[lang].title)}</h2>
    <p class="quiz-intro">${esc(u.quizIntro)}</p>
    <ol class="quiz-list">
      ${article.quiz[lang].questions.map((q, qi) => {
        const qid = `quiz-q-${qi}`;
        return `<li class="quiz-question" data-quiz-question>
          <h3 id="${qid}">${qi + 1}. ${esc(q.q)}</h3>
          <div class="quiz-options" role="group" aria-labelledby="${qid}">
            ${q.options.map((opt, oi) => `<button type="button" class="quiz-option" data-correct="${oi === q.answer ? 'true' : 'false'}" aria-pressed="false">
              <span class="quiz-letter" aria-hidden="true">${String.fromCharCode(65 + oi)}</span>
              <span class="quiz-text">${esc(opt)}</span>
              <span class="quiz-mark" aria-hidden="true"></span>
            </button>`).join('')}
          </div>
          <p class="quiz-feedback" aria-live="polite"></p>
          <div class="quiz-explain" hidden>
            <p class="explain-label">${esc(u.quizExplanation)}</p>
            <p>${esc(q.explain)}</p>
          </div>
        </li>`;
      }).join('')}
    </ol>
  </section>`;

  const body = `
  <article class="article">
    <div class="container">${breadcrumbs(lang, [
      { label: u.nav.home, href: langHome(lang) },
      { label: u.nav.explore, href: explorePath(lang) },
      { label: a.title }
    ])}</div>
    <header class="article-header">
      <div class="container article-head-grid">
        <div class="article-head">
          <p class="card-kicker"><span class="kicker-dot" aria-hidden="true"></span>${esc(theme.name[lang])} · ${esc(u.categoryScience)}</p>
          <h1>${esc(a.title)}</h1>
          <p class="article-dek">${esc(a.dek)}</p>
          ${metaRow(article.readMin[lang], lang)}
        </div>
        <figure class="article-art-frame">
          ${themeArt(article.theme, lang === 'zh' ? `${theme.name.zh}主题插画` : `${theme.name.en} theme illustration`, 'article-art')}
        </figure>
      </div>
    </header>
    <div class="container article-layout">
      <aside class="article-aside">
        <nav class="toc" aria-label="${esc(u.overview)}">
          <p class="toc-title">${esc(u.overview)}</p>
          <ol>
            ${toc.map((item) => `<li><a href="#${esc(item.id)}">${esc(item.label)}</a></li>`).join('')}
          </ol>
        </nav>
        <div class="aside-note">
          <p class="aside-note-title">${icon('shield')}${esc(u.sources)}</p>
          <p>${esc(u.sourcesNote)}</p>
        </div>
      </aside>
      <div class="article-main">
        <p class="article-lead">${esc(a.lead)}</p>
        <section class="goals-card" aria-labelledby="goals-title">
          <p class="eyebrow">${esc(u.goals)}</p>
          <h2 id="goals-title" class="sr-only">${esc(u.goals)}</h2>
          <ul class="goals-list">
            ${a.goals.map((g) => `<li>${icon('check')}${esc(g)}</li>`).join('')}
          </ul>
        </section>
        ${bodyHtml}
        <section class="article-section" id="myths">
          <h2>${esc(u.misconceptions)}</h2>
          <div class="myth-grid">
            ${a.myths.map((m) => `<div class="myth-card">
              <p class="myth-label">${esc(u.myth)}</p>
              <p class="myth-text">${esc(m.myth)}</p>
              <p class="truth-label">${esc(u.truth)}</p>
              <p class="truth-text">${esc(m.truth)}</p>
            </div>`).join('')}
          </div>
        </section>
        <section class="takeaways" id="takeaways">
          <h2>${esc(u.takeaways)}</h2>
          <ul>${a.takeaways.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </section>
        ${quizHtml}
        <section class="activity-card" id="activity" aria-labelledby="activity-title">
          <p class="eyebrow">${esc(u.activity)}</p>
          <h2 id="activity-title">${esc(a.activity.title)}</h2>
          <p>${esc(a.activity.intro)}</p>
          <ol class="activity-steps">${a.activity.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
          <p class="safety-note">${icon('shield')}<span><strong>${esc(u.activitySafety)}：</strong>${esc(a.activity.safety)}</span></p>
        </section>
        <section class="sources" id="sources">
          <h2>${esc(u.sources)}</h2>
          <p class="sources-note">${esc(u.sourcesNote)}</p>
          <ul>${a.sources.map((s) => `<li><a href="${esc(s.url)}" ${externalAttrs()}>${esc(s.label)}${icon('external')}</a></li>`).join('')}</ul>
        </section>
        <p class="editorial-note">${esc(u.langNote)}</p>
        <div class="article-back">
          <a class="text-link" href="${esc(explorePath(lang))}">${icon('arrow')}${esc(u.backTo)} ${esc(u.nav.explore)}</a>
        </div>
      </div>
    </div>
    <section class="section section-related">
      <div class="container">
        <h2 class="related-title">${esc(u.related)}</h2>
        ${relatedCards(related, lang)}
      </div>
    </section>
  </article>`;

  const url = site.origin + sciencePath(lang, article.slug);
  const artLd = {
    '@type': 'Article',
    '@id': url + '#article',
    headline: a.title,
    description: a.dek,
    inLanguage: u.htmlLang,
    mainEntityOfPage: url,
    author: { '@type': 'Organization', name: 'Zideer', url: site.origin },
    publisher: { '@type': 'Organization', name: 'Zideer', url: site.origin, logo: { '@type': 'ImageObject', url: site.origin + '/assets/img/favicon-512.png' } },
    image: site.origin + site.ogImage,
    about: theme.name[lang],
    isAccessibleForFree: true,
    typicalAgeRange: '6-12',
    citation: a.sources.map((s) => s.url)
  };
  const crumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: u.nav.home, item: site.origin + langHome(lang) },
      { '@type': 'ListItem', position: 2, name: u.nav.explore, item: site.origin + explorePath(lang) },
      { '@type': 'ListItem', position: 3, name: a.title, item: url }
    ]
  };
  return renderPage({
    lang,
    pageKey: 'science',
    path: sciencePath(lang, article.slug),
    title: a.title,
    description: a.dek,
    body,
    bodyClass: 'article-page',
    ogType: 'article',
    progress: true,
    jsonLd: [{ '@context': 'https://schema.org', '@graph': [artLd, crumbs] }]
  });
}

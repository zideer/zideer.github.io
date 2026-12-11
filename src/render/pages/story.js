import { site, ui, storiesPage } from '../../data/site.js';
import { stories } from '../../data/stories.js';
import { themeById } from '../../data/themes.js';
import { renderPage, breadcrumbs, sectionHead } from '../layout.js';
import { metaRow, storyTile } from '../components.js';
import { storyCover, icon } from '../art.js';
import { esc, langHome, storyPath, storiesPath } from '../helpers.js';

export function renderStory(lang, story) {
  const u = ui[lang];
  const s = story[lang];
  const theme = themeById(story.theme);
  const knowledgeParas = s.knowledge.text.split(/\n{2,}/).map((p) => `<p>${esc(p.trim())}</p>`).join('');
  const idx = stories.findIndex((x) => x.slug === story.slug);
  const related = [1, 2, 3].map((n) => stories[(idx + n) % stories.length]);
  const coverAlt = {
    zh: `《${s.title}》故事插画`,
    en: `Illustration for “${s.title}”`
  };

  const body = `
  <article class="story-page">
    <div class="container">${breadcrumbs(lang, [
      { label: u.nav.home, href: langHome(lang) },
      { label: u.nav.stories, href: storiesPath(lang) },
      { label: s.title }
    ])}</div>
    <header class="story-header">
      <div class="container story-head">
        <p class="card-kicker"><span class="kicker-dot" aria-hidden="true"></span>${esc(u.originalStory)} · ${esc(theme.name[lang])}</p>
        <h1>${esc(s.title)}</h1>
        <p class="story-dek">${esc(s.dek)}</p>
        ${metaRow(story.readMin[lang], lang, theme.name[lang])}
      </div>
    </header>
    <figure class="container story-hero">
      <div class="story-hero-cover">
        ${storyCover(story.cover, '')}
        <span class="cover-label">${esc(u.originalStory)}</span>
      </div>
      <figcaption class="sr-only">${esc(coverAlt[lang])}</figcaption>
    </figure>
    <div class="container story-body">
      <div class="story-prose">
        ${s.body.map((p) => `<p>${esc(p)}</p>`).join('')}
      </div>
      <aside class="knowledge-card" aria-labelledby="knowledge-title">
        <p class="eyebrow">${esc(u.storyKnowledge)}</p>
        <h2 id="knowledge-title">${esc(s.knowledge.title)}</h2>
        ${knowledgeParas}
      </aside>
      <section class="think-card" aria-labelledby="think-title">
        <p class="eyebrow">${esc(u.thinkAbout)}</p>
        <h2 id="think-title">${esc(u.thinkAbout)}</h2>
        <ol>${s.think.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>
      </section>
      <div class="story-end">
        <p class="story-credit">${icon('book')}${esc(u.originalStory)} · ${esc(u.editorial)}</p>
        <a class="text-link" href="${esc(storiesPath(lang))}">${icon('arrow')}${esc(u.backTo)} ${esc(u.nav.stories)}</a>
      </div>
    </div>
    <section class="section section-related">
      <div class="container">
        ${sectionHead({ eyebrow: u.nav.stories, title: u.moreStories, intro: storiesPage[lang].allIntro })}
        <div class="story-grid story-grid-related">
          ${related.map((r) => storyTile(r, lang)).join('')}
        </div>
      </div>
    </section>
  </article>`;

  const url = site.origin + storyPath(lang, story.slug);
  const storyLd = {
    '@type': 'ShortStory',
    '@id': url + '#story',
    headline: s.title,
    name: s.title,
    abstract: s.dek,
    inLanguage: u.htmlLang,
    mainEntityOfPage: url,
    author: { '@type': 'Organization', name: 'Zideer', url: site.origin },
    publisher: { '@type': 'Organization', name: 'Zideer', url: site.origin, logo: { '@type': 'ImageObject', url: site.origin + '/assets/img/favicon-512.png' } },
    image: site.origin + site.ogImage,
    genre: lang === 'zh' ? '儿童文学' : "Children's literature",
    typicalAgeRange: '6-12',
    isAccessibleForFree: true,
    timeRequired: `PT${story.readMin[lang]}M`
  };
  const crumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: u.nav.home, item: site.origin + langHome(lang) },
      { '@type': 'ListItem', position: 2, name: u.nav.stories, item: site.origin + storiesPath(lang) },
      { '@type': 'ListItem', position: 3, name: s.title, item: url }
    ]
  };
  return renderPage({
    lang,
    pageKey: 'story',
    path: storyPath(lang, story.slug),
    title: s.title,
    description: s.dek,
    body,
    bodyClass: 'story-page',
    ogType: 'article',
    progress: true,
    jsonLd: [{ '@context': 'https://schema.org', '@graph': [storyLd, crumbs] }]
  });
}

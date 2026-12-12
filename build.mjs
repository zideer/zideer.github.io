import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from './src/data/site.js';
import { scienceArticles } from './src/data/science.js';
import { stories } from './src/data/stories.js';
import { curiosityQuestions } from './src/data/curiosity.js';
import { renderHome } from './src/render/pages/home.js';
import { renderExplore } from './src/render/pages/explore.js';
import { renderStories } from './src/render/pages/stories.js';
import { renderJoye } from './src/render/pages/joye.js';
import { renderScienceArticle } from './src/render/pages/science.js';
import { renderStory } from './src/render/pages/story.js';
import { renderCuriosity } from './src/render/pages/curiosity.js';
import { renderAbout } from './src/render/pages/about.js';
import { renderPrivacy } from './src/render/pages/privacy.js';
import { render404 } from './src/render/pages/notfound.js';
import {
  langHome, explorePath, storiesPath, aboutPath, privacyPath, sciencePath, storyPath, curiosityPath, joyePath
} from './src/render/helpers.js';

const root = path.dirname(fileURLToPath(import.meta.url));
const langs = ['zh', 'en'];

function fileFor(pathname) {
  return pathname.endsWith('/') ? pathname.slice(1) + 'index.html' : pathname.slice(1);
}

async function write(rel, content) {
  const file = path.join(root, rel);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content, 'utf8');
}

const built = [];

async function writePage(lang, pathname, html) {
  const rel = fileFor(pathname);
  await write(rel, html);
  built.push(`/${rel}`);
}

for (const lang of langs) {
  await writePage(lang, langHome(lang), renderHome(lang));
  await writePage(lang, explorePath(lang), renderExplore(lang));
  await writePage(lang, storiesPath(lang), renderStories(lang));
  await writePage(lang, joyePath(lang), renderJoye(lang));
  await writePage(lang, aboutPath(lang), renderAbout(lang));
  await writePage(lang, privacyPath(lang), renderPrivacy(lang));
  for (const a of scienceArticles) {
    await writePage(lang, sciencePath(lang, a.slug), renderScienceArticle(lang, a));
  }
  for (const s of stories) {
    await writePage(lang, storyPath(lang, s.slug), renderStory(lang, s));
  }
  for (const q of curiosityQuestions) {
    await writePage(lang, curiosityPath(lang, q.slug), renderCuriosity(lang, q));
  }
}

await write('404.html', render404());
built.push('/404.html');

const today = new Date().toISOString().slice(0, 10);
const pairs = [
  ['/', '/en/'],
  [explorePath('zh'), explorePath('en')],
  [storiesPath('zh'), storiesPath('en')],
  [joyePath('zh'), joyePath('en')],
  [aboutPath('zh'), aboutPath('en')],
  [privacyPath('zh'), privacyPath('en')],
  ...scienceArticles.map((a) => [sciencePath('zh', a.slug), sciencePath('en', a.slug)]),
  ...stories.map((s) => [storyPath('zh', s.slug), storyPath('en', s.slug)]),
  ...curiosityQuestions.map((q) => [curiosityPath('zh', q.slug), curiosityPath('en', q.slug)])
];

const xmlEscape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const urlEntry = (loc, zh, en) => `  <url>
    <loc>${xmlEscape(site.origin + loc)}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="zh-CN" href="${xmlEscape(site.origin + zh)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${xmlEscape(site.origin + en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(site.origin + zh)}"/>
  </url>`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pairs.map(([zh, en]) => urlEntry(zh, zh, en) + '\n' + urlEntry(en, zh, en)).join('\n')}
</urlset>
`;
await write('sitemap.xml', sitemap);

const robots = `User-agent: *
Allow: /

Sitemap: ${site.origin}/sitemap.xml
`;
await write('robots.txt', robots);
await write('.nojekyll', '');

console.log(`Built ${built.length} HTML pages`);
console.log(`Sitemap URLs: ${pairs.length * 2}`);
console.log(`Canonical origin: ${site.origin}`);

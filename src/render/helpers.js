import { site, ui } from '../data/site.js';

export const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const jsonld = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

export const langHome = (lang) => (lang === 'zh' ? '/' : '/en/');

export function pathFor(lang, base) {
  if (!base.startsWith('/')) base = '/' + base;
  return lang === 'zh' ? base : base === '/' ? '/en/' : '/en' + base;
}

export function sciencePath(lang, slug) {
  return pathFor(lang, `/science/${slug}.html`);
}
export function storyPath(lang, slug) {
  return pathFor(lang, `/stories/${slug}.html`);
}
export function curiosityPath(lang, slug) {
  return pathFor(lang, `/curiosity/${slug}.html`);
}
export const explorePath = (lang) => pathFor(lang, '/explore.html');
export const storiesPath = (lang) => pathFor(lang, '/stories.html');
export const joyePath = (lang) => pathFor(lang, '/joye.html');
export const aboutPath = (lang) => pathFor(lang, '/about.html');
export const privacyPath = (lang) => pathFor(lang, '/privacy.html');

export function otherLang(lang) {
  return lang === 'zh' ? 'en' : 'zh';
}

export function alternatePath(lang, path) {
  const other = otherLang(lang);
  if (lang === 'zh') return path === '/' ? '/en/' : '/en' + path;
  const stripped = path.replace(/^\/en/, '') || '/';
  return other === 'zh' ? stripped : path;
}

export function canonical(path) {
  return site.origin + (path === '/' ? '/' : path);
}

export function brandTitle(lang) {
  return lang === 'zh' ? '知鹿 Zideer' : 'Zideer';
}

export function docTitle(lang, title) {
  if (/Zideer|知鹿/.test(title)) return title;
  if (lang === 'zh') return `${title}｜知鹿 Zideer`;
  return `${title} | Zideer`;
}

export function uiText(lang, key) {
  return ui[lang][key];
}

export function externalAttrs() {
  return 'target="_blank" rel="noopener noreferrer"';
}

export function sourceLink(source, label) {
  return `<a href="${esc(source.url)}" ${externalAttrs()}>${esc(source.label)}${label || ''}</a>`;
}

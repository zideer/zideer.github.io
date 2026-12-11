import fs from 'node:fs/promises';
import path from 'node:path';

const BASE = 'http://127.0.0.1:4173';
const DEBUG = 'http://127.0.0.1:9333';
const OUT = path.resolve('docs/screenshots');
await fs.mkdir(OUT, { recursive: true });

async function waitForDebug() {
  for (let i = 0; i < 60; i += 1) {
    try {
      const res = await fetch(DEBUG + '/json/list');
      if (res.ok) return res.json();
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Chrome debug endpoint not ready');
}

const targets = await waitForDebug();
const pageTarget = targets.find((t) => t.type === 'page');
const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, { once: true });
  ws.addEventListener('error', reject, { once: true });
});

let nextId = 1;
const pending = new Map();
const eventWaiters = new Map();
const consoleErrors = [];
const failedRequests = [];
let currentPage = 'startup';

ws.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id) {
    const p = pending.get(msg.id);
    if (!p) return;
    pending.delete(msg.id);
    if (msg.error) p.reject(new Error(msg.method + ': ' + msg.error.message));
    else p.resolve(msg.result);
    return;
  }
  if (msg.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(msg.params.type)) {
    consoleErrors.push({
      page: currentPage,
      type: msg.params.type,
      text: msg.params.args.map((a) => a.value ?? a.description ?? '').join(' ')
    });
  }
  if (msg.method === 'Runtime.exceptionThrown') {
    consoleErrors.push({
      page: currentPage,
      type: 'exception',
      text: msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text
    });
  }
  if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') {
    consoleErrors.push({ page: currentPage, type: 'log', text: msg.params.entry.text });
  }
  if (msg.method === 'Network.loadingFailed' && !msg.params.canceled) {
    failedRequests.push({ page: currentPage, url: msg.params.requestId, error: msg.params.errorText });
  }
  if (msg.method === 'Network.responseReceived' && msg.params.response.status >= 400) {
    failedRequests.push({ page: currentPage, url: msg.params.response.url, status: msg.params.response.status });
  }
  const waiters = eventWaiters.get(msg.method);
  if (waiters?.length) {
    const waiter = waiters.shift();
    waiter.resolve(msg.params);
  }
});

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = nextId++;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

function waitEvent(method, timeout = 20000) {
  return new Promise((resolve, reject) => {
    const list = eventWaiters.get(method) || [];
    const waiter = { resolve, reject };
    list.push(waiter);
    eventWaiters.set(method, list);
    setTimeout(() => {
      const current = eventWaiters.get(method) || [];
      const idx = current.indexOf(waiter);
      if (idx >= 0) current.splice(idx, 1);
      reject(new Error('Timeout waiting for ' + method));
    }, timeout);
  });
}

async function evaluate(expression) {
  const result = await send('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true,
    userGesture: true
  });
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  }
  return result.result.value;
}

async function setViewport(width, height) {
  await send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: false,
    screenWidth: width,
    screenHeight: height
  });
}

async function goto(url, { wait = 450 } = {}) {
  const loaded = waitEvent('Page.loadEventFired').catch(() => null);
  await send('Page.navigate', { url });
  await loaded;
  await new Promise((r) => setTimeout(r, wait));
  await evaluate('document.fonts && document.fonts.ready ? document.fonts.ready.then(() => true) : true');
}

async function shot(name, { fullPage = false } = {}) {
  let params = { format: 'png', captureBeyondViewport: fullPage, fromSurface: true };
  if (fullPage) {
    const metrics = await send('Page.getLayoutMetrics');
    const size = metrics.cssContentSize || metrics.contentSize;
    params.clip = {
      x: 0,
      y: 0,
      width: Math.ceil(size.width),
      height: Math.ceil(Math.min(size.height, 16000)),
      scale: 1
    };
  }
  const { data } = await send('Page.captureScreenshot', params);
  await fs.writeFile(path.join(OUT, name), Buffer.from(data, 'base64'));
  return name;
}

async function inspect(label) {
  const data = await evaluate(`(() => {
    const vw = innerWidth;
    const doc = document.documentElement;
    const visible = (el) => {
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0;
    };
    const overflow = doc.scrollWidth - vw;
    const smallTargets = [...document.querySelectorAll('a, button, summary')]
      .filter(visible)
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          tag: el.tagName.toLowerCase(),
          cls: String(el.className).slice(0, 60),
          text: (el.textContent || '').trim().slice(0, 30),
          w: Math.round(r.width),
          h: Math.round(r.height)
        };
      })
      .filter((x) => (x.w < 44 || x.h < 44) && !x.cls.includes('skip-link'))
      .slice(0, 12);
    const textNodes = [...document.querySelectorAll('main p, main li')]
      .filter(visible)
      .map((el) => ({
        cls: String(el.className).slice(0, 40),
        text: (el.textContent || '').trim().slice(0, 24),
        size: parseFloat(getComputedStyle(el).fontSize)
      }))
      .filter((x) => x.size < 16)
      .slice(0, 40);
    return {
      vw,
      docW: doc.scrollWidth,
      overflow,
      h1: document.querySelector('h1')?.textContent.trim().slice(0, 80) || null,
      desktopNav: getComputedStyle(document.querySelector('.desktop-nav') || document.body).display,
      menuToggle: document.querySelector('.menu-toggle') ? getComputedStyle(document.querySelector('.menu-toggle')).display : null,
      smallTargets,
      smallText: textNodes,
      height: doc.scrollHeight,
      title: document.title
    };
  })()`);
  return { label, ...data };
}

await send('Page.enable');
await send('Runtime.enable');
await send('Network.enable');
await send('Log.enable');

const report = [];
const screens = [];

// Home desktop
currentPage = 'home-desktop';
await setViewport(1440, 900);
await goto(BASE + '/?stay');
report.push(await inspect('home 1440'));
screens.push(await shot('home-desktop.png'));
screens.push(await shot('home-desktop-full.png', { fullPage: true }));

// Home 1280 and 1024 layout pass
currentPage = 'home-1280';
await setViewport(1280, 900);
await goto(BASE + '/?stay');
report.push(await inspect('home 1280'));
screens.push(await shot('home-1280.png'));

currentPage = 'home-1024';
await setViewport(1024, 900);
await goto(BASE + '/?stay');
report.push(await inspect('home 1024'));
screens.push(await shot('home-1024.png'));

// Home mobile 390
currentPage = 'home-390';
await setViewport(390, 844);
await goto(BASE + '/?stay');
report.push(await inspect('home 390'));
screens.push(await shot('home-mobile.png'));
screens.push(await shot('home-mobile-full.png', { fullPage: true }));

// Mobile menu interaction
await evaluate("document.querySelector('.menu-toggle').click(); true");
await new Promise((r) => setTimeout(r, 250));
const menuOpen = await evaluate(`(() => {
  const menu = document.getElementById('mobile-menu');
  const btn = document.querySelector('.menu-toggle');
  return { hidden: menu.hidden, expanded: btn.getAttribute('aria-expanded'), label: btn.getAttribute('aria-label'), bodyLocked: document.body.classList.contains('nav-open') };
})()`);
report.push({ label: 'mobile menu open', ...menuOpen });
screens.push(await shot('mobile-menu.png'));
await evaluate("document.dispatchEvent(new KeyboardEvent('keydown', {key:'Escape', bubbles:true})); true");
await new Promise((r) => setTimeout(r, 200));
const menuClosed = await evaluate(`(() => {
  const menu = document.getElementById('mobile-menu');
  const btn = document.querySelector('.menu-toggle');
  return { hidden: menu.hidden, expanded: btn.getAttribute('aria-expanded'), focus: document.activeElement === btn };
})()`);
report.push({ label: 'mobile menu escape', ...menuClosed });

// Home tablet 768 and 375
currentPage = 'home-768';
await setViewport(768, 1024);
await goto(BASE + '/?stay');
report.push(await inspect('home 768'));
screens.push(await shot('home-768.png'));

currentPage = 'home-375';
await setViewport(375, 812);
await goto(BASE + '/?stay');
report.push(await inspect('home 375'));

// Home 320
currentPage = 'home-320';
await setViewport(320, 700);
await goto(BASE + '/?stay');
report.push(await inspect('home 320'));
screens.push(await shot('home-320.png'));

// Explore desktop
currentPage = 'explore-1440';
await setViewport(1440, 900);
await goto(BASE + '/explore.html');
report.push(await inspect('explore 1440'));
screens.push(await shot('explore-desktop.png'));

currentPage = 'explore-390';
await setViewport(390, 844);
await goto(BASE + '/explore.html');
report.push(await inspect('explore 390'));

// Curiosity page desktop + mobile
currentPage = 'curiosity-1440';
await setViewport(1440, 900);
await goto(BASE + '/curiosity/why-is-the-sky-blue.html');
report.push(await inspect('curiosity 1440'));
screens.push(await shot('curiosity-desktop.png'));

currentPage = 'curiosity-390';
await setViewport(390, 844);
await goto(BASE + '/curiosity/why-is-the-sky-blue.html');
report.push(await inspect('curiosity 390'));
screens.push(await shot('curiosity-mobile.png', { fullPage: true }));

// Science article desktop + quiz interaction + progress
currentPage = 'science-1440';
await setViewport(1440, 900);
await goto(BASE + '/science/why-light-bulbs-glow.html');
report.push(await inspect('science 1440'));
screens.push(await shot('science-article.png'));
screens.push(await shot('science-article-full.png', { fullPage: true }));

const quizResult = await evaluate(`(async () => {
  const q = document.querySelector('[data-quiz-question]');
  const wrong = q.querySelector('[data-correct="false"]');
  wrong.click();
  const opts = [...q.querySelectorAll('.quiz-option')];
  return {
    feedback: q.querySelector('.quiz-feedback').textContent.trim(),
    explainHidden: q.querySelector('.quiz-explain').hidden,
    disabledCount: opts.filter((o) => o.disabled).length,
    wrongMarked: wrong.classList.contains('is-wrong'),
    correctMarked: q.querySelector('[data-correct="true"]').classList.contains('is-correct')
  };
})()`);
report.push({ label: 'quiz answer', ...quizResult });
await evaluate(`(() => {
  document.documentElement.style.scrollBehavior = 'auto';
  const el = document.getElementById('quiz');
  window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 84);
  return true;
})()`);
await new Promise((r) => setTimeout(r, 200));
screens.push(await shot('science-quiz.png'));

await evaluate(`window.scrollTo(0, document.documentElement.scrollHeight); true`);
await new Promise((r) => setTimeout(r, 400));
const progress = await evaluate(`(() => {
  const bar = document.querySelector('.reading-progress');
  return { hidden: bar.hidden, width: bar.firstElementChild.style.width };
})()`);
report.push({ label: 'reading progress', ...progress });
await evaluate('window.scrollTo(0,0); true');

// Article mobile
currentPage = 'science-390';
await setViewport(390, 844);
await goto(BASE + '/science/why-light-bulbs-glow.html');
report.push(await inspect('science 390'));
screens.push(await shot('science-mobile.png'));
await evaluate(`(() => {
  const q = document.querySelector('[data-quiz-question]');
  q.querySelector('[data-correct="true"]').click();
  document.documentElement.style.scrollBehavior = 'auto';
  const el = document.getElementById('quiz');
  window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 72);
  return true;
})()`);
await new Promise((r) => setTimeout(r, 200));
screens.push(await shot('science-quiz-mobile.png'));

// Stories index
currentPage = 'stories-1440';
await setViewport(1440, 900);
await goto(BASE + '/stories.html');
report.push(await inspect('stories 1440'));
screens.push(await shot('stories-desktop.png'));

currentPage = 'stories-390';
await setViewport(390, 844);
await goto(BASE + '/stories.html');
report.push(await inspect('stories 390'));

// Story page
currentPage = 'story-1440';
await setViewport(1440, 900);
await goto(BASE + '/stories/a-seeds-journey.html');
report.push(await inspect('story 1440'));
screens.push(await shot('story-desktop.png'));
currentPage = 'story-390';
await setViewport(390, 844);
await goto(BASE + '/stories/a-seeds-journey.html');
report.push(await inspect('story 390'));
screens.push(await shot('story-mobile.png', { fullPage: true }));

// About
currentPage = 'about-1440';
await setViewport(1440, 900);
await goto(BASE + '/about.html');
report.push(await inspect('about 1440'));
screens.push(await shot('about-desktop.png'));

currentPage = 'about-390';
await setViewport(390, 844);
await goto(BASE + '/about.html');
report.push(await inspect('about 390'));

// Privacy
currentPage = 'privacy-1440';
await setViewport(1440, 900);
await goto(BASE + '/privacy.html');
report.push(await inspect('privacy 1440'));
screens.push(await shot('privacy-desktop.png'));

currentPage = 'privacy-390';
await setViewport(390, 844);
await goto(BASE + '/privacy.html');
report.push(await inspect('privacy 390'));

// 404
currentPage = '404-1440';
await setViewport(1440, 900);
await goto(BASE + '/definitely-not-a-page/');
report.push(await inspect('404 1440'));
screens.push(await shot('404-desktop.png'));
currentPage = '404-390';
await setViewport(390, 844);
await goto(BASE + '/definitely-not-a-page/');
report.push(await inspect('404 390'));
screens.push(await shot('404-mobile.png'));

// Language switch persistence
currentPage = 'lang-switch';
await setViewport(1440, 900);
await goto(BASE + '/science/why-light-bulbs-glow.html');
const langHref = await evaluate(`document.querySelector('.lang-switch a[data-lang-link]')?.getAttribute('href')`);
const langLoaded = waitEvent('Page.loadEventFired').catch(() => null);
await evaluate(`document.querySelector('.lang-switch a[data-lang-link]').click(); true`);
await langLoaded;
await new Promise((r) => setTimeout(r, 500));
const langResult = await evaluate(`(() => ({url: location.pathname, lang: document.documentElement.lang, stored: localStorage.getItem('zideer.lang'), h1: document.querySelector('h1')?.textContent.trim()}))()`);
report.push({ label: 'language switch', href: langHref, ...langResult });
screens.push(await shot('science-en.png'));

// Stored preference redirect from zh home
currentPage = 'lang-redirect';
const redirected = waitEvent('Page.loadEventFired').catch(() => null);
await send('Page.navigate', { url: BASE + '/' });
await redirected;
await new Promise((r) => setTimeout(r, 900));
report.push({ label: 'stored redirect', ...(await evaluate(`(() => ({url: location.pathname, lang: document.documentElement.lang}))()`)) });

// English home screenshots
currentPage = 'home-en';
await goto(BASE + '/en/');
report.push(await inspect('home en 1440'));
screens.push(await shot('home-en-desktop.png'));

await setViewport(390, 844);
await goto(BASE + '/en/');
report.push(await inspect('home en 390'));
screens.push(await shot('home-en-mobile.png'));

// Console and failed requests
console.log(JSON.stringify({ report, consoleErrors, failedRequests, screens }, null, 2));
ws.close();

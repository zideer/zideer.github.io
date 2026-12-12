import { esc } from './helpers.js';

export function icon(name, cls = '') {
  const open = `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">`;
  switch (name) {
    case 'arrow':
      return `${open}<path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    case 'star':
      return `${open}<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8Z" fill="currentColor"/></svg>`;
    case 'sparkle':
      return `${open}<path d="M12 2c.8 4.6 2.6 6.4 7 7-4.4.8-6.2 2.6-7 7-.8-4.4-2.6-6.2-7-7 4.4-.6 6.2-2.4 7-7Z" fill="currentColor"/><path d="M19 15c.4 2.2 1.2 3 3 3.4-1.8.4-2.6 1.2-3 3.2-.4-2-1.2-2.8-3-3.2 1.8-.4 2.6-1.2 3-3.4Z" fill="currentColor" opacity=".55"/></svg>`;
    case 'check':
      return `${open}<path d="m4 12.5 5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    case 'book':
      return `${open}<path d="M4 5.5c2.8-.8 5.3-.2 8 1.4v13c-2.7-1.6-5.2-2.2-8-1.4v-13ZM20 5.5c-2.8-.8-5.3-.2-8 1.4v13c2.7-1.6 5.2-2.2 8-1.4v-13Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;
    case 'globe':
      return `${open}<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
    case 'planet':
      return `${open}<circle cx="12" cy="12" r="5.4" fill="none" stroke="currentColor" stroke-width="1.8"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(-18 12 12)" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`;
    case 'flask':
      return `${open}<path d="M9 3h6M10 3v6l-5.1 8.3A2 2 0 0 0 6.6 21h10.8a2 2 0 0 0 1.7-3.7L14 9V3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.4 15.5h9.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
    case 'heart':
      return `${open}<path d="M12 20.2S4.5 15.6 4.5 10.3a4.2 4.2 0 0 1 7.5-2.5 4.2 4.2 0 0 1 7.5 2.5c0 5.3-7.5 9.9-7.5 9.9Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
    case 'coin':
      return `${open}<circle cx="12" cy="12" r="8.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m8.6 8.6 3.4 5 3.4-5M12 13.6V17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    case 'gear':
      return `${open}<circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="8.4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-dasharray="1.6 4.4"/></svg>`;
    case 'compass':
      return `${open}<path d="M8 3.5 11 19M16 3.5 13 19M8 3.5h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="3.5" r="1.6" fill="currentColor"/></svg>`;
    case 'external':
      return `${open}<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    case 'chevronDown':
      return `${open}<path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    case 'menu':
      return `${open}<path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
    case 'close':
      return `${open}<path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
    case 'shield':
      return `${open}<path d="M12 3 5 6v5.5c0 4.2 2.9 7.3 7 9.5 4.1-2.2 7-5.3 7-9.5V6l-7-3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m9 12 2 2 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    case 'users':
      return `${open}<circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 19c.5-3 2.8-4.8 5.5-4.8s5 1.8 5.5 4.8M16 5.8a3 3 0 0 1 0 5.9M17.5 14.5c1.7.5 2.9 1.9 3.2 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
    case 'quote':
      return `${open}<path d="M9 6C5.7 7 4 9.4 4 13v5h6v-6H7c0-2 .7-3.3 2-4V6Zm11 0c-3.3 1-5 3.4-5 7v5h6v-6h-3c0-2 .7-3.3 2-4V6Z" fill="currentColor"/></svg>`;
    default:
      return `${open}<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
  }
}

const themeImages = {
  science: 'theme-science',
  space: 'theme-space',
  nature: 'theme-nature',
  math: 'theme-math',
  history: 'theme-history',
  inventions: 'theme-inventions',
  thinking: 'theme-thinking'
};

export function themeArt(key, alt = '', className = '') {
  const file = themeImages[key] || themeImages.science;
  return `<img class="theme-art ${className}" src="/assets/img/illustrations/${file}.webp" alt="${esc(alt)}" loading="lazy" decoding="async" width="932" height="726">`;
}

const coverImages = {
  moon: 'story-moon',
  rainbow: 'story-rainbow',
  seed: 'story-seed',
  galaxy: 'story-galaxy',
  time: 'story-time'
};

export function storyCover(key, alt = '', className = '') {
  const file = coverImages[key] || coverImages.moon;
  return `<img class="story-cover-art ${className}" src="/assets/img/illustrations/${file}.webp" alt="${esc(alt)}" loading="lazy" decoding="async" width="1536" height="1024">`;
}

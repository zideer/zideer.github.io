export const themes = [
  {
    id: 'science',
    art: 'science',
    accent: 'blue',
    status: 'live',
    entry: 'why-shadows-stretch',
    name: { zh: '科学世界', en: 'Science' },
    short: { zh: '身边的科学', en: 'Everyday science' },
    blurb: {
      zh: '从影子、声音到电，把身边的现象真正讲明白。',
      en: 'Shadows, sound, electricity — the everyday world, explained.'
    }
  },
  {
    id: 'space',
    art: 'space',
    accent: 'navy',
    status: 'live',
    entry: 'why-the-moon-changes-shape',
    name: { zh: '宇宙探索', en: 'Space' },
    short: { zh: '抬头看星星', en: 'Look up' },
    blurb: {
      zh: '月亮为什么会“变脸”？宇宙到底有多大？一起抬头看。',
      en: 'Why does the Moon change shape? How big is space? Let’s look up.'
    }
  },
  {
    id: 'nature',
    art: 'nature',
    accent: 'green',
    status: 'live',
    entry: 'how-trees-drink',
    name: { zh: '自然与生命', en: 'Nature' },
    short: { zh: '生命自有办法', en: 'Living world' },
    blurb: {
      zh: '一棵树怎样喝水？一粒种子怎样旅行？生命自有办法。',
      en: 'How does a tree drink? How does a seed travel? Life finds a way.'
    }
  },
  {
    id: 'math',
    art: 'math',
    accent: 'gold',
    status: 'live',
    entry: 'why-honeycombs-are-hexagons',
    name: { zh: '数学与逻辑', en: 'Math & Logic' },
    short: { zh: '藏在生活里的数学', en: 'Hidden math' },
    blurb: {
      zh: '蜂窝、图案和推理——数学就藏在每天的生活里。',
      en: 'Honeycombs, patterns and reasoning: math hides in plain sight.'
    }
  },
  {
    id: 'history',
    art: 'history',
    accent: 'brown',
    status: 'soon',
    entry: null,
    name: { zh: '历史与文明', en: 'History & Civilization' },
    short: { zh: '人类一路走来', en: 'Human journeys' },
    blurb: {
      zh: '从文字到城市，人类是怎样一步步走到今天的？',
      en: 'From writing to cities — how did humans get here?'
    }
  },
  {
    id: 'inventions',
    art: 'inventions',
    accent: 'orange',
    status: 'live',
    entry: 'why-light-bulbs-glow',
    name: { zh: '发明与科技', en: 'Inventions & Tech' },
    short: { zh: '让生活改变', en: 'How things work' },
    blurb: {
      zh: '电灯、齿轮和飞行：发明怎样一点一点改变了生活。',
      en: 'Bulbs, gears and flight: how inventions quietly change daily life.'
    }
  },
  {
    id: 'thinking',
    art: 'thinking',
    accent: 'plum',
    status: 'soon',
    entry: null,
    name: { zh: '思维与创造', en: 'Thinking & Creativity' },
    short: { zh: '想得更大胆', en: 'Think further' },
    blurb: {
      zh: '怎样提出一个好问题？怎样让自己的想法更大胆、更清楚？',
      en: 'How do you ask a better question? How do you think more boldly — and clearly?'
    }
  }
];

export function themeById(id) {
  return themes.find((t) => t.id === id);
}

const term = (n) => (n === 1
  ? { zh: '上学期', en: 'Semester 1' }
  : { zh: '下学期', en: 'Semester 2' });

const stageName = {
  kindergarten: { zh: '幼儿园', en: 'Kindergarten' },
  primary: { zh: '小学', en: 'Primary school' }
};

function volume({ code, slug, stage, gradeZh, gradeEn, semester, age, title, summary, cover }) {
  const available = Boolean(cover);
  return {
    code,
    slug,
    stage,
    available,
    grade: { zh: gradeZh, en: gradeEn },
    stageLabel: stageName[stage],
    term: term(semester),
    age: age || null,
    title: title || { zh: `${gradeZh}${term(semester).zh}`, en: `${gradeEn} · ${term(semester).en}` },
    summary: summary || null,
    cover: cover || null,
    href: available ? `/${slug}/` : null,
    address: `zideer.net/${slug}`
  };
}

export const joyeVolumes = [
  volume({
    code: 'K1-S1', slug: 'joye-k1s1', stage: 'kindergarten', gradeZh: '小班', gradeEn: 'Kindergarten 1', semester: 1,
    age: { zh: '3–4 岁', en: 'Ages 3–4' },
    title: { zh: '你好，幼儿园', en: 'Hello, Kindergarten' },
    summary: {
      zh: '从入园准备到初雪：名字、小书包、午睡、新朋友、颜料，还有窗台上的一颗小豆子。',
      en: 'From getting ready for school to the first snow: names, a little backpack, nap time, new friends and a bean on the windowsill.'
    },
    cover: '/assets/img/series/joye-k1s1.webp'
  }),
  volume({
    code: 'K1-S2', slug: 'joye-k1s2', stage: 'kindergarten', gradeZh: '小班', gradeEn: 'Kindergarten 1', semester: 2,
    age: { zh: '3–4 岁', en: 'Ages 3–4' },
    title: { zh: '米老师的新学期', en: "Ms. Mi's New Semester" },
    summary: {
      zh: '新来的米老师、会跳舞的马尾辫、春天的种子、雨天探险，还有第一次露营和星星。',
      en: 'A new teacher, spring seeds, rainy-day adventures, a first camping trip and the stars.'
    },
    cover: '/assets/img/series/joye-k1s2.webp'
  }),
  volume({
    code: 'K2-S1', slug: 'joye-k2s1', stage: 'kindergarten', gradeZh: '中班', gradeEn: 'Kindergarten 2', semester: 1,
    age: { zh: '4–5 岁', en: 'Ages 4–5' },
    title: { zh: '你好，中班', en: 'Hello, Kindergarten 2' },
    summary: {
      zh: '搬去二楼的新教室、家人的陪伴、轮滑、青花瓷、春节，还有远方的朋友。',
      en: 'A new classroom upstairs, family, roller skating, blue-and-white porcelain, Spring Festival and a friend far away.'
    },
    cover: '/assets/img/series/joye-k2s1.webp'
  }),
  volume({
    code: 'K2-S2', slug: 'joye-k2s2', stage: 'kindergarten', gradeZh: '中班', gradeEn: 'Kindergarten 2', semester: 2
  }),
  volume({
    code: 'K3-S1', slug: 'joye-k3s1', stage: 'kindergarten', gradeZh: '大班', gradeEn: 'Kindergarten 3', semester: 1
  }),
  volume({
    code: 'K3-S2', slug: 'joye-k3s2', stage: 'kindergarten', gradeZh: '大班', gradeEn: 'Kindergarten 3', semester: 2
  }),
  volume({
    code: 'G1-S1', slug: 'joye-g1s1', stage: 'primary', gradeZh: '一年级', gradeEn: 'Grade 1', semester: 1,
    age: { zh: '6–8 岁', en: 'Ages 6–8' },
    title: { zh: '你好，一年级', en: 'Hello, Grade 1' },
    summary: {
      zh: '名字、同桌、朋友、运动会、一场雨，还有窗台上的一颗小种子。',
      en: 'Names, a desk mate, friends, sports day, a rainstorm and a little seed on the windowsill.'
    },
    cover: '/assets/img/series/joye-g1s1.webp'
  }),
  volume({
    code: 'G1-S2', slug: 'joye-g1s2', stage: 'primary', gradeZh: '一年级', gradeEn: 'Grade 1', semester: 2
  }),
  volume({
    code: 'G2-S1', slug: 'joye-g2s1', stage: 'primary', gradeZh: '二年级', gradeEn: 'Grade 2', semester: 1
  }),
  volume({
    code: 'G2-S2', slug: 'joye-g2s2', stage: 'primary', gradeZh: '二年级', gradeEn: 'Grade 2', semester: 2
  }),
  volume({
    code: 'G3-S1', slug: 'joye-g3s1', stage: 'primary', gradeZh: '三年级', gradeEn: 'Grade 3', semester: 1
  }),
  volume({
    code: 'G3-S2', slug: 'joye-g3s2', stage: 'primary', gradeZh: '三年级', gradeEn: 'Grade 3', semester: 2
  }),
  volume({
    code: 'G4-S1', slug: 'joye-g4s1', stage: 'primary', gradeZh: '四年级', gradeEn: 'Grade 4', semester: 1
  }),
  volume({
    code: 'G4-S2', slug: 'joye-g4s2', stage: 'primary', gradeZh: '四年级', gradeEn: 'Grade 4', semester: 2
  }),
  volume({
    code: 'G5-S1', slug: 'joye-g5s1', stage: 'primary', gradeZh: '五年级', gradeEn: 'Grade 5', semester: 1
  }),
  volume({
    code: 'G5-S2', slug: 'joye-g5s2', stage: 'primary', gradeZh: '五年级', gradeEn: 'Grade 5', semester: 2
  }),
  volume({
    code: 'G6-S1', slug: 'joye-g6s1', stage: 'primary', gradeZh: '六年级', gradeEn: 'Grade 6', semester: 1
  }),
  volume({
    code: 'G6-S2', slug: 'joye-g6s2', stage: 'primary', gradeZh: '六年级', gradeEn: 'Grade 6', semester: 2
  })
];

export const joyePublished = joyeVolumes.filter((v) => v.available);

export const palmTales = {
  slug: 'palm-tales',
  href: '/palm-tales/',
  cover: '/assets/img/series/palm-tales.webp',
  title: { zh: '掌心童话', en: 'Palm Tales' },
  meta: { zh: '120 篇 · 十辑 · 5–9 岁', en: '120 tales · 10 collections · Ages 5–9' },
  lead: {
    zh: '把世界缩小一点，把想象放大一点。',
    en: 'Shrink the world a little; enlarge the imagination.'
  },
  summary: {
    zh: '120 篇原创中文小童话，分为森林、动物、天空、日常、成长、海洋、四季、想象、节日与情绪十辑，适合 5–9 岁孩子，也适合亲子共读。',
    en: '120 original Chinese fairy tales in ten collections: forest, animals, sky, everyday life, growing up, ocean, seasons, imagination, festivals and feelings. For ages 5–9 and family reading.'
  }
};

export const wonders = [
  {
    slug: 'spacewonder',
    accent: 'space',
    art: '/assets/img/illustrations/theme-space.webp',
    pos: 'center 45%',
    word: 'SpaceWonder',
    title: { zh: '奇妙宇宙探索馆', en: 'SpaceWonder' },
    blurb: {
      zh: '12 个宇宙专题、123 篇文章和 8 个可以动手的模拟器，把太阳系、黑洞和火箭讲成孩子听得懂的故事。',
      en: '12 space topics, 123 articles and 8 hands-on simulators for the solar system, black holes and rockets.'
    },
    meta: { zh: '123 篇文章 · 8 个模拟器', en: '123 articles · 8 simulators' }
  },
  {
    slug: 'sciencewonder',
    accent: 'science',
    art: '/assets/img/illustrations/theme-science.webp',
    pos: 'center 42%',
    word: 'ScienceWonder',
    title: { zh: '奇妙科学探索馆', en: 'ScienceWonder' },
    blurb: {
      zh: '68 个在家就能做的安全小实验、8 个专题频道和 6 个互动模拟器。每一个为什么，都是一次探索。',
      en: '68 safe at-home experiments, 8 topic channels and 6 interactive simulators. Every why is an invitation.'
    },
    meta: { zh: '68 个实验 · 6 个模拟器', en: '68 experiments · 6 simulators' }
  },
  {
    slug: 'body-wonder',
    accent: 'body',
    art: '/assets/img/illustrations/theme-nature.webp',
    pos: 'center 32%',
    word: 'BodyWonder',
    title: { zh: '奇妙人体探险家', en: 'BodyWonder' },
    blurb: {
      zh: '150 篇人体知识、108 道互动问答和 20 个家庭实验，从心脏、骨骼一路讲到睡眠和情绪。',
      en: '150 body articles, 108 quizzes and 20 family experiments, from the heart and bones to sleep and feelings.'
    },
    meta: { zh: '150 篇文章 · 108 道问答', en: '150 articles · 108 quizzes' }
  },
  {
    slug: 'moneywonder',
    accent: 'money',
    art: '/assets/img/illustrations/theme-history.webp',
    pos: '32% 48%',
    word: 'MoneyWonder',
    title: { zh: '少年财商启蒙馆', en: 'MoneyWonder' },
    blurb: {
      zh: '41 篇文章、8 个财商专题和 5 个互动工具，讲清钱从哪里来、怎样花、怎样存、怎样做选择。',
      en: '41 articles, 8 money topics and 5 interactive tools: where money comes from, how to spend and save.'
    },
    meta: { zh: '41 篇文章 · 5 个工具', en: '41 articles · 5 tools' }
  },
  {
    slug: 'mechawonder',
    accent: 'mecha',
    art: '/assets/img/illustrations/theme-inventions.webp',
    pos: 'center 45%',
    word: 'MechaWonder',
    title: { zh: '机械奇妙屋', en: 'MechaWonder' },
    blurb: {
      zh: '34 篇机械深读、12 件机械图鉴和 5 个模拟器，把齿轮、杠杆、滑轮和机器人一次讲明白。',
      en: '34 deep reads, 12 machine field guides and 5 simulators for gears, levers, pulleys and robots.'
    },
    meta: { zh: '34 篇深读 · 5 个模拟器', en: '34 deep reads · 5 simulators' }
  },
  {
    slug: 'mathwonder',
    accent: 'math',
    art: '/assets/img/illustrations/theme-math.webp',
    pos: 'center 45%',
    word: 'MathWonder',
    title: { zh: '数学奇想岛', en: 'MathWonder' },
    blurb: {
      zh: '45 篇原创文章、6 大数学专题、5 个小游戏和 4 个可视化实验。不刷题，只想数学的魔法。',
      en: '45 original articles, 6 topics, 5 games and 4 visual labs. No drills — just the magic of math.'
    },
    meta: { zh: '45 篇文章 · 5 个小游戏', en: '45 articles · 5 games' }
  },
  {
    slug: 'wonderpedia',
    accent: 'pedia',
    art: '/assets/img/illustrations/theme-thinking.webp',
    pos: 'center 40%',
    word: 'Wonderpedia',
    title: { zh: '奇妙知识百科', en: 'Wonderpedia' },
    blurb: {
      zh: '36 篇有正文深度的百科、8 大知识分类和 40 道趣味问答，陪孩子建立自己的世界图景。',
      en: '36 in-depth encyclopedia entries, 8 categories and 40 quizzes to help children map the world.'
    },
    meta: { zh: '36 篇百科 · 8 大分类', en: '36 entries · 8 categories' }
  }
];

export const wonderCopy = {
  zh: {
    eyebrow: '奇幻探索馆 · WONDER SERIES',
    title: '七座可以走进去的小小博物馆',
    intro: '知识不只停在文章里。我们把宇宙、实验、身体、金钱、机械、数学和百科，各做成一个可以慢慢逛的独立小站。'
  },
  en: {
    eyebrow: 'THE WONDER SERIES',
    title: 'Seven little museums you can walk into',
    intro: 'Knowledge does not stop at an article. We turned space, experiments, the body, money, machines, maths and the encyclopedia into seven independent places to explore.'
  }
};

export const seriesCopy = {
  zh: {
    eyebrow: '更多故事 · MORE STORIES',
    title: '故事，还在慢慢长大',
    intro: '除了知鹿的原创故事，还有两个长期连载的小小世界：于佳宜从幼儿园到六年级的成长日记，以及 120 篇掌心童话。',
    joyeMeta: '18 册成长日记',
    palmMeta: '120 篇原创童话',
    joyeCta: '进入成长日记',
    palmCta: '去掌心童话'
  },
  en: {
    eyebrow: 'MORE STORIES',
    title: 'Stories that keep growing',
    intro: 'Beyond Zideer originals, two long-running little worlds: Joye’s diary from kindergarten to Grade 6, and 120 Palm Tales.',
    joyeMeta: '18 diary volumes',
    palmMeta: '120 original tales',
    joyeCta: 'Enter the diary',
    palmCta: 'Visit Palm Tales'
  }
};

export const dadLetter = {
  zh: {
    eyebrow: '写给佳宜 · A NOTE FROM DAD',
    title: '爸爸的话',
    art: '/assets/img/series/joye-dad.webp',
    alt: '佳宜爸爸的画像：穿浅蓝色卫衣、手里拿着一本笔记本的年轻父亲',
    caption: '佳宜爸爸',
    paragraphs: [
      '写这套日记的时候，我常常想起她第一天上幼儿园的样子：书包比人还大，站在门口回头看了我一眼，才肯往里走。',
      '后来她学会了自己系鞋带、自己交朋友，也学会了在难过的时候说“我想抱一下”。我才明白，长大不是孩子一个人的事——我们也在跟着她，重新学一遍怎么做大人。',
      '这些故事里，有很多普通的早晨、普通的晚饭、普通的晚安。可正是这些普通，拼成了一个孩子全部的童年。',
      '如果有一天她长大了，翻开这些字，我希望她能看见：爸爸一直在，笨拙地、认真地、很爱很爱她。'
    ],
    sign: '佳宜爸爸',
    signEn: "Joye's dad"
  },
  en: {
    eyebrow: 'A NOTE FROM DAD',
    title: 'From Dad',
    art: '/assets/img/series/joye-dad.webp',
    alt: 'Portrait of Joye’s dad, a young father in a light blue hoodie holding a notebook',
    caption: "Joye's dad",
    paragraphs: [
      'While writing this diary, I kept thinking of her first day at kindergarten: a backpack almost as big as she was, and one look back at me before she would step inside.',
      'Later she learned to tie her own shoes, to make her own friends, and to say “I need a hug” when she was sad. Only then did I understand that growing up is not a child’s job alone — we learn how to be grown-ups all over again, alongside her.',
      'These stories hold so many ordinary mornings, ordinary dinners, ordinary goodnights. But it is exactly those ordinary days that make up the whole of a childhood.',
      'One day, when she is grown and opens these pages, I hope she will see this: Dad was always there — clumsily, earnestly, and with so much love.'
    ],
    sign: "Joye's dad",
    signEn: '佳宜爸爸'
  }
};

export const joyePage = {
  zh: {
    metaTitle: '于佳宜的成长日记：从幼儿园到六年级的连载成长故事',
    metaDesc: '于佳宜的成长日记是一套原创中文儿童成长故事连载，从幼儿园小班 K1-S1 到六年级下学期 G6-S2，共 18 册。已上线 4 册，其余学期的访问地址已经预留。',
    eyebrow: '连载故事 · SERIAL STORY',
    title: '于佳宜的成长日记',
    english: "Joye's Little Big World",
    lead: '一个普通女孩不普通的成长。从幼儿园小班到六年级，于佳宜用一篇篇小日记，记下名字、朋友、教室、四季，还有那些第一次。',
    note: '原创中文故事 · 亲子共读 · 长期连载',
    stats: [['18', '册规划'], ['4', '册已上线'], ['630', '篇长期计划']],
    startCta: '从第一册开始',
    volumesCta: '查看全部 18 册',
    volumesEyebrow: '全部册目 · 18 VOLUMES',
    volumesTitle: '一本一本，慢慢长大',
    volumesIntro: '按学期排列。已上线的册目可以直接阅读；尚未完成的学期，访问地址已经预留。',
    stageKindergarten: '幼儿园 · K1–K3',
    stagePrimary: '小学 · G1–G6',
    available: '已上线',
    soon: '筹备中',
    soonNote: '内容正在创作中，地址已预留。',
    readCta: '开始阅读',
    addressLabel: '访问地址',
    footerNote: '已上线册目均为 35 篇完整故事；长期计划共 18 册、630 篇。',
    palmEyebrow: '系列童话 · PALM TALES',
    palmTitle: '掌心童话',
    palmLead: '把世界缩小一点，把想象放大一点。',
    palmText: '120 篇原创中文小童话，分为森林、动物、天空、日常、成长、海洋、四季、想象、节日与情绪十辑。适合 5–9 岁孩子，也适合亲子共读。',
    palmCta: '去掌心童话',
    palmNote: '120 篇 · 十辑 · 5–9 岁'
  },
  en: {
    metaTitle: "Joye's Little Big World: A Serial Story from Kindergarten to Grade 6",
    metaDesc: "Joye's Little Big World is an original Chinese children's diary series, from K1-S1 in kindergarten to G6-S2 in Grade 6 — 18 volumes planned, 4 published, with addresses reserved for the rest.",
    eyebrow: 'SERIAL STORY',
    title: "Joye's Little Big World",
    english: '于佳宜的成长日记',
    lead: 'One ordinary girl’s extraordinary growing up. From nursery to Grade 6, Joye’s diary keeps the names, friends, classrooms, seasons and firsts.',
    note: 'Original Chinese stories · Family reading · Long-running series',
    stats: [['18', 'volumes planned'], ['4', 'published'], ['630', 'stories planned']],
    startCta: 'Start with volume one',
    volumesCta: 'See all 18 volumes',
    volumesEyebrow: 'ALL VOLUMES',
    volumesTitle: 'Growing up, one semester at a time',
    volumesIntro: 'Arranged by semester. Published volumes can be read now; addresses for the rest are already reserved.',
    stageKindergarten: 'Kindergarten · K1–K3',
    stagePrimary: 'Primary school · G1–G6',
    available: 'Published',
    soon: 'In progress',
    soonNote: 'The stories are being written. The address is reserved.',
    readCta: 'Read now',
    addressLabel: 'Address',
    footerNote: 'Each published volume contains 35 complete stories; the full plan is 18 volumes and 630 stories.',
    palmEyebrow: 'STORY COLLECTION · PALM TALES',
    palmTitle: 'Palm Tales',
    palmLead: 'Shrink the world a little; enlarge the imagination.',
    palmText: '120 original Chinese fairy tales in ten collections: forest, animals, sky, everyday life, growing up, ocean, seasons, imagination, festivals and feelings. For ages 5–9 and family reading.',
    palmCta: 'Visit Palm Tales',
    palmNote: '120 tales · 10 collections · Ages 5–9'
  }
};

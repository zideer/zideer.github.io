export const site = {
  origin: 'https://zideer.github.io',
  copyright: '© 2026 Zideer. All rights reserved.',
  ogImage: '/assets/img/og-cover.jpg'
};

export const langs = ['zh', 'en'];

export const ui = {
  zh: {
    htmlLang: 'zh-CN',
    localeLabel: '中文',
    otherLabel: 'English',
    otherHref: 'en',
    skip: '跳到主要内容',
    brandHome: '知鹿 Zideer 首页',
    nav: { home: '首页', explore: '科普探索', stories: '知鹿故事', about: '关于知鹿' },
    navAria: '主导航',
    menuOpen: '打开菜单',
    menuClose: '关闭菜单',
    langSwitch: '切换语言',
    langCurrent: '当前语言',
    minRead: (n) => `${n} 分钟阅读`,
    age: '适合 6–12 岁',
    categoryScience: '科普探索',
    categoryStory: '知鹿故事',
    categoryCuriosity: '今日好奇',
    editorial: '知鹿编辑部',
    readArticle: '阅读全文',
    readStory: '读故事',
    exploreCta: '开始探索',
    aboutCta: '认识知鹿',
    comingSoon: '即将探索',
    comingSoonNote: '内容正在打磨中',
    available: '已上线',
    firstRead: '从这一篇开始',
    breadcrumb: '当前位置',
    goals: '读完这篇文章，你会……',
    diagram: '图解',
    misconceptions: '常见误区',
    myth: '误区',
    truth: '其实是',
    takeaways: '知识总结',
    quiz: '理解小测',
    quizIntro: '选一个答案，马上看看解释。答错也没关系——错误是最好的开始。',
    quizCorrect: '答对了！',
    quizWrong: '再想想看。',
    quizExplanation: '解析',
    quizLocked: '这道题已完成',
    extension: '延伸探索',
    sources: '资料来源',
    sourcesNote: '知鹿的内容参考了以下可信来源，并用适合孩子理解的方式重新讲述。科学模型和类比都经过简化。',
    storyKnowledge: '故事里的知识',
    thinkAbout: '想一想',
    originalStory: '知鹿原创故事',
    featuredStory: '推荐故事',
    moreStories: '更多故事',
    curiosityGuess: '先猜一猜',
    curiosityReveal: '看看答案',
    funFact: '有趣的事实',
    activity: '动手试试',
    activitySafety: '安全提示',
    related: '继续探索',
    backTo: '返回',
    overview: '本文内容',
    dailyTitle: '今日好奇',
    dailyIntro: '每天一个问题',
    allQuestions: '全部好奇问题',
    todayLabel: '今天的问题',
    langNote: '本文提供中文与英文两个版本，内容要点一致，表达方式各自自然。',
    footerTagline: '让好奇心带路，让知识伴成长。',
    footerExplore: '探索',
    footerBrand: '关于',
    privacy: '隐私说明',
    externalNote: '外部链接将在新窗口打开。',
    ageNote: '所有内容面向 6–12 岁儿童及其家长、教师。',
    notFoundTitle: '这条路还没有被探索过',
    notFoundText: '页面可能搬去了别处，或者地址里藏着一个小小的拼写错误。回到首页，或者去探索别的方向吧。',
    notFoundHome: '回到首页',
    notFoundExplore: '去探索',
    notFoundCode: '404 · 未找到页面',
    sourceLinkNote: '在新窗口打开来源',
    pageLabel: '第 {n} 页'
  },
  en: {
    htmlLang: 'en',
    localeLabel: 'English',
    otherLabel: '中文',
    otherHref: '',
    skip: 'Skip to main content',
    brandHome: 'Zideer home',
    nav: { home: 'Home', explore: 'Explore', stories: 'Stories', about: 'About' },
    navAria: 'Main navigation',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    langSwitch: 'Switch language',
    langCurrent: 'Current language',
    minRead: (n) => `${n} min read`,
    age: 'Ages 6–12',
    categoryScience: 'Science',
    categoryStory: 'Stories',
    categoryCuriosity: 'Daily Curiosity',
    editorial: 'Zideer Editorial',
    readArticle: 'Read the story',
    readStory: 'Read the story',
    exploreCta: 'Explore',
    aboutCta: 'Meet Zideer',
    comingSoon: 'Coming soon',
    comingSoonNote: 'In the works',
    available: 'Available now',
    firstRead: 'Start here',
    breadcrumb: 'You are here',
    goals: 'By the end, you will…',
    diagram: 'Diagram',
    misconceptions: 'Common mix-ups',
    myth: 'Myth',
    truth: 'Actually',
    takeaways: 'Key ideas',
    quiz: 'Quick quiz',
    quizIntro: 'Pick an answer to see the explanation. A wrong guess is a good place to start.',
    quizCorrect: 'That’s right!',
    quizWrong: 'Not quite — think again.',
    quizExplanation: 'Why',
    quizLocked: 'Question answered',
    extension: 'Keep wondering',
    sources: 'Sources',
    sourcesNote: 'Zideer draws on the trusted sources below, then retells the ideas for young readers. Models and analogies are simplified.',
    storyKnowledge: 'The science inside the story',
    thinkAbout: 'Think about it',
    originalStory: 'An original Zideer story',
    featuredStory: 'Featured story',
    moreStories: 'More stories',
    curiosityGuess: 'Take a guess',
    curiosityReveal: 'Reveal the idea',
    funFact: 'Fun fact',
    activity: 'Try it',
    activitySafety: 'Safety note',
    related: 'Keep exploring',
    backTo: 'Back to',
    overview: 'On this page',
    dailyTitle: 'Daily Curiosity',
    dailyIntro: 'One question a day',
    allQuestions: 'All curiosity questions',
    todayLabel: 'Today’s question',
    langNote: 'This article is available in Chinese and English. The ideas are the same; the telling is natural in each language.',
    footerTagline: 'Let Curiosity Lead, Let Knowledge Grow.',
    footerExplore: 'Explore',
    footerBrand: 'Zideer',
    privacy: 'Privacy',
    externalNote: 'External links open in a new window.',
    ageNote: 'Made for curious kids aged 6–12, their grown-ups and teachers.',
    notFoundTitle: 'This path hasn’t been explored yet',
    notFoundText: 'The page may have moved, or there is a tiny typo in the address. Head home, or pick another direction to explore.',
    notFoundHome: 'Back home',
    notFoundExplore: 'Go exploring',
    notFoundCode: '404 · Page not found',
    sourceLinkNote: 'Opens the source in a new window',
    pageLabel: 'Page {n}'
  }
};

export const home = {
  zh: {
    metaTitle: '知鹿 Zideer｜让好奇心带路，让知识伴成长',
    metaDesc: '知鹿 Zideer 是面向 6–12 岁儿童的科普与故事品牌。用问题、图解、原创故事和每日好奇，把科学讲清楚；中英双语，无广告，不收集儿童个人信息。',
    helloTitle: '嗨，小小探索家！',
    helloText: '欢迎来到知鹿，一起把世界问个明白。',
    eyebrow: '儿童科普与故事品牌 · FOR CURIOUS KIDS',
    title: '让<span class="hl hl-orange">好奇心</span>带路，<br>让<span class="hl hl-blue">知识</span>伴成长。',
    subtitle: '在知鹿，和孩子一起探索科学的奥秘，阅读精彩的故事，发现世界的无限可能。',
    ctaExplore: '开始探索',
    ctaAbout: '认识知鹿',
    notes: ['中英双语', '无需注册', '免费阅读'],
    bubble: '每一个大发现，都从一个小问题开始。',
    ticker: [
      ['提出问题', 'Ask'],
      ['探索原理', 'Wonder'],
      ['讲清知识', 'Understand'],
      ['鼓励思考', 'Think']
    ],
    exploreEyebrow: '探索世界 · EXPLORE THE WORLD',
    exploreTitle: '七个方向，一片好奇心的天空',
    exploreIntro: '从身边的科学到遥远的星系，从自然生命到逻辑思维——每个主题，都从一个真正有趣的问题开始。',
    storiesEyebrow: '知鹿故事 · STORIES',
    storiesTitle: '故事，是知识的另一种打开方式',
    storiesIntro: '科学不只藏在公式里，也藏在月光、彩虹、种子和旅途中。我们为孩子写下有想象力的原创故事，让知识被记住，也让心被照亮。',
    curiosityEyebrow: '今日好奇 · DAILY CURIOSITY',
    curiosityTitle: '今天，你有什么想问的？',
    curiosityIntro: '每天一个问题，先猜一猜，再一起找答案。好奇心不需要标准开场，它只需要被认真对待。',
    guessNote: '先别急着看答案——猜一猜，再往下读。',
    whyEyebrow: '为什么是知鹿 · WHY ZIDEER',
    whyTitle: '把好奇心，当作一生的礼物',
    whyIntro: '我们不急着把孩子送到答案面前。我们更想陪他们走完那段“咦，为什么？”的路。',
    why: [
      { n: '01', title: '好奇心第一', en: 'Curiosity First', text: '每个知识点都从孩子会问的问题开始，而不是从定义开始。' },
      { n: '02', title: '在故事中学习', en: 'Learn Through Stories', text: '故事给知识一个情境，让抽象的原理变成可以想象、可以感受的经历。' },
      { n: '03', title: '把科学讲清楚', en: 'Science Made Clear', text: '用准确的来源、清楚的图解和生活里的例子，解释“为什么”，而不只是“是什么”。' },
      { n: '04', title: '不止于答案', en: 'Think Beyond Answers', text: '每一篇内容都留下新的问题。比记住答案更重要的，是继续追问的勇气。' }
    ],
    closingEyebrow: '从哪里开始？',
    closingTitle: '从今天的一个问题开始。',
    closingText: '读一个故事，或者解开一个科学谜题。好奇心没有固定的路线，跟着它走就好。',
    closingStory: '读一个故事',
    closingExplore: '探索科学',
    chips: ['原创双语内容', '可信来源', '无广告 · 不收集儿童个人信息']
  },
  en: {
    metaTitle: 'Zideer | Let Curiosity Lead, Let Knowledge Grow',
    metaDesc: 'Zideer is a bilingual science and story brand for curious kids aged 6–12. Questions, diagrams, original stories and daily curiosity — no ads, no personal data from children.',
    helloTitle: 'Hi, little explorer!',
    helloText: 'Welcome to Zideer. Let\'s ask the world together.',
    eyebrow: 'A KNOWLEDGE & STORY BRAND FOR CURIOUS KIDS',
    title: 'Let <span class="hl hl-orange">Curiosity</span> Lead,<br>Let <span class="hl hl-blue">Knowledge</span> Grow.',
    subtitle: 'Explore the wonders of science, discover inspiring stories, and grow through the joy of learning — together with Zideer.',
    ctaExplore: 'Explore',
    ctaAbout: 'Meet Zideer',
    notes: ['Bilingual', 'No sign-up', 'Free to read'],
    bubble: 'Every big discovery starts with a small question.',
    ticker: [
      ['Ask', '提出问题'],
      ['Wonder', '探索原理'],
      ['Understand', '讲清知识'],
      ['Think', '鼓励思考']
    ],
    exploreEyebrow: 'EXPLORE THE WORLD',
    exploreTitle: 'Seven directions, one sky full of curiosity',
    exploreIntro: 'From the science in your kitchen to the far edges of space, from living things to logical thinking — every theme begins with a genuinely good question.',
    storiesEyebrow: 'ZIDEER STORIES',
    storiesTitle: 'Stories are another doorway into knowledge',
    storiesIntro: 'Science lives not only in formulas, but in moonlight, rainbows, seeds and journeys. We write original stories that make ideas memorable — and hearts a little brighter.',
    curiosityEyebrow: 'DAILY CURIOSITY',
    curiosityTitle: 'What would you like to ask today?',
    curiosityIntro: 'One question a day. Take a guess, then find out together. Curiosity doesn’t need a perfect opening line — it just needs to be taken seriously.',
    guessNote: 'Don’t rush to the answer — make a guess first, then read on.',
    whyEyebrow: 'WHY ZIDEER',
    whyTitle: 'Curiosity is a gift for life',
    whyIntro: 'We’re in no hurry to push children toward answers. We’d rather walk with them along the “wait — why?” part.',
    why: [
      { n: '01', title: 'Curiosity First', en: '好奇心第一', text: 'Every idea begins with a question a child might actually ask — not with a definition.' },
      { n: '02', title: 'Learn Through Stories', en: '在故事中学习', text: 'Stories give knowledge a setting, turning abstract ideas into something you can picture and feel.' },
      { n: '03', title: 'Science Made Clear', en: '把科学讲清楚', text: 'Accurate sources, clear diagrams and everyday examples explain the “why”, not just the “what”.' },
      { n: '04', title: 'Think Beyond Answers', en: '不止于答案', text: 'Every piece ends with a new question. The courage to keep asking matters more than remembering the answer.' }
    ],
    closingEyebrow: 'WHERE TO START?',
    closingTitle: 'Start with one question today.',
    closingText: 'Read a story, or solve a small science mystery. Curiosity has no fixed route — just follow it.',
    closingStory: 'Read a story',
    closingExplore: 'Explore science',
    chips: ['Original bilingual content', 'Trusted sources', 'No ads · No personal data from kids']
  }
};

export const explorePage = {
  zh: {
    title: '科普探索',
    eyebrow: 'EXPLORE · 科普探索',
    lead: '我们把科学拆成一个个好问题：先看见现象，再问为什么，然后用图解和例子把原理讲清楚。这里没有需要背诵的术语，只有值得弄明白的世界。',
    metaTitle: '科普探索：科学、宇宙、自然与思维｜知鹿 Zideer',
    metaDesc: '从影子、月亮、树木到蜂巢和电灯，知鹿用问题、图解和生活例子，把科学原理讲清楚。适合 6–12 岁儿童的中英双语科普。',
    themesTitle: '选择一个好奇的方向',
    themesIntro: '每个主题都从一篇完整的科普开始，并会持续更新。还没有内容的方向，我们诚实地标为“即将探索”。',
    liveTitle: '现在就可以读',
    liveIntro: '五篇完整科普，每篇都包含学习目标、原理、图解、误区、小测和延伸问题。',
    methodEyebrow: '我们怎样讲清楚一个知识',
    methodTitle: '不是“百科词条”，而是一段完整的思考',
    methodIntro: '每一篇知鹿科普都遵循同一个结构，让孩子不仅知道答案，还理解答案是怎样来的。',
    method: [
      ['一个好问题', '从一个孩子真的会问、也值得追问的问题开始。'],
      ['学习目标', '先告诉读者这趟探索会收获什么。'],
      ['原理与机制', '解释“为什么会这样”，而不是只给结论。'],
      ['生活里的例子', '把抽象的原理放回孩子熟悉的世界。'],
      ['图解', '用图把关系画出来，帮大脑建立模型。'],
      ['常见误区', '正面拆解容易混淆的说法。'],
      ['理解小测', '用带解析的问题检查是否真的理解了。'],
      ['延伸问题', '让好奇心继续往前走。']
    ],
    methodNote: '所有科学内容均参考可信来源，并对简化模型说明其局限。知鹿不编造数据、专家观点或实验结果。',
    ctaTitle: '读累了原理，就去故事里走一走。',
    ctaText: '知识可以用很多种方式抵达。故事，是其中最温柔的一种。',
    cta: '去知鹿故事'
  },
  en: {
    title: 'Explore',
    eyebrow: 'EXPLORE',
    lead: 'We break science into good questions: notice the phenomenon, ask why, then make the mechanism clear with diagrams and everyday examples. No terms to memorize — just a world worth understanding.',
    metaTitle: 'Explore Science, Space, Nature & Thinking | Zideer',
    metaDesc: 'From shadows and moon phases to trees, honeycombs and electric circuits, Zideer explains the “why” with diagrams, examples and quizzes. Bilingual science for ages 6–12.',
    themesTitle: 'Choose a direction for your curiosity',
    themesIntro: 'Each theme starts with one complete explainer and will keep growing. Where nothing is published yet, we say so plainly: coming soon.',
    liveTitle: 'Read right now',
    liveIntro: 'Five complete explainers, each with learning goals, mechanisms, diagrams, misconceptions, a quiz and questions to keep wondering.',
    methodEyebrow: 'HOW WE EXPLAIN',
    methodTitle: 'Not a dictionary entry — a complete piece of thinking',
    methodIntro: 'Every Zideer explainer follows the same structure, so readers don’t just collect answers — they see how an answer is built.',
    method: [
      ['A good question', 'Start with something a child would really ask — and that deserves a real answer.'],
      ['Learning goals', 'Say up front what the journey will give you.'],
      ['Mechanism', 'Explain why it happens, not only what happens.'],
      ['Everyday examples', 'Bring abstract ideas back into a child’s familiar world.'],
      ['Diagrams', 'Draw the relationships so the mind can build a model.'],
      ['Common mix-ups', 'Meet the tempting wrong ideas head-on.'],
      ['A quick quiz', 'Check real understanding with explained answers.'],
      ['More questions', 'Let curiosity keep walking.']
    ],
    methodNote: 'All science content draws on trusted sources, and simplified models are labelled as such. Zideer does not invent data, expert quotes or experiment results.',
    ctaTitle: 'When the diagrams rest, wander into a story.',
    ctaText: 'Knowledge can arrive in many ways. A story is the gentlest of them.',
    cta: 'Visit Zideer Stories'
  }
};

export const storiesPage = {
  zh: {
    title: '知鹿故事',
    eyebrow: 'STORIES · 知鹿故事',
    lead: '故事是我们理解世界的方式。月光下的陪伴、雨后消失的彩虹、一粒种子的远行——这些原创故事把科学、想象和成长放在同一段旅程里。',
    metaTitle: '知鹿故事：原创儿童科普故事与成长故事｜Zideer',
    metaDesc: '阅读知鹿原创儿童故事：月亮、彩虹、种子、银河与时间。中英双语，适合 6–12 岁亲子共读或独立阅读。',
    note: '所有故事均为知鹿原创。故事中的科学事实经过核对；想象与梦境的段落，会在故事后的“故事里的知识”中说明。',
    featured: '推荐故事',
    all: '全部故事',
    allIntro: '五个完全不同的世界，同一种好奇心。',
    sideNote: '所有故事均为知鹿原创，科学事实经过核对。',
    writingTitle: '我们怎样写故事',
    writingText: '先找到孩子会好奇的现象，再让角色带着问题出发。科学不是贴在故事上的标签，而是推动情节的一部分。故事结束后，我们会把其中的知识单独讲清楚，也留下几个可以和孩子一起讨论的问题。',
    values: ['原创故事', '中英双语', '科学注脚', '亲子共读'],
    ctaTitle: '听完故事，再去看看真实的科学。',
    ctaText: '故事里的好奇，可以带回现实世界继续追问。',
    cta: '去科普探索'
  },
  en: {
    title: 'Stories',
    eyebrow: 'STORIES',
    lead: 'Stories are how we make sense of the world. Moonlight that follows you home, a rainbow that slips away, a seed setting out on a journey — original tales that carry science, imagination and growing up in the same small suitcase.',
    metaTitle: 'Original Stories for Curious Kids | Zideer',
    metaDesc: 'Read original Zideer stories about the Moon, rainbows, seeds, the Milky Way and time. Bilingual, for ages 6–12 — read together or alone.',
    note: 'All stories are original Zideer work. Scientific facts are checked; imaginary and dreamlike passages are explained in “The science inside the story” after each tale.',
    featured: 'Featured story',
    all: 'All stories',
    allIntro: 'Five different worlds, the same curiosity.',
    sideNote: 'All stories are original Zideer work, with the science checked.',
    writingTitle: 'How we write',
    writingText: 'We start with something a child might wonder about, then let a character carry the question. Science isn’t a label stuck onto the story; it helps move the plot. Afterwards, we explain the ideas on their own and leave a few questions for families to talk about.',
    values: ['Original', 'Bilingual', 'Science notes', 'Family reading'],
    ctaTitle: 'After the story, visit the science behind it.',
    ctaText: 'Curiosity from a story can walk back out into the real world.',
    cta: 'Explore science'
  }
};

export const aboutPage = {
  zh: {
    title: '关于知鹿',
    eyebrow: 'ABOUT ZIDEER · 关于知鹿',
    metaTitle: '关于知鹿：让好奇心带路，让知识伴成长｜Zideer',
    metaDesc: '知鹿 Zideer 是一个面向 6–12 岁儿童的科普与故事品牌。了解我们的内容理念、创作方法，以及对儿童隐私与内容质量的承诺。',
    lead: '一个为孩子而生的知识与故事品牌。我们相信，好奇心不是需要被填满的空洞，而是需要被照亮的火苗。',
    nameTitle: '为什么叫“知鹿”',
    nameText: [
      '“知”是知识，也是想知道；“鹿”是一种温柔、机敏、总在向前走的动物。合在一起，是知鹿：一只带着好奇心出发的小鹿。',
      '英文名 Zideer 由“知”的拼音 Zi 和 deer 组合而成。它不是把两个词硬拼在一起，而是一个愿望：知识可以像小鹿一样，轻快、自然地走进孩子的世界。',
      '鹿角向上生长，像不断伸出的问题；学士帽代表学习，手里的书代表故事。这些不是装饰，而是我们理解学习的方式：一边走，一边问，一边读。'
    ],
    mascotTitle: '认识我们的领路鹿',
    mascotText: [
      '橙棕色的小鹿戴着蓝色学士帽，抱着一本打开的书，脚下是一弯金色的月亮。它不是在等你给出标准答案，而是在邀请你一起出发。',
      '在知鹿，小鹿不是老师，也不是吉祥物式的装饰。它是同行者：会停下来观察一只虫子，会为一道彩虹跑过山坡，也会在夜里抬头，问一句“为什么”。'
    ],
    valuesTitle: '我们相信的四件事',
    values: [
      { title: '好奇心是学习的起点', text: '真正的问题比漂亮的答案更珍贵。我们从孩子会问的地方开始。' },
      { title: '故事让知识更容易理解', text: '情境、人物和情节，会给抽象的知识一个可以落脚的地方。' },
      { title: '准确，是给孩子的尊重', text: '我们参考可信来源，讲清原理，也坦白简化模型的边界。' },
      { title: '思考比记忆走得更远', text: '我们希望孩子带走的不只是一个答案，还有继续追问的习惯。' }
    ],
    methodTitle: '一篇内容是怎样做出来的',
    method: [
      ['从一个问题开始', '先收集孩子真实的好奇，再选择一个值得展开、可以讲清楚的问题。'],
      ['查可信的资料', '优先使用教材、大学、科研机构、博物馆与政府机构的信息，交叉核对关键事实。'],
      ['用孩子能懂的方式重讲', '写故事、画图解、找生活里的例子，把机制一层层拆开。'],
      ['检查清晰与安全', '确认语言难度、事实表述、实验安全与情绪尺度，再标出延伸问题与来源。']
    ],
    grownupsTitle: '给家长和老师',
    grownupsText: [
      '知鹿不需要注册，没有广告，也不收集儿童的个人信息。你可以放心地把页面交给孩子，或者和他们一起读。',
      '我们建议先让孩子猜一猜，再一起看解释。答错的时候，正是讨论开始的时候。涉及动手实验的内容，请由成人陪同，并遵守页面中的安全提示。',
      '知鹿的内容适合作为课堂补充、家庭共读和自主阅读的材料，但不能替代系统的学校教育，也不构成医疗、心理或安全建议。'
    ],
    languageTitle: '两种语言，同一个好奇心',
    languageText: '中文版和英文版不是逐字翻译，而是为各自读者重新讲述：核心知识、学习目标和故事内容保持一致，表达方式则尽量自然。孩子可以在两种语言之间来回走，把同一个世界认识两遍。',
    feedbackTitle: '和我们说说话',
    feedbackText: '我们不设公开的儿童评论区，也暂不开放反馈表单。若你通过认识知鹿的渠道发现事实错误或表达不清，欢迎由成人转达给编辑部。请不要发送孩子的姓名、学校、电话或住址。',
    quote: '答案会过时，问题会生长。',
    quoteEn: 'Answers can age. Questions keep growing.'
  },
  en: {
    title: 'About',
    eyebrow: 'ABOUT ZIDEER',
    metaTitle: 'About Zideer: Let Curiosity Lead, Let Knowledge Grow',
    metaDesc: 'Zideer is a science and story brand for curious kids aged 6–12. Learn about our ideas, how we make content, and our promises on child privacy and accuracy.',
    lead: 'A knowledge and story brand made for children. We believe curiosity is not an empty space to be filled, but a small flame that needs light.',
    nameTitle: 'Why “Zideer”?',
    nameText: [
      'In Chinese, we are 知鹿 (Zhī Lù): 知 means knowledge — and also “to want to know”; 鹿 means deer, a gentle, alert animal that is always walking forward. Together: a little deer setting out with curiosity.',
      'The English name joins Zi, the sound of 知, with deer. It is not just a word puzzle. It is a wish: that knowledge might enter a child’s world as lightly and naturally as a deer stepping through a forest.',
      'Antlers reach upward like new questions. The graduation cap stands for learning; the open book, for stories. These are not decorations but our idea of how learning works: walk, ask, read — and keep going.'
    ],
    mascotTitle: 'Meet the deer who leads the way',
    mascotText: [
      'An orange-brown deer in a blue graduation cap, holding an open book, standing on a golden crescent moon. It is not waiting for you to give the right answer. It is inviting you to set off.',
      'At Zideer, the deer is not a teacher, and not a mascot added for decoration. It is a companion: the kind that stops to watch a beetle, runs over a hill for a rainbow, and looks up at night to ask “why?”'
    ],
    valuesTitle: 'Four things we believe',
    values: [
      { title: 'Curiosity is where learning starts', text: 'A real question is more precious than a polished answer. We begin where children actually wonder.' },
      { title: 'Stories make knowledge easier to hold', text: 'A setting, a character and a plot give abstract ideas somewhere to land.' },
      { title: 'Accuracy is a form of respect', text: 'We use trusted sources, explain mechanisms, and admit where a simplified model ends.' },
      { title: 'Thinking travels further than memory', text: 'We hope readers leave with more than an answer — with the habit of asking the next question.' }
    ],
    methodTitle: 'How a piece is made',
    method: [
      ['Start with a question', 'Gather things children genuinely wonder about, then choose one worth unfolding and possible to explain clearly.'],
      ['Check trusted sources', 'We prefer textbooks, universities, research institutions, museums and government agencies, and cross-check key facts.'],
      ['Retell it for young readers', 'Write a story, draw a diagram, find an everyday example — unpack the mechanism one layer at a time.'],
      ['Check clarity and safety', 'Review language level, factual claims, experiment safety and emotional tone, then add sources and further questions.']
    ],
    grownupsTitle: 'For grown-ups and teachers',
    grownupsText: [
      'Zideer needs no account, carries no ads, and does not collect children’s personal information. You can hand a page to a child with confidence, or read it together.',
      'We suggest letting the child guess before reading the explanation. A wrong guess is usually where the best conversation begins. For hands-on activities, please stay with your child and follow the safety notes on the page.',
      'Zideer is designed as a supplement for classrooms, family reading and independent reading. It does not replace formal schooling, and it is not medical, psychological or safety advice.'
    ],
    languageTitle: 'Two languages, one curiosity',
    languageText: 'The Chinese and English versions are not word-for-word translations; each is written for its readers. Core ideas, learning goals and story content stay consistent, while the language tries to sound natural. Children can move between the two and meet the same world twice.',
    feedbackTitle: 'Talk to us',
    feedbackText: 'We do not host public children’s comments and are not opening a feedback form yet. If you notice a factual error or a confusing sentence, please ask an adult to pass the note to our editorial team through the channel where you found Zideer. Never send a child’s name, school, phone number or home address.',
    quote: 'Answers can age. Questions keep growing.',
    quoteEn: '答案会过时，问题会生长。'
  }
};

export const privacyPage = {
  zh: {
    title: '隐私说明',
    eyebrow: 'PRIVACY · 隐私说明',
    metaTitle: '隐私说明｜知鹿 Zideer',
    metaDesc: '知鹿如何对待访问者的隐私：不收集儿童个人信息，不设置账号、评论或广告追踪，仅使用浏览器本地存储保存语言偏好。',
    lead: '知鹿是给孩子的网站。我们把“少收集”作为默认设置，而不是事后补救。',
    updated: '最近更新：2026 年 12 月',
    sections: [
      {
        title: '我们是谁',
        blocks: [
          { p: '知鹿（Zideer）是一个面向儿童、家长和教师的科普与故事网站。本站是静态网站，不提供注册、登录、评论、私信或用户主页。' }
        ]
      },
      {
        title: '我们不收集什么',
        blocks: [
          { list: [
            '不要求孩子提交姓名、学校、电话、家庭住址或精确位置。',
            '不设置儿童账号、公开评论、排行榜或个人资料。',
            '不使用广告追踪、行为画像或第三方营销脚本。',
            '不使用统计分析的 Cookie 追踪单个访客。'
          ] }
        ]
      },
      {
        title: '我们在浏览器里保存什么',
        blocks: [
          { p: '为了记住你选择的语言，本站会在浏览器的 localStorage 中保存一个键值：zideer.lang（值为 zh 或 en）。它只保存在你的设备上，不会发送给我们，也不包含任何个人信息。清除浏览器数据即可删除它。' }
        ]
      },
      {
        title: '网站托管与日志',
        blocks: [
          { p: '本站是静态网站，由第三方托管服务提供网页分发。托管方可能会按照其隐私声明处理提供网页所必需的技术信息（例如 IP 地址、浏览器类型和请求时间）。知鹿不建立访客个人档案，也不主动读取或使用这些日志来识别个人。' }
        ]
      },
      {
        title: '外部链接',
        blocks: [
          { p: '页面中的“资料来源”链接会带你离开知鹿，前往 NASA、USGS 等外部网站。这些网站有自己的隐私规则，请在访问前自行了解。' }
        ]
      },
      {
        title: '儿童隐私',
        blocks: [
          { p: '我们不会故意向儿童索取个人信息。如果孩子想向我们反馈内容，请由家长或老师代为提交，并且不要在反馈中填写孩子的真实姓名、学校或联系方式。' }
        ]
      },
      {
        title: '说明更新',
        blocks: [
          { p: '如果本站的功能发生变化（例如增加新服务），我们会同步更新这份说明。涉及数据收集方式的重大变化，会在首页明确提示。' }
        ]
      }
    ]
  },
  en: {
    title: 'Privacy',
    eyebrow: 'PRIVACY',
    metaTitle: 'Privacy | Zideer',
    metaDesc: 'How Zideer treats visitor privacy: no children’s personal data, no accounts, comments or ad tracking. Only a local language preference is stored in the browser.',
    lead: 'Zideer is a site for children. Collecting less is our default, not an afterthought.',
    updated: 'Last updated: December 2026',
    sections: [
      {
        title: 'Who we are',
        blocks: [
          { p: 'Zideer is a science and story website for children, parents and teachers. This is a static site: there are no accounts, logins, comments, private messages or user profiles.' }
        ]
      },
      {
        title: 'What we do not collect',
        blocks: [
          { list: [
            'No names, schools, phone numbers, home addresses or precise locations from children.',
            'No children’s accounts, public comments, leaderboards or profiles.',
            'No advertising trackers, behavioural profiling or third-party marketing scripts.',
            'No analytics cookies that follow individual visitors.'
          ] }
        ]
      },
      {
        title: 'What your browser stores',
        blocks: [
          { p: 'To remember your language choice, this site stores one value in your browser’s localStorage: zideer.lang (zh or en). It stays on your device, is never sent to us, and contains no personal information. Clearing your browser data removes it.' }
        ]
      },
      {
        title: 'Hosting and logs',
        blocks: [
          { p: 'This is a static website delivered by a third-party hosting service. The host may process technical information needed to deliver web pages (such as IP address, browser type and request time) under its own privacy statement. Zideer does not build visitor profiles or use these logs to identify individuals.' }
        ]
      },
      {
        title: 'External links',
        blocks: [
          { p: '“Sources” links take you away from Zideer to outside sites such as NASA and USGS. Those sites have their own privacy rules; please take a look when you visit them.' }
        ]
      },
      {
        title: 'Children’s privacy',
        blocks: [
          { p: 'We do not knowingly ask children for personal information. If a child wants to send feedback, a parent or teacher should submit it on their behalf, without the child’s real name, school or contact details.' }
        ]
      },
      {
        title: 'Updates to this notice',
        blocks: [
          { p: 'If the site’s features change (for example, if a new service is added), we will update this notice. Any major change to how data is handled will be clearly announced on the home page.' }
        ]
      }
    ]
  }
};

export const notFound = {
  zh: {
    title: '页面没有找到',
    metaTitle: '页面没有找到｜知鹿 Zideer',
  },
  en: {
    title: 'Page not found',
    metaTitle: 'Page not found | Zideer',
  }
};

const term = (n) => (n === 1
  ? { zh: '上学期', en: 'Semester 1' }
  : { zh: '下学期', en: 'Semester 2' });

const vacationTerm = {
  summer: { zh: '暑假', en: 'Summer' },
  winter: { zh: '寒假', en: 'Winter' }
};

const stageName = {
  kindergarten: { zh: '幼儿园', en: 'Kindergarten' },
  primary: { zh: '小学', en: 'Primary school' },
  middle: { zh: '初中', en: 'Middle school' },
  high: { zh: '高中', en: 'High school' }
};

function volume({ code, slug, stage, gradeZh, gradeEn, semester, kind = 'term', age, title, summary, cover }) {
  const t = kind === 'term' ? term(semester) : vacationTerm[kind];
  return {
    code,
    slug,
    stage,
    available: true,
    grade: { zh: gradeZh, en: gradeEn },
    stageLabel: stageName[stage],
    term: t,
    age: age || null,
    title: title || { zh: `${gradeZh}${t.zh}`, en: `${gradeEn} · ${t.en}` },
    summary: summary || null,
    cover: cover || null,
    href: `/${slug}/`,
    address: `zideer.net/${slug}`
  };
}

export const joyeVolumes = [
  volume({
    code: 'K1-S1', slug: 'joye-k1s1', stage: 'kindergarten', gradeZh: '小班', gradeEn: 'Kindergarten 1', semester: 1,
    age: { zh: '3–4 岁', en: 'Ages 3–4' },
    title: { zh: '三岁，去上幼儿园', en: 'Three, Off to Kindergarten' },
    summary: {
      zh: '从入园准备到初雪：名字、小书包、午睡、新朋友、颜料，还有窗台上的一颗小豆子。',
      en: 'From getting ready for school to the first snow: names, a little backpack, nap time, new friends and a bean on the windowsill.'
    },
    cover: '/assets/img/series/joye-k1s1.webp'
  }),
  volume({
    code: 'K1-S2', slug: 'joye-k1s2', stage: 'kindergarten', gradeZh: '小班', gradeEn: 'Kindergarten 1', semester: 2,
    age: { zh: '3–4 岁', en: 'Ages 3–4' },
    title: { zh: '米老师来了，春天甜甜的', en: 'Ms. Mi Arrives, Spring Is Sweet' },
    summary: {
      zh: '新来的米老师、会跳舞的马尾辫、春天的种子、雨天探险，还有第一次露营和星星。',
      en: 'A new teacher, spring seeds, rainy-day adventures, a first camping trip and the stars.'
    },
    cover: '/assets/img/series/joye-k1s2.webp'
  }),
  volume({
    code: 'K1-SV', slug: 'joye-k1sv', stage: 'kindergarten', gradeZh: '小班', gradeEn: 'Kindergarten 1', kind: 'summer',
    age: { zh: '3–4 岁', en: 'Ages 3–4' },
    title: { zh: '暑假很长，蝉声很响', en: 'A Long Summer, Loud Cicadas' },
    summary: {
      zh: '米老师把一小包向日葵种子放进手心，妈妈带我坐慢火车去外婆家：井水、西瓜、萤火虫，还有一场把天空洗亮的雷雨。',
      en: 'A packet of sunflower seeds, a slow train to grandma’s, well-chilled watermelon, fireflies and a thunderstorm that washes the sky clean.'
    },
    cover: '/assets/img/series/joye-k1sv.webp'
  }),
  volume({
    code: 'K1-WV', slug: 'joye-k1wv', stage: 'kindergarten', gradeZh: '小班', gradeEn: 'Kindergarten 1', kind: 'winter',
    age: { zh: '3–4 岁', en: 'Ages 3–4' },
    title: { zh: '过年啦，兔子灯摇啊摇', en: 'New Year, the Bunny Lantern Sways' },
    summary: {
      zh: '三岁半的寒假：除夕的饺子、初一的红包、第一场雪、热闹的庙会，还有元宵夜那盏摇摇晃晃的兔子灯。',
      en: 'A first winter break: New Year dumplings, red envelopes, the first snow, a temple fair and a swaying bunny lantern on Lantern Night.'
    },
    cover: '/assets/img/series/joye-k1wv.webp'
  }),
  volume({
    code: 'K2-S1', slug: 'joye-k2s1', stage: 'kindergarten', gradeZh: '中班', gradeEn: 'Kindergarten 2', semester: 1,
    age: { zh: '4–5 岁', en: 'Ages 4–5' },
    title: { zh: '中班啦，柜子高一点点', en: 'A Higher Cabinet, a Bigger Me' },
    summary: {
      zh: '搬去二楼的新教室、家人的陪伴、轮滑、青花瓷、春节，还有远方的朋友。',
      en: 'A new classroom upstairs, family, roller skating, blue-and-white porcelain, Spring Festival and a friend far away.'
    },
    cover: '/assets/img/series/joye-k2s1.webp'
  }),
  volume({
    code: 'K2-S2', slug: 'joye-k2s2', stage: 'kindergarten', gradeZh: '中班', gradeEn: 'Kindergarten 2', semester: 2,
    age: { zh: '4–5 岁', en: 'Ages 4–5' },
    title: { zh: '豆豆来了，我掉一颗牙', en: 'Doudou Arrives, I Lose a Tooth' },
    summary: {
      zh: '小狗豆豆来了，蛋宝宝要照顾；春分立鸡蛋、谷雨种豆子；运动会上爸爸跑最后一棒——四岁半，先掉一颗牙。',
      en: 'A puppy named Doudou, egg babies to care for, eggs balanced at the spring equinox — Dad runs the last relay leg, and a first tooth comes out.'
    },
    cover: '/assets/img/series/joye-k2s2.webp'
  }),
  volume({
    code: 'K2-SV', slug: 'joye-k2sv', stage: 'kindergarten', gradeZh: '中班', gradeEn: 'Kindergarten 2', kind: 'summer',
    age: { zh: '4–5 岁', en: 'Ages 4–5' },
    title: { zh: '井里，泡着西瓜', en: 'A Watermelon in the Well' },
    summary: {
      zh: '蝉一叫，暑假就来了。米老师的小本子只记三样：看见的、听见的、想问的；外婆家的井边，冰着一个西瓜。',
      en: 'Summer arrives with the cicadas. Three things go in the little notebook: what I saw, what I heard, what I wonder — and a watermelon cools by the well.'
    },
    cover: '/assets/img/series/joye-k2sv.webp'
  }),
  volume({
    code: 'K2-WV', slug: 'joye-k2wv', stage: 'kindergarten', gradeZh: '中班', gradeEn: 'Kindergarten 2', kind: 'winter',
    age: { zh: '4–5 岁', en: 'Ages 4–5' },
    title: { zh: '小鱼灯，游啊游', en: 'The Little Fish Lantern Swims' },
    summary: {
      zh: '四岁半的寒假：妈妈柜台前的年、结着薄冰的湖、爷爷写的福字、灯会里的小鱼灯和一碗烫嘴的汤圆。',
      en: 'New Year at Mom’s shop counter, a thinly frozen lake, Grandpa’s fu character, a little fish lantern and a bowl of tangyuan too hot to rush.'
    },
    cover: '/assets/img/series/joye-k2wv.webp'
  }),
  volume({
    code: 'K3-S1', slug: 'joye-k3s1', stage: 'kindergarten', gradeZh: '大班', gradeEn: 'Kindergarten 3', semester: 1,
    age: { zh: '5–6 岁', en: 'Ages 5–6' },
    title: { zh: '三楼的风，吹过一棵小树', en: 'Wind on the Third Floor' },
    summary: {
      zh: '教室搬上三楼：第一次当升旗手、第一次演一棵树、第一次握话筒，也掉了人生第一颗牙。',
      en: 'The classroom moves up a floor: a first turn raising the flag, a first time playing a tree, a first microphone — and a first lost tooth.'
    },
    cover: '/assets/img/series/joye-k3s1.webp'
  }),
  volume({
    code: 'K3-S2', slug: 'joye-k3s2', stage: 'kindergarten', gradeZh: '大班', gradeEn: 'Kindergarten 3', semester: 2,
    age: { zh: '5–6 岁', en: 'Ages 5–6' },
    title: { zh: '珍珠和奶茶，数到毕业', en: 'Pearl and Milktea Count to Graduation' },
    summary: {
      zh: '两只小兔子来了，叫珍珠和奶茶；门口的倒计时一天划一格，参观小学、学写名字、跑完幼儿园的最后一棒。',
      en: 'Two rabbits arrive, named Pearl and Milktea; a countdown loses one box a day, with a primary-school visit, name writing and one last relay.'
    },
    cover: '/assets/img/series/joye-k3s2.webp'
  }),
  volume({
    code: 'K3-SV', slug: 'joye-k3sv', stage: 'kindergarten', gradeZh: '大班', gradeEn: 'Kindergarten 3', kind: 'summer',
    age: { zh: '5–6 岁', en: 'Ages 5–6' },
    title: { zh: '行李箱里，装着一瓶海', en: 'A Bottle of Sea' },
    summary: {
      zh: '六岁的生日蜡烛一根也没歪。威海的海、第一次赶海、成山头的日出——回家时，行李箱里装着一瓶海。',
      en: 'Six candles, none crooked. The sea at Weihai, a first beachcombing and a sunrise at Chengshan Head — and a bottle of sea to take home.'
    },
    cover: '/assets/img/series/joye-k3sv.webp'
  }),
  volume({
    code: 'K3-WV', slug: 'joye-k3wv', stage: 'kindergarten', gradeZh: '大班', gradeEn: 'Kindergarten 3', kind: 'winter',
    age: { zh: '5–6 岁', en: 'Ages 5–6' },
    title: { zh: '冻一串冰花，煮一壶雪茶', en: 'Ice Flowers, Snow Tea' },
    summary: {
      zh: '散学时的计划单有六个空格：冻一串冰花、用初雪煮一壶茶、立春咬一口辣萝卜，把兔子灯送给走丢的小弟弟。',
      en: 'A holiday plan with six empty boxes: ice flowers frozen on a tree, tea brewed from the first snow and a bunny lantern given to a lost little boy.'
    },
    cover: '/assets/img/series/joye-k3wv.webp'
  }),
  volume({
    code: 'G1-S1', slug: 'joye-g1s1', stage: 'primary', gradeZh: '一年级', gradeEn: 'Grade 1', semester: 1,
    age: { zh: '6–8 岁', en: 'Ages 6–8' },
    title: { zh: '窗台上，一颗小种子', en: 'A Little Seed on the Windowsill' },
    summary: {
      zh: '名字、同桌、朋友、运动会、一场雨，还有窗台上的一颗小种子。',
      en: 'Names, a desk mate, friends, sports day, a rainstorm and a little seed on the windowsill.'
    },
    cover: '/assets/img/series/joye-g1s1.webp'
  }),
  volume({
    code: 'G1-S2', slug: 'joye-g1s2', stage: 'primary', gradeZh: '一年级', gradeEn: 'Grade 1', semester: 2,
    age: { zh: '6–8 岁', en: 'Ages 6–8' },
    title: { zh: '靠窗的，第三排', en: 'The Third Row by the Window' },
    summary: {
      zh: '换座位换出一个新朋友许清和；妈妈辞了商场的工作回家；钢琴三级前，每天有二十分钟的琴声。',
      en: 'A new seat and a new friend, Xu Qinghe; Mom comes home to cook; twenty minutes of piano every day before the first exam.'
    },
    cover: '/assets/img/series/joye-g1s2.webp'
  }),
  volume({
    code: 'G2-S1', slug: 'joye-g2s1', stage: 'primary', gradeZh: '二年级', gradeEn: 'Grade 2', semester: 1,
    age: { zh: '7–9 岁', en: 'Ages 7–9' },
    title: { zh: '三楼，等一个人进来', en: 'Third Floor, Waiting for Someone' },
    summary: {
      zh: '三楼的窗对着大樟树。从海边来的程野带来一瓶沙子；九九八十一、秋游、合唱比赛，第一次站在门口等人。',
      en: 'A third-floor window facing the camphor tree, Cheng Ye from the seaside with a bottle of sand, times tables and a first time waiting at the door for someone new.'
    },
    cover: '/assets/img/series/joye-g2s1.webp'
  }),
  volume({
    code: 'G2-S2', slug: 'joye-g2s2', stage: 'primary', gradeZh: '二年级', gradeEn: 'Grade 2', semester: 2,
    age: { zh: '7–9 岁', en: 'Ages 7–9' },
    title: { zh: '接力棒掉了，捡起来再跑', en: 'The Baton Falls — Pick It Up and Run' },
    summary: {
      zh: '擦亮一个假期的窗台，种下植树节的小树，六一系上红领巾；接力棒掉了，捡起来，跑完再说。',
      en: 'A windowsill wiped clean, a sapling planted, a red scarf on Children’s Day — and a dropped baton picked up to finish the race.'
    },
    cover: '/assets/img/series/joye-g2s2.webp'
  }),
  volume({
    code: 'G3-S1', slug: 'joye-g3s1', stage: 'primary', gradeZh: '三年级', gradeEn: 'Grade 3', semester: 1,
    age: { zh: '8–10 岁', en: 'Ages 8–10' },
    title: { zh: '钢笔写错了，不能擦', en: 'A Pen That Cannot Erase' },
    summary: {
      zh: '四楼的教室更高了。第一支钢笔写错了不能擦；英语课的第一句 Hello 练了很多遍；家里多了一个还不能说的秘密。',
      en: 'A higher classroom on the fourth floor, a first fountain pen that cannot erase, a first Hello practised many times — and a family secret not yet to be spoken.'
    },
    cover: '/assets/img/series/joye-g3s1.webp'
  }),
  volume({
    code: 'G3-S2', slug: 'joye-g3s2', stage: 'primary', gradeZh: '三年级', gradeEn: 'Grade 3', semester: 2,
    age: { zh: '8–10 岁', en: 'Ages 8–10' },
    title: { zh: '这个春天，等着当姐姐', en: 'This Spring, Waiting to Be a Sister' },
    summary: {
      zh: '待产包放在门口，黑板右上角的数字每天减一。整个春天只做一件事：等六月一日，于清华来。',
      en: 'A hospital bag by the door and a number on the blackboard counting down. All spring is spent waiting — until June 1, when Yu Qinghua arrives.'
    },
    cover: '/assets/img/series/joye-g3s2.webp'
  }),
  volume({
    code: 'G4-S1', slug: 'joye-g4s1', stage: 'primary', gradeZh: '四年级', gradeEn: 'Grade 4', semester: 1,
    age: { zh: '9–11 岁', en: 'Ages 9–11' },
    title: { zh: '楼换了，树没换', en: 'New Building, Same Tree' },
    summary: {
      zh: '搬到对面的北楼，窗外还是那棵大樟树；弟弟学会翻身、会爬、长第一颗牙；错题本，从第一道抄起。',
      en: 'A new building across the yard, the same old camphor tree, a little brother who rolls over, crawls and teethes — and a first error notebook.'
    },
    cover: '/assets/img/series/joye-g4s1.webp'
  }),
  volume({
    code: 'G4-S2', slug: 'joye-g4s2', stage: 'primary', gradeZh: '四年级', gradeEn: 'Grade 4', semester: 2,
    age: { zh: '9–11 岁', en: 'Ages 9–11' },
    title: { zh: '一盒蚕，一颗茧', en: 'A Box of Silkworms, a Cocoon' },
    summary: {
      zh: '二十粒蚕卵养了一个春天，破茧的蛾把卵生在纸上；樟树换了新叶，抓周桌上，多了一颗自家的茧。',
      en: 'Twenty silkworm eggs raised all spring, moths breaking out and laying new eggs; the tree changes leaves and a cocoon joins the first-birthday table.'
    },
    cover: '/assets/img/series/joye-g4s2.webp'
  }),
  volume({
    code: 'G5-S1', slug: 'joye-g5s1', stage: 'primary', gradeZh: '五年级', gradeEn: 'Grade 5', semester: 1,
    age: { zh: '10–12 岁', en: 'Ages 10–12' },
    title: { zh: '黑板正中，写着问题', en: 'Questions, Right on the Blackboard' },
    summary: {
      zh: '开学第一天，黑板正中写着“问题”。提问课、七颗流星、弟弟的三十九度二，攒成一本题为《问题》的作文集。',
      en: 'Two words on the blackboard on day one: Questions. A term of asking, seven meteors, a brother’s fever at 39.2 — gathered into a class book called Questions.'
    },
    cover: '/assets/img/series/joye-g5s1.webp'
  }),
  volume({
    code: 'G5-S2', slug: 'joye-g5s2', stage: 'primary', gradeZh: '五年级', gradeEn: 'Grade 5', semester: 2,
    age: { zh: '10–12 岁', en: 'Ages 10–12' },
    title: { zh: '存一个问号，赚一个问号', en: 'Save a Question, Earn a Question' },
    summary: {
      zh: '问题银行开张、结息；春分和夏至各量一次影子；六月二十四日开瓶，期末考场第一次把整只手举高。',
      en: 'A question bank opens and pays interest, shadows measured at equinox and solstice, a bottle unsealed on June 24 — and one whole hand raised in the exam hall.'
    },
    cover: '/assets/img/series/joye-g5s2.webp'
  }),
  volume({
    code: 'G6-S1', slug: 'joye-g6s1', stage: 'primary', gradeZh: '六年级', gradeEn: 'Grade 6', semester: 1,
    age: { zh: '11–13 岁', en: 'Ages 11–13' },
    title: { zh: '最后一年，学会带走', en: 'The Last Year, Learning to Carry' },
    summary: {
      zh: '教室搬到顶楼，第一次平视樟树的树顶。成长档案装了六年，《苔》唱了一遍，结业那天学会了“带走”。',
      en: 'A rooftop classroom finally level with the camphor canopy, a six-year archive, one song, and a final lesson on what can be carried away.'
    },
    cover: '/assets/img/series/joye-g6s1.webp'
  }),
  volume({
    code: 'G6-S2', slug: 'joye-g6s2', stage: 'primary', gradeZh: '六年级', gradeEn: 'Grade 6', semester: 2,
    age: { zh: '11–13 岁', en: 'Ages 11–13' },
    title: { zh: '小学，只剩一百天', en: 'One Hundred Days of Primary School' },
    summary: {
      zh: '种下毕业树，把三十一个字埋在坑底；七堂毕业课程；五月最后一天三比三；毕业典礼上，最后一句是“接着问”。',
      en: 'A graduation tree planted over thirty-one buried words, seven last lessons, a three-to-three balance — and a final word on graduation day: keep asking.'
    },
    cover: '/assets/img/series/joye-g6s2.webp'
  }),
  volume({
    code: 'M1-S1', slug: 'joye-m1s1', stage: 'middle', gradeZh: '初一', gradeEn: 'Grade 7', semester: 1,
    age: { zh: '12–13 岁', en: 'Ages 12–13' },
    title: { zh: '初一，你在几班？', en: 'Grade 7: Which Class Are You In?' },
    summary: {
      zh: '升入初中：你在几班、同桌何棠、食堂二楼、运动会最后一棒、一二·九合唱，到第一场雪和第一张成绩单。',
      en: 'Into middle school: a new class, a desk mate named He Tang, the canteen upstairs, a final relay leg and the December 9th choir — then a first snow and a first report card.'
    }
  }),
  volume({
    code: 'M1-S2', slug: 'joye-m1s2', stage: 'middle', gradeZh: '初一', gradeEn: 'Grade 7', semester: 2,
    age: { zh: '13 岁', en: 'Age 13' },
    title: { zh: '春天开学，接着长', en: 'Spring Term: Keep Growing' },
    summary: {
      zh: '从一盏元宵的灯到一树合欢的花：迎春、植树、春游、读书节、端午，还有期末最长的一天和暑假。',
      en: 'From a Lantern Festival light to a blooming silk tree: spring planting, a school trip, a reading festival, the Dragon Boat Festival and the longest exam day of the year.'
    }
  }),
  volume({
    code: 'M2-S1', slug: 'joye-m2s1', stage: 'middle', gradeZh: '初二', gradeEn: 'Grade 8', semester: 1,
    age: { zh: '13–14 岁', en: 'Ages 13–14' },
    title: { zh: '三楼开学，先问为什么', en: 'Third Floor: Start with Why' },
    summary: {
      zh: '教室搬到三楼，物理课的第一个为什么；最后一届运动会、八百米与接力；冬至量影子，奶奶进城，一屋子的年味。',
      en: 'A third-floor classroom and a first “why” in physics; one last sports meet with the 800m and a relay; shadow-measuring at the winter solstice and Grandma’s first New Year in town.'
    }
  }),
  volume({
    code: 'M2-S2', slug: 'joye-m2s2', stage: 'middle', gradeZh: '初二', gradeEn: 'Grade 8', semester: 2,
    age: { zh: '13–14 岁', en: 'Ages 13–14' },
    title: { zh: '夏天会考，秋天初三', en: 'Exams in Summer, Grade 9 in Autumn' },
    summary: {
      zh: '三月元宵开学、四月研学、五月实验考，六月地理生物会考；中考假里，第一次翻开初三的课本。',
      en: 'Back at the Lantern Festival, a spring study trip, lab exams in May, the geography-and-biology exam in June — and a first look at the Grade 9 textbooks.'
    }
  }),
  volume({
    code: 'M3-S1', slug: 'joye-m3s1', stage: 'middle', gradeZh: '初三', gradeEn: 'Grade 9', semester: 1,
    age: { zh: '14–15 岁', en: 'Ages 14–15' },
    title: { zh: '开学第一课，先学配速', en: 'First Lesson: Learn Your Pace' },
    summary: {
      zh: '开学第一课先学配速：化学实验、九月月考、八百米和天天一千米；冬夜里刷题、跨年，然后期末。',
      en: 'The first lesson is pace: chemistry labs, the September exam, the 800m and a daily kilometre; winter nights of past papers, New Year, then finals.'
    }
  }),
  volume({
    code: 'M3-S2', slug: 'joye-m3s2', stage: 'middle', gradeZh: '初三', gradeEn: 'Grade 9', semester: 2,
    age: { zh: '15 岁', en: 'Age 15' },
    title: { zh: '最后一百米，再全掏', en: 'The Last Hundred Metres' },
    summary: {
      zh: '倒计时一百天：百日誓师、一模二模、志愿表上的六个格子；六月十六、十七两日中考，然后是毕业典礼、出分与录取。',
      en: 'One hundred days to go: an oath rally, mock exams, six boxes on the choice form; two exam days in mid-June, then graduation, results and admission.'
    }
  }),
  volume({
    code: 'H1-S1', slug: 'joye-h1s1', stage: 'high', gradeZh: '高一', gradeEn: 'Grade 10', semester: 1,
    age: { zh: '15 岁', en: 'Age 15' },
    title: { zh: '换一条跑道，重新起跑', en: 'A New Track, a Fresh Start' },
    summary: {
      zh: '报到日、住校楼、晚自习、运动会接力、月考与错题本；辩论赛、停电夜、大合唱，和第一张高中成绩单。',
      en: 'Move-in day, the boarding hall, evening study, a relay at sports day, monthly exams and an error notebook; a debate, a blackout, a choir — and a first high-school report card.'
    }
  }),
  volume({
    code: 'H1-S2', slug: 'joye-h1s2', stage: 'high', gradeZh: '高一', gradeEn: 'Grade 10', semester: 2,
    age: { zh: '16 岁', en: 'Age 16' },
    title: { zh: '路会分岔，人自己走', en: 'Roads Fork — Walk It Yourself' },
    summary: {
      zh: '选科讲座、元宵与老槐树、闰日、五二〇的巧克力；五月落笔，六月送考，最后一张确认单。',
      en: 'A subject-choice talk, the Lantern Festival by the old pagoda tree, a leap day, chocolate on May 20th; decisions in May, seeing the seniors off in June.'
    }
  }),
  volume({
    code: 'H2-S1', slug: 'joye-h2s1', stage: 'high', gradeZh: '高二', gradeEn: 'Grade 11', semester: 1,
    age: { zh: '16 岁', en: 'Age 16' },
    title: { zh: '座位重排，路继续走', en: 'Seats Change, the Road Goes On' },
    summary: {
      zh: '编班、四楼西头的新座位、野外课、艺术节与一二九长跑；元旦前的最后一夜，去看一次日出。',
      en: 'A reshuffled class, a seat at the west end of the fourth floor, field lessons, the arts festival and a December long run — then a sunrise before New Year.'
    }
  }),
  volume({
    code: 'H2-S2', slug: 'joye-h2s2', stage: 'high', gradeZh: '高二', gradeEn: 'Grade 11', semester: 2,
    age: { zh: '17 岁', en: 'Age 17' },
    title: { zh: '根扎实了，就往上长', en: 'Deep Roots, Then Upward' },
    summary: {
      zh: '选修课的桥项目立项、受力图与省二等奖；五月的体检、六张准考证，六月授旗，翻牌的人。',
      en: 'A bridge project takes shape, with force diagrams and a provincial prize; physicals and six exam slips in May, a flag handover in June.'
    }
  }),
  volume({
    code: 'H3-S1', slug: 'joye-h3s1', stage: 'high', gradeZh: '高三', gradeEn: 'Grade 12', semester: 1,
    age: { zh: '17 岁', en: 'Age 17' },
    title: { zh: '坡越陡，腿越沉', en: 'The Steeper the Slope' },
    summary: {
      zh: '搬进高三楼、倒计时牌、晨跑与一场运动会；一支传下来的钢笔、成人礼、模考与铁皮盒。',
      en: 'Moving into the senior building, the countdown board, morning runs and a sports meet; an inherited fountain pen, a coming-of-age ceremony, mocks and a tin box.'
    }
  }),
  volume({
    code: 'H3-S2', slug: 'joye-h3s2', stage: 'high', gradeZh: '高三', gradeEn: 'Grade 12', semester: 2,
    age: { zh: '18 岁', en: 'Age 18' },
    title: { zh: '坡到尽头，天就开了', en: 'At the Top, the Sky Opens' },
    summary: {
      zh: '百日、三模、听力高考、毕业照与最后一课；六月七日开考，放榜、第一志愿，录取通知书和一个站台。',
      en: 'The hundred-day mark, mock exams, the listening test, graduation photos and a last lesson; exams on June 7, results, a first choice, an admission letter — and a platform.'
    }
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
    intro: '除了知鹿的原创故事，还有两个长期连载的小小世界：佳宜时光——于佳宜从幼儿园到高三、连寒暑假一起的成长日记，以及 120 篇掌心童话。',
    joyeMeta: '36 册佳宜时光',
    palmMeta: '120 篇原创童话',
    joyeCta: '进入佳宜时光',
    palmCta: '去掌心童话'
  },
  en: {
    eyebrow: 'MORE STORIES',
    title: 'Stories that keep growing',
    intro: 'Beyond Zideer originals, two long-running little worlds: Joye’s diary from kindergarten to Grade 12 (holidays included), and 120 Palm Tales.',
    joyeMeta: '36 diary volumes',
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
    metaTitle: '佳宜时光：从幼儿园到高三的 36 册连载成长故事',
    metaDesc: '佳宜时光是一套原创中文儿童成长故事连载：幼儿园小班到高三，连同六个寒暑假册，共 36 册、1154 篇，已全部上线。',
    eyebrow: '连载故事 · SERIAL STORY',
    title: '佳宜时光',
    english: "Joye's Little Big World",
    lead: '一个普通女孩不普通的成长。从幼儿园小班到高三，于佳宜用一篇篇小日记，记下名字、朋友、教室、四季，还有那些第一次。',
    note: '原创中文故事 · 亲子共读 · 全系列完结',
    stats: [['36', '册全部上线'], ['36', '册可阅读'], ['1154', '篇完整故事']],
    startCta: '从第一册开始',
    volumesCta: '查看全部 36 册',
    volumesEyebrow: '全部册目 · 36 VOLUMES',
    volumesTitle: '一本一本，慢慢长大',
    volumesIntro: '按阶段排列：幼儿园的学期与寒暑假、小学的十二个学期，到初高中各六个学期。36 册全部上线，点开就能读。',
    stageKindergarten: '幼儿园 · K1–K3 · 12 册（学期 + 寒暑假）',
    stagePrimary: '小学 · G1–G6 · 12 册',
    stageMiddle: '初中 · M1–M3 · 6 册',
    stageHigh: '高中 · H1–H3 · 6 册',
    available: '已上线',
    soon: '筹备中',
    soonNote: '内容正在创作中，地址已预留。',
    readCta: '开始阅读',
    addressLabel: '访问地址',
    footerNote: '36 册全部上线：幼儿园 300 篇、小学 434 篇、初中 210 篇、高中 210 篇，共 1154 篇完整故事。',
    palmEyebrow: '系列童话 · PALM TALES',
    palmTitle: '掌心童话',
    palmLead: '把世界缩小一点，把想象放大一点。',
    palmText: '120 篇原创中文小童话，分为森林、动物、天空、日常、成长、海洋、四季、想象、节日与情绪十辑。适合 5–9 岁孩子，也适合亲子共读。',
    palmCta: '去掌心童话',
    palmNote: '120 篇 · 十辑 · 5–9 岁'
  },
  en: {
    metaTitle: "Joye's Little Big World: 36 Diary Volumes from Kindergarten to Grade 12",
    metaDesc: "Joye's Little Big World is an original Chinese children's diary series: 36 volumes and 1,154 stories from kindergarten to Grade 12, including six summer and winter holiday volumes — all online now.",
    eyebrow: 'SERIAL STORY',
    title: "Joye's Little Big World",
    english: '佳宜时光',
    lead: 'One ordinary girl’s extraordinary growing up. From nursery to Grade 12, Joye’s diary keeps the names, friends, classrooms, seasons and firsts.',
    note: 'Original Chinese stories · Family reading · Complete series',
    stats: [['36', 'volumes online'], ['36', 'readable now'], ['1,154', 'stories']],
    startCta: 'Start with volume one',
    volumesCta: 'See all 36 volumes',
    volumesEyebrow: 'ALL 36 VOLUMES',
    volumesTitle: 'Growing up, one semester at a time',
    volumesIntro: 'Arranged by stage: kindergarten terms and holidays, twelve primary-school semesters, then six middle-school and six high-school semesters. All 36 volumes are online.',
    stageKindergarten: 'Kindergarten · K1–K3 · 12 volumes (terms + holidays)',
    stagePrimary: 'Primary school · G1–G6 · 12 volumes',
    stageMiddle: 'Middle school · M1–M3 · 6 volumes',
    stageHigh: 'High school · H1–H3 · 6 volumes',
    available: 'Published',
    soon: 'In progress',
    soonNote: 'The stories are being written. The address is reserved.',
    readCta: 'Read now',
    addressLabel: 'Address',
    footerNote: 'All 36 volumes are complete: 300 kindergarten, 434 primary-school, 210 middle-school and 210 high-school stories — 1,154 in total.',
    palmEyebrow: 'STORY COLLECTION · PALM TALES',
    palmTitle: 'Palm Tales',
    palmLead: 'Shrink the world a little; enlarge the imagination.',
    palmText: '120 original Chinese fairy tales in ten collections: forest, animals, sky, everyday life, growing up, ocean, seasons, imagination, festivals and feelings. For ages 5–9 and family reading.',
    palmCta: 'Visit Palm Tales',
    palmNote: '120 tales · 10 collections · Ages 5–9'
  }
};

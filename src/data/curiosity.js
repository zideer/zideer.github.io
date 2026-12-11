export const curiosityQuestions = [
  {
    slug: 'why-is-the-sky-blue',
    diagramKey: 'sky',
    theme: 'science',
    readMin: { zh: 4, en: 3 },
    related: [
      { type: 'curiosity', slug: 'why-do-stars-twinkle' },
      { type: 'science', slug: 'why-shadows-stretch' }
    ],
    zh: {
      title: '为什么天空是蓝色的？',
      dek: '阳光明明是白色的，抬头却看见一整片蓝。是谁给天空染了色？',
      lead: '阳光看起来是白色的，其实里面藏着彩虹的所有颜色。白天，天空却大多是蓝色的。这中间发生了什么？',
      guess: {
        prompt: '先别急着看答案：如果天空的蓝来自大海的反射，那么沙漠上空的天空应该是什么颜色？',
        reveal: '天空的蓝色不是海水反射的。它来自阳光被空气分子散射——沙漠深处远离大海，天空同样蓝。'
      },
      sections: [
        {
          h: '阳光是一场颜色的旅行',
          blocks: [
            { p: '阳光由不同颜色的光组成。每种颜色都有不同的波长：红光波长较长，蓝光波长较短。当阳光进入地球大气层时，它会遇到氮气、氧气等空气分子。' }
          ]
        },
        {
          h: '空气把蓝光“撒”开了',
          blocks: [
            { p: '空气分子比光的波长小得多。当阳光撞上这些分子，短波长的蓝光比红光更容易被向四面八方散射。这种散射叫瑞利散射。你无论朝天空的哪个方向看，都有被散射的蓝光进入眼睛，于是天空看起来是蓝色的。' },
            { p: '那为什么不是紫色？紫光的波长更短，散射还会更强。但阳光中的紫光成分本来就少，大气会吸收一部分，人眼对紫色也不如蓝色敏感。几种因素合在一起，天空就呈现蓝色。' }
          ]
        },
        {
          h: '那日落为什么是红的？',
          blocks: [
            { p: '太阳靠近地平线时，阳光要斜着穿过更厚的大气层。蓝光在途中大部分被散射掉，剩下的红光和橙光更容易到达我们的眼睛，所以晚霞偏红。天空的颜色，其实在告诉我们光走过了多长的路。' },
            { p: '在月球上，几乎没有大气层，阳光不会这样被散射，所以月球上的天空即使白天也是黑的。' }
          ]
        }
      ],
      diagramCaption: '阳光进入大气层后，蓝光被空气分子向各个方向散射；你抬头看任何方向，都有蓝光进入眼睛。红光被散射得较少。图为示意图。',
      funFact: '宇航员在太空看到的“日出”有时是一条细窄的蓝线，因为阳光穿过地球大气层边缘时被散射。',
      activity: {
        title: '在杯子里做一片“天空”',
        text: '在黑暗的房间里，把一杯清水放在桌上，滴入几滴牛奶，搅匀。用手电筒从杯子侧面照射，从侧面观察：水会显出淡淡的蓝色；再从杯子对面看，光会偏橙红。牛奶微粒就像空气分子，让短波长的蓝光散射得更明显。',
        safety: '不要用手电筒直射眼睛，实验后的牛奶水不能饮用。'
      },
      summary: [
        '阳光包含各种颜色，蓝光波长短，更容易被空气分子散射。',
        '瑞利散射把蓝光送到天空的各个方向，所以我们看到蓝色的天空。',
        '日落时阳光穿过更厚的大气，蓝光被散射掉，红橙光留下。',
        '没有大气层的月球，白天天空也是黑的。'
      ],
      sources: [
        { label: 'NASA Space Place：天空为什么是蓝色的？', url: 'https://spaceplace.nasa.gov/blue-sky/en/' },
        { label: 'Encyclopaedia Britannica：瑞利散射', url: 'https://www.britannica.com/science/Rayleigh-scattering' }
      ]
    },
    en: {
      title: 'Why Is the Sky Blue?',
      dek: 'Sunlight looks white, yet the sky looks blue. Who painted it?',
      lead: 'Sunlight looks white, but it contains every colour of the rainbow. During the day, the sky mostly looks blue. What happens in between?',
      guess: {
        prompt: 'Before you read on: if the sky’s blue came from reflecting the ocean, what colour would the sky be over a desert?',
        reveal: 'The blue is not a reflection of the sea. It comes from sunlight being scattered by air molecules — so the sky over a desert is just as blue.'
      },
      sections: [
        {
          h: 'Sunlight is a journey of colours',
          blocks: [
            { p: 'Sunlight is made of many colours. Each colour has a different wavelength: red light has longer waves, blue light has shorter ones. When sunlight enters Earth’s atmosphere, it meets molecules of nitrogen, oxygen and other gases.' }
          ]
        },
        {
          h: 'Air scatters blue light',
          blocks: [
            { p: 'Air molecules are much smaller than the wavelength of light. When sunlight hits them, shorter blue wavelengths are scattered in all directions more strongly than longer red ones. This is called Rayleigh scattering. Wherever you look in the sky, scattered blue light reaches your eyes — so the sky appears blue.' },
            { p: 'Why not violet? Violet has an even shorter wavelength and scatters more. But sunlight contains less violet, the atmosphere absorbs some, and our eyes are less sensitive to violet than to blue. Together, these effects make the sky look blue.' }
          ]
        },
        {
          h: 'So why are sunsets red?',
          blocks: [
            { p: 'When the Sun is near the horizon, its light travels a longer, slanted path through the atmosphere. Most blue light is scattered away along the way, leaving more red and orange to reach your eyes. The colour of the sky is telling you how far the light has travelled.' },
            { p: 'The Moon has almost no atmosphere, so sunlight is not scattered the same way. Even during the lunar day, the sky there is black.' }
          ]
        }
      ],
      diagramCaption: 'As sunlight enters the atmosphere, air molecules scatter blue light in all directions. Looking anywhere in the sky, blue light reaches your eyes; red light is scattered less. Simplified diagram.',
      funFact: 'From space, astronauts sometimes see a thin blue line at “sunrise” as sunlight passes through the edge of Earth’s atmosphere.',
      activity: {
        title: 'Make a little sky in a glass',
        text: 'In a dark room, fill a clear glass with water and stir in a few drops of milk. Shine a flashlight from the side and look at the glass from the side: the water looks faintly blue. Look from the opposite side and the light looks more orange-red. The milk particles act like air molecules, scattering blue light more strongly.',
        safety: 'Never shine a flashlight into anyone’s eyes, and do not drink the milky water.'
      },
      summary: [
        'Sunlight contains many colours; blue has a shorter wavelength and scatters more easily.',
        'Rayleigh scattering sends blue light across the sky, making it look blue.',
        'At sunset, light travels through more air, so blue is scattered away and reds remain.',
        'With almost no atmosphere, the Moon’s daytime sky is black.'
      ],
      sources: [
        { label: 'NASA Space Place: Why is the sky blue?', url: 'https://spaceplace.nasa.gov/blue-sky/en/' },
        { label: 'Encyclopaedia Britannica: Rayleigh scattering', url: 'https://www.britannica.com/science/Rayleigh-scattering' }
      ]
    }
  },

  {
    slug: 'why-cant-we-feel-earth-spin',
    diagramKey: 'earthspin',
    theme: 'space',
    readMin: { zh: 4, en: 3 },
    related: [
      { type: 'curiosity', slug: 'what-if-the-moon-disappeared' },
      { type: 'science', slug: 'why-the-moon-changes-shape' }
    ],
    zh: {
      title: '为什么我们感觉不到地球在转动？',
      dek: '地球在赤道附近转得比高铁还快，我们为什么能安稳地站着？',
      lead: '地球一直在自转。赤道附近的地面大约以每秒 465 米的速度向东移动，比一列高铁还快。可我们走路、吃饭、睡觉，一点也不觉得晕。为什么？',
      guess: {
        prompt: '先猜一猜：在一列平稳行驶的火车里向上跳，你会落在原地，还是落在后面？',
        reveal: '你会落回原地——因为你、车厢和空气都以同样的速度向前运动。地球上的我们也是一样。'
      },
      sections: [
        {
          h: '我们和地球一起动',
          blocks: [
            { p: '感觉不到地球在转，不是因为它转得慢，而是因为我们和它一起转。你、空气、海洋和地面都拥有同样的运动状态。没有东西在相对你移动，你自然感觉不到“自己在动”。' },
            { p: '我们能感觉到的是速度的变化——加速、减速、转弯，而不是匀速运动本身。就像在平稳的飞机上，如果不看窗外，你很难判断自己飞得有多快。' }
          ]
        },
        {
          h: '引力把我们留在地面',
          blocks: [
            { p: '地球自转需要向心力，否则物体会沿直线飞出去。这个向心力由引力提供。在赤道，维持自转所需的向心力远小于地球引力，所以我们不会被“甩”出去。' },
            { p: '如果地球突然停下，那才是灾难：地面、海洋和空气都会因为惯性继续向东运动。幸运的是，地球不会突然刹车。' }
          ]
        },
        {
          h: '科学家怎样证明地球在转？',
          blocks: [
            { p: '1851 年，法国物理学家傅科用一个巨大的摆做了实验。摆的摆动平面相对于地面缓慢旋转，说明地面在摆的下方转动。这就是著名的傅科摆。' },
            { p: '还有更多证据：夜空中星星的轨迹、昼夜交替、飓风的旋转方向，以及从太空拍摄的地球影像。地球自转的速度也并非永远不变：它会轻微波动，长期还在缓慢变慢。' }
          ]
        }
      ],
      diagramCaption: '你、空气和地面一起随地球自转，就像火车里的乘客和车厢一起前进；引力提供必要的向心力。图为示意图，未按比例。',
      funFact: '赤道上的自转速度约为每小时 1670 千米；越靠近两极越慢，在极点几乎为零。',
      activity: {
        title: '用手电筒看一天',
        text: '把一张小贴纸贴在地球仪上，代表你所在的城市。在黑暗的房间里，用手电筒当太阳，慢慢转动地球仪。观察贴纸从亮到暗、再从暗到亮——这就是你的一天。',
        safety: '不要用手电筒直射眼睛；转动地球仪时注意不要碰倒其他物品。'
      },
      summary: [
        '我们感觉不到地球自转，是因为我们和地球一起运动，没有相对运动。',
        '我们能感觉到速度的变化，而不是匀速运动本身。',
        '引力提供了自转所需的向心力，把我们留在地面。',
        '傅科摆、星轨和昼夜交替都是地球自转的证据。'
      ],
      sources: [
        { label: 'NASA：地球', url: 'https://science.nasa.gov/earth/' },
        { label: 'Encyclopaedia Britannica：傅科摆', url: 'https://www.britannica.com/science/Foucault-pendulum' }
      ]
    },
    en: {
      title: 'Why Can’t We Feel Earth Spinning?',
      dek: 'At the equator, Earth spins faster than a high-speed train. So why can we stand comfortably still?',
      lead: 'Earth is always rotating. At the equator, the ground moves east at about 465 metres per second — faster than a high-speed train. Yet we walk, eat and sleep without feeling dizzy. Why?',
      guess: {
        prompt: 'Take a guess: if you jump straight up inside a smoothly moving train, do you land in the same spot or behind it?',
        reveal: 'You land in the same spot — you, the carriage and the air are all moving together. The same is true for us on Earth.'
      },
      sections: [
        {
          h: 'We move with Earth',
          blocks: [
            { p: 'We don’t feel Earth turning because it isn’t slow — it’s because we turn with it. You, the air, the oceans and the ground all share the same motion. Nothing is moving relative to you, so there is nothing to feel.' },
            { p: 'What we can feel is a change in motion — speeding up, slowing down or turning — not steady motion itself. On a smooth flight, without looking out of the window, it is hard to tell how fast you are going.' }
          ]
        },
        {
          h: 'Gravity keeps us on the ground',
          blocks: [
            { p: 'Rotation needs a centripetal force; otherwise objects would fly off in a straight line. Here, gravity supplies that force. At the equator, the centripetal force needed is much smaller than Earth’s gravity, so we are not flung away.' },
            { p: 'A sudden stop would be catastrophic: the ground, oceans and atmosphere would keep moving east because of inertia. Fortunately, Earth does not brake suddenly.' }
          ]
        },
        {
          h: 'How do we know it spins?',
          blocks: [
            { p: 'In 1851, the French physicist Léon Foucault hung a huge pendulum. Its plane of swing slowly turned relative to the ground, showing that the ground was rotating beneath it. This is the famous Foucault pendulum.' },
            { p: 'There are more clues: star trails in long-exposure photographs, day and night, the rotation of storms, and images of Earth from space. Earth’s spin is not perfectly constant, either: it wobbles slightly and is gradually slowing over very long periods.' }
          ]
        }
      ],
      diagramCaption: 'You, the air and the ground all rotate with Earth, like passengers moving with a train. Gravity supplies the needed centripetal force. Simplified diagram, not to scale.',
      funFact: 'At the equator, Earth’s surface moves at about 1,670 kilometres per hour. The speed drops toward the poles and is nearly zero at the poles themselves.',
      activity: {
        title: 'See a day with a flashlight',
        text: 'Put a small sticker on a globe to mark your city. In a dark room, hold a flashlight as the Sun and turn the globe slowly. Watch the sticker move from light into darkness and back again — that is one day for you.',
        safety: 'Never shine the flashlight into anyone’s eyes, and be careful not to knock things over as the globe turns.'
      },
      summary: [
        'We don’t feel Earth’s spin because we move along with it; there is no relative motion.',
        'We sense changes in motion, not steady motion.',
        'Gravity provides the centripetal force that keeps us on the ground.',
        'Foucault pendulums, star trails and day/night are evidence of Earth’s rotation.'
      ],
      sources: [
        { label: 'NASA: Earth', url: 'https://science.nasa.gov/earth/' },
        { label: 'Encyclopaedia Britannica: Foucault pendulum', url: 'https://www.britannica.com/science/Foucault-pendulum' }
      ]
    }
  },

  {
    slug: 'how-bees-find-their-way-home',
    diagramKey: 'bee',
    theme: 'nature',
    readMin: { zh: 4, en: 3 },
    related: [
      { type: 'science', slug: 'how-trees-drink' },
      { type: 'story', slug: 'a-seeds-journey' }
    ],
    zh: {
      title: '蜜蜂是怎样找到回家的路的？',
      dek: '飞出几公里，穿过花园和树林，蜜蜂还能准确回到蜂巢。它靠什么导航？',
      lead: '一只蜜蜂可以飞出几公里去找花蜜，然后穿过花园、马路和树林，准确回到自己的蜂巢。没有地图，没有手机，它靠什么认路？',
      guess: {
        prompt: '先猜一猜：如果把太阳遮住，蜜蜂还能找到家的方向吗？',
        reveal: '很多时候还能。蜜蜂除了太阳，还会利用天空中的偏振光、地标和气味；太阳被云遮住时，偏振光的图案仍然能提供方向。'
      },
      sections: [
        {
          h: '太阳是罗盘，天空里还有“暗号”',
          blocks: [
            { p: '蜜蜂能看见太阳的位置，也能感知天空中的偏振光。即使太阳被薄云挡住，偏振光的图案仍然像一张隐形的方向图。它们还会记住一路上的地标、气味和蜂巢附近的环境。' },
            { p: '蜜蜂的眼睛对紫外光敏感，许多花朵在紫外光下呈现出人类看不见的图案，像给蜜蜂准备的降落标记。' }
          ]
        },
        {
          h: '摇摆舞：把路线跳给同伴看',
          blocks: [
            { p: '找到花蜜后，蜜蜂回到蜂巢，会在垂直的蜂巢表面跳起“摇摆舞”。舞蹈直行的方向相对于重力，表示花朵相对于太阳的方位；摇摆持续的时间，大致表示距离。' },
            { p: '奥地利科学家卡尔·冯·弗里施因为解读蜜蜂的舞蹈语言，获得了 1973 年诺贝尔生理学或医学奖。舞蹈不是一张精确的地图，而是一种“足够好”的共享信息，同伴还会结合气味和飞行经验。' }
          ]
        },
        {
          h: '当路线被打断时',
          blocks: [
            { p: '蜜蜂也会试错、记忆和调整路线。如果天气突变、地形改变，或者花丛被移走，它们可能需要重新探索。农药、疾病和栖息地破碎化，会影响蜜蜂的导航、觅食和生存。' },
            { p: '保护蜜蜂，并不需要做很复杂的事：少用杀虫剂，在阳台或校园种一些本地花草，给它们留下可以喝水、休息的小角落。' }
          ]
        }
      ],
      diagramCaption: '蜜蜂用太阳和偏振光确定方向，用摇摆舞把花丛的方位和距离告诉同伴。图为示意图。',
      funFact: '蜜蜂的“8 字舞”会随着太阳在天空中的移动不断调整方向；它们在蜂巢里也在持续校准“罗盘”。',
      activity: {
        title: '做一次安静的蜜蜂观察',
        text: '在开花的植物旁安静地站一会儿，观察蜜蜂落在哪一朵花上、停留多久、飞走的方向。可以画一张“蜜蜂路线图”，但不要打扰它们。',
        safety: '不要靠近蜂巢，不要拍打或捕捉蜜蜂。对蜂蜇过敏的人应远离观察区域；如果被蜇，请立刻告诉成人并寻求帮助。'
      },
      summary: [
        '蜜蜂利用太阳、偏振光、地标和气味导航。',
        '摇摆舞可以传递花丛相对太阳的方向和大致距离。',
        '这种舞蹈是一种共享信息，不是完美地图。',
        '栖息地、农药和疾病都会影响蜜蜂的生存。'
      ],
      sources: [
        { label: '诺贝尔奖官网：卡尔·冯·弗里施', url: 'https://www.nobelprize.org/prizes/medicine/1973/frisch/facts/' },
        { label: '诺贝尔奖官网：卡尔·冯·弗里施的诺贝尔演讲', url: 'https://www.nobelprize.org/prizes/medicine/1973/frisch/lecture/' }
      ]
    },
    en: {
      title: 'How Do Bees Find Their Way Home?',
      dek: 'Kilometres from the hive, across gardens and woods, a bee still finds its way back. How?',
      lead: 'A bee may fly several kilometres in search of nectar, then cross gardens, roads and woods to return to its own hive. No map. No phone. How does it navigate?',
      guess: {
        prompt: 'Take a guess: if the Sun were hidden by cloud, could a bee still find the direction of home?',
        reveal: 'Often, yes. Besides the Sun, bees use polarised light in the sky, landmarks and smells. Even under cloud, the pattern of polarised light still gives them a compass.'
      },
      sections: [
        {
          h: 'The Sun is a compass — and the sky has hidden signals',
          blocks: [
            { p: 'Bees can see where the Sun is, and they can sense polarised light in the sky. Even when the Sun is behind thin cloud, the polarisation pattern acts like an invisible direction map. Bees also remember landmarks, scents and the area around the hive.' },
            { p: 'Bee eyes are sensitive to ultraviolet light. Many flowers have ultraviolet patterns invisible to us, like landing marks written for bees.' }
          ]
        },
        {
          h: 'The waggle dance',
          blocks: [
            { p: 'After finding nectar, a bee returns to the hive and performs a “waggle dance” on the vertical comb. The direction of the straight run, relative to gravity, signals the direction of the flowers relative to the Sun. The duration of the waggle gives a rough indication of distance.' },
            { p: 'The Austrian scientist Karl von Frisch received the 1973 Nobel Prize in Physiology or Medicine for decoding this dance. The dance is not a precise map but “good enough” shared information; nestmates combine it with scent and their own experience.' }
          ]
        },
        {
          h: 'When the route changes',
          blocks: [
            { p: 'Bees also learn by trial and error, memory and adjustment. If the weather shifts, the landscape changes or a flower patch disappears, they may need to explore again. Pesticides, disease and habitat loss can affect bee navigation, foraging and survival.' },
            { p: 'Helping bees does not require anything complicated: use fewer insecticides, plant native flowers on a balcony or school ground, and leave small places with water and shelter.' }
          ]
        }
      ],
      diagramCaption: 'Bees use the Sun and polarised light to set direction, and the waggle dance to share the direction and distance of flowers with nestmates. Simplified diagram.',
      funFact: 'The figure-eight waggle dance is constantly adjusted as the Sun moves across the sky. Bees keep recalibrating their compass inside the hive.',
      activity: {
        title: 'Watch bees quietly',
        text: 'Stand still near flowering plants for a while. Notice which flowers a bee visits, how long it stays, and where it flies next. You could draw a “bee route map” — but do not disturb the bees.',
        safety: 'Do not approach hives, swat or catch bees. People allergic to bee stings should keep away. If someone is stung, tell an adult and seek help.'
      },
      summary: [
        'Bees navigate using the Sun, polarised light, landmarks and scent.',
        'The waggle dance communicates the direction of flowers relative to the Sun and an approximate distance.',
        'The dance is shared information, not a perfect map.',
        'Habitat loss, pesticides and disease all threaten bees.'
      ],
      sources: [
        { label: 'Nobel Prize: Karl von Frisch', url: 'https://www.nobelprize.org/prizes/medicine/1973/frisch/facts/' },
        { label: 'Nobel Prize: Karl von Frisch’s Nobel Lecture', url: 'https://www.nobelprize.org/prizes/medicine/1973/frisch/lecture/' }
      ]
    }
  },

  {
    slug: 'what-if-the-moon-disappeared',
    diagramKey: 'nomoon',
    theme: 'space',
    readMin: { zh: 4, en: 3 },
    related: [
      { type: 'science', slug: 'why-the-moon-changes-shape' },
      { type: 'story', slug: 'why-the-moon-follows-me' }
    ],
    zh: {
      title: '如果没有月亮，地球会怎样？',
      dek: '月亮每晚挂在那里，好像只是风景。其实它一直在悄悄影响地球。',
      lead: '月亮似乎只是夜空中的一盏灯。但如果它突然消失，地球会发生什么？海还会涨潮吗？夜晚会变成什么样？',
      guess: {
        prompt: '先猜一猜：如果没有月亮，海洋还会涨潮吗？',
        reveal: '会，但潮汐会小很多。太阳也会对海洋产生潮汐作用，只是比月亮弱。'
      },
      sections: [
        {
          h: '潮汐会变小，但不会消失',
          blocks: [
            { p: '地球上的潮汐主要由月球的引力造成，太阳也会贡献一部分。没有月亮，太阳仍然会引起潮汐，但幅度会明显减小。海岸边的生态、航运和潮间带生物都会受到影响。' }
          ]
        },
        {
          h: '夜晚更黑，月食消失',
          blocks: [
            { p: '没有月光，夜晚会更暗。许多动物依靠月光活动、迁徙或躲避天敌，月亮的消失会打乱它们的节律。月食当然也不会再发生，因为我们不再有月亮可以“被遮住”。' },
            { p: '不过，城市的灯光已经让很多人看不到真正的黑夜。对天文爱好者来说，没有月亮反而更适合观察暗弱的星星——这是一个小小的“意外好处”。' }
          ]
        },
        {
          h: '长期：地球的倾斜会更不稳定',
          blocks: [
            { p: '月球引力帮助稳定地球自转轴的倾角。长期的模拟研究表明，如果没有月球，地球的倾角可能在更大范围内变化，季节会变得更加剧烈。这种变化以百万年计，不是一夜之间发生的灾难。' },
            { p: '月亮也不是永远固定在那里：它正以每年约 3.8 厘米的速度远离地球。它不会突然消失，但地球和月亮的关系，一直在慢慢改变。' }
          ]
        }
      ],
      diagramCaption: '月球引力是地球潮汐的主要来源；太阳也有贡献。没有月亮，潮汐仍然存在，但会变小。图为示意图，未按比例。',
      funFact: '主流科学假说认为，月球大约在 45 亿年前由一次巨大撞击产生的碎片聚合而成。',
      activity: {
        title: '用三个球模拟日、地、月',
        text: '用一盏台灯当太阳，一个大球当地球，一个小球当月亮。让“月亮”绕“地球”转动，观察地球上的明暗变化。你也可以试着把月亮拿走，想想潮汐和夜晚会发生什么变化。',
        safety: '小心灯泡发热，不要触摸发烫的灯罩；模拟时注意不要砸到脚。'
      },
      summary: [
        '潮汐主要由月球引力造成，太阳也有贡献；没有月亮，潮汐会变小但不会消失。',
        '没有月光，夜晚更暗，许多动物的节律会受影响。',
        '长期来看，月球帮助稳定地球自转轴的倾角。',
        '月球正缓慢远离地球，约每年 3.8 厘米。'
      ],
      sources: [
        { label: 'NASA Science：月球', url: 'https://science.nasa.gov/moon/' },
        { label: 'NOAA：潮汐的成因', url: 'https://oceanservice.noaa.gov/facts/tides.html' }
      ]
    },
    en: {
      title: 'What If the Moon Disappeared?',
      dek: 'The Moon looks like scenery. In fact, it quietly shapes our planet.',
      lead: 'The Moon seems like a lamp in the night sky. But if it suddenly vanished, what would happen to Earth? Would the tides stop? How dark would night become?',
      guess: {
        prompt: 'Take a guess: without the Moon, would the oceans still have tides?',
        reveal: 'Yes — but much smaller ones. The Sun also pulls on the oceans, though its effect is weaker than the Moon’s.'
      },
      sections: [
        {
          h: 'Tides would shrink, not disappear',
          blocks: [
            { p: 'Earth’s tides are mainly caused by the Moon’s gravity, with a contribution from the Sun. Without the Moon, the Sun would still raise tides, but they would be noticeably smaller. Coastal ecosystems, shipping and intertidal life would all feel the change.' }
          ]
        },
        {
          h: 'Darker nights, no more lunar eclipses',
          blocks: [
            { p: 'Without moonlight, nights would be darker. Many animals use moonlight to move, migrate or avoid predators, and losing the Moon would disturb their rhythms. Lunar eclipses would stop too, since there would be no Moon to fall into Earth’s shadow.' },
            { p: 'On the other hand, stargazers might enjoy darker skies — though city light pollution already hides true darkness from many of us.' }
          ]
        },
        {
          h: 'In the long run: a less stable tilt',
          blocks: [
            { p: 'The Moon’s gravity helps stabilise the tilt of Earth’s axis. Long-term simulations suggest that without the Moon, that tilt could vary more widely, making seasons more extreme. These changes would unfold over millions of years, not overnight.' },
            { p: 'The Moon is not fixed in place, either: it is moving away from Earth by about 3.8 centimetres per year. It will not vanish suddenly, but the Earth–Moon relationship is always slowly changing.' }
          ]
        }
      ],
      diagramCaption: 'The Moon’s gravity is the main driver of tides; the Sun also contributes. Without the Moon, tides would still exist but would be smaller. Simplified diagram, not to scale.',
      funFact: 'The leading scientific idea is that the Moon formed about 4.5 billion years ago from debris after a giant impact.',
      activity: {
        title: 'Model Sun, Earth and Moon',
        text: 'Use a lamp as the Sun, a large ball as Earth and a small ball as the Moon. Move the “Moon” around the “Earth” and watch the changing light. Then take the Moon away and think about how tides and night would change.',
        safety: 'Be careful with a hot lamp, and watch your feet when moving the balls.'
      },
      summary: [
        'Tides are mainly caused by the Moon, with help from the Sun; without the Moon, tides would be smaller but not gone.',
        'Without moonlight, nights would be darker and animal rhythms would change.',
        'Over long timescales, the Moon helps stabilise Earth’s axial tilt.',
        'The Moon is slowly moving away from Earth, about 3.8 centimetres per year.'
      ],
      sources: [
        { label: 'NASA Science: Moon', url: 'https://science.nasa.gov/moon/' },
        { label: 'NOAA: What causes tides?', url: 'https://oceanservice.noaa.gov/facts/tides.html' }
      ]
    }
  },

  {
    slug: 'why-does-ice-float',
    diagramKey: 'ice',
    theme: 'science',
    readMin: { zh: 4, en: 3 },
    related: [
      { type: 'science', slug: 'how-trees-drink' },
      { type: 'curiosity', slug: 'why-is-the-sky-blue' }
    ],
    zh: {
      title: '为什么冰会浮在水面上？',
      dek: '大多数固体会沉进自己的液体里，冰块却浮在水面。水在这里有点特别。',
      lead: '把一块石头放进水里，它会沉下去；把一块冰放进水里，它却浮着。冰和水是同一种物质，为什么表现不一样？',
      guess: {
        prompt: '先猜一猜：如果冰比水重、会沉到底，冬天的湖面会怎样结冰？',
        reveal: '如果冰会下沉，湖可能会从底部开始结冰，水下的生命将很难过冬。冰浮在水面，反而像一床保温的被子。'
      },
      sections: [
        {
          h: '水结冰时，反而“变胖”了',
          blocks: [
            { p: '液态的水里，分子靠得很近，还能互相滑动。温度降到 0°C 附近，水分子通过氢键排列成规则的六边形晶体。这种排列在分子之间留下更多空隙，所以冰的体积比同质量的水更大，密度更小。' },
            { p: '冰的密度大约是 0.92 g/cm³，水大约是 1.00 g/cm³，所以冰会浮起来，大约有 9% 的体积露出水面。冰山露出一角、大部分藏在水下，也是这个原因。' }
          ]
        },
        {
          h: '水还有一个“4°C 的秘密”',
          blocks: [
            { p: '水在 4°C 左右密度最大。冬天，湖面变冷的水下沉，湖底相对温暖的水上升。等整个湖接近 4°C，表层继续降温、变轻，最后才在表面结冰。' },
            { p: '结冰后，冰层像一床盖子，减慢下面水的散热。鱼和其他水生生物可以在液态水里过冬。如果冰沉到底，湖泊可能从下往上冻结，对生命非常不利。' }
          ]
        },
        {
          h: '这对我们有什么影响？',
          blocks: [
            { p: '水的反常膨胀让地球上的生命受益，也给生活带来小麻烦：冬天水管里的水结冰膨胀，可能把水管冻裂；放在冰箱冷冻室里的玻璃瓶也可能破裂。' },
            { p: '下次看到浮冰，可以想一想：大多数物质在凝固时收缩，水却选择了“变胖”。这条小小的例外，帮助了无数湖泊里的生命。' }
          ]
        }
      ],
      diagramCaption: '水结冰时，分子通过氢键形成空隙更多的晶体结构，体积变大、密度变小，所以冰浮在水面上。图为示意图。',
      funFact: '冰的密度约为 0.92 g/cm³，水的密度约为 1.00 g/cm³——大约 9% 的冰块会露出水面。',
      activity: {
        title: '观察冰的“水面高度”',
        text: '把几块冰放进一杯水里，在杯壁标记水位。等冰完全融化后，再看水位——它几乎不变。冰块排开的水，正好等于它融化后变成的水，这是阿基米德原理的一个漂亮例子。',
        safety: '使用玻璃杯时请小心；冰块不要吞食。'
      },
      summary: [
        '水结冰时形成空隙更多的晶体结构，体积变大、密度变小。',
        '冰的密度约 0.92 g/cm³，小于水，所以浮在水面。',
        '水在约 4°C 时密度最大，湖泊通常从表面开始结冰。',
        '浮冰像保温层，帮助水下生物度过寒冬。'
      ],
      sources: [
        { label: 'USGS Water Science School：水的性质', url: 'https://www.usgs.gov/special-topics/water-science-school' },
        { label: 'USGS Water Science School：水的密度', url: 'https://www.usgs.gov/special-topics/water-science-school/science/water-density' }
      ]
    },
    en: {
      title: 'Why Does Ice Float?',
      dek: 'Most solids sink in their own liquid. Ice floats. Water is a little unusual.',
      lead: 'Drop a stone into water and it sinks. Drop in an ice cube and it floats. Ice and water are the same substance — so why do they behave differently?',
      guess: {
        prompt: 'Take a guess: if ice were heavier than water and sank, how would a lake freeze in winter?',
        reveal: 'If ice sank, a lake could freeze from the bottom up, making life hard for fish. Floating ice acts like a blanket instead.'
      },
      sections: [
        {
          h: 'Water “grows” when it freezes',
          blocks: [
            { p: 'In liquid water, molecules sit close together and can slide past one another. Near 0°C, they arrange themselves into an open hexagonal crystal held together by hydrogen bonds. This arrangement leaves more space between molecules, so ice takes up more volume than the same mass of water — and is less dense.' },
            { p: 'Ice has a density of about 0.92 g/cm³; water is about 1.00 g/cm³. So ice floats, with roughly 9% of its volume above the surface. It is also why only the tip of an iceberg shows above the sea.' }
          ]
        },
        {
          h: 'Water’s 4°C secret',
          blocks: [
            { p: 'Water is densest at about 4°C. In winter, surface water cools and sinks, while relatively warmer water rises from below. Once the whole lake is near 4°C, the surface layer keeps cooling, becomes lighter, and finally freezes at the top.' },
            { p: 'The ice layer then acts like a lid, slowing heat loss from the water below. Fish and other aquatic life can survive in liquid water. If ice sank, a lake could freeze from the bottom up — bad news for life.' }
          ]
        },
        {
          h: 'Why it matters to us',
          blocks: [
            { p: 'Water’s odd expansion helps life on Earth, but it causes small domestic troubles too: water freezing in a pipe can expand and burst it, and a glass bottle left in a freezer can crack.' },
            { p: 'Next time you see floating ice, remember: most substances shrink as they solidify, but water chooses to “grow”. That small exception helps countless lakes keep their living things alive.' }
          ]
        }
      ],
      diagramCaption: 'When water freezes, hydrogen bonds build an open crystal with more space, so the ice has a larger volume and lower density. Simplified diagram.',
      funFact: 'Ice has a density of about 0.92 g/cm³, compared with about 1.00 g/cm³ for water — so roughly 9% of an ice cube floats above the surface.',
      activity: {
        title: 'Watch the water level',
        text: 'Float a few ice cubes in a glass of water and mark the water level on the glass. After the ice melts, check the level again — it stays almost the same. The ice displaces exactly as much water as it will become: a neat demonstration of Archimedes’ principle.',
        safety: 'Handle glass carefully, and do not eat the ice used in the experiment.'
      },
      summary: [
        'Freezing water forms an open crystal structure, so ice takes more volume and is less dense.',
        'Ice (about 0.92 g/cm³) floats on water (about 1.00 g/cm³).',
        'Water is densest near 4°C, so lakes usually freeze from the top.',
        'Floating ice insulates the water below, helping aquatic life survive winter.'
      ],
      sources: [
        { label: 'USGS Water Science School: Water properties', url: 'https://www.usgs.gov/special-topics/water-science-school' },
        { label: 'USGS Water Science School: Water density', url: 'https://www.usgs.gov/special-topics/water-science-school/science/water-density' }
      ]
    }
  },

  {
    slug: 'why-do-stars-twinkle',
    diagramKey: 'twinkle',
    theme: 'space',
    readMin: { zh: 4, en: 3 },
    related: [
      { type: 'curiosity', slug: 'why-is-the-sky-blue' },
      { type: 'story', slug: 'the-little-traveller-in-the-milky-way' }
    ],
    zh: {
      title: '星星为什么会眨眼？',
      dek: '星星一闪一闪，像在对我们眨眼。可宇航员看到的星星却不闪。为什么？',
      lead: '晴朗的夜晚，星星一闪一闪，好像在眨眼睛。但宇航员在太空中看到的星星却是稳定的。闪烁的，到底是星星，还是我们之间的空气？',
      guess: {
        prompt: '先猜一猜：如果地球上没有大气层，星星还会闪吗？',
        reveal: '不会。星星的闪烁主要发生在地球大气层里，是空气扰动造成的。'
      },
      sections: [
        {
          h: '闪烁发生在家门口',
          blocks: [
            { p: '星光从遥远的恒星出发，穿过几乎空无一物的宇宙时，方向非常稳定。但进入地球大气层后，它要经过一层层温度不同、密度不同、不断流动的空气。' },
            { p: '这些空气像无数个小小的透镜，让星光不断地轻微偏折。星光到达你眼睛时忽强忽弱，于是看起来就像在眨眼。这种现象叫闪烁（scintillation）。' }
          ]
        },
        {
          h: '为什么行星不太闪？',
          blocks: [
            { p: '恒星离我们非常远，看起来只是一个点。一个点被空气扰动，就很容易忽明忽暗。行星离我们近得多，看起来是一个小小的圆面，圆面上许多点的微弱闪烁会互相平均，所以行星通常比较稳定。' },
            { p: '天文学家把望远镜送到太空，或使用自适应光学技术，来减少大气带来的干扰。没有大气层，就没有闪烁——在太空中，星星是安安静静的光点。' }
          ]
        },
        {
          h: '一闪一闪，也是一种信息',
          blocks: [
            { p: '闪烁并不只是“好看”。天文学家研究星光穿过大气后的变化，可以了解大气湍流；而更远的宇宙里，某些星体的亮度变化，还能告诉我们关于恒星、行星和黑洞的线索。' },
            { p: '下一次看星星时，可以注意：靠近地平线的星星往往闪得更厉害，因为它的光穿过了更厚的大气层。' }
          ]
        }
      ],
      diagramCaption: '星光穿过不断流动的大气层时被轻微偏折，到达眼睛的亮度忽强忽弱，看起来就像闪烁。图为示意图。',
      funFact: '靠近地平线的星星闪烁更明显，因为星光要穿过更厚的大气层。',
      activity: {
        title: '比较星星和行星',
        text: '在大人陪同下，找一颗亮星和一颗明亮的行星（例如金星或木星）。安静地看一会儿，比较谁更稳定。你也可以观察路灯在热空气上方的抖动，那就是空气扰动的另一种样子。',
        safety: '夜间外出请由成人陪同；不要用眼睛直视太阳，也不要使用未经防护的望远镜看太阳。'
      },
      summary: [
        '星星闪烁是因为星光穿过地球大气层时被扰动。',
        '恒星看起来像点，容易忽明忽暗；行星看起来像小圆面，闪烁会被平均。',
        '太空中没有大气层，星星不会闪。',
        '越靠近地平线的星星，穿过的空气越厚，闪得越明显。'
      ],
      sources: [
        { label: 'Scientific American：星星为什么会闪烁？', url: 'https://www.scientificamerican.com/article/why-do-stars-twinkle/' },
        { label: 'NASA Science：恒星', url: 'https://science.nasa.gov/universe/stars/' }
      ]
    },
    en: {
      title: 'Why Do Stars Twinkle?',
      dek: 'Stars blink like tiny lamps. Yet astronauts see steady stars. Why?',
      lead: 'On a clear night, stars flicker as if they are winking at us. But astronauts in space see steady stars. So is it the stars that twinkle — or the air in between?',
      guess: {
        prompt: 'Take a guess: if Earth had no atmosphere, would stars still twinkle?',
        reveal: 'No. Twinkling happens mainly in Earth’s atmosphere, caused by moving air.'
      },
      sections: [
        {
          h: 'The twinkling happens close to home',
          blocks: [
            { p: 'Starlight leaves a distant star and crosses almost empty space in a very steady direction. But when it enters Earth’s atmosphere, it passes through layers of air at different temperatures and densities, constantly moving.' },
            { p: 'These air layers act like countless tiny lenses, bending the starlight slightly again and again. By the time the light reaches your eye, its brightness wavers — and the star seems to blink. This is called scintillation.' }
          ]
        },
        {
          h: 'Why planets twinkle less',
          blocks: [
            { p: 'Stars are so far away that they appear as points. A point disturbed by air easily flickers. Planets are much closer and appear as tiny discs; the many points across the disc average out each other’s flickers, so planets usually look steadier.' },
            { p: 'Astronomers put telescopes in space, or use adaptive optics, to reduce atmospheric interference. With no atmosphere, there is no twinkle — stars become calm points of light.' }
          ]
        },
        {
          h: 'A flicker can carry information',
          blocks: [
            { p: 'Twinkling is not just pretty. By studying how starlight changes as it passes through the atmosphere, astronomers can learn about turbulence. Farther out, changes in the brightness of celestial objects can reveal clues about stars, planets and black holes.' },
            { p: 'Next time you stargaze, notice that stars near the horizon often twinkle more. Their light is passing through a thicker layer of air.' }
          ]
        }
      ],
      diagramCaption: 'As starlight passes through moving layers of air, it is bent slightly. The brightness reaching your eye wavers, so the star appears to twinkle. Simplified diagram.',
      funFact: 'Stars near the horizon twinkle more strongly because their light travels through a thicker slice of atmosphere.',
      activity: {
        title: 'Compare a star and a planet',
        text: 'With an adult, find a bright star and a bright planet (such as Venus or Jupiter). Watch quietly and compare which one looks steadier. You can also watch a street lamp shimmer above hot air — another sign of moving air.',
        safety: 'Go outside at night only with an adult. Never look at the Sun, and never use an unprotected telescope to view it.'
      },
      summary: [
        'Stars twinkle because their light is disturbed by Earth’s atmosphere.',
        'Stars appear as points and flicker easily; planets appear as small discs, which averages out the flicker.',
        'In space, without an atmosphere, stars do not twinkle.',
        'Stars near the horizon twinkle more because their light crosses more air.'
      ],
      sources: [
        { label: 'Scientific American: Why do stars twinkle?', url: 'https://www.scientificamerican.com/article/why-do-stars-twinkle/' },
        { label: 'NASA Science: Stars', url: 'https://science.nasa.gov/universe/stars/' }
      ]
    }
  }
];

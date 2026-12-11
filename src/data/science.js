export const scienceArticles = [
  {
    slug: 'why-shadows-stretch',
    theme: 'science',
    diagramKey: 'shadow',
    readMin: { zh: 7, en: 6 },
    quiz: {
      zh: {
        title: '影子小测',
        questions: [
          {
            q: '同一棵小树，什么时候在阳光下的影子最短？',
            options: ['清晨太阳刚升起时', '当地太阳在天空位置最高时', '傍晚太阳快落下时', '夜里没有太阳时'],
            answer: 1,
            explain: '太阳越高，光线越接近垂直，影子就越短。太阳最高的时刻不一定正好是钟表 12 点。'
          },
          {
            q: '用手电筒照一个杯子，想让影子变长，应该怎么做？',
            options: ['把手电筒举到杯子的正上方', '把手电筒放低，从侧面斜着照', '把手电筒紧贴杯子', '关掉房间的灯'],
            answer: 1,
            explain: '光线越斜，被杯子挡住的光路越长，影子就被拉得越长。正上方照射时，影子最短。'
          },
          {
            q: '一天中，影子的方向会慢慢改变，主要原因是什么？',
            options: ['风把影子吹动了', '树在不停长高', '地球在自转，太阳看起来在天空移动', '月亮挡住了太阳'],
            answer: 2,
            explain: '地球自转让我们看到太阳从东到西移动，影子的方向也随之改变。'
          }
        ]
      },
      en: {
        title: 'Shadow quiz',
        questions: [
          {
            q: 'When is a small tree’s shadow shortest in sunlight?',
            options: ['Just after sunrise', 'When the Sun is highest in the local sky', 'Just before sunset', 'At night, when there is no Sun'],
            answer: 1,
            explain: 'The higher the Sun, the closer its rays are to vertical, and the shorter the shadow. “Highest” does not always mean 12 o’clock on the clock.'
          },
          {
            q: 'Shining a flashlight at a cup, how do you make its shadow longer?',
            options: ['Hold the light directly above the cup', 'Hold the light low and shine from the side', 'Press the light against the cup', 'Turn off the room lights'],
            answer: 1,
            explain: 'The more slanted the light, the longer the stretch blocked by the cup — and the longer the shadow. Light from straight above makes the shortest shadow.'
          },
          {
            q: 'Why does shadow direction slowly change during the day?',
            options: ['The wind pushes it', 'The tree keeps growing', 'Earth rotates, so the Sun appears to move', 'The Moon blocks the Sun'],
            answer: 2,
            explain: 'Earth’s rotation makes the Sun appear to travel from east to west, turning shadows as it goes.'
          }
        ]
      }
    },
    zh: {
      title: '影子为什么一会儿长，一会儿短？',
      dek: '傍晚的影子像一条长尾巴，中午却缩到脚边。跟着光走一圈，找出影子的秘密。',
      lead: '傍晚回家时，你的影子可能被拉得很长，像一条跟着你走的黑尾巴；到了中午，它又缩成小小的一团，躲在脚边。影子没有生命，却每天都在“变魔术”。这一次，我们跟着光，去找出它的秘密。',
      goals: [
        '知道影子是光被挡住后形成的暗区；',
        '用太阳在天空中的位置，解释影子长短和方向的变化；',
        '分清“影子”和“黑暗”的区别；',
        '用一个手电筒，做出可以控制的影子。'
      ],
      body: [
        { h: '影子到底是什么？' },
        { p: '先做一个想象：一间黑屋子，你打开手电筒，光笔直地飞出去。如果前面什么都没有，光会一直照到墙上。现在把一个玩具熊放在手电筒和墙之间——光走不过去，玩具熊背后就出现了一块光照不到的地方，这就是影子。' },
        { p: '所以，影子不是从物体身上“掉下来”的一层黑皮，也不是物体发出的东西。它只是光被不透明的物体挡住后，留下的一块暗区。光沿直线传播，是这件事最重要的前提。' },
        { p: '物体的透光程度也会改变影子：透明玻璃只挡住一点点光，影子很淡；半透明的纸会留下柔和的影子；不透明的木块会挡住大部分光，影子就深而清楚。' },
        { callout: { title: '一个小提醒', text: '影子并不是“什么都没有”。它里面仍然有从周围散射过来的微弱光线，所以影子的边缘常常是柔和的，而不是一条刀切一样的线。' } },
        { h: '为什么影子一会儿长，一会儿短？' },
        { p: '影子的长度，主要取决于光源和物体之间的角度。想象太阳是一只手电筒：当太阳低低地挂在天空，光线斜斜地射过来，物体挡住光的“路段”就被拉长，影子于是变长；当太阳升到高处，光线更接近垂直，影子就缩到物体脚下。' },
        { p: '早晨和傍晚，太阳接近地平线，所以影子最长；当地太阳位置最高的时候，影子最短。注意，这里说的是太阳在天空中的位置，不一定正好是钟表上的 12 点：时区、纬度和季节都会让“太阳最高”的时刻发生偏移。' },
        { p: '那太阳为什么会在天空中移动呢？并不是太阳绕着地球转，而是地球在自转。我们站在转动的地球上，看到太阳、月亮和星星每天从东边升起、西边落下。太阳的位置变了，影子的方向也跟着转，像一根缓慢移动的时针。' },
        { callout: { title: '换个画面想', text: '把地球想成一盏缓慢旋转的旋转木马，太阳是远处的一盏灯。木马上的你每转一点，灯在你眼里的位置就变一点。影子，就是这盏灯在你身边留下的记号。' } },
        { h: '影子会告诉我们什么？' },
        { p: '因为影子的方向和长短都跟着太阳变化，古人很早就用影子来测量时间。日晷就是这样一件“影子时钟”：一根杆子立在阳光下，影子落在刻好刻度的盘面上，指向不同的时刻。' },
        { p: '树荫、楼房的阴影、遮阳伞下的凉快，也都是同一个道理：物体挡住了阳光，它背后就出现一块比较暗、比较凉的区域。夏日里，树荫下的温度往往比空地低，这也是影子送给我们的礼物。' },
        { p: '影子还藏着关于地球的证据。两千多年前，古希腊的埃拉托色尼比较了不同城市正午时杆子的影子角度，发现两地的角度不一样，并由此估算出地球的周长。一根杆子、一道影子、一个好问题，就能带人走向更大的世界。' }
      ],
      myths: [
        { myth: '影子是物体的一部分，会自己长出来。', truth: '影子只是光照不到的区域。物体或光源移动，影子就跟着变化，但它并不是物体“掉下来”的东西。' },
        { myth: '影子总是纯黑色的。', truth: '影子是较暗的区域，不是纯黑。周围的光会散射进来，所以影子里仍能看到颜色，只是更暗。' },
        { myth: '中午 12 点的影子一定最短。', truth: '不一定。太阳最高的时刻会随时区、纬度和季节变化，钟表 12 点未必是当地太阳最高的时候。' },
        { myth: '太阳绕着地球转，所以影子会动。', truth: '是地球自转让我们看到太阳在天空移动，影子的方向也随之改变。' }
      ],
      diagram: {
        caption: '太阳低时，光线斜着照来，影子被拉长；太阳高时，影子缩短。地球自转使太阳看起来在天空移动。图为示意图，未按比例绘制。'
      },
      activity: {
        title: '用手电筒做一场“影子实验”',
        intro: '准备好：一个手电筒、一个小玩具、一面白墙或一张白纸。请一位大人陪你一起，并且不要用手电筒直射眼睛。',
        steps: [
          '把玩具放在墙前，手电筒从玩具正上方照下去，观察影子有多长。',
          '慢慢把手电筒放低，从侧面斜着照，看看影子怎样变长。',
          '试试把手电筒移近或移远，影子的大小和边缘会怎样变化？',
          '第二天早上、中午和傍晚，在同一块地面上画下自己的影子，比一比长度和方向。'
        ],
        safety: '不要直视太阳，也不要用镜子把阳光反射到眼睛里。户外观察影子时，请戴帽子、站在阴凉处。'
      },
      takeaways: [
        '影子是光被不透明物体挡住后形成的暗区，光沿直线传播。',
        '光源越低、光线越斜，影子越长；光源越高，影子越短。',
        '地球自转让太阳看起来在天空移动，影子的方向和长度也随之改变。',
        '日晷利用影子的方向计时；影子里的光并没有完全消失，只是更暗。'
      ],
      extend: [
        '在同一时间、连续几天观察同一棵树的影子，它完全一样吗？为什么？',
        '为什么夏天正午的影子通常比冬天正午更短？（提示：太阳在天空中的高度和季节有关。）',
        '如果给你一根杆子和一个画好刻度的圆盘，你能做出一台日晷吗？'
      ],
      sources: [
        { label: 'NASA Science：太阳', url: 'https://science.nasa.gov/sun/' },
        { label: 'NOAA 全球监测实验室：太阳位置计算器', url: 'https://gml.noaa.gov/grad/solcalc/' }
      ]
    },
    en: {
      title: 'Why Do Shadows Stretch and Shrink?',
      dek: 'In the evening your shadow looks like a long tail; at noon it hides by your feet. Let’s follow the light.',
      lead: 'Walking home in the late afternoon, your shadow can stretch out like a long dark tail. At lunchtime it shrinks to a small puddle at your feet. Shadows aren’t alive — so how do they keep changing? Let’s follow the light.',
      goals: [
        'Know that a shadow is an area where light is blocked;',
        'Use the Sun’s position in the sky to explain changes in shadow length and direction;',
        'Tell the difference between a shadow and “darkness”;',
        'Make a shadow you can control with a flashlight.'
      ],
      body: [
        { h: 'What is a shadow, really?' },
        { p: 'Imagine a dark room. You switch on a flashlight and light travels straight out. With nothing in the way, it reaches the wall. Now hold a teddy bear between the flashlight and the wall. The light cannot pass through the bear, so a patch behind it receives no direct light. That patch is the shadow.' },
        { p: 'A shadow is not a dark layer peeling off an object, and it is not something the object emits. It is simply a region where light is blocked. The key rule is that light travels in straight lines.' },
        { p: 'How much light an object lets through also matters. Clear glass blocks very little, so its shadow is faint. Tracing paper makes a soft shadow. A wooden block blocks most of the light, so its shadow looks deep and sharp.' },
        { callout: { title: 'A small note', text: 'A shadow is not “nothing”. Faint light scattered from around the room still reaches it, which is why shadow edges are often soft rather than knife-sharp.' } },
        { h: 'Why do shadows stretch and shrink?' },
        { p: 'Shadow length depends mainly on the angle between the light source and the object. Think of the Sun as a giant flashlight. When the Sun hangs low, its rays come in at a slant, so an object blocks a longer stretch of light and the shadow stretches too. When the Sun climbs high, its rays are closer to vertical and the shadow tucks in near the object’s base.' },
        { p: 'That is why shadows are longest in the early morning and late afternoon, and shortest when the Sun is highest. “Highest” does not always mean 12 o’clock on the clock: time zones, latitude and the season all shift the moment of local solar noon.' },
        { p: 'And why does the Sun seem to move? Not because the Sun orbits Earth, but because Earth spins. Standing on a turning planet, we see the Sun, Moon and stars rise in the east and set in the west. As the Sun’s position changes, shadow direction swings around like a very slow clock hand.' },
        { callout: { title: 'Picture it differently', text: 'Imagine Earth as a slowly turning merry-go-round and the Sun as a lamp far away. Each time you turn a little, the lamp appears in a slightly different place. A shadow is the mark that lamp leaves beside you.' } },
        { h: 'What can shadows tell us?' },
        { p: 'Because their direction and length follow the Sun, shadows have been used to measure time for thousands of years. A sundial is a “shadow clock”: a rod stands in the sunlight and its shadow falls across a marked dial, pointing to the hour.' },
        { p: 'Tree shade, the cool dark side of a building, the relief under a beach umbrella — all work the same way. Something blocks direct sunlight, and the area behind it becomes dimmer and cooler. On a hot day, a patch of shade can feel like a small gift.' },
        { p: 'Shadows even helped humans work out the size of our planet. More than two thousand years ago, Eratosthenes compared noon shadow angles in two Egyptian cities and used the difference to estimate Earth’s circumference. A simple stick, a shadow and a very good question.' }
      ],
      myths: [
        { myth: 'A shadow grows out of the object itself.', truth: 'A shadow is just a region without direct light. It changes when the object or the light moves, but nothing “peels off” the object.' },
        { myth: 'Shadows are always black.', truth: 'A shadow is a darker area, not pure black. Scattered light still reaches it, so colours inside a shadow remain visible — just dimmer.' },
        { myth: 'The shadow is shortest at exactly 12 o’clock.', truth: 'Not necessarily. The Sun’s highest point shifts with time zone, latitude and season, so clock noon and solar noon are often different.' },
        { myth: 'The Sun circles Earth, dragging shadows around.', truth: 'Earth’s rotation makes the Sun appear to move across our sky.' }
      ],
      diagram: {
        caption: 'A low Sun sends light in at a slant, stretching the shadow. A high Sun makes it short. Earth’s rotation makes the Sun appear to move across the sky. Simplified diagram, not to scale.'
      },
      activity: {
        title: 'Try a flashlight shadow lab',
        intro: 'You need a flashlight, a small toy, and a white wall or sheet of paper. Ask a grown-up to join you, and never shine the light into anyone’s eyes.',
        steps: [
          'Put the toy in front of the wall and shine the flashlight from directly above it. How long is the shadow?',
          'Lower the flashlight and shine it from the side. Watch the shadow stretch.',
          'Move the flashlight closer, then farther away. What happens to the shadow’s size and softness?',
          'On another day, draw around your own shadow on the ground in the morning, at noon and in the evening. Compare length and direction.'
        ],
        safety: 'Never look at the Sun, and never bounce sunlight into anyone’s eyes with a mirror. When you observe shadows outdoors, wear a hat and stay in the shade.'
      },
      takeaways: [
        'A shadow is a region without direct light, created because light travels in straight lines.',
        'The lower the light source and the more slanted the rays, the longer the shadow.',
        'Earth’s rotation makes the Sun appear to move, changing shadow direction and length.',
        'Sundials use shadow direction to tell time; a shadow is dimmer, but not completely dark.'
      ],
      extend: [
        'If you check the same tree’s shadow at the same time for several days, is it exactly the same? Why?',
        'Why are noon shadows usually shorter in summer than in winter? (Hint: the Sun’s height changes with the seasons.)',
        'Could you build a sundial with a stick and a marked circle? What would you need to know?'
      ],
      sources: [
        { label: 'NASA Science: Sun', url: 'https://science.nasa.gov/sun/' },
        { label: 'NOAA Global Monitoring Laboratory: Solar Calculator', url: 'https://gml.noaa.gov/grad/solcalc/' }
      ]
    }
  },

  {
    slug: 'why-the-moon-changes-shape',
    theme: 'space',
    diagramKey: 'moon',
    readMin: { zh: 7, en: 6 },
    quiz: {
      zh: {
        title: '月相小测',
        questions: [
          {
            q: '为什么月亮看起来会“变脸”？',
            options: ['地球的影子遮住了月亮的一部分', '我们从地球上看到的、被太阳照亮的部分在变化', '月亮自己会忽明忽暗', '云把月亮挡住了一部分'],
            answer: 1,
            explain: '月相变化，是我们从地球看到的月球被太阳照亮部分的比例在改变。地球影子遮住月亮，那是月食，和月相不是一回事。'
          },
          {
            q: '新月时，月球大致位于哪里？',
            options: ['太阳与地球之间', '地球背后，和太阳相反的一侧', '地球的正上方', '北极上空'],
            answer: 0,
            explain: '新月时，月球大致在太阳与地球之间，被照亮的一面背对地球，所以我们几乎看不到它。注意：任何时候都不要用眼睛直视太阳。'
          },
          {
            q: '从一次满月到下一次满月，大约需要多久？',
            options: ['约一天', '约一周', '约一个月', '约一年'],
            answer: 2,
            explain: '大约 29.5 天，这叫一个朔望月。月相变化的周期，和月球绕地球公转、以及地球绕太阳公转都有关系。'
          }
        ]
      },
      en: {
        title: 'Moon phases quiz',
        questions: [
          {
            q: 'Why does the Moon appear to change shape?',
            options: ['Earth’s shadow covers part of it', 'The sunlit part we can see from Earth changes', 'The Moon dims and brightens by itself', 'Clouds hide parts of it'],
            answer: 1,
            explain: 'Phases are the changing share of the Moon’s sunlit half that faces Earth. Earth’s shadow falling on the Moon is a lunar eclipse, which is different.'
          },
          {
            q: 'Where is the Moon around new moon?',
            options: ['Roughly between the Sun and Earth', 'Behind Earth, opposite the Sun', 'Directly above Earth', 'Above the North Pole'],
            answer: 0,
            explain: 'Around new moon the Moon sits roughly between the Sun and Earth, so its sunlit side faces away from us and we can barely see it. Never look directly at the Sun.'
          },
          {
            q: 'About how long is it from one full moon to the next?',
            options: ['About one day', 'About one week', 'About one month', 'About one year'],
            answer: 2,
            explain: 'About 29.5 days — a synodic month. The cycle depends on the Moon orbiting Earth while Earth orbits the Sun.'
          }
        ]
      }
    },
    zh: {
      title: '月亮为什么会“变脸”？',
      dek: '有时像眉毛，有时像圆盘。月亮并没有真的少一块，答案藏在阳光和位置里。',
      lead: '有时月亮像一条弯弯的眉毛，有时又圆得像一只白玉盘。它没有换脸，也没有被谁咬掉一块——答案藏在阳光、地球和月亮的位置关系里。',
      goals: [
        '知道月亮自己不发光，我们看到的是被太阳照亮的部分；',
        '用日、地、月的位置解释月相；',
        '分清“月相”和“月食”；',
        '学会连续观察并记录月相。'
      ],
      body: [
        { h: '月亮的光从哪里来？' },
        { p: '月亮本身不发光。它像一块巨大的、被阳光照亮的石头，把阳光散射到四面八方。太阳总会照亮月球的一半：朝向太阳的那一半是“白天”，背向太阳的那一半是“黑夜”。' },
        { p: '那为什么我们有时看到圆月，有时只看到细钩？因为月亮绕着地球转，我们从地球上看到的“亮面比例”一直在改变。这个变化叫做月相。' },
        { h: '月相是怎样一步步变化的？' },
        { p: '当月亮运行到太阳和地球之间时，被照亮的那一面正好背对我们，我们几乎看不到它，这就是新月。随着月亮沿着轨道继续走，我们开始看到亮面的一小部分，先是一弯细细的蛾眉月，再慢慢变胖。' },
        { p: '当月亮走到地球的另一侧，地球大致位于太阳和月亮之间，被照亮的半个月面正对着我们，这就是满月。之后亮面一点点“瘦”下去，最后又回到新月，开始新一轮循环。' },
        { p: '这个完整的循环大约需要 29.5 天，也就是一个“朔望月”。农历的月份就围绕这个节奏建立，所以农历十五、十六前后常常能看到接近满月的月亮。' },
        { p: '月相的名称是人为规定的：新月、蛾眉月、上弦月、盈凸月、满月、亏凸月、下弦月、残月。不同文化的叫法不同，但大家观察的是同一个月亮。' },
        { h: '月相和月食有什么不同？' },
        { p: '月相是每个月都会发生的“角度变化”。月食则是另一回事：当太阳、地球、月亮几乎排成一条直线，地球的影子落到月球上，月亮会被“啃”掉一块，甚至变成暗红色。' },
        { p: '月食不会每个月都发生，因为月球轨道相对于地球绕太阳的轨道倾斜了大约 5 度。大多数时候，月亮会从地球影子的上方或下方经过，所以我们看到的是普通的满月，而不是月食。' },
        { p: '还有一个容易混淆的事实：月亮永远有一半被太阳照亮，月亮背面也并不是“永远黑暗”。当月亮背面朝向太阳时，那里就是白天，只是我们看不到而已。' },
        { h: '月相教会我们什么？' },
        { p: '月相不是玄学，而是几何。同一个物体，从不同角度看，可能呈现完全不同的样子。月亮没有变，变的是我们的位置。' },
        { p: '观察月相还能帮我们理解时间。许多传统节日使用农历，海洋潮汐也与月球引力有关。潮汐由月球和太阳的引力共同影响，并不是“月相造成的”——这是一个很好的延伸问题。' }
      ],
      myths: [
        { myth: '月亮会自己发光。', truth: '月亮反射太阳光。它的表面像粗糙的石头，把阳光向四面八方散射。' },
        { myth: '月相是地球的影子盖住了月亮。', truth: '那是月食，不是月相。月相是我们从地球看到亮面比例的变化，每个月都会出现。' },
        { myth: '月亮背面永远黑暗。', truth: '月亮背面也有白天和黑夜。只是由于潮汐锁定，我们总是看到月球的同一面。' },
        { myth: '只有满月才是“完整的月亮”。', truth: '月亮始终是一颗完整的球体，只是从我们的角度看，被照亮的部分多少不同。' }
      ],
      diagram: {
        caption: '太阳照亮月球的一半。月亮绕地球运行时，我们看到的亮面比例发生变化，形成月相。图为示意图，大小和距离未按比例。'
      },
      activity: {
        title: '做一张月相观察卡',
        intro: '连续一周，在每天大致相同的时间看月亮。请让大人陪你，选择安全、视野开阔的地方。',
        steps: [
          '先查一查今天的月相名称，再抬头找月亮。',
          '在纸上画一个圆，把看到的亮部涂上颜色，记录日期和观察时间。',
          '注意月亮在天空中的位置：每天同一时间，它会在差不多的位置吗？',
          '一周后把记录排成一排，看看亮面是怎样一点点变化的。'
        ],
        safety: '不要用眼睛直视太阳。晚上外出请由成人陪同，注意交通安全，不要去黑暗、偏僻的地方。'
      },
      takeaways: [
        '月亮反射太阳光，太阳总是照亮月球的一半。',
        '月亮绕地球公转，我们从地球看到的亮面比例变化，形成月相。',
        '一个完整的月相周期约 29.5 天。',
        '月相不是地球的影子造成的；月食才是，而且只在特定条件下发生。'
      ],
      extend: [
        '如果站在南半球看月亮，月相的左右方向会怎样变化？找一张南半球的月相图对照看看。',
        '为什么月亮每天升起的时间会逐渐变晚？',
        '潮汐与月亮有什么关系？太阳又扮演什么角色？'
      ],
      sources: [
        { label: 'NASA Space Place：月相', url: 'https://spaceplace.nasa.gov/moon-phases/en/' },
        { label: 'NASA Science：月球', url: 'https://science.nasa.gov/moon/' }
      ]
    },
    en: {
      title: 'Why Does the Moon Change Shape?',
      dek: 'Some nights a thin eyebrow, some nights a round plate. The Moon is not losing pieces — the answer is in sunlight and position.',
      lead: 'Some nights the Moon is a thin curved eyebrow. Other nights it is a round white plate. It hasn’t changed its face, and nobody took a bite. The answer lies in the positions of the Sun, Earth and Moon.',
      goals: [
        'Know that the Moon does not make its own light — we see the part lit by the Sun;',
        'Explain moon phases using the positions of the Sun, Earth and Moon;',
        'Tell phases apart from lunar eclipses;',
        'Observe and record the Moon over several nights.'
      ],
      body: [
        { h: 'Where does moonlight come from?' },
        { p: 'The Moon does not make its own light. It is a huge rocky world lit by the Sun, scattering sunlight in every direction. The Sun always lights one half of the Moon: the half facing the Sun has day, the half facing away has night.' },
        { p: 'So why do we sometimes see a full circle, and sometimes a thin hook? Because the Moon travels around Earth, the share of its lit half that faces us keeps changing. We call this changing shape the Moon’s phase.' },
        { h: 'How the phases unfold' },
        { p: 'When the Moon moves between the Sun and Earth, its sunlit side faces away from us and we can hardly see it. This is a new moon. As it continues along its orbit, we begin to see a sliver of the lit side: a thin crescent that slowly grows.' },
        { p: 'When the Moon reaches the far side of its orbit, with Earth roughly between it and the Sun, the lit half faces us. This is a full moon. Then the bright area gradually shrinks until it becomes a new moon again, and the cycle repeats.' },
        { p: 'One complete cycle takes about 29.5 days — a synodic month. The Chinese lunar calendar follows a similar rhythm, which is why nights around the middle of a lunar month often show a nearly full Moon.' },
        { p: 'The familiar names — new, crescent, first quarter, gibbous, full, and so on — are human labels. Different cultures use different words, but we are all watching the same Moon.' },
        { h: 'Why phases are not eclipses' },
        { p: 'Phases are a change in viewing angle, and they happen every month. A lunar eclipse is different: when the Sun, Earth and Moon line up almost perfectly, Earth’s shadow falls on the Moon, darkening it or turning it a deep red.' },
        { p: 'Eclipses do not happen every month, because the Moon’s orbit is tilted about 5 degrees relative to Earth’s orbit around the Sun. Most months, the Moon passes slightly above or below Earth’s shadow, so we simply see a normal full moon.' },
        { p: 'One more fact worth keeping: half of the Moon is always sunlit, and the far side is not “always dark”. When the far side faces the Sun, it is daytime there. We just cannot see it from home.' },
        { h: 'What the Moon teaches us' },
        { p: 'Moon phases are geometry you can see with your own eyes. They remind us that an object can look completely different depending on where you view it from. The Moon is not changing; our viewpoint is.' },
        { p: 'The Moon also keeps time with us. Many festivals follow lunar calendars, and tides are linked to the Moon’s gravity — with help from the Sun. Tides are not caused by phases alone, which makes a very good next question.' }
      ],
      myths: [
        { myth: 'The Moon makes its own light.', truth: 'It reflects sunlight. Its rough surface scatters light in all directions.' },
        { myth: 'Moon phases are Earth’s shadow covering the Moon.', truth: 'That describes a lunar eclipse. Phases are changes in how much of the lit half we can see, and they happen every month.' },
        { myth: 'The far side of the Moon is always dark.', truth: 'The far side has day and night too. Because the Moon is tidally locked, we simply always see the same face.' },
        { myth: 'Only a full moon is a “complete” moon.', truth: 'The Moon is always a complete sphere. We just see different amounts of its sunlit half.' }
      ],
      diagram: {
        caption: 'The Sun lights half of the Moon. As the Moon orbits Earth, the share of the lit half facing us changes — that is a phase. Simplified diagram; sizes and distances are not to scale.'
      },
      activity: {
        title: 'Make a Moon-watch card',
        intro: 'For about a week, look at the Moon at roughly the same time each evening. Ask a grown-up to join you, and choose a safe, open place.',
        steps: [
          'Check today’s phase name, then find the Moon in the sky.',
          'Draw a circle on paper and shade the bright part you see. Note the date and time.',
          'Notice the Moon’s position: does it appear in a similar place at the same time each day?',
          'After a week, line up your drawings and see how the bright shape changed.'
        ],
        safety: 'Never look directly at the Sun. Go outside at night only with an adult, stay safe near roads, and avoid dark or isolated places.'
      },
      takeaways: [
        'The Moon reflects sunlight, and the Sun always lights half of it.',
        'The Moon orbits Earth; the changing share of the lit half we see creates phases.',
        'One full cycle of phases takes about 29.5 days.',
        'Phases are not caused by Earth’s shadow. Lunar eclipses are — and only under special conditions.'
      ],
      extend: [
        'From the Southern Hemisphere, how do the left and right sides of the Moon’s phases look? Find a Southern Hemisphere moon-phase chart and compare.',
        'Why does the Moon rise a little later each day?',
        'How are tides linked to the Moon? What does the Sun contribute?'
      ],
      sources: [
        { label: 'NASA Space Place: Moon Phases', url: 'https://spaceplace.nasa.gov/moon-phases/en/' },
        { label: 'NASA Science: Moon', url: 'https://science.nasa.gov/moon/' }
      ]
    }
  },

  {
    slug: 'how-trees-drink',
    theme: 'nature',
    diagramKey: 'tree',
    readMin: { zh: 7, en: 6 },
    quiz: {
      zh: {
        title: '大树喝水小测',
        questions: [
          {
            q: '根部吸收的水，主要沿着树干的哪一部分向上运输？',
            options: ['树皮最外层', '木质部里的导管', '树叶表面', '花朵的花瓣'],
            answer: 1,
            explain: '木质部里的导管像一根根细长的管道，把水从根部运向茎和叶。树皮最外层主要起保护作用。'
          },
          {
            q: '树叶里的水，大部分通过什么方式回到空气中？',
            options: ['通过气孔变成水蒸气散失', '顺着树干流回根部', '变成糖留在叶子里', '从树皮渗出来'],
            answer: 0,
            explain: '这叫蒸腾作用。气孔是叶片上的小开口，大部分水蒸气从这里离开，同时帮助植物调节温度。'
          },
          {
            q: '把芹菜插进加了食用色素的水里，叶柄和叶片出现颜色，最能说明什么？',
            options: ['芹菜会自己制造颜料', '水沿着茎里的输水管道向上到达叶片', '颜色从叶片流回了根', '芹菜在黑暗中会发光'],
            answer: 1,
            explain: '色素跟着水一起走，显示出茎中向上运水的通道。这是简化的观察实验，真实的树并不会因此变成彩色。'
          }
        ]
      },
      en: {
        title: 'Tree drinking quiz',
        questions: [
          {
            q: 'Water taken in by roots travels upward mainly through which part?',
            options: ['The outer bark', 'The xylem vessels inside the trunk', 'The leaf surface', 'The petals'],
            answer: 1,
            explain: 'Xylem vessels are long, narrow tubes that carry water from the roots up to stems and leaves. The outer bark is mainly protection.'
          },
          {
            q: 'How does most water leave the leaves?',
            options: ['It evaporates through stomata as water vapor', 'It flows back down the trunk to the roots', 'It turns into sugar and stays in the leaf', 'It leaks out through the bark'],
            answer: 0,
            explain: 'This is transpiration. Stomata are tiny openings in leaves; most water vapor exits there, which also helps the plant manage temperature.'
          },
          {
            q: 'Celery stalks placed in colored water become tinted. What does this best show?',
            options: ['Celery makes its own paint', 'Water moves up through pipe-like vessels in the stem to the leaves', 'Color flows from the leaves back to the roots', 'Celery glows in the dark'],
            answer: 1,
            explain: 'The dye travels with water, revealing the upward pathway. It is a simplified demonstration — real trees do not turn rainbow-colored.'
          }
        ]
      }
    },
    zh: {
      title: '大树没有嘴巴，它是怎样“喝水”的？',
      dek: '一棵大树要把水从树根送到几十米高的树梢。没有水泵，它靠什么？',
      lead: '一棵几十米高的大树，每天要把水从树根一直送到树梢。它没有心脏，也没有水泵。水为什么能“往上走”？',
      goals: [
        '知道根毛怎样从土壤中吸水；',
        '认识木质部这条“向上运水”的管道；',
        '用蒸腾拉力和水分子内聚力解释水为什么能升到高处；',
        '完成一次安全的植物吸水观察。'
      ],
      body: [
        { h: '水从哪里进入大树？' },
        { p: '树根像一张铺开的大网，越细的根越会吸水。根尖附近有无数细小的根毛，它们让根和土壤接触的面积变得很大。土壤里的水（里面溶着少量矿物质）通过根毛进入根部，再沿着根里的管道向上运输。' },
        { p: '这些管道叫木质部。它们是一束束细长的细胞，成熟后不再有活细胞的内容物，像一根根从根通到叶的细吸管。水在木质部里移动，不需要树像动物心脏那样主动泵水，而是被上方的“拉力”牵着走。' },
        { callout: { title: '树根不只是吸管', text: '树根还负责把树固定在地里，并从水中获得少量矿物质。树的主要“食物”并不是泥土，而是叶子通过光合作用制造的糖。' } },
        { h: '没有水泵，水怎么爬到树顶？' },
        { p: '真正的“水泵”在叶子里，离地面几十米高。叶片上有许多肉眼看不见的小孔，叫气孔。当空气比较干、阳光让叶子升温时，气孔会打开，水蒸气从叶子里跑出去，这个过程叫蒸腾。' },
        { p: '每跑掉一点水，叶子里的水就“少了一点”，形成一股小小的负压，像用吸管喝饮料时嘴里产生的吸力。这个拉力沿着木质部里的水柱向下传递，把下面的水往上拉。科学家把这种解释叫做“蒸腾拉力—内聚力”理论。' },
        { p: '水分子之间还有一个小小的“魔法”：它们会互相吸引，手拉手连在一起。这种内聚力让长水柱不容易断开，即使被拉到很高的地方，也能保持连续。根部的压力也会帮一点忙，但主要的力量来自叶片蒸腾。' },
        { p: '你可以把这条路线想成一条从根到叶的“水线”：根毛吸收 → 根、茎里的木质部 → 叶脉 → 气孔 → 空气。水在整条路线上连成一条细线，被叶片上方的蒸发“拉”着往前走。' },
        { p: '水也不是只会往上走。树里还有另一套管道——韧皮部，负责把叶子制造的糖分运到根、果实和新芽。木质部运水，韧皮部运糖，两套系统各有分工。' },
        { h: '生活里的例子' },
        { p: '给植物浇水后，蔫掉的叶子过一会儿会重新挺起来，因为水重新进入了细胞，让细胞鼓起来，撑住了叶片。' },
        { p: '把白色的花或芹菜插进加了几滴食用色素的水里，过几个小时，花瓣或茎的切面会染上颜色。这能直观看到水沿着茎向上运输的路线。' },
        { p: '清晨，有些植物的叶尖会挂着小水珠。这可能是露水，也可能是植物“吐水”：根部压力把多余的水从叶缘挤出。下次看到时，可以观察它出现在叶尖还是铺满整片叶子。' },
        { h: '为什么大树不能“喝太多”？' },
        { p: '叶片蒸腾会损失大量水分，所以树必须不断从土壤中补充。如果土壤太干，蒸腾还在继续，水柱就可能断开，叶子会萎蔫，光合作用也会减慢。这也是干旱会影响森林的原因之一。' },
        { p: '反过来，如果土壤长期积水、根系无法呼吸，树也会受损。树需要的是“刚刚好”的水：既能补足蒸腾，又不让根泡在水里缺氧。' }
      ],
      myths: [
        { myth: '树靠“心脏”把水泵上去。', truth: '树没有心脏。水主要靠叶片蒸腾产生的拉力，加上水分子之间的内聚力向上移动。' },
        { myth: '树根把泥土当成食物吃进去。', truth: '根吸收的是溶解在水里的矿物质和水分。树的主要“食物”是叶子通过光合作用制造的糖。' },
        { myth: '水只靠毛细作用就能升到几十米高。', truth: '细管里确实有毛细作用，但单靠它不足以把水送到大树顶端。蒸腾拉力和水柱内聚力才是关键。' },
        { myth: '树喝进去的水全部留在身体里。', truth: '大部分被吸收的水会通过蒸腾回到空气中。' }
      ],
      diagram: {
        caption: '根毛吸收土壤中的水，水沿木质部向上运输，最后从叶片气孔以水蒸气的形式离开植物。图为示意图，未按比例。'
      },
      activity: {
        title: '让芹菜“变颜色”',
        intro: '需要：一根带叶的芹菜（或白色康乃馨）、一杯水、几滴食用色素、一把安全的剪刀。请成人陪同。',
        steps: [
          '在杯子里倒水，滴入几滴食用色素，轻轻搅匀。',
          '请成人把芹菜底部剪掉一小段，让切口保持新鲜。',
          '把芹菜放进染色水中，放在通风处观察 2–6 小时。',
          '观察茎的切面和叶脉的颜色，试着画出水的路线。'
        ],
        safety: '实验材料不能食用，染色后请洗手。不要用玻璃杯做剧烈操作，避免打碎。'
      },
      takeaways: [
        '根毛从土壤中吸收水和溶解的矿物质。',
        '木质部把水从根运到叶；韧皮部把糖分运到植物各处。',
        '叶片蒸腾产生拉力，水分子之间的内聚力让水柱保持连续。',
        '树木需要适量的水：太少会萎蔫，太多会缺氧。'
      ],
      extend: [
        '仙人掌生活在干旱地区，它的叶子变成了刺。这对减少蒸腾有什么帮助？',
        '为什么给植物浇水时，浇在根部比喷在叶子上更有效？',
        '一棵大树一天大约会“呼出”多少水？查一查研究数据，并注意不同树种和环境的差异。'
      ],
      sources: [
        { label: 'USGS Water Science School：蒸散与水循环', url: 'https://www.usgs.gov/special-topics/water-science-school/science/evapotranspiration-and-water-cycle' },
        { label: 'Encyclopaedia Britannica：蒸腾作用（Transpiration）', url: 'https://www.britannica.com/science/transpiration' }
      ]
    },
    en: {
      title: 'How Do Trees Drink Without a Mouth?',
      dek: 'A tall tree must lift water from its roots to leaves tens of metres above the ground. No heart, no pump — so how?',
      lead: 'A tall tree must lift water from its roots to leaves tens of metres above the ground. It has no heart and no pump. So how does the water get up there?',
      goals: [
        'Learn how root hairs take up water from soil;',
        'Meet the xylem — the tree’s water-lifting pipeline;',
        'Explain how transpiration pull and cohesion raise water;',
        'Try a safe plant-dyeing observation.'
      ],
      body: [
        { h: 'Where water enters' },
        { p: 'Roots spread through the soil like a fine net, and the youngest parts do most of the absorbing. Tiny root hairs increase the surface area touching damp soil. Water, with a little dissolved minerals, passes into the root and then into narrow tubes running up the stem.' },
        { p: 'These tubes are the xylem. They are stacks of long, narrow cells that are no longer alive, forming continuous pipes from root to leaf. Water moves through them without the tree pumping like an animal heart; instead, it is pulled from above.' },
        { callout: { title: 'Roots are more than straws', text: 'Roots also anchor the tree and take up small amounts of minerals. The tree’s main food is not soil, but sugar made in the leaves by photosynthesis.' } },
        { h: 'The pump is in the leaves' },
        { p: 'The real “pump” sits high in the leaves. Their surfaces are dotted with microscopic openings called stomata. When the air is dry and the leaf warms in sunlight, stomata open and water vapour escapes into the air. This is transpiration.' },
        { p: 'Each bit of water that leaves makes the water remaining in the leaf slightly “pull” on the water below, a bit like the suction you create when drinking through a straw. The pull travels down the continuous water column in the xylem.' },
        { p: 'Water molecules also cling to one another — cohesion. This keeps the long water column from snapping as it is pulled upward. Root pressure helps a little, but transpiration provides most of the lift.' },
        { p: 'Picture a water line: root hairs → xylem in root and stem → leaf veins → stomata → air. The water stays connected along the route and is drawn forward by evaporation at the top.' },
        { p: 'Not all transport goes up. A second set of tubes, the phloem, carries sugars made in the leaves to roots, fruits and new shoots. Xylem moves water; phloem moves sugar.' },
        { h: 'In everyday life' },
        { p: 'Water a wilting plant and its leaves often perk up again: water refills the cells, and the pressure inside them props the leaf up.' },
        { p: 'Place a white flower or a stick of celery in water with a few drops of food colouring. After a few hours, the petals or the cut stem show colour. You are seeing the path water takes through the stem.' },
        { p: 'On some mornings, droplets hang from leaf tips. It may be dew, or it may be guttation: root pressure pushing extra water out through leaf edges. Next time, notice whether the drops sit at the tips or spread across the leaf.' },
        { h: 'Why a tree can have too much or too little' },
        { p: 'Transpiration costs a lot of water, so trees must keep replacing it from the soil. If the soil dries out while transpiration continues, the water column can break, leaves wilt and photosynthesis slows. Drought damages forests for this reason.' },
        { p: 'Too much water is a problem too: if soil stays waterlogged, roots cannot get the oxygen they need. A tree wants the middle ground — enough water to replace what it loses, but not so much that its roots are starved of air.' }
      ],
      myths: [
        { myth: 'Trees pump water with a heart.', truth: 'No heart. Transpiration creates the pull, and cohesion keeps the water column continuous.' },
        { myth: 'Roots eat soil.', truth: 'Roots absorb water and dissolved minerals. The tree’s main food is sugar made in the leaves by photosynthesis.' },
        { myth: 'Capillary action alone lifts water to the top of a tall tree.', truth: 'Capillary action helps in narrow tubes, but it is not enough for tall trees. Transpiration pull and cohesion do the heavy lifting.' },
        { myth: 'All the water a tree takes in stays inside it.', truth: 'Most of it returns to the air as water vapour.' }
      ],
      diagram: {
        caption: 'Root hairs take up water from the soil. Water travels up the xylem and leaves the plant as vapour through stomata. Simplified diagram, not to scale.'
      },
      activity: {
        title: 'Give celery a new colour',
        intro: 'You need a leafy stick of celery (or a white carnation), a glass of water, a few drops of food colouring and safe scissors. Ask an adult to help.',
        steps: [
          'Fill the glass with water and add a few drops of food colouring. Stir gently.',
          'Ask an adult to trim a small piece from the bottom of the celery so the cut is fresh.',
          'Stand the celery in the coloured water and watch for 2–6 hours.',
          'Look at the cut stem and the leaf veins, then draw the path the water took.'
        ],
        safety: 'Do not eat the experiment, and wash your hands after handling it. Avoid rough handling of glass.'
      },
      takeaways: [
        'Root hairs absorb water and dissolved minerals from soil.',
        'Xylem carries water up; phloem carries sugar around the plant.',
        'Transpiration creates the pull, and cohesion keeps the water column continuous.',
        'Trees need the right amount of water: too little causes wilting, too much starves roots of oxygen.'
      ],
      extend: [
        'Cacti live in dry places and their leaves became spines. How does that help reduce transpiration?',
        'Why is watering the soil usually more effective than spraying the leaves?',
        'How much water might a large tree release in a day? Look up research figures — and note how much they vary by species and environment.'
      ],
      sources: [
        { label: 'USGS Water Science School: Evapotranspiration and the water cycle', url: 'https://www.usgs.gov/special-topics/water-science-school/science/evapotranspiration-and-water-cycle' },
        { label: 'Encyclopaedia Britannica: Transpiration', url: 'https://www.britannica.com/science/transpiration' }
      ]
    }
  },

  {
    slug: 'why-honeycombs-are-hexagons',
    theme: 'math',
    diagramKey: 'hexagon',
    readMin: { zh: 7, en: 6 },
    quiz: {
      zh: {
        title: '蜂窝几何小测',
        questions: [
          {
            q: '蜂巢大量使用六边形，最重要的几何优势是什么？',
            options: ['六边形画起来最快', '六边形能无缝密铺，用较少的蜂蜡围出较大的空间', '六边形最像圆形', '蜜蜂有六条腿，所以选六边形'],
            answer: 1,
            explain: '正六边形可以无缝铺满平面；在能密铺的正多边形中，围出同样面积时它的周长较小，有助于节省蜂蜡。这是原因之一，不是全部。'
          },
          {
            q: '把同样大小的圆一个挨一个摆满桌面，会发生什么？',
            options: ['圆之间完全没有空隙', '圆之间会留下弯弯的空隙', '圆会自动变成六边形', '桌面面积会变小'],
            answer: 1,
            explain: '圆不能无缝密铺，总会留下空隙。六边形、正方形和等边三角形才可以把平面无缝铺满。'
          },
          {
            q: '下面哪种说法更准确？',
            options: ['蜜蜂学过高等数学，所以会画六边形', '蜂巢的六边形和几何规律、蜜蜂的筑巢行为都有关系', '六边形是所有形状中面积最大的', '每个蜂房都是完美的正六边形'],
            answer: 1,
            explain: '蜂房接近六边形，但并非每一个都是完美的正六边形。科学家仍在研究蜂巢形成的具体机制，不宜把蜜蜂说成会做数学题。'
          }
        ]
      },
      en: {
        title: 'Honeycomb geometry quiz',
        questions: [
          {
            q: 'What is the main geometric advantage of hexagons in a honeycomb?',
            options: ['Hexagons are the fastest shape to draw', 'They tile without gaps and enclose space with relatively little wax', 'They look most like circles', 'Bees have six legs, so they pick six sides'],
            answer: 1,
            explain: 'Regular hexagons tile the plane perfectly, and among regular shapes that tile, they need relatively little perimeter for a given area, which helps save wax. That is one reason, not the whole story.'
          },
          {
            q: 'If you pack equal circles tightly on a table, what happens?',
            options: ['No gaps remain between the circles', 'Curved gaps remain between the circles', 'The circles turn into hexagons', 'The table gets smaller'],
            answer: 1,
            explain: 'Circles cannot tile without gaps. Hexagons, squares and equilateral triangles can cover a flat surface without gaps or overlaps.'
          },
          {
            q: 'Which statement is most accurate?',
            options: ['Bees study advanced math, so they build hexagons', 'Honeycomb hexagons are linked to geometry and the bees’ building behavior', 'Hexagons are the largest of all shapes', 'Every cell is a perfect regular hexagon'],
            answer: 1,
            explain: 'Cells are close to hexagonal, but not every one is a perfect regular hexagon. Scientists still study exactly how honeycombs form, so it is best not to say bees “do math.”'
          }
        ]
      }
    },
    zh: {
      title: '蜂窝为什么是六边形？',
      dek: '成千上万个小房间，整整齐齐、没有缝隙。蜜蜂是天生的小数学家吗？',
      lead: '把镜头拉近蜂巢：成千上万个六边形小房间，紧紧挨在一起，几乎不留缝隙。蜜蜂没有上过几何课，它们是怎么做到的？',
      goals: [
        '认识“密铺”：哪些形状可以无缝铺满平面；',
        '比较三角形、正方形和六边形的铺法；',
        '理解六边形在节省材料上的优势；',
        '分清数学规律与蜜蜂的本能行为。'
      ],
      body: [
        { h: '什么是“密铺”？' },
        { p: '先玩一个想象中的拼图：用一些完全相同的形状铺满桌面，要求不重叠、不留缝。能做到这件事的形状，就叫能够“密铺”。' },
        { p: '圆形很难做到：无论怎么摆，圆与圆之间总会留下弯弯的缝隙。正方形可以密铺，三角形也可以。正六边形同样可以——三个 120° 的角拼在一点，正好围成 360°，严丝合缝。' },
        { callout: { title: '一个小规律', text: '能单独密铺的正多边形只有三种：正三角形、正方形和正六边形。正五边形不行：它的内角是 108°，几个角拼不到 360°。' } },
        { h: '为什么蜜蜂选择六边形？' },
        { p: '蜂巢是蜜蜂用蜡建造的“育儿室兼仓库”。蜂蜡要花很多能量才能生产，所以每一小块蜡都很宝贵。在能密铺的正多边形里，六边形最“划算”：围出同样大小的面积，它需要的周长最短，也就是说，用最少的蜡，隔出最多的空间。' },
        { p: '这个直觉在数学上有一个漂亮的名字：蜂窝猜想。它猜测在所有把平面分成相等区域的方案中，正六边形网格的总边界最短。数学家托马斯·黑尔斯在 1999 年给出了证明。蜜蜂当然没有读过这篇论文，但它们的建筑方式恰好利用了这条规律。' },
        { p: '那蜜蜂是“天生会算几何”吗？也不完全是。有研究发现，蜜蜂先筑出近似圆形的蜡壁；蜡在蜂巢温度下会变软，相邻的蜡壁互相挤压，慢慢被压成六边形。生物的本能加上蜡的物理性质，一起“算”出了这个答案。' },
        { callout: { title: '结构上的好处', text: '六边形还有一个优点：每个蜂房有六个邻居，墙壁可以共享，整体既轻又结实。' } },
        { h: '生活中的六边形' },
        { p: '地砖、墙纸和足球表面都能找到六边形的影子。足球不是只用六边形：它由五边形和六边形拼成，才能弯成球面。平面可以完全用六边形铺满，球面却不行，这也是一种有趣的几何限制。' },
        { p: '工程师也喜欢六边形。蜂窝结构被用在包装、飞机和卫星的夹层材料里：用较少的材料获得较高的强度。手机信号基站的服务区域也常用六边形网格来划分，因为六边形能均匀覆盖平面，又方便计算相邻关系。' },
        { p: '下次看到蜂巢、地砖或足球，可以数一数：一个顶点周围有几个角？它们的角度加起来是多少？' },
        { h: '蜂巢不是“完美的数学考试”' },
        { p: '真实的蜂巢并不总是完美的正六边形。蜂房大小会略有差异，边角可能不完全笔直；蜂王住的“王台”形状也与普通工蜂房不同。数学模型描述的是一个理想化的趋势，而不是每一块蜡的精确形状。' },
        { p: '科学家仍在研究蜂巢形成的细节：蜜蜂的行为、蜡的温度、重力和表面张力各自起多大作用。六边形是一个漂亮的结论，但“蜜蜂怎样造出它”仍是一个活跃的研究问题。' }
      ],
      myths: [
        { myth: '蜜蜂懂几何，会计算角度。', truth: '蜜蜂依靠本能行为，加上蜡受热变软、相互挤压的物理过程。六边形是结果，不是蜜蜂画出来的图纸。' },
        { myth: '六边形是唯一能密铺的形状。', truth: '三角形、正方形和许多不规则形状也能密铺。六边形的特别之处在于：在能密铺的正多边形中，它用最短的边界围出相同面积。' },
        { myth: '蜂窝里的每个格子都是完美六边形。', truth: '真实蜂巢会有差异。正六边形是理想模型，用来解释总体趋势。' },
        { myth: '圆形铺满平面最省材料。', truth: '圆形之间会留下缝隙，无法密铺。若把缝隙也算进材料，六边形更有效率。' }
      ],
      diagram: {
        caption: '三个正六边形的内角（每个 120°）在一个顶点恰好拼成 360°，所以六边形可以无缝铺满平面。图为示意图。'
      },
      activity: {
        title: '用硬币观察“缝隙”',
        intro: '准备：一把相同的硬币（或圆形纸片）、一张纸、一支笔；如果有蜂蜜，可以用盘子做一次“慢速流动”的观察。请成人陪同。',
        steps: [
          '把硬币在纸上紧紧排列，观察圆与圆之间的空隙。',
          '用笔沿着硬币外缘描一圈，看看这些空隙的形状。',
          '换成正方形纸片，试着无缝铺满桌面，再换成三角形。',
          '如果有蜂蜜，倒一小摊在盘子里，静置一会儿，观察它自然形成的边缘和分界（不要食用实验中的蜂蜜）。'
        ],
        safety: '蜂蜜实验后不要食用；接触蜂蜜后洗手。使用剪刀时请成人陪同。'
      },
      takeaways: [
        '密铺是指形状不重叠、不留缝地铺满平面。',
        '正三角形、正方形、正六边形都能密铺；正五边形不能。',
        '在能密铺的正多边形中，六边形用最短的边界围出相同面积，因此节省蜂蜡。',
        '蜂巢的六边形来自蜜蜂的筑巢行为和蜡的物理性质，不是蜜蜂在做数学题。'
      ],
      extend: [
        '找一找家里的六边形：瓷砖、铅笔、包装盒……它们为什么选择这个形状？',
        '如果不要求形状相同，你能设计出另一种能密铺的图案吗？',
        '为什么足球表面要用五边形和六边形组合，而不是全部用六边形？'
      ],
      sources: [
        { label: 'MathWorld（Wolfram Research）：蜂巢猜想', url: 'https://mathworld.wolfram.com/HoneycombConjecture.html' },
        { label: 'NRICH（剑桥大学数学教育项目）：半正密铺', url: 'https://nrich.maths.org/problems/semi-regular-tessellations' }
      ]
    },
    en: {
      title: 'Why Are Honeycombs Hexagons?',
      dek: 'Thousands of tiny rooms, packed tightly with almost no gaps. Are bees born mathematicians?',
      lead: 'Zoom in on a honeycomb: thousands of six-sided cells pressed together with almost no gaps. Bees have never taken a geometry class. How do they do it?',
      goals: [
        'Understand tessellation — shapes that tile a flat surface with no gaps;',
        'Compare triangles, squares and hexagons;',
        'See why hexagons save building material;',
        'Separate a mathematical pattern from bee behaviour.'
      ],
      body: [
        { h: 'What is tessellation?' },
        { p: 'Imagine a puzzle: cover a table with identical shapes, with no overlaps and no gaps. If a shape can do that, we say it tessellates.' },
        { p: 'Circles struggle: however you arrange them, curved gaps remain. Squares tessellate. So do triangles. Regular hexagons do too — three 120° corners meet at a point and make exactly 360°, fitting together perfectly.' },
        { callout: { title: 'A small rule', text: 'Only three regular polygons can tile a flat surface on their own: the equilateral triangle, the square and the regular hexagon. A regular pentagon cannot: its angles are 108°, and combinations never quite reach 360°.' } },
        { h: 'Why did bees choose hexagons?' },
        { p: 'A honeycomb is a nursery and storeroom built from wax. Wax costs bees a lot of energy, so every scrap matters. Among shapes that tessellate, the regular hexagon is remarkably efficient: for the same enclosed area, it needs the shortest total wall length. Less wax, more room.' },
        { p: 'Mathematicians call this the honeycomb conjecture: among all ways of dividing a flat surface into equal regions, the regular hexagonal grid has the shortest total boundary. Thomas Hales proved it in 1999. Bees have certainly not read the paper — their building method simply lands on the same efficient pattern.' },
        { p: 'So are bees doing geometry? Not exactly. Research suggests that bees first build wax walls that are nearly circular. Warm wax softens, neighbouring walls press against each other, and the cells settle into six-sided shapes. Instinct plus the physics of warm wax “solve” the problem together.' },
        { callout: { title: 'A structural bonus', text: 'Hexagons also share walls with six neighbours, making the whole comb light, strong and economical.' } },
        { h: 'Hexagons in everyday life' },
        { p: 'Floor tiles, wallpaper patterns and soccer balls all borrow the hexagon. A soccer ball is not all hexagons: it mixes pentagons and hexagons so the surface can curve into a sphere. Flat surfaces can be tiled with hexagons alone; spheres cannot — a pleasing geometric limit.' },
        { p: 'Engineers love hexagons too. Honeycomb panels appear in packaging, aircraft and satellite structures, giving strength with little material. Mobile networks often model coverage with hexagonal grids, because hexagons cover a plane evenly and make neighbouring cells easy to calculate.' },
        { p: 'Next time you see a honeycomb, a tiled floor or a football, count the corners around one point. What do their angles add up to?' },
        { h: 'A honeycomb is not a perfect maths exam' },
        { p: 'Real honeycombs are not always perfect regular hexagons. Cells vary slightly in size; walls are not always perfectly straight; queen cells look different from worker cells. The mathematical model describes an ideal trend, not every piece of wax.' },
        { p: 'Scientists still study how the pattern forms: how much comes from bee behaviour, wax temperature, gravity and surface tension. The hexagon is a beautiful result, but how bees build it remains an active question.' }
      ],
      myths: [
        { myth: 'Bees understand geometry and calculate angles.', truth: 'Bees rely on instinct plus warm wax softening and pressing together. The hexagon is the result, not a blueprint bees drew.' },
        { myth: 'Hexagons are the only shapes that tessellate.', truth: 'Triangles, squares and many irregular shapes tessellate too. Among regular polygons, the hexagon’s special trick is enclosing equal area with the shortest boundary.' },
        { myth: 'Every cell in a hive is a perfect hexagon.', truth: 'Real combs vary. The regular hexagon is an ideal model that explains the overall pattern.' },
        { myth: 'Circles are the most economical way to fill a surface.', truth: 'Circles leave gaps and cannot tile a flat surface. If the gaps count as wasted space, hexagons win.' }
      ],
      diagram: {
        caption: 'Three hexagon corners of 120° meet at one point and make exactly 360°, so hexagons tile a flat surface without gaps. Simplified diagram.'
      },
      activity: {
        title: 'See the gaps with coins',
        intro: 'You need identical coins (or paper circles), paper and a pencil. If you have honey, you can also watch a slow honey flow on a plate — with an adult.',
        steps: [
          'Pack the coins tightly together on paper and look at the curved gaps between them.',
          'Trace around the coins to see the shape of those gaps.',
          'Try covering the table with square paper tiles, then triangular ones. Which fit without gaps?',
          'If you have honey, pour a small puddle on a plate, wait, and look at the edges and boundaries that form. Do not eat the experiment.'
        ],
        safety: 'Do not eat the honey after the experiment, and wash your hands. Ask an adult to help with scissors.'
      },
      takeaways: [
        'Tessellation means covering a flat surface with no overlaps or gaps.',
        'Regular triangles, squares and hexagons tessellate; regular pentagons do not.',
        'Among regular polygons, hexagons enclose equal area with the shortest boundary — saving wax.',
        'The hexagons in a hive come from bee behaviour and the physics of wax, not from bees doing maths.'
      ],
      extend: [
        'Find hexagons at home: tiles, pencils, packaging. Why might each one choose that shape?',
        'If the shapes don’t have to be identical, can you design another tessellating pattern?',
        'Why does a football mix pentagons and hexagons instead of using hexagons alone?'
      ],
      sources: [
        { label: 'MathWorld (Wolfram Research): Honeycomb Conjecture', url: 'https://mathworld.wolfram.com/HoneycombConjecture.html' },
        { label: 'NRICH (University of Cambridge maths education project): Semi-regular Tessellations', url: 'https://nrich.maths.org/problems/semi-regular-tessellations' }
      ]
    }
  },

  {
    slug: 'why-light-bulbs-glow',
    theme: 'inventions',
    diagramKey: 'circuit',
    readMin: { zh: 7, en: 6 },
    quiz: {
      zh: {
        title: '电路小测',
        questions: [
          {
            q: '用电池点亮小灯泡，必需的条件是什么？',
            options: ['只要一根电线', '电池、灯泡和一条闭合回路', '开关必须断开', '只需要电池，不需要电线'],
            answer: 1,
            explain: '电流要从电池一端出发，经过灯泡，再回到另一端，形成闭合回路。回路断开，灯就不会亮。'
          },
          {
            q: '白炽灯的灯丝发光，主要原因是什么？',
            options: ['电流通过灯丝，灯丝被加热到高温而发光', '玻璃泡自己会发光', '开关里藏着光', '电池的塑料外壳在发光'],
            answer: 0,
            explain: '这是电流的热效应。白炽灯把大部分电能变成了热，只有一部分变成光，所以它工作时会很烫。'
          },
          {
            q: '为什么不能用家用插座做电路小实验？',
            options: ['家用插座电压高，可能造成严重触电', '家用插座里没有电', '插座只能带动玩具', '用了插座灯泡反而不亮'],
            answer: 0,
            explain: '家用电源电压远高于电池，非常危险。电路实验只能用电池等低压电源，并在成人陪同下进行。'
          }
        ]
      },
      en: {
        title: 'Circuit quiz',
        questions: [
          {
            q: 'What is needed to light a small bulb with a battery?',
            options: ['Just one wire', 'A battery, a bulb and a closed circuit', 'An open switch', 'Only a battery, with no wires'],
            answer: 1,
            explain: 'Current must leave one end of the battery, pass through the bulb and return to the other end in a closed loop. Break the loop and the bulb goes out.'
          },
          {
            q: 'Why does an incandescent bulb’s filament glow?',
            options: ['Current heats the filament until it glows', 'The glass makes its own light', 'The switch stores light', 'The battery’s plastic case glows'],
            answer: 0,
            explain: 'This is the heating effect of current. An incandescent bulb turns most of its electrical energy into heat and only some into light, so it gets hot.'
          },
          {
            q: 'Why should you never experiment with a wall socket?',
            options: ['Household voltage is high and can cause severe electric shock', 'Wall sockets have no electricity', 'Sockets only work with toys', 'The bulb will not light with a socket'],
            answer: 0,
            explain: 'Household power is far higher in voltage than a battery and is very dangerous. Circuit experiments should use low-voltage battery power, with an adult present.'
          }
        ]
      }
    },
    zh: {
      title: '电灯为什么会亮？',
      dek: '按下开关，“啪”的一声，房间就亮了。电是怎样变成光的？',
      lead: '“啪”的一声，开关合上，房间亮了。电看不见，也摸不着，它是怎样穿过电线，把灯泡点亮的？',
      goals: [
        '知道电流需要一条完整的闭合回路；',
        '理解电池提供能量，灯丝把电能转化为光和热；',
        '认识白炽灯与 LED 的不同；',
        '明确安全边界：只用电池做实验，绝不接触家用插座。'
      ],
      body: [
        { h: '一条完整的“电的路”' },
        { p: '电灯要亮，电流必须能“走一圈”。电池有两个接线端，导线把电池、开关和灯泡连成一个环。开关合上，环路连通，电流才能流动；开关断开，环路出现缺口，灯立刻熄灭。' },
        { p: '你可以把电路想成一条环形跑道：电池像起点处的能量补给站，导线是跑道，灯泡是途中一个狭窄的关口。只有跑道完整，选手才能不断经过关口。' },
        { callout: { title: '重要安全规则', text: '只有 1.5V 之类的电池适合做课堂实验。家用插座里的电危险得多，绝不能用导线、金属或身体去接触。' } },
        { h: '电怎样变成光？' },
        { p: '灯泡里有一根很细的金属丝，叫灯丝（白炽灯里通常是钨丝）。当电流通过灯丝时，灯丝对电流的阻碍比较大，电能在这里转化为热，灯丝温度升高到白炽状态，就发出光。也就是说，白炽灯是“先发热，再发光”。' },
        { p: 'LED 灯的原理不同：电流通过半导体材料时，电子释放能量，直接产生光，产生的热少得多，所以更省电。两种灯都能把电变成光，但“转换方式”不一样。' },
        { p: '电池为什么会“没电”？电池内部的化学物质在反应中释放能量，反应物被消耗后，能提供的电压和电流就下降。灯泡并没有把电“吃掉”，而是把电能转化成了光能和热能。' },
        { h: '电路里的分工' },
        { p: '开关控制回路的通断；导线负责把电流送到各个元件；电池提供电压，推动电荷流动。电压可以理解为“推动力”，电阻可以理解为“通道的狭窄程度”。推动力越大、阻力越小，电流通常越大。' },
        { p: '家里的电灯不是简单的一条环线，而是并联连接：每盏灯都有自己的支路。这样一盏灯坏了，其他灯还能继续亮，每盏灯也能独立开关。' },
        { p: '短路是另一种情况：电流不经过灯泡，走了几乎没有阻力的捷径。这时电流会突然变得很大，电池可能发热，家里的电路则会触发保护装置。看到裸露的电线或损坏的插座，一定要告诉大人，不要自己碰。' }
      ],
      myths: [
        { myth: '电会被灯泡“用完”。', truth: '能量被转化了，但电荷不会消失。电路断开时电流停止；电池的化学能逐渐减少。' },
        { myth: '灯泡里装着“光”，一开就放出来。', truth: '灯泡里没有储存的光。光来自灯丝发热或半导体发光，是能量转换的结果。' },
        { myth: '只用一根导线连到灯泡，灯也能亮。', truth: '需要闭合回路，让电流从电池一端出发、经过灯泡、再回到另一端。' },
        { myth: '家用插座和电池差不多，只是大一点。', truth: '非常不同。家用电压高得多，可能致命，必须由成人处理，绝不能用来做实验。' }
      ],
      diagram: {
        caption: '电池、导线、开关和灯泡组成闭合回路时，电流才能流动，灯泡才会亮。图为示意图。'
      },
      activity: {
        title: '搭一个安全的简单电路',
        intro: '需要：一节 1.5V 电池、一个适配的小灯泡（或 LED 模块）、导线、开关。请成人陪同，先阅读材料说明。',
        steps: [
          '观察电池的正负极和灯泡的连接点，画出你计划中的回路。',
          '按照说明连接导线，先让开关保持断开。',
          '合上开关，观察灯泡是否发光；如果没亮，检查回路是否完整。',
          '试一试断开任意一处连接，看看灯泡会怎样。'
        ],
        safety: '只使用低电压电池。不要用导线直接连接电池的正负极（短路），不要接触家用插座或电器内部。实验结束后及时断开电路。'
      },
      takeaways: [
        '电流需要闭合回路，开关通过接通或断开回路来控制灯。',
        '白炽灯靠灯丝发热发光；LED 让电能更直接地变成光。',
        '电池提供能量，导线输送电流，灯泡把电能转化为光能和热能。',
        '家用电路与电池实验的危险程度完全不同，安全规则必须遵守。'
      ],
      extend: [
        '串成一串的节日彩灯，如果取下一只灯泡，其余的还会亮吗？为什么？',
        '找一找家里哪些灯是 LED，哪些不是。它们摸起来的热度有什么不同？（请在成人陪同下触摸灯罩，避免烫伤。）',
        '如果让你设计一个用太阳能给 LED 灯供电的小装置，需要哪些部分？'
      ],
      sources: [
        { label: 'The Physics Classroom：电路（Electric Circuits）', url: 'https://www.physicsclassroom.com/class/circuits' },
        { label: '美国能源部：LED 基础', url: 'https://www.energy.gov/cmei/ssl/led-basics' }
      ]
    },
    en: {
      title: 'Why Does a Light Bulb Glow?',
      dek: 'Click — the switch closes and the room lights up. How does electricity become light?',
      lead: 'Click. The switch closes and the room lights up. You cannot see or touch electricity, so how does it travel through wires and make a bulb glow?',
      goals: [
        'Know that a current needs a complete, closed circuit;',
        'Understand that a battery supplies energy and a filament turns it into light and heat;',
        'Compare incandescent bulbs with LEDs;',
        'Learn the safety line: battery experiments only, never wall sockets.'
      ],
      body: [
        { h: 'A complete path for electricity' },
        { p: 'For a bulb to glow, current must be able to “go around”. A battery has two terminals; wires connect the battery, switch and bulb into a loop. Close the switch and the loop is complete, so current can flow. Open it and the loop has a gap, so the light goes out at once.' },
        { p: 'Think of a circuit as a running track. The battery is an energy station at the start, the wires are the track, and the bulb is a narrow gateway along the way. Only a complete track lets the runners keep passing through.' },
        { callout: { title: 'An important safety rule', text: 'Only low-voltage batteries (such as 1.5V cells) are suitable for classroom experiments. Electricity from a wall socket is far more dangerous. Never touch it with wires, metal or your body.' } },
        { h: 'How electricity becomes light' },
        { p: 'Inside an incandescent bulb is a very thin metal wire called a filament, usually tungsten. When current passes through, the filament resists the flow. Electrical energy becomes heat, the filament gets extremely hot, and it glows. An incandescent bulb, in other words, heats up first and shines second.' },
        { p: 'LEDs work differently. When current moves through a semiconductor, electrons release energy directly as light, producing much less heat — which is why LEDs use less electricity for the same brightness. Both bulbs turn electricity into light, but by different routes.' },
        { p: 'Why does a battery “run down”? Chemicals inside it release energy through reactions. As the reactants are used up, the voltage and current it can supply fall. The bulb does not “eat” electricity; it converts electrical energy into light and heat.' },
        { h: 'Who does what in a circuit' },
        { p: 'The switch opens or closes the path. Wires carry current to each component. The battery supplies voltage, which pushes charge around. You can picture voltage as a push and resistance as how narrow the passage is. More push and less resistance usually mean more current.' },
        { p: 'Lights at home are not a single simple loop. They are connected in parallel: each lamp has its own branch. If one bulb fails, the others can stay on, and each can be switched independently.' },
        { p: 'A short circuit is different: current takes a nearly resistance-free shortcut, bypassing the bulb. Current can become very large, batteries can overheat, and household circuits trip a safety device. If you see bare wires or a damaged socket, tell an adult — never touch it yourself.' }
      ],
      myths: [
        { myth: 'A bulb uses up electricity until none is left.', truth: 'Energy is converted, but charge does not vanish. When the circuit opens, current stops; a battery’s chemical energy gradually runs down.' },
        { myth: 'A bulb contains light that is released when switched on.', truth: 'The bulb stores no light. Light comes from a heated filament or from a semiconductor, as a result of energy conversion.' },
        { myth: 'One wire to a bulb is enough to make it glow.', truth: 'The circuit must be closed, so current can leave one battery terminal, pass through the bulb, and return to the other terminal.' },
        { myth: 'A wall socket is just a bigger battery.', truth: 'It is very different. Household voltage is far higher and can be fatal. Only adults should handle it, and it must never be used in experiments.' }
      ],
      diagram: {
        caption: 'Current can flow, and the bulb can glow, only when the battery, wires, switch and bulb form a closed loop. Simplified diagram.'
      },
      activity: {
        title: 'Build a safe simple circuit',
        intro: 'You need a 1.5V battery, a matching small bulb (or LED module), wires and a switch. Ask an adult to help and read the kit instructions first.',
        steps: [
          'Look at the battery terminals and the bulb’s connection points. Draw the loop you plan to build.',
          'Connect the wires as instructed, keeping the switch open.',
          'Close the switch and see whether the bulb glows. If not, check whether the loop is complete.',
          'Break the circuit at one point and watch what happens to the bulb.'
        ],
        safety: 'Use low-voltage batteries only. Never connect a wire directly across the battery terminals (a short circuit), and never touch a wall socket or the inside of an appliance. Disconnect the circuit when finished.'
      },
      takeaways: [
        'A current needs a closed circuit; a switch makes or breaks that circuit.',
        'Incandescent bulbs glow because their filament gets hot; LEDs convert electricity more directly into light.',
        'The battery supplies energy, wires carry current, and the bulb converts electrical energy into light and heat.',
        'Household electricity is far more dangerous than a battery experiment; safety rules are not optional.'
      ],
      extend: [
        'In a string of festival lights, if one bulb is removed, do the rest stay on? Why?',
        'Find out which lights at home are LEDs and which are not. Do they feel different after being on? (Ask an adult before touching a lamp, and avoid hot surfaces.)',
        'If you designed a small solar-powered LED light, what parts would you need?'
      ],
      sources: [
        { label: 'The Physics Classroom: Electric Circuits', url: 'https://www.physicsclassroom.com/class/circuits' },
        { label: 'U.S. Department of Energy: LED Basics', url: 'https://www.energy.gov/cmei/ssl/led-basics' }
      ]
    }
  }
];

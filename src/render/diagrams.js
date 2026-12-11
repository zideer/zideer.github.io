const C = {
  blue: '#1764D8',
  deep: '#0B438F',
  navy: '#0B2E5F',
  ink: '#263445',
  orange: '#FF941F',
  orangeDeep: '#D96A00',
  gold: '#F5B800',
  cream: '#FFF0D8',
  brown: '#63351F',
  green: '#2F7D5B',
  greenDark: '#1F5C41',
  plum: '#6A4B93',
  line: '#CBD9E8',
  white: '#FFFFFF',
  darkText: '#FFF3D8'
};

const titles = {
  shadow: { zh: '太阳角度与影子长度', en: 'Sun angle and shadow length' },
  moon: { zh: '月相成因（从北极上空看）', en: 'Why the Moon has phases (view from above the North Pole)' },
  tree: { zh: '水在树里的旅程', en: 'The journey of water through a tree' },
  hexagon: { zh: '六边形与圆形的铺排对比', en: 'Hexagons compared with circles' },
  circuit: { zh: '一个点亮灯泡的闭合电路', en: 'A closed circuit that lights a bulb' },
  sky: { zh: '蓝光被大气散射', en: 'Blue light scattered by the atmosphere' },
  earthspin: { zh: '我们和地球一起转动', en: 'We move along with the spinning Earth' },
  bee: { zh: '蜜蜂用摇摆舞指出花的方向', en: 'How the waggle dance points to flowers' },
  nomoon: { zh: '如果没有月球，潮汐会怎样', en: 'What tides would be like without the Moon' },
  ice: { zh: '冰为什么浮在水面上', en: 'Why ice floats on water' },
  twinkle: { zh: '大气让星光晃动', en: 'Moving air makes starlight wobble' }
};

function txt(x, y, s, o = {}) {
  const { size = 22, fill = C.ink, anchor = 'start', weight = 700, opacity = 1 } = o;
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}" opacity="${opacity}">${s}</text>`;
}

function label(x, y, s, o = {}) {
  return txt(x, y, s, { size: 20, ...o });
}

function arrowDef(key, color) {
  return `<marker id="ah-${key}" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 11 6 1 11Z" fill="${color}"/></marker>`;
}

function sun(cx, cy, r, color = C.gold, dark = C.orangeDeep) {
  let rays = '';
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI / 4) * i;
    const x1 = cx + Math.cos(a) * (r + 10);
    const y1 = cy + Math.sin(a) * (r + 10);
    const x2 = cx + Math.cos(a) * (r + 22);
    const y2 = cy + Math.sin(a) * (r + 22);
    rays += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${dark}" stroke-width="4" stroke-linecap="round"/>`;
  }
  return `<g>${rays}<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${dark}" opacity=".18"/></g>`;
}

function water(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="8" fill="#1764D8"/><circle cx="-7" cy="-7" r="4.6" fill="#DCEBFA" stroke="#1764D8" stroke-width="1.5"/><circle cx="7" cy="-7" r="4.6" fill="#DCEBFA" stroke="#1764D8" stroke-width="1.5"/></g>`;
}

function beeArt(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-4" cy="-18" rx="20" ry="12" fill="#DCEBFA" opacity=".8" transform="rotate(-24 -4 -18)"/>
    <ellipse cx="10" cy="-20" rx="16" ry="9" fill="#DCEBFA" opacity=".65" transform="rotate(18 10 -20)"/>
    <ellipse rx="26" ry="18" fill="${C.gold}"/>
    <path d="M-8-17c8 6 8 28 0 34M8-17c8 6 8 28 0 34" fill="none" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="-26" cy="-2" r="10" fill="${C.ink}"/>
    <path d="M-32-10 40-24M-32-6 40 4M-32 2 38 20" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M-32-8c-8-6-12-12-12-18M-36-12c-8-2-14-2-18 0" fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="-49" cy="-22" r="3" fill="${C.ink}"/>
  </g>`;
}

const diagramFns = {
  shadow(lang) {
    const L = lang === 'en'
      ? { morning: 'Morning', noon: 'Noon', long: 'Long shadow', short: 'Short shadow', sunLow: 'Sun low', sunHigh: 'Sun high', ground: 'Ground' }
      : { morning: '早晨', noon: '正午', long: '影子长', short: '影子短', sunLow: '太阳低', sunHigh: '太阳高', ground: '地面' };
    return `
      <rect width="720" height="380" rx="22" fill="#FFF8E8"/>
      <line x1="0" y1="320" x2="720" y2="320" stroke="#E4C68C" stroke-width="4"/>
      <g stroke="#E9D4A8" stroke-width="2" opacity=".8">
        <path d="m40 320 6-10M80 320l6-10M120 320l6-10M160 320l6-10M200 320l6-10M240 320l6-10M280 320l6-10M320 320l6-10M360 320l6-10M400 320l6-10M440 320l6-10M480 320l6-10M520 320l6-10M560 320l6-10M600 320l6-10M640 320l6-10M680 320l6-10"/>
      </g>
      <line x1="360" y1="24" x2="360" y2="296" stroke="${C.line}" stroke-width="2" stroke-dasharray="4 10"/>
      ${txt(150, 44, L.morning, { size: 24, fill: C.brown, anchor: 'middle' })}
      ${txt(540, 44, L.noon, { size: 24, fill: C.brown, anchor: 'middle' })}
      ${sun(74, 196, 26)}
      ${txt(74, 262, L.sunLow, { size: 18, fill: C.orangeDeep, anchor: 'middle' })}
      ${sun(540, 82, 28)}
      ${txt(540, 148, L.sunHigh, { size: 18, fill: C.orangeDeep, anchor: 'middle' })}
      <polygon points="162,318 192,318 356,336 344,326" fill="${C.navy}" opacity=".2"/>
      <ellipse cx="540" cy="324" rx="60" ry="9" fill="${C.navy}" opacity=".2"/>
      <g>
        <rect x="169" y="252" width="16" height="68" rx="5" fill="${C.brown}"/>
        <circle cx="177" cy="222" r="44" fill="${C.green}"/>
        <circle cx="146" cy="242" r="27" fill="${C.green}"/>
        <circle cx="208" cy="240" r="29" fill="${C.green}"/>
        <circle cx="164" cy="214" r="9" fill="${C.greenDark}" opacity=".35"/>
        <circle cx="196" cy="236" r="7" fill="${C.greenDark}" opacity=".3"/>
      </g>
      <g>
        <rect x="532" y="264" width="14" height="56" rx="5" fill="${C.brown}"/>
        <circle cx="539" cy="238" r="38" fill="${C.green}"/>
        <circle cx="512" cy="256" r="23" fill="${C.green}"/>
        <circle cx="566" cy="254" r="25" fill="${C.green}"/>
        <circle cx="526" cy="232" r="8" fill="${C.greenDark}" opacity=".35"/>
      </g>
      <line x1="118" y1="196" x2="158" y2="216" stroke="${C.gold}" stroke-width="2.4" stroke-dasharray="3 6"/>
      <line x1="540" y1="118" x2="540" y2="198" stroke="${C.gold}" stroke-width="2.4" stroke-dasharray="3 6"/>
      <line x1="262" y1="304" x2="306" y2="326" stroke="${C.brown}" stroke-width="2" stroke-dasharray="3 5"/>
      ${label(214, 301, L.long, { fill: C.brown })}
      <line x1="612" y1="300" x2="566" y2="322" stroke="${C.brown}" stroke-width="2" stroke-dasharray="3 5"/>
      ${label(600, 296, L.short, { fill: C.brown })}
    `;
  },

  moon(lang) {
    const L = lang === 'en'
      ? { sun: 'Sun', earth: 'Earth', newMoon: 'New Moon', first: 'First Quarter', full: 'Full Moon', last: 'Last Quarter', note: 'Seen from above the North Pole', light: 'Sunlight' }
      : { sun: '太阳', earth: '地球', newMoon: '新月', first: '上弦月', full: '满月', last: '下弦月', note: '从北极上空俯视', light: '阳光' };
    const moonAt = (x, y, r = 17) => `
      <circle cx="${x}" cy="${y}" r="${r}" fill="#2A4A6E"/>
      <path d="M${x} ${y - r} A${r} ${r} 0 0 0 ${x} ${y + r} Z" fill="${C.cream}"/>
      <circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="1.6" opacity=".35"/>`;
    return `
      <rect width="720" height="380" rx="22" fill="#FFFBF1"/>
      ${txt(24, 36, L.note, { size: 19, fill: C.orangeDeep })}
      <line x1="112" y1="170" x2="320" y2="170" stroke="${C.gold}" stroke-width="3" marker-end="url(#ah-moon)"/>
      <line x1="112" y1="210" x2="300" y2="210" stroke="${C.gold}" stroke-width="3" marker-end="url(#ah-moon)"/>
      <line x1="112" y1="240" x2="320" y2="240" stroke="${C.gold}" stroke-width="3" marker-end="url(#ah-moon)"/>
      ${sun(66, 190, 30)}
      ${txt(66, 254, L.sun, { size: 22, fill: C.orangeDeep, anchor: 'middle' })}
      ${txt(190, 116, L.light, { size: 17, fill: C.orangeDeep, anchor: 'middle' })}
      <ellipse cx="390" cy="190" rx="212" ry="120" fill="none" stroke="${C.blue}" stroke-width="2" stroke-dasharray="5 9" opacity=".55"/>
      <circle cx="390" cy="190" r="48" fill="${C.blue}"/>
      <path d="M390 142a48 48 0 0 0 0 96c-14-12-21-29-21-48s7-36 21-48Z" fill="#3E8BE8"/>
      <path d="M360 168c10 4 16 2 24-4 8-6 16-6 24 2M366 214c8-2 14 0 20 6" fill="none" stroke="#8FC0F2" stroke-width="5" stroke-linecap="round"/>
      ${txt(390, 268, L.earth, { size: 22, fill: C.ink, anchor: 'middle' })}
      ${moonAt(178, 190)}
      ${moonAt(390, 70)}
      ${moonAt(602, 190)}
      ${moonAt(390, 310)}
      ${txt(178, 152, L.newMoon, { size: 20, fill: C.ink, anchor: 'middle' })}
      ${txt(390, 461 - 421, L.first, { size: 20, fill: C.ink, anchor: 'middle' })}
      ${txt(602, 152, L.full, { size: 20, fill: C.ink, anchor: 'middle' })}
      ${txt(390, 346, L.last, { size: 20, fill: C.ink, anchor: 'middle' })}
      <circle cx="178" cy="190" r="25" fill="none" stroke="${C.orange}" stroke-width="2" stroke-dasharray="3 5"/>
      <circle cx="602" cy="190" r="25" fill="none" stroke="${C.orange}" stroke-width="2" stroke-dasharray="3 5"/>
    `;
  },

  tree(lang) {
    const L = lang === 'en'
      ? { roots: 'Roots absorb water', up: 'Water travels up', leaves: 'Water leaves the leaves', sun: 'Sun' }
      : { roots: '根毛吸收水分', up: '水向上运输', leaves: '水从叶片蒸腾', sun: '太阳' };
    return `
      <rect width="720" height="380" rx="22" fill="#F4FAF4"/>
      <path d="M0 300h720v80H0Z" fill="#EFDFC6"/>
      <path d="M0 300h720" stroke="#D8BE9A" stroke-width="4"/>
      ${sun(626, 76, 32)}
      ${txt(626, 138, L.sun, { size: 18, fill: C.orangeDeep, anchor: 'middle' })}
      <path d="M350 300V152M370 300V152" stroke="${C.brown}" stroke-width="8" stroke-linecap="round"/>
      <path d="M344 296c-20 18-38 28-58 36M376 296c22 18 42 28 62 36M360 300v34M360 334c-18 10-30 20-40 32M360 334c18 10 30 20 40 32" fill="none" stroke="${C.brown}" stroke-width="6" stroke-linecap="round"/>
      <g stroke="${C.brown}" stroke-width="2" opacity=".75">
        <path d="M286 332c-6 8-12 12-20 14M274 332c-4 8-8 12-14 16M434 332c6 8 12 12 20 14M446 332c4 8 8 12 14 16M320 366c-6 6-12 10-20 12M400 366c6 6 12 10 20 12"/>
      </g>
      <circle cx="360" cy="128" r="88" fill="${C.green}"/>
      <circle cx="298" cy="164" r="52" fill="${C.green}"/>
      <circle cx="424" cy="160" r="56" fill="${C.green}"/>
      <circle cx="360" cy="86" r="44" fill="#3C9166"/>
      <circle cx="318" cy="118" r="14" fill="${C.greenDark}" opacity=".35"/>
      <circle cx="396" cy="140" r="11" fill="${C.greenDark}" opacity=".3"/>
      <circle cx="356" cy="182" r="10" fill="${C.greenDark}" opacity=".25"/>
      <line x1="360" y1="298" x2="360" y2="196" stroke="#8FB8E8" stroke-width="10" opacity=".35"/>
      <g stroke="${C.blue}" stroke-width="4" stroke-linecap="round" marker-end="url(#ah-tree-b)">
        <line x1="360" y1="294" x2="360" y2="238"/>
        <line x1="360" y1="250" x2="360" y2="196"/>
        <line x1="360" y1="196" x2="360" y2="152"/>
        <line x1="360" y1="196" x2="408" y2="164"/>
        <line x1="360" y1="196" x2="312" y2="160"/>
      </g>
      <g fill="${C.blue}">
        <circle cx="292" cy="342" r="3.4"/><circle cx="280" cy="350" r="3"/><circle cx="338" cy="368" r="3.2"/><circle cx="430" cy="344" r="3.2"/><circle cx="448" cy="350" r="2.8"/><circle cx="392" cy="366" r="3"/>
      </g>
      <g stroke="${C.blue}" stroke-width="4" stroke-linecap="round" fill="none" opacity=".8">
        <path d="M430 80c26-16 36-32 34-52M400 68c12-18 10-34 0-48M470 104c26-6 40-18 46-36"/>
      </g>
      <g fill="${C.blue}" opacity=".7">
        <circle cx="464" cy="28" r="3.4"/><circle cx="400" cy="20" r="3.2"/><circle cx="516" cy="68" r="3.4"/>
      </g>
      <line x1="232" y1="328" x2="296" y2="344" stroke="${C.brown}" stroke-width="2" stroke-dasharray="3 5"/>
      ${label(132, 332, L.roots, { fill: C.brown })}
      <line x1="452" y1="238" x2="380" y2="246" stroke="${C.blue}" stroke-width="2" stroke-dasharray="3 5"/>
      ${label(462, 242, L.up, { fill: C.blue })}
      <line x1="512" y1="170" x2="446" y2="140" stroke="${C.blue}" stroke-width="2" stroke-dasharray="3 5"/>
      ${label(498, 196, L.leaves, { fill: C.blue })}
    `;
  },

  hexagon(lang) {
    const L = lang === 'en'
      ? { hexTitle: 'Hexagons fit together', hexSub: 'No gaps, less wax', circleTitle: 'Circles leave gaps', circleSub: 'Wasted space', shared: 'Shared wall', noGap: 'No gaps', gaps: 'Gaps' }
      : { hexTitle: '六边形可以密铺', hexSub: '没有缝隙，更省蜂蜡', circleTitle: '圆形会留下空隙', circleSub: '浪费空间', shared: '共用边', noGap: '没有缝隙', gaps: '空隙' };
    const r = 32;
    const dx = Math.sqrt(3) * r;
    const centers = [[0, 0], [-dx, 0], [dx, 0], [-dx / 2, -1.5 * r], [dx / 2, -1.5 * r], [-dx / 2, 1.5 * r], [dx / 2, 1.5 * r]];
    const cx0 = 188;
    const cy0 = 202;
    const hexes = centers.map(([x, y]) => {
      const cx = cx0 + x;
      const cy = cy0 + y;
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 180) * (60 * i - 30);
        pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
      }
      return `<polygon points="${pts.join(' ')}" fill="#FFFDF6" stroke="${C.brown}" stroke-width="3"/>`;
    }).join('');
    const circles = centers.map(([x, y], i) => {
      const cx = 536 + x;
      const cy = cy0 + y;
      return `<circle cx="${cx}" cy="${cy}" r="29" fill="${i === 0 ? '#FFF3D4' : '#FFFDF6'}" stroke="${C.blue}" stroke-width="3"/>`;
    }).join('');
    return `
      <rect width="720" height="380" rx="22" fill="#FFF9E9"/>
      <line x1="360" y1="36" x2="360" y2="336" stroke="${C.line}" stroke-width="2" stroke-dasharray="4 10"/>
      ${txt(188, 52, L.hexTitle, { size: 22, fill: C.brown, anchor: 'middle' })}
      ${txt(188, 78, L.hexSub, { size: 17, fill: C.brown, anchor: 'middle', opacity: .8, weight: 600 })}
      <g>${hexes}</g>
      <g stroke="${C.orange}" stroke-width="5" stroke-linecap="round">
        <line x1="${cx0 + r * Math.cos(-Math.PI / 6)}" y1="${cy0 + r * Math.sin(-Math.PI / 6)}" x2="${cx0 + r * Math.cos(Math.PI / 6)}" y2="${cy0 + r * Math.sin(Math.PI / 6)}"/>
      </g>
      <circle cx="${cx0 + r * 0.87}" cy="${cy0}" r="4" fill="${C.orange}"/>
      ${txt(536, 52, L.circleTitle, { size: 22, fill: C.blue, anchor: 'middle' })}
      ${txt(536, 78, L.circleSub, { size: 17, fill: C.blue, anchor: 'middle', opacity: .8, weight: 600 })}
      <g>${circles}</g>
      <g fill="${C.orange}">
        <circle cx="536" cy="184" r="5"/><circle cx="508" cy="216" r="5"/><circle cx="564" cy="216" r="5"/><circle cx="508" cy="152" r="4.2"/><circle cx="564" cy="152" r="4.2"/>
      </g>
      <line x1="470" y1="262" x2="508" y2="220" stroke="${C.orange}" stroke-width="2" stroke-dasharray="3 5"/>
      ${txt(462, 278, L.gaps, { size: 17, fill: C.orangeDeep, anchor: 'middle' })}
      ${txt(188, 352, L.noGap, { size: 17, fill: C.brown, anchor: 'middle' })}
      <path d="M120 344h136" stroke="${C.brown}" stroke-width="2" stroke-dasharray="3 5" opacity=".7"/>
    `;
  },

  circuit(lang) {
    const L = lang === 'en'
      ? { bulb: 'Bulb', battery: 'Battery', switch: 'Switch', current: 'Current', loop: 'Closed loop' }
      : { bulb: '灯泡', battery: '电池', switch: '开关', current: '电流方向', loop: '闭合回路' };
    return `
      <rect width="720" height="380" rx="22" fill="#F3F7FD"/>
      <rect x="24" y="24" width="132" height="38" rx="19" fill="${C.blue}"/>
      ${txt(90, 50, L.loop, { size: 17, fill: C.white, anchor: 'middle' })}
      <path d="M180 120h166M374 120h206M580 120v60M580 230v70M580 300H412M308 300H180M180 300V120" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="360" cy="88" r="34" fill="${C.cream}" stroke="${C.ink}" stroke-width="5"/>
      <path d="M348 116h24v10a8 8 0 0 1-8 8h-8a8 8 0 0 1-8-8Z" fill="${C.ink}"/>
      <path d="M346 92c4-12 10-12 14 0s10 12 14 0" fill="none" stroke="${C.orangeDeep}" stroke-width="3.4" stroke-linecap="round"/>
      <g stroke="${C.gold}" stroke-width="4" stroke-linecap="round">
        <path d="M360 38v-12M312 54l-8-8M408 54l8-8M296 88h-14M424 88h14M316 112l-6 8M404 112l6 8"/>
      </g>
      <line x1="330" y1="286" x2="330" y2="314" stroke="${C.ink}" stroke-width="6"/>
      <line x1="352" y1="296" x2="352" y2="304" stroke="${C.ink}" stroke-width="6"/>
      <line x1="372" y1="286" x2="372" y2="314" stroke="${C.ink}" stroke-width="6"/>
      <line x1="394" y1="296" x2="394" y2="304" stroke="${C.ink}" stroke-width="6"/>
      <rect x="312" y="278" width="100" height="44" rx="6" fill="${C.white}" stroke="${C.line}" stroke-width="2"/>
      <circle cx="580" cy="190" r="7" fill="${C.ink}"/>
      <circle cx="580" cy="226" r="7" fill="${C.ink}"/>
      <path d="M580 190 572 224" stroke="${C.orangeDeep}" stroke-width="6" stroke-linecap="round"/>
      <g stroke="${C.orange}" stroke-width="4" fill="none" stroke-linecap="round">
        <path d="M250 120h20" marker-end="url(#ah-circuit)"/>
        <path d="M580 250v22" marker-end="url(#ah-circuit)"/>
        <path d="M530 300h-20" marker-end="url(#ah-circuit)"/>
        <path d="M180 260v-22" marker-end="url(#ah-circuit)"/>
      </g>
      ${txt(420, 58, L.bulb, { size: 20, fill: C.brown })}
      <line x1="416" y1="62" x2="392" y2="72" stroke="${C.brown}" stroke-width="2" stroke-dasharray="3 4"/>
      ${txt(358, 354, L.battery, { size: 20, fill: C.brown, anchor: 'middle' })}
      <line x1="358" y1="338" x2="358" y2="324" stroke="${C.brown}" stroke-width="2" stroke-dasharray="3 4"/>
      ${txt(606, 214, L.switch, { size: 20, fill: C.brown })}
      <line x1="602" y1="210" x2="590" y2="208" stroke="${C.brown}" stroke-width="2" stroke-dasharray="3 4"/>
      ${txt(240, 158, L.current, { size: 18, fill: C.orangeDeep })}
      <path d="M298 158h-38" stroke="${C.orangeDeep}" stroke-width="2" stroke-dasharray="3 4"/>
    `;
  },

  sky(lang) {
    const L = lang === 'en'
      ? { sun: 'Sunlight', scatter: 'Air scatters blue light', red: 'Red light comes through', sky: 'We see a blue sky', air: 'Atmosphere' }
      : { sun: '太阳光', scatter: '空气把蓝光散射开', red: '红光穿过大气', sky: '我们看见蓝天', air: '大气层' };
    return `
      <rect width="720" height="380" rx="22" fill="#EAF4FF"/>
      <path d="M0 380V306c120-26 240-26 360 0s240 26 360 0v74Z" fill="#BFE3CF"/>
      <path d="M0 320h720" stroke="#A7D4BA" stroke-width="3"/>
      ${sun(76, 84, 28)}
      ${txt(76, 142, L.sun, { size: 18, fill: C.orangeDeep, anchor: 'middle' })}
      <path d="M116 116 320 196" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
      <g fill="${C.blue}" opacity=".85">
        <circle cx="300" cy="162" r="5"/><circle cx="352" cy="188" r="4"/><circle cx="386" cy="150" r="5"/><circle cx="330" cy="222" r="4"/><circle cx="410" cy="204" r="4"/>
      </g>
      <g stroke="${C.blue}" stroke-width="4" stroke-linecap="round" marker-end="url(#ah-sky-b)">
        <line x1="318" y1="190" x2="430" y2="120"/>
        <line x1="318" y1="190" x2="470" y2="190"/>
        <line x1="318" y1="190" x2="430" y2="260"/>
        <line x1="318" y1="190" x2="240" y2="120"/>
        <line x1="318" y1="190" x2="210" y2="196"/>
        <line x1="318" y1="190" x2="240" y2="262"/>
        <line x1="318" y1="190" x2="320" y2="100"/>
        <line x1="318" y1="190" x2="330" y2="286"/>
      </g>
      <circle cx="318" cy="190" r="12" fill="${C.cream}" stroke="${C.gold}" stroke-width="4"/>
      ${txt(486, 98, L.scatter, { size: 20, fill: C.blue })}
      <path d="M484 108 448 128" stroke="${C.blue}" stroke-width="2" stroke-dasharray="3 5"/>
      <path d="M320 196 470 320" stroke="#E4573D" stroke-width="5" stroke-linecap="round"/>
      <path d="M470 320h-2" stroke="#E4573D" stroke-width="5"/>
      ${txt(430, 298, L.red, { size: 18, fill: '#C24A33' })}
      <g transform="translate(596 300)">
        <circle cx="0" cy="-42" r="12" fill="${C.ink}"/>
        <path d="M0-30v26M0-24l-16 10M0-24l16 10M0-4l-10 18M0-4l10 18" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
      </g>
      <path d="M562 246c-12-10-22-26-24-44" fill="none" stroke="${C.orangeDeep}" stroke-width="2" stroke-dasharray="3 5"/>
      ${txt(536, 190, L.sky, { size: 18, fill: C.orangeDeep, anchor: 'middle' })}
      ${txt(26, 366, L.air, { size: 16, fill: C.blue, opacity: .8, weight: 600 })}
      <path d="M96 360h54" stroke="${C.blue}" stroke-width="2" stroke-dasharray="3 5" opacity=".6"/>
    `;
  },

  earthspin(lang) {
    const L = lang === 'en'
      ? { spin: 'Earth spins', you: 'You are here', together: 'Everything turns together', feel: 'so we do not feel it' }
      : { spin: '地球自转', you: '你在这里', together: '万物一起转', feel: '所以我们感觉不到' };
    return `
      <rect width="720" height="380" rx="22" fill="#EAF4FF"/>
      <ellipse cx="360" cy="208" rx="190" ry="64" fill="none" stroke="${C.blue}" stroke-width="3" stroke-dasharray="5 10" opacity=".45" transform="rotate(-12 360 208)"/>
      <circle cx="360" cy="210" r="132" fill="${C.blue}"/>
      <path d="M360 78a132 132 0 0 0 0 264c-26-30-40-72-40-132S334 108 360 78Z" fill="#3E8BE8"/>
      <path d="M330 160c20 6 34 2 48-10 14-12 30-10 44 4M338 222c18-6 32-2 44 10 10 10 24 12 38 6M300 260c24-2 40 6 54 22" fill="none" stroke="${C.green}" stroke-width="12" stroke-linecap="round" opacity=".8"/>
      <line x1="360" y1="44" x2="360" y2="352" stroke="${C.ink}" stroke-width="3" stroke-dasharray="8 8" opacity=".35"/>
      <path d="M452 120a108 108 0 0 1 0 176" fill="none" stroke="${C.orangeDeep}" stroke-width="5" stroke-linecap="round" marker-end="url(#ah-earthspin)"/>
      <path d="M468 150a128 128 0 0 1 0 120" fill="none" stroke="${C.orange}" stroke-width="3" stroke-linecap="round" opacity=".5"/>
      <circle cx="360" cy="62" r="13" fill="${C.orangeDeep}"/>
      <path d="M360 75v22M360 82l-14 10M360 82l14 10M360 97l-10 18M360 97l10 18" stroke="${C.orangeDeep}" stroke-width="5" stroke-linecap="round"/>
      <path d="M398 56c18-12 40-8 48 6" fill="none" stroke="${C.orangeDeep}" stroke-width="2" stroke-dasharray="3 5"/>
      ${txt(452, 60, L.you, { size: 19, fill: C.orangeDeep })}
      ${txt(500, 100, L.spin, { size: 22, fill: C.orangeDeep })}
      <path d="M498 108 470 122" stroke="${C.orangeDeep}" stroke-width="2" stroke-dasharray="3 5"/>
      <line x1="176" y1="92" x2="266" y2="118" stroke="${C.brown}" stroke-width="2" stroke-dasharray="3 5"/>
      ${txt(24, 88, L.together, { size: 21, fill: C.brown })}
      ${txt(24, 114, L.feel, { size: 19, fill: C.brown, weight: 600, opacity: .85 })}
      <g transform="translate(196 326)">
        <path d="M0 22h64l-8 20H8Z" fill="${C.cream}" stroke="${C.brown}" stroke-width="2"/>
        <rect x="32" y="-2" width="24" height="20" rx="2" fill="${C.cream}" stroke="${C.brown}" stroke-width="2"/>
        <path d="M20 22v20M44 22v20" stroke="${C.brown}" stroke-width="5" stroke-linecap="round"/>
      </g>
      ${txt(240, 368, lang === 'en' ? 'A house on the ground' : '地面上的房子也一样', { size: 15, fill: C.brown, anchor: 'middle', weight: 600, opacity: .8 })}
    `;
  },

  bee(lang) {
    const L = lang === 'en'
      ? { hive: 'Hive', flowers: 'Flowers', sun: 'Sun', dance: 'Waggle dance shows the angle', angle: 'angle' }
      : { hive: '蜂巢', flowers: '花丛', sun: '太阳', dance: '摇摆舞指出角度', angle: '角度' };
    return `
      <rect width="720" height="380" rx="22" fill="#FFF8E8"/>
      ${sun(74, 66, 24)}
      ${txt(74, 118, L.sun, { size: 17, fill: C.orangeDeep, anchor: 'middle' })}
      <g transform="translate(128 210)">
        <path d="M0 30c0-38 24-58 54-58s54 20 54 58c0 34-20 54-54 54S0 64 0 30Z" fill="#E8B96A"/>
        <path d="M4 44c26-10 54-10 100 0M8 62c24-8 50-8 92 0" fill="none" stroke="${C.brown}" stroke-width="4" opacity=".5"/>
        <path d="M30 32l12-10 12 10v14H30ZM62 32l12-10 12 10v14H62Z" fill="#FFF8E8" stroke="${C.brown}" stroke-width="2"/>
        <path d="M44 78h20v12H44Z" fill="${C.brown}"/>
      </g>
      ${txt(182, 314, L.hive, { size: 20, fill: C.brown, anchor: 'middle' })}
      <g transform="translate(586 286)">
        <path d="M0 0c-6-16 2-28 14-30M24 0c-4-18 6-30 20-30M48 0c-4-16 4-26 16-28" fill="none" stroke="${C.green}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="10" cy="-32" r="12" fill="${C.orange}"/><circle cx="10" cy="-32" r="5" fill="${C.gold}"/>
        <circle cx="46" cy="-32" r="12" fill="${C.plum}"/><circle cx="46" cy="-32" r="5" fill="${C.gold}"/>
        <circle cx="66" cy="-30" r="10" fill="${C.orange}"/><circle cx="66" cy="-30" r="4" fill="${C.gold}"/>
        <path d="M-4 2h82" stroke="${C.green}" stroke-width="5" stroke-linecap="round"/>
      </g>
      ${txt(620, 330, L.flowers, { size: 20, fill: C.green, anchor: 'middle' })}
      <line x1="156" y1="196" x2="560" y2="288" stroke="${C.orangeDeep}" stroke-width="3" stroke-dasharray="6 8"/>
      <line x1="156" y1="196" x2="70" y2="90" stroke="${C.gold}" stroke-width="3" stroke-dasharray="4 8"/>
      <path d="M126 152a58 58 0 0 1 44 26" fill="none" stroke="${C.orangeDeep}" stroke-width="2.4"/>
      ${txt(120, 140, L.angle, { size: 16, fill: C.orangeDeep, anchor: 'middle' })}
      <g transform="translate(334 212) rotate(22)">
        ${beeArt(0, 0, 0.9)}
      </g>
      <path d="M300 224c26 12 58 12 84 0" fill="none" stroke="${C.ink}" stroke-width="2" stroke-dasharray="2 6" opacity=".5"/>
      ${txt(354, 268, L.dance, { size: 19, fill: C.ink, anchor: 'middle' })}
      <path d="M312 276 268 286M404 276 448 286" stroke="${C.ink}" stroke-width="2" stroke-dasharray="3 5"/>
      ${txt(234, 302, '8', { size: 20, fill: C.orangeDeep, anchor: 'middle' })}
      ${txt(478, 302, '8', { size: 20, fill: C.orangeDeep, anchor: 'middle' })}
      <g stroke="${C.orangeDeep}" stroke-width="2.5" fill="none" opacity=".65">
        <path d="M254 294c-8-6-16-6-24 0s-16 6-24 0M450 294c8-6 16-6 24 0s16 6 24 0"/>
      </g>
    `;
  },

  nomoon(lang) {
    const L = lang === 'en'
      ? { sun: 'Sun', earth: 'Earth', moon: 'Moon gone (imaginary)', tide: 'Smaller tides', sunTide: 'The Sun still pulls gently', orbit: 'Old Moon orbit' }
      : { sun: '太阳', earth: '地球', moon: '月亮不见了（假想）', tide: '潮汐变小', sunTide: '太阳仍轻轻拉扯', orbit: '原来的月球轨道' };
    return `
      <rect width="720" height="380" rx="22" fill="#F2F7FD"/>
      ${sun(66, 190, 30)}
      ${txt(66, 252, L.sun, { size: 20, fill: C.orangeDeep, anchor: 'middle' })}
      <line x1="104" y1="190" x2="250" y2="190" stroke="${C.gold}" stroke-width="3" marker-end="url(#ah-nomoon)"/>
      <circle cx="380" cy="190" r="100" fill="${C.blue}"/>
      <path d="M380 90a100 100 0 0 0 0 200c-22-24-34-58-34-100s12-76 34-100Z" fill="#3E8BE8"/>
      <path d="M338 146c16 6 28 2 40-8 12-10 26-8 38 4M344 224c16-4 28 0 38 10 8 8 20 10 32 4" fill="none" stroke="${C.green}" stroke-width="10" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="282" cy="190" rx="40" ry="58" fill="#8FC0F2" opacity=".55"/>
      <ellipse cx="478" cy="190" rx="40" ry="58" fill="#8FC0F2" opacity=".55"/>
      <ellipse cx="380" cy="190" rx="100" ry="100" fill="none" stroke="${C.blue}" stroke-width="2" opacity=".3"/>
      ${txt(380, 312, L.earth, { size: 20, fill: C.ink, anchor: 'middle' })}
      <ellipse cx="380" cy="190" rx="252" ry="112" fill="none" stroke="${C.plum}" stroke-width="2.5" stroke-dasharray="5 9" opacity=".6"/>
      <circle cx="632" cy="190" r="30" fill="none" stroke="${C.plum}" stroke-width="3" stroke-dasharray="6 7"/>
      <path d="M632 172a30 30 0 0 1 0 36" fill="none" stroke="${C.plum}" stroke-width="3" stroke-linecap="round" opacity=".5"/>
      ${txt(600, 142, L.moon, { size: 18, fill: C.plum, anchor: 'middle' })}
      <line x1="632" y1="212" x2="632" y2="232" stroke="${C.plum}" stroke-width="2" stroke-dasharray="3 5"/>
      ${txt(610, 300, L.orbit, { size: 15, fill: C.plum, opacity: .8, weight: 600 })}
      ${txt(282, 282, L.tide, { size: 18, fill: C.blue, anchor: 'middle' })}
      <line x1="262" y1="262" x2="282" y2="238" stroke="${C.blue}" stroke-width="2" stroke-dasharray="3 5"/>
      ${txt(486, 120, L.sunTide, { size: 16, fill: C.orangeDeep, weight: 600 })}
      <line x1="480" y1="130" x2="450" y2="152" stroke="${C.orangeDeep}" stroke-width="2" stroke-dasharray="3 5"/>
    `;
  },

  ice(lang) {
    const L = lang === 'en'
      ? { ice: 'Ice', water: 'Water', above: 'About 1/10 above water', open: 'Ice: open hexagon pattern', loose: 'Water: molecules move freely', molecule: 'water molecule' }
      : { ice: '冰', water: '水', above: '约 1/10 露出水面', open: '冰：分子排成六边形', loose: '水：分子更自由', molecule: '水分子' };
    const molHex = [];
    const cx0 = 486;
    const cy0 = 242;
    const rr = 46;
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      molHex.push([cx0 + Math.cos(a) * rr, cy0 + Math.sin(a) * rr]);
    }
    const loose = [[442, 300], [478, 320], [512, 302], [548, 318], [524, 280], [462, 276], [566, 286], [582, 336]];
    return `
      <rect width="720" height="380" rx="22" fill="#EFF8FB"/>
      <path d="M154 96h212l-18 30v148a22 22 0 0 1-22 22h-132a22 22 0 0 1-22-22V126Z" fill="#DFF2FB" stroke="${C.navy}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M176 200h176v72a20 20 0 0 1-20 20h-136a20 20 0 0 1-20-20Z" fill="#BEE3F5"/>
      <path d="M176 200h176" stroke="${C.blue}" stroke-width="3" opacity=".5"/>
      <g transform="rotate(-8 262 186)">
        <rect x="206" y="168" width="112" height="66" rx="12" fill="#F4FCFF" stroke="#9CCFE8" stroke-width="3"/>
        <rect x="218" y="180" width="40" height="14" rx="7" fill="#fff"/>
        <path d="M266 208h34M266 218h24" stroke="#BCE4F5" stroke-width="5" stroke-linecap="round"/>
      </g>
      <line x1="366" y1="200" x2="410" y2="200" stroke="${C.navy}" stroke-width="2" stroke-dasharray="4 6"/>
      ${txt(430, 205, L.above, { size: 17, fill: C.navy, weight: 600 })}
      ${txt(202, 280, L.ice, { size: 19, fill: C.navy, weight: 700 })}
      <path d="M242 274 252 240" stroke="${C.navy}" stroke-width="2" stroke-dasharray="3 4" opacity=".6"/>
      ${txt(202, 330, L.water, { size: 19, fill: C.blue, weight: 700 })}
      <path d="M244 324 300 306" stroke="${C.blue}" stroke-width="2" stroke-dasharray="3 4" opacity=".6"/>
      ${txt(486, 60, L.open, { size: 19, fill: C.navy, anchor: 'middle' })}
      <g>
        <circle cx="${cx0}" cy="${cy0}" r="58" fill="#DDF1F8"/>
        <g stroke="${C.blue}" stroke-width="2.4" stroke-dasharray="4 5">
          ${molHex.map(([x, y], i) => {
            const [nx, ny] = molHex[(i + 1) % 6];
            return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}"/>`;
          }).join('')}
        </g>
        ${molHex.map(([x, y]) => water(x, y, 0.8)).join('')}
      </g>
      ${txt(486, 372, L.loose, { size: 19, fill: C.blue, anchor: 'middle' })}
      <g>
        ${loose.map(([x, y]) => water(x, y, 0.75)).join('')}
      </g>
      <g stroke="${C.blue}" stroke-width="2" fill="none" opacity=".5">
        <path d="M432 268c6-6 10-6 16 0M548 270c6-6 10-6 16 0M492 306c6-6 10-6 16 0"/>
      </g>
    `;
  },

  twinkle(lang) {
    const L = lang === 'en'
      ? { star: 'Star', air: 'Moving air bends the light', eye: 'Our eyes see twinkling', path: 'Bent starlight' }
      : { star: '星星', air: '流动的空气让光线弯折', eye: '我们看到的闪烁', path: '弯折的星光' };
    return `
      <rect width="720" height="380" rx="22" fill="#0B2548"/>
      <g fill="${C.darkText}">
        <circle cx="72" cy="64" r="1.8"/><circle cx="160" cy="52" r="1.4"/><circle cx="300" cy="40" r="1.9"/><circle cx="380" cy="74" r="1.4"/><circle cx="470" cy="44" r="1.7"/><circle cx="610" cy="80" r="2"/><circle cx="670" cy="46" r="1.5"/><circle cx="120" cy="150" r="1.4"/><circle cx="240" cy="120" r="1.6"/><circle cx="640" cy="180" r="1.5"/>
      </g>
      <circle cx="214" cy="104" r="42" fill="${C.gold}" opacity=".18"/>
      <path d="M214 54c5 30 20 45 50 50-30 5-45 20-50 50-5-30-20-45-50-50 30-5 45-20 50-50Z" fill="${C.cream}"/>
      <path d="M214 78c2.4 14 9.6 21.6 24 24-14.4 2.4-21.6 9.6-24 24-2.4-14.4-9.6-21.6-24-24 14.4-2.4 21.6-9.6 24-24Z" fill="${C.gold}"/>
      ${txt(214, 190, L.star, { size: 20, fill: C.darkText, anchor: 'middle' })}
      <g stroke="#3C6698" stroke-width="3" fill="none" opacity=".8">
        <path d="M0 232c60-18 120-18 180 0s120 18 180 0 120-18 180 0 120 18 180 0"/>
        <path d="M0 258c60 18 120 18 180 0s120-18 180 0 120 18 180 0 120-18 180 0"/>
        <path d="M0 284c60-18 120-18 180 0s120 18 180 0 120-18 180 0 120 18 180 0"/>
      </g>
      <path d="M214 150c40 24 60 62 66 104 6 40 34 66 80 78" fill="none" stroke="${C.orange}" stroke-width="4.5" stroke-dasharray="7 7" stroke-linecap="round"/>
      <g stroke="${C.darkText}" stroke-width="3" fill="none" opacity=".7">
        <path d="M332 244c10-8 20-8 30 0M392 282c10-8 20-8 30 0M444 318c10-8 20-8 30 0"/>
      </g>
      <line x1="214" y1="150" x2="280" y2="248" stroke="${C.gold}" stroke-width="2" stroke-dasharray="2 8" opacity=".5"/>
      ${txt(404, 120, L.air, { size: 19, fill: C.darkText })}
      <path d="M400 130 350 244" stroke="${C.darkText}" stroke-width="2" stroke-dasharray="3 6" opacity=".5"/>
      ${txt(500, 312, L.path, { size: 17, fill: C.orange, weight: 600 })}
      <path d="M494 302 404 288" stroke="${C.orange}" stroke-width="2" stroke-dasharray="3 5"/>
      <g transform="translate(586 300)">
        <path d="M-26 0c0-18 12-30 26-30s26 12 26 30" fill="none" stroke="${C.darkText}" stroke-width="3"/>
        <circle cx="0" cy="-4" r="11" fill="${C.darkText}"/>
        <circle cx="0" cy="-4" r="5" fill="${C.navy}"/>
        <path d="M-18-22c4-8 10-12 18-12" fill="none" stroke="${C.darkText}" stroke-width="3" stroke-linecap="round"/>
      </g>
      ${txt(586, 348, L.eye, { size: 17, fill: C.darkText, anchor: 'middle', weight: 600 })}
    `;
  }
};

export function diagram(key, lang = 'zh') {
  const fn = diagramFns[key];
  if (!fn) return '';
  const dark = key === 'twinkle';
  const title = (titles[key] || {})[lang] || key;
  return `<svg class="diagram-svg${dark ? ' diagram-dark' : ''}" viewBox="0 0 720 380" role="img" aria-label="${title}">
    <defs>${arrowDef(key, C.orange)}${arrowDef(key + '-b', C.blue)}</defs>
    ${fn(lang)}
  </svg>`;
}

export function diagramTitle(key, lang = 'zh') {
  return (titles[key] || {})[lang] || key;
}

/* 《红灯停》 可定制书架 8 · 新词：红灯  (故事: docs/十个新故事.md 第 3 个；2026-12 新画风)
   用到的车：挖掘机、小卡车、警车
   {警:全}教规则，{挖}拦住要冲过去的{卡}。
   地图：小镇的大街从左到右；大家从左边来，在红绿灯前面停；横着的马路从远处通到我们面前（大车从那里来）；对面（右边）有小花。
   时间：早上 → 中午 → 傍晚 → 晚上。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320';

  // ---------- 红绿灯 ----------
  // a traffic light standing at (x, base), 480 tall at s = 1. lit: 'red' | 'yellow' | 'green' | 'all'. Unlit lamps are dim.
  const LAMPS = [['red', '#E0352B', '#6B4A46'], ['yellow', '#F2C230', '#6E6650'], ['green', '#4CB04A', '#4A5E4E']];
  const lampY = (base, s, i) => base - 480 * s + (40 + i * 75) * s;
  const tlight = (x, lit = 'red', s = 1, base = 560, glow = 1) => `<g transform="translate(${x} ${base}) scale(${s})">` +
    `<rect x="-34" y="-16" width="68" height="20" rx="6" fill="#5E5A56" stroke="${INK}" stroke-width="6"/><rect x="-12" y="-254" width="24" height="242" fill="#7A7570" stroke="${INK}" stroke-width="7"/>` +
    LAMPS.map(([name, on], i) => lit === name ? `<circle cx="0" cy="${-440 + i * 75}" r="${120 * glow}" fill="${on}" opacity=".16"/><circle cx="0" cy="${-440 + i * 75}" r="${88 * glow}" fill="${on}" opacity=".2"/>` : '').join('') +
    `<rect x="-58" y="-480" width="116" height="230" rx="22" fill="#3B3734" stroke="${INK}" stroke-width="8"/>` +
    LAMPS.map(([name, on, off], i) => {
      const y = -440 + i * 75, isOn = lit === 'all' || lit === name;
      return (isOn ? `<circle cx="0" cy="${y}" r="42" fill="${on}" opacity=".4"/>` : '') + `<circle cx="0" cy="${y}" r="29" fill="${isOn ? on : off}" stroke="${INK}" stroke-width="6"/>` +
        (isOn ? `<path d="M -14 ${y - 10} q 6 -10 16 -12" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity=".8"/>` : '');
    }).join('') + '</g>';

  // ---------- 小镇 ----------
  const WALLS = { morning: ['#F2CBA8', '#EFB5A6', '#C3D8C6', '#F4DFA8', '#B9CDE0'], noon: ['#F5C79B', '#EBA698', '#B5D6BE', '#F6DC93', '#A8C6E2'], dusk: ['#B98283', '#A06A80', '#8D8093', '#C29678', '#7D7299'], night: ['#2F3D66', '#384875', '#2A3659', '#3E4A72', '#313B5E'] };
  // one far building, no outline. roof: 0 flat, 1 pointed, 2 round
  const bld = (x, base, w, h, i, t, roof = 0) => {
    const c = WALLS[t][i % 5], top = t === 'night' ? '#222C4C' : t === 'dusk' ? '#6B4A68' : ['#D8694F', '#5E8FC4', '#8A9E6A', '#C9854C', '#B0655E'][i % 5];
    const win = t === 'night' ? '#FFD874' : t === 'dusk' ? '#FFD99A' : '#E8F5FA';
    let s = roof === 1 ? `<path d="M ${x - 10} ${base - h + 2} L ${x + w / 2} ${base - h - w * 0.42} L ${x + w + 10} ${base - h + 2} Z" fill="${top}"/>` : roof === 2 ? `<path d="M ${x} ${base - h + 2} A ${w / 2} ${w * 0.4} 0 0 1 ${x + w} ${base - h + 2} Z" fill="${top}"/>` : `<rect x="${x - 6}" y="${base - h - 12}" width="${w + 12}" height="16" fill="${top}"/>`;
    s += `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${c}"/>`;
    const n = Math.max(1, Math.round(w / 55)), gap = w / n;
    for (let r = 0; r * 56 + 60 < h; r++) for (let k = 0; k < n; k++) if (t !== 'night' || (i * 3 + r * 5 + k * 7) % 4) s += `<rect x="${x + gap * k + gap / 2 - 13}" y="${base - h + 22 + r * 56}" width="26" height="32" rx="4" fill="${win}" opacity="${t === 'night' ? 0.95 : 0.85}"/>`;
    return s;
  };
  // a shop at street level with a striped awning
  const shop = (x, base, w, h, i, t) => {
    const a = t === 'night' ? '#4A5A8C' : t === 'dusk' ? '#C4685E' : ['#E46A5E', '#5E9FC4', '#E8A03C'][i % 3], n = 6, st = (w + 16) / n;
    return bld(x, base, w, h, i, t, i % 3) + `<rect x="${x + 14}" y="${base - 58}" width="${w - 70}" height="44" rx="5" fill="${t === 'night' || t === 'dusk' ? '#FFD874' : '#DDF0F6'}"/><rect x="${x + w - 44}" y="${base - 58}" width="30" height="58" fill="${t === 'night' ? '#1F2747' : '#8A6244'}"/>` +
      Array.from({ length: n }, (_, k) => `<path d="M ${x - 8 + st * k} ${base - 86} h ${st} v 24 a ${st / 2} 10 0 0 1 ${-st} 0 Z" fill="${k % 2 ? (t === 'night' ? '#8C98C0' : '#FFF6E3') : a}"/>`).join('');
  };
  // the street with a crossing. y = top edge of the main street, h = its height; the side road runs from far away (vx, hz) down between x0 and x1
  const ROAD = { morning: '#BDB6AA', noon: '#BDB6AA', dusk: '#A89A97', night: '#5B6072' }, WALK = { morning: '#E6DCCB', noon: '#E6DCCB', dusk: '#C9A79A', night: '#48506E' };
  const street = (t, { y = 500, h = 210, x0 = 1200, x1 = 1500, vx = (x0 + x1) / 2, hz = 360, bars = 0 } = {}) => {
    const n = bars || Math.max(3, Math.round((x1 - x0) / 78)), st = (x1 - x0) / n, b = st * 0.52, k = 24;
    return `<rect y="${hz}" width="1920" height="${700 - hz}" fill="${WALK[t]}"/><path d="M 0 ${hz + 3} H 1920" stroke="${t === 'night' ? '#39415F' : '#CFC3AF'}" stroke-width="6"/>` + S.lane(0, 1920, y, h + 30, t).replace(/<path d="M 40[^>]*\/>/, '') +
      `<path d="M ${vx - 26} ${hz} L ${x0} ${y + 10} H ${x1} L ${vx + 26} ${hz} Z" fill="${ROAD[t]}"/><rect x="${x0 - 2}" y="${y - 6}" width="${x1 - x0 + 4}" height="24" fill="${ROAD[t]}"/><path d="M ${vx - 26} ${hz} L ${x0} ${y} M ${vx + 26} ${hz} L ${x1} ${y}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` +
      Array.from({ length: n }, (_, i) => { const x = x0 + st * i + (st - b) / 2; return `<path d="M ${x} ${y + 26} h ${b} l ${(i - n / 2) * k * 0.3} ${h - 50} h ${-b - 8} Z" fill="#FFFFFF" opacity="${t === 'night' ? 0.75 : 0.95}"/>`; }).join('') +
      `<path d="M ${x0 - 34} ${y + 20} l -10 ${h - 36}" stroke="#FFFFFF" stroke-width="16" opacity="${t === 'night' ? 0.75 : 0.95}"/>`;
  };
  const sky = (t, sunAt, r, g = 420) => S.land(t, g, { sunAt, r, hills: 0, near: false });
  const trees = (list, t) => list.map(([x, y, s]) => S.farTree(x, y, s, t)).join('');
  // the flower bed on the other side of the road
  const bed = (x0, x1, y, list) => `<path d="M ${x0} ${y} Q ${x0 + 14} ${y - 34} ${x0 + 60} ${y - 34} H ${x1 - 50} Q ${x1 - 10} ${y - 34} ${x1} ${y} Z" fill="#6FB24A" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` + list.map(([x, dy, s, c]) => S.flower(x, y + dy, s, { color: c })).join('');

  // the big truck seen from the front, with no face: grey box, orange cab. (x, base) = middle between the front wheels, about 570 tall
  const frontTruck = (x, base, s = 1) => `<g transform="translate(${x} ${base}) scale(${s})" stroke="${INK}" stroke-width="9" stroke-linejoin="round">` +
    `<rect x="-186" y="-60" width="66" height="66" rx="16" fill="#3A3633"/><rect x="120" y="-60" width="66" height="66" rx="16" fill="#3A3633"/>` +
    `<rect x="-206" y="-570" width="412" height="440" rx="14" fill="#B4AFA8"/><path d="M -176 -532 H 176 M -176 -500 H 176" stroke="#8F8A84" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M -170 -60 V -390 Q -170 -450 -110 -450 H 110 Q 170 -450 170 -390 V -60 Z" fill="#FF8A3D"/>` +
    [-90, -45, 0, 45, 90].map(d => `<circle cx="${d}" cy="-464" r="10" fill="#FFE27A" stroke-width="5"/>`).join('') +
    `<path d="M -142 -250 L -128 -396 Q -126 -412 -108 -412 H 108 Q 126 -412 128 -396 L 142 -250 Z" fill="#BFE0F0"/><path d="M -110 -272 L -60 -390 M -74 -272 L -34 -366" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/><path d="M -40 -252 L 40 -300 M 50 -252 L 120 -296" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M -172 -330 h -44 v 74 h 44 M 172 -330 h 44 v 74 h -44" fill="#3A3633"/>` +
    `<rect x="-76" y="-216" width="152" height="88" rx="8" fill="#3A3633"/><path d="M -46 -204 V -140 M -16 -204 V -140 M 16 -204 V -140 M 46 -204 V -140" stroke="#8F8A84" stroke-width="8"/>` +
    `<rect x="-190" y="-112" width="380" height="58" rx="12" fill="#D5D3CF"/><rect x="-46" y="-98" width="92" height="30" rx="4" fill="#FFFFFF" stroke-width="5"/>` +
    [-126, 126].map(d => `<rect x="${d - 32}" y="-196" width="64" height="52" rx="12" fill="#FFF0B4"/>`).join('') + '</g>';
  // curved wind lines
  const gust = (x, y, s, flip) => `<path transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})" d="M 0 0 H 190 q 44 0 44 -32 q 0 -26 -26 -26 q -22 0 -22 20 M 40 34 H 270" fill="none" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round"/>`;
  const leaf = (x, y, a, c = '#6DB44F') => `<path transform="translate(${x} ${y}) rotate(${a})" d="M -24 0 Q 0 -22 26 0 Q 0 20 -24 0 Z M -24 0 H 10" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;

  const book = {
    id: 'hongdeng',
    title: '红灯停', word: '红灯', cars: ['wajueji', 'kache', 'jingche'], sub: '{挖}和{警:全}的故事　新词：红灯',
    cover: (() => {
      const d = S.digger({ cx: 740, base: 612, w: 820 }, { elbow: [418, 36], wrist: [520, -20], rot: -80 });
      return {
        label: '小镇的路口，红绿灯亮着红灯。{挖:车}高高举起长手臂，指着红灯；{卡}停在旁边；{警:车}在马路对面看着他们。',
        scene: sky('noon', [150, 110], 62) + S.puff(860, 70, 0.8) + bld(300, 400, 150, 250, 0, 'noon', 1) + shop(20, 400, 230, 190, 1, 'noon') + shop(480, 400, 250, 170, 2, 'noon') + bld(760, 400, 130, 280, 4, 'noon', 0) + shop(930, 400, 240, 190, 3, 'noon') + bld(1690, 400, 210, 260, 1, 'noon', 1) + trees([[1220, 404, 1], [1620, 404, 1.1]], 'noon') +
          street('noon', { y: 490, x0: 1360, x1: 1620, vx: 1440, hz: 398 }) + S.shadow(1745, 556, 290) + A('jingche', { cx: 1755, base: 555, w: 330, flip: true }) +
          tlight(1265, 'red', 1.22, 600) + S.shadow(680, 614, 440) + d.svg + S.shadow(270, 684, 420) + A('kache', { cx: 260, base: 682, w: 560 }),
        note: '陪读提示：每次读到红色的“红灯”，指一指这两个字，再指一指画面里亮着的红灯。'
      };
    })(),
    pages: [
      (() => { // 1 抬头看：红绿灯很大
        const d = S.digger({ cx: 520, base: 780, w: 900, expr: 'surprised' }, { elbow: [420, 40], wrist: [540, 0], rot: -60 }), s = 2.36, base = 1172;
        return {
          lines: ['路口有三个灯：', '红灯，黄灯，绿灯。'],
          label: '早上，我们抬头看，一个很大很大的红绿灯，红、黄、绿三个灯都亮着，旁边标着 1、2、3。{挖:车}伸出手臂指着灯，看得很吃惊。',
          scene: sky('morning', [130, 130], 74) + S.puff(860, 100, 1) + S.puff(1700, 80, 0.9) + bld(30, 640, 170, 250, 1, 'morning', 1) + bld(960, 640, 140, 300, 2, 'morning', 0) + bld(1420, 640, 180, 240, 3, 'morning', 2) + bld(1650, 640, 220, 370, 4, 'morning', 1) + trees([[870, 640, 1.3], [1610, 640, 1.2]], 'morning') + `<rect y="636" width="1920" height="70" fill="${WALK.morning}"/>` +
            tlight(1270, 'all', s, base) + [0, 1, 2].map(i => S.numberTag(i + 1, 1500, lampY(base, s, i), 58)).join('') + d.svg,
          note: '从上往下指一指：红灯、黄灯、绿灯，一起数“一、二、三”。'
        };
      })(),
      { // 2 分格：警车讲规则
        lines: ['{警:全}说：', '“红灯停，绿灯走。”'],
        label: '三格画：第一格，{警:车}笑着讲规则；第二格，红灯亮了，{挖}停下来；第三格，绿灯亮了，{挖}开过斑马线。',
        scene: S.panels([
          (w, h) => sky('morning', [110, 130], 50) + bld(30, 420, 150, 180, 3, 'morning', 1) + shop(420, 420, 230, 210, 1, 'morning') + trees([[260, 420, 1.2]], 'morning') + `<rect y="418" width="1920" height="300" fill="${WALK.morning}"/>` + S.lane(0, 1920, 500, 200, 'morning').replace(/<path d="M 40[^>]*\/>/, '') +
            S.shadow(350, 574, 560) + A('jingche', { cx: 346, base: 572, w: 660, lights: true }),
          (w, h) => `<rect width="1920" height="700" fill="#FAD9D2"/><rect y="480" width="1920" height="240" fill="${ROAD.morning}"/><path d="M 0 480 H 1920" stroke="${INK}" stroke-width="7"/><path d="M 350 500 l -14 160" stroke="#FFFFFF" stroke-width="18"/>` + [430, 500, 570].map(x => `<rect x="${x}" y="506" width="40" height="150" fill="#FFFFFF"/>`).join('') +
            tlight(440, 'red', 0.92, 494) + S.shadow(130, 582, 200) + A('wajueji', { cx: 186, base: 580, w: 380 }),
          (w, h) => `<rect width="1920" height="700" fill="#D3EDCB"/><rect y="480" width="1920" height="240" fill="${ROAD.morning}"/><path d="M 0 480 H 1920" stroke="${INK}" stroke-width="7"/>` + [160, 236, 312, 388, 464, 540].map(x => `<rect x="${x}" y="506" width="42" height="150" fill="#FFFFFF"/>`).join('') +
            tlight(100, 'green', 0.92, 494) + S.shadow(310, 582, 220) + A('wajueji', { cx: 370, base: 580, w: 390 }) + S.motion(196, 520, 0, 3, 70)
        ], { widths: [1.3, 1, 1] }),
        note: '学{警:称}说：“红灯停，绿灯走。”'
      },
      { // 3 远景：整个路口
        lines: ['红灯亮了，', '大家都停下来。'],
        label: '远远地看，小镇的大街上有很多彩色的房子。红灯亮了，{警}、{挖}和{卡}三辆车一个跟着一个，停在斑马线前面。马路对面有小花。',
        scene: sky('morning', [330, 90], 48) + S.puff(900, 60, 0.7) + S.puff(1560, 90, 0.8) +
          bld(90, 330, 130, 190, 2, 'morning', 1) + bld(560, 330, 140, 230, 4, 'morning', 0) + bld(1010, 330, 150, 210, 1, 'morning', 2) + bld(1500, 330, 130, 220, 0, 'morning', 1) + bld(1780, 330, 130, 180, 4, 'morning', 1) +
          shop(0, 390, 220, 160, 0, 'morning') + shop(250, 390, 240, 190, 1, 'morning') + shop(520, 390, 210, 150, 2, 'morning') + shop(770, 390, 240, 180, 3, 'morning') + trees([[1085, 394, 1], [1480, 394, 1]], 'morning') + shop(1560, 390, 220, 170, 4, 'morning') +
          street('morning', { y: 480, h: 130, x0: 1190, x1: 1440, vx: 1290, hz: 386 }) + `<path d="M 0 624 H 1170 L 1140 710 H 0 Z M 1920 624 H 1470 L 1510 710 H 1920 Z" fill="#8CC46B" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M 1173 622 H 1467 L 1506 710 H 1144 Z" fill="${ROAD.morning}"/>` +
          tlight(1128, 'red', 0.86, 500) + [[300, 230], [625, 190], [955, 260]].map(([x, w]) => S.shadow(x, 562, w)).join('') +
          A('kache', { cx: 310, base: 560, w: 290 }) + A('wajueji', { cx: 650, base: 560, w: 330 }) + A('jingche', { cx: 965, base: 560, w: 300 }) +
          [[1640, 0.85, '#F05A6E'], [1740, 0.95, '#F2B630'], [1840, 0.85, '#B57EDC']].map(([x, s, c]) => S.flower(x, 692, s, { color: c })).join(''),
        note: '数一数，有几辆车停下来了？'
      },
      { // 4 特写：小卡车往前冲
        lines: ['{卡}看见对面的小花，', '想快快跑过去。'],
        label: '近近地看，{卡}眼睛盯着马路对面的大花，笑着往前冲。后面的{挖}吃了一惊。红灯还亮着呢。',
        scene: sky('noon', [420, 90], 54) + S.puff(700, 130, 0.9) + shop(40, 440, 270, 220, 1, 'noon') + bld(900, 440, 160, 270, 4, 'noon', 1) + bld(1700, 440, 200, 250, 0, 'noon', 0) + trees([[1580, 440, 1.2]], 'noon') +
          street('noon', { y: 520, h: 230, x0: 1210, x1: 1500, vx: 1330, hz: 436, bars: 4 }) + tlight(1130, 'red', 1.08, 536) +
          S.shadow(150, 566, 230) + A('wajueji', { cx: 200, base: 564, w: 420, expr: 'surprised' }) + S.shadow(720, 664, 600) + A('kache', { cx: 740, base: 662, w: 880 }) + `<path d="M 350 566 H 266 M 344 602 H 160 M 350 644 H 230" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>` +
          bed(1560, 1960, 712, [[1660, -26, 1.9, '#F05A6E'], [1800, -20, 2.15, '#F2B630']]) + S.heart(1290, 250, 1.9) + S.heart(1420, 170, 1.4) + S.heart(1540, 110, 1),
        note: '{卡}想去哪里？现在是什么灯？'
      },
      (() => { // 5 最大的画面：停！
        const d = S.digger({ cx: 1210, base: 706, w: 1160, flip: true }, { elbow: [446, 44], wrist: [548, 170], rot: 6 });
        return {
          lines: ['“{卡}，停！是红灯！”', '{挖}挡在{卡}前面。'],
          label: '{挖}转过身，大大的身体挡在斑马线前面，长手臂像栏杆一样放下来。{卡}停住了，吓了一跳，轮子下面冒烟。红灯亮得很红。',
          scene: `<rect width="1920" height="700" fill="#FFD9A0"/>` + Array.from({ length: 18 }, (_, i) => { const a = i * 20 * Math.PI / 180, b = a + 0.16; return `<path d="M 1130 330 L ${1130 + Math.cos(a) * 1500} ${330 + Math.sin(a) * 1500} L ${1130 + Math.cos(b) * 1500} ${330 + Math.sin(b) * 1500} Z" fill="#FFF1CC"/>`; }).join('') +
            `<rect y="560" width="1920" height="150" fill="${ROAD.noon}"/><path d="M 0 560 H 1920" stroke="${INK}" stroke-width="8"/>` + [1800, 1880].map(x => `<rect x="${x}" y="584" width="44" height="120" fill="#FFFFFF"/>`).join('') +
            tlight(1800, 'red', 1.16, 590, 1.3) + S.shadow(1300, 694, 640) + d.svg + S.shadow(330, 692, 470) + A('kache', { cx: 340, base: 690, w: 640, expr: 'surprised' }) + S.dust(560, 676, 1.1) + S.dust(110, 680, 0.9) +
            S.sfx('停！', 330, 270, 230, -8, '#E0352B'),
          note: '一起伸出手，像{挖}一样说：“停！”'
        };
      })(),
      { // 6 大车从正面冲过来
        lines: ['一辆大车开过去，', '呼——好快呀！'],
        label: '一辆很大很大的橙色卡车，从横着的马路上朝我们飞快地开过来，压过斑马线。{挖}挡在前面，{卡}在后面，都吓了一跳，树叶都被风吹起来了。',
        scene: sky('noon', [180, 100], 50) + bld(560, 380, 170, 250, 2, 'noon', 0) + shop(300, 380, 230, 170, 0, 'noon') + shop(20, 380, 230, 200, 3, 'noon') + bld(1700, 380, 190, 280, 1, 'noon', 1) + trees([[800, 384, 1.1]], 'noon') +
          street('noon', { y: 470, h: 260, x0: 1050, x1: 1720, vx: 1520, hz: 378, bars: 8 }) + tlight(935, 'red', 0.96, 500) +
          `<path d="M 1130 120 L 1040 20 M 1110 260 L 1015 215 M 1660 120 L 1760 20 M 1690 260 L 1840 190" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" opacity=".9"/>` +
          `<ellipse cx="1390" cy="690" rx="270" ry="22" fill="${INK}" opacity=".25"/>` + frontTruck(1390, 684, 1.13) + S.dust(1130, 676, 1.7) + S.dust(1660, 676, 1.7) +
          S.shadow(200, 602, 320) + A('kache', { cx: 220, base: 600, w: 410, expr: 'surprised' }) + S.shadow(590, 622, 300) + A('wajueji', { cx: 640, base: 620, w: 520, expr: 'surprised' }) +
          gust(1040, 380, 0.8, true) + leaf(820, 230, -30) + leaf(800, 90, 40, '#F2B630') + leaf(620, 270, 15) + leaf(1800, 420, 60, '#F2B630') + S.sfx('呼——', 420, 180, 160, -6),
        note: '学大车的声音：“呼——”，大车开得快不快？'
      },
      (() => { // 7 两张脸，靠得很近
        const d = S.digger({ cx: 1410, base: 800, w: 1060, flip: true }, { elbow: [446, 50], wrist: [534, 128], rot: 0 });
        return {
          lines: ['{卡}吓了一跳。{挖}说：', '“红灯要等一等。”'],
          label: '{卡}吓得冒汗，眉毛皱起来。{挖}靠得很近，看着{卡:称}，慢慢地说：红灯要等一等。上面的红灯还亮着。',
          scene: sky('noon', [980, 80], 44, 700) + S.puff(300, 110, 1.4) + S.puff(1240, 90, 0.8) + trees([[60, 560, 1.7], [990, 550, 1.2]], 'noon') + bld(850, 552, 90, 170, 3, 'noon', 1) + `<rect y="545" width="1920" height="160" fill="${ROAD.noon}"/><path d="M 0 545 H 1920" stroke="${INK}" stroke-width="7"/>` +
            tlight(1770, 'red', 1.3, 620) + A('kache', { cx: 470, base: 780, w: 1020, expr: 'worried' }) + d.svg + S.sweat(830, 330, 2.6) + S.sweat(850, 420, 2) + S.sweat(545, 300, 1.8),
          note: '{卡}是什么表情？你过马路的时候要怎么做？'
        };
      })(),
      { // 8 分格：一、二、三
        lines: ['红灯，红灯，', '我们一起数：一，二，三……'],
        label: '三格画，每一格一个数字：1，{卡}在等；2，{挖}在等；3，{警:车}在等。红灯还亮着，大家一起数。',
        scene: S.panels([
          (w, h) => sky('noon', [520, 90], 36) + shop(40, 420, 260, 210, 0, 'noon') + trees([[400, 420, 1.2]], 'noon') + `<rect y="418" width="1920" height="100" fill="${WALK.noon}"/>` + S.lane(0, 1920, 500, 200, 'noon').replace(/<path d="M 40[^>]*\/>/, '') + S.shadow(300, 594, 440) + A('kache', { cx: 316, base: 592, w: 640 }) + S.numberTag(1, 120, 130, 74),
          (w, h) => sky('noon', null, 36) + bld(430, 420, 150, 260, 4, 'noon', 0) + bld(20, 420, 130, 200, 1, 'noon', 1) + `<rect y="418" width="1920" height="100" fill="${WALK.noon}"/>` + S.lane(0, 1920, 500, 200, 'noon').replace(/<path d="M 40[^>]*\/>/, '') + S.shadow(230, 614, 410) + A('wajueji', { cx: 312, base: 612, w: 670 }) + S.numberTag(2, 500, 130, 74),
          (w, h) => sky('noon', null, 36) + S.puff(140, 260, 0.7) + trees([[90, 420, 1.1]], 'noon') + shop(200, 420, 210, 170, 2, 'noon') + `<rect y="418" width="1920" height="100" fill="${WALK.noon}"/>` + S.lane(0, 1920, 500, 200, 'noon').replace(/<path d="M 40[^>]*\/>/, '') + tlight(520, 'red', 1.02, 530) + S.shadow(236, 604, 420) + A('jingche', { cx: 238, base: 602, w: 500 }) + S.numberTag(3, 120, 130, 74)
        ]),
        note: '指着 1、2、3，和孩子一起慢慢数。'
      },
      { // 9 绿灯在最前面
        lines: ['绿灯亮了！', '大家一起走。'],
        label: '最前面是大大的红绿灯，绿灯亮了！后面{警}开在最前头，{挖}和{卡}跟着，一起开过宽宽的斑马线，开到有小花的那一边。',
        scene: sky('noon', [1180, 90], 50) + S.puff(760, 90, 0.9) + shop(420, 330, 200, 160, 1, 'noon') + bld(660, 330, 120, 210, 4, 'noon', 0) + bld(1120, 330, 130, 190, 0, 'noon', 1) + shop(1290, 330, 230, 160, 3, 'noon') + bld(1560, 330, 140, 230, 2, 'noon', 2) + shop(1730, 330, 200, 150, 0, 'noon') + trees([[1080, 334, 0.9]], 'noon') +
          street('noon', { y: 420, h: 256, x0: 480, x1: 1220, vx: 930, hz: 328, bars: 9 }) + `<path d="M 1260 706 L 1240 652 H 1930 V 706 Z" fill="#8CC46B" stroke="${INK}" stroke-width="7"/>` +
          [[590, 250], [985, 250], [1470, 310]].map(([x, w]) => S.shadow(x, 562, w)).join('') + A('kache', { cx: 600, base: 560, w: 350 }) + A('wajueji', { cx: 1020, base: 560, w: 430 }) + A('jingche', { cx: 1480, base: 560, w: 380 }) +
          S.motion(424, 470, 0, 3, 60) + S.motion(822, 440, 0, 3, 60) + S.motion(1290, 460, 0, 3, 50) + bed(1690, 1960, 690, [[1750, -20, 1.05, '#F05A6E'], [1860, -16, 1.15, '#F2B630']]) + tlight(200, 'green', 1.72, 846, 1.35),
        note: '现在是什么灯？可以走了吗？'
      },
      (() => { // 10 傍晚，花丛里
        const d = S.digger({ cx: 720, base: 610, w: 760 }, { elbow: [412, 40], wrist: [456, -26], rot: 150 });
        return {
          lines: ['{警:称}说：“{挖}会看红灯，', '还会照顾{卡:称}。”'],
          label: '傍晚，太阳快下山了。大家在马路对面的小花旁边，{警:车}笑着夸{挖}。{挖}高兴得举起手臂，{卡}紧紧靠在{挖}旁边，天上有爱心。',
          scene: sky('dusk', [1080, 330], 84, 600) + S.puff(260, 90, 1.1, 'dusk') + S.puff(1640, 110, 1, 'dusk') + bld(20, 480, 160, 260, 0, 'dusk', 1) + bld(210, 480, 120, 180, 2, 'dusk', 0) + bld(1450, 480, 140, 220, 4, 'dusk', 1) + bld(1620, 480, 190, 290, 1, 'dusk', 0) + trees([[1380, 484, 1], [1870, 484, 1.4]], 'dusk') +
            `<path d="M 0 480 Q 500 440 1000 474 T 1920 470 V 700 H 0 Z" fill="#8FA85A"/><path d="M 0 560 Q 800 520 1920 570 V 700 H 0 Z" fill="#7FA04F"/>` + S.shadow(620, 612, 420) + d.svg + S.shadow(1450, 672, 720) + A('jingche', { cx: 1450, base: 670, w: 860, flip: true }) + S.shadow(230, 680, 380) + A('kache', { cx: 240, base: 678, w: 480 }) +
            [[810, 712, 0.85, '#F05A6E'], [895, 726, 0.95, '#F2B630'], [980, 712, 0.85, '#B57EDC'], [1060, 730, 0.9, '#FF8A3D']].map(([x, y, s, c]) => S.flower(x, y, s, { color: c })).join('') + S.heart(1070, 150, 2) + S.heart(1180, 90, 1.3),
          note: '{挖}是怎么照顾{卡:称}的？'
        };
      })(),
      (() => { // 11 特大：小卡车
        const o = { cx: 760, base: 826, w: 1340 }, b = S.at('kache', o, 'bell');
        return {
          lines: ['{卡}也记住了：', '红灯停，红灯停！'],
          label: '{卡}的脸大大的，开心地看着前面的红灯，稳稳地停着，车顶的铃铛摇呀摇：叮铃铃！',
          scene: sky('dusk', [1790, 380], 70, 640) + S.puff(1240, 90, 0.9, 'dusk') + bld(30, 600, 190, 330, 3, 'dusk', 0) + bld(1240, 600, 160, 240, 2, 'dusk', 1) + trees([[1800, 604, 1.4]], 'dusk') + `<rect y="596" width="1920" height="110" fill="${ROAD.dusk}"/><path d="M 0 596 H 1920" stroke="${INK}" stroke-width="8"/>` + [1640, 1740, 1840].map(x => `<rect x="${x}" y="620" width="52" height="90" fill="#FFFFFF" opacity=".9"/>`).join('') +
            tlight(1510, 'red', 1.36, 664, 1.2) + A('kache', o) + `<g fill="none" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"><path d="M ${b.x - 70} ${b.y - 20} q -26 34 0 70 M ${b.x + 70} ${b.y - 20} q 26 34 0 70"/></g>` +
            S.sfx('叮铃铃！', 520, 190, 160, -6),
          note: '和{卡}一起说：“红灯停，红灯停！”'
        };
      })(),
      (() => { // 12 晚上的小镇
        const d = S.digger({ cx: 1020, base: 622, w: 540 }, { elbow: [446, 6], wrist: [572, -72], rot: -100 });
        return {
          lines: ['晚上回家，{挖}指着', '红灯说：“停！”'],
          label: '晚上，小镇的窗户都亮了，月亮出来了。黑黑的街上，红灯最亮。{挖}伸出长手臂指着红灯，{警}和{卡}也停在后面。',
          scene: S.land('night', 470, { sunAt: [1760, 110], r: 50, hills: 0, near: false }) + bld(60, 420, 170, 300, 1, 'night', 0) + bld(260, 420, 140, 200, 3, 'night', 1) + bld(430, 420, 180, 340, 0, 'night', 0) + bld(640, 420, 130, 230, 4, 'night', 2) + bld(800, 420, 170, 190, 1, 'night', 1) + bld(1000, 420, 150, 160, 2, 'night', 0) + bld(1180, 420, 150, 230, 3, 'night', 0) + bld(1700, 420, 190, 150, 0, 'night', 1) + trees([[1640, 424, 1]], 'night') +
            street('night', { y: 500, x0: 1500, x1: 1830, vx: 1580, hz: 416 }) + `<ellipse cx="1420" cy="600" rx="330" ry="70" fill="#E0352B" opacity=".25"/><ellipse cx="1420" cy="600" rx="190" ry="40" fill="#FF6A5A" opacity=".28"/>` +
            S.shadow(210, 624, 300) + S.shadow(598, 624, 330) + S.shadow(970, 624, 300) + `` +
            tlight(1420, 'red', 1.12, 560, 1.5) + A('kache', { cx: 220, base: 622, w: 420 }) + A('jingche', { cx: 598, base: 622, w: 420 }) + d.svg + S.sfx('停！', 980, 200, 150, -6),
          note: '下次出门，和孩子一起找一找红灯。'
        };
      })()
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“红灯”？',
      note: '答案：正文里一共 11 个“红灯”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${tlight(310, 'red', 1.15, 590, 0.6)}
        <path d="M 40 590 H 580" stroke="#262320" stroke-width="12" stroke-linecap="round"/>
      </svg>`
    }
  };
  Book.define(book);
})();

/* 《大树》 可定制书架 10 · 新词：大树  (docs/十个新故事.md)  新画风 2026-12
   用到的车：挖掘机、小卡车、火车、警车、校车、消防车
   地图：左边是校车家（红屋顶），中间是大树，大树右边的树枝掉在路上；远处右边有一座风车。
   时间：夏天中午 → 大风的晚上 → 第二天早上、中午、傍晚 → 春天。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320', WATER = '#7FC4EE', WATER_HI = '#D4EEFB';
  const put = (key, o) => ({ o, svg: A(key, o), at: (p) => S.at(key, o, p) });

  // ---------- the big tree ----------
  const LEAF = { // main, light, dark, wood, wood shadow
    summer: ['#4E9A3A', '#6FB852', '#3F8432', '#B7793F', '#9A6231'], night: ['#2E5446', '#3D6B58', '#244438', '#6A4F3D', '#513B2E'],
    dusk: ['#557F3C', '#7F9C48', '#456B35', '#A06A40', '#845435'], spring: ['#63BA4C', '#93D56C', '#4DA440', '#B7793F', '#9A6231']
  };
  const CROWN = [[0, -590, 150], [-170, -540, 145], [175, -540, 140], [-310, -430, 130], [300, -455, 100], [-120, -400, 150], [90, -420, 140], [-240, -345, 105], [-20, -345, 105], [200, -400, 95]];
  const BLOOM = [[-60, -620], [90, -560], [-220, -560], [230, -520], [-330, -450], [-140, -470], [10, -470], [330, -430], [-250, -350], [-60, -360], [150, -400], [-390, -390], [60, -680], [-130, -690]];
  const crownBlobs = (list, c, w = 8) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + w / 2}" fill="${INK}"/>`).join('') + list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - w / 2}" fill="${c[0]}"/>`).join('') +
    list.map(([x, y, r]) => `<circle cx="${x + r * 0.1}" cy="${y + r * 0.26}" r="${r * 0.6}" fill="${c[2]}" opacity=".55"/>`).join('') + list.map(([x, y, r]) => `<circle cx="${x - r * 0.12}" cy="${y - r * 0.12}" r="${r * 0.62}" fill="${c[1]}" opacity=".65"/>`).join('') +
    list.map(([x, y, r]) => `<path d="M ${x - r * 0.46} ${y - r * 0.12} q ${r * 0.1} ${r * 0.2} ${r * 0.24} ${r * 0.04} q ${r * 0.1} ${r * 0.2} ${r * 0.26} ${r * 0.02} q ${r * 0.1} ${r * 0.16} ${r * 0.22} 0" fill="none" stroke="${c[2]}" stroke-width="${w * 0.8}" stroke-linecap="round"/>`).join('');
  const blossom = (x, y, r = 15) => [0, 72, 144, 216, 288].map(a => { const t = (a - 90) * Math.PI / 180; return `<circle cx="${x + Math.cos(t) * r}" cy="${y + Math.sin(t) * r}" r="${r * 0.72}" fill="#F9B4C6" stroke="${INK}" stroke-width="${r * 0.22}"/>`; }).join('') + `<circle cx="${x}" cy="${y}" r="${r * 0.62}" fill="#F2C230"/>`;
  const limb = (d, c, w, ink = 14) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + ink}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // white bandage: n = how many turns are done (1-4), 4 = with a bow
  const strip = (x, y, w, h, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="7" fill="#FFFFFF" stroke="${INK}" stroke-width="6"/><path d="M ${-w / 2 + 8} ${h * 0.22} H ${w / 2 - 8}" stroke="#D9DEE4" stroke-width="5" stroke-linecap="round"/></g>`;
  const wrap = (n) => [strip(2, -196, 110, 34, 5), strip(66, -246, 34, 66, -28), strip(2, -226, 108, 34, -6) + strip(94, -260, 32, 62, -28), strip(0, -254, 104, 32, 5) +
    `<path d="M 0 -224 Q -52 -262 -46 -222 Q -42 -190 0 -224 Q 52 -262 48 -222 Q 42 -190 0 -224 Z M -4 -220 L -26 -172 M 4 -220 L 26 -172" fill="#FFFFFF" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="0" cy="-223" r="9" fill="#FFFFFF" stroke="${INK}" stroke-width="6"/>`].slice(0, n).join('');
  // x = middle of the trunk, base = ground, s = size (the whole tree is 740 high at s = 1).
  // look: summer | night | dusk | spring; lean = degrees the wind bends it; broken = the right branch is gone; bandage = turns (0-4)
  function bigTree(x, base, s = 1, { look = 'summer', lean = 0, broken = false, bandage = 0 } = {}) {
    const c = LEAF[look], w = 8 / s, spring = look === 'spring';
    const trunk = `<path d="M -128 8 Q -64 -10 -56 -100 L -48 -380 H 48 L 56 -100 Q 64 -10 128 8 Q 74 -4 46 12 Q 4 -8 -40 12 Q -76 -4 -128 8 Z" fill="${c[3]}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/><path d="M 20 -370 H 44 L 51 -100 Q 56 -30 84 -6 Q 40 -12 30 -60 Z" fill="${c[4]}" opacity=".7"/>` +
      `<path d="M -26 -60 q 8 -34 0 -70 M 4 -30 q 6 -20 2 -44" fill="none" stroke="${INK}" stroke-width="${w * 0.7}" stroke-linecap="round" opacity=".55"/><ellipse cx="-6" cy="-128" rx="17" ry="23" fill="#4A3324" stroke="${INK}" stroke-width="${w * 0.8}"/>`;
    const join = (d) => `<clipPath id="join"><rect x="47" y="-700" width="900" height="700"/></clipPath><g clip-path="url(#join)">${limb(d, c[3], 38, w * 2)}</g>`;
    const side = broken
      ? join('M 14 -218 L 98 -262') + `<path d="M 84 -292 L 108 -280 L 100 -270 L 120 -262 L 106 -252 L 116 -240 L 100 -234 Z" fill="#F2D9A8" stroke="${INK}" stroke-width="${w * 0.8}" stroke-linejoin="round"/>`
      : join('M 14 -218 Q 150 -260 300 -330') + crownBlobs([[350, -350, 92], [265, -330, 66], [420, -300, 60]], c, w);
    return `<g transform="translate(${x} ${base}) skewX(${-lean}) scale(${s})">` + trunk + crownBlobs(CROWN, c, w) + (spring ? BLOOM.map(([a, b], i) => blossom(a, b, 15 + i % 3 * 3)).join('') : '') + side + wrap(bandage) +
      (spring && broken ? limb('M 108 -264 q 34 -14 48 -52', '#7CC24F', 9, 9) + `<path d="M 150 -300 Q 150 -352 200 -356 Q 206 -306 150 -300 Z M 150 -296 Q 104 -304 104 -346 Q 150 -346 150 -296 Z" fill="#B5E07A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` : '') + '</g>';
  }
  // the leaves above our heads, when we stand under the tree
  const canopy = (y, look = 'summer', seed = 0) => { const c = LEAF[look], list = Array.from({ length: 13 }, (_, i) => [i * 165 - 40, y - 60 + ((i * 47 + seed) % 5) * 13, 112 + ((i * 31) % 4) * 12]);
    return `<rect width="1920" height="${Math.max(0, y - 40)}" fill="${c[0]}"/>` + crownBlobs(list, c, 8) + (look === 'spring' ? list.map(([a, b, r], i) => blossom(a + (i % 2 ? 40 : -30), b + (i % 3) * 22 + 6, 17)).join('') : ''); };
  const shade = (x, y, rx, ry, o = 0.2) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#1F5B2C" opacity="${o}"/>`;
  // a broken branch from p0 (the broken end) to p1 (the leafy end)
  function branch(p0, p1, s = 1, look = 'summer') {
    const c = LEAF[look], dx = p1.x - p0.x, dy = p1.y - p0.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, up = -ux < 0 ? 1 : -1;
    const at = (t, o) => ({ x: p0.x + dx * t + uy * o * up, y: p0.y + dy * t - ux * o * up });
    const l = (a, b, w) => limb(`M ${a.x} ${a.y} L ${b.x} ${b.y}`, c[3], w * s);
    const clumps = [[1.0, 10, 66], [0.84, 50, 58], [0.72, 86, 44], [0.95, 78, 50], [0.86, -34, 44], [0.62, 40, 32]].map(([t, o, r]) => { const q = at(t, o * s); return [q.x, q.y, r * s]; });
    return l(at(0.36, 0), at(0.44, 66 * s), 12) + `<ellipse cx="${at(0.45, 78 * s).x}" cy="${at(0.45, 78 * s).y}" rx="${26 * s}" ry="${13 * s}" fill="${c[1]}" stroke="${INK}" stroke-width="6" transform="rotate(-40 ${at(0.45, 78 * s).x} ${at(0.45, 78 * s).y})"/>` +
      l(at(0.5, 0), at(0.66, 60 * s), 15) + l(p0, p1, 34) + crownBlobs(clumps, c, 8) +
      `<ellipse cx="${p0.x}" cy="${p0.y}" rx="${11 * s}" ry="${19 * s}" fill="#F2D9A8" stroke="${INK}" stroke-width="6" transform="rotate(${Math.atan2(dy, dx) * 180 / Math.PI} ${p0.x} ${p0.y})"/>`;
  }

  // ---------- the country around it ----------
  const windmill = (x, base, s = 1, rot = 20, time = 'noon') => { const d = time === 'night' ? ['#5A6480', '#434C68', '#7C86A3'] : time === 'dusk' ? ['#D9A98C', '#8E5A5E', '#F6D9B4'] : ['#FBEBD3', '#C9705A', '#FFFFFF'];
    return `<g transform="translate(${x} ${base}) scale(${s})"><path d="M -44 0 L -28 -150 H 28 L 44 0 Z" fill="${d[0]}"/><path d="M -36 -148 Q 0 -206 36 -148 Z" fill="${d[1]}"/><rect x="-12" y="-44" width="24" height="44" rx="12" fill="${d[1]}"/><g transform="rotate(${rot} 0 -156)" fill="${d[2]}" stroke="${d[1]}" stroke-width="4">${[0, 90, 180, 270].map(a => `<path transform="rotate(${a} 0 -156)" d="M -3 -156 L -6 -272 H 20 L 14 -176 Z"/>`).join('')}</g><circle cx="0" cy="-156" r="9" fill="${d[1]}"/></g>`; };
  // striped fields on the far hills
  const fields = (y, time = 'noon') => { const c = { morning: ['#E9D98E', '#B7D58A'], noon: ['#F0DC7E', '#BFE08A'], dusk: ['#C99B58', '#A39A5C'], night: ['#38605A', '#335650'] }[time];
    return `<path d="M 1130 ${y} Q 1320 ${y - 74} 1560 ${y - 40} L 1500 ${y} Z" fill="${c[0]}"/><path d="M 1500 ${y} L 1560 ${y - 40} Q 1760 ${y - 60} 1920 ${y - 30} V ${y} Z" fill="${c[1]}"/><path d="M 1210 ${y - 2} L 1300 ${y - 44} M 1300 ${y - 2} L 1370 ${y - 52} M 1390 ${y - 2} L 1450 ${y - 48}" stroke="#FFFFFF" opacity=".35" stroke-width="6"/>`; };
  const wind = (x, y, len = 220, w = 10) => `<path d="M ${x} ${y} q ${len * 0.25} -26 ${len * 0.5} 0 t ${len * 0.5} 0 q 40 -8 28 -40 q -14 -20 -34 -2" fill="none" stroke="#E8F1FA" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`;
  const leafBit = (x, y, rot = 0, s = 1, color = '#5FA848') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M -26 0 Q 0 -24 28 0 Q 0 24 -26 0 Z" fill="${color}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M -14 0 H 12" stroke="${INK}" stroke-width="3" opacity=".5"/></g>`;
  const petal = (x, y, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="8" fill="#F9B4C6" stroke="${INK}" stroke-width="4" transform="rotate(${r} ${x} ${y})"/>`;
  const line = (d, w = 9, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rope = (d) => line(d, 24) + line(d, 13, '#E2B66E') + `<path d="${d}" fill="none" stroke="#B98A45" stroke-width="13" stroke-dasharray="5 15"/>`;
  const tape = (d, w = 24) => line(d, w + 13) + line(d, w, '#FFFFFF');
  const spray = (d, w = 30) => line(d, w + 14) + line(d, w, WATER) + `<path d="${d}" fill="none" stroke="${WATER_HI}" stroke-width="${w * 0.24}" stroke-linecap="round" stroke-dasharray="70 40"/>`;
  const nozzle = (p, s, dir = 1, rot = 0) => `<g transform="translate(${p.x} ${p.y}) rotate(${rot}) scale(${dir * s} ${s})"><rect x="-10" y="-15" width="34" height="30" rx="6" fill="#9A958E" stroke="${INK}" stroke-width="7"/><rect x="20" y="-21" width="16" height="42" rx="6" fill="#F2C230" stroke="${INK}" stroke-width="7"/></g>`;
  const ground = (y, c) => `<rect y="${y}" width="1920" height="${720 - y}" fill="${c}"/><path d="M 0 ${y} H 1920" stroke="${INK}" stroke-width="7"/>`;
  // the picnic blanket seen from above, with food for everybody
  const melon = (x, y, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M -52 -20 A 52 52 0 0 0 52 -20 Z" fill="#3E9A4F" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M -40 -17 A 40 40 0 0 0 40 -17 Z" fill="#F05A6E"/><circle cx="-16" cy="-4" r="4" fill="${INK}"/><circle cx="2" cy="6" r="4" fill="${INK}"/><circle cx="18" cy="-5" r="4" fill="${INK}"/></g>`;
  const cup = (x, y, c) => `<path d="M ${x - 24} ${y - 30} h 48 l -7 54 h -34 Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M ${x + 4} ${y - 30} l 12 -34" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  const picnic = (cx, y, w, h) => { const P = (u, v) => `${cx + u * (w / 2) * (0.78 + 0.22 * v)} ${y + v * h}`, edge = `M ${P(-1, 0)} L ${P(1, 0)} L ${P(1, 1)} L ${P(-1, 1)} Z`; let k = '';
    for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2) k += `<path d="M ${P(-1 + i / 4, j / 5)} L ${P(-1 + (i + 1) / 4, j / 5)} L ${P(-1 + (i + 1) / 4, (j + 1) / 5)} L ${P(-1 + i / 4, (j + 1) / 5)} Z" fill="#FFF6EC"/>`;
    return `<path d="${edge}" fill="#E4574B"/>${k}<path d="${edge}" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`; };

  // ==================== the pictures ====================
  // cover: standing right under the tree, arms round the trunk
  const cover = () => {
    const d = S.digger({ cx: 440, base: 676, w: 800 }, { elbow: [470, 70], wrist: [590, 150], rot: -14 }), lo = { cx: 1500, base: 676, w: 560, flip: true };
    return S.land('morning', 520, { sunAt: [130, 130], r: 58 }) + fields(488, 'morning') + windmill(1790, 480, 0.8, 24) + S.farTree(1650, 486, 0.8, 'morning') + ground(560, '#7FC25C') + shade(980, 650, 720, 46) +
      bigTree(960, 640, 1.18, { look: 'spring', broken: true, bandage: 4 }) + d.svg + A('kache', lo) + S.heart(1240, 420, 2) + S.heart(1330, 350, 1.1) + petal(360, 210, 20) + petal(1560, 260, -30) + petal(1700, 420, 40) +
      S.flower(60, 690, 0.9, { color: '#F05A6E' }) + S.flower(1870, 690, 0.8, { color: '#F2B630' });
  };
  const pages = {
    // 1 远景: how big the tree is
    1: () => {
      const g = 470;
      return S.land('noon', g, { sunAt: [1690, 90], r: 54 }) + S.puff(420, 80, 1) + S.puff(1420, 130, 0.8) + fields(g - 32) + windmill(1640, g - 40, 0.85, 12) + [[1480, 0.8], [1820, 1], [40, 0.9]].map(([x, s]) => S.farTree(x, g - 24, s)).join('') +
        ground(g, '#84C95A') + shade(980, 510, 430, 34, 0.32) + S.house(270, 500, 0.86) + S.flowers(70, 130, 520, 2, 0.6) + S.flowers(430, 520, 526, 2, 0.6) +
        bigTree(930, 510, 0.66) + A('xiaoche', { cx: 1150, base: 530, w: 330 }) + S.lane(0, 1920, 580, 130) + `<path d="M 300 502 Q 320 545 300 580 H 390 Q 390 540 350 502 Z" fill="#D8CDB6" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` + S.tuft(700, 540) + S.tuft(1500, 550);
    },
    // 2 under the leaves: we stand in the shade and play too
    2: () => {
      const lo = { cx: 1480, base: 660, w: 600, flip: true }, b = S.at('kache', lo, 'bell'), d = S.digger({ cx: 430, base: 660, w: 860 }, { elbow: [456, 110], wrist: [548, 150], rot: 118 }), m = d.mouth;
      return S.land('noon', 430, { sunAt: null }) + fields(398) + windmill(1850, 392, 0.55, 50) + S.farTree(1290, 404, 0.9) + S.farTree(70, 404, 0.8) + ground(470, '#6DB34E') +
        [[380, 520, 120], [760, 610, 90], [1180, 560, 110], [1690, 530, 90], [1130, 665, 130]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.2}" fill="#C6E88A" opacity=".75"/>`).join('') +
        bigTree(1040, 560, 1.12) + canopy(120, 'summer') + d.svg + A('kache', lo) + line(`M ${m.x + 14} ${m.y - 26} Q ${m.x + 60} ${m.y - 74} ${m.x + 122} ${m.y - 68}`, 9).replace('fill="none"', 'fill="none" stroke-dasharray="4 26"') + S.ball(m.x + 200, m.y - 60, 60) + S.sfx('叮铃铃！', b.x + 190, b.y - 26, 104, 7) + S.tuft(80, 690, 1.2) + S.tuft(1130, 520);
    },
    // 3 隔着窗户: warm inside, a big wind outside
    3: () => {
      const x0 = 330, x1 = 1590, y0 = 44, y1 = 540, curtain = (x, d) => `<path d="M ${x} 20 Q ${x + d * 130} 160 ${x + d * 60} 330 Q ${x + d * 30} 450 ${x + d * 190} 545 L ${x - d * 60} 545 Q ${x - d * 130} 300 ${x - d * 110} 20 Z" fill="#E9A24B" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + line(`M ${x - d * 40} 40 Q ${x + d * 20} 300 ${x + d * 30} 560 M ${x + d * 16} 40 Q ${x + d * 80} 180 ${x + d * 24} 350`, 5, '#B9772C');
      return `<rect width="1920" height="700" fill="#6A4F63"/>` + Array.from({ length: 24 }, (_, i) => `<circle cx="${(i * 163 + 40) % 1920}" cy="${60 + (i * 97) % 520}" r="7" fill="#80617A"/>`).join('') +
        `<clipPath id="win"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="10"/></clipPath><g clip-path="url(#win)">` + S.land('night', 470, { sunAt: [1430, 130], r: 44 }) + fields(438, 'night') + windmill(1450, 440, 0.8, 62, 'night') +
        `<circle cx="1450" cy="315" r="104" fill="none" stroke="#7C86A3" stroke-width="5" stroke-dasharray="60 100" opacity=".7"/>` + ground(476, '#3B6B4A') + bigTree(860, 520, 0.66, { look: 'night', lean: 17 }) +
        wind(400, 250, 260) + wind(390, 390, 220) + wind(1180, 400, 230) + wind(1240, 235, 170, 8) + [[1210, 170, 20], [1330, 300, -30], [1290, 440, 50], [1540, 250, 10], [620, 330, -20], [560, 460, 30]].map(([x, y, r]) => leafBit(x, y, r, 0.95, '#6E9A62')).join('') + '</g>' +
        `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="10" fill="none" stroke="${INK}" stroke-width="42"/><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="10" fill="none" stroke="#F1DEC0" stroke-width="26"/>` +
        curtain(x0 - 20, 1) + curtain(x1 + 20, -1) + `<rect x="190" y="${y1}" width="1540" height="44" rx="10" fill="#F1DEC0" stroke="${INK}" stroke-width="8"/>` +
        `<circle cx="1700" cy="350" r="230" fill="#FFE27A" opacity=".2"/><circle cx="1700" cy="350" r="140" fill="#FFE27A" opacity=".25"/><path d="M 1700 380 V 530" stroke="${INK}" stroke-width="16"/><rect x="1650" y="522" width="100" height="20" rx="8" fill="#8C5E3C" stroke="${INK}" stroke-width="7"/><path d="M 1656 280 H 1744 L 1784 388 H 1616 Z" fill="#FFD967" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
        S.sfx('呼呼呼！', 960, 672, 92, 0);
    },
    // 4 特写: crack!
    4: () => {
      const cx = 900, cy = 392, star = Array.from({ length: 22 }, (_, i) => { const a = i / 22 * Math.PI * 2, r = i % 2 ? 130 : Math.cos(a) < -0.6 ? 205 : 270 + (i * 53) % 90; return `${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r * 0.86}`; }).join(' L ');
      return S.land('night', 640, { sunAt: [1770, 110], r: 46 }) + ground(650, '#3B6B4A') + bigTree(560, 1010, 2.3, { look: 'night' , broken: true }) + `<path d="M ${star} Z" fill="#FFE27A" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>` +
        `<g transform="translate(560 1010) scale(2.3)">` + '<g clip-path="url(#join)">' + limb('M 14 -218 L 98 -262', LEAF.night[3], 38, 7) + '</g>' + `<path d="M 84 -292 L 108 -280 L 100 -270 L 120 -262 L 106 -252 L 116 -240 L 100 -234 Z" fill="#F2D9A8" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/></g>` +
        branch({ x: 1010, y: 410 }, { x: 1590, y: 560 }, 1.75, 'night') + [[870, 250, 20], [1000, 300, 70], [935, 530, 120], [1050, 210, 40]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M -22 0 L 0 -9 L 24 2 L 2 10 Z" fill="#F2D9A8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`).join('') +
        line('M 1290 250 L 1310 330 M 1370 235 L 1396 320 M 1770 330 L 1790 400 M 1845 350 L 1862 420', 10, '#E8F1FA') + wind(1540, 300, 180) + leafBit(1240, 640, 30, 1.2, '#6E9A62') + leafBit(1840, 520, -30, 1.2, '#6E9A62') + S.sfx('咔嚓！', 1430, 175, 150, -8);
    },
    // 5 morning: the branch lies right across the road, in front of us
    5: () => S.land('morning', 400, { sunAt: [1200, 90], r: 50 }) + S.puff(1560, 90, 1) + fields(368, 'morning') + windmill(1700, 364, 0.75, 20) + ground(420, '#8CC46B') + S.house(170, 430, 0.95) + bigTree(480, 424, 0.8, { broken: true }) + S.lane(0, 1920, 480, 230, 'morning') +
      S.shadow(640, 652, 820) + A('xiaoche', { cx: 640, base: 650, w: 880, expr: 'worried' }) + `<ellipse cx="1520" cy="676" rx="420" ry="20" fill="${INK}" opacity=".17"/>` + branch({ x: 1850, y: 640 }, { x: 1310, y: 530 }, 2.05) + leafBit(1660, 684, 20) + leafBit(1560, 665, -15) + S.sweat(1000, 320, 2.6) + S.sweat(1070, 370, 2),
    // 6 特写: up it goes
    6: () => {
      const d = S.digger({ cx: 1330, base: 672, w: 1080, flip: true }, { elbow: [432, 44], wrist: [548, 92], rot: 66 }), m = d.mouth;
      return S.land('morning', 380, { sunAt: [860, 80], r: 50 }) + S.puff(1760, 100, 1) + S.farTree(1080, 356, 1, 'morning') + S.farTree(1830, 356, 1.2, 'morning') + ground(400, '#8CC46B') + S.lane(0, 1920, 440, 270, 'morning') +
        S.shadow(200, 502, 340) + A('xiaoche', { cx: 200, base: 500, w: 400, expr: 'surprised' }) + S.shadow(1500, 672, 620) + `<ellipse cx="640" cy="678" rx="280" ry="16" fill="${INK}" opacity=".17"/>` +
        branch({ x: m.x + 60, y: m.y - 4 }, { x: 580, y: 616 }, 1.4) + d.svg + line('M 660 318 V 258 M 716 262 V 206 M 540 322 V 262', 11) + S.sfx('我来！', 560, 180, 140, -6);
    },
    // 7 low camera, big sky: heave!
    7: () => {
      const gg = { cx: 370, base: 640, w: 680, flip: true, rot: 7 }, d = S.digger({ cx: 1540, base: 650, w: 700, flip: true, expr: 'worried' }, { elbow: [440, 90], wrist: [560, 150], rot: 60 }), m = d.mouth, a = { x: 624, y: 590 }, p1 = { x: 900, y: 590 }, p0 = { x: m.x + 34, y: m.y }, k = { x: p0.x + (p1.x - p0.x) * 0.5, y: p0.y + (p1.y - p0.y) * 0.5 };
      return S.land('noon', 610, { sunAt: [960, 100], r: 60 }) + S.puff(240, 110, 1) + S.puff(1700, 90, 1.1) + fields(578) + windmill(1790, 576, 0.7, 40) + S.farTree(1160, 584, 0.9) + S.farTree(90, 584, 1.1) + S.lane(0, 1920, 616, 90) + S.shadow(370, 648, 560) + S.shadow(1660, 652, 420) +
        branch(p0, p1, 1.25) + d.svg + A('huoche', gg) + rope(`M ${a.x} ${a.y} L ${k.x} ${k.y + 4}`) + line(`M ${k.x - 4} ${k.y - 34} q 18 34 4 70`, 26) + line(`M ${k.x - 4} ${k.y - 34} q 18 34 4 70`, 15, '#E2B66E') +
        S.dust(690, 650, 1.1) + S.sweat(560, 330, 2.4) + S.sweat(170, 340, 2.2) + S.sweat(1760, 270, 2.4) + S.sweat(1420, 300, 2) + S.sfx('嘿哟！', 620, 230, 140, -8) + S.sfx('嘿哟！', 1230, 270, 110, 6);
    },
    // 8 剖面: under the ground the roots are drinking
    8: () => {
      const g = 330, yy = put('xiaofangche', { cx: 1530, base: g, w: 560, flip: true }), h = yy.at('hoseOut');
      const R = ['M 500 340 Q 440 430 300 470 Q 200 490 130 580', 'M 540 340 Q 500 480 430 640', 'M 570 340 Q 580 500 600 680', 'M 610 340 Q 680 470 800 530 Q 880 570 930 660', 'M 640 340 Q 760 400 960 430', 'M 440 420 Q 380 520 300 600', 'M 730 480 Q 760 580 740 660'];
      return S.land('noon', g, { sunAt: [960, 70], r: 46 }) + S.puff(1180, 90, 0.8) + fields(g - 32) + S.farTree(1120, g - 30, 0.7) + S.soil(0, g, 1920, 380) + `<path d="M 40 ${g} Q 70 620 570 620 Q 1060 620 1100 ${g} Z" fill="${WATER}" opacity=".28"/>` +
        S.lane(860, 1920, g, 34) + `<path d="M 0 ${g} H 860" stroke="${INK}" stroke-width="7"/><rect x="0" y="${g - 30}" width="860" height="28" fill="#84C95A"/>` +
        R.map((d, i) => limb(d, '#B7793F', i > 4 ? 12 : 22, 12)).join('') + bigTree(570, g + 4, 0.98, { broken: true }) + S.puddle(700, 1230, g + 4, 16) + leafBit(1010, g - 12, 8, 0.8) + leafBit(1130, g - 10, -12, 0.7) +
        yy.svg + spray(`M ${h.x - 20} ${h.y - 8} Q 990 -10 690 ${g - 12}`, 30) + nozzle(h, 1.1, -1, 24) + [[640, 290, -40], [740, 280, 40], [690, 250, 0], [780, 312, 70]].map(([x, y, r]) => S.drop(x, y, 1.1, r)).join('') +
        [[380, 520], [505, 560], [660, 470], [690, 600], [850, 500], [250, 540], [540, 640], [870, 640]].map(([x, y], i) => S.drop(x, y, 1.2 + (i % 2) * 0.3)).join('') + S.sfx('哗啦啦！', 1290, 520, 120, -5);
    },
    // 9 三格: round and round, until it is perfect
    9: () => {
      const G = 590, tail = (a, q, b) => tape(`M ${a.x} ${a.y} Q ${q.x} ${q.y} ${b.x} ${b.y}`, 20);
      return S.panels([
        () => { const o = { cx: 455, base: G, w: 440, flip: true }, f = S.at('huoche', o, 'front'), s = 0.92, x = 160; return S.land('noon', 500, { sunAt: null }) + S.farTree(620, 476, 1) + ground(540, '#84C95A') + bigTree(x, G - 6, s, { broken: true, bandage: 1 }) + A('huoche', o) + tail({ x: x + 56 * s, y: G - 6 - 194 * s }, { x: 260, y: 560 }, { x: f.x + 4, y: f.y - 8 }); },
        (w) => `<rect width="${w}" height="652" fill="#BFE6C6"/>` + `<circle cx="${w / 2}" cy="330" r="250" fill="#DDF3DC"/>` + bigTree(w * 0.36, 830, 2.1, { broken: true, bandage: 3 }) + line('M 60 470 Q 200 560 350 470 M 350 470 l -44 0 M 350 470 l -8 44', 13),
        () => { const s = 0.98, x = 150; return S.land('noon', 420, { sunAt: null }) + S.farTree(660, 396, 1.1) + ground(470, '#84C95A') + bigTree(x, G - 30, s, { broken: true, bandage: 4 }) + A('huoche', { cx: 445, base: 640, w: 560, flip: true }) + S.sfx('绑好啦！', 480, 160, 104, 5) + S.heart(320, 250, 1.4); }
      ], { widths: [1.2, 0.8, 1.2] });
    },
    // 10 evening: everybody quiet round the hurt tree
    10: () => {
      const d = S.digger({ cx: 1537, base: 640, w: 640, flip: true, expr: 'worried' }, { elbow: [486, 92], wrist: [606, 142], rot: -4 });
      return S.land('dusk', 480, { sunAt: [1740, 250], r: 84 }) + S.puff(300, 90, 1, 'dusk') + S.puff(620, 180, 0.7, 'dusk') + fields(448, 'dusk') + S.farTree(740, 456, 1, 'dusk') + ground(530, '#7FA04F') + shade(1100, 610, 420, 34, 0.3) +
        bigTree(1100, 600, 1, { look: 'dusk', broken: true, bandage: 4 }) + S.shadow(400, 668, 680) + S.shadow(1637, 642, 330) + d.svg + A('jingche', { cx: 400, base: 668, w: 700, expr: 'worried' }) + S.shadow(1330, 688, 300) + A('kache', { cx: 1330, base: 688, w: 360, flip: true, expr: 'worried' }) + S.heart(860, 450, 1.7) + S.heart(935, 395, 0.95);
    },
    // 11 春天: leaves, leaves, leaves
    11: () => {
      const an = S.digger({ cx: 330, base: 660, w: 400, expr: 'surprised' }, { elbow: [440, 60], wrist: [500, -50], rot: 150 });
      return S.land('morning', 560, { sunAt: [150, 120], r: 60 }) + S.puff(1780, 120, 1) + fields(528, 'morning') + windmill(1800, 530, 0.7, 10) + ground(600, '#8FD268') + shade(960, 650, 600, 34, 0.25) + crownBlobs([[420, 150, 150], [1500, 150, 150], [560, 60, 170], [1360, 50, 170], [330, 90, 110], [1600, 100, 110], [440, -40, 130], [1500, -40, 130]], LEAF.spring, 8) +
        [[350, 90], [395, 235], [1490, 215], [1570, 80], [330, 200]].map(([x, y]) => blossom(x, y, 18)).join('') + bigTree(960, 640, 1.16, { look: 'spring', broken: true, bandage: 4 }) + an.svg + A('kache', { cx: 1500, base: 664, w: 310, flip: true, expr: 'surprised' }) +
        petal(180, 480, 20) + petal(620, 480, -30) + petal(1300, 440, 30) + petal(1680, 420, -10) + petal(1240, 560, 50) + S.flower(55, 690, 0.75) + S.flowers(1690, 1880, 690, 3, 0.75);
    },
    // 12 from above: a picnic with everybody round the blanket
    12: () => S.land('noon', 250, { sunAt: null }) + fields(222) + ground(270, '#8FD268') + shade(960, 480, 900, 200, 0.16) + bigTree(960, 350, 0.82, { look: 'spring', broken: true, bandage: 4 }) + canopy(14, 'spring', 2) +
      A('xiaoche', { cx: 290, base: 400, w: 440 }) + A('jingche', { cx: 680, base: 380, w: 330 }) + A('kache', { cx: 1240, base: 384, w: 290, flip: true }) + A('xiaofangche', { cx: 1620, base: 400, w: 460, flip: true }) +
      picnic(960, 420, 900, 240) + `<ellipse cx="800" cy="520" rx="120" ry="42" fill="#FFFFFF" stroke="${INK}" stroke-width="7"/>` + S.apple(750, 506, 30) + S.apple(812, 512, 30) + S.apple(864, 502, 28) + S.apple(790, 468, 28) + melon(1010, 480, -6) + melon(1120, 540, 10) + melon(990, 590, 4) + cup(680, 610, '#F2C230') + cup(1270, 500, '#7FC4EE') + cup(1210, 624, '#F9B4C6') +
      A('wajueji', { cx: 330, base: 672, w: 500 }) + A('huoche', { cx: 1650, base: 672, w: 500, flip: true }) + petal(560, 450, 20) + petal(1430, 440, -30) + petal(1150, 660, 10)
  };

  const book = {
    id: 'dashu',
    title: '大树', word: '大树', cars: ['wajueji', 'kache', 'huoche', 'jingche', 'xiaoche', 'xiaofangche'], sub: '{挖}一家的故事　新词：大树',
    cover: {
      label: '春天，一棵大大的绿树，树干上绑着白色绷带，树上开满小花。{挖:车}伸出长手臂抱着大树，{卡:车}在另一边笑，飘着两颗爱心。',
      scene: cover(),
      note: '陪读提示：每次读到红色的“大树”，张开手臂做一棵大大的树。'
    },
    pages: [
      {
        lines: ['{校}家门口有一棵大树，', '大树下面凉凉的。'],
        label: '红屋顶的{校}家旁边有一棵很大很大的绿树，比房子还高。树下有一片树荫，{校:车}停在树荫里，笑眯眯的。远处有一座风车。',
        scene: pages[1](),
        note: '指一指：大树在哪里？{校}家在哪里？'
      },
      {
        lines: ['{挖}和{卡}最喜欢', '在大树下面玩。'],
        label: '站在大树下面，头上都是绿叶子，地上有一点一点的阳光。{挖}用长手臂把皮球抛起来，{卡}开心地摇铃铛。',
        scene: pages[2](),
        note: '你喜欢在哪里玩？'
      },
      {
        lines: ['一天晚上，风很大，', '大树摇呀摇。'],
        label: '从{校}家的窗户往外看：天黑黑的，大风呼呼地吹，大树被吹得歪向一边，树叶飞起来，窗帘也飘起来。',
        scene: pages[3](),
        note: '学大风的声音：呼——呼——'
      },
      {
        lines: ['咔嚓！一根大树枝', '掉下来了！'],
        label: '大特写：大树右边的大树枝断了，正在往下掉，断口露出浅色的木头，木片飞出来。',
        scene: pages[4](),
        note: '找一找：树枝是从哪里断的？'
      },
      {
        lines: ['树枝挡住了路，', '{校}出不去了。'],
        label: '第二天早上，大树枝横躺在路上，好大好大。{校:车}停在树枝前面，很着急，流着汗。',
        scene: pages[5](),
        note: '{校}为什么出不去？'
      },
      {
        lines: ['{挖}说：“我来！”', '他用长手臂抬树枝。'],
        label: '{挖:车}用长手臂和铲斗把树枝的一头高高地抬起来。{校}在路的那一边看着，很惊讶。',
        scene: pages[6](),
        note: '{挖}用什么抬树枝？（长手臂和铲斗）'
      },
      {
        lines: ['树枝太重了，', '{火:全}来一起拉。'],
        label: '{挖}抬着树枝很吃力，流着汗。绿色的{火:车称}用绳子拴住树枝，用力往左边拉，车头都翘起来了。',
        scene: pages[7](),
        note: '一起喊：嘿哟！嘿哟！'
      },
      {
        lines: ['{消}用水管冲干净路，', '还给大树喝水。'],
        label: '红色的{消:车}用水管把路冲干净，又把水喷到大树脚下。泥土下面，长长的树根在喝水。',
        scene: pages[8](),
        note: '大树也要喝水吗？'
      },
      {
        lines: ['{火:全}认真地', '给大树绑好绷带。'],
        label: '三幅图：{火:车称}把白色的绷带一圈一圈绑在大树断掉的地方；绕了好几圈；最后打一个蝴蝶结，绑好了。',
        scene: pages[9](),
        note: '绷带绑在大树的哪里？'
      },
      {
        lines: ['{警:全}说：“大树受伤了，', '我们要照顾它。”'],
        label: '傍晚，白色的{警:车称}在大树左边说话。大树绑着绷带，{挖}用长手臂轻轻摸着树干，{卡}也有点担心。',
        scene: pages[10](),
        note: '大树受伤了，我们可以怎么照顾它？'
      },
      {
        lines: ['春天到了，大树长出新叶子，', '又绿又密。'],
        label: '春天，大树的新叶子又多又密，天空都快看不见了，树上开满粉色的小花，断口上冒出一根小新芽。小小的{挖}和{卡}抬头看。',
        scene: pages[11](),
        note: '春天的大树是什么样子的？'
      },
      {
        lines: ['全家在大树下面，', '一起野餐。'],
        label: '大树下面铺着红白格子的野餐布，上面有苹果、西瓜和杯子。{校}、{警:全}、{卡}、{消}、{挖}、{火:全}围在一起，都很开心。',
        scene: pages[12](),
        note: '数一数：大树下面有几个人？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“大树”？',
      note: '答案：正文里一共 10 个“大树”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${bigTree(292, 588, 0.6, { look: 'spring' })}
        <path d="M 30 590 H 590" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
      </svg>`
    }
  };
  Book.define(book);
})();

/* 《快来看！》 可定制书架 23 · 新字：看  (故事单: 故事单.md)
   用到的车：挖掘机、校车
   雨停了，山顶上的{校}看见天边有彩虹，喊{挖}“快来看！”。{挖}在山下看不见，努力爬上山，和{校}一起看彩虹。
   地图：高山在右边，{校}的家在山顶；{挖}从左下的山谷往上爬；彩虹在山的那一边（右边）。时间：雨刚停 → 中午 → 傍晚。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320';

  // a rainbow standing on (cx, cy) with outer radius r; with ink lines: only for the word card
  function rainbow(cx, cy, r) {
    const cols = ['#E0352B', '#FF8A3D', '#F2C230', '#6FB24A', '#2F6FD0', '#8A5CC8'], bw = 22;
    const arc = (rr, color, sw) => `<path d="M ${cx - rr} ${cy} A ${rr} ${rr} 0 0 1 ${cx + rr} ${cy}" fill="none" stroke="${color}" stroke-width="${sw}"/>`;
    const mid = r - bw * (cols.length - 1) / 2;
    return arc(mid, INK, bw * cols.length + 12) + cols.map((c, i) => arc(r - i * bw, c, bw)).join('');
  }
  // ---------- local props ----------
  const COLS = ['#E0352B', '#FF8A3D', '#F2C230', '#6FB24A', '#2F6FD0', '#8A5CC8']; // six colours, the same on every page
  // the rainbow in the sky: soft, no ink. (cx, cy) = middle of the circle, r = outer radius, bw = width of one colour
  const bow = (cx, cy, r, bw = 40, o = 0.92) => `<g opacity="${o}" fill="none">` + COLS.map((c, i) => `<circle cx="${cx}" cy="${cy}" r="${r - (i + 0.5) * bw}" stroke="${c}" stroke-width="${bw + 1}"/>`).join('') + '</g>';
  const at = (x, y, s, body, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${body}</g>`;
  // far away: pointed mountains with snow (this book's own landscape)
  const peak = (x, y, w, h, c, snow = 0.9) => `<path d="M ${x - w} ${y} L ${x - w * 0.12} ${y - h * 0.96} Q ${x} ${y - h * 1.06} ${x + w * 0.12} ${y - h * 0.96} L ${x + w} ${y} Z" fill="${c}"/>` +
    (snow ? `<path d="M ${x - w * 0.34} ${y - h * 0.72} L ${x - w * 0.12} ${y - h * 0.96} Q ${x} ${y - h * 1.06} ${x + w * 0.12} ${y - h * 0.96} L ${x + w * 0.34} ${y - h * 0.72} L ${x + w * 0.16} ${y - h * 0.8} L ${x} ${y - h * 0.68} L ${x - w * 0.16} ${y - h * 0.8} Z" fill="#FFFFFF" opacity="${snow}"/>` : '');
  const PC = { noon: ['#A9CFE0', '#96C2D6'], morning: ['#C3D6E2', '#B2CAD9'], dusk: ['#A87898', '#96688C'] };
  const range = (y, t, list) => list.map(([x, w, h], i) => peak(x, y, w, h, PC[t][i % 2], t === 'dusk' ? 0.45 : 0.85)).join('');
  const pines = (list, t = 'noon') => list.map(([x, y, s]) => S.farPine(x, y, s, t)).join('');
  // the lake down in the valley, and the wet, just-rained ground
  const lake = (x, y, rx, ry, c = '#7CC3E6') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>` +
    [[-0.45, -0.2], [0.1, 0.25], [0.4, -0.3]].map(([a, b]) => `<path d="M ${x + a * rx} ${y + b * ry} h ${rx * 0.24}" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".7"/>`).join('');
  const pool = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.17}" fill="#7FC4EE" stroke="${INK}" stroke-width="5"/><path d="M ${x - rx * 0.5} ${y - 2} h ${rx * 0.5}" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>`;
  const grey = (x, y, s) => at(x, y, s, `<g fill="#9BA7B3" opacity=".95"><circle cx="-60" r="40"/><circle cx="-10" cy="-28" r="54"/><circle cx="52" cy="-8" r="44"/><rect x="-98" y="-6" width="194" height="46" rx="23"/></g>`);
  const rays = (x, y, r1, n = 18, c = '#FFFFFF', o = 0.35) => `<g opacity="${o}">` + Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, d = Math.PI / n * 0.5; return `<path d="M ${x} ${y} L ${x + Math.cos(a - d) * r1} ${y + Math.sin(a - d) * r1} L ${x + Math.cos(a + d) * r1} ${y + Math.sin(a + d) * r1} Z" fill="${c}"/>`; }).join('') + '</g>';
  const sparkle = (x, y, s = 1) => at(x, y, s, `<path d="M 0 -26 Q 4 -4 26 0 Q 4 4 0 26 Q -4 4 -26 0 Q -4 -4 0 -26 Z" fill="#FFFFFF"/>`);
  const GRASS = '#84C95A', GRASS2 = '#6FB24A';
  const ink = (d, fill, w = 9) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

  // ---------- the pictures ----------
  const pic = {};

  // cover: both of them, big, in front of a very big rainbow
  pic[0] = () => S.land('noon', 600, { sunAt: [150, 110], r: 56, hills: 0 }) + range(580, 'noon', [[260, 330, 260], [1750, 380, 330]]) + S.puff(420, 90, 0.8) + S.puff(1800, 100, 0.9) + bow(1120, 700, 680, 54) +
    `<path d="M 0 560 Q 500 470 1000 560 Q 1500 620 1920 540 V 700 H 0 Z" fill="#A5D585"/>` + pines([[60, 560, 0.7], [1790, 550, 0.8], [1860, 560, 1]]) +
    ink('M -10 640 Q 960 560 1930 640 V 720 H -10 Z', GRASS) + S.digger({ cx: 520, base: 660, w: 800 }, { elbow: [450, 60], wrist: [545, 80], rot: 110 }).svg + A('xiaoche', { cx: 1330, base: 656, w: 800 }) +
    S.heart(905, 490, 1.4);
  // 1 远景: the high mountain, the little home on top, the rain going away
  pic[1] = () => S.land('morning', 640, { sunAt: [330, 150], r: 74, hills: 0 }) + rays(330, 150, 2200, 18, '#FFF3C9', 0.35) + `<circle cx="330" cy="150" r="74" fill="#FFD34E"/>` + range(640, 'morning', [[250, 330, 300], [1700, 420, 380], [620, 260, 220]]) +
    `<path d="M 0 610 Q 400 540 900 600 T 1920 580 V 700 H 0 Z" fill="#A9D09A"/>` + lake(260, 650, 240, 26) + pines([[60, 620, 0.6], [560, 660, 0.8], [1820, 640, 0.9], [1740, 660, 0.7]], 'morning') +
    grey(1560, 110, 1.5) + grey(1800, 210, 1.1) + `<g opacity=".8">${[[1480, 190], [1560, 200], [1640, 186], [1740, 280], [1830, 290], [1600, 260], [1520, 270]].map(([x, y]) => `<path d="M ${x} ${y} l -12 44" stroke="#7FB4D6" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>` +
    ink('M 440 720 Q 640 640 700 480 Q 750 330 830 318 H 1300 Q 1370 326 1410 480 Q 1470 640 1660 720 Z', '#8CC46B', 9) + `<path d="M 1180 326 H 1300 Q 1364 334 1402 480 Q 1460 640 1640 714 H 1330 Q 1230 560 1180 326 Z" fill="#6DA854" opacity=".55"/>` +
    pines([[800, 600, 0.9], [890, 640, 0.7], [1330, 600, 1], [1110, 670, 0.6]], 'morning') + S.house(905, 320, 0.52) + A('xiaoche', { cx: 1150, base: 322, w: 330 }) + pool(1040, 362, 72) + pool(1245, 352, 44) + pool(840, 364, 42);
  // 2 大特写: 哇! the rainbow is in the windows too
  pic[2] = () => {
    const id = 'kw', win = [78, 150, 222, 296, 370], glass = `<clipPath id="${id}">${win.map(x => `<rect x="${x + 4}" y="106" width="54" height="50" rx="8"/>`).join('')}</clipPath><g clip-path="url(#${id})">${bow(260, 300, 200, 11, 0.85)}</g>`;
    return S.land('noon', 620, { sunAt: null, hills: 0 }) + rays(1640, 480, 1500, 22, '#FFFFFF', 0.3) + range(620, 'noon', [[1330, 260, 200], [1860, 300, 260]]) + bow(1700, 640, 480, 44) + `<path d="M 1000 620 Q 1400 540 1920 600 V 700 H 1000 Z" fill="#A5D585"/>` + pines([[1330, 620, 0.7], [1870, 620, 0.8]]) +
      ink('M -10 660 Q 700 640 1300 700 V 740 H -10 Z', GRASS) + A('xiaoche', { cx: 560, base: 770, w: 1420, expr: 'surprised', front: glass }) + S.sfx('哇！', 1420, 190, 180, -8);
  };
  // 3 from high up: the call goes all the way down into the valley
  pic[3] = () => {
    const o = { cx: 1530, base: 402, w: 600, flip: true };
    return S.land('noon', 230, { sunAt: [250, 80], r: 44, hills: 0 }) + range(230, 'noon', [[160, 240, 130], [620, 300, 180], [1010, 220, 130]]) + `<rect y="200" width="1920" height="500" fill="#A5D585"/><path d="M 0 330 Q 500 270 1100 340 T 1920 340 V 700 H 0 Z" fill="#93CC73"/><path d="M 0 520 Q 500 440 1200 540 T 1920 540 V 700 H 0 Z" fill="${GRASS}"/>` +
      lake(640, 400, 230, 40) + `<path d="M 80 700 Q 260 640 520 640 T 900 560 T 860 470 T 1100 420" fill="none" stroke="#E9D9B0" stroke-width="34" stroke-linecap="round"/>` + S.farHouse(160, 380, 0.55) + S.farHouse(250, 366, 0.45, { roof: '#5E8FC4' }) + pines([[60, 440, 0.5], [350, 440, 0.45], [930, 390, 0.45], [980, 400, 0.55], [720, 610, 0.7]]) +
      S.shadow(300, 636, 200) + A('wajueji', { cx: 330, base: 634, w: 270 }) +
      ink('M 1930 398 H 1230 Q 1150 400 1140 470 Q 1100 560 1130 720 H 1930 Z', '#9A7B5A') + `<path d="M 1920 402 H 1232 Q 1160 404 1146 470 Q 1220 430 1300 452 T 1500 450 T 1720 456 T 1920 444 Z" fill="${GRASS}"/>` + [[1240, 540, 60], [1420, 600, 90], [1660, 540, 70], [1300, 660, 50]].map(([x, y, w]) => `<path d="M ${x} ${y} h ${w} l 18 24" fill="none" stroke="#7A5C40" stroke-width="8" stroke-linecap="round"/>`).join('') +
      A('xiaoche', o) + S.sfx('快来看！', 930, 160, 140, -8) + S.sfx('快来看！', 590, 320, 88, -12) + [0, 1, 2].map(i => `<path d="M ${490 - i * 34} ${392 + i * 34} q -8 34 24 50" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`).join('');
  };
  // 4 at the foot of the mountain: a green wall, no top to be seen
  pic[4] = () => S.land('noon', 640, { sunAt: null, hills: 0 }) + range(640, 'noon', [[200, 260, 220]]) + S.puff(260, 110, 1) + pines([[60, 616, 0.7], [140, 620, 0.9]]) +
    ink('M 880 720 Q 960 560 1010 430 T 1190 170 T 1290 -20 H 1930 V 720 Z', '#7CBF55', 11) + `<path d="M 1200 720 Q 1290 480 1420 330 T 1600 -20 H 1920 V 720 Z" fill="#6DB04B"/><path d="M 1560 720 Q 1600 480 1740 300 T 1870 -20 H 1920 V 720 Z" fill="#5E9F42"/>` +
    [[1130, 480, 1.3], [1560, 250, 1.4], [1760, 600, 1.6], [1380, 660, 1.4]].map(([x, y, s]) => S.farPine(x, y, s)).join('') + S.rock(1010, 660, 1.1) + S.rock(1470, 470, 0.8) + [[1240, 330], [1300, 560], [1680, 440]].map(([x, y]) => S.tuft(x, y, 1.6, '#4C8A38')).join('') + S.puff(1250, 60, 1.5) + S.puff(1560, 40, 1.8) + S.puff(1820, 80, 1.4) +
    S.shadow(330, 664, 520) + A('wajueji', { cx: 450, base: 662, w: 820, expr: 'worried' }) + S.sfx('？', 800, 210, 200, 8);
  // 5 像地图: the whole mountain and the winding road up
  pic[5] = () => {
    // the winding road, drawn as one shape that gets narrower towards the top
    const bez = [[-60, 690, 440, 690, 880, 662, 1290, 594], [1290, 594, 1410, 574, 1410, 500, 1290, 488], [1290, 488, 1100, 470, 920, 456, 730, 438], [730, 438, 620, 428, 620, 372, 730, 360], [730, 360, 870, 344, 1010, 330, 1150, 312], [1150, 312, 1236, 300, 1236, 252, 1150, 242], [1150, 242, 1100, 236, 1050, 230, 1000, 224]];
    const pts = [];
    bez.forEach((b, i) => { for (let k = 0; k < 16; k++) {
      const t = k / 16, u = 1 - t, at = (o) => u * u * u * b[o] + 3 * u * u * t * b[o + 2] + 3 * u * t * t * b[o + 4] + t * t * t * b[o + 6];
      pts.push([at(0).toFixed(1), at(1).toFixed(1), 76 - 42 * (i + t) / 7]);
    } });
    const road = (more, col) => pts.slice(1).map((p, i) => `<path d="M ${pts[i][0]} ${pts[i][1]} L ${p[0]} ${p[1]}" stroke="${col}" stroke-width="${(p[2] + more).toFixed(1)}" stroke-linecap="round"/>`).join('');
    return S.land('noon', 600, { sunAt: [180, 110], r: 54, hills: 0 }) + range(600, 'noon', [[160, 280, 220], [1800, 300, 330], [460, 220, 170]]) + S.puff(560, 90, 0.8) + S.puff(1500, 120, 0.9) + `<rect y="560" width="1920" height="140" fill="#93CC73"/>` +
      ink('M 120 720 Q 430 620 560 450 Q 700 220 850 206 H 1190 Q 1300 220 1420 430 Q 1560 640 1880 720 Z', GRASS) + `<path d="M 1190 212 Q 1294 226 1412 430 Q 1550 636 1850 714 H 1500 Q 1340 480 1190 212 Z" fill="${GRASS2}" opacity=".6"/>` +
      road(12, INK) + road(0, '#EBDAB0') +
      pines([[600, 600, 0.8], [900, 570, 0.7], [1080, 560, 0.6], [830, 320, 0.4], [1000, 390, 0.5], [1380, 660, 0.9], [1500, 640, 0.7], [1220, 420, 0.5]]) +
      S.house(910, 208, 0.36) + A('xiaoche', { cx: 1090, base: 208, w: 210, flip: true }) + A('wajueji', { cx: 420, base: 690, w: 380, rot: -2 }) + S.motion(230, 600, 0, 3, 80);
  };
  // 6 斜着的画面: so steep, so tired
  pic[6] = () => {
    const d = S.digger({ cx: 0, base: 6, w: 800, expr: 'worried' }, { elbow: [424, 88], wrist: [500, 196], rot: 4 });
    return S.land('noon', 700, { sunAt: [1260, 100], r: 60, hills: 0, near: false }) + range(700, 'noon', [[1500, 380, 420], [1850, 300, 300]]) + S.puff(960, 90, 0.9) + S.puff(150, 90, 0.9) +
      `<g transform="translate(860 470) rotate(-27)">${ink('M -1300 0 H 1700 V 1300 H -1300 Z', GRASS, 11)}<path d="M -1300 90 Q -600 60 0 110 T 1700 90 V 1300 H -1300 Z" fill="${GRASS2}" opacity=".7"/>${S.farPine(760, 4, 1.3)}${S.farPine(900, 4, 1)}${S.tuft(560, 2, 1.6, '#4C8A38')}${d.svg}</g>` +
      S.lump(505, 650, 22) + S.lump(372, 640, 20, 40) + S.lump(236, 668, 16, 80) + `<path d="M 486 610 q -60 -46 -104 2 M 350 612 q -58 -30 -104 30" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` +
      S.sweat(500, 170, 3) + S.sweat(430, 260, 2.4) + S.sweat(570, 80, 2.4);
  };
  // 7 the bus leans over the top: 加油!
  pic[7] = () => S.land('noon', 640, { sunAt: null, hills: 0 }) + range(640, 'noon', [[90, 280, 260], [420, 240, 200]]) + S.puff(1780, 90, 1) + S.house(1810, 498, 0.9) +
    ink('M -10 730 L 640 582 Q 700 570 800 562 L 1500 500 Q 1560 494 1640 492 H 1930 V 720 H -10 Z', GRASS, 10) + `<path d="M 120 760 L 700 630 Q 1000 610 1500 560 T 1920 550 V 700 H 120 Z" fill="${GRASS2}" opacity=".6"/>` + S.tuft(1500, 640, 1.7, '#4C8A38') + S.tuft(980, 670, 1.5, '#4C8A38') +
    A('xiaoche', { cx: 1180, base: 532, w: 1000, flip: true, rot: -5 }) + A('wajueji', { cx: 320, base: 660, rot: -13, w: 480 }) + S.sfx('加油！', 380, 190, 160, -8);
  // 8 三格: one pull, one more, up and up
  pic[8] = () => {
    const step = (x, y, a, w, pose, expr = 'happy') => { const d = S.digger({ cx: 0, base: 4, w, expr }, pose); return `<g transform="translate(${x} ${y}) rotate(${a})">${ink('M -1000 0 H 1400 V 1400 H -1000 Z', GRASS, 9)}<path d="M -1000 60 H 1400 V 1400 H -1000 Z" fill="${GRASS2}" opacity=".6"/>${d.svg}${S.dust(d.mouth.x + 14, -4, 0.8)}${S.lump(d.mouth.x - 40, -46, 12)}</g>`; };
    return S.panels([
      () => S.land('noon', 620, { sunAt: null, hills: 0 }) + range(620, 'noon', [[120, 240, 300], [420, 260, 240]]) + pines([[70, 560, 0.9]]) + step(270, 560, -14, 500, { elbow: [446, 90], wrist: [548, 238], rot: 14 }) + S.sfx('嘿！', 170, 170, 110, -8),
      () => S.land('noon', 700, { sunAt: [500, 100], r: 44, hills: 0, near: false }) + range(700, 'noon', [[100, 260, 330]]) + S.puff(180, 330, 0.6) + step(280, 500, -24, 500, { elbow: [412, 60], wrist: [470, 222], rot: -6 }) + S.sfx('嘿！', 270, 150, 110, 6),
      () => S.land('noon', 760, { sunAt: null, hills: 0, near: false }) + range(760, 'noon', [[140, 200, 200]]) + S.puff(130, 480, 0.8) + S.puff(110, 90, 0.7) + `<g transform="translate(550 285)">${S.house(0, 0, 0.36)}</g>` + step(290, 440, -34, 500, { elbow: [446, 92], wrist: [548, 240], rot: 14 }) + S.sfx('嘿！', 200, 210, 110, -6)
    ]);
  };
  // 9 大特写: up on top, eyes wide open; we do not see yet what it sees
  pic[9] = () => S.land('noon', 560, { sunAt: null, hills: 0 }) + rays(1940, 120, 2300, 26, '#FFF3C9', 0.6) + [[640, 0.22], [430, 0.35], [240, 0.7]].map(([r, o]) => `<circle cx="1940" cy="120" r="${r}" fill="#FFF6D8" opacity="${o}"/>`).join('') + S.puff(1180, 100, 0.9) +
    ink('M -10 560 H 1930 V 720 H -10 Z', GRASS) + S.house(1260, 566, 0.62) + S.shadow(1610, 612, 420) + A('xiaoche', { cx: 1610, base: 608, w: 480 }) + S.heart(1560, 300, 1.4) +
    S.digger({ cx: 620, base: 800, w: 1440, expr: 'surprised' }, { elbow: [424, 96], wrist: [480, 214], rot: 0 }).svg + sparkle(1800, 420, 1.2) + sparkle(1420, 150, 1) + sparkle(1700, 170, 1.5) + sparkle(1130, 240, 0.8);
  // 10 全景: the whole rainbow over the whole world
  pic[10] = () => {
    const g = 400;
    return S.land('noon', g, { sunAt: null, hills: 0 }) + range(g - 10, 'noon', [[760, 260, 170], [1180, 320, 230], [1640, 280, 190], [1880, 240, 250]]) + bow(1180, 470, 456, 40) + S.puff(300, 80, 1.1) + S.puff(1770, 70, 0.8) + S.puff(1180, 290, 0.7) +
      `<path d="M 0 ${g} Q 600 340 1200 ${g} T 1920 ${g - 20} V 700 H 0 Z" fill="#A5D585"/><path d="M 300 480 Q 1000 420 1920 490 V 700 H 300 Z" fill="#93CC73"/>` + lake(1240, 520, 400, 60) + `<clipPath id="lk"><ellipse cx="1240" cy="520" rx="400" ry="60"/></clipPath><g clip-path="url(#lk)"><g transform="translate(1180 462) scale(1 -0.24)">${bow(0, 0, 456, 40, 0.5)}</g></g>` +
      `<path d="M 700 600 Q 1300 600 1920 580 V 700 H 700 Z" fill="${GRASS}"/>` + S.farHouse(1560, 450, 0.5) + S.farHouse(1630, 444, 0.4, { roof: '#5E8FC4' }) + S.farHouse(1700, 456, 0.5, { roof: '#D8A13C' }) + pines([[780, 440, 0.5], [830, 450, 0.4], [1480, 450, 0.4], [800, 690, 0.9], [1720, 660, 0.8], [1800, 670, 1.1]]) +
      ink('M -10 470 H 620 Q 700 472 690 540 Q 740 620 700 720 H -10 Z', '#9A7B5A') + `<path d="M 0 474 H 620 Q 690 478 686 536 Q 600 500 480 522 T 240 520 T 0 524 Z" fill="${GRASS}"/>` + A('wajueji', { cx: 170, base: 472, w: 330, expr: 'surprised' }) + A('xiaoche', { cx: 500, base: 472, w: 300, expr: 'surprised' }) +
      `<path d="M 1420 200 q 14 -16 28 0 q 14 -16 28 0 M 1500 240 q 12 -14 24 0 q 12 -14 24 0" fill="none" stroke="#4A6A80" stroke-width="5" stroke-linecap="round"/>`;
  };
  // 11 仰视: the rainbow over their heads, the long arm reaching for it
  pic[11] = () => S.land('noon', 640, { sunAt: null, hills: 0 }) + bow(960, 1050, 1030, 52) + S.puff(90, 90, 1) + S.puff(1840, 110, 1) + range(640, 'noon', [[960, 280, 190]]) + `<path d="M 0 620 Q 960 540 1920 620 V 700 H 0 Z" fill="#A5D585"/>` + pines([[900, 610, 0.6], [1010, 610, 0.8]]) +
    ink('M -10 662 Q 960 620 1930 662 V 720 H -10 Z', GRASS) + S.digger({ cx: 560, base: 690, w: 860 }, { elbow: [462, 62], wrist: [552, -44], rot: 140 }).svg + A('xiaoche', { cx: 1450, base: 684, w: 740, flip: true }) +
    `<path d="M 960 118 l 34 -30 M 976 166 h 48 M 930 86 l 10 -44" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  // 12 傍晚: close together, the rainbow like a big gate behind them
  pic[12] = () => S.land('dusk', 600, { sunAt: null, hills: 0 }) + [[140, 70], [360, 150], [1640, 60], [1800, 170], [1500, 130], [240, 230]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${4 + i % 3 * 2}" fill="#FFF3C9"/>`).join('') + range(590, 'dusk', [[220, 380, 300], [1700, 420, 340], [620, 260, 160]]) + bow(980, 640, 600, 46, 0.85) + S.puff(130, 330, 0.9, 'dusk') + S.puff(1780, 300, 1, 'dusk') +
    `<path d="M 0 580 Q 960 500 1920 580 V 700 H 0 Z" fill="#8E8C66"/>` + S.farHouse(180, 590, 1.2, { roof: '#A3564F', wall: '#F3CFA4', lit: true }) + pines([[70, 600, 0.9], [1760, 590, 1], [1840, 600, 1.2]], 'dusk') + ink('M -10 640 Q 960 590 1930 640 V 720 H -10 Z', '#7FA04F') +
    S.shadow(620, 656, 420) + A('wajueji', { cx: 700, base: 654, w: 640 }) + S.shadow(1250, 652, 520) + A('xiaoche', { cx: 1230, base: 650, w: 600 }) + S.heart(960, 330, 2) + S.heart(1080, 250, 1.3) + S.heart(860, 240, 1.1);

  const book = {
    title: '快来看！', word: '看', cars: ['wajueji', 'xiaoche'],
    sub: '{挖}和{校}的故事　新字：看',
    cover: {
      label: '山顶上，{挖:车}和{校:车}笑着，一道很大的彩虹从他们后面跨过天空。',
      scene: pic[0](),
      note: '陪读提示：每次读到红色的“看”，就用手指指一指眼睛。'
    },
    pages: [
      {
        lines: ['{校}住在山顶上。', '雨停了，太阳出来了。'],
        label: '远远地看：一座高高的山，{校:车}和它的小房子在山顶上，地上有小水坑。灰色的雨云往右边飘走了，太阳出来了。',
        scene: pic[1](),
        note: '问一问：雨停了，天上出来了什么？（太阳）'
      },
      {
        lines: ['{校}往天边一看：', '“哇！”'],
        label: '{校:车}的大特写：它睁大眼睛看着天边的彩虹，车窗上也映着彩虹。',
        scene: pic[2](),
        note: '{校}看见了什么？指一指彩虹。'
      },
      {
        lines: ['{校}喊：“{挖}，', '快来看！快来看！”'],
        label: '从高处往下看：{校:车}在右边的山崖上朝山谷里喊，小小的{挖:车}在很远很远的山下。',
        scene: pic[3](),
        note: '一起大声喊：快来看！快来看！'
      },
      {
        lines: ['{挖}在山下，', '什么也看不见。'],
        label: '{挖:车}在山脚下，右边的大山像一堵绿色的墙，高得看不到顶。它头上有一个大问号。',
        scene: pic[4](),
        note: '{挖}为什么看不见？（山太高了，挡住了）'
      },
      {
          lines: ['“我要上山去看！”', '{挖}开始爬山。'],
          label: '像地图一样看整座山：一条弯弯的山路通到山顶，小小的{挖:车}刚刚开上山路，{校:车}在山顶上等着。',
          scene: pic[5](),
          note: '{挖}要去哪里？指一指山顶。'
        },
      {
          lines: ['山好高，坡好陡，', '{挖}累了。'],
          label: '很陡很陡的山坡，{挖:车}斜着往上爬，累得直冒汗，小石头往下滚。',
          scene: pic[6](),
          note: '{挖}是什么表情？（很累）'
        },
      {
        lines: ['{校}说：“{挖}，加油！', '再爬一点就看见了！”'],
        label: '{校:车}从山顶探出头来，大声喊加油，{挖:车}在下面的山坡上往上爬。',
        scene: pic[7](),
        note: '一起给{挖}加油：加油！加油！'
      },
      {
          lines: ['{挖}用长手臂，', '一下，一下，往上爬。'],
          label: '三格：{挖:车}把长手臂的铲斗扎进山坡里，一下，一下，拉着自己往上爬，一格比一格高。',
          scene: pic[8](),
          note: '指一指{挖}的长手臂。'
        },
      {
        lines: ['到山顶了！', '{挖}抬头一看——'],
        label: '{挖:车}的大特写：它到了山顶，睁大眼睛抬头看，右边照过来亮亮的光。{校:车}开心地在旁边等着。',
        scene: pic[9](),
        note: '猜一猜：{挖}看见了什么？翻过去看看！'
      },
      {
        lines: ['天边有一道彩虹！', '好大，好漂亮！'],
        label: '最大的风景：一道很大很大的彩虹跨过山谷和湖水。{挖:车}和{校:车}在山崖上，小小的。',
        scene: pic[10](),
        note: '数一数：彩虹有几种颜色？'
      },
      {
        lines: ['“{校}，你看！”', '“看见了，看见了！”'],
        label: '{挖:车}把长手臂高高地举起来，指着头顶上的彩虹，{校:车}笑着看着它。',
        scene: pic[11](),
        note: '你看见过彩虹吗？在哪里看见的？'
      },
      {
        lines: ['{挖}和{校}一起看，', '看呀看，看不够。'],
        label: '傍晚，天空变成了紫色和橙色，{挖:车}和{校:车}靠在一起，彩虹像一个大拱门在他们身后，旁边有小红心。',
        scene: pic[12](),
        note: '学一学：用手做一个小望远镜，看一看。'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“看”？',
      note: '答案：正文里一共 14 个“看”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${rainbow(310, 420, 280)}
        <path d="M 0 420 H 620 V 620 H 0 Z" fill="${S.colors.grass}" stroke="${INK}" stroke-width="8"/>
        <g transform="translate(130 300)">${Cars.draw('wajueji', { width: 360 })}</g>
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'kan' }, book));
})();

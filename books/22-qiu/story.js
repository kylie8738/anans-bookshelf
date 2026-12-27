/* 《球掉进沟里了》 可定制书架 22 · 新字：球  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车
   {挖}和{卡}踢球，{挖}一用力，球飞进了有水的沟里。{卡}够不着，急得叮铃铃。{挖}伸出铲斗把球捞上来，大家又一起玩球。
   地图：草地在左边，有水的沟在右边；远处是风车和高高的杨树。时间：早上 → 中午 → 傍晚 → 晚上。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320', WATER = '#7FC4EE', DEEP = '#4F9FCB', BANK = '#7A5634';
  const at = (x, y, s, body, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${body}</g>`;

  // ---------- local props ----------
  // this book's ball: mostly red, with white seams; rot turns it
  const redBall = (x, y, r = 44, rot = 0) => `<g transform="rotate(${rot} ${x} ${y})">` +
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#E0352B" stroke="${INK}" stroke-width="${Math.min(13, Math.max(5, r * 0.14))}"/>` +
    `<path d="M ${x - r * 0.95} ${y + r * 0.05} Q ${x} ${y - r * 0.4} ${x + r * 0.95} ${y + r * 0.05} M ${x - r * 0.05} ${y - r * 0.95} Q ${x - r * 0.45} ${y + r * 0.1} ${x + r * 0.05} ${y + r * 0.95}" fill="none" stroke="#FFFFFF" stroke-width="${Math.max(4, r * 0.13)}" stroke-linecap="round"/>` +
    `<circle cx="${x + r * 0.42}" cy="${y - r * 0.5}" r="${r * 0.12}" fill="#FFFFFF" opacity=".8"/></g>`;
  // a dashed trail behind a moving ball, along path d
  const trail = (d, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 26"/>`;
  // far away: a windmill and tall thin poplar trees (this book's own landscape)
  const mill = (x, y, s, rot = 20, wall = '#FFF1D6', roof = '#D8694F') => at(x, y, s,
    `<path d="M -34 0 L -22 -120 H 22 L 34 0 Z" fill="${wall}"/><path d="M -28 -116 Q 0 -166 28 -116 Z" fill="${roof}"/><rect x="-10" y="-34" width="20" height="34" fill="#8A6244"/>` +
    `<g transform="translate(0 -122) rotate(${rot})">${[0, 90, 180, 270].map(a => `<g transform="rotate(${a})"><rect x="-3" y="-92" width="6" height="92" fill="#8A6244"/><rect x="3" y="-90" width="22" height="66" fill="#FFFFFF" opacity=".9"/></g>`).join('')}<circle r="8" fill="#8A6244"/></g>`);
  const poplar = (x, y, s, t = 'noon') => at(x, y, s, `<rect x="-7" y="-30" width="14" height="32" fill="${t === 'night' ? '#3E3B3A' : '#8A6244'}"/><ellipse cy="-108" rx="30" ry="92" fill="${S.TIMES[t].tree}"/>`);
  const poplars = (list, t) => list.map(([x, y, s]) => poplar(x, y, s, t)).join('');
  // the ditch seen lying in the field, going away from us: [left, right] at the far end (yt) and at the near end (yb)
  const ditchFar = (xt, wt, yt, xb, wb, yb, water = WATER) => {
    const L = (k) => `${xt + wt * k} ${yt}`, B = (k) => `${xb + wb * k} ${yb}`;
    return `<path d="M ${L(0)} H ${xt + wt} L ${B(1)} H ${xb} Z" fill="${BANK}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
      `<path d="M ${L(0.3)} H ${xt + wt * 0.86} L ${B(0.86)} H ${xb + wb * 0.3} Z" fill="${water}"/>` +
      [0.35, 0.6, 0.85].map(k => { const x = xt + (xb - xt) * k + (wt + (wb - wt) * k) * 0.45, y = yt + (yb - yt) * k; return `<path d="M ${x} ${y} q 12 -9 24 0 t 24 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`; }).join('');
  };
  const ripple = (x, y, r, n = 2) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x}" cy="${y}" rx="${r * (1 + i * 0.35)}" ry="${r * (1 + i * 0.35) * 0.16}" fill="none" stroke="#FFFFFF" stroke-width="6" opacity="${0.9 - i * 0.25}"/>`).join('');
  const reed = (x, y, s) => at(x, y, s, `<path d="M 0 0 Q -4 -90 6 -150 M 0 0 Q 22 -60 48 -92 M 0 0 Q -24 -50 -44 -74" fill="none" stroke="#4E9A3A" stroke-width="10" stroke-linecap="round"/><rect x="-4" y="-186" width="20" height="56" rx="10" fill="#8A5A33" stroke="${INK}" stroke-width="5" transform="rotate(4 6 -150)"/>`);
  const bubbles = (list) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#D4EEFB" fill-opacity=".55" stroke="#FFFFFF" stroke-width="4"/>`).join('');
  const rays = (x, y, r0, r1, n = 18, c = '#FFE27A', o = 0.55) => `<g opacity="${o}">` + Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, d = Math.PI / n * 0.5, p = (r, t) => `${x + Math.cos(t) * r} ${y + Math.sin(t) * r}`; return `<path d="M ${p(r0, a - d)} L ${p(r1, a - d)} L ${p(r1, a + d)} L ${p(r0, a + d)} Z" fill="${c}"/>`; }).join('') + '</g>';

  // {挖} holding the ball: the digger, then the ball, then the front of the same bucket again over the ball's lower half.
  // ball = [dx, dy, r] from the wrist, in the car's 600 x 340 canvas
  function scoop(o, pose, ball, { inBucket = true } = {}) {
    const k = o.w / 600, [wx, wy] = pose.wrist, bx = wx + ball[0], by = wy + ball[1];
    const inner = `<g transform="translate(${wx - 497} ${wy - 204}) rotate(${pose.rot} 497 204)"><path d="M 486 190 Q 556 196 548 254 Q 536 292 488 286 L 462 264 Z" fill="#9A958E" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      `<path d="M 466 262 L 440 252 L 470 274 Z M 474 276 L 448 272 L 480 284 Z" fill="#D5D3CF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g><circle cx="${wx}" cy="${wy}" r="10" fill="#F2C230" stroke="${INK}" stroke-width="6"/>`;
    const front = `<g transform="translate(${o.cx - o.w / 2} ${o.base - 330 * k}) scale(${k})${o.flip ? ' translate(600 0) scale(-1 1)' : ''}">${inner}</g>`;
    const d = S.digger(o, pose), p = d.P(bx, by);
    return { body: d.svg, front: inBucket ? front : '', ball: redBall(p.x, p.y, ball[2] * k), p, P: d.P };
  }

  // ---------- the pictures ----------
  const pic = {};

  // cover: from inside the ditch, the ball big on the water, both looking down at it
  pic[0] = () => {
    const g = 360, L = 590, R = 1330;
    return S.land('noon', g, { sunAt: [960, 120], r: 56, hills: 0.7 }) + S.puff(720, 90, 0.7) + S.puff(1240, 70, 0.8) + mill(1120, g - 40, 0.9) + poplars([[800, g - 30, 0.7], [860, g - 30, 0.9], [1230, g - 30, 0.8]], 'noon') +
      S.soil(0, g, 1920, 360) + `<path d="M 0 ${g - 14} H ${L} V ${g + 26} H 0 Z M ${R} ${g - 14} H 1920 V ${g + 26} H ${R} Z" fill="#84C95A"/>` +
      `<path d="M ${L} ${g - 14} Q ${L + 60} 520 ${L + 130} 710 H ${R - 130} Q ${R - 60} 520 ${R} ${g - 14} Z" fill="#8DB56A"/><path d="M ${L + 26} ${g + 60} Q 960 ${g + 20} ${R - 26} ${g + 60} L ${R - 130} 710 H ${L + 130} Z" fill="${BANK}"/>` +
      redBall(960, 500, 138, -8) +
      `<path d="M ${L + 78} 556 Q 800 540 960 556 T ${R - 78} 556 L ${R - 130} 710 H ${L + 130} Z" fill="${WATER}" opacity=".86"/><path d="M ${L + 78} 556 Q 800 540 960 556 T ${R - 78} 556" fill="none" stroke="${INK}" stroke-width="7"/>` + ripple(960, 572, 180) +
      `<path d="M 0 ${g - 14} H ${L} Q ${L + 60} 520 ${L + 130} 710 M 1920 ${g - 14} H ${R} Q ${R - 60} 520 ${R - 130} 710" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>` +
      S.digger({ cx: 330, base: g - 12, w: 600, expr: 'surprised' }, { elbow: [440, 90], wrist: [530, 190], rot: -10 }).svg + A('kache', { cx: 1575, base: g - 12, w: 560, flip: true, expr: 'surprised' });
  };
  // 1 特写: the ball, big and round
  pic[1] = () => S.land('morning', 560, { sunAt: [1240, 150], r: 70, hills: 0.8 }) + S.puff(1640, 110, 1) + mill(1790, 515, 1.1, 10) + poplars([[960, 530, 0.8], [1020, 530, 1]], 'morning') +
    S.digger({ cx: 560, base: 760, w: 1250 }, { elbow: [450, 62], wrist: [555, 110], rot: -25 }).svg +
    S.shadow(1480, 662, 380) + redBall(1480, 490, 178) + S.tuft(1130, 690, 1.6) + S.tuft(1800, 660, 1.4) + S.flower(1700, 690, 0.8, { color: '#F2B630' });
  // 2 远景 (seen from a little above): the field, the friends, the ditch on the right
  pic[2] = () => {
    const g = 300;
    return S.land('morning', g, { sunAt: [260, 90], r: 44, hills: 0.7 }) + S.puff(900, 70, 0.7) + mill(980, g - 40, 0.8, 35) + poplars([[80, 280, 0.6], [140, 280, 0.8], [620, 280, 0.6], [1230, 280, 0.7], [1290, 280, 0.9], [1840, 280, 0.8]], 'morning') +
      `<path d="M 0 420 Q 500 330 1100 400 T 1920 360 V 700 H 0 Z" fill="#9AD077"/><path d="M 0 600 Q 600 500 1200 590 T 1920 560 V 700 H 0 Z" fill="#7FBF5E"/>` +
      ditchFar(1480, 60, 268, 1690, 210, 704) + [[1420, 380], [1560, 640], [60, 500], [720, 640]].map(([x, y]) => S.tuft(x, y, 1.1)).join('') +
      S.shadow(300, 538, 280) + A('wajueji', { cx: 360, base: 536, w: 440 }) + S.shadow(1230, 508, 330) + A('kache', { cx: 1230, base: 506, w: 350, flip: true }) +
      trail('M 590 545 Q 700 505 800 520') + S.shadow(880, 548, 90) + redBall(880, 512, 42, 40) + S.flower(200, 690, 0.6) + S.flower(1010, 690, 0.6, { color: '#B57EDC' });
  };
  // 3 特写: {卡} pushes the ball with its nose
  pic[3] = () => {
    const o = { cx: 1290, base: 655, w: 1080, flip: true }, b = S.at('kache', o, 'bell');
    return S.land('morning', 440, { sunAt: [330, 110], r: 50, hills: 0.8 }) + S.puff(1660, 120, 1.1) + poplars([[500, 410, 1], [1780, 410, 1.2], [1850, 410, 0.9]], 'morning') + `<path d="M 0 610 Q 900 560 1920 600 V 700 H 0 Z" fill="#7FBF5E"/>` +
      S.shadow(170, 474, 210) + A('wajueji', { cx: 220, base: 472, w: 330 }) + S.shadow(1290, 658, 960) + A('kache', o) + S.shadow(842, 662, 200) + redBall(842, 552, 108, -35) + S.motion(1735, 600, 180, 3, 90) +
      `<path d="M ${b.x - 60} ${b.y - 34} q -30 34 0 74 M ${b.x + 60} ${b.y - 34} q 30 34 0 74" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>` +
      S.sfx('叮铃铃！', 760, 190, 130, -6);
  };
  // 4 the ball flies up at us; the friends are tiny below
  pic[4] = () => {
    const g = 590, d = S.digger({ cx: 330, base: 655, w: 520 }, { elbow: [450, 80], wrist: [585, 70], rot: -75 });
    return S.land('noon', g, { sunAt: [960, 80], r: 46, hills: 0.5 }) + S.puff(560, 100, 1) + S.puff(1010, 240, 0.8) + mill(1130, g - 40, 0.6, 50) + poplars([[60, g - 30, 0.5], [1230, g - 30, 0.5], [1280, g - 30, 0.6]], 'noon') +
      ditchFar(1560, 60, g - 34, 1660, 190, 704) + S.shadow(270, 657, 330) + d.svg + S.shadow(1010, 652, 260) + A('kache', { cx: 1010, base: 650, w: 290, expr: 'surprised' }) +
      `<path d="M ${d.mouth.x + 40} ${d.mouth.y - 40} Q 860 130 1330 170 L 1370 330 Q 900 220 ${d.mouth.x + 40} ${d.mouth.y - 40} Z" fill="#FFFFFF" opacity=".55"/>` +
      `<path d="M 830 262 Q 1010 178 1240 178 M 900 290 Q 1060 236 1250 246 M 980 318 Q 1100 296 1262 312" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>` +
      redBall(1460, 230, 172, 30) + S.sfx('嘭！', 800, 510, 130, -10);
  };
  // 5 分格: it rolls, it tips over the edge, splash
  pic[5] = () => S.panels([
    (w) => S.land('noon', 420, { sunAt: null, hills: 0.7 }) + S.puff(430, 90, 0.8) + mill(462, 372, 0.8) + poplars([[578, 390, 0.9]], 'noon') +
      `<path d="M -10 420 Q 300 440 620 560 V 700 H -10 Z" fill="#8CCB5E" stroke="${INK}" stroke-width="8"/>` + S.tuft(110, 540, 1.3) + S.tuft(500, 640, 1.3) +
      `<path d="M 80 310 h 90 M 50 356 h 96 M 76 402 h 70" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>` + redBall(290, 350, 92, 60) + S.sfx('咕噜噜', 300, 180, 110, -6),
    () => S.land('noon', 300, { sunAt: null, hills: 0.6 }) + S.puff(170, 80, 0.7) + poplars([[520, 270, 0.7], [570, 270, 0.9]], 'noon') + S.soil(0, 300, 620, 400) +
      `<path d="M 300 290 Q 380 420 400 700 H 620 V 200 Z" fill="${S.TIMES.noon.near}"/><path d="M 300 300 Q 380 430 400 700 H 620 V 330 Z" fill="${BANK}"/><path d="M 386 560 H 620 V 700 H 400 Z" fill="${WATER}"/><path d="M 386 560 H 620" stroke="${INK}" stroke-width="7"/>` +
      `<path d="M 0 280 H 270 Q 318 282 336 330 L 300 330 Q 290 312 260 312 H 0 Z" fill="#8CCB5E"/><path d="M -10 280 H 270 Q 320 284 340 340 Q 392 450 400 700" fill="none" stroke="${INK}" stroke-width="9"/>` +
      `<path d="M 60 232 h 80 M 90 190 h 80" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>` + redBall(392, 252, 92, 170) + `<path d="M 510 210 q 60 60 50 140" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-dasharray="4 24"/>` + S.sfx('咕噜噜', 300, 120, 100, 6),
    () => `<rect width="800" height="700" fill="#8A6242"/><path d="M 0 0 H 700 V 60 Q 500 90 300 66 T 0 80 Z" fill="#84C95A"/>` + [[80, 180], [520, 210], [300, 140], [570, 330]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${20 + i * 3}" ry="${13 + i * 2}" fill="#A9774A"/>`).join('') +
      `<path d="M 130 480 Q 90 360 40 300 Q 150 330 190 400 Q 200 270 170 200 Q 260 260 280 370 Q 304 240 340 200 Q 350 280 350 370 Q 400 270 470 230 Q 430 320 430 410 Q 490 340 580 320 Q 510 400 490 480 Z" fill="#A9DAF3" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      redBall(304, 420, 96, 240) + `<path d="M 0 470 Q 150 440 304 470 T 620 470 V 700 H 0 Z" fill="${WATER}" opacity=".93"/><path d="M -10 470 Q 150 440 304 470 T 620 470" fill="none" stroke="${INK}" stroke-width="8"/>` + ripple(304, 510, 150) +
      [[60, 220, -30], [560, 230, 30], [400, 214, 10]].map(([x, y, r]) => S.drop(x, y, 1.6, r)).join('') + S.sfx('扑通！', 300, 160, 130, -5)
  ]);
  // 6 half above, half under the water: too far down for {卡}
  pic[6] = () => {
    const g = 330;
    return S.land('noon', g, { sunAt: [1480, 90], r: 50, hills: 0.6 }) + S.puff(1100, 90, 0.9) + mill(1700, g - 34, 0.8, 15) + poplars([[820, g - 30, 0.7], [1800, g - 30, 0.8], [1860, g - 30, 0.6]], 'noon') +
      `<path d="M 600 ${g + 20} Q 1200 ${g - 10} 1920 ${g + 10} V 700 H 600 Z" fill="#94693F"/>` + [[900, 410], [1180, 390], [1560, 420], [1800, 400], [1040, 460]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="24" ry="14" fill="#B58A5C"/>`).join('') +
      redBall(1420, 492, 100, 14) + `<path d="M 760 520 Q 1000 500 1300 520 T 1920 516 V 710 H 760 Z" fill="${WATER}" opacity=".86"/><path d="M 760 610 Q 1200 580 1920 612 V 710 H 760 Z" fill="${DEEP}" opacity=".7"/><path d="M 790 520 Q 1000 500 1300 520 T 1930 516" fill="none" stroke="${INK}" stroke-width="8"/>` + ripple(1420, 530, 150) +
      bubbles([[1000, 610, 9], [1022, 580, 6], [1660, 640, 10]]) + reed(1770, 704, 1.8) + reed(1850, 710, 1.5) +
      `<g clip-path="url(#bk6)">${S.soil(0, g, 960, 380)}</g><clipPath id="bk6"><path d="M 0 ${g} H 660 Q 740 ${g + 10} 760 430 Q 800 600 880 710 H 0 Z"/></clipPath>` +
      `<path d="M 0 ${g - 8} H 660 Q 726 ${g - 6} 742 ${g + 60} L 700 ${g + 46} Q 670 ${g + 34} 620 ${g + 36} H 0 Z" fill="#84C95A"/><path d="M -10 ${g - 8} H 660 Q 740 ${g} 760 430 Q 800 600 880 710" fill="none" stroke="${INK}" stroke-width="10"/>` +
      A('kache', { cx: 410, base: g - 6, w: 720, expr: 'worried' }) + S.drop(690, 96, 1.7, 24) + S.drop(738, 160, 1.3, 34);
  };
  // 7 大特写: the bell rings and rings
  pic[7] = () => {
    const o = { cx: 1300, base: 740, w: 1380, flip: true, expr: 'sad' }, b = S.at('kache', o, 'bell');
    return S.land('noon', 500, { sunAt: null, hills: 0.8 }) + S.puff(1700, 90, 1.1) + poplars([[60, 470, 0.8], [600, 470, 1], [1860, 470, 1.4]], 'noon') +
      [130, 230, 330, 430].map((r, i) => `<circle cx="${b.x}" cy="${b.y}" r="${r}" fill="none" stroke="#FFFFFF" stroke-width="${20 - i * 3}" opacity="${0.75 - i * 0.14}"/>`).join('') +
      S.shadow(170, 532, 240) + A('wajueji', { cx: 220, base: 530, w: 360, expr: 'surprised' }) + S.shadow(1300, 692, 1200) + A('kache', o) +
      S.sfx('叮铃铃！', 640, 150, 140, -8) + S.sfx('叮铃铃！', 500, 318, 96, 5);
  };
  // 8 低角度: the hero with the long arm
  pic[8] = () => {
    const d = S.digger({ cx: 640, base: 745, w: 1150 }, { elbow: [455, 72], wrist: [552, 46], rot: 150 });
    return S.land('noon', 610, { sunAt: null, hills: 0.5 }) + rays(700, 420, 150, 1500, 20, '#FFFFFF', 0.35) + S.puff(200, 120, 1.1) + S.puff(1640, 130, 1) + mill(1230, 580, 0.6) + poplars([[60, 580, 0.6], [1830, 580, 0.7]], 'noon') +
      ditchFar(1740, 50, 576, 1770, 190, 704) + d.svg + S.shadow(1450, 668, 420) + A('kache', { cx: 1450, base: 666, w: 480, flip: true, expr: 'worried' }) + S.tuft(1130, 680, 1.4);
  };
  // 9 水面上下: the bucket goes under the ball, slowly
  pic[9] = () => {
    const g = 330, o = { cx: 800, base: g - 4, w: 1200 }, s = scoop(o, { elbow: [540, 238], wrist: [512, 412], rot: 62 }, [-60, -44, 40], { inBucket: false }), wl = s.p.y + 24;
    return S.land('noon', g, { sunAt: [1600, 100], r: 50, hills: 0.6 }) + S.puff(1300, 80, 0.8) + mill(1790, g - 34, 0.7, 40) + poplars([[1480, g - 30, 0.7], [1700, g - 30, 0.6]], 'noon') +
      `<path d="M 900 ${g + 14} Q 1500 ${g - 12} 1920 ${g + 10} V 700 H 900 Z" fill="#94693F"/>` + [[1360, 372], [1640, 380], [1820, 366]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="11" fill="#B58A5C"/>`).join('') +
      `<rect x="900" y="${wl}" width="1020" height="400" fill="${WATER}"/><path d="M 900 ${wl + 130} Q 1300 ${wl + 90} 1920 ${wl + 134} V 710 H 900 Z" fill="${DEEP}" opacity=".6"/>` +
      `<g clip-path="url(#bk9)">${S.soil(0, g, 1100, 380)}</g><clipPath id="bk9"><path d="M 0 ${g} H 880 Q 930 ${g + 6} 942 420 Q 960 600 1030 710 H 0 Z"/></clipPath>` +
      `<path d="M 0 ${g - 8} H 880 Q 930 ${g - 4} 940 ${g + 50} L 900 ${g + 40} Q 880 ${g + 30} 840 ${g + 32} H 0 Z" fill="#84C95A"/><path d="M -10 ${g - 8} H 880 Q 930 ${g} 942 420 Q 960 600 1030 710" fill="none" stroke="${INK}" stroke-width="10"/>` +
      A('kache', { cx: 170, base: g - 6, w: 340, expr: 'worried' }) + s.body + ((a, b, c, d, e) => `<path d="M ${a.x} ${a.y} L ${b.x} ${b.y} L ${c.x} ${c.y} L ${d.x} ${d.y} Z" fill="#93D2EE"/><path d="M ${d.x} ${d.y} L ${e.x} ${e.y}" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>`)(s.P(338, 171), s.P(354, 171), s.P(354, 181), s.P(341, 180), s.P(356, 183)) + s.ball + `<path d="M 944 ${wl} H 1920 V 710 H 1026 Q 960 600 944 ${wl} Z" fill="${WATER}" opacity=".34"/><path d="M 946 ${wl} Q 1200 ${wl - 10} 1500 ${wl} T 1930 ${wl - 2}" fill="none" stroke="${INK}" stroke-width="7"/>` + ripple(s.p.x, wl + 12, 130) +
      bubbles([[1330, 560, 12], [1352, 520, 8], [1320, 610, 7], [1010, 560, 8]]) + reed(1750, 700, 1.9) + reed(1840, 710, 1.6);
  };
  // 10 最大的一页: up it comes!
  pic[10] = () => {
    const o = { cx: 1360, base: 880, w: 1480, flip: true }, s = scoop(o, { elbow: [462, 40], wrist: [566, 112], rot: 62 }, [-30, -42, 46]);
    return S.land('noon', 600, { sunAt: null, hills: 0.7 }) + rays(s.p.x, s.p.y, 130, 1700, 22, '#FFE27A', 0.7) + `<circle cx="${s.p.x}" cy="${s.p.y}" r="210" fill="#FFF6D8" opacity=".85"/>` + poplars([[60, 570, 0.8], [130, 570, 1]], 'noon') +
      S.shadow(330, 672, 480) + A('kache', { cx: 340, base: 670, w: 560 }) + s.body + s.ball + s.front +
      [[-60, 250, 1.8], [20, 310, 2], [-20, 400, 1.6], [70, 230, 1.4]].map(([x, y, k]) => S.drop(s.p.x + x, s.p.y + y, k)).join('') + S.heart(200, 250, 1.8) + S.heart(320, 150, 1.2);
  };
  // 11 the ball drops into the truck bed; the light turns gold
  pic[11] = () => {
    const o = { cx: 640, base: 672, w: 1120, flip: true, behind: redBall(392, 146, 58, 20) }, b = S.at('kache', o, 'bell');
    const d = S.digger({ cx: 1500, base: 600, w: 760, flip: true }, { elbow: [450, 40], wrist: [575, 60], rot: -70 });
    return S.land('dusk', 540, { sunAt: [1780, 250], r: 70, hills: 0.8 }) + S.puff(900, 90, 1, 'dusk') + mill(120, 500, 1, 60, '#F3CFA4', '#A3564F') + poplars([[260, 510, 0.9], [1860, 510, 1]], 'dusk') +
      S.shadow(1580, 602, 480) + d.svg + S.shadow(660, 676, 960) + A('kache', o) + `<path d="M 760 210 l -16 -44 M 830 196 v -48 M 900 210 l 18 -42" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>` +
      S.sfx('叮铃铃！', 330, 130, 112, -6) + S.heart(150, 260, 1.5) + S.heart(640, 110, 1);
  };
  // 12 远景: on top of the hill, in front of the big evening sun
  pic[12] = () => {
    const y = (x) => { const t = x / 1920; return 670 * (1 - t) * (1 - t) + 2 * 410 * t * (1 - t) + 670 * t * t; }, a = (x) => Math.atan(2 * 260 * (2 * x / 1920 - 1) / 1920) * 180 / Math.PI;
    return S.land('dusk', 560, { sunAt: [960, 330], r: 215, hills: 0.7 }) + S.puff(240, 100, 1, 'dusk') + S.puff(1690, 110, 1.1, 'dusk') +
      `<path d="M -10 672 Q 960 408 1930 672 V 720 H -10 Z" fill="#7FA04F" stroke="${INK}" stroke-width="9"/>` +
      A('wajueji', { cx: 440, base: y(370), rot: a(370), w: 640 }) + A('kache', { cx: 1480, base: y(1480), rot: a(1480), w: 520, flip: true }) +
      trail('M 790 400 Q 830 220 920 190', '#FFFFFF') + redBall(985, 215, 84, 30) + S.heart(620, 130, 1.7) + S.heart(1400, 150, 1.3) + S.tuft(960, 600, 1.5, '#5E7F3A') + S.tuft(820, 660, 1.3, '#5E7F3A');
  };
  // 13 晚安: close, under a very big moon
  pic[13] = () => {
    const quiet = (svg) => svg.replace(/<text[^>]*>z z<\/text>/g, '');
    const o = { cx: 1240, base: 650, w: 900, flip: true, expr: 'sleepy', behind: redBall(392, 148, 54, -15) + `<path d="M 336 176 Q 330 128 384 134 Q 440 120 452 176 Z" fill="#B9A3E3" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${[[358, 150], [384, 160], [404, 144], [430, 158], [424, 138], [366, 168], [410, 168]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#FFFFFF"/>`).join('')}` };
    return S.land('night', 540, { sunAt: [960, 200], r: 120, hills: 0.7 }) + mill(1780, 500, 1, 45, '#8794A8', '#5A4A68') + poplars([[1640, 510, 1], [40, 510, 1.1]], 'night') +
      `<path d="M 0 610 Q 960 560 1920 610 V 700 H 0 Z" fill="#335F42"/>` + S.shadow(400, 662, 720) + quiet(S.digger({ cx: 520, base: 660, w: 1000, expr: 'sleepy' }, { elbow: [430, 96], wrist: [478, 226], rot: 0 }).svg) + S.shadow(1240, 654, 780) + quiet(A('kache', o)) +
      [[600, 200, 44], [640, 150, 58], [1190, 262, 40], [1200, 200, 52]].map(([x, y, f]) => `<text x="${x}" y="${y}" font-family="'Noto Sans SC',sans-serif" font-weight="900" font-size="${f}" fill="#FFF1C4">z</text>`).join('') +
      [[930, 420], [1660, 300], [120, 250], [1820, 640]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="#FFE27A" opacity=".3"/><circle cx="${x}" cy="${y}" r="6" fill="#FFE27A"/>`).join('');
  };

  const book = {
    title: '球掉进沟里了', word: '球', cars: ['wajueji', 'kache'],
    sub: '{挖}和{卡}的故事　新字：球',
    cover: {
      label: '从沟里往上看：红红的球漂在沟里的水上，{挖:车}和{卡:车}在沟的两边惊讶地往下看。',
      scene: pic[0](),
      note: '陪读提示：指一指：球在哪里？沟在哪里？'
    },
    pages: [
      {
        lines: ['{挖}有一个球，', '红红的，圆圆的。'],
        label: '近看：早上的草地上，一个很大的红球，{挖:车}笑着伸出铲斗。',
        scene: pic[1](),
        note: '球是什么颜色的？圆圆的，像什么？'
      },
      {
        lines: ['{挖}踢球，', '{卡}接球。'],
        label: '从高处看整片草地：{挖:车}把球踢向{卡:车}，右边有一条有水的沟，远处有风车。',
        scene: pic[2](),
        note: '球滚到谁那里去了？'
      },
      {
        lines: ['叮铃铃！', '{卡}把球推回来。'],
        label: '近看{卡:车}：它用车头推着球，铃铛叮铃铃地响。{挖:车}在远处等着。',
        scene: pic[3](),
        note: '学一学小卡车的铃声：叮铃铃！'
      },
      {
        lines: ['{挖}用力一踢——', '球飞得好远！'],
        label: '球嘭地飞上天，在画面里很大很大。{挖:车}和{卡:车}在下面小小的，{卡}惊讶地看。球往右边的沟飞去。',
        scene: pic[4](),
        note: '球飞到哪里去了？'
      },
      {
        lines: ['咕噜噜，咕噜噜，', '球滚进了沟里！'],
        label: '三格：球在草地上咕噜噜地滚；滚到沟边掉下去；扑通一声掉进水里，水花飞起来。',
        scene: pic[5](),
        note: '球掉到哪里了？'
      },
      {
        lines: ['沟里有水，', '{卡}够不着球。'],
        label: '从侧面看深深的沟：球漂在下面的水上，{卡:车}停在沟边，担心地往下看。',
        scene: pic[6](),
        note: '小卡车为什么够不着？'
      },
      {
        lines: ['叮铃铃，叮铃铃！', '{卡}好着急。'],
        label: '{卡:车}的大特写：它快哭了，使劲地摇铃铛，声音一圈一圈传到远处的{挖:车}那里。',
        scene: pic[7](),
        note: '小卡车在说什么？（快来帮忙！）'
      },
      {
        lines: ['{挖}说：“别怕，', '我有长手臂！”'],
        label: '从下往上看：{挖:车}又高又大，把长手臂高高地举起来。{卡:车}在沟边抬头看。',
        scene: pic[8](),
        note: '挖掘机的长手臂在哪里？指一指！'
      },
      {
        lines: ['{挖}伸出铲斗，', '慢慢地，捞呀捞。'],
        label: '水面上和水面下：{挖:车}把长手臂伸进沟里，铲斗在水下慢慢地靠近球。{卡:车}在后面看。',
        scene: pic[9](),
        note: '慢慢来，捞呀捞！'
      },
      {
        lines: ['捞上来了！', '球在铲斗里！'],
        label: '最大的一页：{挖:车}高高地举起铲斗，球在铲斗里闪着光，水滴往下掉。{卡:车}开心地看着。',
        scene: pic[10](),
        note: '球在哪里？'
      },
      {
        lines: ['球放进车斗里，', '{卡}笑了：叮铃铃！'],
        label: '傍晚，{挖:车}把球放进{卡:车}的车斗里。{卡}开心地摇铃铛，旁边有小红心。',
        scene: pic[11](),
        note: '球放在哪里了？（车斗里）'
      },
      {
        lines: ['{挖}和{卡}，', '一起玩球！'],
        label: '太阳下山了，又大又圆。{挖:车}和{卡:车}在小山坡上，球在太阳前面飞过去。',
        scene: pic[12](),
        note: '你喜欢和谁一起玩球？'
      },
      {
        lines: ['天黑了，', '球也要睡觉啦。'],
        label: '晚上，月亮很大。{挖:车}和{卡:车}靠在一起睡着了，球在{卡}的车斗里，盖着小被子。',
        scene: pic[13](),
        note: '睡觉前，你把玩具放在哪里？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“球”？',
      note: '答案：正文里一共 11 个“球”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">${redBall(310, 310, 210)}</svg>`
    }
  };
  Book.define(Object.assign({ id: 'qiu' }, book));
})();

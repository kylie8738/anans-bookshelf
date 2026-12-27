/* 《上山》 可定制书架 1 · 新字：上  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车、校车 */
(function () {
  const S = Scenes, INK = '#262320';
  const A = (key, o) => S.actor(key, o);
  const PATH = '#E0C08A', PATH_DARK = '#BE9560', GRASS = '#8CC96A', APPLES = S.lingApples();

  // ---------- 大山（地图：山脚的果园在左边，路一直往右往上，{校}家的红屋顶在山顶） ----------
  // a smooth strip through [x, y, half width]: q = how flat the ground looks (0.4 seen from the side, 1 from above)
  function curve(pts, n = 18) {
    const out = [], P = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
    for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < n; j++) {
      const t = j / n, [a, b, c, d] = [P(i - 1), P(i), P(i + 1), P(i + 2)];
      out.push([0, 1, 2].map(k => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)));
    }
    return out.concat([pts[pts.length - 1]]);
  }
  function ribbon(pts, { q = 0.4, thick = 0.4, fill = PATH, side = PATH_DARK, ink = 7 } = {}) {
    const c = curve(pts), L = [], R = [];
    c.forEach(([x, y, w], i) => {
      const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], tx = b[0] - a[0], ty = (b[1] - a[1]) / q, l = Math.hypot(tx, ty) || 1;
      const nx = -ty / l * w, ny = tx / l * w * q; L.push([x + nx, y + ny, w]); R.push([x - nx, y - ny, w]);
    });
    const poly = (dy) => 'M ' + L.concat(R.slice().reverse()).map(([x, y, w]) => `${x.toFixed(1)} ${(y + w * dy).toFixed(1)}`).join(' L ') + ' Z';
    return (thick ? `<path d="${poly(thick)}" fill="${side}" stroke="${INK}" stroke-width="${ink}" stroke-linejoin="round"/>` : '') + `<path d="${poly(0)}" fill="${fill}" stroke="${INK}" stroke-width="${ink}" stroke-linejoin="round"/>`;
  }
  // the whole mountain, far away: a zigzag road and the house on top. local top = (0, -480)
  const T3 = { morning: ['#93C79A', '#7DB98A', '#F1E0B8'], noon: ['#86C66E', '#6FB35E', '#F3E2B8'], dusk: ['#7C8C62', '#6A7A58', '#D9B48C'] };
  function mountain(x, base, s, time, { bus = 0 } = {}) {
    const c = T3[time], shape = 'M -660 20 Q -470 -50 -370 -190 Q -270 -340 -190 -420 Q -140 -480 -80 -480 H 170 Q 230 -478 280 -410 Q 360 -260 470 -170 Q 580 -70 720 20 Z';
    return `<g transform="translate(${x} ${base}) scale(${s})"><path d="${shape}" fill="${c[0]}"/><path d="M 170 -480 Q 230 -478 280 -410 Q 360 -260 470 -170 Q 580 -70 720 20 H 330 Q 360 -120 250 -230 Q 170 -330 170 -480 Z" fill="${c[1]}"/>` +
      ribbon([[-640, 14, 26], [-330, -20, 24], [180, -70, 22], [260, -120, 20], [40, -165, 18], [-240, -200, 16], [-270, -240, 14], [-60, -275, 13], [180, -315, 12], [190, -350, 11], [0, -385, 9], [-110, -420, 8], [-60, -474, 7]], { fill: c[2], thick: 0, ink: 0 }) +
      [[-420, -80, 0.6], [-350, -110, 0.5], [420, -60, 0.6], [500, -40, 0.7], [380, -140, 0.45], [-90, -215, 0.4], [60, -225, 0.45], [-190, -300, 0.35], [100, -372, 0.3], [330, -250, 0.4]].map(([a, b, k]) => S.farPine(a, b, k, time)).join('') +
      S.farHouse(120, -476, 0.95, { roof: '#DD3B26', lit: time === 'dusk' }) + '</g>' + (bus ? A('xiaoche', { cx: x - 40 * s, base: base - 476 * s, w: bus, flip: true }) : '');
  }
  const appleTree = (x, base, s, time) => S.farTree(x, base, s, time) + `<g fill="#E0352B">${[[-30, -66], [24, -56], [2, -100], [-6, -70], [40, -78]].map(([a, b]) => `<circle cx="${x + a * s}" cy="${base + b * s}" r="${7 * s}"/>`).join('')}</g>`;
  // a white sea of clouds below the mountain top
  const cloudSea = (y, c = '#FFFFFF', o = 0.95, k = 0) => `<g fill="${c}" opacity="${o}">` + Array.from({ length: 15 }, (_, i) => `<circle cx="${i * 142 - 30 + k}" cy="${y + ((i * 37 + k) % 46)}" r="${74 + ((i * 53 + k) % 48)}"/>`).join('') + `<rect y="${y + 24}" width="1920" height="${700 - y}"/></g>`;
  const farPeak = (x, y, w, h, c) => `<path d="M ${x - w} ${y} Q ${x - w * 0.35} ${y - h * 0.5} ${x - w * 0.14} ${y - h} Q ${x} ${y - h * 1.14} ${x + w * 0.16} ${y - h} Q ${x + w * 0.4} ${y - h * 0.45} ${x + w} ${y} Z" fill="${c}"/>`;
  const flag = (x, base, s = 1) => `<g transform="translate(${x} ${base}) scale(${s})" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><path d="M 0 0 V -250" stroke-width="12"/><path d="M 4 -246 Q 50 -270 90 -244 Q 124 -226 150 -240 L 146 -172 Q 110 -160 84 -178 Q 44 -200 4 -180 Z" fill="#F2B630"/></g>`;

  // a straight mountain road: y(x) and the tilt of a car on it
  function slope(x0, y0, x1, y1) {
    const m = (y1 - y0) / (x1 - x0), a = Math.atan(m) * 180 / Math.PI, y = (x) => y0 + (x - x0) * m;
    const draw = ({ road = 56, grass = GRASS, l = -40, r = 1960 } = {}) => `<path d="M ${l} ${y(l)} L ${r} ${y(r)} V 1300 H ${l} Z" fill="${grass}"/><path d="M ${l} ${y(l)} L ${r} ${y(r)} v ${road} L ${l} ${y(l) + road} Z" fill="${PATH}"/><path d="M ${l} ${y(l) + road} L ${r} ${y(r) + road}" stroke="${PATH_DARK}" stroke-width="8"/><path d="M ${l} ${y(l)} L ${r} ${y(r)}" stroke="${INK}" stroke-width="8"/>`;
    return { y, a, draw, on: (x, d, s) => `<g transform="translate(${x} ${y(x) + d}) rotate(${a})">${s}</g>` };
  }

  // ---------- 车（带影子） ----------
  const sh = (o, dx, w) => { const k = o.w / 600; return S.shadow(o.cx + (o.flip ? -dx : dx) * k, o.base + 2, w * k); };
  const ka = (o) => sh(o, -13, 420) + A('kache', o);
  const xiao = (o) => sh(o, 12, 500) + A('xiaoche', o);
  const wa = (o, pose) => sh(o, -107, 340) + S.digger(o, pose || {}).svg;
  const DRIVE = { elbow: [440, 60], wrist: [520, 170], rot: 20 };
  // 挖掘机 pushes 小卡车 with the bucket: both stand on y = 0, k = size. The bucket's back touches the truck's tail.
  const push = (k) => { const w1 = 860 * k, w2 = 760 * k; return ka({ cx: 334 * k, base: 0, w: w2, behind: APPLES }) + wa({ cx: -300 * k, base: 0, w: w1 }, { elbow: [446, 70], wrist: [500, 196], rot: 0 }); };
  const stem = (x, y, s = 1) => S.flower(x, y, s, { color: ['#F05A6E', '#F2B630', '#B57EDC'][Math.round(x / 70) % 3] });

  const scenes = [
    // 封面：高高的山，山顶上有红屋顶
    () => {
      const h = slope(0, 660, 1920, 500);
      return S.land('morning', 520, { sunAt: [230, 120], r: 66, hills: 0.8 }) + S.puff(560, 110, 0.9, 'morning') + mountain(1400, 590, 0.95, 'morning', { bus: 165 }) + S.puff(980, 300, 1, 'morning') + S.puff(1770, 260, 1.1, 'morning') +
        h.draw() + h.on(330, 18, wa({ cx: 0, base: 0, w: 640 }, DRIVE)) + h.on(960, 18, ka({ cx: 0, base: 0, w: 640, behind: APPLES })) + S.tuft(1420, 640, 1.4) + S.tuft(1690, 600, 1.2) + stem(1500, 690, 0.8);
    },
    // 1 山顶：在云的上面
    () => S.land('morning', 700, { sunAt: [1250, 130], r: 70, hills: 0, near: false }) + farPeak(180, 520, 300, 260, '#B5CFDA') + farPeak(1200, 520, 240, 190, '#BFD6DE') + farPeak(1760, 520, 260, 300, '#AFCBD8') + cloudSea(440, '#F4F8FA', 0.9, 60) + cloudSea(520, '#FFFFFF', 0.95) +
      `<path d="M -40 720 Q 60 600 420 584 H 1700 Q 1880 590 1980 720 Z" fill="${GRASS}" stroke="${INK}" stroke-width="9"/>` + S.house(1520, 604, 1.12) + flag(1770, 604, 0.9) + xiao({ cx: 680, base: 640, w: 1040 }) + S.flowers(1330, 1800, 694, 4, 0.55),
    // 2 远景：山那么高，车那么小
    () => S.land('morning', 540, { sunAt: [260, 130], r: 62, hills: 1 }) + S.puff(640, 120, 1, 'morning') + mountain(1290, 600, 0.95, 'morning', { bus: 200 }) + S.puff(960, 330, 0.9, 'morning') + S.puff(1660, 300, 1.2, 'morning') + [[70, 0.9], [180, 0.7], [300, 0.85]].map(([x, s]) => appleTree(x, 520, s, 'morning')).join('') +
      `<path d="M -20 548 H 1940 V 720 H -20 Z" fill="${GRASS}"/>` + ribbon([[-60, 620, 60], [300, 622, 58], [700, 616, 52], [1080, 598, 40], [1320, 566, 28], [1400, 540, 24]], { thick: 0, ink: 0, fill: PATH }) + wa({ cx: 220, base: 632, w: 340 }, DRIVE) + ka({ cx: 520, base: 630, w: 330 }) +
      S.tuft(900, 684, 1.1) + S.tuft(1500, 650, 1),
    // 3 特写：一车大苹果
    () => {
      const k = { cx: 880, base: 700, w: 1260, behind: APPLES };
      return S.land('morning', 560, { sunAt: [330, 120], r: 70 }) + [[70, 1.7], [420, 1.3], [1560, 1.8], [1830, 1.5]].map(([x, s]) => appleTree(x, 540, s, 'morning')).join('') + `<path d="M -20 590 Q 960 560 1940 590 V 720 H -20 Z" fill="${GRASS}" stroke="${INK}" stroke-width="8"/>` + ka(k) +
        `<g transform="translate(0 56)"><path d="M 1960 60 Q 1760 90 1520 60 M 1740 82 Q 1660 130 1600 190" fill="none" stroke="${INK}" stroke-width="42" stroke-linecap="round"/><path d="M 1960 60 Q 1760 90 1520 60 M 1740 82 Q 1660 130 1600 190" fill="none" stroke="#8A5A3A" stroke-width="28" stroke-linecap="round"/>` +
        [[1510, 40, -20], [1590, 100, 60], [1660, 30, 10], [1590, 214, 110], [1850, 24, 20], [1680, 160, 30]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="52" ry="26" transform="rotate(${r} ${x} ${y})" fill="#5BA24C" stroke="${INK}" stroke-width="6"/>`).join('') + S.apple(1500, 130, 38) + S.apple(1870, 150, 40) + '</g>';
    },
    // 4 山脚：路开始往上
    () => {
      const h = slope(420, 600, 1920, 230);
      return S.land('noon', 560, { sunAt: [360, 110], r: 56 }) + S.puff(760, 130, 1) + S.puff(1240, 80, 0.7) + S.farTree(120, 540, 1) + S.farTree(230, 542, 0.7) + [[1230, 1.2], [1400, 1.5], [1610, 1.3]].map(([x, s]) => S.farPine(x, h.y(x) + 20, s)).join('') +
        `<path d="M -20 600 H 380 Q 420 600 460 ${h.y(460)} L 1960 ${h.y(1960)} V 720 H -20 Z" fill="${GRASS}"/><path d="M -20 600 H 380 Q 420 600 460 ${h.y(460)} L 1960 ${h.y(1960)} v 62 L 470 ${h.y(470) + 62} Q 420 662 380 662 H -20 Z" fill="${PATH}"/><path d="M -20 600 H 380 Q 420 600 460 ${h.y(460)} L 1960 ${h.y(1960)}" fill="none" stroke="${INK}" stroke-width="8"/>` +
        `<g stroke="${INK}" stroke-width="7" stroke-linejoin="round"><rect x="236" y="420" width="22" height="184" fill="#B7793F"/><path d="M 160 372 H 300 L 356 420 L 300 468 H 160 Z" fill="#F2D9A6" transform="rotate(-14 250 420)"/></g><path d="M 190 432 L 292 408 M 262 386 L 296 407 L 276 438" fill="none" stroke="#D42C18" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>` +
        h.on(950, 20, ka({ cx: 0, base: 0, w: 760, behind: APPLES }) + S.motion(-330, -210, 0, 3, 120)) + S.tuft(1120, 690, 1.3) + S.tuft(1780, 560, 1.3) + stem(1700, 680, 0.75);
    },
    // 5 抬头看：山太高了
    () => {
      const h = slope(140, 700, 1330, 120);
      return S.land('noon', 640, { sunAt: [300, 110], r: 54, hills: 0.7 }) + S.puff(660, 90, 0.9) + `<path d="M 60 740 L 1290 140 Q 1330 118 1380 118 H 1960 V 720 Z" fill="#7FBF62"/><path d="M 1100 720 Q 1300 460 1700 420 T 1960 300 V 720 Z" fill="#6FB056"/>` + [[1010, 0.8], [1130, 0.7], [860, 0.9]].map(([x, s]) => S.farPine(x, h.y(x) + 24, s)).join('') +
        S.farHouse(1640, 122, 1, { roof: '#DD3B26' }) + `<path d="M 60 740 L 1290 140 Q 1330 118 1380 118 H 1960 v 44 H 1390 Q 1350 162 1310 184 L 170 740 Z" fill="${PATH}"/><path d="M 60 740 L 1290 140 Q 1330 118 1380 118 H 1960" fill="none" stroke="${INK}" stroke-width="8"/>` +
        [[1420, 330, 0.8], [1600, 520, 1], [1810, 340, 0.9], [1230, 560, 0.9], [1750, 660, 1.1]].map(([x, y, s]) => S.farPine(x, y, s)).join('') + S.puff(1560, 240, 1) + S.puff(1190, 320, 0.8) +
        h.on(560, 16, ka({ cx: 0, base: 0, w: 480, expr: 'worried', behind: APPLES }) + S.dust(-180, -14, 1.1)) + S.sweat(620, 236, 2.2) + S.sweat(690, 262, 1.7) + S.sweat(440, 290, 1.8);
    },
    // 6 大特写：往下滑
    () => {
      const h = slope(0, 900, 1920, 200);
      return S.land('noon', 690, { sunAt: [1000, 90], r: 46, hills: 1.3 }) + [[1640, 1.5], [1840, 1.8]].map(([x, s]) => S.farPine(x, h.y(x) + 20, s)).join('') + h.draw({ road: 110 }) +
        `<path d="M 1180 ${h.y(1180) + 34} L 1660 ${h.y(1660) + 34} M 1180 ${h.y(1180) + 74} L 1600 ${h.y(1600) + 74}" stroke="${PATH_DARK}" stroke-width="14" stroke-linecap="round" stroke-dasharray="120 26"/>` +
        h.on(900, 30, ka({ cx: 0, base: 0, w: 1040, expr: 'sad', behind: APPLES }) + S.motion(730, -240, 0, 3, 150)) +
        S.sfx('叮铃铃！', 420, 190, 150, -12) + S.sfx('叮铃铃！', 1230, 110, 84, 6);
    },
    // 7 挖掘机从山下来：近的大，远的小
    () => S.land('noon', 420, { sunAt: [200, 100], r: 52 }) + S.farTree(90, 400, 0.9) + S.farTree(200, 402, 0.7) + `<path d="M -20 470 Q 500 440 900 330 Q 1400 190 1700 60 Q 1800 10 1940 -20 V 720 H -20 Z" fill="${GRASS}" stroke="${INK}" stroke-width="8"/>` +
      ribbon([[-120, 720, 150], [420, 690, 140], [900, 610, 100], [1330, 470, 70], [1640, 300, 48], [1800, 160, 32], [1900, 60, 20], [1990, -40, 14]], { thick: 0, ink: 0, fill: PATH }) + S.farPine(1060, 330, 1) + S.farPine(1180, 300, 0.8) + S.farPine(1780, 640, 1.6) +
      `<g transform="translate(1420 452) rotate(-18)">${ka({ cx: 0, base: 0, w: 500, expr: 'worried', behind: APPLES })}</g>` + `<g transform="translate(590 690) rotate(-6)">${wa({ cx: 0, base: 0, w: 1000 }, { elbow: [452, 60], wrist: [560, 20], rot: 60 })}</g>` + S.motion(128, 530, -6, 3, 90),
    // 8 近景：长手臂推着小卡车
    () => {
      const h = slope(0, 690, 1920, 400);
      return S.land('noon', 620, { sunAt: [260, 110], r: 56, hills: 1.2 }) + S.puff(1500, 100, 1) + [[1700, 1.6], [1850, 1.3]].map(([x, s]) => S.farPine(x, h.y(x) + 20, s)).join('') + h.draw({ road: 90 }) + h.on(930, 28, push(1.06)) + h.on(190, -240, S.motion(0, 0, 0, 3, 110)) + stem(1360, 700, 0.55);
    },
    // 9 三格：越来越高
    () => S.panels([['morning', 0], ['noon', 1], ['noon', 2]].map(([t, i]) => (w, h) => {
      const m = 0.24, y0 = 640 - i * 150, s = slope(0, y0, 608, y0 - 608 * m);
      return S.land('noon', i === 2 ? 700 : 560 - i * 20, { sunAt: i === 0 ? [110, 90] : null, r: 40, hills: i === 2 ? 0 : 1, near: i !== 2 }) +
        (i === 0 ? appleTree(470, 520, 1) + appleTree(560, 512, 0.8) : i === 1 ? S.farPine(90, s.y(90) + 10, 1.5) + S.farPine(520, s.y(520) + 10, 1.2) : S.puff(150, 90, 0.7) + farPeak(80, 560, 200, 200, '#A9CBD9')) +
        (i === 2 ? S.farHouse(545, s.y(545) + 9, 0.78, { roof: '#DD3B26' }) : '') + s.draw({ road: 34, l: -20, r: 640 }) + s.on(i === 2 ? 270 : 292, 12, push(0.4)) +
        (i === 0 ? stem(545, 642, 0.55) : i === 1 ? S.farPine(120, 640, 1.1) + S.farPine(430, 620, 1.3) + S.sfx('加油！', 300, 110, 104, -6) : S.puff(110, 520, 1.3) + S.puff(420, 560, 1.7) + S.puff(560, 440, 0.8));
    })),
    // 10 到山顶了
    () => {
      const p = { cx: 1420, base: 640, w: 900, flip: true };
      return S.land('noon', 700, { sunAt: [760, 110], r: 60, hills: 0, near: false }) + farPeak(330, 480, 260, 200, '#A5CBDB') + farPeak(1050, 480, 300, 240, '#B2D3DF') + cloudSea(450, '#EAF5FA', 0.9, 40) + cloudSea(530, '#FFFFFF', 0.95, 10) + S.house(1660, 580, 1.15) +
        `<path d="M -40 716 L 120 664 Q 640 552 1000 566 Q 1500 572 1960 580 V 740 Z" fill="${GRASS}" stroke="${INK}" stroke-width="9"/><path d="M 40 736 Q 560 600 900 612 Q 1000 616 1010 640 Q 900 660 760 668 Q 560 680 420 736 Z" fill="${PATH}"/>` +
        `<g transform="translate(310 660) rotate(-9)">${wa({ cx: 0, base: 0, w: 500 }, { elbow: [450, 60], wrist: [470, -30], rot: 150 })}</g><g transform="translate(730 642) rotate(-4)">${ka({ cx: 0, base: 0, w: 520, behind: APPLES })}</g>` + xiao(p) + S.heart(1010, 210, 2) + S.heart(1110, 130, 1.2) + S.heart(900, 130, 1) + S.flowers(1240, 1540, 698, 3, 0.42);
    },
    // 11 傍晚：在山顶上吃苹果
    () => {
      const d = { cx: 420, base: 590, w: 500 }, pose = { elbow: [446, 70], wrist: [530, 170], rot: 62 }, dg = S.digger(d, pose);
      return S.land('dusk', 470, { sunAt: [1130, 250], r: 150, hills: 1 }) + S.puff(420, 100, 1, 'dusk') + S.puff(1640, 130, 1.2, 'dusk') + [[180, 0.6], [260, 0.5], [860, 0.5], [940, 0.6], [1500, 0.5]].map(([x, s]) => S.farHouse(x, 448, s, { roof: '#A3564F', wall: '#F3CFA4', lit: true })).join('') + cloudSea(540, '#F8CDB4', 0.8, 20) +
        `<path d="M -40 720 Q 100 560 520 548 Q 1000 530 1500 548 Q 1920 560 2060 720 Z" fill="#86A654" stroke="${INK}" stroke-width="9"/>` + sh(d, -107, 340) + dg.svg + S.apple(dg.mouth.x + 12, dg.mouth.y - 14, 28) +
        `<path d="M 700 604 L 760 566 H 1000 L 1050 604 Z" fill="#F7E3B8" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` + S.apple(830, 562, 30) + S.apple(894, 562, 30) + S.apple(862, 512, 30) +
        ka({ cx: 1220, base: 600, w: 450, flip: true }) + xiao({ cx: 1668, base: 606, w: 500, flip: true }) + S.apple(1360, 640, 28) + S.heart(860, 380, 1.8) + S.heart(700, 200, 1.1) + S.heart(1420, 200, 1.1);
    }
  ];

  // ---------- 书 ----------
  const pic = scenes.map(f => f());
  const book = {
    id: 'shangshan', title: '上山', word: '上山', cars: ['wajueji', 'kache', 'xiaoche'],
    sub: '{挖}和{卡}的故事　新词：上山',
    cover: {
      label: '早上，{挖:车}和装满苹果的{卡:车}开在山路上，前面是高高的大山，弯弯的路通到山顶，{校:车}停在山顶的红屋顶旁边。',
      scene: pic[0],
      note: '陪读提示：每次读到红色的“上山”，用手指从下往上比一比。'
    },
    pages: [
      {
        lines: ['这是{校}，', '{校}家在山顶上。'],
        label: '山顶比云还高。黄色的{校:车}停在红屋顶的小房子前面，笑着。',
        scene: pic[1],
        note: '问一问：{校}在哪里？（在山上）'
      },
      {
        lines: ['{挖}和{卡}', '要上山看{校}。'],
        label: '远远看过去，大山很高，弯弯的路一直通到山顶，山顶上有{校}和小房子。山脚下，{挖}和{卡}看起来小小的。',
        scene: pic[2],
        note: '指一指山顶：{校}在上面。'
      },
      {
        lines: ['{卡}带着大苹果，', '上山送给{校}。'],
        label: '果园里，{卡:车}的车斗里装满了五个红红的大苹果。',
        scene: pic[3],
        note: '一起数一数：{卡}车上有几个苹果？'
      },
      {
        lines: ['上山！上山！', '{卡}开始上山。'],
        label: '山脚下有一块指着山上的木牌。{卡}开上了山坡，后面有速度线。',
        scene: pic[4],
        note: '读到“上山！上山！”时，可以一起把手往上举。'
      },
      {
        lines: ['山太高了，', '{卡}上山好难呀！'],
        label: '山又高又陡，{卡}停在半山腰，看起来小小的，很着急，在冒汗，轮子在打滑冒烟。',
        scene: pic[5],
        note: '{卡}是什么表情？（着急）'
      },
      {
        lines: ['叮铃铃！叮铃铃！', '{卡}往下滑。'],
        label: '大大的{卡}在往山下滑，很难过，车顶的铃铛在响，地上有长长的轮子印。',
        scene: pic[6],
        note: '可以请孩子学一学{卡}的铃声：叮铃铃！'
      },
      {
        lines: ['{挖}来了：', '“{卡}，我帮你上山！”'],
        label: '{挖:车}从山脚开过来，离我们很近，{卡}在上面的山路上着急地等着。',
        scene: pic[7],
        note: '{挖}是怎么帮忙的？翻到下一页看看。'
      },
      {
        lines: ['{挖}用长手臂，', '推着{卡}上山。'],
        label: '{挖}在{卡}后面，用长手臂的铲斗推着{卡}的车尾，两辆车一起往山上开。',
        scene: pic[8],
        note: '指一指{挖}的长手臂。'
      },
      {
        lines: ['上山！上山！', '{挖}和{卡}一起上山！'],
        label: '三格：{挖}推着{卡}，从苹果树旁边，到松树旁边，再到云的上面，越来越高，快到山顶的房子了。天上写着“加油！”。',
        scene: pic[9],
        note: '一起喊：上山！上山！'
      },
      {
        lines: ['上山啦！', '{校}笑了：“谢谢你们！”'],
        label: '山顶上，云在脚下。{校}在家门口迎接{挖}和{卡}，天上有小红心。',
        scene: pic[10],
        note: '{校}说了什么？'
      },
      {
        lines: ['大家一起吃苹果，', '上山真开心！'],
        label: '傍晚，大大的太阳快下山了。三辆车在山顶上围在一起吃红苹果，山下的房子亮着灯，大家都很开心。',
        scene: pic[11],
        note: '你喜欢吃苹果吗？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“上山”？',
      note: '答案：正文里一共 13 个“上山”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <path d="M 24 590 L 214 236 Q 222 222 242 222 H 418 Q 434 222 442 236 L 606 590 Z" fill="${S.colors.grass}" stroke="#262320" stroke-width="10" stroke-linejoin="round"/>
        <g transform="translate(330 222) translate(-160 -176)">${Cars.draw('kache', { width: 320 })}</g>
        <path d="M 100 470 V 150 M 40 220 L 100 140 L 160 220" fill="none" stroke="#262320" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 100 470 V 150 M 40 220 L 100 140 L 160 220" fill="none" stroke="#D42C18" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    }
  };
  Book.define(book);
})();

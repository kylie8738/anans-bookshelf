/* 《慢慢走》 可定制书架 25 · 新字：走  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车
   {挖}和{卡}出门玩，前面是一条窄窄的小路，两边都是水。{卡}不敢走，铃铛小小声地响。
   {挖}说“我陪你走”，在前面一步一步带着{卡}慢慢走过去。回家的时候，{卡}自己走过了小路。 */
(function () {
  const S = Scenes, INK = '#262320';
  const A = (key, o) => S.actor(key, o);
  const PATH = '#E2C48C', PATH_DARK = '#B98F58', PINK = '#F5A9BE';

  // ---------- 水塘边（地图：家在左边，小路从左到右穿过水塘，右边是柳树和花地；回家时往左走） ----------
  const WATERS = { morning: ['#CDE9EE', '#7CC3E0'], noon: ['#B4E2F4', '#5DB1E0'], dusk: ['#F6B982', '#8A74A6'] };
  let gn = 0;
  const water = (y, time, h = 700 - y, x = 0, w = 1920) => { const id = 'wt' + (++gn), c = WATERS[time]; return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>`; };
  // little light lines on the water
  const glint = (list, o = 0.75) => list.map(([x, y, w = 60]) => `<path d="M ${x} ${y} q ${w / 4} -8 ${w / 2} 0 t ${w / 2} 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="${o}"/>`).join('');
  const pad = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M 0 0 L 58 -9 A 62 21 0 1 0 58 9 Z" fill="#6FB65A" stroke="${INK}" stroke-width="${6 / Math.max(0.8, s)}" stroke-linejoin="round"/>`;
  const lotus = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="5" stroke-linejoin="round" fill="${PINK}"><path d="M -4 0 Q -60 -8 -62 -40 Q -22 -40 0 0 Z M 4 0 Q 60 -8 62 -40 Q 22 -40 0 0 Z"/><path d="M -2 0 Q -44 -34 -32 -66 Q 0 -44 2 0 Z M 2 0 Q 44 -34 32 -66 Q 0 -44 -2 0 Z" fill="#F9C3D1"/><path d="M 0 2 Q -30 -44 0 -80 Q 30 -44 0 2 Z" fill="#FFDCE5"/></g>`;
  const reed = (x, base, s = 1, c = '#5F9A4E', head = '#8A5A3A') => `<g transform="translate(${x} ${base}) scale(${s})" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"><path d="M -14 0 Q -20 -110 -50 -170 M 0 0 Q 0 -160 8 -250 M 16 0 Q 26 -120 62 -190 M 6 0 Q 14 -90 34 -120"/><path d="M 8 -250 L 9 -200 M 62 -190 L 48 -150" stroke="${head}" stroke-width="22"/></g>`;
  // a willow far away (no outline)
  const willow = (x, base, s = 1, time = 'noon') => { const c = S.TIMES[time].tree, d = time === 'dusk' ? '#66815A' : '#77B866'; return `<g transform="translate(${x} ${base}) scale(${s})"><path d="M -14 4 Q -6 -90 -18 -170 H 18 Q 8 -90 16 4 Z" fill="#8A6244"/><ellipse cx="0" cy="-200" rx="118" ry="72" fill="${c}"/>` + [-108, -78, -46, -14, 20, 52, 82, 110].map((q, i) => `<path d="M ${q * 0.8} -210 Q ${q * 1.15} -150 ${q * 1.08} ${-76 + (i % 3) * 22}" fill="none" stroke="${i % 2 ? d : c}" stroke-width="22" stroke-linecap="round"/>`).join('') + '</g>'; };
  // a duck (mother: white, child: yellow) swimming right
  const duck = (x, y, s = 1, { baby = false, flip = false } = {}) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><path d="M -62 -34 Q -44 -18 -14 -24 Q 16 -30 14 -54 Q 14 -84 42 -84 Q 68 -82 66 -56 Q 64 -40 56 -30 Q 60 4 20 4 H -26 Q -60 2 -62 -34 Z" fill="${baby ? '#FFD95A' : '#FFFFFF'}"/><path d="M 64 -62 L 90 -54 L 62 -46 Z" fill="#F08A24"/><circle cx="46" cy="-62" r="4" fill="${INK}"/><path d="M -30 -10 Q -10 -2 4 -14" fill="none"/></g>`;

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
  // the little path seen from the side: wheels stand at y + 20
  const dam = (x0, x1, y, deep = 46) => { let st = ''; for (let x = x0 + 30, i = 0; x < x1 - 10; x += 78, i++) st += `<ellipse cx="${x}" cy="${y + 34 + deep * 0.62}" rx="${30 + (i * 7) % 9}" ry="${deep * 0.4}" fill="${i % 3 ? '#C9BBA2' : '#B3A58E'}" stroke="${INK}" stroke-width="5"/>`; return `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${34 + deep}" fill="${PATH_DARK}"/>${st}<rect x="${x0}" y="${y}" width="${x1 - x0}" height="34" fill="${PATH}" stroke="${INK}" stroke-width="7"/><path d="M ${x0} ${y + 36 + deep} H ${x1}" stroke="#FFFFFF" stroke-width="7" opacity=".7"/>`; };
  // the grassy bank at the left / right end of the path (top at y)
  const bankL = (x, y, c = '#8CC96A') => `<path d="M -20 ${y} H ${x - 50} Q ${x} ${y} ${x + 16} ${y + 60} L ${x + 50} 720 H -20 Z" fill="${c}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  const bankR = (x, y, c = '#8CC96A') => `<g transform="translate(1920 0) scale(-1 1)">${bankL(1920 - x, y, c)}</g>`;

  // ---------- 两辆车（都带影子） ----------
  const ka = (o) => { const k = o.w / 600; return S.shadow(o.cx + (o.flip ? 13 : -13) * k, o.base + 2, 420 * k) + A('kache', o); };
  const wa = (o, pose) => { const k = o.w / 600; return S.shadow(o.cx + (o.flip ? 107 : -107) * k, o.base + 2, 340 * k) + S.digger(o, pose || {}).svg; };
  const at = (o, p) => S.at('kache', o, p);
  // the same car upside down in the water; y = the water line
  const mirror = (car, y, o = 0.3) => `<g transform="translate(0 ${2 * y}) scale(1 -1)" opacity="${o}">${car}</g>`;
  const WAVE = { elbow: [410, 50], wrist: [450, -26], rot: 150 };   // arm up, waving
  const CARRY = { elbow: [440, 60], wrist: [520, 170], rot: 20 };    // arm folded while driving
  const drops = (o, s = 1.6) => { const b = at(o, 'bell'), k = o.w / 600; return S.sweat(b.x - 105 * k, b.y + 10 * k, s) + S.sweat(b.x - 150 * k, b.y + 45 * k, s * 0.75) + S.sweat(b.x + 100 * k, b.y + 4 * k, s * 0.85); };
  const hang = (x, s = 1, flip = false) => `<g transform="translate(${x} -10) scale(${flip ? -s : s} ${s})" fill="none" stroke-linecap="round">` + [[0, 210], [46, 150], [96, 250], [150, 170], [206, 220], [262, 120], [318, 170]].map(([x0, l], i) => `<path d="M ${x0} 0 Q ${x0 + 24} ${l * 0.5} ${x0 + 4} ${l}" stroke="${i % 2 ? '#6FB25C' : '#4F9450'}" stroke-width="9"/>` + [0.3, 0.5, 0.7, 0.9].map(t => `<path d="M ${x0 + 18 * Math.sin(t * 3)} ${l * t} l -16 20 M ${x0 + 18 * Math.sin(t * 3)} ${l * t} l 18 18" stroke="${i % 2 ? '#6FB25C' : '#4F9450'}" stroke-width="9"/>`).join('')).join('') + '</g>';

  const scenes = [
    // 封面：小路上，水里有倒影
    () => {
      const y = 400, k = { cx: 640, base: y + 20, w: 700 }, w = { cx: 1390, base: y + 20, w: 720, flip: true }, b = at(k, 'bell');
      return S.land('morning', 300, { sunAt: [220, 110], r: 58 }) + willow(1130, 280, 0.6, 'morning') + S.farTree(80, 276, 0.8, 'morning') + water(290, 'morning') +
        mirror(A('kache', { ...k, label: false }), y + 72, 0.28) + mirror(S.digger({ ...w, label: false }, CARRY).svg, y + 72, 0.28) +
        dam(-20, 1940, y, 40) + ka(k) + wa(w, CARRY) +
        glint([[150, 560, 90], [420, 640, 120], [760, 590, 100], [1080, 650, 90], [1330, 570, 110], [1700, 620, 80], [900, 520, 70]]) +
        pad(180, 640, 1.3) + lotus(180, 636, 1.05) + pad(1720, 560, 1) + pad(1060, 610, 0.9) + S.sfx('叮铃铃', b.x + 205, b.y - 8, 96, -7) + hang(1600, 0.8);
    },
    // 1 远景：早上，从家里出来，一上一下的路
    () => {
      const f = (x) => 520 - 46 * Math.sin((x - 60) / 300), r = (x) => Math.atan(-46 / 300 * Math.cos((x - 60) / 300)) * 180 / Math.PI;
      let d = 'M -20 ' + f(-20); for (let x = 0; x <= 1940; x += 20) d += ` L ${x} ${f(x).toFixed(1)}`;
      const car = (fn, x, w, o) => `<g transform="translate(${x} ${f(x) + 14}) rotate(${r(x).toFixed(1)})">${fn({ cx: 0, base: 0, w, ...o })}</g>`;
      return S.land('morning', 420, { sunAt: [430, 130], r: 64 }) + S.puff(980, 100, 0.9, 'morning') + S.puff(1560, 150, 0.6, 'morning') +
        `<path d="M 1330 404 Q 1500 372 1920 380 V 470 H 1250 Q 1270 420 1330 404 Z" fill="#A9DCEB"/>` + glint([[1430, 410, 60], [1620, 400, 80], [1780, 424, 60]]) + willow(1850, 392, 0.55, 'morning') +
        [[640, 0.9], [730, 0.65], [1180, 0.8]].map(([x, s]) => S.farTree(x, 402, s, 'morning')).join('') +
        `<path d="${d} V 720 H -20 Z" fill="#8CC96A"/><path d="${d} L 1940 ${f(1940) + 62} ` + Array.from({ length: 98 }, (_, i) => { const x = 1940 - i * 20; return `L ${x} ${(f(x) + 62).toFixed(1)}`; }).join(' ') + ` Z" fill="${PATH}"/><path d="${d}" fill="none" stroke="${INK}" stroke-width="8"/>` +
        `<g transform="translate(20 10)">${S.house(170, f(170) + 2, 0.78)}</g>` +
        car((o) => wa(o, CARRY), 700, 380) + car(ka, 1130, 370) + S.motion(545, f(560) - 90, r(560), 3, 70) + S.motion(985, f(990) - 90, r(990), 2, 60) +
        S.tuft(90, 660, 1.3) + S.tuft(860, 640, 1.2) + S.flower(1500, 690, 0.62, { color: '#F2B630' }) + S.flower(1610, 670, 0.55) + S.flower(380, 690, 0.6, { color: '#B57EDC' });
    },
    // 2 往前看：弯弯长长的小路，一直到对面
    () => S.land('morning', 190, { sunAt: [330, 90], r: 48 }) + S.puff(1050, 70, 0.6, 'morning') + S.farTree(1330, 172, 0.45, 'morning') + S.farTree(820, 170, 0.5, 'morning') + S.farTree(880, 172, 0.4, 'morning') + water(184, 'morning') + willow(1560, 186, 0.5, 'morning') +
      glint([[300, 260, 60], [620, 300, 70], [960, 250, 50], [1700, 300, 70], [1560, 420, 90], [860, 400, 80], [1300, 600, 110], [1740, 640, 100], [1060, 660, 90], [480, 380, 70]]) +
      ribbon([[560, 640, 120], [860, 560, 84], [1180, 520, 58], [1390, 440, 40], [1260, 360, 28], [1110, 300, 20], [1290, 244, 13], [1500, 204, 9], [1530, 188, 8]]) +
      `<path d="M -20 470 Q 330 420 640 500 Q 860 560 850 720 H -20 Z" fill="#8CC96A" stroke="${INK}" stroke-width="8"/><path d="M 340 720 Q 420 560 700 560 Q 800 580 836 640 L 850 720 Z" fill="${PATH}"/>` +
      wa({ cx: 230, base: 560, w: 430 }, CARRY) + ka({ cx: 590, base: 630, w: 460, expr: 'surprised' }) + S.tuft(70, 660, 1.3) + S.tuft(190, 690, 1) +
      pad(1600, 560, 1.15) + pad(1010, 420, 0.5) + pad(1720, 480, 0.7) + lotus(1722, 478, 0.6),
    // 3 从水上看过来：小路两边都是水
    () => {
      const k = { cx: 470, base: 430, w: 640, expr: 'worried' };
      return S.land('morning', 260, { sunAt: null, hills: 0.8 }) + S.farTree(60, 236, 1, 'morning') + S.farTree(190, 240, 0.7, 'morning') + S.farTree(1240, 236, 0.6, 'morning') + water(250, 'morning') +
        glint([[1000, 300, 80], [1400, 330, 90], [1750, 300, 80], [1650, 420, 120], [1150, 380, 80], [300, 590, 120], [620, 650, 130], [140, 660, 90], [900, 660, 100], [1800, 540, 100]]) +
        ribbon([[560, 440, 60], [800, 455, 74], [1090, 520, 116], [1400, 640, 200], [1660, 800, 300]], { thick: 0.32, ink: 8 }) +
        `<path d="M -20 380 Q 300 350 640 372 Q 780 384 770 440 Q 740 500 560 498 Q 300 520 -20 500 Z" fill="#8CC96A" stroke="${INK}" stroke-width="8"/><path d="M 330 446 Q 430 406 776 422 Q 788 452 752 477 Q 500 486 330 446 Z" fill="${PATH}"/>` +
        ka(k) + drops(k, 2) + pad(330, 640, 1.2) + pad(1740, 380, 0.8) + pad(120, 580, 0.8) + reed(40, 520, 0.6);
    },
    // 4 大特写：铃铛小小声
    () => {
      const k = { cx: 900, base: 780, w: 1500, expr: 'sad' }, b = at(k, 'bell');
      return S.land('morning', 330, { sunAt: null }) + S.farTree(1650, 304, 1, 'morning') + S.farTree(1780, 306, 0.8, 'morning') + water(320, 'morning') + glint([[1500, 420, 110], [1700, 520, 130], [1560, 620, 120], [60, 440, 110], [160, 600, 110]]) + `<path d="M -20 624 Q 960 596 1940 624 V 720 H -20 Z" fill="#8CC96A" stroke="${INK}" stroke-width="9"/>` + `<rect width="1920" height="700" fill="#5B7FA6" opacity=".2"/>` + A('kache', k) +
        `<path d="M ${b.x + 62} ${b.y - 26} q 18 26 0 52 M ${b.x - 62} ${b.y - 26} q -18 26 0 52" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>` +
        S.sfx('叮铃……', b.x + 210, b.y - 10, 46, -5) + S.sfx('叮铃……', b.x + 380, b.y + 62, 34, 4);
    },
    // 5 近景：陪你走
    () => {
      const w = { cx: 1170, base: 640, w: 900, flip: true };
      return S.land('morning', 500, { sunAt: [830, 190], r: 100 }) + S.puff(300, 120, 1, 'morning') + S.puff(1690, 100, 0.8, 'morning') + S.farTree(110, 470, 1.4, 'morning') + S.farTree(240, 470, 1, 'morning') + water(478, 'morning', 100) + glint([[950, 520, 90], [1780, 520, 90], [60, 530, 70]]) +
        `<path d="M -20 566 Q 960 540 1940 566 V 720 H -20 Z" fill="#8CC96A" stroke="${INK}" stroke-width="8"/>` +
        ka({ cx: 500, base: 650, w: 760, expr: 'worried' }) + wa(w, { elbow: [450, 24], wrist: [590, 88], rot: 0 }) + S.heart(640, 190, 2) + S.heart(730, 120, 1.1) + S.flower(1810, 690, 0.8, { color: '#F2B630' }) + S.flower(60, 694, 0.7) + S.tuft(860, 680, 1.4);
    },
    // 6 从芦苇后面看过去：一个在前，一个在后
    () => {
      const y = 380, w = { cx: 1090, base: y + 18, w: 440 }, k = { cx: 470, base: y + 14, w: 420, expr: 'worried' };
      return S.land('noon', 300, { sunAt: [760, 90], r: 50 }) + S.puff(1200, 100, 0.8) + S.farTree(150, 276, 0.9) + S.farTree(1500, 270, 0.6) + water(290, 'noon') + glint([[900, 330, 70], [1500, 340, 90], [760, 540, 100], [1100, 590, 130], [1450, 530, 100], [900, 660, 110]]) +
        mirror(S.digger({ ...w, label: false }, CARRY).svg, y + 62, 0.25) + bankL(640, y - 4) + dam(600, 1940, y, 30) + ka(k) + wa(w, CARRY) + S.motion(900, y - 90, 0, 2, 60) +
        pad(1250, 640, 1.2) + pad(1000, 520, 0.6) + lotus(1250, 636, 1) + [[60, 1.7], [210, 1.35], [350, 1.1]].map(([x, s]) => reed(x, 730, s, '#3F7A45', '#6E4630')).join('') + [[1880, 1.8], [1740, 1.4], [1620, 1]].map(([x, s]) => reed(x, 730, s, '#3F7A45', '#6E4630')).join('');
    },
    // 7 三格：一步，一步，慢慢走
    () => S.panels([
      (w, h) => S.land('noon', 300, { sunAt: [120, 90], r: 40 }) + S.farTree(520, 276, 0.8) + water(290, 'noon') + dam(-20, w + 20, 420, 50) + wa({ cx: 330, base: 440, w: 560 }, { elbow: [430, 60], wrist: [500, 170], rot: 10 }) + S.motion(74, 330, 0, 2, 50) + glint([[60, 560, 70], [420, 620, 90]]) + duck(330, 610, 0.9),
      (w, h) => S.land('noon', 300, { sunAt: null }) + S.puff(170, 90, 0.8) + S.farTree(60, 276, 0.7) + S.farTree(470, 276, 0.6) + water(290, 'noon') + dam(-20, w + 20, 420, 50) + ka({ cx: 330, base: 440, w: 640 }) + S.motion(74, 330, 0, 2, 50) + glint([[400, 560, 70], [60, 630, 90]]) + duck(330, 610, 0.62, { baby: true }),
      (w, h) => S.land('noon', 210, { sunAt: [450, 90], r: 40 }) + water(200, 'noon') + willow(540, 210, 0.45) + ribbon([[-40, 560, 60], [180, 470, 46], [360, 430, 34], [500, 340, 22], [470, 270, 14], [540, 216, 9]]) + ka({ cx: 150, base: 486, w: 230 }) + wa({ cx: 390, base: 432, w: 220 }, CARRY) + glint([[60, 300, 60], [260, 320, 50], [350, 560, 80], [100, 630, 70]]) + duck(330, 600, 0.55) + duck(250, 606, 0.36, { baby: true })
    ]),
    // 8 走到一半：小卡车往下看，水里也有一个小卡车
    () => {
      const y = 350, k = { cx: 700, base: y + 20, w: 660, expr: 'worried' };
      return S.land('noon', 210, { sunAt: [1300, 70], r: 42, hills: 0.7 }) + S.farTree(80, 188, 0.6) + S.farTree(1120, 186, 0.5) + water(200, 'noon', 200) + glint([[60, 260, 80], [1130, 250, 70]]) +
        `<defs><linearGradient id="deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58B0DC"/><stop offset="1" stop-color="#235E93"/></linearGradient></defs><rect y="${y + 74}" width="1920" height="300" fill="url(#deep)"/>` +
        mirror(A('kache', { ...k, label: false }), y + 74, 0.42) + mirror(S.digger({ cx: 1640, base: y + 20, w: 660, label: false }, CARRY).svg, y + 74, 0.3) + dam(-20, 1940, y, 40) +
        [[380, 470, 130], [620, 540, 150], [860, 480, 120], [700, 620, 170], [1010, 590, 110], [430, 640, 90], [1300, 480, 120], [1600, 560, 140], [120, 540, 100]].map(([x, yy, w]) => glint([[x, yy, w]], 0.45)).join('') +
        ka(k) + drops(k, 2) + wa({ cx: 1640, base: y + 20, w: 660 }, CARRY) + `<g transform="translate(-250 10)" stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M 1380 620 Q 1440 570 1500 620 L 1540 590 V 650 L 1500 620 Q 1440 670 1380 620 Z" fill="#F7A440"/><circle cx="1410" cy="614" r="4" fill="${INK}"/></g>`;
    },
    // 9 小卡车看见的：大大的、笑着的挖掘机
    () => {
      const w = { cx: 1290, base: 800, w: 1300, flip: true };
      return S.land('noon', 470, { sunAt: [1385, 210], r: 190 }) + S.farTree(660, 440, 1.1) + S.farTree(780, 442, 0.8) + water(455, 'noon') + glint([[560, 510, 100], [40, 500, 90], [760, 560, 80]]) +
        `<path d="M -20 590 H 1940 V 720 H -20 Z" fill="${PATH}" stroke="${INK}" stroke-width="8"/>` + [[640, 660, 16], [780, 630, 11], [90, 680, 14]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.5}" fill="${PATH_DARK}"/>`).join('') +
        wa(w, { elbow: [452, 130], wrist: [496, 62], rot: 150 }) + ka({ cx: 330, base: 660, w: 660, expr: 'surprised' }) + S.heart(640, 150, 2.2) + S.heart(760, 90, 1.2);
    },
    // 10 从天上往下看：弯弯的小路快走完了
    () => {
      const P = [[210, 560, 58], [470, 440, 54], [720, 400, 52], [900, 500, 52], [1110, 560, 52], [1300, 470, 52], [1440, 300, 54], [1640, 210, 60]];
      const top = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4E9A4B"/><circle cx="${x - r * 0.2}" cy="${y - r * 0.2}" r="${r * 0.62}" fill="#64AE58"/>`;
      const leaf = (x, y, r, a = 0) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M 0 0 L ${r} ${-r * 0.2} A ${r} ${r} 0 1 0 ${r} ${r * 0.2} Z" fill="#6FB65A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
      const c = curve(P).slice(8, 92);
      return `<rect width="1920" height="700" fill="#6EBFE6"/><path d="M 0 0 H 1300 Q 900 160 500 120 T 0 260 Z" fill="#83CBEC"/><path d="M 700 700 Q 1100 640 1500 660 T 1920 520 V 700 Z" fill="#5DB1DC"/>` + glint([[300, 90, 110], [760, 180, 130], [1040, 80, 100], [560, 620, 130], [1500, 600, 140], [900, 300, 100], [1720, 480, 110], [1180, 300, 90]]) +
        ribbon(P, { q: 1, thick: 0.22, ink: 8 }) + [-24, 24].map(d => `<path d="M ${c.map(([x, y], i) => { const n = c[Math.min(c.length - 1, i + 1)], m = c[Math.max(0, i - 1)], l = Math.hypot(n[0] - m[0], n[1] - m[1]) || 1; return `${(x - (n[1] - m[1]) / l * d).toFixed(1)} ${(y + (n[0] - m[0]) / l * d).toFixed(1)}`; }).join(' L ')}" fill="none" stroke="${PATH_DARK}" stroke-width="8" stroke-dasharray="26 20"/>`).join('') +
        `<path d="M -20 380 Q 160 380 260 500 Q 330 610 270 720 H -20 Z" fill="#8CC96A" stroke="${INK}" stroke-width="8"/><path d="M 1430 -20 Q 1470 90 1560 160 Q 1610 330 1760 380 Q 1860 400 1940 380 V -20 Z" fill="#8CC96A" stroke="${INK}" stroke-width="8"/>` + top(70, 470, 60) + top(120, 610, 70) + top(1860, 60, 66) + top(1545, 50, 46) + top(1860, 330, 44) +
        leaf(390, 260, 62, 20) + leaf(520, 210, 44, 130) + leaf(1560, 520, 58, 200) + leaf(740, 610, 46, 60) + leaf(1690, 620, 40, 300) + leaf(1110, 190, 50, 80) +
        `<g transform="translate(1310 490) rotate(-22)">${ka({ cx: 0, base: 0, w: 340 })}</g>` + wa({ cx: 1720, base: 260, w: 350, flip: true }, WAVE);
    },
    // 11 最大的一页：走过去啦！
    () => {
      const k = { cx: 0, base: 0, w: 1080 };
      return S.land('noon', 420, { sunAt: [960, 230], r: 150 }) + Array.from({ length: 12 }, (_, i) => { const t = i * Math.PI / 6 + 0.2, c = Math.cos(t), s = Math.sin(t); return `<path d="M ${960 + c * 165} ${230 + s * 165} L ${960 + Math.cos(t - 0.07) * 1500} ${230 + Math.sin(t - 0.07) * 1500} L ${960 + Math.cos(t + 0.07) * 1500} ${230 + Math.sin(t + 0.07) * 1500} Z" fill="#FFF3B8" opacity=".5"/>`; }).join('') + water(400, 'noon') + dam(-20, 420, 440, 26) + glint([[600, 440, 80], [1300, 430, 90]]) +
        `<path d="M 180 720 Q 260 520 560 500 Q 1200 480 1940 500 V 720 Z" fill="#8CC96A" stroke="${INK}" stroke-width="9"/>` + wa({ cx: 1590, base: 570, w: 600, flip: true }, WAVE) +
        S.shadow(810, 668, 760) + `<g transform="translate(530 676) rotate(-8) translate(256 -8)">${A('kache', k)}</g>` + S.dust(330, 640, 1.8) +
        S.sfx('叮铃铃！', 500, 190, 160, -9) + S.sfx('叮铃铃！', 1240, 130, 84, 6) + S.flowers(1180, 1840, 700, 5, 0.75) + S.heart(1760, 130, 1.4);
    },
    // 12 回头看小路：还想再走一次
    () => {
      const k = { cx: 1090, base: 590, w: 620, flip: true }, b = at(k, 'bell');
      return S.land('noon', 300, { sunAt: [1640, 100], r: 56 }) + S.farTree(330, 270, 0.6) + S.farTree(250, 270, 0.8) + water(286, 'noon') + glint([[540, 350, 80], [80, 420, 90], [560, 640, 100], [300, 560, 90], [820, 340, 70]]) +
        ribbon([[1000, 610, 150], [700, 540, 96], [420, 500, 62], [230, 420, 40], [330, 350, 26], [250, 296, 16]], {}) +
        `<path d="M 1940 440 Q 1300 420 960 480 Q 780 520 800 600 Q 800 680 840 720 H 1940 Z" fill="#8CC96A" stroke="${INK}" stroke-width="8"/>` + willow(1830, 470, 1) +
        `<g fill="#FFFFFF" stroke="${INK}" stroke-width="8"><circle cx="${b.x - 86}" cy="${b.y - 6}" r="13"/><circle cx="${b.x - 140}" cy="${b.y - 38}" r="20"/><path d="M 330 240 Q 250 160 350 110 Q 390 20 510 50 Q 620 -8 710 60 Q 830 60 820 160 Q 830 260 710 256 Q 640 300 560 268 Q 430 310 330 240 Z"/></g>` +
        `<g><path d="M 386 220 Q 560 190 762 220 L 762 236 Q 560 208 386 236 Z" fill="${PATH}" stroke="${INK}" stroke-width="5"/>${A('kache', { cx: 590, base: 216, w: 300, flip: true, label: false })}</g>` +
        wa({ cx: 1600, base: 570, w: 600, flip: true }, { elbow: [440, 40], wrist: [520, 110], rot: 0 }) + ka(k) + S.heart(1000, 170, 1.5) + S.heart(1310, 210, 1) + S.flowers(1350, 1860, 706, 5, 0.62);
    },
    // 13 傍晚：自己走过来了
    () => {
      const k = { cx: 480, base: 600, w: 760, flip: true }, b = at(k, 'bell'), w = { cx: 1500, base: 372, w: 340, flip: true };
      return S.land('dusk', 270, { sunAt: [1130, 190], r: 120, hills: 0.35 }) + S.puff(420, 90, 0.8, 'dusk') + S.farHouse(120, 250, 1.3, { roof: '#A3564F', wall: '#F3CFA4', lit: true }) + S.farTree(260, 246, 0.8, 'dusk') + willow(1810, 262, 0.75, 'dusk') + water(256, 'dusk') +
        [[1130, 280, 240], [1120, 314, 200], [1145, 350, 250], [1115, 392, 190], [1140, 440, 230], [1120, 500, 170], [1140, 570, 200], [1125, 640, 150]].map(([x, y, w0]) => `<rect x="${x - w0 / 2}" y="${y}" width="${w0}" height="13" rx="7" fill="#FFD27A" opacity=".8"/>`).join('') +
        ribbon([[2000, 316, 22], [1560, 372, 34], [1290, 400, 48], [1040, 480, 78], [820, 560, 120], [560, 620, 170]], { fill: '#D9AE7C', side: '#94694F' }) +
        `<path d="M -20 470 Q 420 450 700 540 Q 800 600 800 720 H -20 Z" fill="#7FA04F" stroke="${INK}" stroke-width="8"/><path d="M 800 536 Q 730 516 640 538 Q 360 536 -20 580 V 690 Q 460 640 812 690 Z" fill="#D9AE7C"/><path d="M 808 622 Q 816 660 806 720" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>` +
        wa(w, WAVE) + ka(k) + S.motion(1680, 300, 180, 2, 50) + S.sfx('叮铃铃！', b.x + 330, b.y + 6, 110, -7) + S.sfx('真棒！', 1310, 130, 86, -4) + S.flower(60, 700, 0.8, { color: '#F2B630' });
    }
  ];
  // for the word card
  const WATER = '#7FC4EE';
  const ripple = (x, y) => `<path d="M ${x} ${y} q 15 -10 30 0 t 30 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`;

  // ---------- 书 ----------
  const pic = scenes.map(f => f());
  const book = {
    id: 'zou', title: '慢慢走', word: '走', cars: ['wajueji', 'kache'],
    sub: '{挖}和{卡}的故事　新字：走',
    cover: {
      label: '早上，窄窄的小路两边都是水，水里有倒影。{卡:车}走在小路上，{挖:车}在前面回头看着{卡}，铃铛叮铃铃地响。',
      scene: pic[0],
      note: '陪读提示：每次读到红色的“走”，就用两根手指在桌上“走”一步。'
    },
    pages: [
      {
        lines: ['{挖}和{卡}出门玩。', '走呀走，走呀走。'],
        label: '早上，{卡:车}在前面，{挖:车}在后面，从红屋顶的家出来，沿着一上一下的小山路往前开。远处有一片水。',
        scene: pic[1],
        note: '用手指在桌上走一走：走呀走，走呀走。'
      },
      {
        lines: ['前面有一条小路，', '窄窄的，长长的。'],
        label: '一条窄窄的小路，弯弯地伸到很远的对面，两边都是水。{卡:车}和{挖:车}停在小路前面看。',
        scene: pic[2],
        note: '指一指：小路在哪里？两边是什么？（水）'
      },
      {
        lines: ['小路两边都是水。', '{卡}停下来，不敢走。'],
        label: '从水上看过来：小路两边都是水。{卡:车}停在小路口，很害怕，冒着汗。',
        scene: pic[3],
        note: '{卡}为什么不敢走？'
      },
      {
        lines: ['叮铃……叮铃……', '{卡}的铃铛小小声。'],
        label: '大特写：{卡:车}很难过，车顶的铃铛小小声地响，“叮铃……”写得小小的。',
        scene: pic[4],
        note: '小声学一学：叮铃……叮铃……'
      },
      {
        lines: ['{挖}说：“别怕，', '我陪你走。”'],
        label: '{挖:车}对着{卡:车}笑，用长手臂轻轻碰着{卡}的车顶，头上有小红心。{卡}还有点担心。',
        scene: pic[5],
        note: '{挖}说了什么？你害怕的时候，谁陪你？'
      },
      {
        lines: ['“我在前面走，', '你跟着我。”'],
        label: '从芦苇后面看过去：{挖:车}先开上小路，在前面慢慢走；{卡:车}在小路口看着{挖}。',
        scene: pic[6],
        note: '谁在前面？谁在后面？'
      },
      {
        lines: ['一步，一步，', '慢慢走。'],
        label: '三格：{挖:车}走一步，{卡:车}走一步，两辆车一前一后走在长长的小路上。水里，小鸭子也跟着鸭妈妈。',
        scene: pic[7],
        note: '我们也慢慢地走：一步，一步。'
      },
      {
        lines: ['走到一半，', '{卡}又不敢走了。'],
        label: '小路中间，{卡:车}停下来看着深深的水，水里也有一个小卡车。{卡}又害怕了，冒着汗。{挖:车}在前面。',
        scene: pic[8],
        note: '{卡}停在哪里了？（小路中间）'
      },
      {
        lines: ['{挖}停下来说：', '“看着我，别看水。”'],
        label: '{挖:车}停下来，转过身，大大的脸对着{卡:车}笑，太阳在{挖}头上亮亮的。{卡}抬头看着{挖}。',
        scene: pic[9],
        note: '{挖}是怎么帮{卡}的？'
      },
      {
        lines: ['一步，一步，', '慢慢地走过去。'],
        label: '从天上往下看：{卡:车}沿着弯弯的小路走，留下长长的轮子印，快到对面了。{挖:车}在对面等着，挥着手臂。',
        scene: pic[10],
        note: '快到了！一起数：一步，两步，三步……'
      },
      {
        lines: ['走过去啦！', '叮铃铃！叮铃铃！'],
        label: '{卡:车}冲上对面的草地，前轮都翘起来了，铃铛大声地响：叮铃铃！{挖:车}在旁边举起手臂。',
        scene: pic[11],
        note: '大声学：叮铃铃！叮铃铃！'
      },
      {
        lines: ['{卡}开心极了，', '还想再走一次！'],
        label: '{卡:车}转过身，看着刚走过的小路，很开心，心里想着自己又走在小路上；头上有小红心。{挖:车}在旁边笑。',
        scene: pic[12],
        note: '你学会一件事以后，是不是也想再来一次？'
      },
      {
        lines: ['回家的时候，', '{卡}自己走过了小路！'],
        label: '傍晚，太阳快下山了，水面金金的。{卡:车}自己走过小路，到了家这一边，铃铛叮铃铃地响。{挖:车}在远远的小路那头喊“真棒！”，跟在{卡}后面回家。',
        scene: pic[13],
        note: '{卡}自己走过去了！给{卡}拍拍手。'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“走”？',
      note: '答案：正文里一共 14 个“走”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="430" width="580" height="160" rx="40" fill="${WATER}" stroke="${INK}" stroke-width="8"/>
        ${ripple(80, 520)}${ripple(420, 550)}
        <rect x="0" y="408" width="620" height="30" rx="12" fill="${PATH}" stroke="${INK}" stroke-width="8"/>
        <g transform="translate(150 230)">${Cars.draw('kache', { width: 320 })}</g>
        <path d="M 120 140 H 470 M 410 90 L 480 140 L 410 190" fill="none" stroke="${INK}" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 120 140 H 470 M 410 90 L 480 140 L 410 190" fill="none" stroke="#D42C18" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    }
  };
  Book.define(book);
})();

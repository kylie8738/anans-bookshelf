/* 《山洞》 可定制书架 · 新词：山洞  (故事: docs/十个新故事.md 第 7 个)
   用到的车：挖掘机、小卡车、校车
   {校}、{挖}、{卡}。{卡}怕黑不敢进，{挖}有点怕，但还是第一个开进去。 */
(function () {
  const S = Scenes, INK = '#262320';
  const A = (key, o) => S.actor(key, o);
  const PATH = '#E0C08A', PATH_DARK = '#BE9560', GRASS = '#8CC96A';

  // ---------- 外面（地图：大家从左边来，山洞穿过大山，右边出来是一大片花） ----------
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
  // an arch shape standing on the ground at g: middle x, width w, height h
  const arch = (x, w, h, g) => `M ${x - w / 2} ${g} V ${g - h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${g - h + w / 2} V ${g} Z`;
  // the tunnel mouth: stone rim and a dark hole. deep = rings going in and a tiny light far away (a long tunnel)
  function mouth(x, w, h, g, { deep = false, rim = 40, ink = 8 } = {}) {
    const cy = g - h + w / 2, r0 = w / 2, r1 = w / 2 + rim;
    const joints = [195, 222, 249, 276, 303, 330].map(a => {
      const t = a * Math.PI / 180;
      return `<line x1="${x + Math.cos(t) * r0}" y1="${cy + Math.sin(t) * r0}" x2="${x + Math.cos(t) * r1}" y2="${cy + Math.sin(t) * r1}" stroke="${INK}" stroke-width="${ink * 0.6}"/>`;
    }).join('') + [0.35, 0.75].map(k => [-1, 1].map(d => `<line x1="${x + d * r1}" y1="${cy + (g - cy) * k}" x2="${x + d * r0}" y2="${cy + (g - cy) * k}" stroke="${INK}" stroke-width="${ink * 0.6}"/>`).join('')).join('');
    const ring = (k, c, dy = 0) => `<path d="${arch(x, w * k, h * (k + 0.02), g - dy)}" fill="${c}"/>`;
    return `<path d="${arch(x, w + rim * 2, h + rim, g)}" fill="#B7B1A6" stroke="${INK}" stroke-width="${ink}" stroke-linejoin="round"/>` + joints + `<path d="${arch(x, w, h, g)}" fill="#35303F" stroke="${INK}" stroke-width="${ink}" stroke-linejoin="round"/>` +
      (deep ? ring(0.82, '#2C2836', 10) + ring(0.64, '#242030', 24) + ring(0.46, '#1C1926', 40) + ring(0.29, '#14121C', 56) + `<circle cx="${x}" cy="${g - 56 - h * 0.09}" r="${w * 0.07}" fill="#FFE9A8" opacity=".14"/><circle cx="${x}" cy="${g - 56 - h * 0.05}" r="${w * 0.095}" fill="#FFE9A8" opacity=".1"/>` + `<path d="${arch(x, w * 0.075, h * 0.12, g - 58)}" fill="#FFE9A8"/>` : ring(0.74, '#29253200') + ring(0.7, '#282432', 6) + ring(0.42, '#1B1824', 14));
  }
  // the green mountain with the tunnel, near (ink outline): from x0 to x1, top at y1
  const mount = (x0, x1, top, g, c = '#7DBB62', c2 = '#6BA955') => { const w = x1 - x0, m = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], P = [[x0 + w * 0.42, top], [x0 + w * 0.7, top - 20], [x0 + w * 0.86, g - (g - top) * 0.5], [x1, g]], t = 0.2; const a = m(P[0], P[1], t), b = m(P[1], P[2], t), e = m(P[2], P[3], t), f = m(a, b, t), h = m(b, e, t), s = m(f, h, t); const d = `M ${x0} ${g} C ${x0 + w * 0.1} ${g - (g - top) * 0.55} ${x0 + w * 0.2} ${top + 10} ${P[0]} C ${P[1]} ${P[2]} ${P[3]} Z`; return `<path d="${d}" fill="${c}"/><path d="M ${s} C ${h} ${e} ${P[3]} H ${x0 + w * 0.8} C ${x0 + w * 0.8} ${g - (g - top) * 0.4} ${x0 + w * 0.7} ${top + 70} ${s} Z" fill="${c2}"/><path d="${d}" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`; };
  // a row of blue-green mountains far away
  const range = (g, c, list) => list.map(([x, w, h]) => `<path d="M ${x - w} ${g} Q ${x - w * 0.4} ${g - h * 0.45} ${x - w * 0.16} ${g - h * 0.95} Q ${x} ${g - h * 1.1} ${x + w * 0.18} ${g - h * 0.92} Q ${x + w * 0.45} ${g - h * 0.4} ${x + w} ${g} Z" fill="${c}"/>`).join('');

  // ---------- 山洞里面 ----------
  const CAVE = {
    dark: { wall: ['#3B3550', '#262235'], back: '#1D1A2A', ceil: '#191624', floor: '#46405A', rock: '#2F2A42' },
    lit: { wall: ['#D9B98A', '#C39C6C'], back: '#A27C55', ceil: '#8C6A4B', floor: '#E6CD9C', rock: '#B58E62' }
  };
  let gn = 0;
  // teeth hanging from the ceiling: where the bottom of the ceiling is at x
  const teeth = [[60, 150], [190, 90], [330, 190], [470, 96], [640, 140], [800, 84], [980, 128], [1130, 80], [1290, 176], [1440, 92], [1600, 150], [1740, 90], [1880, 190]];
  function cave(kind, g = 560, w = 1920, k = 1, shift = 0) {
    const c = CAVE[kind], id = 'cv' + (++gn), t = teeth.map(([x, y], i) => [x - shift, y * k]).filter(([x]) => x > -160 && x < w + 160);
    let d = `M -30 -30 H ${w + 30} V ${40 * k} `; t.slice().reverse().forEach(([x, y]) => { d += `Q ${x + 34} ${y * 0.55} ${x} ${y} Q ${x - 30} ${y * 0.5} ${x - 70} ${46 * k} `; }); d += `L -30 ${40 * k} Z`;
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.wall[1]}"/><stop offset="1" stop-color="${c.wall[0]}"/></linearGradient></defs><rect width="${w}" height="700" fill="url(#${id})"/>` +
      `<path d="M 0 ${g} V ${g - 150} Q ${w * 0.1} ${g - 230} ${w * 0.22} ${g - 120} T ${w * 0.46} ${g - 110} T ${w * 0.7} ${g - 130} T ${w} ${g - 190} V ${g} Z" fill="${c.rock}"/>` +
      `<path d="${d}" fill="${c.ceil}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><rect x="-10" y="${g}" width="${w + 20}" height="${720 - g}" fill="${c.floor}"/><path d="M -10 ${g} H ${w + 10}" stroke="${INK}" stroke-width="8"/>`;
  }
  // a sleeping bat hanging from the ceiling at (x, y)
  const bat = (x, y, s = 1, awake = false) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M -8 -14 V 4 M 8 -14 V 4"/><path d="M 0 0 Q -40 10 -34 62 Q -22 54 -14 70 Q 0 60 14 70 Q 22 54 34 62 Q 40 10 0 0 Z" fill="#7A6A99"/><circle cx="0" cy="66" r="22" fill="#9484B4"/><path d="M -18 78 L -24 98 L -4 88 Z M 18 78 L 24 98 L 4 88 Z" fill="#9484B4"/>` +
    (awake ? `<circle cx="-9" cy="66" r="8" fill="#FFF3C9" stroke-width="3"/><circle cx="9" cy="66" r="8" fill="#FFF3C9" stroke-width="3"/><circle cx="-9" cy="67" r="3" fill="${INK}" stroke="none"/><circle cx="9" cy="67" r="3" fill="${INK}" stroke="none"/>` : `<path d="M -13 66 q 5 -5 10 0 M 3 66 q 5 -5 10 0" fill="none"/>`) + '</g>';
  // {校}'s big light: a warm cone from her lamp
  const cone = (o, x1, y0, y1) => { const l = S.at('xiaoche', o, 'lamp'); return `M ${l.x - 4} ${l.y - 26} L ${x1} ${y0} V ${y1} L ${l.x - 4} ${l.y + 26} Z`; };
  const lamp = (o) => { const l = S.at('xiaoche', o, 'lamp'); return [[70, 0.3], [44, 0.5], [20, 1]].map(([r, a]) => `<circle cx="${l.x}" cy="${l.y}" r="${r * o.w / 560}" fill="#FFF6C8" opacity="${a}"/>`).join(''); };
  const spark = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M 0 -30 Q 4 -4 26 0 Q 4 4 0 30 Q -4 4 -26 0 Q -4 -4 0 -30 Z" fill="#FFFFFF"/>`;
  const waves = (x, y, rs, c = '#FFF6DC') => rs.map(r => `<path d="M ${x + r * 0.62} ${y - r * 0.78} A ${r} ${r} 0 0 1 ${x + r * 0.62} ${y + r * 0.78}" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" opacity=".85"/>`).join('');

  // ---------- 车（带影子） ----------
  const sh = (o, dx, w) => { const k = o.w / 600; return S.shadow(o.cx + (o.flip ? -dx : dx) * k, o.base + 2, w * k); };
  const ka = (o) => sh(o, -13, 420) + A('kache', o);
  const xiao = (o) => sh(o, 12, 500) + A('xiaoche', o);
  const wa = (o, pose) => sh(o, -107, 340) + S.digger(o, pose || {}).svg;
  const DRIVE = { elbow: [440, 60], wrist: [520, 170], rot: 20 };
  const UP = { elbow: [412, 50], wrist: [452, -26], rot: 150 };
  const FC = ['#F05A6E', '#F2B630', '#B57EDC', '#FF8A3D'];
  const fl = (x, y, s, i) => S.flower(x, y, s, { color: FC[i % 4] });
  // flowers far away: little dots of colour
  const dots = (y0, y1, n, r0, r1) => Array.from({ length: n }, (_, i) => { const t = ((i * 61) % n) / n, y = y0 + (y1 - y0) * t, x = (i * 397 + 60) % 1920, r = r0 + (r1 - r0) * t; return `<circle cx="${x}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${FC[i % 4]}"/><circle cx="${x}" cy="${y.toFixed(0)}" r="${(r * 0.4).toFixed(1)}" fill="#FFE27A"/>`; }).join('');

  const scenes = [
    // 封面：大家来到大大的山洞前
    () => S.land('morning', 520, { sunAt: [270, 120], r: 64, hills: 0 }) + range(500, '#BBD5DA', [[120, 300, 230], [560, 340, 300], [950, 300, 220]]) + S.puff(760, 110, 0.9, 'morning') + S.farPine(60, 510, 1, 'morning') + S.farPine(900, 508, 0.8, 'morning') + mount(990, 2280, 40, 560) + S.farPine(1850, 190, 1, 'morning') +
      `<path d="M -20 556 H 1940 V 720 H -20 Z" fill="${GRASS}" stroke="${INK}" stroke-width="8"/>` + mouth(1560, 460, 430, 560, { deep: true }) + `<path d="M -20 590 H 1300 Q 1360 586 1382 564 H 1738 Q 1700 660 1500 684 H -20 Z" fill="${PATH}"/>` +
      xiao({ cx: 310, base: 610, w: 640 }) + wa({ cx: 1090, base: 630, w: 640 }, UP) + ka({ cx: 670, base: 686, w: 430 }) + fl(1840, 694, 0.75, 0) + fl(1750, 698, 0.6, 1),
    // 1 远景：大山里，弯弯的路，前面有一个山洞
    () => S.land('morning', 430, { sunAt: [240, 130], r: 60, hills: 0 }) + range(420, '#C6DBE0', [[420, 380, 300], [900, 360, 250], [1340, 420, 380], [1800, 300, 260]]) + range(420, '#A9CDB4', [[90, 320, 130], [700, 420, 150], [1160, 340, 110]]) + S.puff(640, 90, 0.8, 'morning') + S.puff(1120, 140, 0.6, 'morning') +
      `<rect y="396" width="1920" height="320" fill="${GRASS}"/>` + mount(1230, 2150, 110, 440, '#7DBB62') + mouth(1590, 190, 180, 440, { rim: 20, ink: 6 }) + [[1370, 330, 0.6], [1790, 250, 0.7], [1840, 300, 0.5], [340, 410, 0.7], [420, 412, 0.55], [980, 408, 0.6]].map(([x, y, s]) => S.farPine(x, y, s, 'morning')).join('') +
      ribbon([[-120, 560, 52], [300, 590, 56], [760, 580, 54], [1180, 590, 52], [1480, 550, 46], [1590, 480, 60], [1592, 430, 66]], { thick: 0, ink: 0, fill: PATH }) +
      ka({ cx: 270, base: 604, w: 290 }) + wa({ cx: 640, base: 600, w: 330 }, DRIVE) + xiao({ cx: 1060, base: 604, w: 370 }) + S.motion(120, 540, 0, 2, 50) + S.tuft(110, 670, 1.2) + S.tuft(1330, 660, 1.2) + fl(1680, 690, 0.6, 1) + fl(1770, 670, 0.55, 0),
    // 2 站在洞口看：好大，好黑，好长
    () => `<rect width="1920" height="700" fill="#7DBB62"/><path d="M 0 0 H 520 Q 380 180 260 220 T 0 420 Z" fill="#6BA955"/><path d="M 1920 0 H 1480 Q 1560 200 1700 260 T 1920 460 Z" fill="#6BA955"/><rect y="640" width="1920" height="70" fill="${PATH}"/><path d="M 0 640 H 1920" stroke="${INK}" stroke-width="8"/>` +
      [[90, 560, 1.7], [1790, 540, 1.8], [1650, 550, 1.1]].map(([x, y, s]) => S.farPine(x, y + 60, s)).join('') + mouth(1000, 1020, 630, 690, { deep: true, rim: 58, ink: 10 }) + `<path d="M 0 690 H 1920 V 700 H 0 Z" fill="${PATH_DARK}"/>` +
      `<g fill="none" stroke="#5E9F45" stroke-width="12" stroke-linecap="round"><path d="M 600 -10 Q 590 80 640 150 M 700 -10 Q 700 60 730 100 M 1360 -10 Q 1380 70 1340 130"/></g>` + wa({ cx: 420, base: 684, w: 460, expr: 'surprised' }, DRIVE),
    // 3 从山洞里往外看：小卡车停在洞口
    () => `<defs><clipPath id="door"><path d="${arch(960, 1080, 640, 660)}"/></clipPath></defs><rect width="1920" height="700" fill="#262235"/><g clip-path="url(#door)">` + S.land('morning', 470, { sunAt: [640, 180], r: 50, hills: 0 }) + range(450, '#B7D3D9', [[700, 300, 200], [1180, 320, 260]]) + S.farPine(1360, 456, 1, 'morning') + S.farPine(1270, 456, 0.7, 'morning') + `<path d="M 380 470 H 1540 V 700 H 380 Z" fill="${GRASS}"/>` + ribbon([[430, 520, 34], [760, 540, 44], [1100, 600, 110], [1200, 700, 260]], { thick: 0, ink: 0, fill: PATH }) +
      xiao({ cx: 660, base: 556, w: 330 }) + `</g><path d="${arch(960, 1080, 640, 660)}" fill="none" stroke="#5E5878" stroke-width="34"/><path d="${arch(960, 1080, 640, 660)}" fill="none" stroke="${INK}" stroke-width="8"/>` + `<path d="M 0 0 H 330 Q 240 60 250 180 Q 200 90 150 230 Q 120 120 60 160 Q 40 60 0 90 Z M 1920 0 H 1590 Q 1680 60 1660 200 Q 1720 100 1770 250 Q 1800 120 1860 150 Q 1880 60 1920 80 Z" fill="#191624"/><path d="M 0 652 H 1920 V 700 H 0 Z" fill="#46405A"/><path d="M 420 656 H 1500 L 1640 700 H 280 Z" fill="#8D7F78"/><path d="M 0 652 H 420 M 1500 652 H 1920" stroke="${INK}" stroke-width="8"/>` +
      ka({ cx: 1080, base: 650, w: 620, expr: 'worried' }) + bat(200, 190, 1) + bat(1770, 240, 1.1),
    // 4 大特写：铃铛小声地响
    () => {
      const k = { cx: 760, base: 780, w: 1420, expr: 'worried' }, b = S.at('kache', k, 'bell');
      return S.land('morning', 560, { sunAt: [130, 130], r: 60, hills: 0 }) + range(540, '#C3DADF', [[300, 360, 300], [820, 380, 240]]) + S.farPine(60, 540, 1.2, 'morning') + `<path d="M -20 590 H 1940 V 720 H -20 Z" fill="${GRASS}"/>` + `<path d="M 1330 720 V 300 Q 1360 60 1560 -20 H 1940 V 720 Z" fill="#B7B1A6" stroke="${INK}" stroke-width="10"/><path d="M 1440 720 V 340 Q 1460 120 1640 -20 H 1940 V 720 Z" fill="#35303F" stroke="${INK}" stroke-width="10"/><path d="M 1560 720 V 380 Q 1590 200 1760 100 L 1940 60 V 720 Z" fill="#242030"/><path d="M 1700 720 V 440 Q 1730 320 1940 260 V 720 Z" fill="#17141F"/><path d="M 1336 420 L 1436 430 M 1352 230 L 1450 259 M 1430 90 L 1504 140 M 1332 600 H 1438" stroke="${INK}" stroke-width="6"/>` + bat(1780, 40, 1.4) +
        A('kache', k) + S.sfx('叮铃铃……', b.x - 440, b.y - 20, 84, -6) + `<path d="M ${b.x + 60} ${b.y - 24} q 18 24 0 48 M ${b.x - 60} ${b.y - 24} q -18 24 0 48" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>` + S.sweat(b.x + 210, b.y + 20, 3) + S.sweat(b.x + 270, b.y + 110, 2.2);
    },
    // 5 挖掘机站在黑黑的洞口前，举起手臂
    () => S.land('morning', 520, { sunAt: [500, 130], r: 60, hills: 0 }) + range(500, '#BBD5DA', [[200, 340, 260], [680, 300, 180]]) + S.puff(230, 110, 0.9, 'morning') + S.farPine(120, 500, 1, 'morning') + mount(640, 2700, -160, 560) + S.farPine(1010, 330, 1, 'morning') + `<path d="M -20 556 H 1940 V 720 H -20 Z" fill="${GRASS}" stroke="${INK}" stroke-width="8"/>` + mouth(1510, 660, 530, 560, { deep: false, rim: 50 }) + `<path d="M -20 610 H 1160 Q 1200 600 1220 564 H 1800 Q 1800 640 1700 690 H -20 Z" fill="${PATH}"/>` +
      ka({ cx: 400, base: 660, w: 520, expr: 'worried' }) + wa({ cx: 1290, base: 664, w: 900, flip: true }, UP) + S.heart(720, 270, 1.8) + fl(60, 698, 0.6, 1) + fl(860, 700, 0.55, 0),
    // 6 近景：黑黑的山洞里，一个人往前开
    () => {
      const o = { cx: 960, base: 640, w: 1000, expr: 'worried' }, h = S.at('anan', o, 'hat');
      return cave('dark', 590, 1920, 1.1) + `<defs><radialGradient id="glow" gradientUnits="userSpaceOnUse" cx="860" cy="420" r="900"><stop offset="0" stop-color="#8A80B0" stop-opacity=".5"/><stop offset=".45" stop-color="#2A2540" stop-opacity=".15"/><stop offset="1" stop-color="#0C0A16" stop-opacity=".75"/></radialGradient></defs><rect width="1920" height="700" fill="url(#glow)"/>` + bat(200, 92, 1) + bat(1600, 158, 1.2, true) + bat(1740, 92, 0.9, true) +
        wa(o, { elbow: [452, 92], wrist: [540, 190], rot: 20 }) + `<g stroke="#CFC8E6" stroke-width="9" stroke-linecap="round" opacity=".8"><path d="M 330 430 H 470 M 300 474 H 450 M 330 518 H 470"/></g>` + S.sweat(h.x + 210, h.y + 6, 3) + S.sweat(h.x + 168, h.y + 92, 2.2) + S.sweat(h.x - 190, h.y + 40, 2.4);
    },
    // 7 灯亮了
    () => {
      const o = { cx: 330, base: 620, w: 600 }, d = cone(o, 1960, -120, 800);
      return cave('dark', 570) + bat(470, 86, 0.9, true) + `<defs><clipPath id="ray"><path d="${d}"/></clipPath></defs><g clip-path="url(#ray)">${cave('lit', 570)}${[[1580, 230, 0.8], [1680, 350, 1.2], [1800, 230, 0.7]].map(a => spark(...a)).join('')}</g><path d="${d}" fill="#FFF3B0" opacity=".38"/>` +
        xiao(o) + lamp(o) + wa({ cx: 1330, base: 624, w: 580 }, UP) + S.rock(1780, 640, 1);
    },
    // 8 趴在地上看：四块小石头，四颗小水滴
    () => {
      const o = { cx: 270, base: 470, w: 440 };
      const st = [[930, 670, 1.45], [1210, 610, 1.1], [1480, 676, 1.6], [1770, 620, 1.2]], dr = [[980, 128, 210], [1290, 176, 262], [1600, 150, 226], [1880, 190, 270]];
      return cave('lit', 430) + `<path d="${cone(o, 1960, -60, 760)}" fill="#FFF3B0" opacity=".4"/>` + xiao(o) + lamp(o) + wa({ cx: 720, base: 474, w: 420, expr: 'surprised' }, DRIVE) +
        st.map(([x, y, s]) => S.shadow(x, y + 4, 130 * s) + S.rock(x, y, s)).join('') + dr.map(([x, , y], i) => { const X = Math.min(x, 1868); return S.drop(X, y, 3) + (i < 3 ? spark(X + 62, y - 26, 0.9) : '') + spark(X - 58, y + 34, 0.65); }).join('');
    },
    // 9 三格：回声一次比一次小
    () => S.panels([
      (w, h) => { const a = { cx: 350, base: 590, w: 700 }, d = S.digger(a, { elbow: [450, 84], wrist: [505, 232], rot: 0 }); return cave('lit', 540, w, 0.8, 100) + sh(a, -107, 340) + d.svg + `<g stroke="${INK}" stroke-width="9" stroke-linecap="round"><path d="M 690 560 L 730 530 M 700 596 H 750 M 520 612 L 500 640 M 610 616 V 650 M 690 616 L 716 644"/></g>` + S.sfx('咚！', 690, 250, 170, -6).replace('咚！', '咚'); },
      (w, h) => cave('lit', 540, w, 0.8, 760) + `<rect width="${w}" height="${h}" fill="#3B2A3E" opacity=".28"/>` + waves(-60, 380, [170, 250, 330]) + S.sfx('咚', 390, 400, 112, 5) + S.rock(150, 580, 0.9),
      (w, h) => cave('lit', 540, w, 0.8, 1380) + `<rect width="${w}" height="${h}" fill="#2E2338" opacity=".52"/>` + waves(-80, 400, [150, 220], '#D9CDE0') + bat(230, 118, 1.1, true) + S.sfx('咚', 260, 420, 66, -4)
    ], { widths: [1.55, 1.05, 0.8] }),
    // 10 把大山切开来看：大家都在山洞里
    () => {
      const l = { cx: 380, base: 560, w: 380 }, p = { cx: 1500, base: 562, w: 440, flip: true }, b = S.at('kache', l, 'bell'), id = 'cut';
      const hole = 'M 130 556 V 400 Q 180 320 330 310 Q 700 280 1000 306 Q 1400 276 1700 320 Q 1800 350 1810 420 V 556 Z';
      return S.land('noon', 560, { sunAt: [170, 100], r: 50, hills: 0 }) + range(540, '#BBDDE6', [[60, 260, 200], [1880, 240, 240]]) + S.puff(420, 80, 0.7) + `<rect y="530" width="1920" height="180" fill="${GRASS}"/>` +
        `<defs><clipPath id="hill"><path d="M 60 720 V 556 Q 130 200 520 110 Q 940 -10 1380 70 Q 1780 160 1850 556 V 720 Z"/></clipPath></defs><g clip-path="url(#hill)">` + S.soil(0, 0, 1920, 700) + `<path d="M 60 556 Q 130 200 520 110 Q 940 -10 1380 70 Q 1780 160 1850 556" fill="none" stroke="#7DBB62" stroke-width="80"/></g><path d="M 60 720 V 556 Q 130 200 520 110 Q 940 -10 1380 70 Q 1780 160 1850 556 V 720" fill="none" stroke="${INK}" stroke-width="8"/>` + [[640, 78, 0.8], [1240, 46, 0.7], [1560, 122, 0.7]].map(([x, y, s]) => S.farPine(x, y + 8, s)).join('') +
        `<path d="${hole}" fill="#CFA978"/><path d="M 560 556 Q 700 430 860 556 Z M 1180 556 Q 1300 470 1400 556 Z" fill="#B58E62"/><path d="${hole}" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>` + S.soil(0, 590, 1920, 110) + `<path d="M -20 556 H 1940 V 598 H -20 Z" fill="${PATH}"/><path d="M -20 556 H 1940" stroke="${INK}" stroke-width="8"/>` +
        `<defs><clipPath id="cave10"><path d="${hole}"/></clipPath></defs><path d="${cone(p, 120, 250, 590)}" fill="#FFF3B0" opacity=".45" clip-path="url(#cave10)"/>` + ka({ ...l, base: 572 }) + wa({ cx: 1080, base: 574, w: 390, flip: true }, DRIVE) + xiao({ ...p, base: 574 }) + lamp({ ...p, base: 574 }) +
        S.sfx('叮铃铃！', 690, 440, 92, -6) + S.sfx('叮铃铃', 760, 210, 70, -4, '#7A6455') + S.sfx('叮铃铃', 1230, 190, 50, 5, '#9A8270');
    },
    // 11 出来啦：好大一片花
    () => S.land('noon', 300, { sunAt: [1300, 66], r: 48, hills: 0.7 }) + S.puff(960, 90, 0.9) + S.puff(1720, 130, 0.7) + `<rect y="270" width="1920" height="440" fill="#8FCB66"/>` + dots(300, 350, 70, 5, 8) + mount(-560, 560, 20, 372) + S.farPine(60, 180, 0.9) + mouth(300, 230, 230, 372, { rim: 28 }) +
      `<path d="M 188 376 H 412 Q 440 402 560 402 H 1940 V 466 H 470 Q 250 460 188 376 Z" fill="${PATH}"/>` + ka({ cx: 650, base: 440, w: 310 }) + xiao({ cx: 1050, base: 440, w: 410 }) + wa({ cx: 1540, base: 442, w: 420 }, UP) +
      dots(486, 560, 44, 10, 17) + [[90, 640, 0.75], [260, 610, 0.7], [470, 640, 0.8], [690, 612, 0.7], [900, 640, 0.8], [1130, 612, 0.72], [1350, 640, 0.8], [1560, 612, 0.72], [1800, 640, 0.8]].map(([x, y, s], i) => fl(x, y, s, i + 1)).join('') + [[170, 1.25], [580, 1.35], [1010, 1.25], [1450, 1.35], [1690, 1.2]].map(([x, s], i) => fl(x, 730, s, i)).join(''),
    // 12 近景：真勇敢！
    () => {
      return S.land('dusk', 470, { sunAt: [1090, 250], r: 120, hills: 0.8 }) + S.puff(300, 70, 0.8, 'dusk') + S.puff(1700, 80, 0.9, 'dusk') + `<rect y="450" width="1920" height="260" fill="#8FAE58"/>` + dots(470, 590, 60, 8, 15) + `<path d="M -20 600 Q 960 580 1940 600 V 720 H -20 Z" fill="${PATH}" opacity=".9"/>` +
        xiao({ cx: 470, base: 664, w: 980 }) + wa({ cx: 1500, base: 664, w: 820, flip: true }, UP) + ka({ cx: 1130, base: 682, w: 500, flip: true }) + S.heart(1040, 130, 2.2) + S.heart(1140, 60, 1.2) + S.heart(1500, 90, 1.4) +
        [40, 330, 620, 1370, 1890].map((x, i) => fl(x, 712, 0.62, i)).join('');
    }
  ];

  // ---------- 书 ----------
  const pic = scenes.map(f => f());
  const book = {
    id: 'shandong', title: '山洞', word: '山洞', cars: ['wajueji', 'kache', 'xiaoche'],
    sub: '{挖}和{校}的故事　新词：山洞',
    cover: {
      label: '早上，一座绿绿的大山，山下有一个大大的黑山洞。{挖:车}举着长手臂在最前面，{校:车}和{卡:车}在后面。',
      scene: pic[0],
      note: '陪读提示：每次读到红色的“山洞”，指一指这两个字，再指一指画面里黑黑的山洞。'
    },
    pages: [
      {
        lines: ['{校:车}带大家去玩，', '前面有一个山洞。'],
        label: '远远的大山里有一条弯弯的路。{校:车}在前面开，{挖}和{卡}跟在后面。前面的山下有一个山洞。',
        scene: pic[1],
        note: '指一指：山洞在哪里？谁在最前面？'
      },
      {
        lines: ['山洞黑黑的，', '山洞长长的。'],
        label: '站在大大的山洞口往里看，里面黑黑的，一圈一圈往里面走，最里面有一个小小的亮点。{挖}看起来小小的，有点吃惊。',
        scene: pic[2],
        note: '山洞里面那个小亮点是什么？（山洞的另一头）'
      },
      {
        lines: ['{卡}停在山洞口，', '不敢进去。'],
        label: '从黑黑的山洞里往外看：外面很亮，{卡:车}停在山洞口，有点担心。{校}在后面等着。',
        scene: pic[3],
        note: '{卡}为什么停下来了？'
      },
      {
        lines: ['叮铃铃……', '{卡}怕山洞。'],
        label: '大特写：{卡}小声摇着铃铛，很害怕，在冒汗，前面就是黑黑的山洞。',
        scene: pic[4],
        note: '小声读“叮铃铃……”，问一问：你怕黑吗？'
      },
      {
        lines: ['{挖}说：“玲玲跟着哥哥，', '我先进山洞！”'],
        label: '{挖:车}站在黑黑的山洞口前面，转过来对着{卡}笑，高高地举起长手臂，很勇敢。{卡}看着{挖}。',
        scene: pic[5],
        note: '安安是哥哥，他怎么照顾妹妹？'
      },
      {
        lines: ['{挖}有一点点怕，', '可是他还是往前开。'],
        label: '山洞里面黑黑的，小蝙蝠挂在上面。{挖:车}在冒汗，有一点点怕，但还在往前开。',
        scene: pic[6],
        note: '{挖}怕，可是停下来了吗？'
      },
      {
        lines: ['{校}打开大灯，', '山洞亮起来了。'],
        label: '{校:车}打开大灯，一道亮光照进黑黑的山洞，照到的地方都变亮了，{挖}开心地举起手臂。',
        scene: pic[7],
        note: '指一指{校}的大灯，灯光照到了哪里？'
      },
      {
        lines: ['山洞里有小石头，', '还有一闪一闪的小水滴。'],
        label: '亮亮的山洞里，地上有四块小石头，山洞顶上挂着四颗一闪一闪的小水滴。{挖}看得很吃惊。',
        scene: pic[8],
        note: '数一数：有几块小石头？几颗小水滴？'
      },
      {
        lines: ['咚，咚，咚，', '山洞里有回声！'],
        label: '三格：{挖}用铲斗敲一敲地，“咚”！声音往山洞里面跑，越来越小，“咚……咚……”，吵醒了小蝙蝠。',
        scene: pic[9],
        note: '一起学回声：大声说“咚”，再小声说“咚”，再更小声。'
      },
      {
        lines: ['{卡}也进来了，叮铃铃，', '山洞也说叮铃铃！'],
        label: '把大山切开来看：{卡}开进了山洞，开心地摇铃。{挖}和{校}在里面回头看，{校}的灯照着{卡}。山洞里传来小小的“叮铃铃”。',
        scene: pic[10],
        note: '先大声“叮铃铃”，再小声学山洞说“叮铃铃”。'
      },
      {
        lines: ['出山洞啦！', '外面有一大片花。'],
        label: '大家从山洞里开出来，{挖}在最前面，外面是一大片开心的花，红花、黄花、紫花。',
        scene: pic[11],
        note: '花是什么颜色的？找一找红花、黄花、紫花。'
      },
      {
        lines: ['{校}笑了：', '“安安是勇敢的哥哥。”'],
        label: '傍晚的花地里，{校:车}笑着对{挖}说话，{挖}开心地举起手臂，{卡}在旁边，大家头上有爱心。',
        scene: pic[12],
        note: '{挖}哪里勇敢？请孩子说一说。'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“山洞”？',
      note: '答案：正文里一共 11 个“山洞”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${mount(14, 606, 110, 560)}
        <path d="M 10 560 H 610" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
        ${mouth(300, 240, 280, 560, { deep: true })}
      </svg>`
    }
  };
  Book.define(book);
})();

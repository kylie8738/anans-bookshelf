/* 《洗车》 可定制书架 9 · 新词：洗车  (docs/十个新故事.md)  新画风 2026-12
   用到的车：挖掘机、小卡车、火车、警车、校车、消防车
   地图：一个有彩色房子的小镇。消防站在左边，消防车从左边来；泥坑和两个孩子在右边。早上雨停 → 中午洗车 → 傍晚彩虹。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320', WATER = '#7FC4EE', WATER_HI = '#D4EEFB', MUD = '#8A5A33', MUD_LIGHT = '#A9774A';
  const put = (key, o) => ({ o, svg: A(key, o), at: (p) => S.at(key, o, p) });

  // ---------- the town: a row of coloured houses far away, no ink ----------
  const WALLS = {
    morning: ['#F3C9B4', '#F6E0B0', '#BFD9CF', '#EBC7CF', '#C9D3E8', '#F5D2A6'],
    noon: ['#F2B8A0', '#F7DC98', '#A9D6C6', '#EDB6C2', '#B7C9EA', '#F6C88E'],
    dusk: ['#B97C7E', '#C79A72', '#8C8A93', '#A96F8A', '#87799F', '#C58B66']
  };
  const ROOFS = { morning: ['#C98A78', '#8FA6B8', '#B98F6C'], noon: ['#D8694F', '#6D93B8', '#B5784A'], dusk: ['#85505F', '#5F5A80', '#7F5650'] };
  const GLASS = { morning: '#E8F3F6', noon: '#EAF7FB', dusk: '#FFDF8A' };
  function town(x0, x1, base, time = 'noon', s = 1) {
    let out = '', x = x0, i = 0;
    while (x < x1) {
      const w = (104 + (i * 53) % 60) * s, h = (120 + (i * 71) % 95) * s, wall = WALLS[time][i % 6], roof = ROOFS[time][i % 3], top = base - h, win = 24 * s;
      out += `<rect x="${x}" y="${top}" width="${w + 1}" height="${h}" fill="${wall}"/>` +
        (i % 3 === 1 ? `<rect x="${x - 5 * s}" y="${top - 12 * s}" width="${w + 10 * s}" height="${16 * s}" fill="${roof}"/>`
          : `<path d="M ${x - 8 * s} ${top + 2} L ${x + w / 2} ${top - 58 * s} L ${x + w + 8 * s} ${top + 2} Z" fill="${roof}"/>`);
      for (let r = 0; r * 52 * s + 60 * s < h; r++) for (const k of [0.28, 0.72]) out += `<rect x="${x + w * k - win / 2}" y="${top + 20 * s + r * 52 * s}" width="${win}" height="${30 * s}" rx="${3 * s}" fill="${GLASS[time]}"/>`;
      x += w; i++;
    }
    return out;
  }
  // {消}'s home: the fire station
  const station = (x, base, s = 1) => `<g transform="translate(${x} ${base}) scale(${s})"><rect x="150" y="-330" width="74" height="332" fill="#D98A78"/><path d="M 138 -328 L 187 -384 L 236 -328 Z" fill="#A85A50"/><rect x="172" y="-300" width="30" height="42" rx="15" fill="#F4E6D8"/>` +
    `<rect x="-150" y="-190" width="306" height="192" fill="#E79C88"/><rect x="-162" y="-204" width="330" height="22" fill="#A85A50"/><path d="M -112 2 V -100 Q -112 -140 -72 -140 H 62 Q 102 -140 102 -100 V 2 Z" fill="#F7EBDD"/><path d="M -112 -96 H 102 M -112 -62 H 102 M -112 -28 H 102" stroke="#DCC4B2" stroke-width="7"/></g>`;
  const lamp = (x, base, s = 1) => `<g transform="translate(${x} ${base}) scale(${s})" fill="#7E8C93"><rect x="-6" y="-210" width="12" height="212"/><rect x="-14" y="-8" width="28" height="12" rx="4"/><path d="M -22 -210 L -14 -254 H 14 L 22 -210 Z" fill="#FFF0B5"/><path d="M -20 -254 H 20 L 0 -276 Z"/></g>`;

  // ---------- mud, water, foam ----------
  // a soft wavy blob; wob = how wavy
  function blob(cx, cy, rx, ry, wob = 0.12, n = 14, seed = 0) {
    const flat = ry < rx * 0.4;
    const P = flat
      ? (() => { // a flat puddle: straight-ish long sides with round ends, sides gently wavy
        const e = ry * 1.5, L = rx - e, m = Math.max(5, Math.round(rx / 60)), out = [], w = (i) => ry * (1 + wob * (i % 2 ? -0.9 : 0.9) * (0.6 + ((i * 37 + seed * 13) % 10) / 20));
        for (let i = 0; i <= m; i++) out.push([cx + L - 2 * L * i / m, cy + w(i)]);
        [120, 150, 180, 210, 240].forEach(d => out.push([cx - L + Math.cos(d * Math.PI / 180) * e, cy + Math.sin(d * Math.PI / 180) * ry]));
        for (let i = 0; i <= m; i++) out.push([cx - L + 2 * L * i / m, cy - w(i + 1)]);
        [-60, -30, 0, 30, 60].forEach(d => out.push([cx + L + Math.cos(d * Math.PI / 180) * e, cy + Math.sin(d * Math.PI / 180) * ry]));
        return out; })()
      : Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, k = 1 + wob * (i % 2 ? -1 : 1) * (0.55 + ((i * 37 + seed * 13) % 10) / 22); return [cx + Math.cos(a) * rx * k, cy + Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 1 * ry * k]; });
    const mid = (a, b) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
    return `M ${mid(P[P.length - 1], P[0])} ` + P.map((p, i) => `Q ${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mid(p, P[(i + 1) % P.length])}`).join(' ') + ' Z';
  }
  const pool = (cx, cy, rx, ry, seed = 0, c = [MUD, MUD_LIGHT]) =>
    `<path d="${blob(cx, cy, rx, ry, 0.13, 16, seed)}" fill="${c[0]}" stroke="${INK}" stroke-width="8"/>` +
    `<path d="${blob(cx - rx * 0.12, cy - ry * 0.12, rx * 0.72, ry * 0.6, 0.1, 14, seed + 3)}" fill="${c[1]}" opacity=".55"/>` +
    `<path d="M ${cx - rx * 0.6} ${cy + ry * 0.35} q ${rx * 0.12} ${-ry * 0.12} ${rx * 0.24} 0 t ${rx * 0.24} 0 M ${cx + rx * 0.2} ${cy - ry * 0.4} q ${rx * 0.1} ${-ry * 0.1} ${rx * 0.2} 0" fill="none" stroke="#FFFFFF" opacity=".55" stroke-width="7" stroke-linecap="round"/>`;
  const wetPool = (cx, cy, rx, ry, seed = 0) => pool(cx, cy, rx, ry, seed, [WATER, WATER_HI]);
  const bead = (x, y, s, rot, fill) => `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M 0 -25 C 5 -10 15 -3 15 8 A 15 15 0 0 1 -15 8 C -15 -3 -5 -10 0 -25 Z" fill="${fill}" stroke="${INK}" stroke-width="${5 / Math.min(1.4, s)}" stroke-linejoin="round"/>`;
  // drops flying out of (x, y) in a fan; r = how far
  const fan = (x, y, r, s = 1, fill = WATER, n = 7, from = -170, to = -10) => Array.from({ length: n }, (_, i) => {
    const a = from + (to - from) * i / (n - 1), t = a * Math.PI / 180, q = r * (0.8 + ((i * 7) % 5) / 9);
    return bead(x + Math.cos(t) * q, y + Math.sin(t) * q, s * (0.8 + (i % 3) * 0.22), a - 90, fill);
  }).join('');
  const mudSpot = (x, y, r = 18) =>
    `<path d="M ${x - r} ${y} q ${r * 0.3} ${-r * 1.1} ${r} ${-r * 0.8} q ${r * 0.9} ${-r * 0.2} ${r} ${r * 0.7} q ${-r * 0.1} ${r * 0.9} ${-r} ${r * 0.8} q ${-r * 0.9} ${r * 0.1} ${-r} ${-r * 0.7} Z" fill="${MUD}" stroke="${INK}" stroke-width="4"/>`;
  // more mud, in the car's own 600 x 340 canvas (never on the face or the name)
  const SPOTS = {
    wajueji: [[236, 62, 17], [292, 54, 12], [204, 124, 15], [322, 134, 13], [150, 184, 11], [392, 122, 13], [464, 134, 12], [522, 236, 15]],
    kache: [[430, 126, 15], [350, 150, 12], [130, 188, 15], [262, 184, 12], [464, 176, 11], [98, 240, 13]],
    xiaofangche: [[132, 158, 17], [322, 160, 15], [470, 122, 15], [382, 150, 12], [222, 252, 17], [370, 244, 15]]
  };
  const spots = (key, flip) => SPOTS[key].map(([x, y, r]) => mudSpot(flip ? 600 - x : x, y, r)).join('');
  const muddy = (key, o) => put(key, Object.assign({ mud: true, front: spots(key, o.flip) }, o));

  const quad = (p, c, q) => (t) => [(1 - t) ** 2 * p.x + 2 * t * (1 - t) * c.x + t * t * q.x, (1 - t) ** 2 * p.y + 2 * t * (1 - t) * c.y + t * t * q.y];
  const cubic = (p, c, d, q) => (t) => ['x', 'y'].map(k => (1 - t) ** 3 * p[k] + 3 * t * (1 - t) ** 2 * c[k] + 3 * t * t * (1 - t) * d[k] + t ** 3 * q[k]);
  // water shooting along the curve f, w0 wide at the hose and w1 wide at the end
  function jet(f, w0, w1, { t0 = 0, t1 = 1, ink = true } = {}) {
    const n = 44, L = [], R = [], M = [[], []];
    for (let i = 0; i <= n; i++) {
      const t = t0 + (t1 - t0) * i / n, a = f(Math.max(0, t - 0.01)), b = f(Math.min(1, t + 0.01)), p = f(t), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, w = (w0 + (w1 - w0) * t) / 2, at = (o) => `${(p[0] + nx * o).toFixed(1)} ${(p[1] + ny * o).toFixed(1)}`;
      L.push(at(w)); R.unshift(at(-w)); M[0].push(at(w * 0.35)); M[1].push(at(-w * 0.4));
    }
    const d = 'M ' + L.join(' L ') + ' L ' + R.join(' L ') + ' Z', mw = (w0 + w1) / 2;
    return (ink ? `<path d="${d}" fill="none" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/>` : '') + `<path d="${d}" fill="${WATER}"/>` +
      `<path d="M ${M[0].join(' L ')}" fill="none" stroke="${WATER_HI}" stroke-width="${mw * 0.16}" stroke-linecap="round" stroke-dasharray="110 60"/><path d="M ${M[1].join(' L ')}" fill="none" stroke="#FFFFFF" stroke-width="${mw * 0.1}" stroke-linecap="round" stroke-dasharray="70 90"/>`;
  }
  // the end of the hose under {消}'s face: grey pipe with a yellow ring. dir 1 = points right
  const nozzle = (p, s, dir = 1, rot = 0) => `<g transform="translate(${p.x} ${p.y}) rotate(${rot}) scale(${dir * s} ${s})"><rect x="-10" y="-15" width="34" height="30" rx="6" fill="#9A958E" stroke="${INK}" stroke-width="7"/><rect x="20" y="-21" width="16" height="42" rx="6" fill="#F2C230" stroke="${INK}" stroke-width="7"/></g>`;
  // where the water hits: a white-blue crown
  const burst = (x, y, r, seed = 0) => `<path d="${blob(x, y, r, r * 0.62, 0.3, 18, seed)}" fill="${WATER}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="${blob(x, y, r * 0.62, r * 0.36, 0.24, 14, seed)}" fill="#F4FBFE"/>`;
  // foam: one outline round all the balls
  const suds = (list) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 4}" fill="${INK}"/>`).join('') + list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 3}" fill="#FFFFFF"/>`).join('') +
    list.map(([x, y, r]) => `<path d="M ${x + r * 0.62} ${y + r * 0.15} Q ${x + r * 0.5} ${y + r * 0.62} ${x} ${y + r * 0.66}" fill="none" stroke="#CFE6F2" stroke-width="${Math.max(4, r * 0.14)}" stroke-linecap="round"/>`).join('');
  const cap = (x, y, s = 1) => suds([[-36, 6, 22], [34, 8, 20], [0, 0, 28], [-16, -24, 19], [18, -26, 18]].map(([a, b, r]) => [x + a * s, y + b * s, r * s]));
  const foam = cap; // the word card's picture uses this name
  const bubble = (x, y, r = 22, o = 1) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#E2F4FC" opacity="${o}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="5"/>` +
    `<path d="M ${x + r * 0.7} ${y + r * 0.1} A ${r * 0.72} ${r * 0.72} 0 0 1 ${x - r * 0.1} ${y + r * 0.7}" fill="none" stroke="#F7A8C8" stroke-width="${Math.max(3, r * 0.11)}" stroke-linecap="round"/>` +
    `<path d="M ${x - r * 0.68} ${y - r * 0.05} Q ${x - r * 0.62} ${y - r * 0.6} ${x - r * 0.08} ${y - r * 0.68}" fill="none" stroke="#FFFFFF" stroke-width="${Math.max(4, r * 0.18)}" stroke-linecap="round"/>`;
  const bubbles = (list) => list.map(([x, y, r]) => bubble(x, y, r, 0.5)).join('');
  const sparkle = (x, y, s = 1) =>
    `<path d="M ${x} ${y - 30 * s} Q ${x + 5 * s} ${y - 5 * s} ${x + 30 * s} ${y} Q ${x + 5 * s} ${y + 5 * s} ${x} ${y + 30 * s} Q ${x - 5 * s} ${y + 5 * s} ${x - 30 * s} ${y} Q ${x - 5 * s} ${y - 5 * s} ${x} ${y - 30 * s} Z" fill="#FFF3B0" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  const rainbow = (cx, cy, r, bw = 26) => `<g fill="none" opacity=".85">` + ['#EE5B4F', '#FF9A4D', '#F8D24C', '#7FC46A', '#5B9BE0', '#9A7BD0'].map((c, i) =>
    `<path d="M ${cx - r + i * bw} ${cy} A ${r - i * bw} ${r - i * bw} 0 0 1 ${cx + r - i * bw} ${cy}" stroke="${c}" stroke-width="${bw + 1}"/>`).join('') + '</g>';
  // a wide street seen from a little above
  const street = (y, h, time = 'noon') => S.lane(0, 1920, y, h, time) + `<path d="M 0 ${y + h} H 1920" stroke="${INK}" stroke-width="7"/>`;
  // “哗——！” with a long bold stroke (the font's own dash is too thin)
  const longHua = (x, y) => `<g transform="rotate(-8 ${x} ${y})"><path d="M ${x - 72} ${y - 38} H ${x + 100}" stroke="#FFFFFF" stroke-width="30" stroke-linecap="round"/>` + S.sfx('哗', x - 140, y, 110) + S.sfx('！', x + 160, y, 110) + `<path d="M ${x - 72} ${y - 38} H ${x + 100}" stroke="${INK}" stroke-width="14" stroke-linecap="round"/></g>`;
  const line = (d, w = 9) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  // ==================== the pictures ====================
  // cover: a foam bath, bubbles right in front of us
  const cover = () => {
    const yy = put('xiaofangche', { cx: 300, base: 500, w: 520 }), o = yy.at('hoseOut'), h = { x: o.x, y: o.y };
    const d = S.digger({ cx: 1010, base: 650, w: 900, flip: true }, { elbow: [446, 90], wrist: [540, 190], rot: 40 }), top = d.P(262, 14);
    const lo = { cx: 1620, base: 640, w: 560, flip: true, expr: 'happy' }, bed = S.at('kache', lo, 'bed');
    return S.land('noon', 440, { sunAt: [130, 100], r: 56 }) + rainbow(1130, 560, 640, 26) + S.puff(560, 90, 0.8) + S.puff(1780, 300, 0.9) + S.farTree(1840, 440, 1.1) + S.farTree(60, 440, 0.9) +
      `<path d="M -20 482 H 520 Q 640 490 740 590 L 900 700 H -20 Z" fill="#6FB84E" stroke="${INK}" stroke-width="8"/>` + yy.svg +
      A('kache', lo) + cap(bed.x + 50, bed.y - 26, 1.3) + d.svg + jet(quad(h, { x: 800, y: -190 }, top), 24, 84) + nozzle(h, 1, 1, -42) + burst(top.x, top.y - 10, 112, 1) + fan(top.x, top.y, 165, 1.4) +
      suds([[560, 700, 56], [650, 690, 74], [760, 656, 78], [880, 690, 82], [1000, 650, 70], [1110, 684, 80], [1230, 652, 74], [1350, 690, 80], [1460, 660, 74], [1580, 692, 72], [1690, 672, 66], [1800, 650, 84], [1910, 690, 80], [610, 640, 44], [1870, 590, 46]]) +
      bubbles([[370, 150, 46], [1560, 130, 74], [1770, 110, 46], [1420, 330, 40], [1880, 230, 34]]) + cap(d.mouth.x + 6, d.mouth.y - 14, 1);
  };
  const pages = {
    // 1 远景, seen from above: the whole wet street, everything is mud
    1: () => {
      const an = put('wajueji', { cx: 800, base: 520, w: 470 }), ll = put('kache', { cx: 1370, base: 600, w: 360, flip: true }), b = an.at('bucketBottom');
      return S.land('morning', 250, { sunAt: [210, 80], r: 46 }) + S.puff(760, 60, 1.1) + S.puff(1240, 90, 0.8) + S.puff(1700, 50, 1) + town(-30, 1930, 236, 'morning', 0.8) + station(200, 244, 0.6) +
        [[520, 1], [1180, 0.8], [1640, 1.1]].map(([x, s]) => S.farTree(x, 256, s, 'morning')).join('') + lamp(960, 268, 0.6) + lamp(1420, 268, 0.6) +
        street(290, 350, 'morning') + S.tuft(70, 284) + S.tuft(1830, 284) +
        pool(250, 400, 170, 40, 2) + pool(1660, 390, 190, 40, 5) + pool(b.x - 160, 535, 420, 72, 1) + pool(1400, 604, 300, 58, 4) + pool(250, 580, 200, 40, 7) + S.tuft(560, 690, 1.1) + S.tuft(1800, 690, 1) +
        an.svg + ll.svg + fan(b.x + 20, b.y - 4, 90, 1.1, MUD) + fan(1230, 590, 70, 0.9, MUD, 4, -170, -100) + fan(1520, 592, 80, 0.9, MUD, 4, -80, -10) + S.sfx('啪嗒！', 1190, 330, 110, -6);
    },
    // 2 两格: two muddy portraits, nose to nose
    2: () => S.panels([
      (w) => `<rect width="${w}" height="652" fill="#F9DCA0"/><path d="${blob(400, 300, 440, 300, 0.1, 18, 2)}" fill="#FBE9C4"/>` + `<path d="M 0 560 Q 200 520 460 556 T ${w} 550 V 700 H 0 Z" fill="${MUD}" stroke="${INK}" stroke-width="8"/>` +
        muddy('wajueji', { cx: 520, base: 640, w: 940 }).svg + S.sfx('哈哈！', 770, 130, 110, 6) + `<path d="M 0 640 Q 240 600 500 630 T ${w} 612 V 700 H 0 Z" fill="${MUD_LIGHT}" stroke="${INK}" stroke-width="8"/>`,
      (w) => `<rect width="${w}" height="652" fill="#BFE3EE"/><path d="${blob(470, 330, 440, 290, 0.1, 18, 6)}" fill="#DDF2F7"/>` + `<path d="M 0 550 Q 240 590 480 556 T ${w} 560 V 700 H 0 Z" fill="${MUD}" stroke="${INK}" stroke-width="8"/>` +
        muddy('kache', { cx: 462, base: 624, w: 1010, flip: true }).svg + S.sfx('叮铃铃！', 640, 130, 100, 6) + `<path d="M 0 612 Q 240 640 480 616 T ${w} 634 V 700 H 0 Z" fill="${MUD_LIGHT}" stroke="${INK}" stroke-width="8"/>`
    ]),
    // 3 over the shoulder: big school bus in front, two little mud cars down the street
    3: () => {
      const pp = put('xiaoche', { cx: 520, base: 690, w: 1040, expr: 'surprised' });
      return S.land('morning', 330, { sunAt: [150, 90], r: 50 }) + S.puff(900, 80, 1) + town(700, 1940, 312, 'morning', 0.9) + S.farTree(1120, 330, 1.1, 'morning') + S.farTree(1880, 330, 1.2, 'morning') + lamp(1330, 340, 0.75) +
        street(380, 330, 'morning') + pool(1500, 520, 400, 60, 3) +
        muddy('wajueji', { cx: 1370, base: 516, w: 440 }).svg + muddy('kache', { cx: 1740, base: 540, w: 330 }).svg +
        S.shadow(520, 690, 980) + pp.svg + S.sfx('哎呀！', 1130, 200, 120, 8);
    },
    // 4 低镜头: the fire engine bounces through a puddle
    4: () => {
      const o = { cx: 1080, base: 640, w: 1180, rot: -5 }, k = o.w / 600, a = -5 * Math.PI / 180;
      const pt = (x, y) => { const dx = (x - 300) * k, dy = (y - 330) * k; return { x: o.cx + dx * Math.cos(a) - dy * Math.sin(a), y: o.base + dx * Math.sin(a) + dy * Math.cos(a) }; };
      const h = pt(556, 236), s = pt(417, 90);
      return S.land('morning', 560, { sunAt: [130, 90], r: 46 }) + S.puff(1560, 70, 0.9) + town(620, 1940, 540, 'morning', 1.25) + station(230, 548, 1.05) + street(576, 140, 'morning') +
        [-150, -115, -80, -45].map(g => { const q = g * Math.PI / 180; return line(`M ${s.x + 10 + Math.cos(q) * 62} ${s.y + Math.sin(q) * 62} l ${Math.cos(q) * 34} ${Math.sin(q) * 34}`, 10); }).join('') +
        wetPool(860, 676, 520, 30, 2) + A('xiaofangche', o) + nozzle(h, 1.9, 1, -5) +
        fan(560, 672, 150, 1.7, WATER, 6, -175, -95) + fan(1440, 660, 130, 1.5, WATER, 5, -85, -12) + S.motion(420, 470, -5, 3, 150) +
        S.sfx('嘀嘟嘀嘟！', 470, 160, 104, -6);
    },
    // 5 the first big splash
    5: () => {
      const yy = put('xiaofangche', { cx: 370, base: 640, w: 760 }), o = yy.at('hoseOut'), h = { x: o.x, y: o.y };
      const an = muddy('wajueji', { cx: 1440, base: 650, w: 860, flip: true, expr: 'surprised' }), t = an.at('hat'), q = { x: t.x, y: t.y - 6 };
      return S.land('noon', 540, { sunAt: [900, 80], r: 50 }) + station(210, 540, 1.35) + S.puff(1330, 70, 0.9) + [[960, 1.3], [1090, 1], [1840, 1.6]].map(([x, s]) => S.farTree(x, 536, s)).join('') + street(570, 140) + pool(1560, 662, 430, 42, 3) +
        S.shadow(370, 644, 690) + yy.svg + an.svg + jet(quad(h, { x: 1030, y: -190 }, q), 36, 120) + nozzle(h, 1.4, 1, -42) + burst(q.x, q.y - 10, 124, 2) + fan(q.x, q.y, 180, 1.6, WATER, 8, -185, 5) +
        fan(1290, 540, 70, 1, MUD, 3, 160, 230) + fan(1800, 540, 60, 1, MUD, 3, -70, 0) + longHua(620, 190);
    },
    // 6 特写: water pouring over the hat, clean and happy
    6: () => {
      const o = { cx: 960, base: 830, w: 1260, flip: true }, d = S.digger(o, { elbow: [462, 118], wrist: [580, 78], rot: 128 }), t = d.P(262, 22);
      const W2 = (x0, x1, y1) => { const c = `M ${x0} ${t.y} Q ${x1} ${t.y + 6} ${x1} ${y1}`; return [[INK, 60], [WATER, 46]].map(([k, w]) => `<path d="${c}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round"/>`).join('') + `<path d="${c}" fill="none" stroke="${WATER_HI}" stroke-width="9" stroke-linecap="round" stroke-dasharray="60 40"/>`; };
      return S.land('noon', 600, { sunAt: [1740, 110], r: 66 }) + S.puff(1560, 330, 0.9) + town(-30, 1930, 590, 'noon', 1.5) + street(640, 90) +
        d.svg + W2(t.x - 60, t.x - 226, t.y + 250) + W2(t.x + 60, t.x + 390, t.y + 306) + W2(t.x + 40, t.x + 215, t.y + 306) + jet(quad({ x: 330, y: -90 }, { x: 860, y: -130 }, { x: t.x, y: t.y }), 110, 170) + burst(t.x, t.y - 6, 176, 5) +
        fan(t.x, t.y + 10, 280, 2, WATER, 7, -120, 20) + fan(t.x + 420, t.y + 300, 80, 1.3, WATER, 3, -60, 10) + S.sfx('再来！', 270, 590, 130, -8);
    },
    // 7 安静的一页: the long arm is an umbrella for the little one
    7: () => {
      const g = 610, d = S.digger({ cx: 820, base: g, w: 980 }, { elbow: [480, 56], wrist: [628, 40], rot: -62 });
      const ll = muddy('kache', { cx: 1450, base: g + 20, w: 560, flip: true, expr: 'worried' }), bl = ll.at('bell'), yy = put('xiaofangche', { cx: 200, base: 490, w: 340 }), h = yy.at('hoseOut');
      return S.land('noon', 450, { sunAt: null }) + S.puff(1660, 110, 1.1) + S.puff(330, 100, 0.9) + town(900, 1940, 426, 'noon', 0.5) + [[60, 1], [420, 1.2], [1040, 0.8], [1700, 0.8]].map(([x, s]) => S.farTree(x, 424, s)).join('') +
        `<rect y="540" width="1920" height="170" fill="#76BD55"/><path d="M 0 540 H 1920" stroke="${INK}" stroke-width="7"/>` + `<ellipse cx="200" cy="490" rx="170" ry="12" fill="${INK}" opacity=".17"/>` + yy.svg + nozzle(h, 0.7) + S.drop(h.x + 26, h.y + 32, 0.7) + S.drop(h.x + 26, h.y + 70, 0.6) +
        wetPool(680, 632, 330, 28, 4) + pool(1460, 640, 320, 32, 3) + d.svg + ll.svg + S.sweat(bl.x + 120, bl.y + 10, 2.2) + S.sweat(bl.x - 110, bl.y + 70, 2) + S.heart(1660, 250, 2) + S.heart(1745, 180, 1.1);
    },
    // 8 天空: small cars far down, eight big bubbles
    8: () => {
      const yy = put('xiaofangche', { cx: 270, base: 664, w: 420 }), h = yy.at('hoseOut'), an = put('wajueji', { cx: 960, base: 664, w: 400, flip: true }), ll = put('kache', { cx: 1450, base: 670, w: 330, flip: true });
      const a = an.at('hat'), k = ll.at('bed'), f = quad(h, { x: 720, y: 180 }, { x: a.x - 6, y: a.y - 10 });
      return S.land('noon', 640, { sunAt: [1740, 90], r: 56 }) + S.puff(240, 250, 1.1) + S.puff(1130, 60, 0.8) + S.puff(1230, 380, 0.8) + town(-30, 1930, 626, 'noon', 0.62) + street(630, 80) + wetPool(1180, 676, 560, 18, 3) +
        yy.svg + an.svg + ll.svg + jet(f, 18, 60) + nozzle(h, 0.8, 1, -45) + burst(a.x - 4, a.y - 14, 58, 2) + fan(a.x, a.y - 14, 82, 0.9, WATER, 6) + cap(a.x, a.y + 26, 0.9) + cap(k.x, k.y - 16, 0.85) + cap(an.at('bucket').x, an.at('bucket').y - 26, 0.7) +
        suds([[760, 684, 26], [810, 676, 32], [870, 688, 30], [1090, 684, 28], [1140, 676, 34], [1200, 688, 30], [1270, 680, 28], [1620, 682, 30], [1670, 690, 28]]) +
        bubbles([[520, 120, 78], [760, 260, 50], [930, 110, 60], [1130, 240, 88], [1400, 120, 56], [1580, 300, 72], [1330, 400, 36], [1790, 430, 48]]) + S.sfx('哗哗哗！', 330, 420, 100, -8);
    },
    // 9 调皮: the water loops the loop on its way to the school bus
    9: () => {
      const pp = put('xiaoche', { cx: 390, base: 600, w: 640, expr: 'surprised' }), r = pp.at('roofLights'), yy = put('xiaofangche', { cx: 1510, base: 660, w: 660, flip: true, rot: 3 });
      const o = yy.at('hoseOut'), h = { x: o.x - 4, y: o.y - 16 }, q = { x: r.x + 60, y: r.y + 4 }, f = cubic(h, { x: 60, y: -40 }, { x: 2000, y: -90 }, q);
      return S.land('noon', 440, { sunAt: [1780, 150], r: 56 }) + town(-30, 1930, 424, 'noon', 0.7) + S.farTree(1010, 440, 0.9) + S.farTree(1840, 440, 1) + street(480, 230) +
        A('wajueji', { cx: 830, base: 516, w: 270 }) + A('kache', { cx: 1000, base: 546, w: 200 }) + S.shadow(390, 602, 600) + pp.svg +
        S.shadow(1510, 664, 620) + yy.svg + jet(f, 32, 62, { t0: 0, t1: 0.52 }) + jet(f, 32, 62, { t0: 0.48, t1: 1 }) + jet(f, 32, 62, { t0: 0.46, t1: 0.54, ink: false }) + nozzle(h, 1.2, -1, 40) +
        burst(q.x, q.y, 104, 3) + fan(q.x, q.y, 150, 1.4, WATER, 7) + line('M 1780 690 Q 1890 640 1850 560 M 1845 690 Q 1925 650 1905 590', 10) + S.sfx('嘿嘿！', 1700, 330, 110, 6);
    },
    // 10 特写: now the fire engine is the muddy one
    10: () => {
      const yy = muddy('xiaofangche', { cx: 1250, base: 690, w: 1220, flip: true, expr: 'surprised' }), pp = put('xiaoche', { cx: 300, base: 520, w: 500 }), r = pp.at('roofLights');
      return S.land('noon', 400, { sunAt: [1790, 110], r: 56 }) + S.puff(900, 90, 1) + town(-30, 1930, 384, 'noon', 0.9) + lamp(660, 400, 0.8) + street(440, 280) + `<ellipse cx="300" cy="522" rx="240" ry="14" fill="${INK}" opacity=".17"/>` +
        pp.svg + S.drop(r.x - 150, r.y + 60, 1.2) + S.drop(r.x + 40, r.y - 30, 1.1, 10) + S.drop(r.x + 230, r.y + 20, 1.1, -10) + S.sfx('哈哈！', 330, 190, 120, -6) +
        pool(1240, 680, 640, 50, 4) + yy.svg + `<path d="${blob(1100, 706, 560, 34, 0.12, 18, 8)}" fill="${MUD_LIGHT}" stroke="${INK}" stroke-width="8"/>` + fan(600, 650, 110, 1.6, MUD, 5, -190, -60) + fan(1770, 640, 100, 1.4, MUD, 4, -80, 10);
    },
    // 11 大喷泉: water for everyone, six cars around it
    11: () => {
      const yy = put('xiaofangche', { cx: 800, base: 664, w: 460 }), h = yy.at('hoseOut'), X = h.x + 16, T = 40;
      const arc = (x, y, w) => jet(cubic({ x: X, y: T + 40 }, { x: X + (x - X) * 0.2, y: T - 60 }, { x: X + (x - X) * 0.95, y: T - 30 }, { x, y }), 50, w) + fan(x, y + 10, 34, 0.9, WATER, 4, 20, 160);
      return S.land('dusk', 270, { sunAt: [1700, 150], r: 60 }) + town(-30, 1930, 256, 'dusk', 0.75) + S.farTree(1240, 270, 0.9, 'dusk') + street(300, 420, 'dusk') + wetPool(1000, 640, 860, 60, 3) + wetPool(560, 420, 380, 22, 6) +
        A('huoche', { cx: 240, base: 410, w: 430 }) + A('jingche', { cx: 690, base: 410, w: 340 }) + S.motion(60, 360, 0, 2, 50) +
        arc(1730, 438, 14) + arc(1290, 500, 14) + arc(675, 208, 14) + arc(130, 184, 14) + jet((t) => [X, h.y - 10 + (T + 20 - h.y) * t], 26, 56) + burst(X, T + 24, 92, 2) +
        A('wajueji', { cx: 350, base: 664, w: 470 }) + A('kache', { cx: 1240, base: 664, w: 360, flip: true }) + A('xiaoche', { cx: 1660, base: 664, w: 450, flip: true }) + yy.svg + nozzle({ x: X, y: h.y + 4 }, 1, 1, -90) +
        [[840, 250], [1120, 300], [1220, 380], [1380, 420], [1500, 400], [1640, 360], [1780, 480], [470, 250], [60, 220], [930, 170], [1110, 170]].map(([x, y], i) => S.drop(x, y, 1 + (i % 3) * 0.2)).join('') +
        bubbles([[1300, 200, 34], [1590, 230, 24], [1840, 270, 30]]);
    },
    // 12 全家福 under the rainbow, evening light on the wet street
    12: () => {
      return S.land('dusk', 440, { sunAt: [1690, 250], r: 80 }) + rainbow(960, 480, 470, 30) + S.puff(250, 90, 0.9, 'dusk') + S.puff(1420, 60, 0.7, 'dusk') + town(-30, 500, 424, 'dusk', 0.8) + town(1420, 1940, 424, 'dusk', 0.8) + street(450, 270, 'dusk') +
        S.shadow(240, 500, 380) + S.shadow(660, 500, 360) + S.shadow(1295, 500, 420) + S.shadow(1700, 500, 400) +
        A('huoche', { cx: 240, base: 500, w: 450 }) + A('jingche', { cx: 650, base: 500, w: 380 }) + A('xiaoche', { cx: 1295, base: 500, w: 470, flip: true }) + A('xiaofangche', { cx: 1700, base: 500, w: 440, flip: true }) +
        S.shadow(850, 662, 330) + S.shadow(1450, 670, 340) +
        A('wajueji', { cx: 925, base: 660, w: 560 }) + A('kache', { cx: 1450, base: 668, w: 420, flip: true }) +
        sparkle(70, 300, 1.2) + sparkle(440, 330, 1) + sparkle(560, 560, 1.1) + sparkle(880, 320, 1.2) + sparkle(1090, 270, 0.9) + sparkle(1720, 570, 1.2) + sparkle(1500, 230, 1) + sparkle(1870, 330, 1.3) + S.heart(970, 245, 1.8) + line('M 380 650 h 90 M 1740 660 h 110 M 90 560 h 70', 6).replace(INK, '#F6D9C4');
    }
  };

  const book = {
    id: 'xiche',
    title: '洗车', word: '洗车', cars: ['wajueji', 'kache', 'huoche', 'jingche', 'xiaoche', 'xiaofangche'], sub: '{挖}和{消}的故事　新词：洗车',
    cover: {
      label: '泡泡浴：红色的{消:车}用水管喷出一大道水，浇在{挖:车}的安全帽上。{挖}和{卡:车}泡在白白的泡沫里，大泡泡飞起来。',
      scene: cover(),
      note: '陪读提示：每次读到红色的“洗车”，用手做冲水的样子，“哗——”一下。'
    },
    pages: [
      {
        lines: ['下过雨，路上都是泥巴，', '{挖}和{卡}玩泥巴。'],
        label: '雨停了，早上的小镇，路上一大片一大片都是泥巴。{挖}用铲斗拍泥巴，{卡}在泥坑里开，泥点飞起来。',
        scene: pages[1](),
        note: '问一问：下过雨，地上有什么？'
      },
      {
        lines: ['{挖}变成了泥巴车，', '{卡}也变成了泥巴车。'],
        label: '两张大大的泥巴脸：左边是{挖}，右边是{卡}，连安全帽和车顶上也有泥点，两个都笑哈哈。',
        scene: pages[2](),
        note: '指一指：泥巴在哪里？{挖}身上，{卡}身上。'
      },
      {
        lines: ['{校}说：“哎呀，', '要洗车啦！”'],
        label: '黄色的{校:车}大大的，在前面，吓了一跳。路的那一头，是两辆小小的泥巴车。',
        scene: pages[3](),
        note: '学{校}说一句：“哎呀！”'
      },
      {
        lines: ['{消}开来了：', '“洗车？交给{消}！”'],
        label: '红色的{消:车}从消防站冲过来，响着警笛，压过水坑，水花飞起来。车头下面看得见水管。',
        scene: pages[4](),
        note: '{消}的水管在哪里？指一指车头下面。'
      },
      {
        lines: ['{消}打开水管，', '哗——给{挖}洗车！'],
        label: '{消}的水管喷出一道长长的、越来越粗的水，冲在泥巴{挖}的头上，水花溅开。',
        scene: pages[5](),
        note: '一起说：哗——！'
      },
      {
        lines: ['洗车水好凉，{挖}不怕：', '“再来，再来！”'],
        label: '大特写：水从{挖}的安全帽上哗哗地流下来，泥巴冲掉了，{挖}高高举着手臂，开心地笑。',
        scene: pages[6](),
        note: '水凉不凉？{挖}怕不怕？'
      },
      {
        lines: ['{卡}有点怕水，{挖}说：', '“我陪你一起洗车。”'],
        label: '{挖}把长手臂伸到{卡}的头上，像一把伞。{卡}满身泥巴，有点害怕，流着汗。{消}在后面远远地等着。',
        scene: pages[7](),
        note: '{卡}怕什么？{挖}怎么帮忙？'
      },
      {
        lines: ['哗哗哗，洗车真好玩，', '泡泡飞上了天。'],
        label: '天空很大，八个大泡泡飞上了天。下面，{消}在喷水，{挖}和{卡}身上都是白白的泡沫。',
        scene: pages[8](),
        note: '数一数，天上有几个泡泡？'
      },
      {
        lines: ['{消}调皮地一转，', '给{校}也洗车！'],
        label: '{消:车}转过身，水在天上绕了一个大圈，落到{校:车}的车顶上，{校}吓了一跳。{挖}和{卡}在后面笑。',
        scene: pages[9](),
        note: '{消}是不是很调皮？{校}是什么表情？'
      },
      {
        lines: ['{校}笑着说：', '“{消}，你也要洗车！”'],
        label: '{消}满身都是泥巴，站在泥坑里，不好意思了。{校}身上湿湿的，在后面笑着说话。',
        scene: pages[10](),
        note: '{消}身上哪里有泥巴？'
      },
      {
        lines: ['大家一起洗车，', '{火+警:称}也来了。'],
        label: '傍晚，{消}把水喷得高高的，像一个大喷泉，落在大家身上。{火:车称}和{警:车称}从左边开来，一共六辆车。',
        scene: pages[11](),
        note: '数一数，一共有几辆车？（六辆）'
      },
      {
        lines: ['洗车洗好了，', '大家亮晶晶，真漂亮！'],
        label: '傍晚的天空有一道大彩虹。六辆车都洗干净了，亮晶晶的，身边闪着小星星。',
        scene: pages[12](),
        note: '“亮晶晶”是什么样子？指一指小星星。'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“洗车”？',
      note: '答案：正文里一共 10 个“洗车”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <path d="M 170 330 L 200 560 Q 202 580 222 580 H 398 Q 418 580 420 560 L 450 330 Z" fill="#2F6FD0" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>
        <path d="M 190 330 Q 310 170 430 330" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
        ${foam(240, 320, 2)}${foam(380, 320, 2)}${foam(310, 300, 2.2)}
        ${bubble(150, 200, 40)}${bubble(470, 160, 52)}${bubble(300, 110, 30)}${bubble(520, 300, 26)}
        ${S.drop(110, 360, 2)}${S.drop(520, 430, 1.8)}
        <path d="M 40 600 H 580" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
      </svg>`
    }
  };
  Book.define(book);
})();

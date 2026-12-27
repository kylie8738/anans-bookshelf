/* 《小猫》 可定制书架 · 新词：小猫  (故事: docs/十个新故事.md 第 5 个)
   用到的车：挖掘机、小卡车、消防车
   {消}、{挖}、{卡}。小猫爬上大树下不来，{挖}够不着也不放弃，去找{消}；调皮{消}用长梯子救小猫。 */
(function () {
  const S = Scenes;
  const INK = '#262320';

  // ---------- the place: a town park. The big tree stands on the right, the town and the fire station are on the left.
  // One day: morning (1-3), noon (4-8), sunset (9-12).
  const FUR = '#F5A54A', FUR_DARK = '#D9822B', CREAM = '#FFF1DC', PINK = '#F59AA6';
  const LIGHT = { // leaves, light leaves, bark, dark bark, path, water, lawn
    morning: ['#57A04A', '#7DBE5C', '#B7793F', '#8F5A2C', '#EBD9B4', '#A9D8E8', '#97CC72'],
    noon: ['#4E9A3A', '#74B84E', '#B7793F', '#8F5A2C', '#EFDDB6', '#8CCDEB', '#90D265'],
    dusk: ['#55803D', '#86A04B', '#A0673A', '#774726', '#D9B58E', '#E7A07C', '#8DA957']
  };
  const inkOf = (s) => (s < 1.4 ? Math.max(4, 6 * s) : 8.4 + (s - 1.4) * 1.5); // big drawings do not get clumsy thick lines

  // ---------- the kitten ----------
  // head around (hx, hy). pose: happy | look | scared | wink; see: where the scared eyes look [dx, dy]; d: 1 looks right, -1 left
  function catHead(hx, hy, s, pose, d, sw, see = [0, 1]) {
    const h = (dx, dy) => `${hx + dx * s} ${hy + dy * s}`;
    const ear = (k) => {
      const back = pose === 'scared' ? 10 : 0; // scared ears lie flatter
      return `<path d="M ${h(k * 30, -8 + back * 0.4)} L ${h(k * (26 + back), -46 + back)} L ${h(k * 6, -28)} Z" fill="${FUR}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
        `<path d="M ${h(k * 24, -16 + back * 0.4)} L ${h(k * (23 + back * 0.8), -36 + back)} L ${h(k * 12, -26)} Z" fill="${PINK}"/>`;
    };
    const openEye = (ex) => `<circle cx="${hx + ex * s}" cy="${hy - 2 * s}" r="${6.5 * s}" fill="${INK}"/><circle cx="${hx + (ex + 2) * s}" cy="${hy - 4.5 * s}" r="${2.2 * s}" fill="#FFFFFF"/>`;
    const bigEye = (ex) => `<circle cx="${hx + ex * s}" cy="${hy - 3 * s}" r="${10 * s}" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw * 0.8}"/><circle cx="${hx + (ex + see[0]) * s}" cy="${hy + (see[1] - 3) * s}" r="${4.4 * s}" fill="${INK}"/>`;
    const shutEye = (ex) => `<path d="M ${h(ex - 8, 0)} Q ${h(ex, -10)} ${h(ex + 8, 0)}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`;
    const nose = `<path d="M ${h(-5, 7)} L ${h(5, 7)} L ${h(0, 12)} Z" fill="${PINK}" stroke="${INK}" stroke-width="${sw * 0.6}" stroke-linejoin="round"/>`;
    const smile = `<path d="M ${h(-10, 14)} Q ${h(-5, 21)} ${h(0, 14)} Q ${h(5, 21)} ${h(10, 14)}" fill="none" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>`;
    let eyes, mouth = smile;
    if (pose === 'scared') {
      eyes = bigEye(-13) + bigEye(13) + `<path d="M ${h(-22, -18)} L ${h(-7, -22)} M ${h(22, -18)} L ${h(7, -22)}" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>`;
      mouth = `<ellipse cx="${hx}" cy="${hy + 19 * s}" rx="${5 * s}" ry="${7 * s}" fill="#7A2E22" stroke="${INK}" stroke-width="${sw * 0.6}"/>`;
    } else if (pose === 'wink') {
      eyes = d > 0 ? openEye(-13) + shutEye(13) : shutEye(-13) + openEye(13);
      mouth = smile + `<path d="M ${h(-4, 17)} Q ${h(0, 28)} ${h(4, 17)} Z" fill="#E0566A" stroke="${INK}" stroke-width="${sw * 0.5}"/>`;
    } else if (pose === 'look') eyes = openEye(-13) + openEye(13);
    else eyes = shutEye(-13) + shutEye(13);
    const cheeks = pose === 'scared' ? '' : `<circle cx="${hx - 21 * s}" cy="${hy + 10 * s}" r="${5 * s}" fill="${PINK}" opacity=".8"/><circle cx="${hx + 21 * s}" cy="${hy + 10 * s}" r="${5 * s}" fill="${PINK}" opacity=".8"/>`;
    const whisk = [-1, 1].map(k => `<path d="M ${h(k * 22, 6)} L ${h(k * 42, 2)} M ${h(k * 22, 12)} L ${h(k * 42, 14)}" stroke="${INK}" stroke-width="${Math.max(2.5, sw * 0.45)}" stroke-linecap="round"/>`).join('');
    return ear(-1) + ear(1) + `<circle cx="${hx}" cy="${hy}" r="${32 * s}" fill="${FUR}" stroke="${INK}" stroke-width="${sw}"/>` +
      `<path d="M ${h(-8, -29)} l ${2 * s} ${10 * s} M ${h(0, -30)} l 0 ${11 * s} M ${h(8, -29)} l ${-2 * s} ${10 * s}" stroke="${FUR_DARK}" stroke-width="${4 * s}" stroke-linecap="round"/>` +
      cheeks + eyes + nose + mouth + whisk;
  }
  // sitting; (x, y) = the middle under its bottom. flip: looks left, tail on the right
  function kitten(x, y, s = 1, { pose = 'happy', flip = false, see, ink, tilt = 0 } = {}) {
    const d = flip ? -1 : 1, sw = ink || inkOf(s);
    const p = (dx, dy) => `${x + dx * s} ${y + dy * s}`;
    const tail = `M ${p(-24 * d, -14)} Q ${p(-70 * d, -20)} ${p(-62 * d, -62)} Q ${p(-58 * d, -80)} ${p(-44 * d, -78)}`;
    return `<g>` +
      `<path d="${tail}" fill="none" stroke="${INK}" stroke-width="${11 * s + sw * 2}" stroke-linecap="round"/>` +
      `<path d="${tail}" fill="none" stroke="${FUR}" stroke-width="${11 * s}" stroke-linecap="round"/>` +
      `<ellipse cx="${x}" cy="${y - 28 * s}" rx="${32 * s}" ry="${30 * s}" fill="${FUR}" stroke="${INK}" stroke-width="${sw}"/>` +
      `<path d="M ${p(-12, -48)} q ${12 * s} ${10 * s} ${24 * s} 0 L ${p(10, -10)} L ${p(-10, -10)} Z" fill="${CREAM}"/>` +
      `<ellipse cx="${x - 13 * s}" cy="${y - 4 * s}" rx="${11 * s}" ry="${7 * s}" fill="${CREAM}" stroke="${INK}" stroke-width="${sw * 0.8}"/>` +
      `<ellipse cx="${x + 13 * s}" cy="${y - 4 * s}" rx="${11 * s}" ry="${7 * s}" fill="${CREAM}" stroke="${INK}" stroke-width="${sw * 0.8}"/>` +
      `<g transform="rotate(${tilt} ${x} ${y - 60 * s})">` + catHead(x + 5 * d * s, y - 74 * s, s, pose, d, sw, see) + '</g></g>';
  }
  // jumping to the right, legs stretched; (x, y) = the middle of its body
  function leaping(x, y, s = 1, rot = 0) {
    const sw = inkOf(s), t = 13;
    const leg = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${t + sw * 2 / s}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${FUR}" stroke-width="${t}" stroke-linecap="round"/>`;
    const sock = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="8" fill="${CREAM}" stroke="${INK}" stroke-width="${sw / s * 0.8}"/>`;
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">` + leg('M -44 -6 Q -88 -10 -92 -46 Q -94 -64 -80 -66') +
      leg('M -34 10 L -72 34') + leg('M 34 8 L 70 30') + sock(-72, 34) + sock(70, 30) +
      `<ellipse cx="0" cy="0" rx="54" ry="27" fill="${FUR}" stroke="${INK}" stroke-width="${sw / s}"/><path d="M -34 13 Q 0 26 34 12 Q 0 12 -34 13 Z" fill="${CREAM}"/>` +
      `<path d="M -26 -20 l 3 12 M -10 -24 l 2 13 M 6 -24 l 1 12" stroke="${FUR_DARK}" stroke-width="4.5" stroke-linecap="round"/>` +
      leg('M -26 14 L -56 46') + leg('M 26 14 L 58 44') + sock(-56, 46) + sock(58, 44) + catHead(50, -26, 1, 'happy', 1, sw / s) + `</g>`;
  }

  // ---------- the big tree ----------
  const crown = (blobs, time = 'noon') => {
    const [leaf, hi] = LIGHT[time];
    return blobs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 8}" fill="${INK}"/>`).join('') +
      blobs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${leaf}"/>`).join('') +
      blobs.map(([x, y, r]) => `<circle cx="${x - r * 0.16}" cy="${y - r * 0.2}" r="${r * 0.66}" fill="${hi}"/>`).join('');
  };
  const bough = (d, w, time = 'noon') => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 15}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${LIGHT[time][2]}" stroke-width="${w}" stroke-linecap="round"/>`;
  const sprig = (x, y, s = 1, rot = -40, time = 'noon') => `<ellipse cx="${x}" cy="${y}" rx="${26 * s}" ry="${13 * s}" fill="${LIGHT[time][1]}" stroke="${INK}" stroke-width="6" transform="rotate(${rot} ${x} ${y})"/>`;
  // trunk at x standing on base; the long branch leaves it at height by and ends at bx (left). k = thickness and size of the crown
  // on(px) = the top of the branch at px, where the kitten sits
  function tall({ x, base, by, bx, k = 1, time = 'noon', blobs }) {
    const [, , bark, dark] = LIGHT[time], w = 26 * k;
    const B = (blobs || [[30, -190, 190], [-130, -120, 110], [190, -110, 140], [100, -40, 105], [-50, -60, 95]]).map(([a, b, r]) => [x + a * k, by + b * k, r * k]);
    const trunk = `M ${x - 70 * k} ${base} Q ${x - 32 * k} ${base - 40 * k} ${x - 30 * k} ${by + 60 * k} V ${by - 60 * k} H ${x + 36 * k} V ${by + 60 * k} Q ${x + 40 * k} ${base - 40 * k} ${x + 82 * k} ${base} Q ${x + 40 * k} ${base - 10 * k} ${x + 14 * k} ${base + 6 * k} Q ${x - 20 * k} ${base - 10 * k} ${x - 70 * k} ${base} Z`;
    const cy = (px) => { const t = (x - px) / (x - bx); return (1 - t) * (1 - t) * (by + 22 * k) + 2 * t * (1 - t) * (by + 12 * k) + t * t * by; };
    return {
      svg: S.shadow(x + 10 * k, base + 2, 260 * k) + bough(`M ${x} ${by + 22 * k} Q ${(x + bx) / 2} ${by + 12 * k} ${bx} ${by}`, w, time) + `<path d="${trunk}" fill="${bark}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
        `<path d="M ${x + 14 * k} ${by + 90 * k} V ${by + (base - by) * 0.55} M ${x - 8 * k} ${by + (base - by) * 0.6} V ${base - 60 * k}" stroke="${dark}" stroke-width="${6 * k}" stroke-linecap="round"/>` +
        sprig(bx - 4 * k, by - 24 * k, k, -40, time) + sprig(bx - 26 * k, by + 8 * k, k * 0.8, 20, time) + crown(B, time),
      on: (px) => cy(px) - w / 2 - 6
    };
  }

  // ---------- the town and the park ----------
  const WALL = { morning: ['#F3D9B1', '#E9B9A0', '#BFD3D6', '#F0CF90'], noon: ['#FBE2B7', '#F0BFA6', '#C4DDE2', '#F6D694'], dusk: ['#B98A7E', '#A8747A', '#8E7F95', '#BF9072'] };
  const ROOF = { morning: '#C98873', noon: '#D0806A', dusk: '#7F5268' };
  // a row of tall narrow town houses, far away, no outlines; some have pointed roofs. n houses starting at x
  const town = (x, base, n, s = 1, time = 'noon', first = 0) => Array.from({ length: n }, (_, j) => {
    const i = j + first, w = 74, h = [150, 116, 178, 132, 104][i % 5], X = j * w, c = WALL[time][i % 4], win = time === 'dusk' ? '#FFD983' : '#FFF6DE';
    return `<g transform="translate(${x + X * s} ${base}) scale(${s})"><rect x="0" y="${-h}" width="${w + 1}" height="${h}" fill="${c}"/>` +
      (i % 2 ? `<path d="M -4 ${-h} L ${w / 2} ${-h - 44} L ${w + 4} ${-h} Z" fill="${ROOF[time]}"/>` : `<rect x="-3" y="${-h - 12}" width="${w + 6}" height="16" fill="${ROOF[time]}"/><rect x="48" y="${-h - 34}" width="14" height="24" fill="${ROOF[time]}"/>`) +
      [0, 1, 2].filter(r => 24 + r * 42 < h - 30).map(r => `<rect x="14" y="${-h + 20 + r * 42}" width="16" height="22" fill="${win}"/><rect x="44" y="${-h + 20 + r * 42}" width="16" height="22" fill="${win}"/>`).join('') + '</g>';
  }).join('');
  const tower = (x, base, s = 1, time = 'noon') => `<g transform="translate(${x} ${base}) scale(${s})"><rect x="-32" y="-250" width="64" height="250" fill="${WALL[time][0]}"/><path d="M -42 -248 L 0 -330 L 42 -248 Z" fill="${ROOF[time]}"/><circle cx="0" cy="-206" r="22" fill="#FFF6DE"/><path d="M 0 -220 V -206 L 10 -200" fill="none" stroke="#8A6A5C" stroke-width="5" stroke-linecap="round"/></g>`;
  const lawn = (y, time = 'noon') => `<path d="M 0 ${y} Q 480 ${y - 16} 960 ${y} T 1920 ${y} V 740 H 0 Z" fill="${LIGHT[time][6]}"/>`;
  const pond = (x, y, rx, time = 'noon') => `<ellipse cx="${x}" cy="${y}" rx="${rx + 12}" ry="${rx * 0.2 + 9}" fill="${LIGHT[time][4]}"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.2}" fill="${LIGHT[time][5]}"/>` +
    `<path d="M ${x - rx * 0.5} ${y - 4} h ${rx * 0.34} M ${x + rx * 0.1} ${y + rx * 0.07} h ${rx * 0.4}" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity=".75"/>`;
  // a park lamp; it is lit in the evening
  const lamp = (x, base, s = 1, lit = false) => (lit ? `<circle cx="${x}" cy="${base - 236 * s}" r="${86 * s}" fill="#FFE9A8" opacity=".35"/>` : '') +
    `<path d="M ${x} ${base} V ${base - 200 * s}" stroke="${INK}" stroke-width="${15 * s}" stroke-linecap="round"/><path d="M ${x - 24 * s} ${base} h ${48 * s}" stroke="${INK}" stroke-width="${16 * s}" stroke-linecap="round"/>` +
    `<circle cx="${x}" cy="${base - 236 * s}" r="${32 * s}" fill="${lit ? '#FFE27A' : '#FFF9E6'}" stroke="${INK}" stroke-width="${8 * s}"/><path d="M ${x - 20 * s} ${base - 266 * s} h ${40 * s}" stroke="${INK}" stroke-width="${12 * s}" stroke-linecap="round"/>`;
  const bench = (x, base, s = 1) => `<g transform="translate(${x} ${base}) scale(${s})" stroke="${INK}" stroke-width="7" stroke-linejoin="round"><path d="M -78 -44 V 0 M 78 -44 V 0" stroke-width="13" stroke-linecap="round"/><rect x="-100" y="-100" width="200" height="22" rx="6" fill="#D98A4E"/><rect x="-100" y="-54" width="200" height="18" rx="6" fill="#D98A4E"/></g>`;
  const blooms = (list) => list.map(([x, y, s, c]) => S.flower(x, y, s, { color: c })).join('');
  const tufts = (list, time = 'noon') => list.map(([x, y, s = 1]) => S.tuft(x, y, s, time === 'dusk' ? '#5F7F3A' : '#5E9F45')).join('');
  // a cluster of leaves close to the eye, for looking out of the tree
  const leaves = (list, c) => list.map(([x, y, s, r]) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M 0 0 Q 40 -60 130 0 Q 40 60 0 0 Z" fill="${c}" stroke="${INK}" stroke-width="${8 / s}"/>`).join('');

  // ---------- the cars, with a shadow under them ----------
  const car = (key, o) => S.shadow(o.cx, o.base, o.w * 0.74) + S.actor(key, o);
  const dig = (o, pose) => { const d = S.digger(o, pose); d.svg = S.shadow(o.cx + (o.flip ? 1 : -1) * o.w * 0.17, o.base, o.w * 0.56) + d.svg; return d; };
  // {挖} puts the bucket at (tx, ty): the wrist goes there and the elbow is lifted between
  function reach(o, tx, ty, { rot = 0, bend = 70, wrist = [0, 0] } = {}) {
    const k = o.w / 600, X = (tx - (o.cx - o.w / 2)) / k, wx = (o.flip ? 600 - X : X) + wrist[0], wy = 330 - (o.base - ty) / k + wrist[1];
    const dx = wx - 330, dy = wy - 196, L = Math.hypot(dx, dy);
    return dig(o, { elbow: [330 + dx * 0.5 + dy / L * bend, 196 + dy * 0.5 - dx / L * bend], wrist: [wx, wy], rot });
  }
  // {消}'s ladder aimed at (tx, ty)
  function ladderTo(o, tx, ty) {
    const k = o.w / 600, dx = (tx - (o.cx - o.w / 2)) / k - 150, dy = 110 - (330 - (o.base - ty) / k);
    return Object.assign({}, o, { ladder: Math.atan2(dy, dx) * 180 / Math.PI, ladderLen: Math.hypot(dx, dy) });
  }
  const ladderAt = (o, t) => S.at('xiaofangche', o, Cars.ladderTip(o.ladder, o.ladderLen * t));
  // {消} sticks out his tongue (his own 600 x 340 canvas, facing right, with expr: 'surprised')
  const tongue = `<path d="M 444 224 Q 442 262 458 262 Q 474 262 472 224 Z M 458 232 V 250" fill="${PINK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  // little lines around something that rings
  const ring = (x, y, r, w = 10) => [-150, -120, -90, -60, -30].map(a => { const t = a * Math.PI / 180; return `<path d="M ${x + Math.cos(t) * r} ${y + Math.sin(t) * r} L ${x + Math.cos(t) * r * 1.4} ${y + Math.sin(t) * r * 1.4}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>`; }).join('');
  const hop = (d) => `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round" stroke-dasharray="3 26"/>`;
  // how far it still is: a dashed line with two ends
  const gap = (x, y1, y2) => `<path d="M ${x} ${y1} V ${y2}" stroke="#E0352B" stroke-width="10" stroke-dasharray="2 22" stroke-linecap="round"/><path d="M ${x - 26} ${y1} H ${x + 26} M ${x - 26} ${y2} H ${x + 26}" stroke="#E0352B" stroke-width="10" stroke-linecap="round"/>`;

  // ---------- the pictures ----------
  const pic = {
    // everyone under the tree, the kitten big on the branch
    cover() {
      const t = tall({ x: 1560, base: 590, by: 330, bx: 930, k: 1.35, time: 'morning' }), kx = 1120, ky = t.on(kx) + 4;
      const ye = ladderTo({ cx: 800, base: 670, w: 500 }, 975, 392), f = ladderAt(ye, 0.22);
      return S.land('morning', 540, { sunAt: [240, 140], r: 74 }) + S.puff(640, 90, 1) + town(20, 508, 9, 0.85, 'morning') + tower(560, 508, 0.8, 'morning') + lawn(560, 'morning') + tufts([[60, 690, 1.2]]) +
        t.svg + kitten(kx, ky, 2.35, { pose: 'look', flip: true }) + car('xiaofangche', ye) + reach({ cx: 430, base: 670, w: 480 }, f.x - 12, f.y, { rot: 62, bend: 70 }).svg +
        car('kache', { cx: 1380, base: 672, w: 450, flip: true });
    },
    // 1 远景: the whole park in the morning
    p1() {
      const t = tall({ x: 1420, base: 560, by: 260, bx: 1070, k: 0.95, time: 'morning' }), kx = 1165;
      return S.land('morning', 500, { sunAt: [260, 150], r: 70 }) + S.puff(620, 100, 0.9) + town(-10, 468, 11, 0.95, 'morning') + tower(520, 468, 0.95, 'morning') +
        [[880, 1], [960, 0.8], [1700, 1.1], [1800, 0.9], [1890, 1.1]].map(([x, s]) => S.farTree(x, 476, s, 'morning')).join('') + lawn(520, 'morning') +
        `<path d="M -20 700 Q 420 560 900 610 T 1960 580 V 640 Q 1400 640 1000 680 T 500 760 H -20 Z" fill="${LIGHT.morning[4]}"/>` + pond(560, 560, 190, 'morning') + bench(860, 590, 0.8) + lamp(250, 610, 0.95) +
        t.svg + kitten(kx, t.on(kx) + 3, 1.35, { pose: 'scared', flip: true, see: [-3, 2] }) + S.sfx('喵！', 940, 150, 120, -10) + S.sfx('喵！', 800, 300, 84, 6) +
        blooms([[1640, 680, 0.6, '#F05A6E'], [1720, 690, 0.5, '#F2B630'], [1810, 676, 0.6, '#B57EDC']]) + tufts([[1060, 580], [1250, 690, 1.2], [110, 690, 1.1]], 'morning');
    },
    // 2 从树上往下看: the park is a little map, far below
    p2() {
      const c = LIGHT.morning, roof = (x, y, w, h, col) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="${col}"/><rect width="${w}" height="${h / 2}" fill="#FFFFFF" opacity=".25"/></g>`;
      const top = (x, y, r) => `<circle cx="${x + 5}" cy="${y + 7}" r="${r}" fill="${INK}" opacity=".13"/><circle cx="${x}" cy="${y}" r="${r}" fill="#5E9F55"/><circle cx="${x - r * 0.2}" cy="${y - r * 0.2}" r="${r * 0.55}" fill="#7DBE5C"/>`;
      return `<rect width="1920" height="700" fill="${c[6]}"/><path d="M 0 0 H 700 Q 560 190 300 210 T -20 330 Z" fill="#B9D9A0"/>` +
        `<path d="M -40 470 Q 300 330 620 440 T 1200 520 M 620 440 Q 700 640 560 760 M 590 430 Q 660 260 860 190 T 1240 -20" fill="none" stroke="${c[4]}" stroke-width="46"/>` +
        roof(60, 40, 96, 60, '#D8694F') + roof(190, 30, 80, 70, '#5E8FC4') + roof(196, 120, 84, 56, '#D8A13C') + roof(90, 140, 76, 60, '#C98873') + roof(300, 20, 80, 60, '#D8694F') +
        `<ellipse cx="300" cy="580" rx="150" ry="74" fill="#F4E8C8"/><ellipse cx="300" cy="580" rx="136" ry="62" fill="#A9D8E8"/><path d="M 230 570 h 50 M 310 596 h 60" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>` +
        [[70, 420, 26], [480, 300, 24], [530, 340, 18], [120, 660, 28], [520, 620, 24], [760, 320, 28], [800, 372, 20], [720, 590, 26], [900, 330, 18], [980, 60, 26], [860, 60, 22]].map(a => top(...a)).join('') +
        car('kache', { cx: 420, base: 412, w: 150 }) + S.puff(690, 510, 0.6, 'morning') +
        `<path d="M 1360 -20 Q 1330 330 1270 640 L 1240 720 H 1390 L 1380 640 Q 1520 330 1700 -20 Z" fill="${c[3]}" stroke="${INK}" stroke-width="10"/>` +
        bough('M 1840 410 Q 1400 520 850 505', 62, 'morning') + crown([[1840, 90, 200], [1900, 420, 170], [1660, 20, 150], [1780, 640, 150]], 'morning') + sprig(830, 460, 1.7, -40, 'morning') + sprig(800, 520, 1.4, 15, 'morning') + leaves([[1560, 440, 0.8, -60], [1610, 520, 0.8, 50]], c[1]) +
        kitten(1190, 472, 3.2, { pose: 'scared', flip: true, see: [-4, 4] }) + S.sweat(1010, 130, 2.4) + S.sweat(1400, 110, 2.1) + S.sfx('好高！', 620, 220, 140, -8);
    },
    // 3 特写: the small truck rings and rings
    p3() {
      const o = { cx: 660, base: 800, w: 1240, expr: 'worried' }, b = S.at('kache', o, 'bell');
      return S.land('morning', 600, { sunAt: [130, 130], r: 80 }) + S.puff(1130, 90, 1.1) + town(-20, 566, 6, 1.2, 'morning', 2) + lawn(610, 'morning') + S.farTree(1360, 590, 1.3, 'morning') +
        bough('M 1960 300 Q 1700 300 1440 270', 34, 'morning') + sprig(1424, 236, 1.4, -40, 'morning') + crown([[1890, 60, 190], [1750, 20, 120], [1940, 250, 110]], 'morning') +
        kitten(1580, 262, 1.75, { pose: 'scared', flip: true, see: [-3, 4] }) + S.actor('kache', o) + ring(b.x, b.y, 62, 11) + S.sfx('叮铃铃！', 500, 170, 150, -7) + S.sweat(1090, 340, 2.6) +
        tufts([[1420, 690, 1.6], [1840, 690, 1.4]]);
    },
    // 4 低镜头: the arm goes up and up, and still not enough
    p4() {
      const t = tall({ x: 1330, base: 650, by: 190, bx: 850, k: 1.05 }), kx = 985;
      const d = dig({ cx: 790, base: 655, w: 500, expr: 'worried' }, { elbow: [438, 92], wrist: [505, 40], rot: 110 }), top = t.on(kx) + 54, m = d.P(486, -36);
      return S.land('noon', 640, { sunAt: [240, 120], r: 58, hills: 1.3 }) + S.puff(470, 210, 1.1) + S.puff(1720, 120, 0.9) + town(0, 610, 6, 0.8) + [[620, 0.9], [1660, 1.2], [1770, 0.9]].map(([x, s]) => S.farTree(x, 616, s)).join('') + lawn(636) +
        t.svg + kitten(kx, t.on(kx) + 3, 1.35, { pose: 'scared', flip: true, see: [-2, 5] }) + d.svg + gap(m.x, m.y - 26, top) + S.sfx('?', m.x + 100, (m.y + top) / 2 + 44, 130) + S.sweat(610, 370, 2.2) + S.sweat(560, 420, 1.7) +
        car('kache', { cx: 1660, base: 660, w: 380, flip: true, expr: 'worried' });
    },
    // 5 远景: through the town to the fire station
    p5() {
      const t = tall({ x: 1790, base: 520, by: 330, bx: 1570, k: 0.6 }), g = 540;
      const station = `<rect x="60" y="250" width="440" height="290" fill="#E9806B" stroke="${INK}" stroke-width="8"/><rect x="40" y="222" width="480" height="38" rx="8" fill="#FFF1D6" stroke="${INK}" stroke-width="8"/><path d="M 100 540 V 340 Q 100 312 128 312 H 432 Q 460 312 460 340 V 540 Z" fill="#6B4A4A" stroke="${INK}" stroke-width="8"/>` +
        `<rect x="240" y="180" width="80" height="44" rx="12" fill="#E0352B" stroke="${INK}" stroke-width="8"/>` + S.heart(280, 288, 0.6);
      return S.land('noon', 500, { sunAt: [1080, 90], r: 54 }) + S.puff(760, 130, 1) + S.puff(1440, 80, 0.8) + tower(668, 506, 1.12) + town(520, 506, 11, 0.95, 'noon', 1) + lawn(520) +
        t.svg + kitten(1630, t.on(1630) + 2, 0.95, { pose: 'scared', flip: true, see: [-4, 1] }) + station + S.actor('xiaofangche', { cx: 290, base: g - 4, w: 330 }) + S.lane(0, 1920, g, 104) +
        dig({ cx: 930, base: g + 26, w: 395, flip: true }).svg + S.motion(1340, 470, 180, 3, 120) + S.dust(1150, g + 10, 1) + S.dust(1220, g + 18, 0.7) +
        car('kache', { cx: 1640, base: g - 8, w: 280, flip: true, expr: 'worried' }) + lamp(620, 672, 0.7) + tufts([[380, 690], [1500, 690, 1.1]]);
    },
    // 6 特写: the fire engine races past
    p6() {
      const o = { cx: 770, base: 690, w: 1380 }, si = S.at('xiaofangche', o, 'siren'), t = tall({ x: 1800, base: 560, by: 430, bx: 1630, k: 0.42 });
      return S.land('noon', 540, { sunAt: [240, 90], r: 54 }) + S.puff(560, 80, 0.8) + town(-30, 508, 7, 1, 'noon', 3) + S.farTree(1480, 512, 1.1) + S.farTree(1580, 512, 0.8) + lawn(540) + t.svg + kitten(1680, t.on(1680) + 1, 0.75, { pose: 'scared', flip: true }) +
        S.lane(0, 1920, 580, 130) + S.actor('wajueji', { cx: 146, base: 574, w: 300 }) + `<circle cx="${si.x}" cy="${si.y + 10}" r="130" fill="#FF8A7A" opacity=".3"/><circle cx="${si.x}" cy="${si.y + 10}" r="88" fill="#FFD0C8" opacity=".6"/>` +
        S.shadow(770, 690, 1050) + S.actor('xiaofangche', o) + `<path d="M 40 610 h 190 M 90 650 h 150" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>` + S.sfx('呜哇呜哇！', 1500, 172, 124, 6);
    },
    // 7 从树叶里往外看: he laughs, and she is not so afraid
    p7() {
      const c = '#3E7F33';
      return S.land('noon', 400, { sunAt: [980, 70], r: 46 }) + S.puff(640, 90, 0.8) + town(120, 368, 8, 0.8) + S.farTree(1010, 380, 0.9) + S.farTree(1100, 380, 0.7) + lawn(410) + pond(200, 470, 120) +
        dig({ cx: 960, base: 500, w: 340 }).svg + car('kache', { cx: 960, base: 660, w: 300, flip: true }) + car('xiaofangche', { cx: 480, base: 640, w: 640 }) + S.sfx('哈哈！', 620, 320, 120, -6) +
        crown([[1900, 90, 210], [1720, -30, 150], [1930, 420, 170]], 'noon') + bough('M 1960 640 Q 1600 640 1180 600', 54) + sprig(1160, 556, 1.6, -40) +
        kitten(1480, 588, 3.3, { pose: 'look', flip: true, tilt: -10 }) +
        leaves([[-30, 60, 1.6, -20], [-40, 160, 1.5, 25], [70, -30, 1.5, 40], [230, -50, 1.5, 60], [400, -60, 1.3, 85], [-40, 640, 1.5, -30], [60, 730, 1.4, -50], [-40, 520, 1.2, 0], [1960, 560, 1.3, 190], [1940, 720, 1.5, 215], [1780, 740, 1.4, 240]], c);
    },
    // 8 三格: up, up, up
    p8() {
      const one = (i) => (w, h) => {
        const W = [390, 372, 354][i], by = [170, 178, 186][i], g = 560, t = tall({ x: 572, base: g, by, bx: 330, k: 0.62, blobs: [[40, -150, 170], [-120, -140, 100], [150, -60, 130], [60, -40, 90]] }), kx = 395;
        const o0 = { cx: 372, base: g + 30, w: W }, aim = [[366, 330], [366, 268], [380, 214]][i], ye = ladderTo(o0, aim[0], aim[1]), f = ladderAt(ye, [0.3, 0.2, 0.14][i]);
        return S.land('noon', g - 30, { sunAt: [[120, 90], [170, 96], [230, 104]][i], r: 40 }) + S.puff([240, 90, 60][i], [190, 230, 180][i], 0.55) + town(-20, g - 62, 5, 0.62, 'noon', i * 2) + lawn(g - 24) + t.svg +
          kitten(kx, t.on(kx) + 2, 1.15, { pose: i === 2 ? 'look' : 'scared', flip: true, see: [-3, 5] }) + car('xiaofangche', ye) + reach({ cx: f.x - W * 0.36, base: g + 30, w: W * 0.68 }, f.x - 8, f.y, { rot: 62, bend: 60 }).svg +
          S.sfx(['升', '呀', '升！'][i], [110, 130, 160][i], [330, 260, 190][i], [90, 110, 120][i], -10);
      };
      return S.panels([one(0), one(1), one(2)]);
    },
    // 9 最大的特写: down, gently, face to face
    p9() {
      const o = { cx: 520, base: 850, w: 1160, ladder: 2.5, ladderLen: 540 }, t = ladderAt(o, 1);
      return S.land('dusk', 610, { sunAt: [1660, 250], r: 96 }) + S.puff(300, 90, 1, 'dusk') + S.puff(860, 60, 0.7, 'dusk') + town(-20, 566, 7, 1, 'dusk') + S.farTree(1390, 586, 1.1, 'dusk') + S.farTree(1840, 586, 1.4, 'dusk') + lawn(600, 'dusk') +
        car('kache', { cx: 1760, base: 668, w: 290, flip: true }) + car('wajueji', { cx: 1450, base: 660, w: 330, flip: true }) +
        S.actor('xiaofangche', o) + kitten(t.x - 40, t.y - 12, 2.75, { pose: 'happy', flip: true }) + `<path d="M ${t.x - 210} 50 v 110 M ${t.x - 256} 90 v 90 M ${t.x + 230} 40 v 110" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>` +
        S.heart(890, 210, 2.2) + S.heart(780, 120, 1.4);
    },
    // 10 中景: one big jump
    p10() {
      const ye = { cx: 370, base: 600, w: 560, ladder: 24, ladderLen: 400 }, t = ladderAt(ye, 1), lo = { cx: 1420, base: 630, w: 700, flip: true };
      return S.land('dusk', 500, { sunAt: [1690, 230], r: 74 }) + S.puff(1120, 80, 0.8, 'dusk') + town(-10, 468, 10, 0.9, 'dusk', 2) + tower(720, 468, 0.85, 'dusk') + S.farTree(1040, 478, 1, 'dusk') + S.farTree(1840, 478, 1.3, 'dusk') + lawn(520, 'dusk') + pond(900, 660, 170, 'dusk') + lamp(1850, 660, 1, true) +
        dig({ cx: 850, base: 560, w: 400 }, { elbow: [420, 40], wrist: [440, -50], rot: 150 }).svg + car('xiaofangche', ye) + car('kache', lo) + hop(`M ${t.x + 14} ${t.y - 40} Q 980 -10 1290 150`) + leaping(1420, 270, 2.1, 24) + S.sfx('跳！', 1130, 310, 130, 8) + S.heart(1760, 120, 1.5) +
        tufts([[80, 690, 1.2]], 'dusk');
    },
    // 11 大特写: two silly faces
    p11() {
      const lo = { cx: 1500, base: 800, w: 980, flip: true }, bd = S.at('kache', lo, [210, 186]);
      return S.land('dusk', 640, { sunAt: [1080, 400], r: 130 }) + S.puff(1660, 110, 1, 'dusk') + S.farTree(1010, 616, 1, 'dusk') + lawn(630, 'dusk') +
        S.actor('xiaofangche', { cx: 400, base: 830, w: 1250, expr: 'surprised', front: tongue }) + kitten(bd.x, bd.y, 3.5, { pose: 'wink', flip: true }) + S.actor('kache', lo) +
        S.sfx('略略略～', 700, 150, 140, -7) + S.sfx('眨！', 1330, 170, 120, 8);
    },
    // 12 太阳下山: thank you
    p12() {
      const lo = { cx: 960, base: 640, w: 800 }, bd = S.at('kache', lo, [210, 186]);
      return S.land('dusk', 540, { sunAt: [1250, 330], r: 190 }) + S.puff(300, 110, 1, 'dusk') + S.puff(1700, 80, 0.8, 'dusk') + town(-20, 508, 6, 0.95, 'dusk') + tower(470, 508, 0.95, 'dusk') + S.farTree(1650, 520, 1.1, 'dusk') + S.farTree(1750, 520, 1.4, 'dusk') + S.farTree(1860, 520, 1, 'dusk') + lawn(550, 'dusk') +
        lamp(60, 600, 1, true) + car('xiaofangche', { cx: 370, base: 590, w: 600 }) + dig({ cx: 1590, base: 590, w: 600, flip: true }, { elbow: [410, 40], wrist: [450, -40], rot: 150 }).svg + kitten(bd.x, bd.y, 2.9, { pose: 'happy' }) + car('kache', lo) +
        S.sfx('喵！', 560, 150, 140, -9) + S.heart(1060, 190, 2) + S.heart(1180, 90, 1.3) + S.heart(1000, 60, 1) + tufts([[1500, 690, 1.2]], 'dusk') + blooms([[140, 690, 0.62, '#F05A6E'], [200, 696, 0.5, '#F2B630']]);
    }
  };

  const book = {
    id: 'xiaomao',
    title: '小猫', word: '小猫', cars: ['wajueji', 'kache', 'xiaofangche'], sub: '{挖}和{消}的故事　新词：小猫',
    cover: {
      label: '早上的公园里，一棵大树的树枝上坐着一只橘色小猫。{消:车}升起长梯子，{挖:车}在后面扶着梯子，{卡:车}在树下抬头看。',
      scene: pic.cover(),
      note: '陪读提示：每次读到红色的“小猫”，指一指这两个字，再指一指树上的小猫。'
    },
    pages: [
      {
        lines: ['树上有一只小猫，', '小猫喵喵叫。'],
        label: '早上的公园：池塘、长椅和远处的小镇。右边一棵高高的大树，树枝上坐着一只橘色的小猫，张着嘴在叫。',
        scene: pic.p1(),
        note: '学一学小猫叫：喵——喵——'
      },
      {
        lines: ['小猫爬得太高了，', '下不来了。'],
        label: '从树上往下看：小猫紧紧坐在树枝上，很害怕。下面的房子、小路和池塘都变得小小的，{卡:车}也小小的。',
        scene: pic.p2(),
        note: '小猫在上面还是下面？它为什么害怕？'
      },
      {
        lines: ['{卡}着急：叮铃铃！', '小猫怎么办？'],
        label: '{卡:车}的大特写：很着急，车顶的铃铛响个不停。小猫在右上角的树枝上。',
        scene: pic.p3(),
        note: '学一学{卡}着急的铃声：叮铃铃！'
      },
      {
        lines: ['{挖}伸长手臂，', '还是够不到小猫。'],
        label: '{挖:车}把长手臂伸得高高的，铲斗离树枝还差一大截，{挖}很着急。{卡}在大树另一边看。',
        scene: pic.p4(),
        note: '比一比：铲斗和小猫，还差多远？'
      },
      {
        lines: ['{挖}不放弃：', '“我去找{消}！”'],
        label: '{挖}开得飞快，穿过小镇去消防站，{消:车}就在消防站里。{卡}留在远处的大树下陪着小猫。',
        scene: pic.p5(),
        note: '{挖}要去找谁？'
      },
      {
        lines: ['呜哇呜哇！{消}来了，', '车顶有一架长梯子。'],
        label: '红色的{消:车}飞快地开过来，车顶上躺着一架长长的银色梯子，警灯在叫。{挖}跟在后面，前面远远的是小猫的大树。',
        scene: pic.p6(),
        note: '指一指：长梯子在哪里？学一学：呜哇呜哇！'
      },
      {
        lines: ['{消}笑着说：“小猫别怕，', '{消}来啦！”'],
        label: '从树叶里往外看：小猫坐在树枝上，看着树下的{消}。{消}抬头笑，{挖}和{卡}也来了。',
        scene: pic.p7(),
        note: '学一学{消}说话：小猫别怕！'
      },
      {
        lines: ['梯子升呀升，', '{挖}在下面扶稳。'],
        label: '三格画：{消}车顶的梯子升高，再升高，一直升到小猫的树枝旁。{挖}一直用铲斗稳稳地扶住梯子下面。',
        scene: pic.p8(),
        note: '梯子往上还是往下？{挖}在帮什么忙？'
      },
      {
        lines: ['{消}轻轻抱住小猫，', '慢慢放下来。'],
        label: '太阳快下山了。小猫坐在梯子顶上，梯子慢慢放低，小猫笑着来到{消}面前。{挖}和{卡}在后面看。',
        scene: pic.p9(),
        note: '轻轻地，慢慢地——用手指慢慢往下滑。'
      },
      {
        lines: ['小猫跳到{卡}车上，', '{卡}笑了。'],
        label: '小猫从梯子上高高跳起，飞过草地，正要落进{卡}的车斗里。{卡}开心地笑了，{挖}举起铲斗。',
        scene: pic.p10(),
        note: '小猫跳到哪里去了？'
      },
      {
        lines: ['{消}做了个鬼脸，', '小猫也学他眨眼睛！'],
        label: '{消}的大特写：瞪大眼睛、吐出舌头，做了个好玩的鬼脸。{卡}车斗里的小猫也眨了眨一只眼睛。',
        scene: pic.p11(),
        note: '你也来做个鬼脸，眨一眨眼睛！'
      },
      {
        lines: ['喵！小猫说谢谢，', '谢谢{消}，谢谢{挖}！'],
        label: '太阳下山了，路灯亮了。小猫坐在{卡}的车斗里开心地笑，{消}在左边，{挖}在右边举起铲斗，天上有小红心。',
        scene: pic.p12(),
        note: '小猫谢谢谁？你会怎么说谢谢？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“小猫”？',
      note: '答案：正文里一共 10 个“小猫”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <circle cx="310" cy="310" r="270" fill="#D8EEF7" stroke="#262320" stroke-width="12"/>
        <path d="M 80 500 Q 310 482 540 508" fill="none" stroke="#262320" stroke-width="44" stroke-linecap="round"/>
        <path d="M 80 500 Q 310 482 540 508" fill="none" stroke="#B7793F" stroke-width="28" stroke-linecap="round"/>
        ${kitten(330, 488, 3, { pose: 'happy', ink: 18 })}
      </svg>`
    }
  };
  Book.define(book);
})();

/* 可定制书架 · 场景库
   Reusable pieces for the 1920 x 700 picture on top of each page, in the same ink style as the characters.
   A scene is a string: Scenes.svg( Scenes.sky() + Scenes.hill() + Scenes.actor('lingling', {...}) ... )
   Needs lib/characters.js loaded first. */
(function (root) {
  const Cars = root.Cars || (typeof require !== 'undefined' ? require('./characters.js') : null);
  const INK = '#262320';
  const W = 1920, H = 700;
  const K = {
    sky: '#D8EEF7', grass: '#8CCB5E', grassDark: '#6FB24A', road: '#C9C2B6', sun: '#FFD34E',
    cloud: '#FFFFFF', roof: '#DD3B26', wall: '#FFF1D6', wood: '#B7793F', apple: '#E0352B', leaf: '#4E9A3A',
    heart: '#F05A6E', sweat: '#7FC4EE', evening: '#F7D9B0'
  };

  // the old hand-drawn filter (grain + wobble); no longer used: the pictures are drawn clean
  let uid = 0;
  const rough = (id) => `<filter id="${id}" x="-2%" y="-2%" width="104%" height="104%">
<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="11" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="1" seed="3" result="g"/>
<feColorMatrix in="g" type="matrix" values="0 0 0 0 0.15  0 0 0 0 0.13  0 0 0 0 0.12  1.0 0 0 0 -0.55" result="ga"/>
<feComposite in="ga" in2="d" operator="in" result="gi"/>
<feMerge><feMergeNode in="d"/><feMergeNode in="gi"/></feMerge></filter>`;

  // wrap the pieces into one 1920 x 700 picture
  function svg(content, label = '') {
    const id = 'scn' + (++uid);
    return `<svg class="scene" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">` +
      `<g>${content}</g></svg>`;
  }

  // ---------- backgrounds ----------
  const sky = (color = K.sky) => `<rect x="0" y="0" width="${W}" height="${H}" fill="${color}"/>`;
  const flat = (y = 600, color = K.grass) =>
    `<path d="M -20 ${y} H ${W + 20} V ${H + 20} H -20 Z" fill="${color}" stroke="${INK}" stroke-width="8"/>`;

  // a hill: flat at the left (y0 until x0), a straight slope, flat top at the right (y1 from x1).
  // makeHill returns { draw(), y(x), angle(x) } so characters can be put on the slope:
  //   const h = Scenes.makeHill({ x0: 300, y0: 660, x1: 1400, y1: 200 });
  //   h.draw() + Scenes.actor('lingling', { cx: 800, base: h.y(800), rot: h.angle(800) })
  function makeHill({ x0 = 380, y0 = 640, x1 = 1180, y1 = 300 } = {}, color = K.grass) {
    const a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
    const y = (x) => (x <= x0 ? y0 : x >= x1 ? y1 : y0 + (x - x0) * (y1 - y0) / (x1 - x0));
    const angle = (x) => (x > x0 && x < x1 ? a : 0);
    const tuft = (x, yy) => `<path d="M ${x} ${yy} l 8 -18 l 6 18 l 8 -14" fill="none" stroke="${K.grassDark}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
    const draw = () =>
      `<path d="M -20 ${y0} H ${x0 - 30} Q ${x0} ${y0} ${x0 + 28} ${y0 + (y1 - y0) * 28 / (x1 - x0)} L ${x1 - 28} ${y1 - (y1 - y0) * 28 / (x1 - x0)} Q ${x1} ${y1} ${x1 + 30} ${y1} H ${W + 20} V ${H + 20} H -20 Z" fill="${color}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      [0.25, 0.6, 0.85].map(t => tuft(x0 + (x1 - x0) * t + 40, y(x0 + (x1 - x0) * t) + 70)).join('') +
      tuft(Math.max(60, x0 / 2), y0 + 34) + (x1 < W - 200 ? tuft((x1 + W) / 2, y1 + 90) : '');
    return { draw, y, angle, x0, y0, x1, y1 };
  }
  // soft hills far away, for scenes on the hilltop
  const farHills = (y = 560) =>
    `<path d="M -20 ${y} Q 240 ${y - 190} 520 ${y - 40} Q 760 ${y - 230} 1080 ${y - 30} Q 1380 ${y - 200} 1640 ${y - 50} Q 1800 ${y - 140} 1940 ${y - 60} V ${y + 20} H -20 Z" fill="#B9DE9A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;

  // ---------- props ----------
  const sun = (x = 1720, y = 110, r = 62, color = K.sun) =>
    [0, 45, 90, 135, 180, 225, 270, 315].map(a => {
      const t = a * Math.PI / 180;
      return `<line x1="${x + Math.cos(t) * (r + 18)}" y1="${y + Math.sin(t) * (r + 18)}" x2="${x + Math.cos(t) * (r + 42)}" y2="${y + Math.sin(t) * (r + 42)}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
    }).join('') + `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="${INK}" stroke-width="8"/>`;
  const cloud = (x, y, s = 1) =>
    `<path d="M ${x - 70 * s} ${y + 20 * s} Q ${x - 90 * s} ${y - 20 * s} ${x - 40 * s} ${y - 20 * s} Q ${x - 30 * s} ${y - 60 * s} ${x + 10 * s} ${y - 50 * s} Q ${x + 50 * s} ${y - 70 * s} ${x + 65 * s} ${y - 25 * s} Q ${x + 105 * s} ${y - 20 * s} ${x + 90 * s} ${y + 20 * s} Z" fill="${K.cloud}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  const tree = (x, base, s = 1) =>
    `<rect x="${x - 14 * s}" y="${base - 110 * s}" width="${28 * s}" height="${110 * s}" fill="${K.wood}" stroke="${INK}" stroke-width="7"/>` +
    `<circle cx="${x}" cy="${base - 150 * s}" r="${70 * s}" fill="${K.leaf}" stroke="${INK}" stroke-width="8"/>`;
  const appleTree = (x, base, s = 1) => tree(x, base, s) +
    [[-30, -170], [25, -185], [-5, -130], [40, -135], [-42, -120]].map(([dx, dy]) => apple(x + dx * s, base + dy * s, 13 * s)).join('');
  function apple(x, y, r = 22) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${K.apple}" stroke="${INK}" stroke-width="${Math.max(4, r * 0.25)}"/>` +
      `<path d="M ${x} ${y - r * 0.8} q ${r * 0.1} ${-r * 0.5} ${r * 0.35} ${-r * 0.6}" fill="none" stroke="${INK}" stroke-width="${Math.max(3, r * 0.18)}" stroke-linecap="round"/>` +
      `<ellipse cx="${x + r * 0.55}" cy="${y - r * 1.05}" rx="${r * 0.38}" ry="${r * 0.2}" fill="${K.leaf}" stroke="${INK}" stroke-width="${Math.max(3, r * 0.14)}" transform="rotate(-25 ${x + r * 0.55} ${y - r * 1.05})"/>`;
  }
  // 校车's home (婆婆家): a little house with a garage-sized door
  const house = (x, base, s = 1) =>
    `<rect x="${x - 150 * s}" y="${base - 200 * s}" width="${300 * s}" height="${200 * s}" fill="${K.wall}" stroke="${INK}" stroke-width="8"/>` +
    `<path d="M ${x - 185 * s} ${base - 195 * s} L ${x} ${base - 330 * s} L ${x + 185 * s} ${base - 195 * s} Z" fill="${K.roof}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    `<rect x="${x - 110 * s}" y="${base - 150 * s}" width="${70 * s}" height="${60 * s}" rx="${6 * s}" fill="#BFE0F0" stroke="${INK}" stroke-width="7"/>` +
    `<rect x="${x + 10 * s}" y="${base - 130 * s}" width="${100 * s}" height="${130 * s}" rx="${8 * s}" fill="${K.wood}" stroke="${INK}" stroke-width="7"/>`;
  const heart = (x, y, s = 1) =>
    `<path d="M ${x} ${y + 22 * s} C ${x - 40 * s} ${y - 5 * s} ${x - 22 * s} ${y - 34 * s} ${x} ${y - 14 * s} C ${x + 22 * s} ${y - 34 * s} ${x + 40 * s} ${y - 5 * s} ${x} ${y + 22 * s} Z" fill="${K.heart}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  const sweat = (x, y, s = 1) =>
    `<path d="M ${x} ${y} q ${10 * s} ${16 * s} 0 ${24 * s} q ${-10 * s} ${-8 * s} 0 ${-24 * s} Z" fill="${K.sweat}" stroke="${INK}" stroke-width="5"/>`;
  // speed lines behind something moving; angle in degrees (0 = lines horizontal)
  const motion = (x, y, angle = 0, n = 3, len = 90) =>
    `<g transform="rotate(${angle} ${x} ${y})">` +
    Array.from({ length: n }, (_, i) => `<line x1="${x - len - i * 14}" y1="${y + i * 34}" x2="${x - i * 14}" y2="${y + i * 34}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`).join('') + `</g>`;
  // little puffs (spinning wheels, dust)
  const dust = (x, y, s = 1) =>
    [[0, 0, 22], [-34, 8, 16], [26, 10, 14]].map(([dx, dy, r]) =>
      `<circle cx="${x + dx * s}" cy="${y + dy * s}" r="${r * s}" fill="#EFE6D6" stroke="${INK}" stroke-width="6"/>`).join('');
  // sound words like 叮铃铃: bold, white outline so they read on any background
  const sfx = (text, x, y, size = 72, rot = 0, fill = INK) =>
    `<text x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})" text-anchor="middle" font-family="'Noto Sans SC',sans-serif" font-weight="900" font-size="${size}" fill="${fill}" stroke="#FFFFFF" stroke-width="${size * 0.16}" paint-order="stroke" stroke-linejoin="round">${text}</text>`;

  // ---------- water, digging, flowers (book 2 《水》) ----------
  const WATER = '#7FC4EE', WATER_HI = '#D4EEFB', DIRT = '#A9774A', DIRT_DARK = '#7A5634', HOLE = '#5A3D26';
  // a road surface seen from the side, from x0 to x1, top at y
  const road = (x0, x1, y) =>
    `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="44" fill="${K.road}" stroke="${INK}" stroke-width="7"/>` +
    `<line x1="${x0 + 30}" y1="${y + 22}" x2="${x1 - 30}" y2="${y + 22}" stroke="#FFFFFF" stroke-width="7" stroke-dasharray="40 34" stroke-linecap="round"/>`;
  // a hole dug in the ground, centred on cx at ground level y
  const hole = (cx, y, rx = 110) =>
    `<ellipse cx="${cx}" cy="${y + 4}" rx="${rx}" ry="${rx * 0.26}" fill="${HOLE}" stroke="${INK}" stroke-width="8"/>`;
  // a pile of dug-up earth
  const dirt = (cx, y, s = 1) =>
    `<path d="M ${cx - 130 * s} ${y + 4} Q ${cx - 70 * s} ${y - 110 * s} ${cx} ${y - 118 * s} Q ${cx + 80 * s} ${y - 100 * s} ${cx + 130 * s} ${y + 4} Z" fill="${DIRT}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    [[-50, -40, 9], [20, -70, 7], [55, -25, 10]].map(([dx, dy, r]) => `<circle cx="${cx + dx * s}" cy="${y + dy * s}" r="${r * s}" fill="${DIRT_DARK}"/>`).join('');
  // a little water drop; rot tilts it
  const drop = (x, y, s = 1, rot = 0) =>
    `<path transform="rotate(${rot} ${x} ${y})" d="M ${x} ${y - 22 * s} Q ${x + 16 * s} ${y} ${x + 12 * s} ${y + 8 * s} Q ${x} ${y + 22 * s} ${x - 12 * s} ${y + 8 * s} Q ${x - 16 * s} ${y} ${x} ${y - 22 * s} Z" fill="${WATER}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  // water shooting up out of a hole at (cx, y), h high, with drops falling to both sides
  const spout = (cx, y, h = 300, s = 1) =>
    `<path d="M ${cx - 34 * s} ${y} Q ${cx - 44 * s} ${y - h * 0.55} ${cx - 20 * s} ${y - h} Q ${cx} ${y - h - 34 * s} ${cx + 20 * s} ${y - h} Q ${cx + 44 * s} ${y - h * 0.55} ${cx + 34 * s} ${y} Z" fill="${WATER}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    `<path d="M ${cx - 8 * s} ${y - 20} Q ${cx - 14 * s} ${y - h * 0.5} ${cx - 4 * s} ${y - h * 0.9}" fill="none" stroke="${WATER_HI}" stroke-width="${10 * s}" stroke-linecap="round"/>` +
    [-1, 1].map(d => [0.25, 0.5, 0.75].map((t, i) =>
      drop(cx + d * (60 + t * 200) * s, y - h * (1 - t * t * 0.9) + 20, (1.3 - i * 0.2) * s, d * 30)).join('')).join('');
  // flat water lying on the ground or road from x0 to x1 at ground level y
  const puddle = (x0, x1, y, depth = 22) =>
    `<path d="M ${x0} ${y + 6} Q ${x0 + 20} ${y - depth} ${x0 + 60} ${y - depth} H ${x1 - 60} Q ${x1 - 20} ${y - depth} ${x1} ${y + 6} Z" fill="${WATER}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
    Array.from({ length: Math.max(1, Math.floor((x1 - x0) / 220)) }, (_, i) => {
      const x = x0 + 90 + i * 220;
      return `<path d="M ${x} ${y - depth / 2} q 15 -10 30 0 t 30 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`;
    }).join('');
  // a band of flowing water along path d (e.g. water running from the hole to the road)
  const stream = (d, w = 30) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${WATER}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${WATER_HI}" stroke-width="${w * 0.18}" stroke-linecap="round" stroke-dasharray="30 60"/>`;
  // a dug ditch along path d; with water=true the water runs in it
  const ditch = (d, water = true, w = 34) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 30}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${DIRT_DARK}" stroke-width="${w + 16}" stroke-linecap="round" stroke-linejoin="round"/>` +
    (water ? `<path d="${d}" fill="none" stroke="${WATER}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="${d}" fill="none" stroke="${WATER_HI}" stroke-width="${w * 0.18}" stroke-linecap="round" stroke-dasharray="30 60"/>` : '');
  // a dotted line showing where to dig
  const guide = (d) => `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-dasharray="4 26"/>`;
  // a soft beam of light from (x, y) spreading to the ground between gx0 and gx1 at gy
  const beam = (x, y, gx0, gx1, gy, color = '#FFE9A8') =>
    `<path d="M ${x} ${y - 10} L ${gx0} ${gy} L ${gx1} ${gy} L ${x} ${y + 10} Z" fill="${color}" opacity=".55"/>`;
  // a small flower with a face. droop: thirsty, head hanging, eyes closed. Otherwise upright and smiling.
  function flower(x, base, s = 1, { droop = false, color = '#F05A6E' } = {}) {
    const hx = droop ? x + 46 * s : x, hy = droop ? base - 104 * s : base - 150 * s;
    const stem = droop ? `M ${x} ${base} Q ${x - 6 * s} ${base - 110 * s} ${hx} ${hy}` : `M ${x} ${base} L ${x} ${hy}`;
    const leaf = (lx, ly, rot) => `<ellipse cx="${lx}" cy="${ly}" rx="${22 * s}" ry="${10 * s}" fill="${K.leaf}" stroke="${INK}" stroke-width="5" transform="rotate(${rot} ${lx} ${ly})"/>`;
    const pc = droop ? '#E9A4AE' : color, rot = droop ? 70 : 0;
    const petals = [0, 72, 144, 216, 288].map(a => {
      const t = (a - 90) * Math.PI / 180;
      return `<circle cx="${hx + Math.cos(t) * 24 * s}" cy="${hy + Math.sin(t) * 24 * s}" r="${17 * s}" fill="${pc}" stroke="${INK}" stroke-width="5"/>`;
    }).join('');
    const eyes = droop
      ? `<path d="M ${hx - 9 * s} ${hy - 2 * s} q ${4 * s} ${4 * s} ${8 * s} 0 M ${hx + 1 * s} ${hy - 2 * s} q ${4 * s} ${4 * s} ${8 * s} 0" fill="none" stroke="${INK}" stroke-width="${3 * s}" stroke-linecap="round"/>` +
        `<path d="M ${hx - 5 * s} ${hy + 9 * s} q ${5 * s} ${-4 * s} ${10 * s} 0" fill="none" stroke="${INK}" stroke-width="${3 * s}" stroke-linecap="round"/>`
      : `<circle cx="${hx - 6 * s}" cy="${hy - 3 * s}" r="${2.8 * s}" fill="${INK}"/><circle cx="${hx + 6 * s}" cy="${hy - 3 * s}" r="${2.8 * s}" fill="${INK}"/>` +
        `<path d="M ${hx - 7 * s} ${hy + 5 * s} q ${7 * s} ${7 * s} ${14 * s} 0" fill="none" stroke="${INK}" stroke-width="${3 * s}" stroke-linecap="round"/>`;
    return `<path d="${stem}" fill="none" stroke="${INK}" stroke-width="${12 * s}" stroke-linecap="round"/>` +
      `<path d="${stem}" fill="none" stroke="${K.leaf}" stroke-width="${6 * s}" stroke-linecap="round"/>` +
      (droop ? leaf(x - 18 * s, base - 30 * s, 40) + leaf(x + 14 * s, base - 50 * s, -40 + 90) : leaf(x - 20 * s, base - 50 * s, -30) + leaf(x + 20 * s, base - 80 * s, 30)) +
      `<g transform="rotate(${rot} ${hx} ${hy})">${petals}<circle cx="${hx}" cy="${hy}" r="${18 * s}" fill="${K.sun}" stroke="${INK}" stroke-width="5"/>${eyes}</g>`;
  }
  // a row of flowers between x0 and x1
  const flowers = (x0, x1, base, n = 4, s = 1, opts = {}) => {
    const colors = ['#F05A6E', '#F2B630', '#B57EDC', '#FF8A3D', '#F05A6E'];
    return Array.from({ length: n }, (_, i) =>
      flower(x0 + (x1 - x0) * (n === 1 ? 0.5 : i / (n - 1)), base + (i % 2) * 14 * s, s * (1 - (i % 2) * 0.12),
        Object.assign({ color: colors[i % colors.length] }, opts))).join('');
  };

  // ---------- wheel, sand, rock, ball (book 3 《轮子去哪儿了？》) ----------
  const SAND = '#F2D38B', SAND_DARK = '#D9B466';
  // a loose wheel of 小卡车's (yellow dotted hub); rot turns the dots so it looks like it is rolling
  const looseWheel = (x, y, r = 40, rot = 0) =>
    `<g transform="rotate(${rot} ${x} ${y})"><circle cx="${x}" cy="${y}" r="${r}" fill="#6E6964" stroke="${INK}" stroke-width="8"/>` +
    `<circle cx="${x}" cy="${y}" r="${r * 0.5}" fill="#F2C230" stroke="${INK}" stroke-width="6"/>` +
    [0, 120, 240].map(a => {
      const t = (a - 90) * Math.PI / 180;
      return `<circle cx="${x + Math.cos(t) * r * 0.24}" cy="${y + Math.sin(t) * r * 0.24}" r="${r * 0.08}" fill="${INK}"/>`;
    }).join('') + `</g>`;
  // where 小卡车's wheels are in a scene: actor at cx, base, width w (not flipped). which: 'back' or 'front'
  const wheelAt = (cx, base, w, which = 'back') =>
    ({ x: cx - w / 2 + (which === 'back' ? 170 : 404) * w / 600, y: base - 32 * w / 600, r: 31 * w / 600 });
  const sandPile = (cx, y, w = 520, h = 170) =>
    `<path d="M ${cx - w / 2} ${y + 6} Q ${cx - w * 0.3} ${y - h * 0.9} ${cx} ${y - h} Q ${cx + w * 0.3} ${y - h * 0.9} ${cx + w / 2} ${y + 6} Z" fill="${SAND}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    [[-0.25, 0.45], [0.05, 0.7], [0.22, 0.4], [-0.08, 0.3], [0.3, 0.75], [-0.3, 0.8]].map(([dx, dy]) =>
      `<circle cx="${cx + dx * w}" cy="${y - h + dy * h}" r="5" fill="${SAND_DARK}"/>`).join('');
  const rock = (x, y, s = 1) =>
    `<path d="M ${x - 50 * s} ${y} Q ${x - 60 * s} ${y - 50 * s} ${x - 15 * s} ${y - 62 * s} Q ${x + 30 * s} ${y - 72 * s} ${x + 52 * s} ${y - 30 * s} Q ${x + 62 * s} ${y} ${x + 40 * s} ${y + 4 * s} Z" fill="#A7A29A" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    `<path d="M ${x - 20 * s} ${y - 40 * s} q ${14 * s} ${-8 * s} ${28 * s} ${-4 * s}" fill="none" stroke="#D5D3CF" stroke-width="${6 * s}" stroke-linecap="round"/>`;
  const ball = (x, y, r = 50) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" stroke="${INK}" stroke-width="8"/>` +
    `<path d="M ${x - r} ${y} Q ${x} ${y - r * 0.5} ${x + r} ${y} Q ${x} ${y + r * 0.5} ${x - r} ${y} Z" fill="${K.apple}" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M ${x} ${y - r} Q ${x - r * 0.5} ${y} ${x} ${y + r}" fill="none" stroke="${INK}" stroke-width="6"/>`;
  // a round tag with a number, for counting (1, 2)
  const numberTag = (n, x, y, r = 44) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${K.sun}" stroke="${INK}" stroke-width="7"/>` +
    `<text x="${x}" y="${y + r * 0.42}" text-anchor="middle" font-family="'Noto Sans SC',sans-serif" font-weight="900" font-size="${r * 1.25}" fill="${INK}">${n}</text>`;
  // a thick hand-drawn arrow from (x1,y1) to (x2,y2), bending through (qx,qy)
  const arrow = (x1, y1, x2, y2, qx = (x1 + x2) / 2, qy = (y1 + y2) / 2) => {
    const a = Math.atan2(y2 - qy, x2 - qx), h = 34;
    const p = (d) => `${x2 + Math.cos(a + d) * h} ${y2 + Math.sin(a + d) * h}`;
    return `<path d="M ${x1} ${y1} Q ${qx} ${qy} ${x2} ${y2} M ${p(Math.PI * 0.8)} L ${x2} ${y2} L ${p(-Math.PI * 0.8)}" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
  };

  // ---------- forest and night (book 5 《森林天黑了》) ----------
  // a pointy tree; night = darker colours
  const pine = (x, base, s = 1, night = false) => {
    const g = night ? '#2E5446' : '#3F8F4A', t = night ? '#5C4433' : K.wood;
    return `<rect x="${x - 14 * s}" y="${base - 70 * s}" width="${28 * s}" height="${70 * s}" fill="${t}" stroke="${INK}" stroke-width="7"/>` +
      [[0, 150, 110], [-60, 120, 90], [-110, 90, 70]].map(([dy, hw, hh]) =>
        `<path d="M ${x - hw * s} ${base + (dy - 60) * s} L ${x} ${base + (dy - 60 - hh * 1.9) * s} L ${x + hw * s} ${base + (dy - 60) * s} Z" fill="${g}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`).join('');
  };
  // a row of trees across the scene, mixing pointy and round ones
  const forest = (base, night = false, s = 1, skip = []) =>
    [[90, 1.1, 'p'], [330, 0.9, 'r'], [560, 1.2, 'p'], [800, 0.95, 'p'], [1040, 1.1, 'r'], [1270, 1.25, 'p'], [1510, 0.95, 'p'], [1740, 1.15, 'r']]
      .filter((_, i) => !skip.includes(i))
      .map(([x, k, kind]) => kind === 'p' ? pine(x, base, k * s, night)
        : night ? `<rect x="${x - 16 * k * s}" y="${base - 120 * k * s}" width="${32 * k * s}" height="${120 * k * s}" fill="#5C4433" stroke="${INK}" stroke-width="7"/><circle cx="${x}" cy="${base - 170 * k * s}" r="${85 * k * s}" fill="#2E5446" stroke="${INK}" stroke-width="8"/>`
          : tree(x, base, k * s * 1.2)).join('');
  // a dark veil over everything drawn so far (draw characters after it so they stay bright)
  const dark = (o = 0.35) => `<rect x="0" y="0" width="${W}" height="${H}" fill="#0E1530" opacity="${o}"/>`;
  const moon = (x, y, r = 54) =>
    `<path d="M ${x} ${y - r} A ${r} ${r} 0 1 0 ${x} ${y + r} A ${r * 0.72} ${r} 0 1 1 ${x} ${y - r} Z" fill="#FFF1B8" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  const stars = (list) => list.map(([x, y, s = 1]) =>
    `<path d="M ${x} ${y - 16 * s} Q ${x + 3 * s} ${y - 3 * s} ${x + 16 * s} ${y} Q ${x + 3 * s} ${y + 3 * s} ${x} ${y + 16 * s} Q ${x - 3 * s} ${y + 3 * s} ${x - 16 * s} ${y} Q ${x - 3 * s} ${y - 3 * s} ${x} ${y - 16 * s} Z" fill="#FFE9A8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`).join('');
  // an owl sitting on a branch; (x, y) = where its feet are. sleepy closes its eyes
  function owl(x, y, s = 1, { sleepy = false, branch = true } = {}) {
    const e = (ex) => sleepy
      ? `<path d="M ${ex - 13 * s} ${y - 92 * s} q ${13 * s} ${10 * s} ${26 * s} 0" fill="none" stroke="${INK}" stroke-width="${5 * s}" stroke-linecap="round"/>`
      : `<circle cx="${ex}" cy="${y - 94 * s}" r="${19 * s}" fill="#FFE27A" stroke="${INK}" stroke-width="5"/><circle cx="${ex + 2 * s}" cy="${y - 92 * s}" r="${8 * s}" fill="${INK}"/>`;
    return (branch ? `<path d="M ${x - 160 * s} ${y + 4 * s} Q ${x} ${y - 10 * s} ${x + 170 * s} ${y + 10 * s}" fill="none" stroke="${INK}" stroke-width="${26 * s}" stroke-linecap="round"/><path d="M ${x - 160 * s} ${y + 4 * s} Q ${x} ${y - 10 * s} ${x + 170 * s} ${y + 10 * s}" fill="none" stroke="#8A5A33" stroke-width="${14 * s}" stroke-linecap="round"/>` : '') +
      `<path d="M ${x - 46 * s} ${y - 120 * s} L ${x - 40 * s} ${y - 150 * s} L ${x - 20 * s} ${y - 128 * s} Q ${x} ${y - 134 * s} ${x + 20 * s} ${y - 128 * s} L ${x + 40 * s} ${y - 150 * s} L ${x + 46 * s} ${y - 120 * s} Q ${x + 62 * s} ${y - 40 * s} ${x} ${y} Q ${x - 62 * s} ${y - 40 * s} ${x - 46 * s} ${y - 120 * s} Z" fill="#9C6B43" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
      `<ellipse cx="${x}" cy="${y - 40 * s}" rx="${28 * s}" ry="${34 * s}" fill="#E9CFA8" stroke="${INK}" stroke-width="5"/>` +
      e(x - 22 * s) + e(x + 22 * s) +
      `<path d="M ${x - 7 * s} ${y - 78 * s} L ${x + 7 * s} ${y - 78 * s} L ${x} ${y - 64 * s} Z" fill="#F2B630" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` +
      `<path d="M ${x - 14 * s} ${y + 2 * s} v ${10 * s} M ${x + 14 * s} ${y + 2 * s} v ${10 * s}" stroke="#F2B630" stroke-width="${6 * s}" stroke-linecap="round"/>`;
  }
  // two glowing eyes in the dark
  const glowEyes = (x, y, s = 1) => [x - 26 * s, x + 26 * s].map(ex =>
    `<circle cx="${ex}" cy="${y}" r="${24 * s}" fill="#FFE27A" opacity=".35"/><circle cx="${ex}" cy="${y}" r="${15 * s}" fill="#FFE27A" stroke="${INK}" stroke-width="4"/><circle cx="${ex}" cy="${y}" r="${6 * s}" fill="${INK}"/>`).join('');
  // little curved lines around something that is shaking (a tree crown)
  const shake = (x, y, r) => [[-1, -0.3], [-1.05, 0.25], [1, -0.3], [1.05, 0.25]].map(([d, k]) => {
    const sx = x + d * r, sy = y + k * r;
    return `<path d="M ${sx} ${sy - 30} Q ${sx + d * 26} ${sy} ${sx} ${sy + 30}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  }).join('');

  // ---------- put a character into the scene ----------
  // cx = middle of the character, base = the ground line under its wheels, w = width,
  // rot = tilt in degrees (use hillAngle(cx) on a slope), opts = Cars.draw options,
  // behind / front = extra drawing in the character's own 600 x 340 canvas (e.g. apples in 小卡车's truck bed)
  function actor(key, { cx, base, w = 600, rot = 0, behind = '', front = '', ...opts }) {
    const h = w * 340 / 600;
    const inner = (s) => `<svg width="${w}" height="${h}" viewBox="0 0 600 340" overflow="visible">${s}</svg>`;
    return `<g transform="translate(${cx} ${base}) rotate(${rot}) translate(${-w / 2} ${-h * 330 / 340})">` +
      (behind ? inner(behind) : '') + Cars.draw(key, Object.assign({}, opts, { width: w })) + (front ? inner(front) : '') + `</g>`;
  }
  // where a point of a character ends up in the scene. a = the same options given to actor() (cx, base, w, flip).
  // p = a name from Cars.characters[key].points (e.g. 'bucket', 'bell', 'lamp') or [x, y] in the 600 x 340 canvas.
  //   Scenes.at('anan', { cx: 700, base: 560, w: 600 }, 'bucket')  ->  { x, y }
  //   Scenes.at('yeye', o, Cars.ladderTip(50, 480))  ->  top of 爷爷's raised ladder
  function at(key, a, p) {
    const c = Cars.characters[(Cars.alias || {})[key] || key], w = a.w || 600, k = c.scale || 1, dy = c.dy || 0;
    let [x, y] = typeof p === 'string' ? c.points[p] : p;
    if (a.flip) x = 600 - x;
    if (typeof p === 'string') y += dy;
    x = 300 + (x - 300) * k; y = 330 + (y - 330) * k;
    return { x: a.cx - w / 2 + x * w / 600, y: a.base - (330 - y) * w / 600 };
  }
  // a truck-bed load of apples for 小卡车 (draw it "behind" so the bed covers the bottom halves)
  const lingApples = () => [110, 160, 210, 260, 305].map((x, i) => apple(x, 170 - (i % 2) * 10, 24)).join('');

  const api = { svg, sky, flat, makeHill, farHills, sun, cloud, tree, appleTree, apple, house, heart, sweat, motion, dust, sfx, actor, lingApples,
    road, hole, dirt, drop, spout, puddle, stream, ditch, guide, beam, flower, flowers,
    at, looseWheel, wheelAt, sandPile, rock, ball, numberTag, arrow, pine, forest, dark, moon, stars, owl, glowEyes, shake, colors: K, W, H };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Scenes = api;
})(typeof window !== 'undefined' ? window : globalThis);

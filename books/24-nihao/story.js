/* 《你好，农场！》 可定制书架 24 · 新词：你好  (故事单: 故事单.md)
   用到的车：挖掘机、拖拉机（小鸡、小猪、小羊是这本书自己画的）
   {挖}第一次去{拖}的农场，害羞，躲在草堆后面不敢说话。小鸡、小猪、小羊都来说“你好”。
   {拖}说“我们一起说”，{挖}终于大声说“你好！”，小动物们也都回“你好！”。
   地图：农场的大门在左边，草堆也在左边；红谷仓、{拖}和小动物在右边。时间：早上 → 中午 → 傍晚 → 第二天早上。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320', PINK = '#F7A8B8', PINK_DARK = '#E98399', WOOL = '#FFFFFF', FACE = '#5A5550';
  const STRAW = '#F2C94C', STRAW_DARK = '#D9A92E', BARN = '#C8442F', BARN_DARK = '#9E2F20', WOOD = '#B7793F';

  // ---------- local props ----------
  // a red barn; (x, base) = middle of its bottom edge
  function barn(x, base, s = 1) {
    const w = 300 * s, h = 210 * s, x0 = x - w / 2;
    return `<rect x="${x0}" y="${base - h}" width="${w}" height="${h}" fill="${BARN}" stroke="${INK}" stroke-width="8"/>` +
      `<path d="M ${x0 - 24 * s} ${base - h + 6} L ${x0 + 40 * s} ${base - h - 90 * s} L ${x0 + w - 40 * s} ${base - h - 90 * s} L ${x0 + w + 24 * s} ${base - h + 6} Z" fill="${BARN_DARK}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      `<rect x="${x - 60 * s}" y="${base - 130 * s}" width="${120 * s}" height="${130 * s}" fill="#F7F0E2" stroke="${INK}" stroke-width="7"/>` +
      `<path d="M ${x - 60 * s} ${base - 130 * s} L ${x + 60 * s} ${base} M ${x + 60 * s} ${base - 130 * s} L ${x - 60 * s} ${base}" stroke="${INK}" stroke-width="7"/>` +
      `<circle cx="${x}" cy="${base - h - 30 * s}" r="${24 * s}" fill="#F7F0E2" stroke="${INK}" stroke-width="7"/>`;
  }
  // a low wooden fence from x0 to x1 standing on y
  function fence(x0, x1, y, h = 80) {
    let posts = '';
    for (let x = x0; x <= x1; x += 64) posts += `<rect x="${x - 9}" y="${y - h}" width="18" height="${h}" rx="4" fill="${WOOD}" stroke="${INK}" stroke-width="6"/>`;
    const rail = (yy) => `<rect x="${x0 - 10}" y="${yy}" width="${x1 - x0 + 20}" height="14" rx="4" fill="${WOOD}" stroke="${INK}" stroke-width="6"/>`;
    return rail(y - h + 18) + rail(y - h + 50) + posts;
  }
  // a round haystack; (x, base) = middle of its bottom
  function haystack(x, base, w = 260, h = 210) {
    let straws = '';
    for (let i = 0; i < 9; i++) {
      const sx = x - w * 0.36 + (i * w * 0.09), sy = base - h * 0.25 - ((i * 37) % 5) * h * 0.11;
      straws += `<path d="M ${sx} ${sy} q 10 -22 4 -40" fill="none" stroke="${STRAW_DARK}" stroke-width="6" stroke-linecap="round"/>`;
    }
    return `<path d="M ${x - w / 2} ${base} Q ${x - w / 2} ${base - h} ${x} ${base - h} Q ${x + w / 2} ${base - h} ${x + w / 2} ${base} Z" fill="${STRAW}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + straws;
  }
  // ---------- the animals (simple and round) ----------
  // 小鸡: a round yellow chick; (x, base) = under its feet. flip: looks left. say: beak open
  function chick(x, base, s = 1, { flip = false, say = false } = {}) {
    const d = flip ? -1 : 1, sw = Math.min(11, Math.max(4, 5.5 * s)), cx = x, cy = base - 32 * s;
    const P = (dx, dy) => `${cx + dx * d * s} ${cy + dy * s}`;
    const ex = cx + 11 * d * s, ey = cy - 8 * s;
    const beak = say
      ? `<path d="M ${P(24, -8)} L ${P(44, -6)} L ${P(25, -1)} Z" fill="#FF9F2E" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>` +
        `<path d="M ${P(24, 3)} L ${P(40, 8)} L ${P(23, 10)} Z" fill="#FF9F2E" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>`
      : `<path d="M ${P(24, -6)} L ${P(44, 0)} L ${P(24, 6)} Z" fill="#FF9F2E" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>`;
    return [-7, 7].map(k => `<path d="M ${cx + k * s} ${base - 6 * s} V ${base} M ${cx + (k - 5) * s} ${base} H ${cx + (k + 5) * s}" stroke="#FF9F2E" stroke-width="${Math.max(3, 4 * s)}" stroke-linecap="round"/>`).join('') +
      `<path d="M ${P(-24, -4)} L ${P(-44, -14)} L ${P(-40, 4)} Z" fill="#FFD34E" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${28 * s}" fill="#FFD34E" stroke="${INK}" stroke-width="${sw}"/>` +
      `<ellipse cx="${cx + 6 * d * s}" cy="${cy + 9 * s}" rx="${15 * s}" ry="${12 * s}" fill="#FFF1B8"/>` +
      `<path d="M ${P(-16, -2)} Q ${P(-10, 18)} ${P(8, 12)} Q ${P(2, -6)} ${P(-16, -2)} Z" fill="#FFD34E" stroke="${INK}" stroke-width="${sw * 0.8}" stroke-linejoin="round"/>` +
      `<path d="M ${P(-4, -28)} q ${4 * d * s} ${-14 * s} ${12 * d * s} ${-8 * s}" fill="none" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>` +
      beak + `<circle cx="${ex}" cy="${ey}" r="${5 * s}" fill="${INK}"/><circle cx="${ex + 1.6 * d * s}" cy="${ey - 1.8 * s}" r="${1.7 * s}" fill="#FFFFFF"/>` +
      `<circle cx="${cx + 13 * d * s}" cy="${cy + 4 * s}" r="${4 * s}" fill="#F59AA6" opacity=".8"/>`;
  }
  // 小猪: a pink round pig; (x, base) = middle under its feet
  function pig(x, base, s = 1, { flip = false, say = false } = {}) {
    const d = flip ? -1 : 1, sw = Math.min(11, Math.max(5, 5.5 * s)), X = (dx) => x + dx * d * s, Y = (dy) => base - dy * s;
    const leg = (dx) => `<rect x="${X(dx) - 10 * s}" y="${Y(34)}" width="${20 * s}" height="${34 * s}" rx="${6 * s}" fill="${PINK}" stroke="${INK}" stroke-width="${sw}"/>`;
    const hx = X(58), hy = Y(72);
    return leg(-44) + leg(-18) + leg(20) + leg(44) +
      `<path d="M ${X(-66)} ${Y(64)} q ${-22 * d * s} ${-4 * s} ${-16 * d * s} ${14 * s} q ${8 * d * s} ${12 * s} ${-10 * d * s} ${16 * s}" fill="none" stroke="${INK}" stroke-width="${5 * s}" stroke-linecap="round"/>` +
      `<ellipse cx="${x}" cy="${Y(64)}" rx="${74 * s}" ry="${44 * s}" fill="${PINK}" stroke="${INK}" stroke-width="${sw + 1}"/>` +
      `<path d="M ${hx - 26 * d * s} ${hy - 22 * s} L ${hx - 32 * d * s} ${hy - 52 * s} L ${hx - 6 * d * s} ${hy - 32 * s} Z" fill="${PINK_DARK}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
      `<circle cx="${hx}" cy="${hy}" r="${38 * s}" fill="${PINK}" stroke="${INK}" stroke-width="${sw + 1}"/>` +
      `<path d="M ${hx + 6 * d * s} ${hy - 30 * s} L ${hx + 14 * d * s} ${hy - 60 * s} L ${hx + 28 * d * s} ${hy - 26 * s} Z" fill="${PINK_DARK}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
      `<ellipse cx="${hx + 32 * d * s}" cy="${hy + 8 * s}" rx="${14 * s}" ry="${18 * s}" fill="${PINK_DARK}" stroke="${INK}" stroke-width="${sw}"/>` +
      `<circle cx="${hx + 29 * d * s}" cy="${hy + 2 * s}" r="${3 * s}" fill="${INK}"/><circle cx="${hx + 35 * d * s}" cy="${hy + 14 * s}" r="${3 * s}" fill="${INK}"/>` +
      `<circle cx="${hx + 8 * d * s}" cy="${hy - 10 * s}" r="${5.5 * s}" fill="${INK}"/>` +
      (say ? `<ellipse cx="${hx + 8 * d * s}" cy="${hy + 22 * s}" rx="${7 * s}" ry="${8 * s}" fill="#7A2E22" stroke="${INK}" stroke-width="4"/>`
        : `<path d="M ${hx - 4 * d * s} ${hy + 18 * s} q ${10 * d * s} ${10 * s} ${20 * d * s} 0" fill="none" stroke="${INK}" stroke-width="${4.5 * s}" stroke-linecap="round"/>`) +
      `<circle cx="${hx - 14 * d * s}" cy="${hy + 10 * s}" r="${7 * s}" fill="#F05A6E" opacity=".5"/>`;
  }
  // 小羊: a fluffy white sheep with a grey face; (x, base) = middle under its feet
  function sheep(x, base, s = 1, { flip = false, say = false } = {}) {
    const d = flip ? -1 : 1, sw = Math.min(11, Math.max(5, 5.5 * s)), X = (dx) => x + dx * d * s, Y = (dy) => base - dy * s;
    const leg = (dx) => `<rect x="${X(dx) - 8 * s}" y="${Y(50)}" width="${16 * s}" height="${50 * s}" rx="${6 * s}" fill="${FACE}" stroke="${INK}" stroke-width="${sw}"/>`;
    const puffs = [[-52, 80, 30], [-26, 104, 30], [8, 110, 32], [40, 98, 30], [56, 74, 28], [30, 56, 32], [-8, 54, 32], [-44, 56, 30], [0, 80, 36]]
      .map(([dx, dy, r]) => `<circle cx="${X(dx)}" cy="${Y(dy)}" r="${r * s}" fill="${WOOL}" stroke="${INK}" stroke-width="${sw}"/>`).join('');
    const inner = `<ellipse cx="${X(0)}" cy="${Y(80)}" rx="${60 * s}" ry="${36 * s}" fill="${WOOL}"/>`;
    const hx = X(76), hy = Y(96);
    return leg(-40) + leg(-14) + leg(18) + leg(42) + puffs + inner +
      `<ellipse cx="${hx - 20 * d * s}" cy="${hy - 6 * s}" rx="${22 * s}" ry="${10 * s}" fill="${FACE}" stroke="${INK}" stroke-width="${sw}" transform="rotate(${-25 * d} ${hx - 20 * d * s} ${hy - 6 * s})"/>` +
      `<ellipse cx="${hx}" cy="${hy}" rx="${26 * s}" ry="${32 * s}" fill="${FACE}" stroke="${INK}" stroke-width="${sw}"/>` +
      `<circle cx="${hx - 6 * d * s}" cy="${hy - 32 * s}" r="${14 * s}" fill="${WOOL}" stroke="${INK}" stroke-width="${sw}"/>` +
      `<circle cx="${hx + 10 * d * s}" cy="${hy - 28 * s}" r="${12 * s}" fill="${WOOL}" stroke="${INK}" stroke-width="${sw}"/>` +
      `<circle cx="${hx + 10 * d * s}" cy="${hy - 4 * s}" r="${7 * s}" fill="#FFFFFF"/><circle cx="${hx + 12 * d * s}" cy="${hy - 4 * s}" r="${3.5 * s}" fill="${INK}"/>` +
      (say ? `<ellipse cx="${hx + 10 * d * s}" cy="${hy + 18 * s}" rx="${6 * s}" ry="${7 * s}" fill="#7A2E22" stroke="${INK}" stroke-width="3"/>`
        : `<path d="M ${hx + 2 * d * s} ${hy + 16 * s} q ${8 * d * s} ${8 * s} ${16 * d * s} 0" fill="none" stroke="#FFFFFF" stroke-width="${4 * s}" stroke-linecap="round"/>`);
  }

  // ---------- the farm, far away (soft, no ink) ----------
  const FIELD = { morning: ['#C9D98A', '#A98A5E', '#E9D28A'], noon: ['#C6DC7C', '#B08A5A', '#F0D67E'], dusk: ['#A99A5A', '#8A6A50', '#D0A860'] };
  const at = (x, y, s, body, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${body}</g>`;
  // a field with rows that run away to the point (vx, vy); from x0..x1 at the bottom y to t0..t1 at the top yt
  function rowsField(t0, t1, yt, x0, x1, y, color, line, n = 7) {
    let s = `<path d="M ${t0} ${yt} H ${t1} L ${x1} ${y} H ${x0} Z" fill="${color}"/>`;
    for (let i = 1; i < n; i++) { const k = i / n; s += `<path d="M ${t0 + (t1 - t0) * k} ${yt} L ${x0 + (x1 - x0) * k} ${y}" stroke="${line}" stroke-width="7" opacity=".55"/>`; }
    return s;
  }
  const farBarn = (x, base, s, c = '#D0604E', r = '#A9473A') => at(x, base, s, `<rect x="-90" y="-120" width="180" height="122" fill="${c}"/><path d="M -104 -116 L -62 -170 H 62 L 104 -116 Z" fill="${r}"/><rect x="-34" y="-74" width="68" height="76" fill="#F7E8D2"/><path d="M -34 -74 L 34 2 M 34 -74 L -34 2" stroke="${r}" stroke-width="7"/><circle cy="-134" r="13" fill="#F7E8D2"/><rect x="112" y="-170" width="50" height="172" rx="24" fill="#E4E0D6"/>`);
  // the farm behind everything: hills, patchwork fields, barn on the right
  const farm = (time, g, { sunAt, r = 56, barnAt = [1640, 1], hills = 0.7 } = {}) => { const F = FIELD[time]; return S.land(time, g, { sunAt, r, hills }) +
    `<path d="M 300 ${g - 34} Q 560 ${g - 96} 860 ${g - 60} L 900 ${g - 34} Z" fill="${F[2]}"/><path d="M 820 ${g - 34} Q 1060 ${g - 100} 1330 ${g - 66} L 1380 ${g - 34} Z" fill="${F[0]}"/>` + (barnAt ? farBarn(barnAt[0], g - 24, barnAt[1], ...(time === 'dusk' ? ['#A94A48', '#7E3540'] : [])) : ''); };
  const cabbage = (x, y, s = 1) => at(x, y, s, `<circle cy="-24" r="28" fill="#7CC46A" stroke="${INK}" stroke-width="6"/><path d="M 0 -50 V -4 M -20 -36 Q 0 -20 20 -36" fill="none" stroke="#4E9A3A" stroke-width="5" stroke-linecap="round"/>`);
  const straw = (list) => list.map(([x, y, a, l = 60]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M ${-l / 2} 0 Q 0 -10 ${l / 2} 0" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M ${-l / 2} 0 Q 0 -10 ${l / 2} 0" fill="none" stroke="${STRAW}" stroke-width="8" stroke-linecap="round"/></g>`).join('');
  const rays = (x, y, r1, n = 20, c = '#FFFFFF', o = 0.35) => `<g opacity="${o}">` + Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, d = Math.PI / n * 0.5; return `<path d="M ${x} ${y} L ${x + Math.cos(a - d) * r1} ${y + Math.sin(a - d) * r1} L ${x + Math.cos(a + d) * r1} ${y + Math.sin(a + d) * r1} Z" fill="${c}"/>`; }).join('') + '</g>';
  // red cheeks when {挖} is shy; d = S.digger(…), k = its width / 600
  const blush = (d, k) => [[236, 246], [329, 246]].map(p => { const q = d.P(...p); return `<ellipse cx="${q.x}" cy="${q.y}" rx="${13 * k}" ry="${7.5 * k}" fill="#FFB3B8" opacity=".9"/>`; }).join('');
  const shy = (o, pose) => { const d = S.digger(o, pose); return d.svg + blush(d, o.w / 600); };
  const FOLD = { elbow: [418, 108], wrist: [462, 226], rot: 10 }; // the arm pulled in, small

  // ---------- the pictures ----------
  const pic = {};

  // cover: everybody says hello
  pic[0] = () => farm('noon', 520, { sunAt: [1010, 110], barnAt: [1700, 1.6] }) + S.puff(660, 90, 0.9) + S.puff(1330, 120, 0.7) + haystack(190, 610, 480, 390) + `<path d="M 0 600 Q 900 560 1920 610 V 700 H 0 Z" fill="#74BC4E"/>` +
    S.shadow(400, 632, 460) + S.digger({ cx: 510, base: 630, w: 840 }, { elbow: [440, 62], wrist: [528, -6], rot: 140 }).svg + S.shadow(1460, 602, 520) + A('tuolaji', { cx: 1440, base: 600, w: 680, flip: true }) +
    chick(800, 676, 2.1, { say: true }) + pig(1090, 680, 1.55, { flip: true, say: true }) + sheep(1770, 684, 1.55, { flip: true }) + S.heart(1000, 330, 1.7);
  // 1 远景: the whole farm in the morning
  pic[1] = () => {
    const g = 270, line = (y, s, n, x0, dx, f) => Array.from({ length: n }, (_, i) => f ? S.flower(x0 + i * dx, y, s * 0.75, { color: ['#F05A6E', '#F2B630', '#B57EDC'][i % 3] }) : cabbage(x0 + i * dx, y, s)).join('');
    return farm('morning', g, { sunAt: [260, 90], r: 44, barnAt: [1560, 1.15] }) + S.puff(760, 70, 0.8) + S.farTree(80, 246, 0.8, 'morning') + S.farTree(1800, 246, 1, 'morning') +
      rowsField(250, 1130, 300, -420, 1240, 700, '#A9774A', '#7A5634', 12) + `<path d="M 1160 700 Q 1240 480 1340 380 T 1500 262" fill="none" stroke="#E9D9B0" stroke-width="40"/>` +
      line(372, 0.55, 2, 500, 86, false) + line(372, 0.55, 1, 1080, 86, false) + line(468, 0.8, 4, 90, 112, true) + S.shadow(850, 510, 330) + A('tuolaji', { cx: 850, base: 506, w: 420 }) + S.dust(668, 500, 0.8) + line(640, 1.15, 7, 70, 168, false) + S.sfx('突突突', 960, 210, 100, -6) +
      fence(1420, 1880, 540, 74) + S.shadow(1370, 634, 80) + chick(1370, 632, 1.1, { flip: true }) + S.shadow(1545, 622, 190) + pig(1545, 620, 0.95, { flip: true }) + S.shadow(1775, 612, 190) + sheep(1775, 610, 0.95, { flip: true });
  };
  // 2 at the big wooden gate: {挖} comes in
  pic[2] = () => {
    const post = (x) => `<rect x="${x - 26}" y="90" width="52" height="590" rx="10" fill="${WOOD}" stroke="${INK}" stroke-width="10"/><path d="M ${x - 8} 180 v 120 M ${x + 8} 380 v 150" stroke="#8A5A33" stroke-width="7" stroke-linecap="round"/>`;
    return farm('morning', 400, { sunAt: [330, 210], r: 60, barnAt: [1680, 1.2] }) + S.puff(1240, 90, 0.9) + `<path d="M 0 700 V 640 Q 800 640 1180 470 Q 1300 400 1480 384 L 1560 396 Q 1380 440 1330 520 Q 1240 640 1160 700 Z" fill="#E9D9B0"/>` + rowsField(900, 1240, 400, 760, 1080, 520, '#A9774A', '#7A5634', 6) +
      fence(1610, 1930, 510, 66) + pig(1720, 560, 0.55, { flip: true }) + sheep(1850, 554, 0.55, { flip: true }) + chick(1605, 566, 0.65, { flip: true }) + S.shadow(1430, 452, 230) + A('tuolaji', { cx: 1430, base: 450, w: 290, flip: true }) +
      post(130) + S.shadow(480, 664, 480) + A('wajueji', { cx: 590, base: 662, w: 820 }) + post(1080) + `<path d="M 60 110 Q 605 20 1150 110 L 1150 160 Q 605 70 60 160 Z" fill="${WOOD}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>` +
      `<path d="M 540 84 v 40 M 670 84 v 40" stroke="${INK}" stroke-width="8"/>` + `<rect x="490" y="118" width="230" height="110" rx="16" fill="#FFF1D6" stroke="${INK}" stroke-width="9"/>` + chick(560, 212, 1.2) + S.heart(660, 172, 1.2) +
      S.flower(40, 690, 1.2, { color: '#F2B630' }) + S.flower(1190, 690, 1.1, { color: '#F2B630' });
  };
  // 3 特写: a big friendly face
  pic[3] = () => farm('morning', 520, { sunAt: [180, 110], r: 54, barnAt: null }) + S.puff(620, 110, 1) + S.farTree(60, 490, 1.1, 'morning') + `<g>${S.shadow(200, 602, 270)}${A('wajueji', { cx: 270, base: 600, w: 460, expr: 'surprised' })}</g>` + barn(1760, 540, 1.6) +
    S.shadow(1230, 690, 900) + A('tuolaji', { cx: 1220, base: 722, w: 1290, flip: true }) + [1, 0, -1].map(i => `<path d="M ${660 - i * i * 14} ${470 + i * 70} l -60 ${i * 26}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`).join('') + S.flower(1810, 700, 1, { color: '#B57EDC' });
  // 4 behind the haystack, with {挖}
  pic[4] = () => farm('noon', 470, { sunAt: null, barnAt: [1800, 1.1] }) + S.puff(1420, 110, 1) + S.puff(160, 100, 0.9) + chick(1588, 566, 0.7, { flip: true }) + pig(1722, 570, 0.62, { flip: true }) + sheep(1860, 572, 0.6, { flip: true }) + S.shadow(1430, 632, 330) + A('tuolaji', { cx: 1400, base: 630, w: 390, flip: true, expr: 'surprised' }) +
    `<path d="M 0 610 Q 500 580 1150 640 V 700 H 0 Z" fill="#69AE48"/>` + shy({ cx: 400, base: 712, w: 1050, expr: 'worried' }, FOLD) + haystack(880, 712, 740, 640) + straw([[470, 690, 10, 70], [1230, 660, -20, 60], [1290, 690, 14, 70]]) +
    `<path d="M 120 250 q -34 24 -20 60 M 84 220 q -56 40 -34 104" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  // 5 the chick is small, but so close it looks very big
  pic[5] = () => farm('noon', 440, { sunAt: [330, 110], r: 48, barnAt: [1740, 1.3] }) + S.puff(1420, 80, 0.8) + shy({ cx: 340, base: 662, w: 680, expr: 'worried' }, FOLD) + haystack(655, 712, 480, 480) + `<path d="M 780 700 Q 1200 640 1920 660 V 720 H 780 Z" fill="#74BC4E"/>` +
    S.shadow(1300, 684, 440) + chick(1300, 680, 6.2, { flip: true, say: true }) + S.dust(1660, 660, 1.2) + S.motion(1640, 520, 180, 3, 110) + S.sfx('叽叽！', 1060, 180, 130, -6);
  // 6 特别视角: out through the hole in the hay, what {挖} sees
  pic[6] = () => farm('noon', 430, { sunAt: null, barnAt: [1380, 1.2] }) + S.puff(1240, 110, 0.8) + S.puff(560, 90, 0.8) + S.shadow(1120, 640, 560) + pig(1120, 640, 3.1, { flip: true, say: true }) + S.shadow(560, 640, 200) + chick(560, 640, 2.5, { flip: true }) + S.sfx('哼哼！', 640, 230, 130, -6) +
    `<path fill-rule="evenodd" d="M -20 -20 H 1940 V 720 H -20 Z M 330 700 C 220 480 230 230 480 116 S 800 40 960 42 S 1360 34 1500 130 S 1710 480 1590 700 Q 960 640 330 700 Z" fill="#C9962A"/><path fill-rule="evenodd" d="M -20 -20 H 1940 V 720 H -20 Z M 296 734 C 186 480 196 196 459.6 82 S 800 6 960 8 S 1370.2 0 1520.4 96 S 1744 480 1624 734 Q 960 674 296 734 Z" fill="${STRAW}"/><path d="M 330 700 C 220 480 230 230 480 116 S 800 40 960 42 S 1360 34 1500 130 S 1710 480 1590 700 Q 960 640 330 700 Z" fill="none" stroke="${INK}" stroke-width="10"/>` +
    [[120, 120, 70], [60, 300, 100], [190, 420, 80], [90, 560, 60], [220, 640, 30], [1780, 100, 110], [1860, 280, 80], [1730, 480, 95], [1840, 640, 120], [200, 230, 120], [1700, 60, 30]].map(([x, y, a]) => `<path d="M -44 0 Q 0 -14 44 0" transform="translate(${x} ${y}) rotate(${a})" fill="none" stroke="${STRAW_DARK}" stroke-width="9" stroke-linecap="round"/>`).join('') +
    straw([[330, 330, 20, 110], [300, 520, -16, 90], [1620, 300, 160, 110], [1650, 560, 14, 100], [560, 78, 70, 80], [1380, 60, 110, 90]]);
  // 7 over the fence it flies
  pic[7] = () => farm('noon', 500, { sunAt: [480, 100], r: 50, barnAt: [1760, 1.3] }) + S.puff(200, 120, 0.9) + S.puff(1640, 60, 0.7) + shy({ cx: 270, base: 652, w: 540, expr: 'surprised' }, FOLD) + haystack(510, 704, 360, 390) +
    fence(1054, 1500, 650, 130) + S.shadow(1240, 676, 330) + at(1240, 400, 1, sheep(0, 0, 2.5, { flip: true, say: true }), 9) + `<path d="M 1590 250 q 90 60 130 210 M 1560 370 q 60 50 84 150" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>` +
    chick(740, 676, 1.4) + pig(905, 684, 1.1) + S.sfx('咩咩！', 830, 210, 140, -8);
  // 8 大特写: the word will not come out
  pic[8] = () => farm('noon', 420, { sunAt: null, barnAt: null }) + S.puff(180, 90, 1) + shy({ cx: 900, base: 890, w: 1820, expr: 'worried' }, { elbow: [404, 130], wrist: [440, 230], rot: 10 }) +
    sheep(1455, 462, 1.3, { flip: true }) + pig(1812, 446, 1.1, { flip: true }) + chick(1630, 402, 1.4, { flip: true }) + haystack(1600, 720, 900, 330) + S.sfx('……', 1500, 170, 190, 0);
  // 9 face to face, very near
  pic[9] = () => farm('noon', 430, { sunAt: [960, 100], r: 54, barnAt: null }) + S.farTree(860, 400, 1) + S.farTree(1010, 400, 1.2) + sheep(930, 500, 0.9, { flip: true }) + haystack(90, 706, 600, 440) + shy({ cx: 420, base: 706, w: 1020, expr: 'happy' }, FOLD) +
    A('tuolaji', { cx: 1450, base: 738, w: 1100, flip: true }) + chick(1390, 443, 1.4, { flip: true }) + pig(890, 690, 1.05, { flip: true }) + S.heart(990, 250, 2) + S.heart(1080, 170, 1.2);
  // 10 最大的一页: 你好！
  pic[10] = () => farm('noon', 560, { sunAt: null, barnAt: null, hills: 0.5 }) + rays(640, 420, 1900, 22, '#FFE27A', 0.75) + haystack(200, 712, 640, 420) + S.digger({ cx: 640, base: 752, w: 1280 }, { elbow: [440, 74], wrist: [520, 70], rot: 150 }).svg +
    straw([[90, 120, 30, 80], [200, 190, -40, 80], [330, 90, 70, 70], [820, 60, -20, 80], [60, 260, 100, 60], [1010, 430, 40, 80], [1240, 90, 20, 70], [1700, 90, -30, 80], [1850, 210, 60, 60], [960, 640, -10, 80]]) +
    S.sfx('你好！', 1530, 400, 250, -7) + chick(1190, 676, 1.7, { flip: true }) + pig(1430, 682, 1.35, { flip: true }) + sheep(1700, 684, 1.35, { flip: true });
  // 11 三格: hello, hello, hello
  pic[11] = () => {
    const face = (t, c, x, y, w = 26) => rays(304, 420, 900, 14, '#FFFFFF', 0.3);
    return S.panels([
      () => `<rect width="620" height="700" fill="#A9DCF2"/>` + face() + `<path d="M -10 560 Q 300 520 620 560 V 700 H -10 Z" fill="#84C95A"/>` + S.flower(70, 620, 1) + chick(320, 590, 4.4, { flip: true, say: true }) + S.sfx('你好！', 300, 190, 150, -8),
      () => `<rect width="620" height="700" fill="#FFE3B0"/>` + face() + `<path d="M -10 540 Q 300 580 620 540 V 700 H -10 Z" fill="#B98A5A"/><path d="M -10 610 Q 300 640 620 600" fill="none" stroke="#9A6E42" stroke-width="9"/>` + pig(310, 600, 2.65, { flip: true, say: true }) + S.sfx('你好！', 310, 190, 150, 5),
      () => `<rect width="620" height="700" fill="#C9E8B4"/>` + face() + fence(-20, 640, 540, 130) + `<path d="M -10 540 Q 300 530 620 540 V 700 H -10 Z" fill="#74BC4E"/>` + sheep(340, 610, 2.5, { flip: true, say: true }) + S.sfx('你好！', 300, 180, 150, -5)
    ]);
  };
  // 12 傍晚: everybody plays
  pic[12] = () => {
    const d = S.digger({ cx: 800, base: 664, w: 940 }, { elbow: [452, 66], wrist: [548, 40], rot: 66 }), m = d.mouth;
    return farm('dusk', 480, { sunAt: [1440, 270], r: 90, barnAt: [1800, 1.4] }) + S.puff(480, 90, 1, 'dusk') + S.shadow(1690, 532, 320) + A('tuolaji', { cx: 1680, base: 530, w: 400, flip: true }) + `<path d="M 0 610 Q 900 570 1920 620 V 700 H 0 Z" fill="#6F9444"/>` +
      S.shadow(200, 650, 240) + at(210, 520, 1, sheep(0, 0, 1.6, { say: true }), -14) + S.shadow(680, 668, 480) + d.svg + chick(m.x + 4, m.y + 6, 1.8, { say: true }) +
      `<ellipse cx="1350" cy="664" rx="230" ry="30" fill="#8A5A33" stroke="${INK}" stroke-width="8"/>` + pig(1350, 668, 1.6, { flip: true }) + [[1150, 600, 13], [1140, 545, 10], [1530, 580, 14], [1560, 630, 10], [1120, 640, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8A5A33" stroke="${INK}" stroke-width="6"/>`).join('') +
      S.heart(870, 90, 1.5) + S.heart(1280, 170, 1.7) + S.heart(330, 230, 1.4) + S.heart(1230, 380, 1.1);
  };
  // 13 the next morning: over the little hill he comes
  pic[13] = () => farm('morning', 470, { sunAt: [330, 230], r: 130, barnAt: [1640, 1.2] }) + S.puff(1330, 80, 0.8) + S.shadow(1330, 484, 220) + A('tuolaji', { cx: 1320, base: 482, w: 300, flip: true }) +
    `<path d="M -10 440 Q 420 400 700 480 T 1080 720 H -10 Z" fill="#8CC46B" stroke="${INK}" stroke-width="9"/><path d="M -10 490 Q 420 450 660 530 T 960 720 H 760 Q 600 580 -10 570 Z" fill="#EBDAB0"/>` +
    A('wajueji', { cx: 440, base: 462, w: 660, rot: 4 }) + S.sfx('你好！', 960, 190, 170, -7) + S.shadow(1180, 662, 130) + chick(1180, 648, 1.7, { flip: true, say: true }) + S.shadow(1410, 680, 220) + pig(1410, 676, 1.35, { flip: true, say: true }) + S.shadow(1720, 672, 220) + sheep(1720, 650, 1.35, { flip: true, say: true }) +
    `<path d="M 1530 600 h 40 M 1530 640 h 30 M 1830 550 h 60 M 1836 600 h 50" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>` + S.flower(60, 690, 1) + S.flower(170, 690, 0.8, { color: '#F2B630' });

  const book = {
    title: '你好，农场！', word: '你好', cars: ['wajueji', 'tuolaji'],
    sub: '{挖}和{拖}的故事　新词：你好',
    cover: {
      label: '{拖}的农场：{挖:车}在左边的草堆前举起手臂打招呼，{拖:车}在右边笑，小鸡、小猪、小羊站在前面，后面是红色的谷仓。',
      scene: pic[0](),
      note: '陪读提示：每次读到红色的“你好”，就挥挥手说一遍。'
    },
    pages: [
      {
        lines: ['{拖}住在农场里，', '突突突，种菜种花。'],
        label: '远远地看整个农场：一排一排的青菜和小花，{拖:车}在田里突突突地开，谷仓旁边有小鸡、小猪和小羊。',
        scene: pic[1](),
        note: '学拖拉机的声音：突突突！农场里有哪些小动物？'
      },
      {
        lines: ['今天，{挖}第一次', '来{拖}的农场。'],
        label: '农场的大木门：{挖:车}从门口开进来，{拖:车}和谷仓在远处小小的。',
        scene: pic[2](),
        note: '你第一次去别人家，会怎么样？'
      },
      {
        lines: ['“你好呀，{挖}！”', '{拖}笑着说。'],
        label: '{拖:车}的大特写：它笑着打招呼，左边小小的{挖:车}吓了一跳。',
        scene: pic[3](),
        note: '{拖}说了什么？学一学：你好呀！'
      },
      {
        lines: ['{挖}躲在草堆后面，', '不敢说话。'],
        label: '我们在草堆的后面：{挖:车}缩在又高又大的草堆后面，脸红红的，{拖:车}在草堆的另一边找它。',
        scene: pic[4](),
        note: '{挖}怎么了？（害羞，不敢说话）'
      },
      {
        lines: ['小鸡跑过来：', '“叽叽，你好！”'],
        label: '小黄鸡跑到最前面，看起来很大，对着草堆说你好。{挖:车}从草堆后面探出头来。',
        scene: pic[5](),
        note: '学小鸡叫：叽叽，你好！'
      },
      {
        lines: ['小猪跑过来：', '“哼哼，你好！”'],
        label: '从草堆的洞里往外看（{挖}看见的）：小粉猪跑到面前来说你好，小鸡在旁边。',
        scene: pic[6](),
        note: '学小猪叫：哼哼，你好！'
      },
      {
        lines: ['小羊跑过来：', '“咩咩，你好！”'],
        label: '小白羊从篱笆上跳过来说你好，小鸡和小猪抬头看，{挖:车}躲在左边的草堆后面。',
        scene: pic[7](),
        note: '学小羊叫：咩咩，你好！'
      },
      {
        lines: ['{挖}想说“你好”，', '可是说不出来。'],
        label: '{挖:车}的大特写：脸红红的，旁边只有“……”。小鸡、小猪、小羊在草堆那边等着。',
        scene: pic[8](),
        note: '你害羞的时候会怎么样？'
      },
      {
        lines: ['{拖}说：“别怕，', '我们一起说：你好！”'],
        label: '{拖:车}开到{挖:车}身边，两个面对面，{拖}笑着说话，小鸡站在{拖}的车头上，中间有小红心。',
        scene: pic[9](),
        note: '{拖}说什么了？我们也一起说：你好！'
      },
      {
        lines: ['{挖}吸一口气，', '大声说：“你好！”'],
        label: '最大的一页：{挖:车}从草堆后面冲出来，举起长手臂，大声说“你好！”，稻草飞得到处都是。',
        scene: pic[10](),
        note: '一起大声说：你好！'
      },
      {
        lines: ['“你好！你好！你好！”', '小动物们都笑了。'],
        label: '三格：小鸡、小猪、小羊一个一个笑着说“你好！”。',
        scene: pic[11](),
        note: '指一指：谁在说“你好”？'
      },
      {
          lines: ['{挖}和小动物们，', '玩得真开心！'],
          label: '傍晚，小鸡站在{挖:车}高高举起的铲斗上，小猪在泥水里玩，小羊跳得高高的，{拖:车}在后面笑，到处是小红心。',
          scene: pic[12](),
          note: '小鸡站在哪里？（铲斗上）'
        },
      {
        lines: ['第二天，{挖}一来，', '就大声说：“你好！”'],
        label: '第二天早上，大太阳升起来，{挖:车}开上小山坡，大声说“你好！”，小鸡、小猪、小羊跑过来，{拖:车}在远处等着。',
        scene: pic[13](),
        note: '明天你见到朋友，会说什么？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“你好”？',
      note: '答案：正文里一共 11 个“你好”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <path d="M 20 470 H 600" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
        <g transform="translate(20 265)">${Cars.draw('wajueji', { width: 360 })}</g>
        ${chick(470, 470, 1.6, { flip: true, say: true })}
        <path d="M 330 120 Q 330 60 400 60 H 540 Q 600 60 600 120 Q 600 180 540 180 H 470 L 440 230 L 440 180 H 400 Q 330 180 330 120 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
        ${S.heart(465, 125, 1.4)}
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'nihao' }, book));
})();

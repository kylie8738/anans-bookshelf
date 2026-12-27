/* 《小鸟》 可定制书架 · 新词：小鸟  (故事: docs/十个新故事.md 第 6 个)
   用到的车：挖掘机、小卡车、消防车
   {消}、{挖}、{卡}。大风把一只小鸟吹下鸟窝，{挖}用铲斗轻轻托起小鸟，{卡}陪着，{消}的梯子帮忙送回鸟窝。 */
(function () {
  const S = Scenes;
  const INK = '#262320';

  // ---------- the place: flower fields with windmills. The big tree with the nest stands on the right.
  // The first day: morning (1), a windy moment (2), noon (3-8), sunset (9-10), night (11). The next morning: 12.
  const CHICK = '#FFD34E', CHICK_BELLY = '#FFF1B8', MOM = '#E9773C', MOM_BELLY = '#FFD9B0', BEAK = '#FF9F2E', PINK = '#F59AA6';
  const NEST = '#A8743F', NEST_DARK = '#7A5634';
  const LIGHT = { // leaves, light leaves, bark, dark bark, path, lawn
    morning: ['#57A04A', '#7DBE5C', '#B7793F', '#8F5A2C', '#EBD9B4', '#97CC72'],
    noon: ['#4E9A3A', '#74B84E', '#B7793F', '#8F5A2C', '#EFDDB6', '#90D265'],
    dusk: ['#55803D', '#86A04B', '#A0673A', '#774726', '#D9B58E', '#8DA957'],
    night: ['#2B5A45', '#39714F', '#6B4C3C', '#523A30', '#6A7488', '#457A52'],
    rain: ['#4C8A4A', '#6AA558', '#A06E40', '#7D5230', '#D3C8AE', '#80B26A']
  };
  const inkOf = (s) => (s < 1.4 ? Math.max(4, 5.5 * s) : 7.7 + (s - 1.4) * 1.5); // big drawings do not get clumsy thick lines

  // ---------- birds and nest ----------
  // a round little bird; (x, y) = the middle under its feet. flip: looks left. up: turns the eye up
  // pose: happy (smiling eyes) | look (open eyes) | sad (open eyes, brows, a tear) | sing (beak open, happy eyes)
  // fly: wings up, no feet. mom: the bigger orange mother bird. rot: turned around its middle
  function bird(x, y, s = 1, { flip = false, pose = 'look', fly = false, mom = false, rot = 0, ink } = {}) {
    const d = flip ? -1 : 1, sw = ink || inkOf(s);
    const col = mom ? MOM : CHICK, belly = mom ? MOM_BELLY : CHICK_BELLY;
    const cx = x, cy = y - 30 * s, R = 28 * s;
    const P = (dx, dy) => `${cx + dx * d * s} ${cy + dy * s}`;
    const ex = cx + 11 * d * s, ey = cy - 8 * s;
    const open = pose === 'sing' || pose === 'sad';
    const beak = open
      ? `<path d="M ${P(24, -6)} L ${P(44, -8)} L ${P(25, 1)} Z" fill="${BEAK}" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>` +
        `<path d="M ${P(24, 5)} L ${P(40, 13)} L ${P(21, 14)} Z" fill="${BEAK}" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>`
      : `<path d="M ${P(24, -6)} L ${P(44, 0)} L ${P(24, 6)} Z" fill="${BEAK}" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>`;
    const eye = pose === 'happy' || pose === 'sing'
      ? `<path d="M ${ex - 6 * s} ${ey + 2 * s} Q ${ex} ${ey - 7 * s} ${ex + 6 * s} ${ey + 2 * s}" fill="none" stroke="${INK}" stroke-width="${sw * 0.8}" stroke-linecap="round"/>`
      : `<circle cx="${ex}" cy="${ey}" r="${5.4 * s}" fill="${INK}"/><circle cx="${ex + 1.6 * d * s}" cy="${ey - 1.8 * s}" r="${1.9 * s}" fill="#FFFFFF"/>`;
    const sad = pose === 'sad'
      ? `<path d="M ${ex - 9 * d * s} ${ey - 10 * s} L ${ex + 5 * d * s} ${ey - 14 * s}" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>` +
        `<path d="M ${ex - 3 * d * s} ${ey + 8 * s} q ${4 * s} ${7 * s} 0 ${10 * s} q ${-4 * s} ${-3 * s} 0 ${-10 * s} Z" fill="#7FC4EE" stroke="${INK}" stroke-width="${sw * 0.45}"/>`
      : '';
    const wing = fly
      ? `<path d="M ${P(-4, -12)} Q ${P(-14, -62)} ${P(-56, -76)} Q ${P(-72, -74)} ${P(-66, -58)} Q ${P(-80, -52)} ${P(-68, -40)} Q ${P(-75, -29)} ${P(-58, -22)} Q ${P(-58, -8)} ${P(-40, -6)} Q ${P(-30, 6)} ${P(-18, 2)} Q ${P(-6, 0)} ${P(-4, -12)} Z" fill="${col}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`
      : `<path d="M ${P(-16, -2)} Q ${P(-10, 18)} ${P(8, 12)} Q ${P(2, -6)} ${P(-16, -2)} Z" fill="${col}" stroke="${INK}" stroke-width="${sw * 0.8}" stroke-linejoin="round"/>`;
    const farWing = fly ? `<path d="M ${P(-6, -24)} Q ${P(2, -70)} ${P(32, -90)} Q ${P(46, -90)} ${P(40, -74)} Q ${P(50, -64)} ${P(37, -53)} Q ${P(42, -40)} ${P(27, -34)} Q ${P(26, -22)} ${P(14, -18)} Z" fill="${col}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` : '';
    const feet = fly ? '' : [-7, 7].map(k => `<path d="M ${cx + k * s} ${y - 4 * s} V ${y} M ${cx + (k - 5) * s} ${y} H ${cx + (k + 5) * s}" stroke="${BEAK}" stroke-width="${Math.max(3, 4 * s)}" stroke-linecap="round"/>`).join('');
    return `<g transform="rotate(${rot} ${cx} ${cy})">` + farWing +
      `<path d="M ${P(-24, -4)} L ${P(-46, -16)} L ${P(-42, 4)} Z" fill="${col}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` + feet +
      `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${col}" stroke="${INK}" stroke-width="${sw}"/>` +
      `<ellipse cx="${cx + 6 * d * s}" cy="${cy + 9 * s}" rx="${15 * s}" ry="${12 * s}" fill="${belly}"/>` +
      `<path d="M ${P(-2, -27)} q ${-4 * d * s} ${-12 * s} ${6 * d * s} ${-14 * s} M ${P(4, -27)} q ${4 * d * s} ${-10 * s} ${12 * d * s} ${-8 * s}" fill="none" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>` +
      wing + beak + eye + sad + (pose === 'sad' ? '' : `<circle cx="${cx + 13 * d * s}" cy="${cy + 4 * s}" r="${4 * s}" fill="${PINK}" opacity=".8"/>`) + `</g>`;
  }
  // a nest; (x, y) = middle of its rim. inside = birds drawn first so the nest hides their feet
  function nest(x, y, s = 1, inside = '') {
    const sw = inkOf(s) * 0.95, q = Math.max(5, sw * 0.62);
    const line = (list, c, w) => list.map(([a, b, cc, e]) => `<path d="M ${x + a * s} ${y + b * s} L ${x + cc * s} ${y + e * s}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
    return `<ellipse cx="${x}" cy="${y}" rx="${86 * s}" ry="${16 * s}" fill="${NEST_DARK}" stroke="${INK}" stroke-width="${sw}"/>` + inside +
      line([[-84, 6, -108, -8], [86, 8, 110, -4], [70, 30, 100, 34]], INK, q + 5) + line([[-84, 6, -108, -8], [86, 8, 110, -4], [70, 30, 100, 34]], NEST, q) +
      `<path d="M ${x - 92 * s} ${y} Q ${x - 84 * s} ${y + 56 * s} ${x} ${y + 58 * s} Q ${x + 84 * s} ${y + 56 * s} ${x + 92 * s} ${y} Q ${x} ${y + 18 * s} ${x - 92 * s} ${y} Z" fill="${NEST}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
      line([[-70, 14, -20, 34], [-40, 36, 30, 28], [10, 18, 70, 16], [-58, 28, -10, 48], [20, 44, 62, 30]], NEST_DARK, q);
  }
  // n baby birds sitting in the nest
  const chicks = (x, y, s = 1, n = 3, pose = 'happy', flip) =>
    (n === 2 ? [[-32, false], [34, true]] : [[-54, false], [0, false], [54, true]]).map(([dx, f]) => bird(x + dx * s, y + 9 * s, 0.78 * s, { flip: flip === undefined ? f : flip, pose })).join('');
  const home = (t, x, s, n, pose, flip) => { const y = t.on(x) - 48 * s; return nest(x, y, s, chicks(x, y, s, n, pose, flip)); };

  // ---------- the big tree ----------
  const crown = (blobs, time = 'noon') => {
    const [leaf, hi] = LIGHT[time];
    return blobs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 8}" fill="${INK}"/>`).join('') + blobs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${leaf}"/>`).join('') +
      blobs.map(([x, y, r]) => `<circle cx="${x - r * 0.16}" cy="${y - r * 0.2}" r="${r * 0.66}" fill="${hi}"/>`).join('');
  };
  const bough = (d, w, time = 'noon') => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 15}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${LIGHT[time][2]}" stroke-width="${w}" stroke-linecap="round"/>`;
  const sprig = (x, y, s = 1, rot = -40, time = 'noon') => `<ellipse cx="${x}" cy="${y}" rx="${26 * s}" ry="${13 * s}" fill="${LIGHT[time][1]}" stroke="${INK}" stroke-width="6" transform="rotate(${rot} ${x} ${y})"/>`;
  // trunk at x standing on base; the long branch leaves it at height by and ends at bx (left). k = thickness and size of the crown
  // on(px) = the top of the branch at px, where the nest sits
  function tall({ x, base, by, bx, k = 1, time = 'noon', blobs }) {
    const [, , bark, dark] = LIGHT[time], w = 28 * k;
    const B = (blobs || [[40, -190, 190], [-110, -150, 115], [200, -110, 145], [110, -40, 110], [-30, -70, 95]]).map(([a, b, r]) => [x + a * k, by + b * k, r * k]);
    const trunk = `M ${x - 74 * k} ${base} Q ${x - 34 * k} ${base - 40 * k} ${x - 32 * k} ${by + 60 * k} V ${by - 60 * k} H ${x + 38 * k} V ${by + 60 * k} Q ${x + 42 * k} ${base - 40 * k} ${x + 86 * k} ${base} Q ${x + 40 * k} ${base - 10 * k} ${x + 14 * k} ${base + 6 * k} Q ${x - 20 * k} ${base - 10 * k} ${x - 74 * k} ${base} Z`;
    const cy = (px) => { const t = (x - px) / (x - bx); return (1 - t) * (1 - t) * (by + 22 * k) + 2 * t * (1 - t) * (by + 12 * k) + t * t * by; };
    return {
      svg: S.shadow(x + 10 * k, base + 2, 270 * k) + bough(`M ${x} ${by + 22 * k} Q ${(x + bx) / 2} ${by + 12 * k} ${bx} ${by}`, w, time) + `<path d="${trunk}" fill="${bark}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
        `<path d="M ${x + 14 * k} ${by + 90 * k} V ${by + (base - by) * 0.55} M ${x - 8 * k} ${by + (base - by) * 0.6} V ${base - 60 * k}" stroke="${dark}" stroke-width="${6 * k}" stroke-linecap="round"/>` +
        sprig(bx - 4 * k, by - 24 * k, k, -40, time) + sprig(bx - 26 * k, by + 8 * k, k * 0.8, 20, time) + crown(B, time),
      on: (px) => cy(px) - w / 2 - 6
    };
  }

  // ---------- windmills and flower fields, far away, no outlines ----------
  const FIELD = { morning: ['#F0A9B4', '#F6D27E', '#C6A8DC'], noon: ['#F08C9C', '#F7CC55', '#B992DA'], dusk: ['#C96F78', '#D99A55', '#8E6A9C'], night: ['#5A4F78', '#66687A', '#4A4C7C'], rain: ['#C68D98', '#CDB574', '#9A8AB4'] };
  const MILL = { morning: ['#FFF3DC', '#B9695A', '#FFFFFF'], noon: ['#FFF3DC', '#C2604F', '#FFFFFF'], dusk: ['#C99A86', '#7A4756', '#F6D7B4'], night: ['#7A86A2', '#3E4666', '#A9B4CC'], rain: ['#DAD6CB', '#8C5E5A', '#EEF0F0'] };
  const mill = (x, base, s = 1, time = 'noon', turn = 20) => { const [w, r, a] = MILL[time];
    return `<g transform="translate(${x} ${base}) scale(${s})"><path d="M -34 0 L -22 -130 H 22 L 34 0 Z" fill="${w}"/><path d="M -28 -126 Q 0 -172 28 -126 Z" fill="${r}"/><rect x="-10" y="-34" width="20" height="34" rx="8" fill="${r}"/><rect x="-7" y="-92" width="14" height="18" fill="${time === 'night' || time === 'dusk' ? '#FFD983' : '#BFE0F0'}"/>` +
      `<g transform="translate(0 -132) rotate(${turn})">${[0, 90, 180, 270].map(q => `<g transform="rotate(${q})"><path d="M 0 0 V -98" stroke="${r}" stroke-width="7"/><rect x="2" y="-96" width="24" height="70" fill="${a}"/></g>`).join('')}<circle r="9" fill="${r}"/></g></g>`; };
  // stripes of flowers just under the horizon g, then the near grass from y
  const fields = (g, time = 'noon') => { const c = FIELD[time]; return [0, 1, 2].map(i => `<path d="M 0 ${g - 34 + i * 17} Q 480 ${g - 48 + i * 17} 960 ${g - 36 + i * 17} T 1920 ${g - 34 + i * 17} V ${g + 40} H 0 Z" fill="${c[i]}"/>`).join(''); };
  const lawn = (y, time = 'noon') => `<path d="M 0 ${y} Q 480 ${y - 16} 960 ${y} T 1920 ${y} V 740 H 0 Z" fill="${LIGHT[time][5]}"/>`;
  const place = (time, g, o = {}) => S.land(time, g, o) + (o.mills || []).map(a => mill(a[0], a[1], a[2], time, a[3])).join('') + fields(g, time) + lawn(g + 24, time);
  const tufts = (list, time = 'noon') => list.map(([x, y, s = 1]) => S.tuft(x, y, s, time === 'dusk' ? '#5F7F3A' : time === 'night' ? '#2F5E45' : '#5E9F45')).join('');
  const blooms = (list) => list.map(([x, y, s, c]) => S.flower(x, y, s, { color: c })).join('');
  const leafy = (list, c) => list.map(([x, y, s, r]) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M 0 0 Q 40 -60 130 0 Q 40 60 0 0 Z" fill="${c}" stroke="${INK}" stroke-width="${8 / s}"/>`).join('');
  // tall blades of grass close to the eye: [x, height, lean, width]
  const blades = (list, y, c = ['#6DB44F', '#8CCB5E', '#579A41']) => list.map(([x, h, lean, w = 34], i) =>
    `<path d="M ${x - w / 2} ${y} Q ${x - w / 2 + lean * 0.2} ${y - h * 0.6} ${x + lean} ${y - h} Q ${x + w / 2 + lean * 0.45} ${y - h * 0.5} ${x + w / 2} ${y} Z" fill="${c[i % 3]}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`).join('');
  // wind blowing to the left
  const wind = (x, y, s = 1, L = 260) => `<path d="M ${x} ${y} H ${x - L * s} q ${-46 * s} 0 ${-46 * s} ${-36 * s} q 0 ${-30 * s} ${30 * s} ${-30 * s} q ${24 * s} 0 ${22 * s} ${24 * s}" fill="none" stroke="#FFFFFF" stroke-width="${10 * s}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const blown = (list) => list.map(([x, y, s, r]) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M 0 0 Q 22 -20 46 0 Q 22 20 0 0 Z" fill="#7DBE5C" stroke="${INK}" stroke-width="${6 / s}"/>`).join('');
  const note = (x, y, s = 1, rot = 0, c = '#FFE9A8') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" stroke-linecap="round" stroke-linejoin="round"><path d="M 9 -2 V -46 q 14 6 18 22" fill="none" stroke="${INK}" stroke-width="15"/><ellipse rx="13" ry="10" fill="${c}" stroke="${INK}" stroke-width="9" transform="rotate(-20)"/><path d="M 9 -2 V -46 q 14 6 18 22" fill="none" stroke="${c}" stroke-width="6"/><ellipse rx="11" ry="8" fill="${c}" transform="rotate(-20)"/></g>`;

  // ---------- the cars, with a shadow under them ----------
  const car = (key, o) => S.shadow(o.cx, o.base, o.w * 0.74) + S.actor(key, o);
  const dig = (o, pose) => { const d = S.digger(o, pose); d.svg = S.shadow(o.cx + (o.flip ? 1 : -1) * o.w * 0.17, o.base, o.w * 0.56) + d.svg; return d; };
  // {挖} puts the bucket at (tx, ty): the wrist goes there and the elbow is lifted between
  function reach(o, tx, ty, { rot = 0, bend = 70 } = {}) {
    const k = o.w / 600, X = (tx - (o.cx - o.w / 2)) / k, wx = o.flip ? 600 - X : X, wy = 330 - (o.base - ty) / k;
    const dx = wx - 330, dy = wy - 196, L = Math.hypot(dx, dy);
    return dig(o, { elbow: [330 + dx * 0.5 + dy / L * bend, 196 + dy * 0.5 - dx / L * bend], wrist: [wx, wy], rot });
  }
  // {挖} with the little bird sitting in the bucket like in a bed; the wrist is at (tx, ty), s = size of the bird
  // the bird is in front of the arm, and the bucket is drawn once more in front of the bird
  function carry(o, tx, ty, s, opts = {}, bend = 70, bed = '') {
    const d = reach(o, tx, ty, { rot: 62, bend }), k = o.w / 600, f = o.flip ? -1 : 1, x = tx - 44 * k * f, y = ty + 15 * k;
    d.svg += bird(x, y, s, opts) + `<g transform="translate(${tx} ${ty}) scale(${f * k} ${k}) rotate(62) translate(-497 -204)"><path d="M 486 190 Q 556 196 548 254 Q 536 292 488 286 L 462 264 Z" fill="#9A958E" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      `<circle cx="497" cy="204" r="10" fill="#F2C230" stroke="${INK}" stroke-width="6"/></g>` + bed;
    d.bird = { x, y };
    return d;
  }
  // {消}'s ladder aimed at (tx, ty)
  function ladderTo(o, tx, ty) {
    const k = o.w / 600, dx = (tx - (o.cx - o.w / 2)) / k - 150, dy = 110 - (330 - (o.base - ty) / k);
    return Object.assign({}, o, { ladder: Math.atan2(dy, dx) * 180 / Math.PI, ladderLen: Math.hypot(dx, dy) });
  }
  const ladderAt = (o, t) => S.at('xiaofangche', o, Cars.ladderTip(o.ladder, o.ladderLen * t));
  const dots = (d, c = '#E0352B') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round" stroke-dasharray="2 24"/>`;

  // ---------- the pictures ----------
  const pic = {
    cover() {
      const t = tall({ x: 1720, base: 600, by: 290, bx: 1130, k: 1.15, time: 'morning' });
      const d = carry({ cx: 470, base: 690, w: 840 }, 900, 330, 2.5, { pose: 'happy' }, 60);
      return place('morning', 540, { sunAt: [200, 130], r: 72, mills: [[90, 500, 0.9, 30], [1060, 480, 0.8, 10]] }) + S.puff(560, 90, 1) + t.svg + home(t, 1330, 1.65, 2, 'happy') +
        bird(1060, 222, 1.65, { mom: true, fly: true, pose: 'happy' }) + car('xiaofangche', { cx: 1130, base: 640, w: 460 }) + car('kache', { cx: 1620, base: 672, w: 400, flip: true }) + d.svg + S.heart(720, 130, 1.4) + blooms([[60, 700, 0.8, '#F05A6E'], [1870, 700, 0.7, '#F2B630']]);
    },
    // 1 特写: up in the tree, the nest with three birds
    p1() {
      const x = 930, y = 430, s = 3.3;
      return place('morning', 420, { sunAt: [270, 130], r: 72, mills: [[330, 372, 0.95, 15], [520, 366, 0.6, 40]] }) + S.puff(560, 90, 0.9, 'morning') + tufts([[180, 560], [420, 640, 1.2]]) +
        crown([[1890, 60, 230], [1660, -40, 170], [1900, 380, 190], [1490, -90, 140]], 'morning') + bough('M 1980 700 Q 1500 650 420 640', 74, 'morning') + sprig(400, 586, 1.9, -40, 'morning') + sprig(360, 652, 1.6, 15, 'morning') +
        nest(x, y, s, chicks(x, y, s, 3, 'happy')) + S.numberTag(1, x - 52 * s, 170, 56) + S.numberTag(2, x + 6, 128, 56) + S.numberTag(3, x + 52 * s, 170, 56) + leafy([[1620, 640, 1.3, -40], [1700, 660, 1.2, 30]], LIGHT.morning[1]);
    },
    // 2 两格: the wind, and one bird falls
    p2() {
      return S.panels([(w, h) => {
        const t = tall({ x: 880, base: 590, by: 270, bx: 400, k: 0.95, time: 'rain' }), nx = 580, ny = t.on(nx) - 48 * 1.35;
        return place('rain', 540, { mills: [[1110, 500, 0.9, 60]] }) + S.puff(330, 90, 1.2, 'rain') + S.puff(80, 170, 1, 'rain') + `<g transform="translate(880 590) skewX(11) translate(-880 -590)">${t.svg}${nest(nx, ny, 1.35, chicks(nx, ny, 1.35, 2, 'look'))}${bird(nx - 150, ny + 26, 1.2, { pose: 'sad', fly: true, flip: true, rot: -25 })}</g>` +
          wind(1100, 330, 1, 200) + wind(330, 330, 1.1, 170) + wind(780, 480, 1.2, 190) + blown([[250, 230, 1, 20], [540, 600, 0.9, -30], [480, 420, 1, 50], [60, 270, 0.8, 0], [610, 560, 0.9, -15]]) + S.sfx('呼呼！', 250, 500, 140, -8) + tufts([[60, 640, 1.3], [420, 640, 1.2], [700, 630]]);
      }, (w, h) => S.land('rain', 640, { hills: 0.8 }) + fields(660, 'rain') + bough('M 720 204 Q 500 204 330 184', 40, 'rain') + nest(450, 98, 1.6, chicks(450, 98, 1.6, 2, 'look', true)) +
        `<path d="M 90 190 v 110 M 160 130 v 100" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>` + bird(240, 610, 3, { pose: 'sad', fly: true, flip: true, rot: 14 }) + S.sfx('啊！', 555, 610, 104, 8) + blown([[90, 330, 1.2, 20], [600, 400, 1.3, -30], [90, 610, 1, 60]])
      ], { widths: [1.75, 1] });
    },
    // 3 贴着地看: the grass is taller than the little bird
    p3() {
      const t = tall({ x: 1560, base: 520, by: 230, bx: 1290, k: 0.55 });
      return place('noon', 500, { sunAt: [840, 90], r: 50, mills: [[210, 466, 0.7, 20]] }) + S.puff(480, 110, 0.8) + t.svg + home(t, 1370, 0.75, 2, 'look', true) +
        blades([[70, 520, 60, 60], [240, 400, -50, 50], [380, 300, 40, 44], [1300, 280, -30, 44], [1450, 370, 60, 50], [1640, 330, -50, 48], [1800, 520, -70, 64]], 720) +
        S.flower(520, 720, 2.1, { color: '#B57EDC' }) + S.shadow(900, 660, 260) + bird(900, 664, 4.6, { pose: 'sad', flip: true }) +
        blades([[-10, 330, 70, 60], [160, 220, -40, 50], [330, 170, 30, 44], [640, 120, -30, 40], [1130, 150, 40, 44], [1250, 200, -40, 46], [1560, 180, 40, 50], [1730, 270, -50, 56], [1900, 320, -60, 60]], 730) +
        S.sfx('叽叽！', 480, 250, 140, -9) + S.sfx('叽叽！', 1130, 260, 100, 8);
    },
    // 4 特写: the small truck stops, quietly
    p4() {
      return place('noon', 440, { sunAt: [500, 100], r: 52, mills: [[860, 400, 1.1, 5], [260, 404, 0.7, 40]] }) + S.puff(180, 90, 0.8) + `<path d="M -20 506 Q 960 540 1960 510 V 730 H 960 Q 560 640 -20 596 Z" fill="${LIGHT.noon[4]}" opacity=".9"/>` +
        crown([[1900, 20, 190], [1700, -60, 140]]) + S.shadow(1270, 676, 860) + S.actor('kache', { cx: 1270, base: 676, w: 1120, flip: true }) + S.shadow(520, 652, 210) + bird(520, 656, 3.9, { pose: 'look' }) + S.heart(650, 240, 2) + S.heart(720, 140, 1.2) +
        tufts([[420, 696, 1.4], [760, 692, 1.2]]) + S.flower(90, 700, 1.3, { color: '#F05A6E' });
    },
    // 5 从小鸟旁边往上看: the excavator bends down to talk
    p5() {
      const d = S.digger({ cx: 620, base: 690, w: 1180 }, { elbow: [450, 56], wrist: [530, 120], rot: 20 });
      return place('noon', 600, { sunAt: [1500, 100], r: 52, hills: 1.3, mills: [[70, 560, 0.9, 25]] }) + S.puff(170, 130, 1) + S.puff(1240, 90, 0.8) + car('kache', { cx: 1690, base: 650, w: 400, flip: true }) + S.shadow(410, 690, 640) + d.svg +
        S.shadow(1290, 690, 320) + bird(1290, 694, 5.2, { pose: 'look', flip: true }) + blades([[1890, 220, -40, 54], [30, 130, 40, 40]], 720);
    },
    // 6 大特写: a little bed
    p6() {
      const d = carry({ cx: 540, base: 850, w: 1360 }, 1420, 410, 3.7, { pose: 'happy' }, 130);
      // a leaf for a blanket
      const bed = `<path d="M 1190 440 Q 1300 400 1420 470 Q 1440 560 1330 590 Q 1230 560 1190 440 Z" fill="#7DBE5C" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><path d="M 1215 455 Q 1310 480 1335 570" fill="none" stroke="#4E9A3A" stroke-width="7" stroke-linecap="round"/>`;
      return place('noon', 620, { sunAt: [1700, 110], r: 60, mills: [[1760, 580, 1.2, 35]] }) + S.puff(170, 90, 0.9) + S.farTree(1010, 590, 1.2) + S.farTree(1560, 590, 0.9) +
        d.svg + bed + S.heart(1540, 150, 2.1) + S.heart(1630, 250, 1.2) + blooms([[1090, 716, 0.9, '#F05A6E'], [1660, 716, 0.8, '#F2B630'], [1860, 710, 1.2, '#B57EDC']]);
    },
    // 7 远景: the tree is so tall
    p7() {
      const t = tall({ x: 1420, base: 645, by: 220, bx: 840, k: 1.15 }), nx = 1040, ny = t.on(nx) - 48 * 1.15;
      const d = carry({ cx: 520, base: 655, w: 400, expr: 'worried' }, 690, 440, 1.25, { pose: 'look' }, 30);
      return place('noon', 610, { sunAt: [160, 100], r: 50, hills: 1.4, mills: [[180, 570, 1, 15], [330, 574, 0.6, 50]] }) + S.puff(420, 170, 1) + S.puff(1770, 110, 0.9) + t.svg + home(t, nx, 1.15, 2, 'look', true) + d.svg + dots(`M ${d.bird.x + 30} ${d.bird.y - 110} Q ${d.bird.x + 60} 140 ${nx - 150} ${ny - 6}`) +
        S.sfx('?', 850, 400, 150) + S.sweat(400, 400, 2.2) + S.sweat(350, 450, 1.7) + car('kache', { cx: 1690, base: 660, w: 330, flip: true, expr: 'worried' });
    },
    // 8 特写: the longest ladder goes right out of the picture
    p8() {
      const o = { cx: 590, base: 690, w: 1180, ladder: 21, ladderLen: 900 };
      const d = carry({ cx: 1640, base: 640, w: 470, flip: true }, 1490, 505, 1.45, { pose: 'look', flip: true }, 40);
      return place('noon', 540, { sunAt: [240, 110], r: 54, mills: [[1300, 500, 0.75, 40], [1830, 500, 0.7, 10]] }) + S.puff(560, 90, 1) + S.puff(1600, 200, 0.9) + S.lane(0, 1920, 580, 130) + d.svg + S.shadow(590, 690, 900) + S.actor('xiaofangche', o) +
        S.sfx('哈哈！', 1290, 290, 140, 8) + `<path d="M 24 600 h 110 M 24 650 h 90" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
    },
    // 9 高处: right up to the nest
    p9() {
      const t = tall({ x: 1800, base: 720, by: 420, bx: 1190, k: 1.5, time: 'dusk', blobs: [[40, -210, 190], [-150, -262, 100], [140, -60, 130], [-40, -90, 90]] }), nx = 1390, s = 2.3;
      const ye = ladderTo({ cx: 800, base: 665, w: 480 }, 1150, 300), f = ladderAt(ye, 0.18), e = ladderAt(ye, 1);
      return place('dusk', 590, { sunAt: [1010, 420], r: 100, mills: [[90, 556, 1, 25], [1130, 550, 0.8, 5]] }) + S.puff(330, 100, 1, 'dusk') + S.puff(700, 170, 0.7, 'dusk') + t.svg + home(t, nx, s, 2, 'look', true) +
        car('xiaofangche', ye) + reach({ cx: f.x - 150, base: 665, w: 400 }, f.x - 8, f.y, { rot: 62, bend: 60 }).svg + bird(e.x - 14, e.y - 6, 2.3, { pose: 'happy' }) + S.heart(960, 170, 1.7) + car('kache', { cx: 1500, base: 672, w: 330, flip: true }) + tufts([[90, 690, 1.2], [1120, 690]], 'dusk');
    },
    // 10 最大的画面: mother comes home
    p10() {
      const x = 1450, y = 400, s = 2.5;
      return place('dusk', 640, { sunAt: [720, 420], r: 210, mills: [[130, 604, 0.9, 40]] }) + S.puff(220, 90, 1.1, 'dusk') + S.puff(1080, 70, 0.8, 'dusk') +
        crown([[1900, 40, 220], [1700, -60, 150], [1930, 330, 150]], 'dusk') + bough('M 1980 610 Q 1600 580 1140 560', 52, 'dusk') + sprig(1120, 516, 1.5, -40, 'dusk') +
        nest(x, y, s, chicks(x, y, s, 3, 'sing', true)) + bird(790, 545, 4.3, { mom: true, fly: true, pose: 'happy' }) + `<path d="M 330 330 h 150 M 280 390 h 170 M 340 450 h 120" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>` + S.heart(1130, 210, 2.1) + S.heart(1230, 120, 1.3) +
        car('xiaofangche', { cx: 420, base: 684, w: 290 }) + car('wajueji', { cx: 720, base: 684, w: 270 }) + car('kache', { cx: 1010, base: 684, w: 250 });
    },
    // 11 晚上: the song under the moon
    p11() {
      const t = tall({ x: 1800, base: 600, by: 330, bx: 1080, k: 1.15, time: 'night', blobs: [[40, -190, 190], [-130, -190, 110], [100, -40, 110], [-30, -90, 95]] }), nx = 1440;
      return place('night', 560, { sunAt: [300, 130], r: 70, mills: [[560, 520, 0.8, 30]] }) + `<circle cx="${nx}" cy="230" r="270" fill="#FFE9A8" opacity=".13"/><circle cx="${nx}" cy="230" r="180" fill="#FFE9A8" opacity=".16"/>` + t.svg + home(t, nx, 1.8, 3, 'sing', true) +
        bird(1150, t.on(1150) + 5, 2, { mom: true, pose: 'happy' }) + S.sfx('叽叽叽！', 760, 180, 140, -7) + [[1290, 100, 1.4, 10], [1150, 70, 1.2, -12], [1060, 170, 1.3, 8], [420, 340, 1.2, -10], [600, 340, 1.4, 12], [1000, 300, 1.1, 0]].map(a => note(...a)).join('') +
        car('xiaofangche', { cx: 330, base: 660, w: 600 }) + car('wajueji', { cx: 960, base: 672, w: 540 }) + car('kache', { cx: 1510, base: 672, w: 420, flip: true }) + S.heart(740, 330, 1.5) + tufts([[640, 690]], 'night');
    },
    // 12 第二天早上: a visitor on the bell
    p12() {
      const o = { cx: 760, base: 706, w: 1060 }, b = S.at('kache', o, 'bell'), t = tall({ x: 1690, base: 560, by: 330, bx: 1410, k: 0.6, time: 'morning' });
      return place('morning', 540, { sunAt: [300, 150], r: 84, mills: [[90, 500, 0.9, 10], [1260, 500, 0.7, 50]] }) + S.puff(640, 80, 0.9, 'morning') + S.puff(1450, 110, 0.8, 'morning') + t.svg + home(t, 1500, 0.85, 2, 'happy', true) + bird(1330, 330, 1.1, { mom: true, fly: true, pose: 'happy' }) +
        S.shadow(760, 700, 860) + S.actor('kache', o) + bird(b.x, b.y - 8, 3, { pose: 'happy', flip: true }) + `<path d="M ${b.x + 120} ${b.y - 190} Q 1270 20 1480 215" fill="none" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round" stroke-dasharray="3 26"/>` + S.heart(690, 210, 2) + S.heart(590, 130, 1.2) +
        blooms([[1500, 700, 1, '#F05A6E'], [1610, 700, 0.8, '#F2B630'], [1840, 700, 0.9, '#B57EDC']]) + tufts([[1400, 690, 1.2]]);
    }
  };

  const book = {
    id: 'xiaoniao',
    title: '小鸟', word: '小鸟', cars: ['wajueji', 'kache', 'xiaofangche'], sub: '{挖}和{消}的故事　新词：小鸟',
    cover: {
      label: '早上的花田边，{挖:车}的铲斗里托着一只黄色的小鸟。大树的树枝上有一个鸟窝，里面有两只小鸟，鸟妈妈飞过来。{消:车}和{卡:车}在旁边。',
      scene: pic.cover(),
      note: '陪读提示：每次读到红色的“小鸟”，指一指这两个字，再找一找画面里的小鸟。'
    },
    pages: [
      {
        lines: ['大树上有一个鸟窝，', '鸟窝里有三只小鸟。'],
        label: '树上的近景：树枝上有一个大大的鸟窝，鸟窝里有三只黄色的小鸟，上面写着 1、2、3。远处是花田和风车。',
        scene: pic.p1(),
        note: '指着 1、2、3，一起数一数小鸟。'
      },
      {
        lines: ['风呼呼地吹，', '一只小鸟掉下来了！'],
        label: '两格画：左边，大风吹弯了大树，树叶飞起来，一只小鸟滑出了鸟窝。右边，这只小鸟往下掉，很害怕，鸟窝里的两只小鸟看着它。',
        scene: pic.p2(),
        note: '学一学风声：呼——呼——'
      },
      {
        lines: ['小鸟在草地上，', '叽叽，叽叽，找妈妈。'],
        label: '贴着地面看：草比小鸟还高。小鸟坐在草地上，流着眼泪，张着嘴叫妈妈。高高的鸟窝在远处的大树上。',
        scene: pic.p3(),
        note: '学一学小鸟叫：叽叽，叽叽！'
      },
      {
        lines: ['{卡}停下来，', '轻轻地陪着小鸟。'],
        label: '{卡:车}的大特写：停在小鸟旁边，温柔地看着它。小鸟也抬头看{卡}，不那么害怕了。',
        scene: pic.p4(),
        note: '{卡}是怎么陪小鸟的？轻轻地，不吵它。'
      },
      {
        lines: ['{挖}说：“小鸟别怕，', '我送你回家。”'],
        label: '大大的{挖:车}来到小鸟面前，微笑着对它说话。小鸟抬头看着{挖}。{卡}在旁边。',
        scene: pic.p5(),
        note: '学一学{挖}说话：小鸟别怕！'
      },
      {
        lines: ['{挖}用铲斗，', '像小床一样托起小鸟。'],
        label: '铲斗的大特写：小鸟稳稳地坐在{挖}的铲斗里，像躺在小床上，眼睛笑得弯弯的，{挖}也开心地笑。',
        scene: pic.p6(),
        note: '铲斗像什么？（小床）'
      },
      {
        lines: ['可是鸟窝太高了，', '{挖}够不着。'],
        label: '大树好高。{挖:车}把长手臂举起来，铲斗里的小鸟离鸟窝还差好远，{挖}很着急。{卡}也很着急。',
        scene: pic.p7(),
        note: '鸟窝在上面，小鸟在下面，还差多远？'
      },
      {
        lines: ['{消}开来了：', '“哈哈，{消}的梯子最长！”'],
        label: '{消:车}的大特写：笑着开过来，车顶的梯子好长，伸到画面外面去了。{挖}托着小鸟，转过身看{消}。',
        scene: pic.p8(),
        note: '谁的梯子最长？'
      },
      {
        lines: ['{挖}扶着梯子，', '{消}把小鸟送上去。'],
        label: '傍晚，{消}的梯子升到鸟窝旁边，小鸟坐在梯子顶上，鸟窝里的两只小鸟等着它。{挖}在下面用铲斗扶着梯子。',
        scene: pic.p9(),
        note: '小鸟坐在哪里？（梯子上）'
      },
      {
        lines: ['小鸟回家了！', '鸟妈妈飞回来了。'],
        label: '太阳下山了，橘色的鸟妈妈张开大翅膀飞回来。鸟窝里又有三只小鸟了，都张着嘴叫。{消}、{挖}和{卡}在下面看。',
        scene: pic.p10(),
        note: '鸟窝里现在有几只小鸟？谁飞回来了？'
      },
      {
        lines: ['叽叽叽！三只小鸟一起唱：', '谢谢{挖}，谢谢{消}！'],
        label: '晚上，月亮出来了。三只小鸟在鸟窝里张嘴唱歌，鸟妈妈站在树枝上，空中有音符。{消}、{挖}和{卡}在树下笑。',
        scene: pic.p11(),
        note: '一起唱：叽叽叽！谢谢！'
      },
      {
        lines: ['第二天，小鸟飞下来，', '停在{卡}的铃铛上。'],
        label: '第二天早上，一只小鸟飞下来，停在{卡}车顶的黄色铃铛上，{卡}开心地笑了。远处的鸟窝里还有两只小鸟。',
        scene: pic.p12(),
        note: '小鸟停在哪里？指一指{卡}的铃铛。'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“小鸟”？',
      note: '答案：正文里一共 10 个“小鸟”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <circle cx="310" cy="310" r="270" fill="#D8EEF7" stroke="#262320" stroke-width="12"/>
        <path d="M 80 470 Q 310 450 540 480" fill="none" stroke="#262320" stroke-width="44" stroke-linecap="round"/>
        <path d="M 80 470 Q 310 450 540 480" fill="none" stroke="#B7793F" stroke-width="28" stroke-linecap="round"/>
        ${bird(320, 450, 4, { pose: 'happy', ink: 22 })}
      </svg>`
    }
  };
  Book.define(book);
})();

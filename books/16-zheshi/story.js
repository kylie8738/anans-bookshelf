/* 《这是我们家》 可定制书架 16 · 新词：这是  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车、火车、警车、校车、消防车、拖拉机、救护车
   全家第一次一起出场：拍全家照时{卡}太小被挡住了，{救}第一个发现，{挖}把{卡}请到最前面。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320', WATER = '#7FC4EE';
  // Everyone comes from the left, each from their own place, to the yard in front of the red-roofed house.
  // Morning (pages 1-3) -> noon (4-13, the sun goes over to the right) -> night (14).
  const RED = '#DD3B26';
  // the yard where the photo is taken: the red-roofed house in the middle, far enough back
  const lawn = (h = G - 120, { x = 960, s = 2.5, sunAt = [1740, 90] } = {}) =>
    S.land('noon', h, { sunAt, r: 52 }) + S.puff(330, 100, 1) + S.puff(1330, 80, 0.7) +
    [[60, 1.1], [500, 0.9], [1290, 1], [1880, 1.2]].map(([a, k]) => S.farTree(a, h - 26, k)).join('') + S.farHouse(x, h - 20, s, { roof: RED });
  const petals = (list) => list.map(([x, y, c, a]) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="8" fill="${c}" stroke="${INK}" stroke-width="4" transform="rotate(${a} ${x} ${y})"/>`).join('');
  const PINK = '#F05A6E', GOLD = '#F2B630', VIOLET = '#B784E0';
  // little curved lines round something that rings or shakes
  const ring = (x, y, r, sw = 9) => [[-150, 1], [-30, 1], [-150, 1.45], [-30, 1.45]].map(([a, k]) => {
    const p = (d) => { const t = (a + d) * Math.PI / 180; return `${x + Math.cos(t) * r * k} ${y + Math.sin(t) * r * k}`; };
    return `<path d="M ${p(-20)} A ${r * k} ${r * k} 0 0 1 ${p(20)}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`;
  }).join('');

  // ---------- local props ----------
  // a camera on three legs; (x, base) = where the legs meet the ground. flash: a burst of light
  function camera(x, base, s = 1, { flash = false } = {}) {
    const top = base - 250 * s;
    const leg = (dx) => `<line x1="${x}" y1="${top + 40 * s}" x2="${x + dx * s}" y2="${base}" stroke="${INK}" stroke-width="${10 * s}" stroke-linecap="round"/>`;
    return leg(-60) + leg(60) + leg(8) +
      (flash ? [0, 40, 80, 120, 200, 240, 280, 320].map(a => {
        const t = a * Math.PI / 180;
        return `<line x1="${x - 70 * s + Math.cos(t) * 60 * s}" y1="${top - 30 * s + Math.sin(t) * 60 * s}" x2="${x - 70 * s + Math.cos(t) * 110 * s}" y2="${top - 30 * s + Math.sin(t) * 110 * s}" stroke="#FFD34E" stroke-width="${12 * s}" stroke-linecap="round"/>`;
      }).join('') + `<circle cx="${x - 70 * s}" cy="${top - 30 * s}" r="${46 * s}" fill="#FFF3B0" opacity=".9"/>` : '') +
      `<rect x="${x - 90 * s}" y="${top - 40 * s}" width="${180 * s}" height="${110 * s}" rx="${16 * s}" fill="#4A4540" stroke="${INK}" stroke-width="8"/>` +
      `<rect x="${x + 20 * s}" y="${top - 62 * s}" width="${50 * s}" height="${26 * s}" rx="${6 * s}" fill="#9A958E" stroke="${INK}" stroke-width="6"/>` +
      `<circle cx="${x - 92 * s}" cy="${top + 15 * s}" r="${36 * s}" fill="#BFE0F0" stroke="${INK}" stroke-width="8"/>` +
      `<circle cx="${x - 92 * s}" cy="${top + 15 * s}" r="${15 * s}" fill="#2F6FD0" stroke="${INK}" stroke-width="5"/>` +
      `<rect x="${x - 60 * s}" y="${top - 64 * s}" width="${36 * s}" height="${28 * s}" rx="${5 * s}" fill="#FFD34E" stroke="${INK}" stroke-width="6"/>`;
  }
  const camTop = (x, base, s = 1) => ({ x: x - 42 * s, y: base - 314 * s }); // where the bird sits / presses

  // a round little yellow bird; (x, y) = under its feet. fly: wings up. flip: looks left
  function bird(x, y, s = 1, { flip = false, fly = false, happy = true } = {}) {
    const d = flip ? -1 : 1, sw = Math.max(4, 5.5 * s), cx = x, cy = y - 30 * s;
    const P = (dx, dy) => `${cx + dx * d * s} ${cy + dy * s}`;
    const ex = cx + 11 * d * s, ey = cy - 8 * s;
    const wing = fly
      ? `<path d="M ${P(4, -16)} Q ${P(-6, -66)} ${P(-58, -60)} Q ${P(-46, -48)} ${P(-54, -38)} Q ${P(-38, -34)} ${P(-42, -22)} Q ${P(-22, -22)} ${P(-10, -6)} Z" fill="#FFD34E" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`
      : `<path d="M ${P(-16, -2)} Q ${P(-10, 18)} ${P(8, 12)} Q ${P(2, -6)} ${P(-16, -2)} Z" fill="#FFD34E" stroke="${INK}" stroke-width="${sw * 0.8}" stroke-linejoin="round"/>`;
    const feet = fly ? '' : [-7, 7].map(k => `<path d="M ${cx + k * s} ${y - 4 * s} V ${y} M ${cx + (k - 5) * s} ${y} H ${cx + (k + 5) * s}" stroke="#FF9F2E" stroke-width="${Math.max(3, 4 * s)}" stroke-linecap="round"/>`).join('');
    const eye = happy
      ? `<path d="M ${ex - 6 * s} ${ey + 2 * s} Q ${ex} ${ey - 7 * s} ${ex + 6 * s} ${ey + 2 * s}" fill="none" stroke="${INK}" stroke-width="${sw * 0.8}" stroke-linecap="round"/>`
      : `<circle cx="${ex}" cy="${ey}" r="${5 * s}" fill="${INK}"/>`;
    return `<path d="M ${P(-24, -4)} L ${P(-46, -16)} L ${P(-42, 4)} Z" fill="#FFD34E" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` + feet +
      `<circle cx="${cx}" cy="${cy}" r="${28 * s}" fill="#FFD34E" stroke="${INK}" stroke-width="${sw}"/>` +
      `<ellipse cx="${cx + 6 * d * s}" cy="${cy + 9 * s}" rx="${15 * s}" ry="${12 * s}" fill="#FFF1B8"/>` +
      wing + `<path d="M ${P(24, -6)} L ${P(44, 0)} L ${P(24, 6)} Z" fill="#FF9F2E" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>` + eye +
      `<circle cx="${cx + 13 * d * s}" cy="${cy + 4 * s}" r="${4 * s}" fill="#F59AA6" opacity=".8"/>`;
  }

  // a short piece of railway for {火} to stand on
  function rails(x0, x1, y = G) {
    let s = '';
    for (let x = x0 + 30; x < x1; x += 96) s += `<rect x="${x - 23}" y="${y + 4}" width="46" height="22" rx="3" fill="#8A5A33" stroke="${INK}" stroke-width="6"/>`;
    return s + `<rect x="${x0}" y="${y - 8}" width="${x1 - x0}" height="16" rx="3" fill="#8E8A84" stroke="${INK}" stroke-width="6"/>` +
      `<line x1="${x0 + 10}" y1="${y - 3}" x2="${x1 - 10}" y2="${y - 3}" stroke="#E4E1DC" stroke-width="4" stroke-linecap="round"/>`;
  }

  // the water from {消}'s hose: an arc from p to q, and a little rainbow in the spray
  function spray(p, q, lift = 160, w = 24) {
    const cx = (p.x + q.x) / 2, cy = Math.min(p.y, q.y) - lift, d = `M ${p.x} ${p.y} Q ${cx} ${cy} ${q.x} ${q.y}`;
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 14}" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="${WATER}" stroke-width="${w}" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-dasharray="26 44"/>` +
      `<circle cx="${p.x}" cy="${p.y}" r="13" fill="#9A958E" stroke="${INK}" stroke-width="5"/>` +
      [[-50, -34, -40], [0, -60, 0], [50, -34, 40]].map(([dx, dy, r]) => S.drop(q.x + dx, q.y + dy, 1, r)).join('');
  }
  function rainbow(cx, cy, r) {
    const cols = ['#E0352B', '#FF8A3D', '#F2C230', '#6FB24A', '#2F6FD0'], bw = 16;
    const arc = (rr, color, sw) => `<path d="M ${cx - rr} ${cy} A ${rr} ${rr} 0 0 1 ${cx + rr} ${cy}" fill="none" stroke="${color}" stroke-width="${sw}"/>`;
    return arc(r - bw * 2, INK, bw * cols.length + 12) + cols.map((c, i) => arc(r - i * bw, c, bw)).join('');
  }

  // {拖}'s little wooden cart full of flowers, hitched behind it. o = the tractor's actor options (facing right)
  function flowerCart(o) {
    const k = o.w / 600, hitch = S.at('tuolaji', o, 'back');
    const x1 = hitch.x - 20 * k, x0 = x1 - 300 * k, top = o.base - 170 * k, bot = o.base - 60 * k;
    const cols = ['#F05A6E', '#FFD34E', '#F59AA6', '#FF8A3D', '#B784E0'];
    let fl = '';
    for (let i = 0; i < 6; i++) fl += S.flower(x0 + 30 * k + i * 48 * k, top + 26 * k, 0.75 * k, { color: cols[i % cols.length] });
    return fl +
      `<line x1="${x1 - 10 * k}" y1="${bot - 20 * k}" x2="${hitch.x}" y2="${hitch.y - 30 * k}" stroke="${INK}" stroke-width="${10 * k}" stroke-linecap="round"/>` +
      `<rect x="${x0}" y="${top}" width="${x1 - x0}" height="${bot - top}" rx="${10 * k}" fill="#B7793F" stroke="${INK}" stroke-width="8"/>` +
      `<line x1="${x0 + 10 * k}" y1="${(top + bot) / 2}" x2="${x1 - 10 * k}" y2="${(top + bot) / 2}" stroke="${INK}" stroke-width="4"/>` +
      `<circle cx="${(x0 + x1) / 2}" cy="${o.base - 36 * k}" r="${36 * k}" fill="#6E6964" stroke="${INK}" stroke-width="8"/>` +
      `<circle cx="${(x0 + x1) / 2}" cy="${o.base - 36 * k}" r="${13 * k}" fill="#F2C230" stroke="${INK}" stroke-width="5"/>`;
  }

  // ---------- the family standing for the photo ----------
  // back row: the four grandparents, standing higher up so their names show over the front row.
  // front row: {警}, {卡}, {火}, and {挖} at the right end (its arm reaches into the empty space, not over anyone).
  // kache: 'front' (in its place) | 'none' (gap between {警} and {火}) | 'hidden' (behind {校}, only its bell peeks over the roof)
  // away: back-row keys not drawn in their place (e.g. {救} walking over to look)
  const BACK = [['tuolaji', 270], ['xiaoche', 740], ['jiuhuche', 1200], ['xiaofangche', 1700]];
  const BACK_BASE = G - 92, FRONT_BASE = G + 116;
  const KACHE_HIDDEN = { cx: 700, base: BACK_BASE - 70, w: 280, expr: 'sad' };
  function family({ kache = 'front', expr = {}, away = [], extraBack = '' } = {}) {
    const e = (k) => expr[k] || 'happy';
    const behind = kache === 'hidden' ? A('kache', KACHE_HIDDEN) : '';
    return behind + BACK.filter(([k]) => !away.includes(k)).map(([k, x]) => A(k, { cx: x, base: BACK_BASE, w: 390, expr: e(k) })).join('') +
      extraBack +
      [250, 1140, 1500].concat(kache === 'front' ? [700] : []).map(x => S.shadow(x, FRONT_BASE, 380)).join('') +
      A('jingche', { cx: 250, base: FRONT_BASE, w: 430, expr: e('jingche') }) +
      (kache === 'front' ? A('kache', { cx: 700, base: FRONT_BASE, w: 400, expr: e('kache') }) : '') +
      A('huoche', { cx: 1140, base: FRONT_BASE, w: 400, expr: e('huoche') }) +
      A('wajueji', { cx: 1580, base: FRONT_BASE, w: 470, expr: e('wajueji') });
  }
  // the empty place in the front row, marked with a dashed outline on the grass
  const spot = (cx = 700, y = FRONT_BASE) =>
    `<ellipse cx="${cx}" cy="${y - 10}" rx="200" ry="34" fill="#A8DA80" stroke="#FFFFFF" stroke-width="10" stroke-dasharray="26 18"/>`;
  // the photo itself, shrunk into a frame at (x, y) with width w
  function photo(x, y, w) {
    const k = w / 1920, h = 700 * k;
    return `<rect x="${x - 22}" y="${y - 22}" width="${w + 44}" height="${h + 44}" rx="10" fill="#B7793F" stroke="${INK}" stroke-width="8"/>` +
      `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 1920 700">` +
      lawn() + family() + `</svg>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="6"/>`;
  }

  // a string of little flags from (x0, y0) to (x1, y1), hanging down by sag
  function flags(x0, y0, x1, y1, sag = 90, n = 12) {
    const at = (t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 4 * sag * t * (1 - t)], cs = [PINK, GOLD, '#6FB24A', '#2F6FD0', VIOLET];
    return `<path d="M ${x0} ${y0} Q ${(x0 + x1) / 2} ${(y0 + y1) / 2 + 2 * sag} ${x1} ${y1}" fill="none" stroke="${INK}" stroke-width="5"/>` +
      Array.from({ length: n }, (_, i) => { const [x, y] = at((i + 0.5) / n); return `<path d="M ${x - 24} ${y} H ${x + 24} L ${x} ${y + 46} Z" fill="${cs[i % 5]}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`; }).join('');
  }
  // town houses in soft colours, side by side (no outline: they are far)
  const town = (y) => [[-20, 250, 330, '#F3C9A8', '#C9705A'], [230, 210, 260, '#CFE0C3', '#6E9A6A'], [440, 260, 390, '#F5DFA8', '#C99A3F'], [700, 220, 290, '#D3DDEB', '#6B89B3'], [920, 260, 350, '#F2C4C4', '#B9626E'], [1180, 230, 270, '#E4D3EA', '#8E6FA3'], [1410, 250, 380, '#CDE6E2', '#4F9A93'], [1660, 280, 300, '#F6D9B4', '#C9705A']]
    .map(([x, w, h, wall, roof], i) => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${wall}"/>` + (i % 2 ? `<path d="M ${x - 8} ${y - h + 4} L ${x + w / 2} ${y - h - 80} L ${x + w + 8} ${y - h + 4} Z" fill="${roof}"/>` : `<rect x="${x - 8}" y="${y - h - 18}" width="${w + 16}" height="30" fill="${roof}"/>`) +
      Array.from({ length: Math.floor((h - 110) / 80) }, (_, r) => [0.2, 0.62].map(k => `<rect x="${x + w * k}" y="${y - h + 34 + r * 80}" width="46" height="50" rx="4" fill="#FFF8E4"/>`).join('')).join('') +
      `<path d="M ${x + 16} ${y - 104} H ${x + w - 16} L ${x + w - 4} ${y - 66} H ${x + 4} Z" fill="${roof}" opacity=".8"/><rect x="${x + 26}" y="${y - 60}" width="${w - 52}" height="60" fill="#8FA6AE" opacity=".6"/>`).join('');

  // leaves climbing up the wall beside the window
  const ivy = () => { const p = Array.from({ length: 24 }, (_, i) => [1494 + Math.sin(i * 0.9) * 20, 690 - i * 29]);
    return `<path d="M ${p.map(q => q.map(v => v.toFixed(0)).join(' ')).join(' L ')}" fill="none" stroke="#35533A" stroke-width="7"/>` + p.map(([x, y], i) => [-1, 1].map(d => `<ellipse cx="${(x + d * 19).toFixed(0)}" cy="${(y - 8).toFixed(0)}" rx="17" ry="10" fill="${i % 3 ? '#4E8052' : '#649A5E'}" stroke="${INK}" stroke-width="4" transform="rotate(${-d * 32} ${(x + d * 19).toFixed(0)} ${(y - 8).toFixed(0)})"/>`).join('')).join(''); };

  const book = {
    title: '这是我们家', word: '这是', cars: ['wajueji', 'kache', 'huoche', 'jingche', 'xiaoche', 'xiaofangche', 'tuolaji', 'jiuhuche'],
    sub: '{挖}一家的故事　新词：这是',
    cover: {
      label: '红屋顶的家门口挂着彩旗，八辆车站成两排：后排是{拖:车}、{校:车}、{救:车}和{消:车}，前排是{警:车}、{卡:车}、{火:车}和{挖:车}。',
      scene: S.land('morning', G - 120, { sunAt: [250, 130], r: 74 }) + S.puff(560, 210, 0.8, 'morning') + S.puff(1560, 230, 0.9, 'morning') +
        [[60, 1.4], [1820, 1.5], [480, 1]].map(([a, k]) => S.farTree(a, G - 146, k, 'morning')).join('') + S.farHouse(960, G - 130, 3.6, { roof: RED }) +
        flags(-20, 40, 960, 30, 50, 11) + flags(960, 30, 1940, 40, 50, 11) + family() + S.heart(480, 505, 0.8) + S.heart(925, 500, 0.8),
      note: '陪读提示：每次读到“这是”，就用手指一指画面里的车。'
    },
    pages: [
      (() => { // close: here I am
        const d = S.digger({ cx: 600, base: 694, w: 1150, expr: 'happy' }, { elbow: [440, 66], wrist: [560, 74], rot: 0 });
        return {
          lines: ['这是我，{挖}！', '今天要拍全家照。'],
          label: '早上，{挖:车}大大的，笑着用长手臂指一指旁边的相机。相机上停着一只小黄鸟，后面是红屋顶的家。',
          scene: S.land('morning', 520, { sunAt: [150, 120], r: 70 }) + S.puff(1330, 110, 1, 'morning') + S.farHouse(1330, 500, 1.9, { roof: RED }) + S.farTree(1190, 500, 1.2, 'morning') + S.farTree(1860, 500, 1.5, 'morning') +
            S.shadow(540, 694, 640) + d.svg + camera(1650, 676, 1.45) + bird(camTop(1650, 676, 1.45).x, camTop(1650, 676, 1.45).y, 1.5, { flip: true }) +
            S.tuft(1240, 660, 1.6) + S.tuft(1850, 660, 1.4),
          note: '挖掘机就是你！指一指：这是谁？'
        };
      })(),
      (() => { // {卡} is little: the flowers are taller than it
        const o = { cx: 870, base: 520, w: 560 }, b = S.at('kache', o, 'bell');
        return {
          lines: ['这是{卡}，', '叮铃铃，叮铃铃！'],
          label: '小小的{卡:车}从花丛中间开过来，前面的花比它还高。车顶的铃铛叮铃铃地响。',
          scene: S.land('morning', 330, { sunAt: [470, 110], r: 56 }) + S.puff(1500, 100, 0.9, 'morning') + [[80, 1], [240, 0.8], [1360, 0.8], [1700, 1.1]].map(([x, k]) => S.farTree(x, 300, k, 'morning')).join('') + S.farHouse(1540, 300, 1, { roof: RED }) +
            `<path d="M -20 470 Q 500 420 1000 480 Q 1450 530 1940 380 V 460 Q 1450 640 950 580 Q 450 520 -20 600 Z" fill="#EBD9AE"/>` +
            [[420, 420, 0.45, GOLD], [560, 400, 0.4, PINK], [1290, 440, 0.5, VIOLET], [1420, 440, 0.45, PINK], [1640, 470, 0.4, GOLD]].map(([x, y, k, c]) => S.flower(x, y, k, { color: c })).join('') +
            S.shadow(870, 522, 480) + A('kache', o) + S.motion(560, 400, 0, 3, 90) + S.sfx('叮铃铃！', b.x + 330, b.y - 40, 120, -6) +
            [[90, 790, 2.7, PINK], [330, 780, 1.8, GOLD], [500, 800, 1.35, VIOLET], [1330, 800, 1.5, '#FF8A3D'], [1520, 790, 2.1, PINK], [1790, 800, 2.9, GOLD]].map(([x, y, k, c]) => S.flower(x, y, k, { color: c })).join('') +
            S.tuft(700, 690, 2) + S.tuft(1120, 695, 2),
          note: '指着小卡车问：这是谁？一起学铃声：叮铃铃！'
        };
      })(),
      (() => { // far: over the high bridge
        const o = { cx: 1010, base: 434, w: 560 }, c = S.at('huoche', o, 'chimney'), Y = 442;
        const pier = (x) => `<path d="M ${x - 160} ${Y + 40} H ${x + 160} V ${Y + 60} Q ${x + 54} ${Y + 80} ${x + 40} ${Y + 190} V 720 H ${x - 40} V ${Y + 190} Q ${x - 54} ${Y + 80} ${x - 160} ${Y + 60} Z" fill="#D2B28F" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
        return {
          lines: ['这是{火}，', '呜——开来了！'],
          label: '{火:车}从高高的石桥上开过来，烟囱冒出长长的白烟。桥下面是小河。',
          scene: S.land('morning', 560, { sunAt: [220, 150], r: 62, hills: 1.5, near: false }) + S.farPine(90, 560, 1, 'morning') + S.farPine(210, 570, 1.3, 'morning') + S.farPine(1690, 560, 1.2, 'morning') + S.farPine(1830, 575, 1.5, 'morning') + S.farPine(700, 555, 0.8, 'morning') +
            `<rect y="556" width="1920" height="160" fill="${S.TIMES.morning.near}"/><path d="M 420 720 Q 640 600 760 560 H 1010 Q 1180 620 1500 720 Z" fill="${WATER}"/><path d="M 700 640 q 30 -14 60 0 t 60 0 M 980 600 q 24 -12 48 0 t 48 0 M 820 690 q 30 -14 60 0 t 60 0" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>` +
            [160, 480, 1440, 1760].map(pier).join('') + pier(800).replace(/<path d="[^"]*"/, `<path d="M 640 ${Y + 40} H 960 V ${Y + 60} Q 854 ${Y + 80} 840 ${Y + 190} V 640 H 760 V ${Y + 190} Q 746 ${Y + 80} 640 ${Y + 60} Z"`) + pier(1120).replace(/<path d="[^"]*"/, `<path d="M 960 ${Y + 40} H 1280 V ${Y + 60} Q 1174 ${Y + 80} 1160 ${Y + 190} V 650 H 1080 V ${Y + 190} Q 1066 ${Y + 80} 960 ${Y + 60} Z"`) +
            `<rect x="-20" y="${Y + 14}" width="1960" height="34" fill="#E3C8A6" stroke="${INK}" stroke-width="7"/>` + rails(-40, 1980, Y) +
            [[-60, -30, 30], [-140, -48, 42], [-250, -54, 54], [-390, -48, 64], [-540, -40, 50]].map(([dx, dy, r]) => `<circle cx="${c.x + dx}" cy="${c.y + dy}" r="${r}" fill="#FFFFFF" opacity=".92"/><circle cx="${c.x + dx - r * 0.7}" cy="${c.y + dy + r * 0.3}" r="${r * 0.7}" fill="#FFFFFF" opacity=".92"/>`).join('') +
            A('huoche', o) + S.motion(690, 330, 0, 3, 110) + S.sfx('呜——', 1540, 230, 150, -6) +
            '',
          note: '这是谁？学火车叫：呜——'
        };
      })(),
      { // close, in the town: it waits for the ducklings
        lines: ['这是{警}，', '“别着急，慢慢来。”'],
        label: '在小镇的街上，{警:车}停在斑马线前面，笑着让一只大鸟和三只小鸟慢慢过马路。',
        scene: S.land('noon', 470, { sunAt: [860, 66], r: 46, hills: 0 }) + S.puff(1290, 80, 0.8) + S.puff(180, 60, 0.7) + town(520) + `<rect y="516" width="1920" height="50" fill="#E6DFD2"/>` + S.lane(0, 1920, 556, 160).replace(/<path d="M 40 [^>]*>/, '') +
          [0, 1, 2, 3, 4, 5].map(i => `<path d="M ${1170 + i * 112} 572 h 62 l 34 130 h -76 Z" fill="#FFFFFF"/>`).join('') +
          S.shadow(560, 650, 960) + A('jingche', { cx: 560, base: 650, w: 980, lights: true }) +
          bird(1730, 660, 2.1, { happy: false }) + bird(1575, 664, 1.15) + bird(1455, 660, 1.05) + bird(1340, 664, 1.1, { happy: false }),
        note: '这是谁？学一学：别着急，慢慢来。'
      },
      { // very far: a big mountain, a winding road
        lines: ['这是{校}，', '从山顶上开下来。'],
        label: '高高的大山，山顶上是{校}的小房子，蓝色的屋顶。弯弯的路从山顶绕下来，{校:车}慢慢开下山。山脚远处是红屋顶的家。',
        scene: S.land('noon', 590, { sunAt: [1240, 100], r: 56, hills: 1.3 }) + S.puff(230, 210, 1.2) + S.puff(1560, 250, 1) +
          `<path d="M -20 720 V 600 Q 280 470 520 210 Q 610 128 720 124 H 900 Q 1010 130 1100 230 Q 1330 500 1940 610 V 720 Z" fill="#7FBF68" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M -20 720 V 640 Q 260 560 420 400 Q 380 600 620 720 Z" fill="#6CAB58"/>` +
          [['#8F8064', 74], ['#EBD9AE', 60]].map(([c, w]) => `<path d="M 850 150 Q 1020 176 1000 222 Q 970 262 780 278 Q 520 304 540 360 Q 566 404 800 432 L 1500 588 Q 1700 628 1960 660" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('') +
          S.house(770, 140, 0.37).replace(/#DD3B26/g, '#3F7BD6') + // 校车's own house: a blue roof, not our red one
          [[420, 430, 0.8], [330, 560, 1], [700, 580, 1.1], [860, 650, 1.2], [180, 660, 1.1], [1130, 330, 0.6], [470, 640, 0.9]].map(([x, y, k]) => S.farPine(x, y, k)).join('') +
          S.farHouse(1790, 600, 1.1, { roof: RED }) + A('xiaoche', { cx: 1130, base: 512, rot: 12.5, w: 430 }) + S.puff(420, 330, 0.7),
        note: '这是谁？校车住在哪里？（山顶上）'
      },
      (() => { // close and playful: a huge rainbow
        const o = { cx: 460, base: 668, w: 1000 }, h = S.at('xiaofangche', o, 'hoseOut');
        return {
          lines: ['这是{消}，', '喷水真好玩！'],
          label: '{消:车}大大的，用水管往天上喷出高高的水，天上出现一道大彩虹。水哗哗地落进水洼里。',
          scene: S.land('noon', 540, { sunAt: [90, 90], r: 56 }) + S.puff(420, 90, 0.9) + S.farTree(1840, 520, 1.6) + S.farTree(1090, 510, 0.8) +
            `<g opacity=".9">${rainbow(1290, 640, 560)}</g>`.replace(/<path d="[^"]*" fill="none" stroke="#262320"[^>]*>/, '').replace(/stroke-width="16"/g, 'stroke-width="17"') + `<rect y="506" width="1920" height="204" fill="${S.TIMES.noon.near}"/>` +
            S.puddle(1440, 1830, 676, 26) + S.shadow(460, 668, 860) + A('xiaofangche', o) + spray(h, { x: 1590, y: 650 }, 520, 40) +
            [[1735, 540, 1.7], [1300, 400, 1.4], [1370, 520, 1.3], [1790, 620, 1.4]].map(([x, y, k]) => S.drop(x, y, k)).join('') +
            S.flower(1100, 690, 0.8, { color: PINK }) + S.flower(1220, 696, 0.7, { color: GOLD }),
          note: '这是谁？水里有什么颜色？'
        };
      })(),
      (() => { // the farm: looking down over the striped fields
        const o = { cx: 1230, base: 590, w: 700 };
        const rows = Array.from({ length: 15 }, (_, i) => { const a = -1400 + i * 330; return `<path d="M ${1000 + (i - 7) * 14} 290 L ${a} 720 H ${a + 165} L ${1007 + (i - 7) * 14} 290 Z" fill="#79B24F"/>`; }).join('');
        return {
          lines: ['这是{拖}，', '突突突，带来一车花。'],
          label: '农场里，一行一行的菜地伸向远方。{拖:车}拉着装满花的小木车突突突地开过来，花瓣一路飞。',
          scene: S.land('noon', 320, { sunAt: [1080, 80], r: 50, hills: 0.7 }) + S.puff(560, 90, 0.9) + `<rect y="286" width="1920" height="420" fill="#93CB62"/>` + rows +
            `<g transform="translate(330 300)"><rect x="-120" y="-120" width="240" height="124" fill="#C4473A"/><path d="M -140 -116 L -80 -190 H 80 L 140 -116 Z" fill="#8C3A34"/><path d="M -40 4 V -70 H 40 V 4 M -40 4 L 40 -70 M 40 4 L -40 -70" fill="none" stroke="#FFF1D6" stroke-width="8"/><rect x="150" y="-190" width="70" height="194" fill="#C9CED2"/><path d="M 150 -188 Q 185 -250 220 -188 Z" fill="#8E979D"/></g>` + S.farTree(80, 300, 1.1) + S.farTree(1780, 300, 1.2) + S.farTree(1870, 304, 0.9) +
            `<path d="M -20 552 H 1940 V 636 H -20 Z" fill="#D9B98A"/><path d="M -20 552 H 1940" stroke="${INK}" stroke-width="6"/>` + S.shadow(1230, 592, 560) + S.shadow(820, 592, 340) + flowerCart(o) + A('tuolaji', o) +
            petals([[560, 380, PINK, 20], [470, 300, GOLD, -30], [390, 430, VIOLET, 50], [300, 360, PINK, -10], [190, 470, '#FF8A3D', 30], [610, 270, '#FF8A3D', 60]]) +
            S.sfx('突', 1480, 315, 85, -8) + S.sfx('突', 1575, 225, 110, 5) + S.sfx('突！', 1772, 165, 132, -6),
          note: '这是谁？学拖拉机的声音：突突突！'
        };
      })(),
      { // from inside the dark tunnel, looking out
        lines: ['这是{救}，', '嘀嘟，嘀嘟，来啦！'],
        label: '从黑黑的隧道里往外看，圆圆的洞口外面很亮，{救:车}嘀嘟嘀嘟地开过洞口，车顶的蓝灯一闪一闪。',
        scene: S.land('noon', 520, { sunAt: [1250, 170], r: 46 }) + S.puff(690, 180, 0.8) + S.farTree(420, 500, 1.4) + S.farTree(1500, 500, 1.3) + S.farHouse(1390, 500, 1, { roof: RED }) + S.lane(0, 1920, 580, 140) +
          `<circle cx="908" cy="250" r="150" fill="#4F8FEF" opacity=".22"/>` + S.shadow(960, 652, 860) + A('jiuhuche', { cx: 970, base: 650, w: 960, lights: true }) + S.motion(480, 470, 0, 3, 90) +
          `<path fill-rule="evenodd" d="M -20 -20 H 1940 V 720 H -20 Z M 300 720 V 420 Q 310 40 960 36 Q 1610 40 1620 420 V 720 Z" fill="#2E2A33"/>` +
          `<path d="M 270 730 V 420 Q 280 6 960 4 Q 1640 6 1650 420 V 730" fill="none" stroke="#6E6470" stroke-width="58" stroke-dasharray="86 8"/><path d="M 300 730 V 420 Q 310 40 960 36 Q 1610 40 1620 420 V 730" fill="none" stroke="${INK}" stroke-width="10"/>` +
          S.sfx('嘀嘟！', 235, 260, 135, -9) + S.sfx('嘀嘟！', 1685, 250, 135, 9),
        note: '这是谁？学救护车的声音：嘀嘟，嘀嘟！'
      },
      { // all of them in two rows, and an empty place
        lines: ['大家站好，要拍照了。', '咦，{卡}呢？'],
        hide: ['kache'], // hidden behind 校车 on purpose: only its bell peeks over the roof
        label: '七辆车在家门口站成两排准备拍照，前排{警}和{火}中间空着。{挖}很惊讶。仔细看，{校:车}车顶后面露出一个小铃铛。',
        scene: lawn(G - 120, { x: 1000, s: 2.4 }) + family({ kache: 'hidden', expr: { wajueji: 'surprised' } }) +
          spot(700, 662) + S.sfx('？', 700, 645, 170, 0),
        note: '小卡车去哪儿了？找一找，哪里有一个小铃铛？'
      },
      (() => { // closer: the bell rings behind the bus
        const k = { cx: 930, base: 514, w: 640, expr: 'sad' }, b = S.at('kache', k, 'bell');
        return {
          lines: ['叮铃铃……', '声音从后面来。'],
          hide: ['kache'], // still behind 校车: the bell rings over the roof
          label: '走近一点看：大大的{校:车}车顶后面，小铃铛叮铃铃地响。旁边的{拖:车}和{救:车}都转过头来，很惊讶。',
          scene: S.land('noon', 470, { sunAt: [1690, 90], r: 56 }) + S.puff(300, 120, 1) + S.farTree(520, 440, 1.4) + S.farTree(1400, 440, 1.2) +
            A('kache', k) + S.shadow(960, 652, 720) + A('xiaoche', { cx: 960, base: 650, w: 840, expr: 'surprised' }) +
            S.shadow(130, 680, 620) + A('tuolaji', { cx: 130, base: 680, w: 700, expr: 'surprised' }) + S.shadow(1800, 680, 620) + A('jiuhuche', { cx: 1790, base: 680, w: 700, flip: true, expr: 'surprised' }) +
            ring(b.x, b.y + 10, 52) + S.sfx('叮铃铃……', b.x + 20, 150, 130, -4),
          note: '铃声是从哪里来的？'
        };
      })(),
      { // behind the bus (as big as on the page before): so small, so sad
        lines: ['{救}说：“让我看看。”', '{卡}被挡住了！'],
        hide: ['kache'], // half behind 校车 on purpose: only its face and bell stick out
        label: '{校:车}停在前面。{救:车}开到后面探头一看：小小的{卡:车}在大车后面，只露出小脸和铃铛，很难过。',
        scene: S.land('noon', 400, { sunAt: null }) + S.puff(420, 110, 1) + S.farTree(60, 375, 1.2) + S.farTree(640, 372, 0.9) + S.farHouse(330, 370, 1.4, { roof: RED }) +
          S.shadow(960, 626, 260) + S.shadow(1360, 657, 720) +
          S.farTree(1850, 375, 1.3) + A('kache', { cx: 1030, base: 625, w: 480, flip: true, expr: 'sad' }) + A('xiaoche', { cx: 1360, base: 655, w: 840 }) +
          S.shadow(410, 688, 620) + A('jiuhuche', { cx: 410, base: 686, w: 700, expr: 'surprised' }),
        note: '小卡车躲在哪里？为什么难过？（太小了，被大车挡住了）'
      },
      (() => { // the warm moment: this place is yours
        const d = S.digger({ cx: 1500, base: 650, w: 1000, flip: true, expr: 'happy' }, { elbow: [450, 34], wrist: [565, 150], rot: 0 });
        const cx = 960, cy = 610;
        return {
          lines: ['{挖}说：“{卡}，来！', '这是你的位置！”'],
          label: '草地上用花围成一个圆圈，阳光照在上面，那是前排中间空着的位置。{挖:车}用长手臂指着它，{卡:车}从左边开心地开过来，头上有小红心。',
          scene: S.land('noon', 380, { sunAt: [960, 30], r: 60 }) + S.puff(380, 110, 1.1) + S.puff(1700, 70, 0.8) + [[640, 0.9], [760, 1.1], [1880, 1]].map(([x, k]) => S.farTree(x, 352, k)).join('') + S.farHouse(120, 350, 1.6, { roof: RED }) +
            `<path d="M 900 60 H 1020 L ${cx + 300} ${cy} H ${cx - 300} Z" fill="#FFF3B8" opacity=".5"/><ellipse cx="${cx}" cy="${cy}" rx="300" ry="62" fill="#FFF3B8"/>` +
            Array.from({ length: 16 }, (_, i) => { const a = (i + 0.5) * Math.PI / 8; return [cx + Math.cos(a) * 300, cy + Math.sin(a) * 62, i]; }).sort((p, q) => p[1] - q[1]).map(([x, y, i]) => `<g transform="translate(${x} ${y})">` + [0, 72, 144, 216, 288].map(a => `<circle cx="${Math.sin(a * Math.PI / 180) * 13}" cy="${-Math.cos(a * Math.PI / 180) * 11}" r="10" fill="${[PINK, GOLD, VIOLET, '#FF8A3D'][i % 4]}" stroke="${INK}" stroke-width="4"/>`).join('') + `<circle r="9" fill="#FFF1B8" stroke="${INK}" stroke-width="4"/></g>`).join('') +
            S.shadow(1590, 652, 600) + d.svg + S.shadow(330, 652, 480) + A('kache', { cx: 330, base: 650, w: 560 }) + S.motion(60, 500, 0, 2, 60) +
            S.heart(410, 330, 1.7) + S.heart(510, 270, 1.1) + S.heart(320, 280, 0.9),
          note: '指一指：小卡车的位置在哪里？'
        };
      })(),
      (() => { // click! the camera big in front, the whole family beyond
        const c = [1700, 716, 1.6], t = camTop(...c);
        return {
          lines: ['小鸟一按，咔嚓！', '这是我们家！'],
          label: '小鸟在大大的相机上一按，闪光灯亮了，咔嚓！八辆车都笑着，{卡}在前排中间，花瓣满天飞。',
          scene: lawn(420, { x: 780, s: 2, sunAt: [1240, 90] }) + `<g transform="translate(6 78) scale(.79)">${family()}</g>` +
            petals([[90, 210, PINK, 20], [250, 290, GOLD, -40], [420, 200, VIOLET, 60], [560, 260, PINK, 10], [1010, 250, '#FF8A3D', -20], [1180, 180, GOLD, 30], [1330, 270, PINK, 70], [1090, 60, VIOLET, 0], [150, 80, '#FF8A3D', 45], [1380, 80, GOLD, -60]]) +
            S.sfx('咔嚓！', 700, 170, 170, -5) + camera(...c, { flash: true }) + bird(t.x, t.y, 2, { flip: true, fly: true }) + S.flower(60, 745, 0.75, { color: PINK }) + S.flower(520, 742, 0.6, { color: GOLD }) + S.flower(930, 745, 0.65, { color: VIOLET }) + S.tuft(260, 690, 1.6) + S.tuft(760, 690, 1.4),
          note: '数一数，照片里有几辆车？'
        };
      })(),
      { // night, looking in at the window from outside
        lines: ['照片挂在墙上，', '这是我们家。'],
        label: '晚上，从外面隔着窗户往里看：屋里亮亮的，墙上挂着那张全家照，{挖:车}和{卡:车}在照片下面，困了。外面有月亮和星星。',
        scene: S.land('night', 560, { sunAt: [1740, 150], r: 62 }) + S.farTree(1660, 545, 1.2, 'night') + S.farTree(1850, 550, 1.6, 'night') +
          `<rect x="-20" y="-20" width="1570" height="740" fill="#6B4A52" stroke="${INK}" stroke-width="9"/>` +
          Array.from({ length: 40 }, (_, i) => `<rect x="${(i * 211) % 1480 + 10}" y="${(i * 97) % 680 + 6}" width="58" height="20" rx="5" fill="#7C5860"/>`).join('') +
          `<rect x="112" y="22" width="1326" height="620" rx="14" fill="#F3E3C6" stroke="${INK}" stroke-width="9"/><rect x="146" y="54" width="1258" height="560" fill="#F9DFA6" stroke="${INK}" stroke-width="8"/><rect x="150" y="540" width="1250" height="70" fill="#C8955E"/><path d="M 150 540 H 1400" stroke="${INK}" stroke-width="6"/>` +
          photo(412, 86, 726) + S.shadow(560, 606, 330) + A('wajueji', { cx: 560, base: 604, w: 420, expr: 'sleepy' }) + S.shadow(1010, 606, 300) + A('kache', { cx: 1010, base: 604, w: 350, flip: true, expr: 'sleepy' }) +
          `<path d="M 146 54 H 330 Q 320 330 220 440 Q 200 520 210 614 H 146 Z M 1404 54 H 1220 Q 1230 330 1330 440 Q 1350 520 1340 614 H 1404 Z" fill="#D8694F" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M 210 60 Q 210 300 176 430 M 270 60 Q 266 290 206 420 M 1340 60 Q 1340 300 1374 430 M 1280 60 Q 1284 290 1344 420" fill="none" stroke="#A84C3A" stroke-width="7" stroke-linecap="round"/>` +
          `<rect x="86" y="634" width="1378" height="38" rx="8" fill="#F3E3C6" stroke="${INK}" stroke-width="8"/>` + ivy(),
        note: '拿出你们家的照片，一起说：“这是＿＿。”'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“这是”？',
      note: '答案：正文里一共 11 个“这是”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(0 40)">${photo(40, 120, 540)}</g>
        <path d="M 470 560 L 380 430 M 340 470 L 380 425 L 430 450" fill="none" stroke="${INK}" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 470 560 L 380 430 M 340 470 L 380 425 L 430 450" fill="none" stroke="#D42C18" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'zheshi' }, book));
})();

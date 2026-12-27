/* 《一、二，拉！》 可定制书架 18 · 新词：二  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车、火车、消防车
   回家的路口有一块大石头。{挖}推不动，{火}拉不动。{消}喊“一、二！”，大家跟着节奏一起拉，石头拉开了。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320', WATER = '#7FC4EE', ROPE = '#D9A55A';
  // The place: a mountain valley. Grass on the left, the big rock in the middle, the road home on the right.
  // {消} comes from the road side (right). Everybody pulls to the left, {消} pushes from the right. Morning (1-3) -> noon (4-11) -> later (12) -> dusk (13).

  // ---------- local props ----------
  // the big grey rock; (cx, base) = middle of its bottom, s = size. tied: a rope is wrapped round it. rot tilts it round its bottom middle
  const RX = 125, RH = 210;
  function bigRock(cx, base = 560, { tied = false, s = 1, rot = 0 } = {}) {
    const P = (dx, dy) => `${cx + dx * s} ${base + dy * s}`, k = Math.max(1, Math.sqrt(s));
    const body = `M ${P(-RX, 4)} Q ${P(-RX - 16, -RH * 0.7)} ${P(-RX * 0.35, -RH)} Q ${P(RX * 0.5, -RH - 12)} ${P(RX, -RH * 0.42)} Q ${P(RX + 14, 0)} ${P(RX * 0.8, 4)} Z`;
    return `<g${rot ? ` transform="rotate(${rot} ${cx} ${base})"` : ''}><path d="${body}" fill="#A7A29A" stroke="${INK}" stroke-width="${8 * k}" stroke-linejoin="round"/>` +
      `<path d="M ${P(RX * 0.42, -RH * 0.86)} Q ${P(RX * 0.86, -RH * 0.66)} ${P(RX - 5, -RH * 0.4)} Q ${P(RX + 6, -4)} ${P(RX * 0.78, 0)} L ${P(RX * 0.3, 0)} Q ${P(RX * 0.72, -RH * 0.4)} ${P(RX * 0.42, -RH * 0.86)} Z" fill="#8F8A84"/>` +
      `<path d="M ${P(-60, -150)} q ${30 * s} ${-22 * s} ${66 * s} ${-16 * s}" fill="none" stroke="#D5D3CF" stroke-width="${10 * s}" stroke-linecap="round"/>` +
      `<path d="M ${P(20, -60)} l ${22 * s} ${-18 * s} l ${8 * s} ${20 * s} M ${P(-70, -40)} l ${18 * s} ${-12 * s}" fill="none" stroke="${INK}" stroke-width="${5 * k}" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>` +
      (tied ? [[INK, 18], [ROPE, 9]].map(([c, w]) => `<path d="M ${P(-RX - 2, -95)} Q ${P(0, -70)} ${P(RX - 1, -95)}" fill="none" stroke="${c}" stroke-width="${w * k}" stroke-linecap="round"/>`).join('') : '') + '</g>';
  }
  const rockTie = (cx, base = 560, s = 1) => ({ x: cx + (-RX + 2) * s, y: base - 94 * s });
  // a rope from p to q; sag = how much it hangs down (0 = pulled tight), w = how thick
  const rope = (p, q, sag = 0, w = 8) => {
    const d = `M ${p.x} ${p.y} Q ${(p.x + q.x) / 2} ${(p.y + q.y) / 2 + sag} ${q.x} ${q.y}`;
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w * 2}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${ROPE}" stroke-width="${w}" stroke-linecap="round"/>`;
  };
  // where a point of a tilted character is
  const at = (key, o, p) => {
    const q = S.at(key, o, p), t = (o.rot || 0) * Math.PI / 180, x = q.x - o.cx, y = q.y - o.base;
    return { x: o.cx + x * Math.cos(t) - y * Math.sin(t), y: o.base + x * Math.sin(t) + y * Math.cos(t) };
  };
  // {消}'s water: an arc from p to q with drops where it lands
  function spray(p, q, lift = 160) {
    const cx = (p.x + q.x) / 2, cy = Math.min(p.y, q.y) - lift, d = `M ${p.x} ${p.y} Q ${cx} ${cy} ${q.x} ${q.y}`;
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="40" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="${WATER}" stroke-width="27" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-dasharray="26 44"/>` +
      `<circle cx="${p.x}" cy="${p.y}" r="15" fill="#9A958E" stroke="${INK}" stroke-width="5"/>` +
      [[-90, 30, -40], [-50, -34, -20], [20, -40, 10], [80, 10, 40], [120, 70, 40], [-130, 90, -30]].map(([dx, dy, r]) => S.drop(q.x + dx, q.y + dy, 1.4, r)).join('');
  }
  // rays of light or effort from (x, y)
  const rays = (x, y, color, o, n = 14, from = 0, to = 360) => `<g fill="${color}" opacity="${o}">` + Array.from({ length: n }, (_, i) => {
    const a = (from + (to - from) * i / n) * Math.PI / 180, b = a + (to - from) / n * 0.5 * Math.PI / 180;
    return `<path d="M ${x} ${y} L ${x + Math.cos(a) * 2300} ${y + Math.sin(a) * 2300} L ${x + Math.cos(b) * 2300} ${y + Math.sin(b) * 2300} Z"/>`;
  }).join('') + '</g>';
  // the valley in the background: high mountains and pines
  const vale = (time, g, opt = {}, pines = []) => S.land(time, g, Object.assign({ hills: 1.45 }, opt)) + pines.map(([x, k]) => S.farPine(x, g - 26, k, time)).join('');
  const puffs = (list) => list.map(([x, y, r, o = 0.92]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" opacity="${o}"/>`).join('');

  const book = {
    title: '一、二，拉！', word: '二', cars: ['wajueji', 'kache', 'huoche', 'xiaofangche'],
    sub: '{挖}一家的故事　新词：二',
    cover: (() => {
      const rk = [1290, 640, 1.6], hc = { cx: 850, base: 640, w: 490, flip: true, rot: 5 }, wa = { cx: 465, base: 640, w: 430, flip: true, rot: 5 }, ka = { cx: 150, base: 640, w: 270, flip: true, rot: 5 };
      return {
        label: '{火:车}、{挖:车}和{卡:车}用绳子连成一排，翘起车头使劲拉一块又高又大的石头；{消:车}在石头另一边一边推一边喊“一、二！”。',
        scene: vale('morning', 540, { sunAt: [330, 120], r: 70 }, [[70, 1.1], [620, 0.9], [1800, 1.4]]) + rays(1290, 420, '#FFFFFF', 0.28, 16) + `<rect y="590" width="1920" height="120" fill="#7DB45C"/>` + S.lane(1440, 1940, 636, 80) +
          S.shadow(500, 644, 620) + S.shadow(960, 644, 420) + A('xiaofangche', { cx: 1672, base: 650, w: 440, flip: true, label: true }) + bigRock(...rk.slice(0, 2), { s: rk[2], tied: true, rot: -4 }) +
          rope(rockTie(...rk), at('huoche', hc, 'back'), 0, 11) + rope(at('huoche', hc, 'front'), at('wajueji', wa, [60, 270]), 0, 10) + rope(at('wajueji', wa, 'bucket'), at('kache', ka, 'back'), 0, 9) +
          A('huoche', hc) + A('wajueji', wa) + A('kache', ka) + S.dust(1105, 640, 1.6) + S.dust(1478, 652, 1.2) + S.sfx('一、二！', 1610, 215, 130, -7),
        note: '陪读提示：一起喊“一、二！”，喊到“二”的时候用力拉一下。'
      };
    })(),
    pages: [
      { // far: the road home goes between two hills, and the rock stands in the gap
        lines: ['回家的路上，', '有一块大石头。'],
        label: '早上，小路弯弯地通向两座山中间，家就在山的那一边。可是路口堵着一块大石头。{火:车}、{挖:车}和{卡:车}排着队开过来，{卡}在最前面，很着急。',
        scene: vale('morning', 420, { sunAt: [260, 120], r: 62 }) + S.farHouse(1590, 300, 0.9) + S.farHouse(1690, 306, 0.7, { roof: '#5E8FC4' }) +
          `<path d="M -20 720 V 330 Q 260 250 560 300 Q 900 340 1130 210 Q 1230 160 1280 300 Q 1310 380 1400 420 H 1940 V 720 Z" fill="#8CC46B"/><path d="M 1940 60 Q 1800 90 1740 260 Q 1700 380 1560 430 L 1940 520 Z" fill="#7DB45C"/><path d="M 1130 210 Q 1230 160 1280 300 Q 1310 380 1400 420 H 1150 Q 1240 330 1130 210 Z" fill="#7DB45C"/>` +
          `<path d="M -20 610 Q 500 610 900 500 Q 1200 420 1390 410 Q 1520 390 1600 330 H 1650 Q 1640 420 1440 470 Q 1180 520 940 590 Q 560 712 -20 716 Z" fill="#E4D6B4" stroke="#B9A77E" stroke-width="6"/>` +
          [[80, 330, 1], [220, 310, 0.8], [690, 350, 0.9], [830, 330, 1.1], [1090, 260, 0.9], [1800, 250, 1], [1880, 330, 1.2]].map(([x, y, k]) => S.farPine(x, y, k, 'morning')).join('') +
          bigRock(1440, 456, { s: 1.12 }) + S.shadow(320, 662, 300) + A('huoche', { cx: 320, base: 660, w: 390 }) + S.shadow(690, 604, 280) + A('wajueji', { cx: 720, base: 602, w: 360 }) + S.shadow(1080, 524, 220) + A('kache', { cx: 1080, base: 522, w: 280, expr: 'worried' }) +
          S.tuft(1720, 640, 1.5) + S.tuft(1250, 670, 1.6),
        note: '指一指：石头在哪里？'
      },
      (() => { // so small in front of such a big rock
        const o = { cx: 470, base: 652, w: 500, expr: 'sad' }, b = S.at('kache', o, 'bell');
        return {
          lines: ['{卡}过不去了，', '叮铃铃，叮铃铃！'],
          label: '大石头像一堵高高的墙，几乎顶到天上。小小的{卡:车}停在它前面，难过地摇铃铛。',
          scene: vale('morning', 520, { sunAt: [150, 110], r: 62 }, [[60, 1.1], [860, 0.8]]) + S.puff(480, 100, 0.9, 'morning') + `<rect y="560" width="1920" height="150" fill="#E4D6B4"/><path d="M 0 560 H 1920" stroke="#B9A77E" stroke-width="6"/>` +
            `<ellipse cx="1430" cy="672" rx="560" ry="34" fill="${INK}" opacity=".2"/>` + bigRock(1400, 676, { s: 3.1 }) + S.shadow(470, 654, 420) + A('kache', o) + S.sfx('叮铃铃！', b.x - 40, b.y - 60, 125, -7) + S.lump(890, 664, 14) + S.tuft(80, 680, 1.4),
          note: '小卡车为什么过不去？'
        };
      })(),
      (() => { // close: pushing with all its strength
        const d = S.digger({ cx: 580, base: 676, w: 1150, expr: 'worried' }, { elbow: [450, 58], wrist: [548, 186], rot: -12 });
        return {
          lines: ['“一、二，推！”', '{挖}推不动。'],
          label: '{挖:车}大大的，皱着眉头，用铲斗顶着石头使劲推，满头大汗，后面扬起尘土。石头一动不动。',
          scene: vale('morning', 540, { sunAt: [130, 120], r: 66 }, [[1090, 1.1], [1820, 1.4]]) + `<rect y="586" width="1920" height="130" fill="#E4D6B4"/><path d="M 0 586 H 1920" stroke="#B9A77E" stroke-width="6"/>` +
            bigRock(1500, 690, { s: 2.6 }) + S.shadow(540, 678, 700) + d.svg + `<path d="M 1115 372 l -30 -34 M 1150 330 l -10 -46 M 1200 300 l 14 -40" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>` +
            S.dust(80, 664, 2) + S.dust(170, 676, 1.3) + S.sweat(290, 190, 3) + S.sweat(230, 290, 2.4) + S.sweat(740, 110, 2.6) + S.sfx('一、二，推！', 1390, 140, 130, -4),
          note: '挖掘机推得动吗？'
        };
      })(),
      (() => { // from higher up: {火} pulls, the others watch from the meadow
        const hc = { cx: 700, base: 610, w: 800, flip: true, expr: 'worried' }, rk = [1540, 640, 1.8], c = S.at('huoche', hc, 'chimney');
        return {
          lines: ['“一、二，拉！”', '{火}也拉不动。'],
          label: '{火:车}用绳子拴住石头，往左边使劲拉，绳子绷得直直的，白烟一团一团，也拉不动。{挖:车}和{卡:车}在远处的草地上看着。',
          scene: vale('noon', 270, { sunAt: [900, 60], r: 44, hills: 0.8 }, [[70, 0.8], [180, 0.6], [1700, 0.9], [1820, 0.7]]) + `<path d="M -20 540 Q 700 500 1940 560 V 720 H -20 Z" fill="#E4D6B4" stroke="#B9A77E" stroke-width="6"/>` +
            S.shadow(1200, 412, 170) + A('wajueji', { cx: 1170, base: 410, w: 280, expr: 'worried', flip: true }) + S.shadow(170, 422, 200) + A('kache', { cx: 170, base: 420, w: 260, expr: 'worried' }) +
            puffs([[c.x + 50, c.y - 20, 40], [c.x + 120, c.y - 50, 52], [c.x + 10, c.y - 70, 44], [c.x - 60, c.y - 60, 34]]) + S.shadow(700, 612, 640) + bigRock(rk[0], rk[1], { s: rk[2], tied: true }) + rope(rockTie(...rk), S.at('huoche', hc, 'back'), 0, 12) + A('huoche', hc) +
            S.dust(980, 612, 1.6) + S.dust(560, 616, 1.2) + S.sweat(400, 260, 3) + S.sweat(350, 350, 2.4) + S.sweat(640, 300, 2.2) + S.sfx('一、二，拉！', 1500, 160, 125, 4),
          note: '火车拉得动吗？'
        };
      })(),
      { // from the other side of the rock: {消} laughs, very big
        lines: ['{消}哈哈笑：', '“大家一起来！”'],
        label: '{消:车}从路的那一边开过来，大大的，哈哈笑着。石头另一边，小小的{火:车}、{挖:车}和{卡:车}都惊讶地看着{消}。',
        scene: vale('noon', 400, { sunAt: [760, 80], r: 52 }, [[60, 0.9], [860, 0.9], [1840, 1.3]]) + S.puff(300, 90, 0.9) + `<path d="M 700 480 H 1940 V 720 H 640 Z" fill="#BDB6AA"/><path d="M 700 480 H 1940" stroke="${INK}" stroke-width="7"/><path d="M 900 690 H 1920" stroke="#FFFFFF" stroke-width="10" stroke-dasharray="90 70" opacity=".75"/>` +
          S.shadow(190, 422, 200) + A('huoche', { cx: 190, base: 420, w: 270, expr: 'surprised' }) + S.shadow(170, 562, 160) + A('wajueji', { cx: 200, base: 560, w: 255, expr: 'surprised' }) + S.shadow(180, 686, 180) + A('kache', { cx: 180, base: 684, w: 225, expr: 'surprised' }) +
          bigRock(600, 640, { s: 1.65 }) + S.shadow(1370, 666, 960) + A('xiaofangche', { cx: 1370, base: 664, w: 1120, flip: true }) +
          `<path d="M 905 310 l -44 -26 M 885 390 l -52 -8 M 960 235 l -26 -44" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>` + S.sfx('哈哈哈！', 1300, 170, 150, -6),
        note: '消防车有什么办法？'
      },
      { // three pictures side by side; the rope runs through all of them
        lines: ['“绳子拴好，', '听我喊：一、二！”'],
        label: '三格画，一根绳子从右边一直连到左边：右边，绳子拴在石头上，{消:车}大声喊“一、二！”；中间，拴着{火:车}；左边，拴着{挖:车}，{卡:车}在后面看。',
        scene: (() => {
          const g = 560, y = g - 86, bg = (sun, pine) => vale('noon', g - 40, { sunAt: sun, r: 40 }, pine) + `<rect y="${g - 34}" width="1920" height="200" fill="#E4D6B4"/><path d="M 0 ${g - 34} H 1920" stroke="#B9A77E" stroke-width="6"/>`;
          return S.panels([
            (w) => { const o = { cx: 262, base: g, w: 540, flip: true }; return bg([430, 90], [[500, 1]]) + S.farTree(60, 520, 0.8) + S.puff(170, 210, 0.7) + S.shadow(130, 640, 190) + A('kache', { cx: 130, base: 638, w: 240, expr: 'surprised' }) + S.shadow(330, g + 2, 300) + rope({ x: S.at('wajueji', o, [70, 250]).x, y }, { x: w + 20, y }, 0, 11) + A('wajueji', o); },
            (w) => { const o = { cx: w / 2 + 10, base: g, w: 500, flip: true }; return bg([-400, 0], [[60, 1.1], [500, 0.9]]) + S.shadow(w / 2, g + 2, 400) + rope({ x: -20, y }, { x: w + 20, y }, 0, 11) + A('huoche', o) + S.puff(330, 130, 0.8) + S.tuft(70, 630, 1.2); },
            (w) => bg([-400, 0], [[690, 1.2]]) + S.shadow(560, g + 2, 440) + A('xiaofangche', { cx: 545, base: g, w: 560, flip: true }) + bigRock(165, g + 6, { s: 1.15, tied: true }) + rope({ x: -20, y }, { x: 165 - 120 * 1.15, y: g + 6 - 94 * 1.15 }, 0, 11) + S.sfx('一、二！', w / 2 + 50, 190, 150, -6)
          ], { widths: [1, 1, 1.35] });
        })(),
        note: '一起喊：一、二！'
      },
      (() => { // a long line going away from us: {卡} is the last one, right in front
        const ka = { cx: 370, base: 672, w: 780, flip: true }, wa = { cx: 930, base: 530, w: 480, flip: true }, hc = { cx: 1310, base: 432, w: 340, flip: true }, rk = [1585, 392, 0.95], b = S.at('kache', ka, 'bell');
        return {
          lines: ['一、二！一、二！', '{卡}也来拉！'],
          label: '长长的一队从眼前排到远处：最前面大大的是{卡:车}，它拴在最后面，摇着铃铛；后面是{挖:车}、{火:车}，最远的是大石头和喊“一、二！”的{消:车}。',
          scene: vale('noon', 250, { sunAt: [1180, 60], r: 42, hills: 0.75 }, [[90, 0.7], [600, 0.6], [1000, 0.7], [1700, 0.6]]) + `<path d="M -20 560 Q 700 480 1450 340 H 1940 V 420 Q 1500 470 1160 590 Q 1000 650 900 720 H -20 Z" fill="#E4D6B4" stroke="#B9A77E" stroke-width="6"/>` +
            A('xiaofangche', { cx: 1800, base: 384, w: 250, flip: true }) + bigRock(rk[0], rk[1], { s: rk[2], tied: true }) + rope(rockTie(...rk), S.at('huoche', hc, 'back'), 0, 6) + rope(S.at('huoche', hc, 'front'), S.at('wajueji', wa, [60, 270]), 0, 8) + rope(S.at('wajueji', wa, 'bucket'), S.at('kache', ka, 'back'), 0, 12) +
            S.shadow(1310, 434, 270) + A('huoche', hc) + S.shadow(990, 532, 280) + A('wajueji', wa) + S.shadow(370, 674, 640) + A('kache', ka) +
            S.sfx('叮铃！', b.x + 330, b.y - 110, 130, -8) + S.sfx('一、二！', 1690, 130, 95, 5) + S.tuft(1250, 680, 1.6) + S.tuft(1760, 640, 1.5),
          note: '小卡车站在哪里？（最后面）'
        };
      })(),
      (() => { // the earth cut open: under the rock something moves
        const g = 480, hc = { cx: 390, base: g, w: 600, flip: true, expr: 'worried' }, rk = [990, 580, 2.05];
        return {
          lines: ['一、二！一、二！', '石头动了一下！'],
          label: '看得见地下：大石头的脚埋在土里。大家一拉，石头往左边歪了一下，右边露出一道黑黑的缝。{火:车}在左边拉，{消:车}在右边推。',
          scene: vale('noon', g, { sunAt: [1240, 70], r: 48 }, [[60, 1], [1840, 1.2]]) + S.puff(420, 100, 0.8) + S.soil(0, g, 1920, 230) + `<path d="M 0 ${g} H 1920" stroke="${INK}" stroke-width="8"/><rect y="${g + 3}" width="1920" height="16" fill="#7DB45C"/>` +
            `<path d="M 700 ${g - 4} Q 720 590 800 606 H 1240 Q 1330 590 1350 ${g - 4} Z" fill="#3E2817" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
            `<path d="M 1350 ${g + 6} l 50 34 l -14 40 l 46 36 M 700 ${g + 10} l -46 30 l 10 40" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
            A('xiaofangche', { cx: 1512, base: g, w: 620, flip: true, expr: 'surprised' }) + bigRock(rk[0], rk[1], { s: rk[2], tied: true, rot: -7 }) +
            rope({ x: rockTie(...rk).x - 22, y: rockTie(...rk).y + 32 }, S.at('huoche', hc, 'back'), 0, 12) + rope(S.at('huoche', hc, 'front'), { x: -30, y: g - 60 }, 0, 11) + A('huoche', hc) +
            S.dust(720, g - 8, 1.6) + S.dust(1290, g - 4, 1.2) + `<path d="M 690 250 q -40 50 -30 110 M 640 270 q -30 40 -24 80" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>` +
            S.sfx('一、二！', 1610, 150, 130, -6),
          note: '石头动了吗？再喊：一、二！'
        };
      })(),
      (() => { // very close: all the straining faces
        const ka = { cx: 285, base: 610, w: 580, flip: true, expr: 'worried', mud: true, rot: 7 }, wa = { cx: 930, base: 664, w: 800, flip: true, expr: 'worried', mud: true, rot: 6 }, hc = { cx: 1610, base: 640, w: 740, flip: true, expr: 'worried', mud: true, rot: 6 };
        return {
          lines: ['一、二！一、二！', '再用力！'],
          label: '近近地看：{卡:车}、{挖:车}和{火:车}翘起车头，皱着眉头，满身是土，汗水飞起来，绳子绷得紧紧的。大家一起使劲！',
          scene: `<rect width="1920" height="700" fill="#FFC861"/>` + rays(960, 430, '#FF9F45', 0.75, 18) + `<path d="M -20 590 Q 960 540 1940 590 V 720 H -20 Z" fill="#A9774A" stroke="${INK}" stroke-width="9"/><path d="M -20 660 Q 960 620 1940 660 V 720 H -20 Z" fill="#916239"/>` +
            rope(at('huoche', hc, 'back'), { x: 1960, y: 640 }, 0, 14) + rope(at('huoche', hc, 'front'), at('wajueji', wa, [60, 262]), 0, 14) + rope(at('wajueji', wa, 'bucket'), at('kache', ka, 'back'), 0, 14) +
            S.dust(460, 630, 1.7) + S.dust(1250, 670, 1.9) + S.dust(1890, 640, 1.6) + A('huoche', hc) + A('wajueji', wa) + A('kache', ka) +
            S.sweat(110, 260, 3) + S.sweat(390, 230, 2.6) + S.sweat(890, 120, 3) + S.sweat(1260, 240, 3.2) + S.sweat(1480, 180, 2.8) + S.sweat(1850, 160, 3) + S.lump(620, 640, 16) + S.lump(1360, 650, 20, 30) +
            S.sfx('一、二！', 430, 150, 135, -8) + S.sfx('一、二！', 1610, 110, 105, 5),
          note: '大家用力的时候脸是什么样的？学一学！'
        };
      })(),
      (() => { // the biggest moment: the rock comes flying out, light from the open road
        const ka = { cx: 150, base: 560, w: 290, flip: true, rot: 14, mud: true }, wa = { cx: 430, base: 640, w: 430, flip: true, rot: 10, mud: true }, hc = { cx: 790, base: 580, w: 420, flip: true, rot: 12, mud: true };
        const rk = [1130, 560, 1.55];
        return {
          lines: ['一、二，拉——', '石头拉开了！'],
          label: '石头一下子被拉出来，滚到草地上，尘土飞扬。{卡:车}、{挖:车}和{火:车}满身是土，往后一仰，笑了。右边的路口空了，亮亮的，看得见远处的家。{消:车}也笑了。',
          scene: vale('noon', 420, { sunAt: null, hills: 1.2 }, [[50, 0.9], [900, 0.8]]) + `<circle cx="1500" cy="330" r="240" fill="#FFF3B8" opacity=".65"/>` + rays(1500, 340, '#FFF3B8', 0.7, 18) +
            `<path d="M -20 720 V 440 Q 700 400 1200 430 H 1940 V 720 Z" fill="#84C95A"/><path d="M 1440 392 H 1530 Q 1540 470 1660 560 Q 1760 640 1940 700 V 720 H 1180 Q 1360 560 1440 392 Z" fill="#E4D6B4" stroke="#B9A77E" stroke-width="6"/>` + S.farHouse(1430, 394, 1.2) + S.farHouse(1560, 392, 0.9, { roof: '#5E8FC4' }) +
            `<path d="M 1290 640 Q 1380 600 1490 612 Q 1560 640 1480 668 Q 1380 690 1300 672 Z" fill="#7A5634" stroke="${INK}" stroke-width="7"/>` +
            A('xiaofangche', { cx: 1665, base: 565, w: 440, flip: true }) +
            puffs([[1010, 600, 70, 0.9], [1120, 640, 80, 0.95], [1240, 620, 66, 0.9], [1330, 560, 44, 0.8], [940, 640, 48, 0.85]]) +
            rope({ x: rk[0] - 175, y: rk[1] - 60 }, at('huoche', hc, 'back'), 40, 10) + rope(at('huoche', hc, 'front'), at('wajueji', wa, [60, 270]), 36, 10) + rope(at('wajueji', wa, 'bucket'), at('kache', ka, 'back'), 30, 9) +
            bigRock(rk[0], rk[1], { s: rk[2], tied: true, rot: -24 }) + S.dust(1080, 600, 2) + S.dust(1250, 610, 1.6) + [[1010, 220, 20], [1290, 200, 26, 40], [1350, 300, 16], [930, 330, 15]].map(a => S.lump(...a)).join('') +
            A('huoche', hc) + A('wajueji', wa) + A('kache', ka) + S.sfx('拉——', 500, 190, 190, -7),
          note: '石头去哪儿了？路口空了吗？'
        };
      })(),
      (() => { // {卡} first, coming right past us
        const o = { cx: 1250, base: 664, w: 980, mud: true }, b = S.at('kache', o, 'bell');
        return {
          lines: ['路通了！', '叮铃铃，叮铃铃！'],
          label: '{卡:车}第一个开上了路，大大的，满身是土，笑着摇铃铛，{消:车}跟在后面。远处的草地上，{火:车}和{挖:车}站在大石头旁边笑着看。',
          scene: vale('noon', 350, { sunAt: [1500, 90], r: 56, hills: 1 }, [[930, 0.8], [1880, 1.2]]) + S.puff(260, 80, 0.8) + S.farHouse(1740, 326, 1.2) + S.farHouse(1830, 330, 0.8, { roof: '#5E8FC4' }) +
            `<path d="M -20 500 Q 500 470 900 520 Q 1300 560 1940 540 V 720 H 560 Q 320 610 -20 580 Z" fill="#BDB6AA" stroke="${INK}" stroke-width="7"/><path d="M 60 540 Q 420 535 760 640" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-dasharray="60 46" opacity=".8"/>` +
            S.shadow(140, 397, 200) + A('huoche', { cx: 140, base: 395, w: 270, mud: true }) + S.shadow(390, 387, 170) + A('wajueji', { cx: 420, base: 385, w: 280, mud: true }) + bigRock(665, 420, { s: 0.85 }) +
            S.shadow(420, 582, 340) + A('xiaofangche', { cx: 420, base: 580, w: 400 }) + S.shadow(1250, 668, 820) + S.dust(860, 650, 1.8) + A('kache', o) + S.motion(840, 470, 0, 3, 100) + S.sfx('叮铃铃！', b.x - 420, b.y - 60, 145, -6) +
            `<path d="M ${b.x - 50} ${b.y - 6} q -20 -20 -14 -48 M ${b.x + 50} ${b.y - 6} q 20 -20 14 -48" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`,
          note: '谁第一个开上了路？'
        };
      })(),
      (() => { // bath time
        const xf = { cx: 1500, base: 640, w: 640, flip: true }, h = S.at('xiaofangche', xf, 'hoseOut'), hc = { cx: 320, base: 600, w: 560 }, wa = { cx: 890, base: 650, w: 540 };
        const foam = (x, y) => [[0, 0, 26], [34, 12, 20], [-32, 14, 18], [12, 28, 16], [58, -22, 11], [-54, -18, 9]].map(([a, b, r]) => `<circle cx="${x + a}" cy="${y + b}" r="${r}" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/>`).join('');
        return {
          lines: ['{消}喷水：', '“一、二，洗澡啰！”'],
          label: '{消:车}掉过头，用水管喷出两道水，落在{挖:车}和{火:车}身上，泥水哗哗地流到地上，到处是泡泡。大家哈哈笑。{卡:车}在后面的路上等着。',
          scene: vale('noon', 380, { sunAt: [1770, 90], r: 56 }, [[60, 0.9], [640, 0.8]]) + `<path d="M 980 470 H 1940 V 420 H 1040 Z" fill="#BDB6AA" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` + bigRock(780, 420, { s: 0.7 }) + S.farTree(1180, 415, 0.8) + S.puff(500, 80, 0.9) + S.puff(1050, 60, 0.7) + S.farHouse(1600, 330, 1) + S.shadow(1800, 454, 190) + A('kache', { cx: 1800, base: 452, w: 230, flip: true }) +
            S.puddle(60, 1190, 668, 34) + `<path d="M 200 650 q 40 -14 80 0 M 520 656 q 40 -14 80 0 M 1010 654 q 40 -14 80 0" fill="none" stroke="#B98556" stroke-width="10" stroke-linecap="round"/>` +
            spray(h, { x: 330, y: 440 }, 510) + A('huoche', hc) + spray(h, { x: 850, y: 400 }, 290) + A('wajueji', wa) + foam(200, 420) + foam(1010, 600) + foam(505, 580) + foam(700, 640) + foam(1090, 470) + [[640, 470, 20], [560, 400, 13], [1160, 540, 17], [720, 300, 15], [1130, 330, 12], [90, 330, 16], [610, 620, 12], [1200, 640, 14], [140, 250, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#DDF3FC" fill-opacity=".7" stroke="${INK}" stroke-width="4"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.35}" r="${r * 0.22}" fill="#FFFFFF"/>`).join('') +
            S.shadow(1500, 642, 560) + A('xiaofangche', xf) + S.tuft(1290, 690, 1.3),
          note: '消防车又开玩笑了！你喜欢喷水吗？'
        };
      })(),
      (() => { // far, dusk: over the hill, all in a row
        const y = (x) => 610 - 210 * Math.exp(-Math.pow((x - 960) / 560, 2)), a = (x) => Math.atan2(y(x + 60) - y(x - 60), 120) * 180 / Math.PI;
        const line = Array.from({ length: 49 }, (_, i) => `${i ? 'L' : 'M'} ${-20 + i * 41} ${y(-20 + i * 41).toFixed(1)}`).join(' ');
        const on = (key, cx, w) => A(key, { cx, base: y(cx) - 2, w, rot: a(cx) });
        return {
          lines: ['大家一起回家，', '一、二，一、二！'],
          label: '傍晚，大太阳快下山了，大家干干净净的，排成一队翻过小山坡：{卡:车}在最前面，后面是{挖:车}、{火:车}和{消:车}。山坡下面，家里的灯亮了。',
          scene: S.land('dusk', 560, { sunAt: [1240, 270], r: 170, hills: 1.45 }) + S.puff(300, 110, 1.1, 'dusk') + S.puff(1700, 90, 0.8, 'dusk') + [[60, 1.1], [150, 0.8]].map(([x, k]) => S.farPine(x, 560, k, 'dusk')).join('') +
            S.farHouse(1800, 560, 1.5, { roof: '#A3564F', wall: '#F3CFA4', lit: true }) + S.farPine(1900, 570, 1.1, 'dusk') +
            `<path d="${line} V 720 H -20 Z" fill="#6E9A48"/><path d="${line}" fill="none" stroke="#A89A97" stroke-width="30" transform="translate(0 14)"/><path d="${line}" fill="none" stroke="${INK}" stroke-width="7"/>` +
            on('xiaofangche', 330, 400) + on('huoche', 740, 390) + on('wajueji', 1170, 380) + on('kache', 1530, 290) +
            S.sfx('一、二，', 480, 190, 105, -8) + S.sfx('一、二！', 960, 120, 120, -4) + S.flower(560, 700, 0.6) + S.flower(1330, 700, 0.6, { color: '#F2B630' }) + S.tuft(250, 690, 1.4, '#4F7A3A') + S.tuft(1640, 690, 1.4, '#4F7A3A'),
          note: '一起走：一、二，一、二！'
        };
      })()
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“二”？',
      note: '答案：正文里一共 13 个“二”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(-1000 -60) scale(1)">${bigRock(1430, 560, { tied: true })}</g>
        <path d="M 310 405 Q 200 420 40 400" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>
        <path d="M 310 405 Q 200 420 40 400" fill="none" stroke="${ROPE}" stroke-width="12" stroke-linecap="round"/>
        ${S.sfx('一、二！', 310, 200, 110, -6)}
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'er' }, book));
})();

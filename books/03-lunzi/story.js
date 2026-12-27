/* 《轮子去哪儿了？》 可定制书架 3 · 新词：轮子  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车
   地图：海边。左边是高高的草坡，坡顶有路；右边坡下是沙滩，沙滩上有一大堆沙；再右边是海角和灯塔。
   轮子从左边坡顶滚到右边坡下。时间：早上 → 中午 → 下午 → 傍晚。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320', SAND = '#F2D38B', SAND2 = '#E3BF72';
  const many = (list, f) => list.map(a => f(...a)).join('');
  let n = 0;
  const id = (p) => 'lz' + p + (++n);

  // ---------- the seaside (soft, no ink) ----------
  const SEA = { morning: ['#A9D8DC', '#7FC0CF'], noon: ['#7CC6E2', '#4FA6CF'], dusk: ['#E59A86', '#8A6C98'] };
  const lighthouse = (x, base, s = 1, lit = false) => `<g transform="translate(${x} ${base}) scale(${s})">` + (lit ? '<path d="M 0 -196 L -2200 -420 V 60 Z M 0 -196 L 900 -330 V -60 Z" fill="#FFF0A8" opacity=".35"/>' : '') +
    `<path d="M -30 0 L -20 -170 H 20 L 30 0 Z" fill="#FFF6E8"/><path d="M -28 -34 L -25 -76 H 25 L 28 -34 Z M -23 -112 L -21 -150 H 21 L 23 -112 Z" fill="#DD6A55"/><rect x="-28" y="-178" width="56" height="10" fill="#6B5B57"/><rect x="-16" y="-212" width="32" height="34" fill="#FFE27A"/><path d="M -22 -210 L 0 -238 L 22 -210 Z" fill="#DD6A55"/></g>`;
  const sail = (x, y, s = 1, c = '#FFFFFF') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M -40 0 H 44 L 28 20 H -26 Z" fill="#C9705A"/><path d="M -2 -6 V -92 L 42 -6 Z" fill="${c}"/><path d="M -8 -6 V -74 L -36 -6 Z" fill="#FFE3B0"/></g>`;
  const gull = (x, y, s = 1) => `<path d="M ${x - 30 * s} ${y} q ${15 * s} ${-22 * s} ${30 * s} 0 q ${15 * s} ${-22 * s} ${30 * s} 0" fill="none" stroke="#FFFFFF" stroke-width="${7 * s}" stroke-linecap="round"/>`;
  // sky, sea from the horizon h down to y1, a headland with the lighthouse at lx (null = none)
  const coast = (time, h, y1, { sunAt, r = 56, lx = 1700, lit = false } = {}) => {
    const g = id('c'), c = SEA[time];
    return S.land(time, h, { sunAt, r, hills: 0, near: false }) + `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><rect y="${h}" width="1920" height="${y1 - h + 20}" fill="url(#${g})"/>` +
      Array.from({ length: 9 }, (_, i) => `<rect x="${(i * 433 + 90) % 1860}" y="${h + 22 + (i * 37) % Math.max(20, y1 - h - 30)}" width="${70 + (i * 29) % 60}" height="6" rx="3" fill="#FFFFFF" opacity=".45"/>`).join('') +
      (lx === null ? '' : `<path d="M ${lx - 230} ${h + 14} Q ${lx - 150} ${h - 60} ${lx - 30} ${h - 62} Q ${lx + 120} ${h - 80} ${lx + 300} ${h + 14} Z" fill="${time === 'dusk' ? '#7E7A5C' : '#9CCB86'}"/>` + lighthouse(lx, h - 60, 0.9, lit));
  };
  const beach = (d) => `<path d="${d}" fill="#F7E3B0"/>`;
  const wet = (d) => `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" opacity=".8"/>`;
  const shell = (x, y, s = 1, c = '#F2A7A0') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M 0 0 Q -34 -14 -30 -38 Q -16 -56 0 -52 Q 16 -56 30 -38 Q 34 -14 0 0 Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M 0 -4 V -46 M -6 -6 L -18 -42 M 6 -6 L 18 -42" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>`;
  const star = (x, y, s = 1, a = 0) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M 0 -34 Q 5 -12 10 -11 L 33 -10 Q 14 4 14 8 L 20 29 Q 3 18 0 18 Q -3 18 -20 29 L -14 8 Q -14 4 -33 -10 L -10 -11 Q -5 -12 0 -34 Z" fill="#F08A24" stroke="${INK}" stroke-width="${6 / s}" stroke-linejoin="round"/>`;
  // a big heap of sand with a sunny and a shady side
  const heap = (cx, y, w, h) => {
    const g = id('h'), d = `M ${cx - w / 2} ${y + 6} Q ${cx - w * 0.3} ${y - h * 0.85} ${cx - w * 0.06} ${y - h} Q ${cx + w * 0.1} ${y - h * 1.04} ${cx + w * 0.2} ${y - h * 0.72} Q ${cx + w * 0.36} ${y - h * 0.3} ${cx + w / 2} ${y + 6} Z`;
    return `<clipPath id="${g}"><path d="${d}"/></clipPath><path d="${d}" fill="${SAND}"/><g clip-path="url(#${g})"><path d="M ${cx + w * 0.02} ${y - h * 1.1} Q ${cx + w * 0.02} ${y - h * 0.4} ${cx + w * 0.2} ${y + 10} H ${cx + w} V ${y - h * 1.1} Z" fill="${SAND2}"/>` +
      Array.from({ length: Math.round(w / 34) }, (_, i) => `<circle cx="${cx - w * 0.42 + (i * 0.618 % 1) * w * 0.84}" cy="${y - 12 - (i * 0.377 % 1) * h * 0.8}" r="5" fill="#CDA251"/>`).join('') + `</g><path d="${d}" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  };
  const grains = (list) => many(list, (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${SAND}" stroke="${INK}" stroke-width="5"/>`);
  const trail = (d, w = 7) => `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="2 ${w * 3}"/>`;
  const rays = (x, y, c = '#FFF3B8', o = 0.6) => Array.from({ length: 12 }, (_, i) => `<path d="M ${x} ${y} L ${x - 120} -1500 L ${x + 120} -1500 Z" transform="rotate(${i * 30 + 8} ${x} ${y})" fill="${c}" opacity="${o}"/>`).join('');
  // the hill top on the left with {卡} watching from above
  const lookout = (o, edge = 420) => `<path d="M -20 ${o.base} H ${edge - 90} Q ${edge} ${o.base} ${edge + 40} ${o.base + 90} Q ${edge + 130} ${o.base + 250} ${edge + 300} 640 H -20 Z" fill="#84C95A" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + S.tuft(edge - 60, o.base + 100, 1.2) + S.tuft(90, o.base + 160, 1.3) + A('kache', o);

  const book = {
    id: 'lunzi',
    title: '轮子去哪儿了？', word: '轮子', cars: ['wajueji', 'kache'], sub: '{挖}和{卡}的故事　新词：轮子',
    cover: {
      label: '海边，{卡:车}少了一个轮子，很着急。{卡}没看见，后面的沙堆上露出了一个轮子！{挖:车}也在找。',
      scene: coast('noon', 330, 470, { sunAt: [1130, 110], lx: 1690 }) + sail(980, 350, 0.9) + gull(700, 130, 1.1) + gull(800, 90, 0.8) +
        beach('M 0 480 Q 900 420 1920 470 V 700 H 0 Z') + S.looseWheel(1235, 268, 78, 25) + heap(1260, 580, 660, 290) + A('wajueji', { cx: 1690, base: 590, w: 440, flip: true }) +
        S.shadow(600, 662, 760) + A('kache', { cx: 590, base: 660, w: 980, expr: 'worried', missing: true }) + S.sfx('?', 260, 220, 190, -12) + star(1130, 660, 1.1, 15),
      note: '陪读提示：每次读到红色的“轮子”，用手指一下这两个字，再指一下画面里的轮子。'
    },
    pages: [
      {
        lines: ['这是{卡:车}，', '{卡}有两个圆圆的轮子。'],
        label: '早上，海边的路上，大大的蓝色{卡:车}笑着，两个轮子旁边写着 1 和 2。',
        scene: (() => {
          const y = 618, w = 1160, a = S.wheelAt(950, y, w, 'back'), b = S.wheelAt(950, y, w, 'front');
          return coast('morning', 330, 520, { sunAt: [210, 130], r: 66, lx: 1720 }) + sail(1420, 350, 0.8) + S.puff(560, 90, 0.8) + gull(1500, 140, 1) +
            `<path d="M 0 500 Q 960 460 1920 500 V 600 H 0 Z" fill="#8CC46B"/>` + S.lane(0, 1920, 560, 150, 'morning') + S.shadow(950, y + 6, 860) + A('kache', { cx: 950, base: y, w }) +
            S.numberTag(1, 330, 606, 62) + S.arrow(410, 600, a.x - 84, a.y, 500, 560) + S.numberTag(2, 1590, 606, 62) + S.arrow(1510, 600, b.x + 84, b.y, 1420, 560);
        })(),
        note: '顺着箭头指一指两个轮子，一起数“一、二”。'
      },
      {
        lines: ['咕噜噜！', '一个轮子跑掉了！'],
        label: '一个大大的轮子滚到了最前面，跑得飞快。后面的{卡}很惊讶，后面的轮子不见了，只剩下一个虚线圆圈。',
        scene: coast('morning', 300, 440, { sunAt: [130, 120], lx: 1780 }) + S.puff(1240, 90, 0.7) + `<path d="M 0 430 Q 960 400 1920 430 V 560 H 0 Z" fill="#8CC46B"/>` +
          `<path d="M 0 500 Q 700 486 1920 560 V 700 H 0 Z" fill="#BDB6AA"/><path d="M 0 500 Q 700 486 1920 560" fill="none" stroke="${INK}" stroke-width="8"/>` +
          S.shadow(430, 566, 520) + A('kache', { cx: 430, base: 564, w: 680, expr: 'surprised', missing: true }) +
          S.shadow(1330, 680, 420) + S.looseWheel(1330, 450, 225, 40) + S.motion(1070, 420, 6, 4, 210) + S.dust(1080, 650, 1.8) + S.dust(960, 676, 1.1) +
          S.sfx('咕噜噜！', 940, 160, 150, -6),
        note: '虚线圆圈是轮子原来的位置，可以问一问“这里少了什么？”'
      },
      {
        lines: ['轮子滚呀滚，', '滚下了小山坡。'],
        label: '远远地看：长长的草坡通到海边的沙滩。轮子一跳一跳地滚下去，小小的{卡}在坡顶上着急地看着，坡下有一堆沙。',
        scene: (() => {
          const h = S.makeHill({ x0: 430, y0: 240, x1: 1390, y1: 600 }, '#8CC46B'), b = (x) => h.y(x) - 8;
          return coast('morning', 330, 640, { sunAt: [700, 100], lx: 1740 }) + sail(1240, 370, 0.8) + sail(1440, 350, 0.5) + S.puff(1090, 110, 0.9) + gull(1340, 180, 1) + gull(1450, 130, 0.7) +
            h.draw() + beach('M 1330 700 Q 1380 600 1480 604 H 1920 V 700 Z') + `<path d="M 1425 600 H 1920" stroke="${INK}" stroke-width="8"/>` + heap(1690, 612, 330, 130) +
            many([[60, 236, 1], [140, 236, 0.7]], (x, y, s) => S.farTree(x, y, s, 'morning')) + `<path d="M -20 254 H 396" stroke="#BDB6AA" stroke-width="24" stroke-linecap="round"/><path d="M -20 240 H 402" stroke="${INK}" stroke-width="8"/>` + A('kache', { cx: 290, base: 244, w: 290, expr: 'worried', missing: true }) +
            trail(`M 450 ${b(450)} Q 530 ${b(450) - 90} 610 ${b(610)} Q 720 ${b(610) - 100} 810 ${b(810)} Q 910 ${b(810) - 90} 1000 ${b(1000) - 60}`, 10) +
            S.looseWheel(1075, h.y(1075) - 64, 54, 120) + S.motion(1000, h.y(1000) - 110, h.angle(1000), 3, 90) + many([[560, 520], [850, 640], [250, 420]], (x, y) => S.flower(x, y, 0.55, { color: x % 3 ? '#FFFFFF' : '#F2B630' }));
        })(),
        note: '用手指跟着轮子从山坡上往下滑。'
      },
      {
        lines: ['扑通！轮子滚进沙堆，', '轮子躲起来了。'],
        label: '大大的一堆黄沙，沙子飞起来。轮子钻进沙里，只露出上面一小块。沙堆里面还隐隐约约藏着别的东西。',
        scene: coast('noon', 300, 430, { sunAt: [1360, 110], lx: null }) + S.farTree(40, 220, 0.8) + `<path d="M -10 220 H 200 Q 330 250 430 440 H -10 Z" fill="#A5D585"/>` +
          beach('M 0 440 Q 900 400 1920 440 V 700 H 0 Z') + S.looseWheel(905, 210, 135, 60) + heap(980, 716, 1540, 516) +
          `<g opacity=".2"><path d="M 770 230 A 135 135 0 0 0 1040 230 Z" fill="#6B4A1E"/><path transform="translate(640 590) scale(1.5)" d="M -50 0 Q -60 -50 -15 -62 Q 30 -72 52 -30 Q 62 0 40 4 Z" fill="#6B4A1E"/><circle cx="1230" cy="560" r="68" fill="#6B4A1E"/></g>` +
          grains([[640, 170, 13], [560, 230, 9], [700, 100, 10], [1130, 130, 13], [1210, 210, 10], [1090, 60, 9], [480, 330, 8], [1310, 280, 8]]) + S.dust(610, 330, 1.6) + S.dust(1240, 330, 1.6) + S.sfx('扑通！', 350, 180, 160, -8) + shell(180, 640, 1.2) + star(1800, 650, 1.3, 20),
        note: '让孩子在沙堆里找一找露出来的轮子。'
      },
      {
        lines: ['叮铃铃！叮铃铃！', '{卡}的轮子呢？'],
        label: '{卡}的脸很近，难过得流眼泪，摇着车顶的铃铛。后面少了一个轮子，只有一个虚线圆圈。',
        scene: (() => {
          const o = { cx: 980, base: 672, w: 1290, expr: 'sad', missing: true, flip: true, rot: 1.5 }, b = S.at('kache', o, 'bell');
          return coast('noon', 420, 560, { sunAt: null, lx: null }) + S.puff(1560, 150, 1.6) + S.puff(1240, 90, 0.9) + S.puff(130, 400, 1) + gull(1330, 230, 1) + `<path d="M 0 560 Q 960 500 1920 560 V 700 H 0 Z" fill="#84C95A"/>` + S.lane(0, 1920, 610, 110) +
            A('kache', o) + S.shake(b.x + 14, b.y - 6, 66) + S.sfx('叮铃铃！', 390, 160, 130, -6) + S.sfx('叮铃铃！', 260, 310, 84, -4) + S.sfx('?', 1690, 370, 170, 12);
        })(),
        note: '{卡}是什么表情？（难过）'
      },
      {
        lines: ['{挖:车}来了：', '“别着急，我帮你找轮子！”'],
        label: '{挖:车}从左边开过来，很近很大，高高举起手臂打招呼。{卡}在坡顶等着，转过来看{挖}。远远的坡下有一堆沙。',
        scene: (() => {
          const d = S.digger({ cx: 440, base: 752, w: 1080 }, { elbow: [432, 44], wrist: [545, 26], rot: 150 });
          return coast('noon', 290, 620, { sunAt: [1380, 90], r: 46, lx: 1800 }) + sail(1560, 320, 0.7) + beach('M 1500 700 Q 1560 520 1920 500 V 700 Z') + heap(1770, 560, 260, 100) +
            `<path d="M -20 430 Q 900 400 1420 440 Q 1560 460 1640 720 H -20 Z" fill="#84C95A" stroke="${INK}" stroke-width="8"/><path d="M 0 700 Q 300 560 900 500 Q 1200 470 1420 470 L 1440 520 Q 1200 520 980 580 Q 700 640 640 720 H 0 Z" fill="#BDB6AA"/>` + S.tuft(1050, 690, 1.6) + S.tuft(1450, 640, 1.3) + S.flower(1180, 690, 0.8, { color: '#FFFFFF' }) +
            S.shadow(1240, 508, 340) + A('kache', { cx: 1240, base: 506, w: 440, expr: 'worried', missing: true, flip: true }) + d.svg;
        })(),
        note: '{挖}会怎么找？翻到下一页看看。'
      },
      {
        lines: ['挖一下，挖出一块石头。', '是轮子吗？不是。'],
        label: '沙滩上，{挖}从大沙堆里挖出一块灰色的石头，沙子哗哗往下掉。{卡}在左边的坡顶上看着。',
        scene: (() => {
          const d = S.digger({ cx: 830, base: 636, w: 720 }, { elbow: [448, 104], wrist: [560, 84], rot: 66 }), m = d.mouth;
          return coast('noon', 320, 480, { sunAt: [1430, 100], r: 48, lx: 1770 }) + sail(1430, 350, 0.7) + beach('M 0 500 Q 1100 440 1920 480 V 700 H 0 Z') + wet('M 700 486 Q 1200 452 1920 484') +
            lookout({ cx: 200, base: 290, w: 330, expr: 'worried', missing: true }) + heap(1560, 650, 660, 330) + S.shadow(720, 640, 420) + S.rock(m.x + 4, m.y + 4, 1.5).replace('#A7A29A', '#C9C6C0') + d.svg +
            grains([[m.x - 60, m.y + 90, 8], [m.x - 40, m.y + 150, 7], [m.x + 40, m.y + 170, 9], [m.x + 20, m.y + 230, 6], [m.x - 30, m.y + 250, 8]]) + S.sfx('?', m.x + 10, m.y - 120, 150, 8) + shell(1130, 680, 0.9);
        })(),
        note: '读到“是轮子吗？”先停一下，等孩子回答，再读“不是”。'
      },
      {
        lines: ['再挖一下，挖出一个皮球。', '是轮子吗？不是。'],
        label: '三张小图：铲斗挖进沙里；挖出一个圆圆的东西，上面全是沙；沙子掉下来，是一个红白的皮球！',
        scene: S.panels([
          () => {
            const d = S.digger({ cx: 262, base: 590, w: 560 }, { elbow: [440, 60], wrist: [510, 180], rot: 0 });
            return coast('noon', 330, 420, { sunAt: [350, 90], r: 40, lx: null }) + beach('M 0 430 H 700 V 700 H 0 Z') + d.svg + heap(560, 660, 470, 270) + grains([[400, 400, 10], [360, 440, 8], [440, 350, 9]]);
          },
          () => {
            const d = S.digger({ cx: -240, base: 760, w: 1000, label: false }, { elbow: [430, 150], wrist: [552, 126], rot: 66 }), m = d.mouth;
            return coast('noon', 420, 520, { sunAt: null, lx: null }) + S.puff(110, 120, 0.7) + beach('M 0 520 H 700 V 700 H 0 Z') + `<circle cx="${m.x}" cy="${m.y - 66}" r="92" fill="${SAND}" stroke="${INK}" stroke-width="8"/>` + grains([[m.x - 45, m.y - 90, 5], [m.x + 20, m.y - 120, 5], [m.x + 50, m.y - 70, 5], [m.x - 10, m.y - 60, 5]]) + d.svg +
              grains([[m.x - 90, m.y + 110, 11], [m.x - 60, m.y + 200, 9], [m.x + 70, m.y + 220, 11], [m.x + 20, m.y + 290, 9]]) + S.sfx('?', 390, 170, 150, 8);
          },
          (w) => {
            const d = S.digger({ cx: 360, base: 640, w: 780, expr: 'surprised' }, { elbow: [448, 104], wrist: [560, 78], rot: 66 }), m = d.mouth;
            return coast('noon', 380, 500, { sunAt: [130, 110], r: 44, lx: null }) + sail(780, 400, 0.7) + beach('M 0 500 H 1000 V 700 H 0 Z') + heap(820, 660, 380, 170) + S.ball(m.x + 4, m.y - 62, 84) + d.svg + grains([[m.x - 50, m.y + 120, 8], [m.x + 40, m.y + 170, 8]]);
          }
        ], { widths: [0.8, 0.8, 1.4] }),
        note: '皮球也是圆的，可以说一说它和轮子哪里不一样。'
      },
      {
        lines: ['再挖一下，圆圆的……', '是轮子！找到啦！'],
        label: '找到啦！{挖}把一个大大的轮子高高举起来，轮子后面金光闪闪。坡顶上的{卡}又惊又喜。',
        scene: (() => {
          const d = S.digger({ cx: 860, base: 748, w: 1020, expr: 'surprised' }, { elbow: [446, 100], wrist: [560, 76], rot: 66 }), m = d.mouth, x = m.x + 6, y = m.y - 104;
          return coast('noon', 380, 520, { sunAt: null, lx: null }) + rays(x, y) + many([[330, 0.35], [230, 0.55]], (r, o) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF0A0" opacity="${o}"/>`) + beach('M 0 540 Q 960 480 1920 540 V 700 H 0 Z') +
            lookout({ cx: 195, base: 300, w: 350, expr: 'surprised', missing: true }, 400) + heap(1650, 720, 800, 210) + S.looseWheel(x, y, 142, 0) + d.svg +
            grains([[x - 150, y + 120, 11], [x - 120, y + 230, 9], [x + 110, y + 190, 11], [x + 150, y + 100, 9], [x + 60, y + 280, 10]]) + S.sfx('找到啦！', 1640, 470, 130, -7);
        })(),
        note: '一起喊：找到啦！'
      },
      {
        lines: ['{挖}把轮子送回来，', '装到{卡}身上。'],
        label: '近近地看：{挖}用铲斗托着轮子，送到{卡}后面的虚线圆圈那里，箭头指着要装的地方。',
        scene: (() => {
          const w = 1230, a = S.wheelAt(1230, 664, w, 'back'), d = S.digger({ cx: 392, base: 690, w: 1000 }, { elbow: [440, 44], wrist: [512, 130], rot: -8 }), m = d.mouth;
          return coast('morning', 330, 470, { sunAt: [1650, 150], r: 60, lx: null }) + sail(1790, 360, 0.8) + S.puff(1220, 90, 0.8) + `<path d="M 0 470 Q 960 430 1920 470 V 700 H 0 Z" fill="#8CC46B"/>` + S.lane(0, 1920, 600, 110, 'morning') +
            S.shadow(1230, 668, 860) + A('kache', { cx: 1230, base: 664, w, missing: true }) + d.svg + S.looseWheel(m.x + 34, m.y + 34, a.r + 4, 0) + S.arrow(m.x + 60, m.y + 118, a.x - 76, a.y + 8, m.x + 80, a.y + 16);
        })(),
        note: '指一指：轮子要装到哪里？'
      },
      {
        lines: ['一个轮子，两个轮子，', '都在啦！叮铃铃！'],
        label: '傍晚，天空红红的。{卡}的两个轮子都装好了，下面写着 1 和 2，开心地摇铃铛。{挖}在右边举起手臂。',
        scene: (() => {
          const o = { cx: 660, base: 588, w: 1000 }, a = S.wheelAt(660, 588, 1000, 'back'), b = S.wheelAt(660, 588, 1000, 'front'), l = S.at('kache', o, 'bell'), d = S.digger({ cx: 1560, base: 560, w: 600, flip: true }, { elbow: [412, 50], wrist: [456, -36], rot: 150 });
          return coast('dusk', 400, 520, { sunAt: [1130, 320], r: 88, lx: null }) + S.puff(1790, 90, 0.9, 'dusk') + `<rect x="1070" y="420" width="120" height="9" rx="4" fill="#FFD79A"/><rect x="1040" y="446" width="180" height="9" rx="4" fill="#FFD79A"/><path d="M 0 500 Q 960 460 1920 500 V 700 H 0 Z" fill="#7FA04F"/>` + S.lane(0, 1920, 540, 170, 'dusk') +
            S.shadow(1640, 564, 330) + d.svg + S.shadow(640, 592, 740) + A('kache', o) + S.shake(l.x, l.y, 52) + S.numberTag(1, a.x, 646, 46) + S.numberTag(2, b.x, 646, 46) +
            S.sfx('叮铃铃！', l.x - 330, 150, 124, -6) + S.heart(1130, 170, 1.8) + S.heart(1230, 100, 1.1);
        })(),
        note: '指着数字 1 和 2，一起数轮子。'
      },
      {
        lines: ['轮子转呀转，', '{挖}和{卡}出发啦！'],
        label: '太阳落到海里，天空和大海都是金红色。弯弯的海边小路上，小小的{卡}在前面，{挖}在后面，一起往灯塔开去。',
        scene: (() => {
          const y = (x) => 470 + 70 * Math.sin(x / 1920 * Math.PI * 1.6 + 1.1), an = (x) => Math.atan((y(x + 5) - y(x - 5)) / 10) * 180 / Math.PI, on = (cx, w) => ({ cx, base: y(cx) + 14, w, rot: an(cx) });
          let d = ''; for (let x = -40; x <= 1960; x += 40) d += `${x === -40 ? 'M' : 'L'} ${x} ${y(x).toFixed(1)} `;
          return coast('dusk', 330, 560, { sunAt: [760, 290], r: 130, lx: 1660, lit: true }) + many([[760, 356, 250], [740, 384, 180], [780, 412, 120]], (x, yy, w) => `<rect x="${x - w / 2}" y="${yy}" width="${w}" height="11" rx="5" fill="#FFD79A"/>`) + sail(330, 350, 1, '#FFE9D0') + gull(1060, 130, 1.1) + gull(1170, 90, 0.8) + S.puff(400, 90, 1.1, 'dusk') +
            `<path d="${d} V 720 H -40 Z" fill="#7FA04F" stroke="${INK}" stroke-width="8"/><path d="${d}" fill="none" stroke="#A89A97" stroke-width="44" transform="translate(0 26)"/>` + many([[60], [330], [1560], [1830]], (x) => S.farTree(x, 690, 1.5, 'dusk')) +
            A('kache', on(1290, 370)) + A('wajueji', on(740, 430)) + S.motion(1080, y(1080) - 70, an(1080), 2, 60) + S.motion(530, y(530) - 90, an(530), 3, 70) + S.dust(1120, y(1120) + 2, 0.7) + S.dust(560, y(560) + 2, 0.8) +
            many([[900, '#F05A6E'], [1000, '#F2B630']], (x, c) => S.flower(x, 712, 0.9, { color: c }));
        })(),
        note: '你喜欢{卡}还是{挖}？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“轮子”？',
      note: '答案：正文里一共 14 个“轮子”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${S.looseWheel(310, 290, 230, 0)}
        <path d="M 40 590 H 580" stroke="#262320" stroke-width="12" stroke-linecap="round"/>
      </svg>`
    }
  };
  Book.define(book);
})();

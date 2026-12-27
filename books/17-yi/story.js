/* 《一铲，一铲》 可定制书架 17 · 新词：一  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车
   路上有一个大坑，{卡}过不去。{挖}的铲斗一次只能挖一铲，一铲一铲把坑填平了。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320', DIRT = '#A9774A', DIRT_DARK = '#7A5634', HOLE = '#50341F';
  // The place: {卡} is always on the left of the hole, the pile of earth on the right. Morning (pages 1-7) -> noon -> dusk (8-12) -> night (13).

  // ---------- local pieces ----------
  // the hole seen from the side, cut open: L..R at ground level g, bottom at bot
  const pitPath = (L, R, g, bot) => `M ${L} ${g - 4} Q ${L + 40} ${g + 90} ${L + 74} ${bot} Q ${(L + R) / 2} ${bot + 50} ${R - 70} ${bot} Q ${R - 30} ${g + 90} ${R} ${g - 4} Z`;
  // little curved lines round something that rings or shakes
  const ring = (x, y, r, sw = 9) => [[-150, 1], [-30, 1], [-150, 1.45], [-30, 1.45]].map(([a, k]) => {
    const p = (d) => { const t = (a + d) * Math.PI / 180; return `${x + Math.cos(t) * r * k} ${y + Math.sin(t) * r * k}`; };
    return `<path d="M ${p(-20)} A ${r * k} ${r * k} 0 0 1 ${p(20)}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`;
  }).join('');
  const lumps = (list) => list.map(a => S.lump(...a)).join('');
  // the hole seen from above at a slant: an oval with its wall showing at the far side
  const oval = (cx, cy, rx, ry, deep = 0.3) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#8A5B35" stroke="${INK}" stroke-width="9"/>` +
    `<ellipse cx="${cx}" cy="${cy + ry * deep * 0.55}" rx="${rx * (1 - deep * 0.3)}" ry="${ry * (1 - deep * 0.55) - 5}" fill="${HOLE}"/>`;
  const grad = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;

  // the valley (pages 1 and 13: the same place, morning and night)
  const VG = 470, VL = 860, VR = 1430;
  const valley = (time, sunAt) => {
    const g = VG, lit = time === 'night';
    return S.land(time, g, { sunAt, near: false }) + S.puff(760, 110, 0.9, time) + S.puff(1500, 80, 0.7, time) +
      S.farHouse(1180, g - 92, 0.9, { lit, wall: lit ? '#8F8EA0' : '#FFF1D6', roof: lit ? '#7B4A50' : '#D8694F' }) + S.farHouse(1300, g - 98, 0.7, { lit, wall: lit ? '#8F8EA0' : '#FBE7C8', roof: lit ? '#3F5C86' : '#5E8FC4' }) + S.farHouse(1690, g - 74, 1.1, { lit, wall: lit ? '#8F8EA0' : '#FFF1D6', roof: lit ? '#86683A' : '#D8A13C' }) +
      [[90, 1.1], [190, 0.8], [600, 0.9], [700, 1.15], [1420, 0.8], [1500, 1], [1840, 1.1]].map(([x, s]) => S.farTree(x, g - 30, s, time)).join('') +
      `<rect y="${g - 34}" width="1920" height="60" fill="${S.TIMES[time].near}"/>` + S.soil(0, g, 1920, 240) + (lit ? `<rect y="${g}" width="1920" height="240" fill="#16213F" opacity=".42"/>` : '');
  };

  const book = {
    title: '一铲，一铲', word: '一', cars: ['wajueji', 'kache'],
    sub: '{挖}和{卡}的故事　新词：一',
    cover: (() => {
      const d = S.digger({ cx: 860, base: 520, w: 820, expr: 'happy' }, { elbow: [440, 72], wrist: [566, 66], rot: 66, load: 'dirt' });
      return {
        label: '{挖:车}站在高高的土堆顶上，长手臂举着满满一铲土，大太阳在后面。{卡:车}在土堆下面抬头看。',
        scene: S.land('morning', 560, { sunAt: [900, 260], r: 190 }) + S.puff(300, 130, 1.1, 'morning') + S.puff(1690, 330, 0.9, 'morning') +
          S.farHouse(1700, 500, 1.1) + S.farHouse(1830, 505, 0.8, { roof: '#5E8FC4' }) + [[70, 1.3], [180, 0.9], [1580, 1]].map(([x, s]) => S.farTree(x, 530, s, 'morning')).join('') +
          `<path d="M 330 720 Q 480 600 610 548 Q 680 512 790 512 H 940 Q 1060 516 1160 570 Q 1330 640 1500 720 Z" fill="${DIRT}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>` +
          `<path d="M 930 520 Q 1050 520 1160 578 Q 1330 648 1480 712 H 1010 Q 1090 600 930 520 Z" fill="#916239"/>` +
          lumps([[640, 625, 22], [820, 590, 16, 30], [760, 670, 26, 10], [1180, 650, 20], [1000, 580, 14]]) + d.svg +
          A('kache', { cx: 250, base: 686, w: 470, expr: 'surprised' }) + S.lump(d.mouth.x + 20, d.mouth.y + 190, 14) +
          S.tuft(1620, 690, 1.4) + S.tuft(1800, 660, 1.2),
        note: '陪读提示：指一指铲斗：这是“一铲土”。'
      };
    })(),
    pages: [
      { // far away: the whole valley, the small truck, the big hole
        lines: ['路上有一个大坑，', '{卡}过不去了。'],
        label: '早上，长长的路中间有一个又大又深的坑，看得见地下的泥土。小小的{卡:车}停在坑边，路的那一头有一堆土。',
        scene: valley('morning', [300, 120]) + S.lane(0, 1920, VG) +
          `<path d="${pitPath(VL, VR, VG, 640)}" fill="${HOLE}"/><path d="${pitPath(VL, VR, VG, 640).replace(' Z', '')}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>` +
          lumps([[1010, 636, 24], [1270, 640, 18, 40], [905, VG + 60, 13]]) + A('kache', { cx: 640, base: VG, w: 400, expr: 'worried' }) + S.dust(840, VG - 6, 0.8) + S.motion(420, VG - 70, 0) +
          S.dirt(1750, VG, 1.15) + S.tuft(60, 470, 1.2) + S.tuft(330, 470, 1),
        note: '指一指：坑在哪里？小卡车为什么过不去？'
      },
      (() => { // close: the sad face at the very edge
        const o = { cx: 660, base: 646, w: 1150, expr: 'sad' }, b = S.at('kache', o, 'bell');
        return {
          lines: ['叮铃铃，叮铃铃！', '{卡}好着急。'],
          label: '{卡:车}大大的脸，流着眼泪，使劲摇铃铛。前面就是黑黑的大坑。',
          scene: S.land('morning', 520, { sunAt: [140, 130], r: 70 }) + S.puff(1000, 110, 0.9, 'morning') + S.farTree(1480, 500, 1.5, 'morning') + S.farTree(1620, 500, 1.1, 'morning') +
            S.lane(0, 1920, 545, 170) +
            `<path d="M 1270 720 Q 1250 640 1370 620 L 1410 596 L 1500 604 Q 1700 560 1940 590 V 720 Z" fill="#8A5B35" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><path d="M 1330 720 Q 1340 668 1440 660 Q 1700 610 1940 636 V 720 Z" fill="${HOLE}"/>` +
            `<path d="M 1270 640 l -50 -16 l -30 14 M 1392 600 l -20 -30 l 14 -20" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` +
            S.shadow(640, 648, 900) + A('kache', o) + ring(b.x, b.y + 20, 72) + S.sfx('叮铃铃！', 1330, 250, 140, -7) + lumps([[1215, 672, 20], [1480, 650, 15, 30]]),
          note: '一起摇铃铛：叮铃铃！谁会来帮忙？'
        };
      })(),
      (() => { // {挖} arrives: huge in front, {卡} small on the other side
        const d = S.digger({ cx: 1310, base: 800, w: 1250, flip: true, expr: 'happy' }, { elbow: [440, 40], wrist: [560, 90], rot: 8 });
        return {
          lines: ['{挖}开来了：', '“别怕，我来填！”'],
          label: '{挖:车}开到坑边，大大的，笑着伸出长手臂。坑那边，小小的{卡:车}抬头看着。',
          scene: S.land('morning', 380, { sunAt: [420, 130], r: 64 }) + S.puff(820, 90, 0.8, 'morning') + [[60, 1.1], [170, 0.8], [620, 0.9], [980, 1.1]].map(([x, s]) => S.farTree(x, 355, s, 'morning')).join('') + S.farHouse(780, 350, 1) +
            S.lane(0, 1920, 440, 100) + oval(700, 500, 280, 62) + A('kache', { cx: 235, base: 478, w: 390, expr: 'surprised' }) +
            d.svg + S.dust(1830, 680, 1.6) + S.tuft(120, 660, 1.6) + S.tuft(520, 690, 1.8) + S.flower(300, 690, 0.7, { color: '#F2B630' }),
          note: '挖掘机来了！它要用什么来填坑？'
        };
      })(),
      { // from high up: the hole is so much bigger than the pile
        lines: ['路边有一堆土，', '可是坑太大了！'],
        label: '从高处往下看：大坑占了整条路，又宽又深。右边一小堆土，{挖:车}和{卡:车}在坑的两边，都显得很小。',
        scene: S.land('morning', 170, { sunAt: [560, 70], r: 40, hills: 0.55 }) + [[80, 0.9], [420, 0.7], [1180, 0.8], [1290, 0.6]].map(([x, s]) => S.farTree(x, 150, s, 'morning')).join('') + S.farHouse(950, 145, 0.7) +
          `<path d="M -20 330 H 1940 V 560 H -20 Z" fill="#BDB6AA" stroke="${INK}" stroke-width="7"/><path d="M 0 445 H 1920" stroke="#FFFFFF" stroke-width="9" stroke-dasharray="70 50" opacity=".75"/>` +
          `<path d="M 330 430 Q 340 250 860 236 Q 1400 226 1470 400 Q 1530 620 960 668 Q 340 690 330 430 Z" fill="#8A5B35" stroke="${INK}" stroke-width="11"/>` +
          `<path d="M 372 470 Q 420 330 880 330 Q 1340 326 1420 450 Q 1440 610 940 642 Q 380 650 372 470 Z" fill="#6B4528"/><path d="M 470 530 Q 520 420 890 416 Q 1270 414 1330 510 Q 1320 600 930 620 Q 480 620 470 530 Z" fill="#3E2817"/>` +
          lumps([[560, 420, 20], [1240, 400, 26, 40], [760, 590, 22]]) +
          `<path d="M 1470 400 l 46 -18 l 26 14 M 334 470 l -44 16 l -20 -8 M 900 236 l 14 -34" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` +
          S.dirt(1790, 318, 0.75) + A('kache', { cx: 165, base: 470, w: 300, expr: 'worried' }) + A('wajueji', { cx: 1690, base: 500, w: 380, flip: true, expr: 'surprised' }) +
          S.tuft(150, 640, 1.4) + S.tuft(1600, 660, 1.4),
        note: '指一指：土在哪里？坑在哪里？'
      },
      (() => { // close-up: one scoop
        const d = S.digger({ cx: 520, base: 850, w: 1360, expr: 'happy' }, { elbow: [430, 62], wrist: [560, 150], rot: 62, load: 'dirt' });
        return {
          lines: ['{挖}的铲斗不大，', '一次只能挖一铲。'],
          label: '{挖:车}大大的，在土堆旁挖起一铲土，铲斗里满满的。',
          scene: S.land('morning', 640, { sunAt: [130, 110], r: 70 }) + S.puff(1240, 120, 1.2, 'morning') + [[1060, 1.6], [1170, 1.2]].map(([x, s]) => S.farTree(x, 600, s, 'morning')).join('') +
            `<path d="M 1050 700 Q 1240 640 1360 470 Q 1520 270 1700 330 Q 1850 380 1960 520 V 700 Z" fill="${DIRT}" stroke="${INK}" stroke-width="12"/><path d="M 1420 700 Q 1500 470 1690 400 Q 1850 420 1960 580 V 700 Z" fill="#916239"/>` +
            lumps([[1500, 440, 22], [1640, 380, 16], [1780, 520, 26], [1600, 600, 20], [1390, 600, 14]]) +
            d.svg + lumps([[1290, 560, 20], [1230, 630, 14, 50], [1345, 640, 16, 20]]) + S.sfx('嘿！', 1130, 150, 120, -8),
          note: '指一指铲斗：一铲土有多少？'
        };
      })(),
      (() => { // down in the hole, cut open
        const g = 270, L = 590, R = 1330;
        const d = S.digger({ cx: 1590, base: g, w: 800, flip: true, expr: 'happy' }, { elbow: [470, 128], wrist: [600, 170], rot: -70 });
        return {
          lines: ['一铲土，倒进坑里，', '哗啦！'],
          label: '从地下看：{挖:车}在坑边把铲斗一歪，一铲土哗啦啦掉进深深的坑里。{卡:车}在坑的另一边看。',
          scene: grad('pitwall', '#6B4528', '#3E2817') + S.land('morning', g + 60, { sunAt: [820, 80], r: 52 }) + S.puff(1060, 70, 0.7, 'morning') + S.soil(0, g, 1920, 440) +
            `<path d="M ${L} ${g} Q ${L + 30} 480 ${L + 100} 700 H ${R - 100} Q ${R - 30} 480 ${R} ${g} Z" fill="url(#pitwall)"/><path d="M 0 ${g} H ${L} Q ${L + 30} 480 ${L + 100} 720 M 1920 ${g} H ${R} Q ${R - 30} 480 ${R - 100} 720" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` +
            S.lane(0, L - 6, g + 5, 30) + S.lane(R + 6, 1920, g + 5, 30) + A('kache', { cx: 330, base: g, w: 440, expr: 'surprised' }) + d.svg +
            `<path d="M ${L + 72} 640 Q 830 560 960 566 Q 1130 570 ${R - 74} 640 L ${R - 100} 720 H ${L + 100} Z" fill="${DIRT}" stroke="${INK}" stroke-width="9"/>` +
            lumps([[1130, 262, 22], [1085, 330, 30, 30], [1165, 370, 20], [1050, 420, 38, 10], [1130, 470, 26, 60], [990, 510, 24], [1085, 545, 34, 20]]) +
            S.sfx('哗啦！', 820, 390, 110, -7),
          note: '一起说：哗啦！'
        };
      })(),
      (() => { // lying at the bottom, looking up: a round piece of sky, big lumps coming at us
        const d = S.digger({ cx: 1310, base: 412, w: 680, flip: true, expr: 'happy' }, { elbow: [470, 60], wrist: [600, 86], rot: -70 });
        return {
          lines: ['再一铲土，倒进坑里，', '哗啦！'],
          label: '躺在坑底往上看：圆圆的洞口外面是天空，{卡:车}和{挖:车}在洞口边上探头看。大大的土块哗啦啦地掉下来，坑底的土变厚了。',
          scene: grad('deepwall', '#7A5030', '#2F1D10') + S.land('morning', 420, { sunAt: [430, 110], r: 50, hills: 0.8 }) + S.puff(760, 80, 0.7, 'morning') +
            A('kache', { cx: 640, base: 428, w: 440, expr: 'surprised' }) + d.svg +
            `<path fill-rule="evenodd" d="M -20 -20 H 1940 V 720 H -20 Z M 96 -30 Q 60 250 420 372 Q 700 440 960 440 Q 1260 438 1540 362 Q 1880 230 1826 -30 Z" fill="url(#deepwall)" stroke="${INK}" stroke-width="12"/>` +
            `<path d="M 40 -10 Q 0 300 390 420 Q 690 494 960 494 Q 1280 490 1570 408 Q 1940 270 1884 -10" fill="none" stroke="#9A6A3F" stroke-width="16" opacity=".8"/><path d="M -10 380 Q 200 500 520 552 M 1930 380 Q 1700 510 1390 552" fill="none" stroke="#9A6A3F" stroke-width="14" opacity=".45"/>` +
            `<path d="M -20 720 V 640 Q 300 560 620 590 Q 960 540 1300 588 Q 1640 560 1940 640 V 720 Z" fill="${DIRT}" stroke="${INK}" stroke-width="10"/>` + lumps([[260, 655, 20], [1500, 640, 24, 40], [760, 640, 16]]) +
            lumps([[d.mouth.x + 4, d.mouth.y + 50, 17], [d.mouth.x - 42, d.mouth.y + 105, 24, 40], [d.mouth.x + 40, d.mouth.y + 160, 34, 80], [d.mouth.x - 80, d.mouth.y + 255, 52, 10], [d.mouth.x + 70, d.mouth.y + 350, 82, 50]]) +
            S.sfx('哗啦！', 370, 580, 145, -8),
          note: '坑里的土多了还是少了？'
        };
      })(),
      (() => { // three small pictures: morning, noon, dusk
        const panel = (time, sunAt, fill, pose, expr) => (w) => {
          const g = 470, bot = 625, ly = bot - (bot - g) * fill, L = 60, R = 320;
          const wall = (y, k) => k ? R - 34 * (y - g) / (bot - g) : L + 34 * (y - g) / (bot - g);
          const d = S.digger({ cx: 425, base: g, w: 390, flip: true, expr }, pose), m = d.mouth;
          return S.land(time, g, { sunAt, r: 46 }) + S.farTree(560, g - 10, 1, time) + S.farTree(40, g - 14, 0.8, time) + S.soil(0, g, w, 200) + S.lane(0, w, g, 26) +
            `<path d="M ${L} ${g - 3} L ${L + 34} ${bot} H ${R - 34} L ${R} ${g - 3} Z" fill="${HOLE}"/><path d="M ${wall(ly)} ${ly} L ${L + 34} ${bot} H ${R - 34} L ${wall(ly, 1)} ${ly} Q 190 ${ly - 34} ${wall(ly)} ${ly} Z" fill="${DIRT}" stroke="${INK}" stroke-width="6"/><path d="M 0 ${g} H ${L} L ${L + 34} ${bot} H ${R - 34} L ${R} ${g} H ${w}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
            lumps([[0, 46, 13], [16, 84, 10], [-12, 118, 12]].filter(a => m.y + a[1] < ly - 14).map(a => [m.x + a[0], m.y + a[1], a[2]])) + d.svg;
        };
        return {
          lines: ['一铲，一铲，又一铲，', '坑变小了！'],
          label: '三格画：早上、中午、傍晚，{挖:车}一直在一铲一铲地倒土。坑里的土越来越高，坑越来越小。',
          scene: S.panels([
            panel('morning', [110, 210], 0.25, { elbow: [450, 60], wrist: [560, 90], rot: -70 }, 'happy'),
            panel('noon', [304, 80], 0.55, { elbow: [420, 50], wrist: [545, 70], rot: -45 }, 'happy'),
            panel('dusk', [500, 300], 0.85, { elbow: [455, 90], wrist: [565, 130], rot: -80 }, 'worried')]),
          note: '一起数：一铲，一铲，又一铲！'
        };
      })(),
      (() => { // close: the tired face; {卡} cheers from the other side
        const d = S.digger({ cx: 1450, base: 770, w: 1180, flip: true, expr: 'worried' }, { elbow: [450, 70], wrist: [560, 128], rot: -62 });
        const o = { cx: 330, base: 560, w: 520, expr: 'happy' }, b = S.at('kache', o, 'bell');
        return {
          lines: ['{挖}好累，流汗了。', '{卡}摇铃铛：叮铃铃！'],
          label: '傍晚，{挖:车}累得满头大汗，还在倒土。坑只剩一点点了。对面的{卡:车}摇着铃铛给{挖}加油。',
          scene: S.land('dusk', 430, { sunAt: [860, 300], r: 78 }) + S.puff(620, 90, 0.9, 'dusk') + [[60, 1.2], [700, 1], [1080, 1.2]].map(([x, s]) => S.farTree(x, 405, s, 'dusk')).join('') +
            S.lane(0, 1920, 510, 210, 'dusk') + `<ellipse cx="830" cy="626" rx="320" ry="60" fill="${HOLE}" stroke="${INK}" stroke-width="9"/><ellipse cx="830" cy="638" rx="300" ry="43" fill="${DIRT}"/><path d="M 690 612 Q 830 560 970 612 Z" fill="${DIRT}"/>` +
            S.shadow(330, 562, 440) + A('kache', o) + ring(b.x, b.y + 8, 40, 7) + S.sfx('叮铃铃！', 330, 260, 120, -6) + d.svg +
            lumps([[d.mouth.x, d.mouth.y + 50, 22], [d.mouth.x - 26, d.mouth.y + 110, 28, 30], [d.mouth.x + 20, d.mouth.y + 165, 20, 60]]) +
            S.sweat(1330, 330, 3) + S.sweat(1290, 420, 2.2) + S.sweat(1850, 380, 2.6),
          note: '挖掘机累了。我们怎么给它加油？'
        };
      })(),
      (() => { // far: big evening sky, the last scoop, the hole is full
        const g = 480, L = 800, R = 1240, d = S.digger({ cx: 1465, base: g, w: 520, flip: true, expr: 'happy' }, { elbow: [470, 20], wrist: [590, 60], rot: -72 });
        return {
          lines: ['最后一铲！', '坑填满了！'],
          label: '傍晚的大天空下，{挖:车}倒下最后一铲土。坑满了，还鼓起一个小土包。路边的土堆不见了，只剩下一块光光的地。',
          scene: S.land('dusk', g, { sunAt: [230, 0], r: 1 }).replace(/<circle cx="230"[^>]*>/g, '') + `<circle cx="1730" cy="${g - 110}" r="190" fill="#FF9B4A" opacity=".25"/><circle cx="1730" cy="${g - 110}" r="110" fill="#FF9B4A"/><path d="M 1500 ${g - 62} Q 1700 ${g - 110} 1920 ${g - 60} V ${g} H 1500 Z" fill="#8E8C66"/>` + S.puff(420, 120, 1.1, 'dusk') + S.puff(980, 80, 0.8, 'dusk') +
            [[80, 1.2], [200, 0.8], [690, 0.9], [1340, 0.8]].map(([x, s]) => S.farTree(x, g - 26, s, 'dusk')).join('') + S.farHouse(360, g - 40, 1.1, { roof: '#A3564F', wall: '#F3CFA4', lit: true }) +
            `<rect y="${g - 30}" width="1920" height="60" fill="${S.TIMES.dusk.near}"/>` + S.soil(0, g, 1920, 230) + S.lane(0, 1920, g, 34, 'dusk') +
            `<path d="M ${L} ${g} Q ${L + 20} ${g + 90} ${L + 60} 650 H ${R - 60} Q ${R - 20} ${g + 90} ${R} ${g} Q ${(L + R) / 2} ${g - 90} ${L} ${g} Z" fill="#BC8A5A" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
            lumps([[930, 560, 18], [1090, 600, 22, 40], [1010, 500, 14]]) + d.svg + lumps([[d.mouth.x, d.mouth.y + 40, 16], [d.mouth.x - 16, d.mouth.y + 84, 20, 40], [d.mouth.x + 14, d.mouth.y + 130, 13]]) +
            A('kache', { cx: 580, base: g, w: 380, expr: 'surprised' }) + S.heart(700, 250, 1.2) +
            `<ellipse cx="1790" cy="${g + 8}" rx="110" ry="12" fill="${DIRT}" stroke="${INK}" stroke-width="6"/>` + lumps([[1740, g - 4, 9], [1840, g - 2, 11]]),
          note: '土堆去哪儿了？（都填进坑里了）'
        };
      })(),
      (() => { // close: the bucket thumps the earth flat
        const o = { cx: 520, base: 640, w: 1150, expr: 'happy' }, d = S.digger(o, { elbow: [450, 62], wrist: [545, 246], rot: 0 }), p = d.P(520, 330);
        return {
          lines: ['{挖}用铲斗压一压，', '路平平的。'],
          label: '{挖:车}开过填好的地方，转过来用铲斗咚咚地压土。土压得平平的，和路一样高。',
          scene: S.land('dusk', 540, { sunAt: [1600, 330], r: 90 }) + S.puff(1080, 90, 0.9, 'dusk') + S.farTree(1290, 505, 1.3, 'dusk') + S.farTree(1800, 510, 1.5, 'dusk') +
            S.lane(0, 1920, 600, 110, 'dusk') + `<path d="M 640 604 H 1560 L 1600 720 H 600 Z" fill="#BC8A5A"/><path d="M 640 604 L 600 720 M 1560 604 L 1600 720" stroke="#8D7350" stroke-width="8" stroke-dasharray="22 14"/>` +
            S.shadow(480, 644, 640) + d.svg + S.dust(p.x - 130, p.y - 6, 1.2) + S.dust(p.x + 130, p.y - 6, 1.2) +
            `<path d="M ${p.x + 170} ${p.y - 190} l 60 -30 M ${p.x + 185} ${p.y - 120} l 70 -4 M ${p.x - 130} ${p.y - 220} l -36 -36" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>` +
            S.sfx('咚咚！', 1420, 240, 150, -7),
          note: '学一学：压一压，压一压！'
        };
      })(),
      (() => { // the big moment: sunset, over the new road
        const g = 590, d = S.digger({ cx: 330, base: g - 40, w: 620, expr: 'happy' }, { elbow: [410, 40], wrist: [450, -30], rot: 150 });
        return {
          lines: ['{卡}开过去了，', '叮铃铃，叮铃铃！'],
          label: '太阳下山了，{卡:车}大大的，开开心心地从填平的路上开过去。{挖:车}在后面举起长手臂挥一挥。',
          scene: S.land('dusk', g - 40, { sunAt: [1540, 300], r: 95 }) + S.puff(1100, 100, 1, 'dusk') + S.puff(560, 70, 0.7, 'dusk') + S.farHouse(1800, g - 110, 1.3, { roof: '#A3564F', wall: '#F3CFA4', lit: true }) + [[720, 1.2], [1360, 1], [1690, 1.4]].map(([x, s]) => S.farTree(x, g - 60, s, 'dusk')).join('') +
            `<rect y="${g - 50}" width="1920" height="160" fill="${S.TIMES.dusk.near}"/>` + S.shadow(250, g - 38, 360) + d.svg + S.lane(0, 1920, g, 88, 'dusk') + `<rect x="560" y="${g + 4}" width="620" height="120" fill="#BC8A5A"/><path d="M 560 ${g} v 120 M 1180 ${g} v 120" stroke="#8D7350" stroke-width="8" stroke-dasharray="22 14"/><path d="M 0 ${g} H 1920" stroke="${INK}" stroke-width="8"/><rect y="${g + 88}" width="560" height="40" fill="#A89A97"/><rect x="1180" y="${g + 88}" width="760" height="40" fill="#A89A97"/>` +
            `<ellipse cx="1080" cy="${g + 26}" rx="380" ry="20" fill="${INK}" opacity=".18"/>` + A('kache', { cx: 1080, base: g + 24, w: 800, expr: 'happy' }) + S.motion(640, g - 120, 0, 3, 120) +
            S.sfx('叮铃铃！', 960, 120, 110, -6) + S.heart(1500, 150, 1.4) + S.heart(1590, 90, 0.9) + S.flower(60, 700, 0.8) + S.flower(1830, 700, 0.8, { color: '#F2B630' }),
          note: '小卡车过去了！它开心吗？'
        };
      })(),
      { // the same valley as page 1, now at night: no hole
        lines: ['一铲，一铲，', '大坑不见了！'],
        label: '晚上，还是第一页的那个地方，可是大坑不见了，路平平的。{挖:车}和{卡:车}靠在一起，头上有小红心。',
        scene: valley('night', [300, 130]) +
          `<path d="${pitPath(VL, VR, VG, 640)}" fill="#B98556" stroke="${INK}" stroke-width="7"/>` + lumps([[980, 560, 18], [1330, 570, 15, 40], [1100, 640, 16], [1250, 630, 20, 10]]) +
          S.lane(0, 1920, VG, 40, 'night') + `<rect x="${VL}" y="${VG + 4}" width="${VR - VL}" height="36" fill="#A98C6C"/><path d="M ${VL} ${VG} v 40 M ${VR} ${VG} v 40" stroke="#5E4A33" stroke-width="7" stroke-dasharray="12 9"/>` +
          `<defs><radialGradient id="glow"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".55"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient></defs><ellipse cx="1140" cy="${VG - 100}" rx="560" ry="290" fill="url(#glow)"/>` +
          A('kache', { cx: 1325, base: VG + 4, w: 420, flip: true }) + A('wajueji', { cx: 960, base: VG + 4, w: 460 }) +
          S.heart(1120, 170, 1.7) + S.heart(1200, 110, 1) + S.heart(1050, 110, 0.8) + S.tuft(60, 470, 1.2, '#5E9F6A') + S.tuft(330, 470, 1, '#5E9F6A'),
        note: '大坑是怎么不见的？（一铲一铲填平的）'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“一”？',
      note: '答案：正文里一共 13 个“一”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <path d="M 120 470 Q 310 380 500 470 Z" fill="${DIRT}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>
        <g transform="translate(-130 -36) scale(1.1)">
          <ellipse cx="350" cy="290" rx="120" ry="44" fill="${DIRT}" stroke="${INK}" stroke-width="9"/>
          <circle cx="320" cy="280" r="9" fill="${DIRT_DARK}"/><circle cx="390" cy="292" r="8" fill="${DIRT_DARK}"/>
          <path d="M 230 300 Q 240 420 350 420 Q 460 420 470 300 Z" fill="#9A958E" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>
          <path d="M 470 300 L 560 150" stroke="${INK}" stroke-width="44" stroke-linecap="round"/>
          <path d="M 470 300 L 560 150" stroke="#DD3B26" stroke-width="28" stroke-linecap="round"/>
        </g>
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'yi' }, book));
})();

/* 《水》 可定制书架 2 · 新字：水  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车、警车
   地图：前面是一条路，路后面是一片草地。草地左边是{挖}挖的洞，右边（路边）是四朵小花。
   水从洞里往下流到路上；后来顺着小沟往右流到小花那里。时间：早上 → 中午 → 下午 → 傍晚。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320', WATER = '#7FC4EE', HI = '#D4EEFB', DEEP = '#5CAEDD';
  const many = (list, f) => list.map(a => f(...a)).join('');
  let n = 0;
  const id = (p) => 'sh' + p + (++n);

  // ---------- the village: a windmill and striped fields ----------
  const windmill = (x, base, s = 1, a = 20) => `<g transform="translate(${x} ${base}) scale(${s})"><path d="M -34 0 L -22 -130 H 22 L 34 0 Z" fill="#F6E7CF"/><path d="M -28 -126 Q 0 -178 28 -126 Z" fill="#C9705A"/><rect x="-11" y="-36" width="22" height="36" rx="9" fill="#8A6244"/>` +
    [0, 90, 180, 270].map(d => `<g transform="rotate(${d + a} 0 -128)"><path d="M -4 -128 h 8 v -96 h -8 Z" fill="#8A6244"/><rect x="4" y="-222" width="24" height="80" fill="#FFFBEF" opacity=".95"/></g>`).join('') + `<circle cy="-128" r="8" fill="#8A6244"/></g>`;
  const field = (x, y, w, h, a, b) => `<path d="M ${x} ${y} Q ${x + w / 2} ${y - h} ${x + w} ${y} Z" fill="${a}"/>` + [0.2, 0.4, 0.6, 0.8].map(t => `<path d="M ${x + w * t} ${y} Q ${x + w * (0.5 + (t - 0.5) * 0.6)} ${y - h * 0.3} ${x + w * (0.5 + (t - 0.5) * 0.45)} ${y - h * 0.46}" fill="none" stroke="${b}" stroke-width="7"/>`).join('');
  const country = (time, g, o = {}) => S.land(time, g, o) + field(180, g - 32, 420, 96, '#D9D37A', '#C2BC5E') + field(1220, g - 32, 480, 110, '#C6DB86', '#AECB6B');

  // ---------- water ----------
  const pool = (d, sw = 8) => `<path d="${d}" fill="${WATER}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  const ripple = (list) => many(list, (x, y, s = 1) => `<path d="M ${x} ${y} q ${18 * s} ${-13 * s} ${36 * s} 0 t ${36 * s} 0" fill="none" stroke="#FFFFFF" stroke-width="${Math.max(4, 6 * s)}" stroke-linecap="round"/>`);
  // several streams that join: all ink first, then all water, so no line crosses the water
  const joined = (list) => many(list, (d, w) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 16}" stroke-linecap="round" stroke-linejoin="round"/>`) +
    many(list, (d, w) => `<path d="${d}" fill="none" stroke="${WATER}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`) +
    many(list, (d, w) => `<path d="${d}" fill="none" stroke="${HI}" stroke-width="${w * 0.17}" stroke-linecap="round" stroke-dasharray="${w * 1.6} ${w * 0.9}"/>`);
  // water shooting up from (x, y) to the height top, falling to both sides like an umbrella
  const jet = (x, y, top, k = 1) => joined([
    [`M ${x} ${top} Q ${x - 90 * k} ${top - 70 * k} ${x - 190 * k} ${top + 70 * k}`, 40 * k], [`M ${x} ${top} Q ${x + 90 * k} ${top - 70 * k} ${x + 190 * k} ${top + 70 * k}`, 40 * k],
    [`M ${x} ${top + 20 * k} Q ${x - 60 * k} ${top} ${x - 105 * k} ${top + 110 * k}`, 30 * k], [`M ${x} ${top + 20 * k} Q ${x + 60 * k} ${top} ${x + 105 * k} ${top + 110 * k}`, 30 * k],
    [`M ${x} ${y} V ${top + 10 * k}`, 84 * k]]) +
    many([[-235, 130, 1.5, -20], [-150, 190, 1.2, -12], [-260, 230, 1, -20], [235, 130, 1.5, 20], [150, 190, 1.2, 12], [270, 240, 1, 20]], (dx, dy, s, r) => S.drop(x + dx * k, top + dy * k, s * k * 1.25, r));
  const bubble = (x, y, k = 1) => joined([[`M ${x} ${y} Q ${x - 4 * k} ${y - 50 * k} ${x - 60 * k} ${y - 44 * k}`, 24 * k], [`M ${x} ${y} Q ${x + 4 * k} ${y - 50 * k} ${x + 60 * k} ${y - 44 * k}`, 24 * k], [`M ${x} ${y - 20 * k} V ${y - 46 * k}`, 40 * k]]) + S.drop(x - 92 * k, y - 22 * k, k, -20) + S.drop(x + 92 * k, y - 22 * k, k, 20);
  const hole = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.27}" fill="#50341F" stroke="${INK}" stroke-width="8"/>`;

  // ---------- the four flowers ----------
  const COLORS = ['#F05A6E', '#F2B630', '#B57EDC', '#FF8A3D'];
  // a thirsty flower: the stem bends over and the head hangs down, eyes closed
  const thirsty = (x, base, s) => `<g transform="translate(${x} ${base}) scale(${s})" stroke-linecap="round" stroke-linejoin="round">` +
    ['stroke="' + INK + '" stroke-width="13"', 'stroke="#6F9A4A" stroke-width="6"'].map(a => `<path d="M 0 0 Q -14 -90 2 -132 Q 22 -172 58 -152 Q 76 -140 76 -112" fill="none" ${a}/>`).join('') +
    `<path d="M -4 -44 Q -40 -48 -48 -12 Q -20 -12 -4 -44 Z M -2 -66 Q 34 -66 38 -28 Q 10 -32 -2 -66 Z" fill="#7FA552" stroke="${INK}" stroke-width="5"/><g transform="rotate(14 78 -86)">` +
    [0, 72, 144, 216, 288].map(a => { const u = (a - 90) * Math.PI / 180; return `<circle cx="${78 + Math.cos(u) * 24}" cy="${-86 + Math.sin(u) * 24}" r="17" fill="#E2A3AC" stroke="${INK}" stroke-width="5"/>`; }).join('') +
    `<circle cx="78" cy="-86" r="19" fill="#F0CE62" stroke="${INK}" stroke-width="5"/><path d="M 65 -88 q 4.500 5 9 0 M 82 -88 q 4.500 5 9 0 M 72 -74 q 6 -6 12 0" fill="none" stroke="${INK}" stroke-width="3.200"/></g></g>`;
  // a flower drawn k times bigger, with thicker lines; flip lets the head hang to the left
  const bigFlower = (x, base, k, o = {}, flip = false) => `<g transform="translate(${x} ${base}) scale(${flip ? -k / 1.5 : k / 1.5} ${k / 1.5})">${o.droop ? thirsty(0, 0, 1.5) : S.flower(0, 0, 1.5, o)}</g>`;
  const four = (xs, base, s, droop) => xs.map((x, i) => droop ? thirsty(x, base + (i % 2) * 8, s * (i % 2 ? 0.9 : 1.05)) : S.flower(x, base + (i % 2) * 8, s * (i % 2 ? 0.88 : 1), { color: COLORS[i] })).join('');
  const cracks = (list) => many(list, (x, y, s = 1) => `<path d="M ${x} ${y} l ${40 * s} ${14 * s} l ${26 * s} ${-12 * s} l ${46 * s} ${10 * s} M ${x + 40 * s} ${y + 14 * s} l ${-8 * s} ${26 * s}" fill="none" stroke="#8B6B3E" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`);

  const book = {
    title: '水', word: '水', cars: ['wajueji', 'kache', 'jingche'], sub: '{挖}和{警}的故事　新字：水',
    cover: {
      label: '{挖:车}挖出一个洞，洞里喷出高高的一股水，像一把大伞。白色的{警:车}亮着红蓝灯在旁边，路边的小花笑着。',
      scene: (() => {
        const d = S.digger({ cx: 440, base: 590, w: 760, expr: 'surprised' }, { elbow: [425, 90], wrist: [520, 140], rot: -20 });
        return country('noon', 470, { sunAt: [1720, 100] }) + windmill(1420, 400, 1) + S.puff(420, 90, 0.8) + S.farTree(80, 440, 1.2) + S.farTree(1840, 440, 1.3) +
          d.svg + S.dirt(1130, 600, 0.6) + hole(950, 606, 130) + S.shadow(1490, 594, 520) + S.shadow(330, 594, 380) + jet(950, 566, 130, 1.15) +
          A('jingche', { cx: 1480, base: 590, w: 600, flip: true, lights: true }) +
          four([70, 1180, 1290, 1850], 712, 0.85, false);
      })(),
      note: '陪读提示：读到红色的“水”，用手指做水流的样子，从上往下比一比。'
    },
    pages: [
      {
        lines: ['{挖}最爱挖洞。', '挖呀挖，挖呀挖。'],
        label: '早上，小村子外面有一大片草地，前面有一条路。小小的{挖}在草地上挖洞，旁边堆着土，路边有四朵低着头的小花。',
        scene: (() => {
          const d = S.digger({ cx: 640, base: 548, w: 480 }, { elbow: [440, 90], wrist: [512, 236], rot: -8 });
          return country('morning', 440, { sunAt: [270, 120] }) + S.puff(900, 110, 1) + S.puff(1650, 70, 0.7) + windmill(1530, 380, 1.15) +
            S.farHouse(1010, 396, 0.9) + S.farHouse(1120, 392, 0.7, { roof: '#5E8FC4' }) + many([[90, 1.3], [200, 0.9], [920, 0.8], [1780, 1.2]], (x, s) => S.farTree(x, 420, s, 'morning')) +
            S.lane(0, 1920, 600, 110, 'morning') + hole(815, 554, 72) + d.svg + S.dirt(1010, 556, 0.75) + S.lump(840, 520, 11) + S.lump(890, 545, 14, 30) +
            four([1360, 1455, 1550, 1645], 590, 0.62, true) + S.tuft(120, 590, 1.2) + S.tuft(1780, 588, 1.2) + S.sfx('挖呀挖', 940, 230, 100, -6);
        })(),
        note: '一起学{挖}挖洞的样子：挖呀挖！'
      },
      {
        lines: ['路边有几朵小花，', '小花低着头，好渴呀。'],
        label: '中午的大太阳很热，地都干得裂开了。四朵大大的小花低着头，闭着眼睛。{挖}在远处挖洞。',
        scene: S.land('noon', 420, { sunAt: [980, 130], r: 92 }) + S.farTree(1800, 400, 1.4) + S.farTree(1700, 396, 0.9) +
          `<path d="M 0 560 Q 960 500 1920 570 V 700 H 0 Z" fill="#D9BE86"/><path d="M 0 560 Q 960 500 1920 570" fill="none" stroke="${INK}" stroke-width="8"/>` +
          cracks([[90, 630, 1.3], [420, 590, 1], [800, 640, 1.4], [1130, 580, 1], [1330, 650, 1.2], [1650, 610, 1.3]]) +
          S.dirt(405, 446, 0.3) + A('wajueji', { cx: 270, base: 448, w: 300 }) +
          bigFlower(470, 640, 2.8, { droop: true }) + bigFlower(830, 690, 2.6, { droop: true }) + bigFlower(1190, 640, 2.8, { droop: true }) + bigFlower(1560, 690, 2.6, { droop: true }),
        note: '问一问：小花怎么了？'
      },
      {
        lines: ['咦？洞里有什么？', '哗啦啦！水冒出来了！'],
        label: '像切开的蛋糕一样看见地下：洞下面藏着很多水，一下子从洞里喷上天。{挖}吓了一跳。',
        scene: (() => {
          const g = 310, d = S.digger({ cx: 420, base: g, w: 520, expr: 'surprised' }, { elbow: [440, 60], wrist: [545, 66], rot: -30 });
          return S.land('noon', g, { sunAt: [1690, 90], r: 50 }) + S.farTree(80, g - 16, 1) + S.farTree(1830, g - 16, 1.1) + S.soil(0, g, 1920, 400) +
            `<path d="M 0 ${g} H 760 M 1100 ${g} H 1920" stroke="${INK}" stroke-width="9"/><path d="M 0 ${g + 10} H 750 M 1110 ${g + 10} H 1920" stroke="#84C95A" stroke-width="16"/>` +
            `<path d="M 756 ${g} Q 780 430 830 520 H 1030 Q 1080 430 1104 ${g} Z" fill="#50341F" stroke="${INK}" stroke-width="9"/>` +
            jet(930, 590, 120, 1.25) +
            `<path d="M 480 600 Q 620 500 830 516 H 1030 Q 1260 500 1400 600 Q 1330 680 930 676 Q 560 680 480 600 Z" fill="${DEEP}" stroke="${INK}" stroke-width="9"/><rect x="878" y="400" width="104" height="134" fill="${WATER}"/>` +
            many([[600, 596, 13], [700, 636, 9], [1190, 584, 12], [1290, 622, 9], [1090, 640, 14], [780, 588, 8]], (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${HI}" stroke-width="6"/>`) +
            d.svg + many([[820, 250, 18], [1060, 230, 15], [1130, 290, 20]], (x, y, r) => S.lump(x, y, r, x)) +
            S.sfx('哗啦啦！', 1500, 190, 140, -6);
        })(),
        note: '一起说：哗啦啦！'
      },
      {
        lines: ['水越冒越多，', '水流到路上了。'],
        label: '从高处往下看：远处的洞里不停地冒水，水流下草地，越流越宽，流到了前面的路上。{挖}在洞边很担心。',
        scene: S.land('noon', 210, { sunAt: null, hills: 0.7 }) + windmill(1700, 190, 0.7) + many([[60, 0.9], [150, 0.7], [1270, 0.8]], (x, s) => S.farTree(x, 190, s)) +
          S.lane(0, 1920, 500, 210) + S.dirt(920, 330, 0.45) + hole(720, 340, 78) +
          pool('M 650 342 Q 720 372 790 342 Q 900 400 860 450 Q 850 490 1060 520 Q 1500 540 1640 600 Q 1700 690 1300 690 H 420 Q 180 690 230 610 Q 270 550 480 520 Q 640 490 650 440 Q 660 390 650 342 Z') +
          bubble(720, 348, 1) + ripple([[690, 420, 0.8], [740, 480, 1], [560, 570, 1.2], [860, 560, 1.2], [1180, 590, 1.3], [430, 640, 1.3], [760, 650, 1.4], [1360, 650, 1.3]]) +
          A('wajueji', { cx: 545, base: 336, w: 330, expr: 'worried' }) + four([1440, 1530, 1620, 1710], 470, 0.6, true) + S.tuft(200, 470, 1.3) + S.tuft(1100, 440, 1.1),
        note: '指一指：水流到哪里了？'
      },
      {
        lines: ['路上都是水，', '{卡}过不去了！'],
        label: '大大的{卡:车}停在路上，前面全是水，很着急，摇着铃铛。后面草地上，水还在从洞里冒出来。',
        scene: (() => {
          const o = { cx: 440, base: 652, w: 1000, expr: 'worried' }, b = S.at('kache', o, 'bell');
          return S.land('noon', 330, { sunAt: null }) + S.puff(300, 90, 1) + S.puff(1700, 80, 0.8) + S.farTree(1850, 312, 1.2) + S.farTree(1010, 312, 0.8) + S.lane(0, 1920, 470, 240) +
            S.dirt(1700, 392, 0.4) + hole(1560, 400, 62) + pool('M 1504 402 Q 1560 424 1616 402 Q 1650 450 1700 480 Q 1960 520 1960 600 V 740 H 1000 Q 800 700 850 628 Q 890 560 1120 540 Q 1470 520 1504 402 Z') + bubble(1560, 406, 0.85) +
            ripple([[960, 640, 1.4], [1200, 590, 1.2], [1440, 640, 1.5], [1740, 590, 1.2], [1180, 680, 1.4], [1560, 540, 0.9]]) +
            A('wajueji', { cx: 1410, base: 398, w: 280, expr: 'worried' }) + S.shadow(400, 654, 720) + A('kache', o) + S.shake(b.x, b.y, 54) + S.sfx('叮铃铃！', b.x + 330, 150, 120, 6);
        })(),
        note: '{卡}为什么过不去？'
      },
      {
        lines: ['{挖}着急了：', '“水，水，别跑啦！”'],
        label: '{挖}的脸很近，急得冒汗，用大铲斗去挡水。可是水从铲斗两边溜走了，水花四溅。',
        scene: (() => {
          const d = S.digger({ cx: 610, base: 800, w: 1200, expr: 'worried' }, { elbow: [450, 84], wrist: [545, 200], rot: 0 });
          return S.land('noon', 300, { sunAt: null, hills: 0.8 }) + S.puff(1130, 80, 0.8) + S.farTree(1010, 284, 1) + S.dirt(1790, 330, 0.5) + hole(1580, 336, 96) +
            pool('M 1494 338 Q 1580 372 1666 338 Q 1700 420 1830 470 Q 1980 520 1980 740 H 740 Q 800 600 1080 520 Q 1450 470 1494 338 Z', 10) + bubble(1580, 342, 1.2) +
            ripple([[1540, 420, 1], [1650, 500, 1.4], [1480, 540, 1.4], [1720, 620, 1.7], [1440, 660, 1.8]]) + d.svg +
            // the water splits around the bucket
            `<path d="M 1010 690 Q 1000 610 1090 640 Q 1120 590 1180 628 Q 1240 570 1290 628 Q 1370 600 1360 690 Q 1380 740 1190 740 Q 1000 740 1010 690 Z" fill="${WATER}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>` + ripple([[1070, 685, 1.4], [1210, 670, 1.4]]) +
            many([[1010, 560, 2, -30], [1340, 470, 2.2, 30], [1400, 560, 1.6, 40], [950, 610, 1.5, -40], [1290, 390, 1.5, 15]], (x, y, s, r) => S.drop(x, y, s, r)) +
            S.sweat(330, 190, 3) + S.sweat(790, 170, 3.4) + S.sweat(835, 280, 2.4);
        })(),
        note: '{挖}挡住水了吗？'
      },
      {
        lines: ['嘀嘀！{警:全}来了，', '车顶的灯红红蓝蓝。'],
        label: '大大的白色{警:车}亮着红蓝灯，从有水的路上开过来，溅起水花，红光和蓝光照亮天空。{挖}睁大了眼睛。',
        scene: (() => {
          const o = { cx: 1290, base: 650, w: 1020, flip: true, lights: true }, l = S.at('jingche', o, 'siren');
          const ray = (a, c) => `<path d="M ${l.x} ${l.y} L ${l.x - 330} -2300 L ${l.x + 330} -2300 Z" transform="rotate(${a} ${l.x} ${l.y})" fill="${c}" opacity=".32"/>`;
          return S.land('noon', 400, { sunAt: null }) + many([[-78, '#F0606A'], [-52, '#F0606A'], [-26, '#F0606A'], [10, '#5C8BE8'], [36, '#5C8BE8'], [62, '#5C8BE8']], ray) +
            S.farTree(60, 382, 1.2) + S.farTree(730, 382, 0.9) + `<rect y="380" width="1920" height="120" fill="#84C95A"/>` + S.lane(0, 1920, 500, 210) +
            hole(520, 466, 60) + pool('M 464 468 Q 520 490 578 468 Q 600 510 800 530 Q 1500 540 1860 600 Q 1940 680 1700 720 H 140 Q -20 660 120 590 Q 260 540 400 526 Q 470 510 464 468 Z') + bubble(520, 470, 0.85) + ripple([[230, 610, 1.2], [480, 580, 1.1], [420, 660, 1.4], [700, 640, 1.2]]) +
            A('wajueji', { cx: 335, base: 462, w: 400, expr: 'surprised' }) + A('jingche', o) +
            many([[1080, 1], [1490, 1]], (x) => `<path d="M ${x - 110} 690 Q ${x - 130} 610 ${x - 60} 650 Q ${x - 20} 600 ${x + 20} 648 Q ${x + 80} 600 ${x + 110} 690" fill="${WATER}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`) +
            S.drop(860, 560, 1.8, -40) + S.drop(810, 630, 1.4, -50) + S.drop(1760, 560, 1.6, 40) + S.sfx('嘀嘀！', 790, 190, 140, -6);
        })(),
        note: '指一指{警:称}车顶的灯：红色，蓝色。'
      },
      {
        lines: ['{警:称}说：“别着急，', '我们挖一条小沟。”'],
        label: '从高高的地方看下去，像一张地图：左边是洞和{挖}，右边是四朵小花。{警}用车灯照着草地，一条白色的虚线从洞弯弯地通到小花那里。',
        scene: (() => {
          const o = { cx: 1090, base: 350, w: 520, flip: true, lights: true }, l = S.at('jingche', o, 'lamp'), d = 'M 500 336 Q 520 520 800 500 Q 1080 470 1230 420 Q 1430 370 1540 470';
          return S.land('noon', 130, { sunAt: null, hills: 0.4 }) + many([[60, 0.8], [700, 0.6], [1500, 0.7], [1860, 0.9]], (x, s) => S.farTree(x, 112, s)) +
            many([[150, 520, 150], [1330, 230, 170], [1700, 330, 160], [560, 210, 140]], (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.28}" fill="#92D368"/>`) +
            S.lane(0, 1920, 590, 120) + pool('M 336 338 Q 400 366 466 338 Q 480 460 420 520 Q 400 580 640 610 Q 800 650 700 690 H 130 Q 40 640 190 600 Q 330 560 340 470 Q 350 400 336 338 Z') + hole(400, 336, 74) + bubble(400, 342, 0.9) + ripple([[370, 440, 0.8], [260, 640, 1.2], [500, 640, 1.2]]) +
            `<path d="M ${l.x} ${l.y - 8} L 640 440 L 850 560 L ${l.x} ${l.y + 12} Z" fill="#FFF0A0" opacity=".7"/>` +
            `<path d="${d}" fill="none" stroke="#4E8F3C" stroke-width="20" stroke-linecap="round" stroke-dasharray="2 34"/><path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 34"/>` +
            A('wajueji', { cx: 240, base: 326, w: 370 }) + A('jingche', o) + four([1545, 1635, 1725, 1815], 545, 0.75, true) + S.tuft(1000, 560, 1.2);
        })(),
        note: '白色的虚线是什么？（小沟要挖在这里）'
      },
      {
        lines: ['{挖}挖呀挖，', '水顺着小沟走了。'],
        label: '三张小图：{挖}一边挖一边往右走，小沟越来越长，水跟在后面，一直快到小花那里。太阳也慢慢往右走。',
        scene: (() => {
          const step = (time, sunAt, cx, w0, extra, front) => (w) => {
            const g = 420, d = S.digger({ cx, base: g - 28, w: w0 }, { elbow: [454, 126], wrist: [512, 326], rot: -14 }), e = d.P(520, 330).x + 14, bed = g + 92;
            return S.land(time, g, { sunAt, r: 44 }) + extra + S.soil(0, g, w + 10, 240) + `<path d="M 0 ${g + 4} H ${w + 10}" stroke="#84C95A" stroke-width="14"/><path d="M 0 ${g} H ${w + 10}" stroke="${INK}" stroke-width="7"/>` +
              `<path d="M -20 ${g - 4} V ${bed} H ${e - 40} Q ${e} ${bed} ${e + 6} ${g - 4} Z" fill="#50341F"/><path d="M -20 ${g} H ${e + 6}" stroke="${INK}" stroke-width="7"/><path d="M -20 ${bed} H ${e - 40} Q ${e} ${bed} ${e + 6} ${g}" fill="none" stroke="${INK}" stroke-width="7"/>` +
              `<path d="M -20 ${g + 34} Q ${(e - 130) / 2} ${g + 18} ${e - 130} ${g + 40} Q ${e - 90} ${g + 60} ${e - 84} ${bed - 4} H -20 Z" fill="${WATER}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` + ripple([[20, g + 62, 0.9]].concat(e > 420 ? [[170, g + 66, 0.9]] : [])) +
              d.svg + front;
          };
          return S.panels([
            step('noon', [470, 90], 160, 330, S.farTree(520, 402, 1) + windmill(390, 396, 0.7), S.sfx('挖呀挖', 230, 170, 88, -6) + S.dirt(450, 420, 0.42)),
            step('noon', [500, 130], 330, 330, S.farTree(60, 402, 1.1) + S.puff(200, 110, 0.7), S.sweat(385, 190, 1.8)),
            step('morning', [520, 190], 150, 330, S.farTree(40, 402, 0.8), four([330, 397, 464, 531], 420, 0.5, true))
          ]);
        })(),
        note: '水跟着谁走？（跟着小沟走）'
      },
      {
        lines: ['水去哪里了？', '水流到小花那里！'],
        label: '从小花中间往外看：小沟从远处弯弯地过来，水流到了眼前，流到四朵大花的脚下。小花还低着头。{挖}在远处看着。',
        scene: S.land('morning', 250, { sunAt: [900, 66], r: 40, hills: 0.8 }) + windmill(1170, 232, 0.7) + S.farTree(420, 234, 0.8) + S.farTree(1560, 234, 0.9) +
          `<path d="M 700 330 Q 760 350 830 334 Q 1060 380 1040 430 Q 1000 490 1330 560 Q 1560 640 1500 740 H 400 Q 420 600 690 540 Q 900 480 850 430 Q 790 400 700 330 Z" fill="#7A5634" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>` +
          `<path d="M 726 338 Q 770 350 812 346 Q 1016 388 996 426 Q 950 500 1260 580 Q 1450 650 1420 740 H 490 Q 520 620 740 560 Q 950 490 890 420 Q 830 390 726 338 Z" fill="${WATER}"/>` + ripple([[900, 392, 0.6], [890, 480, 0.9], [830, 570, 1.3], [1060, 600, 1.3], [720, 660, 1.6], [1130, 672, 1.6]]) +
          A('wajueji', { cx: 640, base: 330, w: 300 }) + bubble(764, 336, 0.6) +
          bigFlower(40, 720, 3, { droop: true }) + bigFlower(480, 735, 2.3, { droop: true }) + bigFlower(1880, 720, 3, { droop: true }, true) + bigFlower(1440, 735, 2.3, { droop: true }, true),
        note: '小花喝到水了吗？翻到下一页看看。'
      },
      {
        lines: ['小花喝饱了水，', '抬起头笑了。'],
        label: '四朵小花都抬起了头，开得大大的，红红黄黄，笑着，脚下是清清的水，天上有一道彩虹。',
        scene: S.land('morning', 520, { sunAt: [1700, 130], r: 74 }) +
          many([['#F0898F', 560], ['#F7BE7E', 520], ['#F9E08C', 480], ['#A5D79B', 440], ['#92C5EA', 400], ['#BFA3DC', 360]], (c, r) => `<circle cx="900" cy="640" r="${r}" fill="none" stroke="${c}" stroke-width="42" opacity=".6"/>`) +
          S.puff(330, 480, 1.3) + S.puff(1480, 490, 1.2) + `<path d="M 0 560 Q 960 500 1920 560 V 700 H 0 Z" fill="#8CC46B"/>` +
          pool('M -20 640 Q 480 600 960 636 T 1940 626 V 740 H -20 Z') + ripple([[90, 676, 1.4], [560, 680, 1.4], [1000, 674, 1.4], [1700, 670, 1.4]]) +
          bigFlower(330, 668, 2.9, { color: COLORS[0] }) + bigFlower(740, 680, 3.1, { color: COLORS[1] }) + bigFlower(1160, 668, 2.8, { color: COLORS[2] }) + bigFlower(1560, 680, 3.05, { color: COLORS[3] }) +
          many([[540, 330, 1.6], [975, 170, 1.4], [1370, 300, 1.6]], (x, y, s) => S.heart(x, y, s)) + many([[160, 420, 1.6, 0], [950, 480, 1.4, 0], [1790, 430, 1.6, 0]], (x, y, s, r) => S.drop(x, y, s, r)),
        note: '小花现在怎么样了？（喝饱了水，笑了）'
      },
      {
        lines: ['{卡}也能过去了。', '{警:称}说：“{挖}真棒！”'],
        label: '傍晚，路上的水没有了，{卡}开心地开过去。草地上，{挖}举起手臂，{警:全}看着{挖}笑，小花在路边开着，小沟里有水。',
        scene: (() => {
          const d = S.digger({ cx: 330, base: 480, w: 500 }, { elbow: [412, 40], wrist: [452, -44], rot: 150 });
          return country('dusk', 400, { sunAt: [1500, 200], r: 84 }).replaceAll('#D9D37A', '#B7A05C').replaceAll('#C2BC5E', '#A28C4C').replaceAll('#C6DB86', '#A3A65C').replaceAll('#AECB6B', '#8F934E') + S.puff(960, 80, 1, 'dusk') + windmill(1220, 380, 1) + S.farTree(1840, 384, 1.3, 'dusk') + S.farTree(60, 384, 1.1, 'dusk') +
            S.lane(0, 1920, 540, 170, 'dusk') + S.ditch('M 560 508 Q 900 526 1240 508 T 1960 506', true, 20) + hole(560, 500, 62) + S.shadow(270, 482, 260) + S.shadow(790, 486, 380) +
            d.svg + A('jingche', { cx: 790, base: 486, w: 450, flip: true }) + four([1640, 1710, 1780, 1850], 476, 0.8, false) +
            S.shadow(1300, 652, 640) + A('kache', { cx: 1310, base: 650, w: 780 }) + S.motion(940, 560, 0, 3, 100) + S.heart(620, 160, 1.6) + S.heart(720, 100, 1);
        })(),
        note: '{挖}做了什么，{警:称}说{挖}真棒？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“水”？',
      note: '答案：正文里一共 10 个“水”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${S.drop(310, 250, 7)}
        <path d="M 270 150 Q 250 220 260 290" fill="none" stroke="#FFFFFF" stroke-width="18" stroke-linecap="round"/>
        ${S.stream('M 20 590 Q 310 550 600 590', 36)}
        ${S.flower(130, 590, 1.5)}${S.flower(490, 590, 1.5, { color: '#F2B630' })}
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'shui' }, book));
})();

/* 《小狗去哪儿了？》 可定制书架 21 · 新词：小狗  (故事单: 故事单.md)
   用到的车：挖掘机、警车
   小狗追蝴蝶跑远了。{警}说“别着急”，大家顺着地上的脚印找，小狗在沟那边过不来，{挖}伸出长手臂把小狗接回来。 */
(function () {
  const S = Scenes, T = S.TIMES;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320';
  const TAN = '#E2A75E', BROWN = '#A8692E', CREAM = '#FFF1D6', PINK = '#F59AA6';
  const PATH = '#EBD3A0', PRINT = '#8A5A33', WATER = '#7FC4EE';
  // 地图：家在最左边；小路往右，过草地，穿松树林，到一条有水的沟。蝴蝶往右飞，小狗往右追。早上 → 中午 → 傍晚回家（往左）。

  // a little dog seen from the side; (x, y) = the ground under its feet. Faces right unless flip.
  // mood: happy (smiling eyes) | look (open eyes) | sad (open eyes, brow, tear) | bark (mouth open)
  // sit: no legs (they are inside something); run: legs stretched out; wag: little lines by the tail
  function dog(x, y, s = 1, { flip = false, mood = 'happy', run = false, wag = false, sit = false } = {}) {
    const d = flip ? -1 : 1, sw = Math.max(4, 6 * Math.pow(s, 0.75));
    const X = (a) => x + a * d * s, Y = (b) => y + b * s;
    const leg = (a, lean) => `<path d="M ${X(a)} ${Y(-44)} L ${X(a + lean)} ${Y(-2)}" stroke="${INK}" stroke-width="${11 * s + sw * 1.7}" stroke-linecap="round"/>` +
      `<path d="M ${X(a)} ${Y(-44)} L ${X(a + lean)} ${Y(-2)}" stroke="${TAN}" stroke-width="${11 * s}" stroke-linecap="round"/>`;
    const legs = sit ? '' : run ? leg(-42, -22) + leg(-26, -16) + leg(28, 22) + leg(44, 26) : leg(-40, 0) + leg(-24, 0) + leg(26, 0) + leg(42, 0);
    const tail = `<path d="M ${X(-52)} ${Y(-62)} Q ${X(-80)} ${Y(-74)} ${X(-78)} ${Y(-104)}" fill="none" stroke="${INK}" stroke-width="${11 * s + sw * 1.7}" stroke-linecap="round"/>` +
      `<path d="M ${X(-52)} ${Y(-62)} Q ${X(-80)} ${Y(-74)} ${X(-78)} ${Y(-104)}" fill="none" stroke="${TAN}" stroke-width="${10 * s}" stroke-linecap="round"/>`;
    const wagLines = wag ? [[-100, -110], [-104, -84]].map(([a, b]) =>
      `<path d="M ${X(a)} ${Y(b)} q ${-12 * d * s} ${6 * s} ${-18 * d * s} ${16 * s}" fill="none" stroke="${INK}" stroke-width="${5 * s}" stroke-linecap="round"/>`).join('') : '';
    const ex = X(62), ey = Y(-108);
    const eye = mood === 'happy'
      ? `<path d="M ${ex - 7 * s} ${ey + 2 * s} Q ${ex} ${ey - 8 * s} ${ex + 7 * s} ${ey + 2 * s}" fill="none" stroke="${INK}" stroke-width="${sw * 0.8}" stroke-linecap="round"/>`
      : `<circle cx="${ex}" cy="${ey}" r="${6 * s}" fill="${INK}"/><circle cx="${ex + 2 * d * s}" cy="${ey - 2 * s}" r="${2 * s}" fill="#FFFFFF"/>`;
    const sad = mood === 'sad'
      ? `<path d="M ${ex - 10 * d * s} ${ey - 16 * s} L ${ex + 6 * d * s} ${ey - 12 * s}" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>` +
        `<path d="M ${ex - 2 * d * s} ${ey + 10 * s} q ${11 * s} ${14 * s} 0 ${18 * s} q ${-11 * s} ${-4 * s} 0 ${-18 * s} Z" fill="#7FC4EE" stroke="${INK}" stroke-width="${sw * 0.45}"/>`
      : '';
    const mouth = mood === 'bark'
      ? `<path d="M ${X(78)} ${Y(-80)} Q ${X(90)} ${Y(-62)} ${X(104)} ${Y(-76)} Z" fill="#C0392B" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>`
      : mood === 'sad'
        ? `<path d="M ${X(80)} ${Y(-70)} Q ${X(90)} ${Y(-78)} ${X(100)} ${Y(-70)}" fill="none" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>`
        : `<path d="M ${X(80)} ${Y(-76)} Q ${X(90)} ${Y(-66)} ${X(100)} ${Y(-76)}" fill="none" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>` +
          `<path d="M ${X(86)} ${Y(-72)} Q ${X(90)} ${Y(-60)} ${X(95)} ${Y(-71)}" fill="${PINK}" stroke="${INK}" stroke-width="${sw * 0.5}"/>`;
    return wagLines + tail + legs +
      `<ellipse cx="${X(0)}" cy="${Y(-62)}" rx="${62 * s}" ry="${32 * s}" fill="${TAN}" stroke="${INK}" stroke-width="${sw}"/>` +
      `<ellipse cx="${X(-14)}" cy="${Y(-76)}" rx="${20 * s}" ry="${12 * s}" fill="${BROWN}"/>` +
      `<ellipse cx="${X(10)}" cy="${Y(-50)}" rx="${30 * s}" ry="${13 * s}" fill="${CREAM}"/>` +
      `<circle cx="${X(56)}" cy="${Y(-100)}" r="${36 * s}" fill="${TAN}" stroke="${INK}" stroke-width="${sw}"/>` +
      `<ellipse cx="${X(86)}" cy="${Y(-86)}" rx="${22 * s}" ry="${16 * s}" fill="${CREAM}" stroke="${INK}" stroke-width="${sw * 0.8}"/>` +
      `<circle cx="${X(104)}" cy="${Y(-92)}" r="${8 * s}" fill="${INK}"/>` +
      `<ellipse cx="${X(34)}" cy="${Y(-104)}" rx="${14 * s}" ry="${28 * s}" fill="${BROWN}" stroke="${INK}" stroke-width="${sw * 0.8}" transform="rotate(${18 * d} ${X(34)} ${Y(-104)})"/>` +
      eye + sad + mouth + (mood === 'sad' ? '' : `<circle cx="${X(70)}" cy="${Y(-90)}" r="${6 * s}" fill="${PINK}" opacity=".8"/>`);
  }
  // a paw print; rot turns it (90 = walking to the right)
  const paw = (x, y, s = 1, rot = 90, o = 1) =>
    `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})" fill="${PRINT}" opacity="${o}"><ellipse cy="5" rx="11" ry="9"/><circle cx="-13" cy="-5" r="4.500"/><circle cx="-5" cy="-12" r="4.800"/><circle cx="5" cy="-12" r="4.800"/><circle cx="13" cy="-5" r="4.500"/></g>`;
  // a straight trail from x0 to x1 (walking right) around the line y
  const prints = (x0, x1, y, s = 1.15, step = 70 * s / 1.15) => { let out = ''; for (let x = x0, i = 0; x <= x1; x += step, i++) out += paw(x, y + (i % 2 ? 9 : -9) * s, s); return out; };
  // a trail through points [x, y, scale]; every print points to the next one
  const trail = (list, side = 0) => list.slice(0, -1).map(([x, y, s], i) => { const [a, b] = list[i + 1]; const ang = Math.atan2(b - y, a - x), k = (i % 2 ? 1 : -1) * side * s; return paw(x - Math.sin(ang) * k, y + Math.cos(ang) * k, s, ang * 180 / Math.PI + 90); }).join('');
  // a butterfly; (x, y) = its middle
  function butterfly(x, y, s = 1) {
    const wing = (dx, dy, rx, ry, rot) => `<ellipse cx="${x + dx * s}" cy="${y + dy * s}" rx="${rx * s}" ry="${ry * s}" fill="#F7A6C9" stroke="${INK}" stroke-width="${5 * Math.sqrt(s)}" transform="rotate(${rot} ${x + dx * s} ${y + dy * s})"/>`;
    return wing(-20, -14, 22, 16, -30) + wing(20, -14, 22, 16, 30) + wing(-14, 12, 14, 11, 30) + wing(14, 12, 14, 11, -30) +
      `<ellipse cx="${x}" cy="${y}" rx="${6 * s}" ry="${22 * s}" fill="${INK}"/>` +
      `<path d="M ${x - 3 * s} ${y - 20 * s} q ${-6 * s} ${-14 * s} ${-14 * s} ${-16 * s} M ${x + 3 * s} ${y - 20 * s} q ${6 * s} ${-14 * s} ${14 * s} ${-16 * s}" fill="none" stroke="${INK}" stroke-width="${4 * s}" stroke-linecap="round"/>`;
  }
  // ---------- places ----------
  const pines = (list, t = 'noon') => list.map(([x, y, s]) => S.farPine(x, y, s, t)).join('');
  // a pine wood far away, along the line y
  const wood = (x0, x1, y, t, s = 1) => { let out = ''; for (let x = x0, i = 0; x < x1; x += 72 * s, i++) out += S.farPine(x, y + (i * 7) % 12, s * (0.8 + (i * 5 % 4) * 0.12), t); return out; };
  const daisy = (x, y, s = 1, c = '#FFFFFF') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M 0 0 V 26" stroke="#4E9A3A" stroke-width="5" stroke-linecap="round"/>` + [0, 72, 144, 216, 288].map(a => `<circle cx="${Math.sin(a * Math.PI / 180) * 10}" cy="${-Math.cos(a * Math.PI / 180) * 10}" r="8" fill="${c}"/>`).join('') + '<circle r="7" fill="#F2B630"/></g>';
  const daisies = (list) => list.map(a => daisy(...a)).join('');
  const mushroom = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M -10 0 L -8 -30 H 8 L 10 0 Z" fill="#FFF1D6"/><path d="M -32 -26 Q 0 -78 32 -26 Z" fill="#D8594A"/><circle cx="-10" cy="-38" r="5" fill="#FFF1D6"/><circle cx="8" cy="-46" r="5" fill="#FFF1D6"/><circle cx="16" cy="-32" r="4" fill="#FFF1D6"/></g>`;
  const fence = (x0, x1, y, s = 1, c = '#FFF8E8') => { let out = `<path d="M ${x0} ${y - 44 * s} H ${x1} M ${x0} ${y - 20 * s} H ${x1}" stroke="${c}" stroke-width="${9 * s}"/>`; for (let x = x0; x <= x1; x += 44 * s) out += `<path d="M ${x - 11 * s} ${y} V ${y - 58 * s} L ${x} ${y - 72 * s} L ${x + 11 * s} ${y - 58 * s} V ${y} Z" fill="${c}"/>`; return out; };
  const hedge = (list, c = '#4E9A3A') => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 7}" fill="${INK}"/>`).join('') + list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('') + list.map(([x, y, r]) => `<circle cx="${x - r * 0.1}" cy="${y - r * 0.2}" r="${r * 0.5}" fill="#6DB650" opacity=".6"/>`).join('');
  // the dog's own little house
  const kennel = (x, base, s = 1) => `<g transform="translate(${x} ${base}) scale(${s})"><rect x="-90" y="-120" width="180" height="120" fill="#F0B65A" stroke="${INK}" stroke-width="8"/><path d="M -90 -80 H 90 M -90 -40 H 90" stroke="#CF9440" stroke-width="5"/><path d="M -46 -2 V -56 Q -46 -98 0 -98 Q 46 -98 46 -56 V -2 Z" fill="#5A3D26" stroke="${INK}" stroke-width="7"/><path d="M -120 -112 L 0 -196 L 120 -112 Z" fill="#3E7FC2" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M -14 -140 q -16 -14 -4 -22 q 8 -4 12 4 h 14 q 6 -8 14 -2 q 8 12 -8 20 z" fill="#FFF8E8" stroke="${INK}" stroke-width="4"/></g>`;
  const rays = (x, y, c, o, n = 14) => Array.from({ length: n }, (_, i) => { const a = i * Math.PI * 2 / n + 0.1, b = a + Math.PI / n; return `<path d="M ${x} ${y} L ${x + Math.cos(a) * 1900} ${y + Math.sin(a) * 1900} L ${x + Math.cos(b) * 1900} ${y + Math.sin(b) * 1900} Z" fill="${c}" opacity="${o}"/>`; }).join('');
  const dots = (d, w = 8) => `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${w * 2}" stroke-linecap="round" stroke-dasharray="1 ${w * 3.4}"/><path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="1 ${w * 3.4}"/>`;
  const ripple = (x, y, s = 1) => `<path d="M ${x} ${y} q ${18 * s} ${-11 * s} ${36 * s} 0 t ${36 * s} 0" fill="none" stroke="#FFFFFF" stroke-width="${6 * s}" stroke-linecap="round"/>`;
  // S.digger with the dog sitting in its bucket, front paws on the rim (k = how big the dog is in {挖}'s own canvas).
  // order: the bucket's teeth, the dog, the bucket itself
  const withDog = (o, pose, k, opts) => S.digger(o, pose).svg.replace(/(rotate\((\S+) 497 204\)">)(<path[^>]*>)(<path[^>]*>)/, (m, a, rot, bucket, teeth) => {
    const up = (x) => `<g transform="rotate(${-rot} 497 204)">${x}</g>`;
    return a + teeth + up(dog(462, 238, k, Object.assign({ sit: true }, opts))) + bucket + up([[470, 180], [488, 186]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="9" fill="${TAN}" stroke="${INK}" stroke-width="6"/>`).join(''));
  });

  const book = {
    title: '小狗去哪儿了？', word: '小狗', cars: ['wajueji', 'jingche'],
    sub: '{挖}和{警}的故事　新词：小狗',
    cover: {
      label: '{挖:车}和{警:车}顺着一串小狗的脚印找小狗。右边的树丛后面，小狗露出了头，在偷偷笑。',
      scene: S.land('noon', 440, { sunAt: [980, 110], r: 56 }) + wood(1000, 1960, 420, 'noon', 1.1) + S.farHouse(120, 416, 0.9) + `<path d="M -10 560 Q 500 540 960 566 T 1930 560 V 690 Q 1400 700 960 684 T -10 690 Z" fill="${PATH}"/>` +
        S.shadow(300, 590, 440) + A('jingche', { cx: 290, base: 586, w: 460, expr: 'happy' }) + S.shadow(840, 604, 560) + A('wajueji', { cx: 920, base: 600, w: 760, expr: 'surprised' }) + prints(90, 1420, 654, 1.7, 112) +
        dog(1640, 610, 2.05, { flip: true, mood: 'happy' }) + hedge([[1480, 640, 74], [1600, 610, 92], [1730, 600, 100], [1850, 640, 90], [1660, 680, 80], [1780, 690, 80]]) + daisies([[60, 540, 1.2]]),
      note: '陪读提示：小狗在哪里？地上那一串是什么？（小狗的脚印）'
    },
    pages: [
      { // 1 特写：小狗
        lines: ['这是一只小狗，', '汪汪汪！'],
        label: '早上，家门口，一只大大的黄色小狗站在前面汪汪叫，摇着尾巴。{挖:车}在后面看着小狗笑。',
        scene: S.land('morning', 430, { sunAt: [120, 110], r: 56 }) + fence(-10, 1930, 470, 1.1) + `<rect y="466" width="1920" height="240" fill="${T.morning.near}"/>` + kennel(1650, 530, 1.35) + S.shadow(290, 562, 330) + A('wajueji', { cx: 350, base: 560, w: 460 }) +
          S.shadow(1070, 690, 500) + dog(1080, 684, 3.4, { flip: true, mood: 'bark', wag: true }) + S.sfx('汪汪汪！', 480, 210, 132, -8) + daisies([[90, 640, 1.4], [620, 650, 1.2, '#F7B7C5'], [1760, 640, 1.3]]),
        note: '学一学小狗叫：汪汪汪！'
      },
      { // 2 一起玩
        lines: ['{挖}和小狗', '在草地上玩。'],
        label: '{挖:车}把长手臂放得低低的，小狗高高地从铲斗上面跳过去，好开心。',
        scene: S.land('morning', 520, { sunAt: [240, 120] }) + S.puff(760, 90, 0.9, 'morning') + S.farTree(1400, 526, 1.2, 'morning') + S.farTree(1880, 526, 1, 'morning') + fence(-10, 1930, 550, 0.8) + `<rect y="536" width="1920" height="180" fill="${T.morning.near}"/>` + kennel(1650, 590, 1.25) + S.shadow(420, 654, 500) + S.shadow(1060, 660, 220) +
          S.digger({ cx: 540, base: 650, w: 800 }, { elbow: [470, 96], wrist: [600, 206], rot: 0 }).svg + `<g transform="rotate(10 1110 330)">${dog(1130, 390, 1.75, { flip: true, mood: 'happy', run: true, wag: true })}</g>` + dots('M 1380 620 Q 1340 420 1270 360', 9) + S.heart(860, 160, 1.6) + S.heart(780, 90, 1) + daisies([[70, 620, 1.2], [1500, 650, 1.3], [1450, 600, 1, '#F7B7C5']]),
        note: '你喜欢和小狗玩什么？'
      },
      { // 3 远景：追蝴蝶
        lines: ['一只蝴蝶飞来了，', '小狗追呀追。'],
        label: '从高处看：大草地上开满小花，粉色的蝴蝶往右边飞，小狗在后面追呀追，留下一串小脚印。{挖:车}和家都在左边，变得小小的。',
        scene: S.land('morning', 150, { sunAt: null, hills: 0.4 }) + wood(1300, 1950, 160, 'morning', 0.6) + `<path d="M -10 330 Q 400 300 760 420 T 1500 520 T 1930 380 V 470 Q 1700 600 1400 610 T 700 500 T -10 410 Z" fill="${PATH}"/>` + S.house(190, 290, 0.62) + S.farTree(360, 250, 0.7, 'morning') +
          S.shadow(500, 402, 170) + A('wajueji', { cx: 540, base: 398, w: 290 }) + trail([[720, 440, 1], [790, 462, 1.05], [860, 486, 1.1], [930, 508, 1.15], [1000, 526, 1.2], [1070, 542, 1.3], [1140, 556, 1.3]], 9) + S.shadow(1290, 604, 210) + dog(1290, 596, 1.45, { mood: 'look', run: true }) + S.motion(1140, 470, 4, 2, 70) +
          `<path d="M 1330 200 q 60 -80 110 0 t 110 20 t 100 30" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 24"/>` + butterfly(1700, 270, 2.1) + daisies([[90, 560, 1.4], [240, 640, 1.5, '#F7B7C5'], [430, 560, 1.3, '#FFE27A'], [620, 640, 1.5], [860, 640, 1.4, '#F7B7C5'], [1020, 330, 1], [1180, 390, 1.1, '#FFE27A'], [860, 300, 0.9, '#F7B7C5'], [1560, 440, 1], [1800, 600, 1.5], [1120, 660, 1.4]]),
        note: '蝴蝶飞到哪里去了？'
      },
      { // 4 从小狗的房子里往外看
        lines: ['咦，小狗呢？', '小狗不见了！'],
        label: '从小狗的房子里往外看：里面空空的，只有一个碗和一根骨头。{挖:车}在门口往里看，很惊讶：小狗不见了！门外的脚印往右边去。',
        scene: (() => {
          const door = 'M 400 610 V 330 Q 400 40 960 40 Q 1520 40 1520 330 V 610 Z';
          return `<clipPath id="kenneldoor"><path d="${door}"/></clipPath><rect width="1920" height="700" fill="#8A5F35"/>` + [90, 180, 270, 360, 450, 540].map(y => `<path d="M 0 ${y} H 1920" stroke="#6E4926" stroke-width="7"/>`).join('') + `<path d="M 230 0 V 700 M 1700 0 V 700" stroke="#6E4926" stroke-width="12"/><rect y="600" width="1920" height="110" fill="#5E3F22"/><path d="M 0 602 H 1920" stroke="${INK}" stroke-width="8"/>` +
            `<g clip-path="url(#kenneldoor)">` + S.land('morning', 430, { sunAt: null }) + S.puff(560, 130, 0.8, 'morning') + S.farTree(1400, 420, 1.1, 'morning') + `<rect y="500" width="1920" height="110" fill="${PATH}"/>` + S.shadow(860, 566, 440) + A('wajueji', { cx: 930, base: 562, w: 760, expr: 'surprised' }) + '</g>' + trail([[1210, 572, 1.6], [1280, 546, 1.6], [1350, 572, 1.6], [1420, 546, 1.6], [1490, 572, 1.6]], 0) +
            `<path d="${door}" fill="none" stroke="${INK}" stroke-width="16"/>` + S.sfx('？', 1370, 280, 190, 8) +
            `<path d="M 130 610 H 330 L 306 676 H 154 Z" fill="#D8594A" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><ellipse cx="230" cy="612" rx="100" ry="16" fill="#5A2F26" stroke="${INK}" stroke-width="7"/>` +
            `<path transform="translate(720 664) rotate(-8)" d="M -70 -10 Q -100 -34 -108 -8 Q -128 6 -106 20 Q -92 38 -70 12 H 70 Q 92 38 106 20 Q 128 6 108 -8 Q 100 -34 70 -10 Z" fill="#FFF8E8" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
        })(),
        note: '小狗去哪儿了？'
      },
      { // 5 特写：着急
        lines: ['{挖}好着急：', '“小狗！小狗！”'],
        label: '特写：大大的{挖:车}好着急，头上冒汗，大声喊小狗。',
        scene: S.land('noon', 460, { sunAt: null }) + S.puff(1700, 90, 0.8) + wood(1050, 1960, 450, 'noon', 1.1) + `<path d="M -10 560 H 1930 V 650 H -10 Z" fill="${PATH}"/>` + S.digger({ cx: 640, base: 800, w: 1300, expr: 'worried' }, { elbow: [450, 66], wrist: [530, 196], rot: -8 }).svg + S.sweat(170, 230, 3.4) + S.sweat(90, 340, 2.6) + S.sweat(800, 130, 3.4) + S.sfx('小狗！', 1560, 230, 150, -6) + S.sfx('小狗！', 1480, 430, 110, 5),
        note: '一起喊：小狗！小狗！'
      },
      { // 6 {警}来了
        lines: ['{警}来了：', '“别着急，慢慢来。”'],
        label: '{警:车}亮着红蓝警灯从左边的小镇开过来，大大的，笑着说话。{挖:车}转过身来看{警}，还有点着急。',
        scene: (() => {
          const o = { cx: 540, base: 676, w: 940, lights: true }, p = S.at('jingche', o, 'siren');
          return S.land('noon', 420, { sunAt: [1240, 100], r: 56 }) + S.farHouse(120, 416, 1.5) + S.farHouse(330, 420, 1.2, { roof: '#5E8FC4' }) + S.farHouse(930, 420, 1.1, { roof: '#D8A13C' }) + S.farTree(1080, 414, 1) + wood(1500, 1960, 420, 'noon', 0.9) + `<circle cx="${p.x - 60}" cy="${p.y}" r="150" fill="#E0352B" opacity=".2"/><circle cx="${p.x + 60}" cy="${p.y}" r="150" fill="#2F6FD8" opacity=".22"/>` +
            `<path d="M -10 560 H 1930 V 700 H -10 Z" fill="${PATH}"/>` + S.shadow(540, 682, 800) + A('jingche', o) + S.shadow(1590, 682, 400) + A('wajueji', { cx: 1500, base: 678, w: 660, flip: true, expr: 'worried' }) + S.sweat(1690, 270, 2.6);
        })(),
        note: '学一学警车：别着急，慢慢来。'
      },
      { // 7 贴着地面看脚印
        lines: ['{警}说：“看！', '小狗的脚印！”'],
        label: '贴着地面看：小路上有七个大大的小狗脚印，越远越小，一直往右边的树林去。{警:车}和{挖:车}在后面看着脚印。',
        scene: S.land('noon', 250, { sunAt: [620, 80], r: 44, hills: 0.6 }) + wood(1180, 1960, 246, 'noon', 0.75) + `<path d="M -10 700 L -10 540 Q 500 420 1100 330 Q 1500 280 1700 236 L 1770 238 Q 1700 330 1430 440 Q 1180 560 1100 710 Z" fill="${PATH}"/>` + S.shadow(330, 384, 400) + A('jingche', { cx: 330, base: 380, w: 420 }) + S.shadow(820, 372, 320) + A('wajueji', { cx: 860, base: 368, w: 450, expr: 'surprised' }) +
          trail([[250, 620, 5.4], [520, 548, 4.6], [770, 510, 3.8], [990, 440, 3.1], [1180, 416, 2.5], [1350, 360, 2], [1490, 336, 1.6], [1620, 280, 1]], 4) + daisies([[1500, 620, 2.2], [1700, 560, 1.8, '#F7B7C5'], [1840, 660, 2.3, '#FFE27A']]),
        note: '指一指：小狗的脚印在哪里？数一数有几个？'
      },
      { // 8 三格：走过很多地方
        lines: ['顺着脚印走呀走，', '小狗去哪儿了？'],
        label: '三格画：{挖:车}在前，{警:车}在后，顺着脚印走过开花的草地，爬上高高的山坡，穿过长蘑菇的松树林。',
        scene: S.panels([(w, h) => S.land('noon', 380, { sunAt: [440, 90], r: 40, hills: 0.7 }) + `<rect y="440" width="${w}" height="110" fill="${PATH}"/>` + S.shadow(120, 494, 190) + A('jingche', { cx: 122, base: 490, w: 215 }) + S.shadow(350, 494, 200) + A('wajueji', { cx: 380, base: 490, w: 310 }) + prints(60, 590, 524, 1.1, 62) + daisies([[70, 600, 1.6], [190, 580, 1.3, '#F7B7C5'], [320, 610, 1.6, '#FFE27A'], [460, 590, 1.4], [560, 620, 1.5, '#F7B7C5']]),
          (w, h) => S.land('noon', 560, { sunAt: null }) + S.puff(170, 120, 0.8) + `<path d="M 0 620 L ${w} 400 V ${h} H 0 Z" fill="${T.noon.near}" /><path d="M 0 604 L ${w} 384 V 444 L 0 664 Z" fill="${PATH}"/>` + `<g transform="translate(0 616) rotate(-19.900)">` + A('jingche', { cx: 150, base: 0, w: 215 }) + A('wajueji', { cx: 400, base: 0, w: 300 }) + prints(60, 640, 26, 1, 58) + '</g>' + S.motion(120, 370, -20, 2, 60),
          (w, h) => S.land('noon', 330, { sunAt: null, hills: 0.6 }) + `<rect width="${w}" height="${h}" fill="#2F6B4A" opacity=".35"/>` + pines([[40, 400, 2.1], [150, 380, 1.7], [290, 390, 2.2], [430, 380, 1.8], [570, 400, 2.2]]) + `<rect y="395" width="${w}" height="280" fill="#6FAF50"/><rect y="470" width="${w}" height="110" fill="${PATH}"/>` + S.shadow(120, 524, 190) + A('jingche', { cx: 122, base: 520, w: 215 }) + S.shadow(350, 524, 200) + A('wajueji', { cx: 380, base: 520, w: 310 }) + prints(60, 590, 554, 1.1, 62) + mushroom(80, 632, 1.3) + mushroom(140, 640, 0.9) + mushroom(530, 632, 1.3)]),
        note: '脚印往哪边去？'
      },
      { // 9 远景 + 剖面：沟
        lines: ['脚印到了沟边。', '汪汪！在那边！'],
        label: '远景，好像把地切开看：一条深深的沟，里面有水。脚印走到沟边，虚线从沟这边跳到那边。小狗在沟那边汪汪叫，蝴蝶在上面飞。{挖:车}和{警:车}在沟这边。',
        scene: (() => {
          const g = 420, L = 1010, R = 1370;
          return S.land('noon', g, { sunAt: [1070, 90], r: 54 }) + S.puff(700, 90, 0.8) + pines([[60, 400, 1.2], [150, 396, 1], [1800, 400, 1.3], [1880, 396, 1], [1700, 398, 0.9]]) + `<rect y="${g}" width="1920" height="66" fill="${PATH}"/><path d="M 0 ${g} H 1920" stroke="${INK}" stroke-width="6"/>` + S.soil(0, g + 66, 1920, 230) + `<path d="M 0 ${g + 66} H 1920" stroke="${INK}" stroke-width="6"/>` +
            `<path d="M ${L} ${g - 8} L ${L + 40} 720 H ${R - 40} L ${R} ${g - 8} Z" fill="#BFE6F2"/><path d="M ${L} ${g - 5} L ${L + 40} 720 H ${R - 40} L ${R} ${g - 5} Z" fill="#5A3D26" opacity=".88"/><path d="M ${L + 24} 590 H ${R - 24} L ${R - 40} 720 H ${L + 40} Z" fill="${WATER}"/><path d="M ${L + 24} 590 H ${R - 24}" stroke="${INK}" stroke-width="7"/>` + ripple(1090, 630) + ripple(1220, 660) + `<path d="M ${L} ${g} L ${L + 40} 720 M ${R} ${g} L ${R - 40} 720" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>` +
            S.shadow(250, g + 26, 300) + A('jingche', { cx: 250, base: g + 24, w: 330 }) + S.shadow(660, g + 26, 280) + A('wajueji', { cx: 710, base: g + 24, w: 440, expr: 'surprised' }) + prints(80, L - 30, g + 46, 1, 66) + prints(R + 40, R + 110, g + 46, 1, 60) +
            dots(`M ${L - 20} ${g + 10} Q 1190 180 ${R + 40} ${g + 6}`, 8) + S.shadow(1580, g + 28, 160) + dog(1580, g + 26, 1.3, { flip: true, mood: 'bark' }) + butterfly(1760, 170, 1.7) + S.sfx('汪汪！', 1480, 190, 116, -8);
        })(),
        note: '小狗在哪里？在沟的哪一边？小狗是怎么过去的？（追蝴蝶，跳过去的）'
      },
      { // 10 特写：从小狗这边看
        lines: ['小狗追蝴蝶跳过去，', '可是跳不回来了。'],
        label: '从小狗这边看：大大的小狗站在沟边，看着沟里的水，不敢跳，很难过。沟对面，{警:车}和{挖:车}小小的，好担心。蝴蝶飞走了。',
        scene: S.land('noon', 210, { sunAt: null, hills: 0.5 }) + wood(-20, 700, 214, 'noon', 0.7) + `<path d="M -10 270 H 1930 V 300 L 1200 330 L -10 400 Z" fill="${PATH}"/><path d="M -10 396 L 1200 326 L 1930 292 V 350 L 1200 400 L -10 490 Z" fill="#7A5634"/><path d="M -10 396 L 1200 326 L 1930 292" fill="none" stroke="${INK}" stroke-width="8"/>` +
          `<path d="M -10 486 L 1200 396 L 1930 346 V 710 H -10 Z" fill="${WATER}"/><path d="M -10 486 L 1200 396 L 1930 346" fill="none" stroke="${INK}" stroke-width="7"/>` + ripple(120, 560, 1.4) + ripple(430, 520, 1.1) + ripple(330, 640, 1.7) + ripple(640, 580, 1.3) + ripple(860, 470, 1) + ripple(1500, 420, 0.9) +
          `<path d="M 640 720 Q 800 590 1080 540 Q 1500 470 1930 440 V 720 Z" fill="${T.noon.near}" stroke="${INK}" stroke-width="9"/><path d="M 640 720 Q 800 590 1080 540" fill="none" stroke="${INK}" stroke-width="9"/>` +
          S.shadow(270, 336, 280) + A('jingche', { cx: 270, base: 332, w: 330, expr: 'worried' }) + S.shadow(640, 330, 230) + A('wajueji', { cx: 680, base: 326, w: 380, expr: 'worried' }) + S.shadow(1430, 672, 460) + dog(1440, 664, 3.1, { flip: true, mood: 'sad' }) + butterfly(1790, 100, 1.1) + S.motion(1730, 130, -20, 2, 50) + daisies([[1080, 660, 1.6], [1800, 640, 1.7, '#F7B7C5']]),
        note: '小狗追蝴蝶跳过了沟，现在为什么不敢跳回来？（沟里有水，小狗怕）'
      },
      { // 11 从沟里往上看
        lines: ['{挖}伸出长手臂：', '“小狗，跳上来！”'],
        label: '从沟里往上看：{挖:车}的长手臂从左边伸过来，一直伸过整条沟，铲斗停在小狗面前。小狗在右边看着铲斗，准备跳。{警:车}在后面看。',
        scene: (() => {
          const g = 320, L = 800, R = 1440, o = { cx: 580, base: g, w: 560 };
          return S.land('noon', g + 30, { sunAt: [1790, 90], r: 50, hills: 0.6 }) + S.puff(960, 230, 0.5) + S.soil(0, g, 1920, 390) + `<path d="M ${L} ${g} Q ${L + 40} 500 ${L + 70} 720 H ${R - 70} Q ${R - 40} 500 ${R} ${g} Z" fill="#6E4A2E"/><path d="M ${L} ${g} Q ${L + 40} 500 ${L + 70} 720 H ${R - 70} Q ${R - 40} 500 ${R} ${g} Z" fill="#3E2817" opacity=".4"/>` +
            `<rect y="${g - 4}" width="${L}" height="30" fill="${T.noon.near}"/><rect x="${R}" y="${g - 4}" width="480" height="30" fill="${T.noon.near}"/><path d="M 0 ${g - 4} H ${L} Q ${L + 40} 500 ${L + 70} 720 M 1920 ${g - 4} H ${R} Q ${R - 40} 500 ${R - 70} 720" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>` +
            `<path d="M ${L + 52} 560 H ${R - 52} L ${R - 68} 720 H ${L + 68} Z" fill="${WATER}"/><path d="M ${L + 52} 560 H ${R - 52}" stroke="${INK}" stroke-width="8"/>` + ripple(940, 610, 1.3) + ripple(1170, 640, 1.5) + ripple(1060, 590, 0.9) +
            A('jingche', { cx: 190, base: g, w: 330 }) + S.digger(o, { elbow: [830, 40], wrist: [1135, 262], rot: 78 }).svg + dog(1570, g, 1.6, { flip: true, mood: 'look', wag: true }) + dots('M 1420 130 Q 1350 60 1318 180', 8);
        })(),
        note: '挖掘机用什么帮小狗？（长手臂、铲斗）'
      },
      { // 12 最大的一页：跳上来了
        lines: ['小狗跳进铲斗，', '坐好啦！'],
        label: '小狗跳进来啦！大大的{挖:车}把铲斗举得高高的，小狗坐在里面，开心地摇尾巴，后面像在发光。{警:车}在左边笑。',
        scene: (() => {
          const o = { cx: 960, base: 760, w: 1200 };
          return `<rect width="1920" height="700" fill="#9ADBF2"/>` + rays(1530, 300, '#FFFFFF', 0.45, 16) + `<circle cx="1530" cy="290" r="270" fill="#FFF3B0" opacity=".9"/><path d="M -10 560 Q 480 520 960 556 T 1930 550 V 710 H -10 Z" fill="${T.noon.near}"/>` + S.shadow(210, 624, 360) + A('jingche', { cx: 205, base: 620, w: 420 }) +
            withDog(o, { elbow: [470, 26], wrist: [620, 146], rot: 90 }, 1.02, { mood: 'happy', wag: true }) + S.heart(1130, 100, 1.8) + S.heart(1790, 150, 1.4) + S.heart(1720, 70, 0.9);
        })(),
        note: '小狗坐在哪里？'
      },
      { // 13 傍晚回家
        lines: ['小狗摇摇尾巴，', '大家一起回家啦！'],
        label: '傍晚，太阳要下山了，家里的灯亮了。小狗摇着尾巴跑在最前面，{挖:车}和{警:车}跟在后面，大家一起往左边的家走。',
        scene: S.land('dusk', 470, { sunAt: [1360, 235], r: 110 }) + S.puff(760, 90, 0.9, 'dusk') + wood(1560, 1960, 470, 'dusk', 1) + `<path d="M -10 560 Q 960 530 1930 566 V 690 Q 960 670 -10 690 Z" fill="#D9B57E"/><path d="M 260 552 L 420 720 H 60 L 160 552 Z" fill="#FFE9A8" opacity=".35"/>` + S.house(210, 556, 1.15) + `<rect x="83.500" y="383.500" width="80.500" height="69" rx="7" fill="#FFD34E" stroke="${INK}" stroke-width="7"/>` + kennel(490, 560, 0.62) +
          S.shadow(770, 658, 200) + dog(770, 652, 1.4, { flip: true, mood: 'happy', run: true, wag: true }) + S.shadow(1210, 646, 380) + A('wajueji', { cx: 1130, base: 642, w: 560, flip: true }) + S.shadow(1660, 646, 460) + A('jingche', { cx: 1650, base: 642, w: 480, flip: true }) + S.heart(660, 350, 1.5) + S.heart(750, 290, 0.9),
        note: '小狗找到了！你开心吗？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“小狗”？',
      note: '答案：正文里一共 13 个“小狗”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <rect x="40" y="470" width="540" height="70" fill="${PATH}" stroke="${INK}" stroke-width="6"/>
        ${dog(325, 500, 2.4, { mood: 'happy', wag: true })}
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'xiaogou' }, book));
})();

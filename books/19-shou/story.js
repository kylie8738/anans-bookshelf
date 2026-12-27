/* 《长长的手》 可定制书架 19 · 新词：手  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车
   {卡}的皮球卡在树上，够不着。{挖}伸出长长的手（长手臂），把球拿下来，还给{卡}。 */
(function () {
  const S = Scenes, T = S.TIMES;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320';
  // 地图：海边山坡上的公园。大树在右边，树枝往左伸；{挖}从左边来；海在后面。早上 → 中午 → 傍晚。

  // ---------- the park by the sea (far things: no ink) ----------
  const SEA = { morning: '#A8D8E2', noon: '#5FB9DB', dusk: '#A9708F' }, LEAF = { morning: '#5BA146', noon: '#4E9A3A', dusk: '#56833F' }, LEAF2 = { morning: '#7CBD5C', noon: '#6DB650', dusk: '#7A9B4C' };
  const boat = (x, y, s = 1, c = '#F2F0E8') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M -34 -8 H 34 L 22 10 H -22 Z" fill="#B5654A"/><path d="M -2 -14 V -84 L -36 -14 Z" fill="${c}"/><path d="M 4 -14 V -70 L 32 -14 Z" fill="#F0A98A"/></g>`;
  const lighthouse = (x, y, s = 1, lit = false) => `<g transform="translate(${x} ${y}) scale(${s})">` + (lit ? '<path d="M 0 -176 L -420 -250 L -420 -120 Z" fill="#FFE9A8" opacity=".45"/>' : '') +
    '<path d="M -170 6 Q -110 -40 0 -36 Q 110 -40 180 6 Z" fill="#8E9A86"/><path d="M -28 -30 L -20 -160 H 20 L 28 -30 Z" fill="#FBF6EA"/><path d="M -25 -78 L -22.500 -118 H 22.500 L 25 -78 Z" fill="#D8694F"/>' +
    `<rect x="-26" y="-166" width="52" height="10" fill="#7C6A66"/><rect x="-15" y="-192" width="30" height="27" fill="${lit ? '#FFD34E' : '#BFE0F0'}"/><path d="M -22 -190 L 0 -216 L 22 -190 Z" fill="#D8694F"/></g>`;
  // sky + sea from y down
  function coast(t, y, { sunAt, r = 60 } = {}) {
    let w = '';
    for (let i = 0; i < 16; i++) w += `<path d="M ${(i * 263) % 1900} ${y + 16 + (i * 37) % 90} h ${40 + (i * 17) % 60}" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="${t === 'dusk' ? 0.3 : 0.5}"/>`;
    if (t === 'dusk' && sunAt) for (let i = 0; i < 6; i++) w += `<path d="M ${sunAt[0] - (r - i * 14)} ${y + 12 + i * 20} h ${2 * (r - i * 14)}" stroke="#FFC27A" stroke-width="9" stroke-linecap="round" opacity=".8"/>`;
    return S.land(t, 600, { hills: 0, near: false, sunAt, r }) + `<rect y="${y}" width="1920" height="${720 - y}" fill="${SEA[t]}"/>` + w;
  }
  // the grassy slope: from yl at the left to yr at the right, bulging up in the middle
  const lawn = (t, yl, yr = yl, bump = 30) => `<path d="M -10 ${yl} Q 480 ${yl - bump} 960 ${(yl + yr) / 2} T 1930 ${yr} V 710 H -10 Z" fill="${T[t].mid}"/><path d="M -10 ${yl + 46} Q 520 ${yl + 46 - bump * 1.4} 1000 ${(yl + yr) / 2 + 44} T 1930 ${yr + 60} V 710 H -10 Z" fill="${T[t].near}"/>`;
  const daisy = (x, y, s = 1, c = '#FFFFFF') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M 0 0 V 26" stroke="#4E9A3A" stroke-width="5" stroke-linecap="round"/>` + [0, 72, 144, 216, 288].map(a => `<circle cx="${Math.sin(a * Math.PI / 180) * 10}" cy="${-Math.cos(a * Math.PI / 180) * 10}" r="8" fill="${c}"/>`).join('') + '<circle r="7" fill="#F2B630"/></g>';
  const daisies = (list) => list.map(a => daisy(...a)).join('');
  const leafFall = (list) => list.map(([x, y, s, a]) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M -24 0 Q 0 -22 26 0 Q 0 22 -24 0 Z" fill="#6DB650" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`).join('');

  // ---------- the big tree: (x, base) = foot of the trunk; the ball sticks in the leaves at the end of the branch ----------
  const ballAt = (x, base, s = 1) => ({ x: x - 315 * s, y: base - 380 * s, r: 42 * s });
  // the same, but asked the other way round: put the ball at (bx, by)
  const treeFor = (bx, by, s) => [bx + 315 * s, by + 380 * s, s];
  function bigTree([x, base, s = 1], t = 'noon', { ball = true, shake = false, twig = 0 } = {}) {
    const wood = '#B7793F', leaf = LEAF[t], hi = LEAF2[t], bx = -315, by = -380 + twig;
    const blob = (list) => list.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r + 7}" fill="${INK}"/>`).join('') + list.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r - 1}" fill="${leaf}"/>`).join('');
    const shine = (list) => list.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${hi}" opacity=".6"/>`).join('');
    const d = `M -10 -280 Q -150 -310 ${bx - 10} ${by + 60}`;
    return `<g transform="translate(${x} ${base}) scale(${s})">` +
      `<path d="M -64 4 Q -38 -10 -36 -60 L -30 -330 L 30 -330 L 36 -60 Q 38 -10 64 4 Z" fill="${wood}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M -12 -70 q 6 -60 0 -110 M 14 -40 q -4 -50 2 -90" fill="none" stroke="#8F5A2B" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${wood}" stroke-width="26" stroke-linecap="round"/>` +
      blob([[0, -370, 140], [-130, -315, 88], [140, -325, 95], [70, -470, 95], [-70, -462, 90]]) + shine([[-60, -480, 52], [70, -490, 50], [-20, -400, 40]]) +
      blob([[bx - 40, by + 20, 62], [bx + 50, by + 10, 58], [bx + 8, by + 34, 50]]) + shine([[bx - 48, by + 8, 34], [bx + 58, by - 6, 30]]) +
      (ball ? S.ball(bx, by, 42) : '') + (shake ? S.shake(bx, by + 20, 118) : '') + '</g>';
  }

  // ---------- {挖}'s long arm ----------
  const BUCKET = `<path d="M 486 190 Q 556 196 548 254 Q 536 292 488 286 L 462 264 Z" fill="#9A958E" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M 466 262 L 440 252 L 470 274 Z M 474 276 L 448 272 L 480 284 Z" fill="#D5D3CF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  const limb = (d, w) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w * 1.47}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${Family.heroColor().body}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hub = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F2C230" stroke="${INK}" stroke-width="${r * 0.55}"/>` + [0, 120, 240].map(a => { const t = (a - 90) * Math.PI / 180; return `<circle cx="${x + Math.cos(t) * r * 0.45}" cy="${y + Math.sin(t) * r * 0.45}" r="${r * 0.14}" fill="${INK}"/>`; }).join('');
  // only the arm and the bucket, s times bigger: from -> elbow -> wrist (scene points)
  const hand = (from, elbow, wrist, s, rot, ball = false) => limb(`M ${from} L ${elbow} L ${wrist}`, 30 * s) + hub(elbow[0], elbow[1], 11 * s) +
    `<g transform="translate(${wrist}) scale(${s}) rotate(${rot}) translate(-497 -204)">${ball ? S.ball(448, 228, 44) : ''}${BUCKET}</g>` + hub(wrist[0], wrist[1], 10 * s);
  // S.digger, with the ball lying in its bucket
  const withBall = (d) => d.svg.replace(/(rotate\(\S+ 497 204\)">)/, `$1${S.ball(448, 228, 44)}`);
  // S.digger whose wrist is at a scene point (wx, wy); elbow stays in the car's own 600 x 340 canvas
  const reach = (o, elbow, [wx, wy], rot) => { const k = o.w / 600; return S.digger(o, { elbow, wrist: [(wx - o.cx + o.w / 2) / k, 330 - (o.base - wy) / k], rot }); };
  // where a point of a tilted car is
  const pt = (o, x, y) => { const k = o.w / 600, a = (o.rot || 0) * Math.PI / 180, dx = ((o.flip ? 600 - x : x) - 300) * k, dy = (y - 330) * k; return { x: o.cx + dx * Math.cos(a) - dy * Math.sin(a), y: o.base + dx * Math.sin(a) + dy * Math.cos(a) }; };
  const dots = (d, w = 9) => `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${w * 2}" stroke-linecap="round" stroke-dasharray="1 ${w * 3.4}"/><path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="1 ${w * 3.4}"/>`;
  // light bursting out from a point
  const rays = (x, y, c = '#FFFFFF', o = 0.4) => Array.from({ length: 14 }, (_, i) => { const a = i * Math.PI / 7 + 0.1, b = a + 0.2; return `<path d="M ${x} ${y} L ${x + Math.cos(a) * 1900} ${y + Math.sin(a) * 1900} L ${x + Math.cos(b) * 1900} ${y + Math.sin(b) * 1900} Z" fill="${c}" opacity="${o}"/>`; }).join('');
  const ring = (x, y, r, n = 5, a0 = -160, a1 = -20) => Array.from({ length: n }, (_, i) => { const a = (a0 + (a1 - a0) * i / (n - 1)) * Math.PI / 180; return `<path d="M ${x + Math.cos(a) * r} ${y + Math.sin(a) * r} L ${x + Math.cos(a) * r * 1.5} ${y + Math.sin(a) * r * 1.5}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`; }).join('');

  const book = {
    title: '长长的手', word: '手', cars: ['wajueji', 'kache'],
    sub: '{挖}和{卡}的故事　新词：手',
    cover: {
      label: '海边的山坡上，{挖:车}在大树下伸长了手臂，铲斗正好碰到卡在树枝上的皮球；{卡:车}在树下抬头看着。',
      scene: (() => {
        const tr = treeFor(1130, 170, 1.45), b = ballAt(...tr), o = { cx: 560, base: 668, w: 880 }, k = o.w / 600;
        return coast('noon', 380, { sunAt: [230, 130], r: 66 }) + S.puff(560, 90, 0.9) + boat(150, 420, 1) + boat(420, 400, 0.7) + lawn('noon', 520, 500) +
          bigTree([tr[0], 640, tr[2]], 'noon', { twig: (tr[1] - 640) / tr[2] }) + S.shadow(420, 672, 520) + reach(o, [500, -60], [b.x + 24 * k + 6, b.y + 49 * k + 30], 90).svg +
          S.shadow(1290, 676, 330) + A('kache', { cx: 1280, base: 672, w: 420, flip: true }) + daisies([[60, 640, 1.2], [1000, 660, 1], [1850, 600, 1.3, '#F7B7C5']]);
      })(),
      note: '陪读提示：指一指挖掘机的“手”在哪里——就是那只长长的手臂。'
    },
    pages: [
      { // 1 远景
        lines: ['{卡}在草地上', '玩皮球。'],
        label: '早上，海边的大草坡上有一棵大树。{卡:车}小小的，用车头顶着一个红白皮球玩。',
        scene: coast('morning', 300, { sunAt: [300, 130] }) + S.puff(760, 90, 0.8, 'morning') + S.puff(1080, 150, 0.5, 'morning') + lighthouse(1790, 330, 1.05) + boat(620, 330, 0.8) + boat(880, 345, 0.55) +
          lawn('morning', 400, 380) + `<path d="M -10 690 Q 300 560 700 640 T 1500 640 T 1930 600 V 710 H -10 Z" fill="#7DB75E"/>` + bigTree([1420, 560, 1.05], 'morning', { ball: false }) + S.shadow(480, 582, 300) + S.shadow(735, 582, 80) +
          A('kache', { cx: 480, base: 580, w: 340 }) + S.ball(735, 542, 38) + S.motion(690, 500, 0, 2, 50) + S.tuft(1010, 600, 1.4) + S.tuft(1060, 606, 1.1) + S.tuft(1150, 616, 1.4) + daisies([[220, 540, 1], [900, 520, 0.8, '#F7B7C5'], [1650, 590, 1], [1750, 560, 0.8]]),
        note: '小卡车在玩什么？'
      },
      { // 2 高高的树枝上
        lines: ['咚！球飞上了树，', '卡在树枝上了。'],
        label: '镜头来到高高的树枝上：皮球飞上来，一下子卡在树叶中间，叶子掉下来。{卡:车}在下面很小很小，吓了一跳。',
        scene: (() => {
          const tr = treeFor(1130, 290, 2.3);
          return coast('morning', 470, { sunAt: [210, 130], r: 66 }) + S.puff(560, 120, 0.9, 'morning') + boat(80, 505, 0.6) + lawn('morning', 560, 590, 14) + bigTree(tr, 'morning', { shake: true }) +
            dots('M 520 590 Q 620 200 980 240', 10) + S.shadow(350, 652, 210) + A('kache', { cx: 350, base: 650, w: 280, expr: 'surprised' }) + S.sfx('咚！', 690, 190, 150, -8) +
            leafFall([[900, 560, 1.4, 30], [1090, 640, 1.2, -40], [760, 470, 1.1, 70], [1290, 610, 1.3, 10]]);
        })(),
        note: '球去哪儿了？指一指。'
      },
      { // 3 够呀够
        lines: ['{卡}够呀够，', '够不着。'],
        label: '{卡:车}把前轮爬到一块大石头上，抬起车头去够皮球。可是皮球还是太高了，中间差得好远。',
        scene: (() => {
          const g = 650, o = { cx: 800, base: g - 42, w: 700, rot: -16, expr: 'worried' }, b = pt(o, 377, 70), f = pt(o, 404, 330);
          return coast('morning', 400, { sunAt: [270, 120], r: 64 }) + lighthouse(420, 425, 0.8) + lawn('morning', 500, 520) + bigTree(treeFor(1010, 90, 1.75), 'morning') +
            S.shadow(800, g + 4, 620) + S.rock(f.x + 6, g + 6, 1.24) + A('kache', o) + dots(`M ${b.x + 14} ${b.y - 26} L 985 218`, 8) + S.sweat(b.x - 130, b.y + 10, 2.4) + S.sweat(b.x + 190, b.y + 70, 2) +
            ring(b.x, b.y, 38, 3, -150, -90) + S.tuft(200, 660, 1.6) + daisies([[90, 620, 1.2], [1840, 640, 1.3, '#F7B7C5']]);
        })(),
        note: '球高不高？小卡车够得着吗？'
      },
      { // 4 特写：难过
        lines: ['{卡}没有手，', '也没有长手臂。'],
        label: '大大的{卡:车}很难过，掉了眼泪。{卡}想：要是有一只长长的手臂就好了（想的泡泡里是一只长手臂，够到了皮球）。',
        scene: (() => {
          const x = 440, y = 240;
          return coast('morning', 430, { sunAt: null }) + lawn('morning', 520, 560) + S.shadow(1310, 694, 1060) + A('kache', { cx: 1310, base: 700, w: 1160, flip: true, expr: 'sad' }) +
            [[800, 470, 20], [850, 540, 12]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#FFFFFF" stroke="${INK}" stroke-width="8"/>`).join('') +
            `<path d="M 130 330 Q 20 250 130 160 Q 160 40 330 70 Q 450 0 580 70 Q 740 50 770 180 Q 870 290 760 370 Q 710 470 560 430 Q 420 490 300 430 Q 150 450 130 330 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>` +
            hand([220, 390], [350, 160], [600, 270], 1.5, 90) + S.ball(564, 196, 58);
        })(),
        note: '小卡车有手吗？谁有长长的手臂？'
      },
      { // 5 从高处看：{挖}从左边的小路来
        lines: ['叮铃铃，叮铃铃！', '{挖}开来了。'],
        label: '从高处看：{卡:车}在树下大声摇铃铛。远远的小路上，{挖:车}从左边开过来了。',
        scene: (() => {
          const o = { cx: 1190, base: 612, w: 460, flip: true }, b = pt(o, 377, 82);
          return coast('noon', 70, { sunAt: null }) + boat(260, 115, 0.6) + boat(1500, 100, 0.5) + lighthouse(860, 128, 0.55) + lawn('noon', 170, 150) +
            `<path d="M -10 270 Q 330 300 560 390 Q 900 500 860 710 H 1330 Q 1130 420 620 310 Q 300 230 -10 220 Z" fill="#EAD3A0"/>` +
            [[90, 200, 0.9], [220, 190, 0.7], [700, 220, 0.8], [830, 215, 0.6]].map(([x, y, s]) => S.farTree(x, y, s)).join('') + bigTree([1690, 660, 1.35], 'noon') +
            S.shadow(360, 372, 200) + A('wajueji', { cx: 410, base: 368, w: 340 }) + S.dust(240, 356, 0.8) + S.motion(230, 280, 6, 3, 70) + S.shadow(1190, 616, 400) + A('kache', o) + ring(b.x, b.y, 34, 5, -170, -10) +
            S.sfx('叮铃铃！', 880, 400, 116, -6) + daisies([[120, 560, 1.4], [260, 640, 1.2, '#F7B7C5'], [560, 600, 1.3]]);
        })(),
        note: '谁来了？'
      },
      { // 6 特写：长长的手
        lines: ['{挖}说：', '“我有长长的手！”'],
        label: '大大的{挖:车}举起长长的手臂给{卡:车}看，手臂从画面这边伸到那边。{卡}在树下很惊讶，皮球还在上面。',
        scene: (() => {
          const o = { cx: 500, base: 742, w: 1180 };
          return coast('noon', 430, { sunAt: [130, 110], r: 62 }) + boat(1130, 470, 0.9) + boat(960, 455, 0.6) + lawn('noon', 540, 560) + bigTree(treeFor(1700, 120, 1.35), 'noon') + S.shadow(330, 698, 700) +
            S.digger(o, { elbow: [520, 36], wrist: [682, 176], rot: 20 }).svg + S.shadow(1640, 654, 380) + A('kache', { cx: 1640, base: 650, w: 440, flip: true, expr: 'surprised' }) +
            daisies([[1150, 640, 1.4], [1300, 670, 1.2, '#F7B7C5']]);
        })(),
        note: '指一指：挖掘机的手在哪里？'
      },
      { // 7 三格：越伸越高
        lines: ['{挖}伸出手，', '伸呀伸，伸呀伸。'],
        label: '三格画：{挖:车}的手臂伸出来，伸高一点，再伸高一点，离树上的皮球越来越近。',
        scene: S.panels([[[470, 120], [590, 210], 60], [[470, 50], [600, 110], 75], [[480, -90], [612, 0], 90]].map(([elbow, wrist, rot], i) => (w, h) => {
          const g = 560, col = [['#CDEBF5', '#A5D585', '#84C95A'], ['#BDE3F3', '#A5D585', '#84C95A'], ['#A8DAF0', '#A5D585', '#84C95A']][i];
          return `<rect width="${w}" height="${h}" fill="${col[0]}"/><rect y="440" width="${w}" height="300" fill="${SEA.noon}"/>` + boat(90 + i * 190, 470, 0.6) + S.puff(130 + i * 60, 90 + i * 20, 0.7) +
            `<path d="M 0 ${g - 50} Q ${w / 2} ${g - 90} ${w} ${g - 40} V ${h} H 0 Z" fill="${col[1]}"/><path d="M 0 ${g - 12} Q ${w / 2} ${g - 40} ${w} ${g - 10} V ${h} H 0 Z" fill="${col[2]}"/>` + bigTree(treeFor(500, 110, 1.15), 'noon') +
            S.shadow(170, g + 22, 260) + S.digger({ cx: 262, base: g + 20, w: 480}, { elbow, wrist, rot }).svg + S.sfx('伸！', 140 + i * 10, 220 - i * 20, 74 + i * 16, -8);
        })),
        note: '一起学：伸呀伸，伸呀伸！'
      },
      { // 8 大特写：一点点
        lines: ['手够到了树枝，', '还差一点点。'],
        label: '大特写：铲斗已经伸进树叶里了，离皮球只差一点点。下面的{卡:车}好着急。',
        scene: (() => {
          const tr = treeFor(1180, 190, 2.7);
          return coast('noon', 560, { sunAt: [130, 100], r: 56 }) + S.puff(330, 480, 1) + lawn('noon', 640, 650, 10) + bigTree(tr, 'noon') +
            hand([-60, 900], [380, 180], [1130, 560], 2.5, 90) +
            `<path d="M 1072 326 V 424 M 1050 348 L 1072 326 L 1094 348 M 1050 402 L 1072 424 L 1094 402" fill="none" stroke="#FFFFFF" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="M 1072 326 V 424 M 1050 348 L 1072 326 L 1094 348 M 1050 402 L 1072 424 L 1094 402" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` +
            S.shadow(1620, 694, 350) + A('kache', { cx: 1620, base: 690, w: 400, flip: true, expr: 'worried' }) + S.sweat(1490, 470, 2.2);
        })(),
        note: '还差多少？用两根手指比一比“一点点”。'
      },
      { // 9 够到了！
        lines: ['手再伸长一点，', '够到了！'],
        label: '够到了！{挖:车}的手臂伸得高高的，铲斗碰到了皮球，像在发光。{卡:车}在下面高兴得跳起来。',
        scene: (() => {
          const tr = treeFor(1120, 185, 1.5), b = ballAt(...tr), o = { cx: 540, base: 690, w: 900 }, k = 1.5;
          return `<rect width="1920" height="700" fill="#FFD34E"/>` + rays(b.x, b.y, '#FFF0B8', 0.75) + `<circle cx="${b.x}" cy="${b.y}" r="250" fill="#FFF6D8" opacity=".85"/><path d="M -10 640 Q 480 580 960 620 T 1930 610 V 710 H -10 Z" fill="#84C95A"/>` +
            bigTree([tr[0], 660, 1.5], 'noon', { twig: (tr[1] - 660) / 1.5 }) + S.shadow(390, 692, 560) + reach(o, [500, -70], [b.x + 24 * k, b.y + 49 * k + 22], 90).svg + ring(b.x, b.y, 96, 3, -120, -50) +
            S.shadow(1360, 690, 300) + A('kache', { cx: 1330, base: 648, w: 430, flip: true, rot: 8 }) + S.sfx('够到了！', 480, 130, 130, -6);
        })(),
        note: '够到了吗？拍拍手！'
      },
      { // 10 特写：球在铲斗里
        lines: ['{挖}的手轻轻一勾，', '球掉进了铲斗里。'],
        label: '特写：{挖:车}笑着看自己的铲斗，皮球掉在铲斗里了。树枝弹了回去，叶子飘下来。',
        scene: (() => {
          const o = { cx: 540, base: 800, w: 1320 };
          return coast('noon', 470, { sunAt: null }) + S.puff(900, 90, 0.9) + lighthouse(1560, 500, 0.95) + lawn('noon', 580, 560) + bigTree(treeFor(1500, -10, 1.7), 'noon', { ball: false, shake: true }) +
            withBall(S.digger(o, { elbow: [470, 40], wrist: [610, 130], rot: 90 })) + `<path d="M 1290 90 Q 1150 80 1130 130" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-dasharray="1 30"/>` +
            leafFall([[1380, 330, 1.5, 20], [1500, 450, 1.3, -50], [1340, 520, 1.2, 60]]);
        })(),
        note: '球现在在哪里？（在铲斗里）'
      },
      { // 11 远景：放下来
        lines: ['{挖}的手放下来，', '球还给{卡}。'],
        label: '远景：大树下面，{挖:车}把长手臂慢慢放下来，铲斗里的皮球送到{卡:车}面前。虚线是皮球下来的路。',
        scene: (() => {
          const g = 612, o = { cx: 600, base: g, w: 430 };
          return coast('noon', 330, { sunAt: [1700, 110], r: 56 }) + S.puff(260, 110, 1) + S.puff(1500, 180, 0.6) + lighthouse(180, 360, 1) + boat(480, 380, 0.7) + boat(1720, 365, 0.8) + lawn('noon', 440, 470) +
            bigTree([1420, 580, 1.2], 'noon', { ball: false }) + S.shadow(520, g + 2, 260) + S.shadow(1010, g + 2, 300) + A('kache', { cx: 1040, base: g, w: 340, flip: true }) + withBall(S.digger(o, { elbow: [510, 60], wrist: [660, 210], rot: 90 })) +
            dots('M 1000 240 Q 850 280 838 420', 7) + daisies([[330, 640, 1.1], [1240, 660, 1, '#F7B7C5'], [1700, 620, 1.1], [1800, 650, 1]]);
        })(),
        note: '小卡车拿到球了吗？'
      },
      { // 12 特写：跳起来
        lines: ['叮铃铃，叮铃铃！', '{卡}好开心。'],
        label: '{卡:车}高兴得四个轮子都离开了地，铃铛摇得响响的，皮球在前面蹦，头上有小红心。{挖:车}在后面笑。',
        scene: (() => {
          const o = { cx: 1210, base: 610, w: 1000, flip: true, rot: 7 }, b = pt(o, 377, 82);
          return coast('noon', 390, { sunAt: null }) + S.puff(330, 100, 0.8) + boat(1830, 430, 0.9) + lawn('noon', 480, 500) + S.shadow(1210, 680, 720) + S.shadow(270, 582, 300) + A('wajueji', { cx: 350, base: 580, w: 520 }) +
            A('kache', o) + S.shadow(700, 676, 120) + S.ball(700, 560, 74) + `<path d="M 640 664 q 60 16 120 0" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>` + ring(b.x, b.y, 58, 5, -190, -10) +
            S.sfx('叮铃铃！', 1460, 142, 126, 6) + S.heart(800, 130, 1.7) + S.heart(690, 210, 1.1) + S.heart(1780, 220, 1.3);
        })(),
        note: '小卡车开心的时候会做什么？'
      },
      { // 13 傍晚，大太阳
        lines: ['{挖}说：“我的手，', '也是你的手！”'],
        label: '傍晚，大大的太阳落到海边。{挖:车}用长手臂轻轻拍拍{卡:车}的车顶，两个靠在一起笑。皮球在它们中间。',
        scene: (() => {
          const g = 668, ka = { cx: 1410, base: g, w: 640, flip: true };
          return coast('dusk', 440, { sunAt: [1130, 330], r: 190 }) + boat(180, 480, 1, '#E7C6C0') + lawn('dusk', 590, 590, 20) + S.shadow(420, g + 4, 500) + S.shadow(1410, g + 4, 560) +
            reach({ cx: 580, base: g, w: 860 }, [560, 10], [1258, 322], 0).svg + A('kache', ka) + S.shadow(960, g + 4, 110) + S.ball(960, g - 52, 54) + S.heart(1080, 170, 1.9) + S.heart(1190, 110, 1.1);
        })(),
        note: '你会用手帮谁的忙？'
      },
      { // 14 远景：抛和顶
        lines: ['{挖}的手一抛，', '{卡}一顶，真好玩！'],
        label: '天快黑了，灯塔亮了。小小的{挖:车}用铲斗把皮球抛得好高，{卡:车}抬起车头去顶，皮球在两个中间飞来飞去。',
        scene: (() => {
          const g = 560, o = { cx: 620, base: g, w: 430 }, d = S.digger(o, { elbow: [450, 10], wrist: [580, 20], rot: 70 }), ka = { cx: 1300, base: g - 26, w: 380, flip: true, rot: 14 }, f = pt(ka, 488, 150);
          return coast('dusk', 400, { sunAt: [1010, 372], r: 100 }) + lighthouse(330, 430, 1.25, true) + S.stars([[700, 70, 0.8], [1240, 60, 0.7], [180, 110, 0.7], [1760, 120, 0.8]]) + lawn('dusk', 480, 520, 40) +
            bigTree([1810, 600, 0.95], 'dusk', { ball: false }) + S.shadow(540, g + 4, 260) + S.shadow(1300, g + 6, 320) + d.svg + A('kache', ka) +
            dots(`M ${d.mouth.x} ${d.mouth.y - 20} Q 860 90 960 110 Q 1110 130 ${f.x - 6} ${f.y - 40}`, 8) + S.ball(975, 112, 50) + S.motion(f.x - 40, f.y - 30, 60, 2, 34) + S.tuft(860, 640, 1.5, '#5F7F3A') + S.tuft(1010, 656, 1.5, '#5F7F3A');
        })(),
        note: '我们也来抛球玩吧！'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“手”？',
      note: '答案：正文里一共 11 个“手”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${hand([60, 560], [250, 220], [440, 330], 1.6, 90, true)}
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'shou' }, book));
})();

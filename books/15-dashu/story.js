/* 《大树》 可定制书架 10 · 新词：大树  (docs/十个新故事.md)
   用到的车：挖掘机、小卡车、火车、警车、校车、消防车 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320', WATER = '#7FC4EE';
  const NIGHT = '#263A5C', NIGHT_GRASS = '#4A7A44';
  const day = (extra = '') => S.sky() + S.sun(1780, 100, 56) + S.cloud(380, 110, 1) + S.cloud(1300, 80, 0.8) + S.flat(G) + extra;
  const night = (extra = '') => S.sky(NIGHT) + S.moon(1700, 120, 54) +
    S.stars([[160, 80], [520, 60, 0.8], [1240, 70, 0.7], [1480, 150, 0.9], [1860, 260, 0.7]]) + S.flat(G, NIGHT_GRASS) + extra;
  // put a character in and remember its options so S.at can find its points
  const put = (key, o) => ({ o, svg: A(key, Object.assign({ base: G }, o)), at: (p) => S.at(key, Object.assign({ base: G }, o), p) });

  // ---------- the big tree ----------
  // x = middle of the trunk, base = ground, s = size. Options:
  //   night (dark colours), sway (crown leans, degrees), broken (the right branch is gone, a stub is left),
  //   bandage (white bandage round the stub), spring (fresh light leaves and blossoms)
  const CROWN = [[0, -440, 170], [-160, -370, 125], [150, -380, 125], [-90, -510, 110], [100, -505, 110], [-215, -290, 82], [-40, -320, 120], [90, -330, 110]];
  function bigTree(x, base, s = 1, { night = false, sway = 0, broken = false, bandage = false, spring = false } = {}) {
    const leaf = night ? '#2E5446' : spring ? '#5DB548' : '#4E9A3A';
    const wood = night ? '#5C4433' : '#B7793F';
    const P = (dx, dy) => `${x + dx * s} ${base + dy * s}`;
    const blob = (list, fill) =>
      list.map(([dx, dy, r]) => `<circle cx="${x + dx * s}" cy="${base + dy * s}" r="${r * s + 7}" fill="${INK}"/>`).join('') +
      list.map(([dx, dy, r]) => `<circle cx="${x + dx * s}" cy="${base + dy * s}" r="${r * s - 1}" fill="${fill}"/>`).join('');
    const trunk = `<path d="M ${P(-58, 4)} Q ${P(-38, -10)} ${P(-36, -60)} L ${P(-30, -290)} L ${P(30, -290)} L ${P(36, -60)} Q ${P(38, -10)} ${P(58, 4)} Z" fill="${wood}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      `<path d="M ${P(-8, -60)} q ${6 * s} ${-30 * s} 0 ${-60 * s} M ${P(12, -170)} q ${-6 * s} ${-24 * s} 0 ${-50 * s}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
    // the side branch to the right (the one the wind breaks)
    const limb = (d, w) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w * s + 14}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${wood}" stroke-width="${w * s}" stroke-linecap="round"/>`;
    const side = broken
      ? limb(`M ${P(10, -205)} L ${P(78, -236)}`, 30) +
        `<path d="M ${P(70, -258)} L ${P(86, -244)} L ${P(76, -236)} L ${P(92, -226)} L ${P(78, -214)}" fill="#F2D9A8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
      : limb(`M ${P(10, -205)} Q ${P(140, -250)} ${P(250, -300)}`, 30);
    const sideLeaves = broken ? '' : blob([[265, -320, 80], [195, -290, 58]], leaf);
    const crown = blob(CROWN, leaf) +
      (spring ? [[-60, -460], [70, -430], [-170, -360], [160, -380], [0, -350], [-120, -500], [120, -510], [-220, -290], [40, -540]].map(([dx, dy], i) =>
        i % 2 ? `<circle cx="${x + dx * s}" cy="${base + dy * s}" r="${15 * s}" fill="#F7A8B8" stroke="${INK}" stroke-width="4"/><circle cx="${x + dx * s}" cy="${base + dy * s}" r="${5 * s}" fill="#F2C230"/>`
          : `<ellipse cx="${x + dx * s}" cy="${base + dy * s}" rx="${20 * s}" ry="${10 * s}" fill="#B5E07A" stroke="${INK}" stroke-width="4" transform="rotate(-30 ${x + dx * s} ${base + dy * s})"/>`).join('')
        : `<path d="M ${P(-60, -500)} q ${30 * s} ${-26 * s} ${60 * s} 0 M ${P(60, -420)} q ${30 * s} ${-26 * s} ${60 * s} 0 M ${P(-180, -370)} q ${26 * s} ${-22 * s} ${52 * s} 0" fill="none" stroke="${night ? '#3F6E5C' : '#6DB650'}" stroke-width="${8 * s}" stroke-linecap="round"/>`);
    const wrap = bandage
      ? `<g transform="rotate(-18 ${x + 40 * s} ${base - 222 * s})"><rect x="${x - 36 * s}" y="${base - 248 * s}" width="${130 * s}" height="${48 * s}" rx="${8 * s}" fill="#FFFFFF" stroke="${INK}" stroke-width="6"/>` +
        `<path d="M ${x - 6 * s} ${base - 248 * s} v ${48 * s} M ${x + 30 * s} ${base - 248 * s} v ${48 * s} M ${x + 64 * s} ${base - 248 * s} v ${48 * s}" stroke="#D5D3CF" stroke-width="5"/></g>` +
        `<rect x="${x - 36 * s}" y="${base - 196 * s}" width="${72 * s}" height="${34 * s}" rx="${6 * s}" fill="#FFFFFF" stroke="${INK}" stroke-width="6"/>` + `<path d="M ${x - 10 * s} ${base - 196 * s} v ${34 * s} M ${x + 14 * s} ${base - 196 * s} v ${34 * s}" stroke="#D5D3CF" stroke-width="5"/>`
      : '';
    const sprout = spring && broken
      ? `<path d="M ${P(84, -240)} q ${20 * s} ${-30 * s} ${50 * s} ${-40 * s}" fill="none" stroke="${INK}" stroke-width="${10 * s}" stroke-linecap="round"/>` +
        `<ellipse cx="${x + 140 * s}" cy="${base - 284 * s}" rx="${22 * s}" ry="${11 * s}" fill="#B5E07A" stroke="${INK}" stroke-width="4" transform="rotate(-30 ${x + 140 * s} ${base - 284 * s})"/>`
      : '';
    const top = `<g transform="rotate(${sway} ${x} ${base - 260 * s})"><g transform="translate(0 ${40 * s})">${crown}</g>${side}${sideLeaves}</g>`;
    return trunk + top + wrap + sprout;
  }
  // cool shade under the tree
  const shade = (x, rx = 320) => `<ellipse cx="${x}" cy="${G + 26}" rx="${rx}" ry="26" fill="#6FB24A"/>`;
  // a broken branch from p0 (the broken end) to p1 (the leafy end)
  function branch(p0, p1, s = 1, night = false) {
    const wood = night ? '#5C4433' : '#B7793F', leaf = night ? '#2E5446' : '#4E9A3A';
    const dx = p1.x - p0.x, dy = p1.y - p0.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    const nx = uy, ny = -ux; // the "up" side when p1 is to the right
    const up = ny < 0 ? 1 : -1;
    const at = (t, o) => ({ x: p0.x + dx * t + nx * o * up, y: p0.y + dy * t + ny * o * up });
    const limb = (a, b, w) => `<path d="M ${a.x} ${a.y} L ${b.x} ${b.y}" fill="none" stroke="${INK}" stroke-width="${w * s + 14}" stroke-linecap="round"/><path d="M ${a.x} ${a.y} L ${b.x} ${b.y}" fill="none" stroke="${wood}" stroke-width="${w * s}" stroke-linecap="round"/>`;
    const tw1 = at(0.55, 0), tw1e = at(0.72, 70 * s), tw2 = at(0.35, 0), tw2e = at(0.42, 60 * s);
    const clumps = [[1.0, 24, 62], [0.82, 56, 52], [0.7, 84, 40], [0.93, 70, 46], [0.6, 40, 30]].map(([t, o, r]) => { const c = at(t, o * s); return [c.x, c.y, r * s]; });
    const blob = clumps.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r + 7}" fill="${INK}"/>`).join('') +
      clumps.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r - 1}" fill="${leaf}"/>`).join('');
    return limb(p0, p1, 32) + limb(tw1, tw1e, 14) + limb(tw2, tw2e, 12) + blob +
      `<ellipse cx="${p0.x}" cy="${p0.y}" rx="${10 * s}" ry="${17 * s}" fill="#F2D9A8" stroke="${INK}" stroke-width="5" transform="rotate(${Math.atan2(dy, dx) * 180 / Math.PI} ${p0.x} ${p0.y})"/>`;
  }
  // a wavy gust of wind
  const wind = (x, y, len = 220, color = '#E8F1FA') =>
    `<path d="M ${x} ${y} q ${len * 0.25} ${-22} ${len * 0.5} 0 t ${len * 0.5} 0 q ${30} ${-6} ${22} ${-30} q ${-10} ${-16} ${-26} ${-2}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
  const leafBit = (x, y, rot = 0, color = '#3F8F4A') =>
    `<ellipse cx="${x}" cy="${y}" rx="22" ry="11" fill="${color}" stroke="${INK}" stroke-width="5" transform="rotate(${rot} ${x} ${y})"/>`;
  // {校}家 with a lit window at night
  const houseAt = (x, s, lit = false) => S.house(x, G, s) +
    (lit ? `<rect x="${x - 110 * s}" y="${G - 150 * s}" width="${70 * s}" height="${60 * s}" rx="${6 * s}" fill="#FFE27A" stroke="${INK}" stroke-width="7"/>` : '');
  // the hose water arc from p to q
  const spray = (p, q, lift = 120, w = 24) => {
    const d = `M ${p.x} ${p.y} Q ${(p.x + q.x) / 2} ${Math.min(p.y, q.y) - lift} ${q.x} ${q.y}`;
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 14}" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="${WATER}" stroke-width="${w}" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${w * 0.25}" stroke-linecap="round" stroke-dasharray="26 44"/>` +
      `<circle cx="${p.x}" cy="${p.y}" r="${w * 0.55}" fill="#9A958E" stroke="${INK}" stroke-width="5"/>`;
  };
  const rope = (a, b) => {
    const d = `M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${Math.max(a.y, b.y) + 30} ${b.x} ${b.y}`;
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#E2B66E" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 8"/>`;
  };
  // a picnic blanket lying on the grass in front, with food
  const picnic = (cx, y) =>
    `<path d="M ${cx - 300} ${y + 90} L ${cx - 230} ${y} H ${cx + 230} L ${cx + 300} ${y + 90} Z" fill="#E0352B" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    [-1, 0, 1].map(i => `<path d="M ${cx + i * 150 - 40} ${y} L ${cx + i * 190 - 50} ${y + 90} H ${cx + i * 190 + 50} L ${cx + i * 150 + 40} ${y} Z" fill="#FFFFFF" opacity=".85"/>`).join('') +
    `<path d="M ${cx - 300} ${y + 90} L ${cx - 230} ${y} H ${cx + 230} L ${cx + 300} ${y + 90} Z" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    // a plate of apples
    `<ellipse cx="${cx - 140}" cy="${y + 46}" rx="70" ry="22" fill="#FFFFFF" stroke="${INK}" stroke-width="6"/>` +
    S.apple(cx - 170, y + 30, 18) + S.apple(cx - 120, y + 32, 18) + S.apple(cx - 145, y + 12, 17) +
    // watermelon slices
    [0, 1].map(i => { const x = cx + 10 + i * 70, yy = y + 56; return `<path d="M ${x - 34} ${yy - 20} A 34 34 0 0 0 ${x + 34} ${yy - 20} Z" fill="#F05A6E" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
      `<path d="M ${x - 30} ${yy - 6} A 30 30 0 0 0 ${x + 30} ${yy - 6}" fill="none" stroke="#3E9A4F" stroke-width="7"/>` +
      `<circle cx="${x - 10}" cy="${yy - 8}" r="3" fill="${INK}"/><circle cx="${x + 10}" cy="${yy - 8}" r="3" fill="${INK}"/>`; }).join('') +
    // a cup
    `<path d="M ${cx + 170} ${y + 20} h 44 l -6 46 h -32 Z" fill="#F2C230" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;

  const book = {
    id: 'dashu',
    title: '大树', word: '大树', cars: ['wajueji', 'kache', 'huoche', 'jingche', 'xiaoche', 'xiaofangche'], sub: '{挖}一家的故事　新词：大树',
    cover: {
      label: '{校}家门口有一棵大大的绿树，树干上绑着白色绷带，树上开着小花。{挖:车}和{卡:车}在树下开心地玩。',
      scene: day(houseAt(230, 0.85) + shade(980) + bigTree(980, G, 0.85, { broken: true, bandage: true, spring: true }) +
        A('wajueji', { cx: 690, base: G, w: 440 }) + A('kache', { cx: 1330, base: G, w: 370, flip: true }) +
        S.flowers(1600, 1860, G, 3, 0.8) + S.heart(1000, 140, 1)),
      note: '陪读提示：每次读到红色的“大树”，张开手臂做一棵大大的树。'
    },
    pages: [
      {
        lines: ['{校}家门口有一棵大树，', '大树下面凉凉的。'],
        label: '红屋顶的{校}家旁边有一棵很大的绿树，树下有一大片树荫，{校:车}停在树荫里，笑眯眯的。',
        scene: day(houseAt(260, 0.9) + shade(900, 380) + bigTree(840, G, 0.85) +
          A('xiaoche', { cx: 1060, base: G, w: 420 }) +
          S.flowers(1500, 1800, G, 3, 0.8)),
        note: '指一指：大树在哪里？{校}家在哪里？'
      },
      {
        lines: ['{挖}和{卡}最喜欢', '在大树下面玩。'],
        label: '大树下面，{挖}用铲斗推皮球，{卡}在对面开心地摇铃铛。',
        scene: (() => {
          const ll = put('kache', { cx: 1330, w: 400, flip: true });
          const b = ll.at('bell');
          return day(shade(960, 380) + bigTree(960, G, 0.85) + S.ball(1000, G - 46, 46) +
            A('wajueji', { cx: 600, base: G, w: 480 }) + ll.svg +
            S.sfx('叮铃铃！', b.x + 160, b.y - 40, 64, 8) + S.heart(1720, 230, 1));
        })(),
        note: '你喜欢在哪里玩？'
      },
      {
        lines: ['一天晚上，风很大，', '大树摇呀摇。'],
        label: '晚上，天黑黑的，大风呼呼地吹，大树被吹得歪向一边，树叶飞起来。{校}家的窗户亮着灯。',
        scene: night(houseAt(300, 0.9, true) + bigTree(1000, G, 0.85, { night: true, sway: 8 }) +
          S.shake(1040, 170, 300) +
          wind(560, 130, 260) + wind(1340, 330, 240) + wind(620, 330, 200) + wind(1500, 470, 200) +
          leafBit(1430, 240, 30, '#3F6E5C') + leafBit(1570, 330, -20, '#3F6E5C') + leafBit(1700, 420, 50, '#3F6E5C') +
          S.sfx('呼呼呼！', 1460, 220, 88, 6)),
        note: '学大风的声音：呼——呼——'
      },
      {
        lines: ['咔嚓！一根大树枝', '掉下来了！'],
        label: '晚上，大树右边的大树枝断了，正在往下掉，树上只剩一截断口。',
        scene: night(houseAt(300, 0.9, true) + bigTree(1000, G, 0.85, { night: true, broken: true }) +
          branch({ x: 1210, y: 400 }, { x: 1560, y: 520 }, 0.85, true) +
          S.motion(1330, 300, 20, 3, 100) + wind(500, 140, 220) + wind(1500, 160, 180) +
          S.sfx('咔嚓！', 1420, 220, 100, -6)),
        note: '找一找：树枝是从哪里断的？'
      },
      {
        lines: ['树枝挡住了路，', '{校}出不去了。'],
        label: '第二天早上，大树枝横躺在{校}家门口的路上。{校:车}停在树枝前面，很着急。',
        scene: day(S.road(-20, 1940, G) + houseAt(200, 0.8) + bigTree(720, G, 0.85, { broken: true }) +
          A('xiaoche', { cx: 640, base: G, w: 440, expr: 'worried' }) +
          branch({ x: 1060, y: G - 20 }, { x: 1560, y: G - 64 }) +
          S.sweat(840, 400, 1.4)),
        note: '{校}为什么出不去？'
      },
      {
        lines: ['{挖}说：“我来！”', '他用长手臂抬树枝。'],
        label: '{挖:车}开到树枝旁边，用铲斗把树枝的一头抬起来。{校}在后面看着。',
        scene: (() => {
          const an = put('wajueji', { cx: 1480, w: 540, flip: true });
          const b = an.at('bucket');
          return day(S.road(-20, 1940, G) + bigTree(400, G, 0.75, { broken: true }) +
            A('xiaoche', { cx: 300, base: G, w: 400, expr: 'worried' }) +
            branch({ x: b.x + 10, y: b.y - 34 }, { x: 760, y: G - 64 }) + an.svg +
            S.sfx('我来！', 1640, 220, 96, 6));
        })(),
        note: '{挖}用什么抬树枝？（长手臂和铲斗）'
      },
      {
        lines: ['树枝太重了，', '{火:全}来一起拉。'],
        label: '{挖}抬着树枝很吃力，流着汗。绿色的{火:车称}用绳子拴住树枝，往左边拉。',
        scene: (() => {
          const an = put('wajueji', { cx: 1400, w: 520, flip: true, expr: 'worried' });
          const gg = put('huoche', { cx: 330, w: 480, flip: true });
          const b = an.at('bucket'), p1 = { x: 820, y: G - 64 };
          return day(S.road(-20, 1940, G) + branch({ x: b.x + 10, y: b.y - 34 }, p1) + an.svg + gg.svg +
            rope(gg.at('back'), { x: p1.x + 60, y: p1.y - 6 }) +
            S.sweat(an.at('cab').x + 90, an.at('cab').y + 20, 1.4) +
            S.sfx('嘿哟！嘿哟！', 900, 220, 84, -4));
        })(),
        note: '一起喊：嘿哟！嘿哟！'
      },
      {
        lines: ['{消}用水管冲干净路，', '还给大树喝水。'],
        label: '路上的树枝搬走了。红色的{消:车}用水管把路冲干净，又把水喷到大树的树根上。',
        scene: (() => {
          const yy = put('xiaofangche', { cx: 1400, w: 520, flip: true });
          const p = yy.at('hoseOut');
          return day(S.road(-20, 1940, G) + bigTree(560, G, 0.85, { broken: true }) +
            S.puddle(380, 1120, G, 18) + yy.svg + spray(p, { x: 640, y: G - 20 }, 160) +
            S.drop(600, G - 70, 1, -30) + S.drop(700, G - 80, 1, 30) + S.drop(540, G - 40, 0.9, -50) +
            leafBit(900, G - 4, 10) + leafBit(1000, G - 6, -15) +
            S.sfx('哗啦啦！', 1000, 230, 90, -4));
        })(),
        note: '大树也要喝水吗？'
      },
      {
        lines: ['{火:全}认真地', '给大树绑好绷带。'],
        label: '{火:车称}把白色的绷带一圈一圈绑在大树断掉的地方，绷带的另一头还连着{火}。',
        scene: (() => {
          const gg = put('huoche', { cx: 1330, w: 540, flip: true });
          const f = gg.at('front');
          const tail = `M ${720 + 96 * 0.85} ${G - 216 * 0.85} Q 1000 ${G - 20} ${f.x} ${f.y - 20}`;
          return day(bigTree(720, G, 0.85, { broken: true, bandage: true }) +
            `<path d="${tail}" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="${tail}" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round"/>` +
            gg.svg + S.sfx('绑好啦！', 1460, 220, 84, 6));
        })(),
        note: '绷带绑在大树的哪里？'
      },
      {
        lines: ['{警:全}说：“大树受伤了，', '我们要照顾它。”'],
        label: '白色的{警:车称}在大树左边，对{挖}和{卡}说话。大树绑着绷带，{挖}和{卡}有点担心。',
        scene: day(bigTree(960, G, 0.85, { broken: true, bandage: true }) +
          A('jingche', { cx: 440, base: G, w: 460 }) +
          A('wajueji', { cx: 1420, base: G, w: 440, flip: true, expr: 'worried' }) +
          A('kache', { cx: 1760, base: G, w: 340, flip: true, expr: 'worried' }) +
          S.heart(1150, 300, 1)),
        note: '大树受伤了，我们可以怎么照顾它？'
      },
      {
        lines: ['春天到了，大树长出新叶子，', '又绿又密。'],
        label: '春天，大树长满了嫩绿的新叶子和粉色的小花，断口上冒出一根小新芽，地上开满了花。{挖}和{卡}抬头看。',
        scene: day(shade(960, 360) + bigTree(960, G, 0.88, { broken: true, bandage: true, spring: true }) +
          S.flowers(180, 420, G, 3, 0.8) + S.flowers(1500, 1880, G, 4, 0.8) +
          A('wajueji', { cx: 560, base: G, w: 420, expr: 'surprised' }) +
          A('kache', { cx: 1360, base: G, w: 350, flip: true, expr: 'surprised' })),
        note: '春天的大树是什么样子的？'
      },
      {
        lines: ['全家在大树下面，', '一起野餐。'],
        label: '春天的大树下面铺着红白格子的野餐布，上面有苹果、西瓜和杯子。{校}、{消}、{挖}、{卡}、{警:全}、{火:全}围在一起，都很开心。',
        scene: day(shade(960, 520) + bigTree(960, G, 0.82, { broken: true, bandage: true, spring: true }) +
          A('xiaoche', { cx: 200, base: G, w: 340 }) + A('xiaofangche', { cx: 510, base: G, w: 340 }) + A('wajueji', { cx: 810, base: G, w: 320 }) +
          A('kache', { cx: 1100, base: G, w: 270, flip: true }) + A('jingche', { cx: 1400, base: G, w: 300, flip: true }) +
          A('huoche', { cx: 1720, base: G, w: 360, flip: true }) +
          picnic(960, 590) + S.heart(960, 120, 1)),
        note: '数一数：大树下面有几个人？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“大树”？',
      note: '答案：正文里一共 10 个“大树”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${bigTree(300, 590, 0.86, { spring: true })}
        <path d="M 30 590 H 590" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
      </svg>`
    }
  };
  Book.define(book);
})();

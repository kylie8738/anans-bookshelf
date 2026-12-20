/* 《小狗去哪儿了？》 可定制书架 21 · 新词：小狗  (故事单: 故事单.md)
   用到的车：挖掘机、警车
   小狗追蝴蝶跑远了。{警}说“别着急”，大家顺着地上的脚印找，小狗在沟那边过不来，{挖}伸出长手臂把小狗接回来。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320';
  const TAN = '#E2A75E', BROWN = '#A8692E', CREAM = '#FFF1D6', PINK = '#F59AA6';
  const PATH = '#E8CF9C', PRINT = '#8A5A33';
  const PY = G + 52; // middle of the dirt path

  // ---------- local props ----------
  // a little dog seen from the side; (x, y) = the ground under its feet. Faces right unless flip.
  // mood: happy (smiling eyes) | look (open eyes) | sad (open eyes, brow, tear) | bark (mouth open)
  // run: legs stretched out; wag: little lines by the tail
  function dog(x, y, s = 1, { flip = false, mood = 'happy', run = false, wag = false } = {}) {
    const d = flip ? -1 : 1, sw = Math.max(4, 6 * s);
    const X = (a) => x + a * d * s, Y = (b) => y + b * s;
    const leg = (a, lean) => `<path d="M ${X(a)} ${Y(-44)} L ${X(a + lean)} ${Y(-2)}" stroke="${INK}" stroke-width="${22 * s}" stroke-linecap="round"/>` +
      `<path d="M ${X(a)} ${Y(-44)} L ${X(a + lean)} ${Y(-2)}" stroke="${TAN}" stroke-width="${11 * s}" stroke-linecap="round"/>`;
    const legs = run ? leg(-42, -22) + leg(-26, -16) + leg(28, 22) + leg(44, 26) : leg(-40, 0) + leg(-24, 0) + leg(26, 0) + leg(42, 0);
    const tail = `<path d="M ${X(-52)} ${Y(-62)} Q ${X(-80)} ${Y(-74)} ${X(-78)} ${Y(-104)}" fill="none" stroke="${INK}" stroke-width="${22 * s}" stroke-linecap="round"/>` +
      `<path d="M ${X(-52)} ${Y(-62)} Q ${X(-80)} ${Y(-74)} ${X(-78)} ${Y(-104)}" fill="none" stroke="${TAN}" stroke-width="${10 * s}" stroke-linecap="round"/>`;
    const wagLines = wag ? [[-100, -110], [-104, -84]].map(([a, b]) =>
      `<path d="M ${X(a)} ${Y(b)} q ${-12 * d * s} ${6 * s} ${-18 * d * s} ${16 * s}" fill="none" stroke="${INK}" stroke-width="${5 * s}" stroke-linecap="round"/>`).join('') : '';
    const ex = X(62), ey = Y(-108);
    const eye = mood === 'happy'
      ? `<path d="M ${ex - 7 * s} ${ey + 2 * s} Q ${ex} ${ey - 8 * s} ${ex + 7 * s} ${ey + 2 * s}" fill="none" stroke="${INK}" stroke-width="${sw * 0.8}" stroke-linecap="round"/>`
      : `<circle cx="${ex}" cy="${ey}" r="${6 * s}" fill="${INK}"/><circle cx="${ex + 2 * d * s}" cy="${ey - 2 * s}" r="${2 * s}" fill="#FFFFFF"/>`;
    const sad = mood === 'sad'
      ? `<path d="M ${ex - 10 * d * s} ${ey - 16 * s} L ${ex + 6 * d * s} ${ey - 12 * s}" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>` +
        `<path d="M ${ex - 2 * d * s} ${ey + 10 * s} q ${5 * s} ${8 * s} 0 ${12 * s} q ${-5 * s} ${-4 * s} 0 ${-12 * s} Z" fill="#7FC4EE" stroke="${INK}" stroke-width="${3 * s}"/>`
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
  const paw = (x, y, s = 1, rot = 90) =>
    `<g transform="rotate(${rot} ${x} ${y})"><ellipse cx="${x}" cy="${y + 4 * s}" rx="${10 * s}" ry="${8 * s}" fill="${PRINT}"/>` +
    [[-10, -8], [0, -12], [10, -8]].map(([a, b]) => `<circle cx="${x + a * s}" cy="${y + b * s}" r="${4.2 * s}" fill="${PRINT}"/>`).join('') + `</g>`;
  // a trail of paw prints along the path from x0 to x1 (walking right)
  function prints(x0, x1, step = 70) {
    let s = '', i = 0;
    for (let x = x0; x < x1; x += step, i++) s += paw(x, PY + (i % 2 ? 14 : -12), 1.15);
    return s;
  }
  // the dirt path running across the grass (optionally with a gap where the ditch is)
  const path = (x0 = -20, x1 = 1940) =>
    `<rect x="${x0}" y="${G + 22}" width="${x1 - x0}" height="62" fill="${PATH}"/>` +
    `<path d="M ${x0} ${G + 22} H ${x1} M ${x0} ${G + 84} H ${x1}" stroke="${INK}" stroke-width="6"/>`;
  // a butterfly; (x, y) = its middle
  function butterfly(x, y, s = 1) {
    const wing = (dx, dy, rx, ry, rot) => `<ellipse cx="${x + dx * s}" cy="${y + dy * s}" rx="${rx * s}" ry="${ry * s}" fill="#F7A6C9" stroke="${INK}" stroke-width="${5 * s}" transform="rotate(${rot} ${x + dx * s} ${y + dy * s})"/>`;
    return wing(-20, -14, 22, 16, -30) + wing(20, -14, 22, 16, 30) + wing(-14, 12, 14, 11, 30) + wing(14, 12, 14, 11, -30) +
      `<ellipse cx="${x}" cy="${y}" rx="${6 * s}" ry="${22 * s}" fill="${INK}"/>` +
      `<path d="M ${x - 3 * s} ${y - 20 * s} q ${-6 * s} ${-14 * s} ${-14 * s} ${-16 * s} M ${x + 3 * s} ${y - 20 * s} q ${6 * s} ${-14 * s} ${14 * s} ${-16 * s}" fill="none" stroke="${INK}" stroke-width="${4 * s}" stroke-linecap="round"/>`;
  }
  // the ditch with water in it, cut across the field from x0 to x1
  const DX0 = 1255, DX1 = 1485;
  const ditch = () =>
    `<path d="M ${DX0} ${G - 2} L ${DX0 + 14} 710 L ${DX1 - 14} 710 L ${DX1} ${G - 2} Z" fill="#7A5634" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    `<path d="M ${DX0 + 8} ${G + 60} L ${DX0 + 14} 710 L ${DX1 - 14} 710 L ${DX1 - 8} ${G + 60} Z" fill="#7FC4EE"/>` +
    `<path d="M ${DX0 + 8} ${G + 60} H ${DX1 - 8}" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M ${DX0 + 30} ${G + 86} q 14 -10 28 0 t 28 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`;
  const field = (extra = '', { withDitch = false } = {}) =>
    S.sky() + S.sun(1780, 96, 54) + S.cloud(420, 110, 1) + S.cloud(1100, 80, 0.8) + S.flat(G) +
    (withDitch ? path(-20, DX0) + path(DX1, 1940) + ditch() : path()) + extra;
  const home = () => S.house(170, G, 0.85) + S.tree(470, G, 0.9);

  // where everyone stands
  const WA = { cx: 860, base: G, w: 600 };               // {挖} at home, pages 1–7
  const JC = { cx: 280, base: G, w: 500 };               // {警} arriving from the left
  const WA2 = { cx: 1130, base: G, w: 780 };             // {挖} at the ditch, its bucket reaches across
  const JC2 = { cx: 360, base: G, w: 500 };
  const DOG_FAR = 1610;                                  // the dog on the far side of the ditch
  const wa = (o = {}, base = WA) => A('wajueji', Object.assign({}, base, o));
  const bk2 = S.at('wajueji', WA2, 'bucket');
  // the dog sitting in {挖}'s bucket. Drawn in {挖}'s own 600 x 340 canvas (actor option front): the dog, then the same
  // bucket (and its teeth) drawn again over the dog's legs, exactly where the real bucket is, so only its head and back peek out
  const BUCKET_FRONT = `<path d="M 486 190 Q 556 196 548 254 Q 536 292 488 286 L 462 264 Z" fill="#9A958E" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    `<path d="M 466 262 L 440 252 L 470 274 Z M 474 276 L 448 272 L 480 284 Z" fill="#D5D3CF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  const inBucket = () => A('wajueji', Object.assign({}, WA2, { front: dog(512, 226, 0.64, { mood: 'happy', wag: true }) + BUCKET_FRONT }));
  const WA_BACK = { cx: 860, base: G, w: 780 };          // {挖} before stretching: arm not yet over the ditch
  const JC_BACK = { cx: 270, base: G, w: 480 };
  // the dashed jump the dog made over the ditch, chasing the butterfly
  const jumpArc = () => `<path d="M ${DX0 - 40} ${G + 30} Q ${(DX0 + DX1) / 2} ${G - 200} ${DX1 + 40} ${G + 30}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-dasharray="4 22"/>`;

  const book = {
    title: '小狗去哪儿了？', word: '小狗', cars: ['wajueji', 'jingche'],
    sub: '{挖}和{警}的故事　新词：小狗',
    cover: {
      label: '{挖:车}伸出长手臂，铲斗上坐着一只开心的小狗；{警:车}在后面笑着。地上的小路上有一串小狗的脚印。',
      scene: field(prints(1000, 1900), { withDitch: false }) + A('jingche', JC2) + inBucket(),
      note: '陪读提示：小狗在哪里？地上那一串是什么？（小狗的脚印）'
    },
    pages: [
      {
        lines: ['这是一只小狗，', '汪汪汪！'],
        label: '家门口的草地上，一只黄色的小狗对着{挖:车}汪汪叫，摇着尾巴。',
        scene: field(home()) + wa() + dog(1340, G + 40, 1.2, { flip: true, mood: 'bark', wag: true }) + S.sfx('汪汪汪！', 1560, 340, 84, 6),
        note: '学一学小狗叫：汪汪汪！'
      },
      {
        lines: ['{挖}和小狗', '在草地上玩。'],
        label: '{挖:车}和小狗在草地上玩，小狗跳来跳去，{挖}的铲斗低低的，在逗小狗。',
        scene: field(home()) + wa() + dog(1300, G + 40, 1.2, { flip: true, mood: 'happy', run: true, wag: true }) + S.heart(1330, 360, 0.9),
        note: '你喜欢和小狗玩什么？'
      },
      {
        lines: ['一只蝴蝶飞来了，', '小狗追呀追。'],
        label: '一只粉色的蝴蝶飞过来，小狗转过身，朝右边追了过去，地上留下小脚印。{挖}在看蝴蝶。',
        scene: field(home() + prints(1290, 1500)) + wa() + butterfly(1760, 300, 1.3) +
          dog(1580, G + 40, 1.2, { mood: 'look', run: true }) + S.motion(1440, G - 50, 0, 3, 80),
        note: '蝴蝶飞到哪里去了？'
      },
      {
        lines: ['咦，小狗呢？', '小狗不见了！'],
        label: '草地上空空的，小狗不见了。{挖:车}很惊讶。小路上有一串小脚印往右边去。',
        scene: field(home() + prints(1290, 1940)) + wa({ expr: 'surprised' }) + S.sfx('？', 1300, 330, 150, 0),
        note: '小狗去哪儿了？'
      },
      {
        lines: ['{挖}好着急：', '“小狗！小狗！”'],
        label: '{挖:车}着急地大声喊小狗。',
        scene: field(home() + prints(1290, 1940)) + wa({ expr: 'worried' }) + S.sweat(620, 300, 1.3) + S.sfx('小狗！', 1350, 320, 90, 6),
        note: '一起喊：小狗！小狗！'
      },
      {
        lines: ['{警}来了：', '“别着急，慢慢来。”'],
        label: '{警:车}亮着警灯从左边开过来，笑着说话。{挖}转过来看{警}。',
        scene: field(prints(1290, 1940)) + A('jingche', Object.assign({ lights: true }, JC)) + wa({ flip: true, expr: 'worried' }),
        note: '学一学警车：别着急，慢慢来。'
      },
      {
        lines: ['{警}说：“看！', '小狗的脚印！”'],
        label: '{警:车}和{挖:车}一起看小路：小路上有一串小小的脚印，一直往右边去。',
        scene: field(prints(1290, 1940)) + A('jingche', JC) + wa({ expr: 'surprised' }) +
          S.arrow(1250, 440, 1420, PY - 40, 1360, 420),
        note: '指一指：小狗的脚印在哪里？数一数有几个？'
      },
      {
        lines: ['顺着脚印走呀走，', '小狗去哪儿了？'],
        label: '{警}和{挖}一个跟着一个，顺着小路上的脚印往右边开。',
        scene: S.sky() + S.sun(1780, 96, 54) + S.cloud(700, 100, 0.9) + S.flat(G) + path() + prints(1180, 1940) +
          S.tree(1700, G, 0.9) +
          A('jingche', { cx: 330, base: G, w: 460 }) + A('wajueji', { cx: 880, base: G, w: 580 }) + S.motion(150, G - 130, 0, 3, 80),
        note: '脚印往哪边去？'
      },
      {
        lines: ['脚印到了沟边。', '汪汪！在那边！'],
        label: '脚印一直走到一条有水的沟边，一道虚线从沟这边跳到沟那边，沟那边还有脚印。小狗站在沟那边汪汪叫，蝴蝶在小狗上面飞。{挖}还在后面，长手臂收着。',
        scene: field(prints(200, DX0 - 30) + prints(DX1 + 20, DOG_FAR - 40), { withDitch: true }) + jumpArc() +
          A('jingche', JC_BACK) + wa({ expr: 'surprised' }, WA_BACK) + butterfly(1760, 250, 1.1) +
          dog(DOG_FAR, G + 40, 0.95, { flip: true, mood: 'bark' }) + S.sfx('汪汪！', 1590, 330, 84, -6),
        note: '小狗在哪里？在沟的哪一边？小狗是怎么过去的？（追蝴蝶，跳过去的）'
      },
      {
        lines: ['小狗追蝴蝶跳过去，', '可是跳不回来了。'],
        label: '蝴蝶飞走了。小狗站在沟边，看着沟里的水，不敢跳回来，很难过。',
        scene: field(prints(200, DX0 - 30) + prints(DX1 + 20, DOG_FAR - 40), { withDitch: true }) +
          A('jingche', Object.assign({ expr: 'worried' }, JC_BACK)) + wa({ expr: 'worried' }, WA_BACK) + butterfly(1850, 130, 0.8) +
          dog(1590, G + 40, 0.95, { flip: true, mood: 'sad' }),
        note: '小狗追蝴蝶跳过了沟，现在为什么不敢跳回来？（沟里有水，小狗怕）'
      },
      {
        lines: ['{挖}伸出长手臂：', '“小狗，跳上来！”'],
        label: '{挖:车}往前开到沟边，把长手臂伸过沟，铲斗停在小狗面前。小狗抬头看着铲斗。',
        scene: field(prints(200, DX0 - 30) + prints(DX1 + 20, DOG_FAR - 40), { withDitch: true }) +
          A('jingche', JC2) + wa({}, WA2) + S.motion(790, G - 110, 0, 3, 80) + S.arrow(1570, 430, 1450, 385, 1530, 330) +
          dog(1600, G + 40, 0.95, { flip: true, mood: 'look' }),
        note: '挖掘机用什么帮小狗？（长手臂、铲斗）'
      },
      {
        lines: ['小狗跳进铲斗，', '坐好啦！'],
        label: '小狗跳进了{挖}的铲斗，开心地坐在里面，{挖}要把小狗接过沟来。',
        scene: field(prints(200, DX0 - 30) + prints(DX1 + 20, DOG_FAR - 40), { withDitch: true }) +
          A('jingche', JC2) + inBucket(),
        note: '小狗坐在哪里？'
      },
      {
        lines: ['小狗摇摇尾巴，', '大家一起回家啦！'],
        label: '小狗回到了沟这边，在{挖:车}和{警:车}中间摇着尾巴，头上有小红心。大家往家里开。',
        scene: field(prints(200, DX0 - 30) + prints(DX1 + 20, DOG_FAR - 40), { withDitch: true }) +
          A('jingche', { cx: 230, base: G, w: 460, flip: true }) + A('wajueji', { cx: 970, base: G, w: 640, flip: true }) +
          dog(590, G + 40, 0.95, { flip: true, mood: 'happy', wag: true }) + S.heart(560, 400, 1) + S.heart(640, 360, 0.7),
        note: '小狗找到了！你开心吗？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“小狗”？',
      note: '答案：正文里一共 13 个“小狗”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <rect x="40" y="470" width="540" height="70" fill="${PATH}" stroke="${INK}" stroke-width="6"/>
        ${dog(300, 500, 2.6, { mood: 'happy', wag: true })}
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'xiaogou' }, book));
})();

/* 《苹果》 可定制书架 4 · 新词：苹果  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车
   Redrawn from the first version in Claude chat; text adjusted to the new rules (12 pages, 苹果 x 12). */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const day = (extra = '') => S.sky() + S.sun(1780, 100, 56) + S.cloud(300, 110, 1) + S.cloud(1450, 90, 0.8) + S.flat(G) + extra;
  // a big apple tree: trunk at x, crown radius 70*s; n = how many apples are still up there
  const SPOTS = [[-0.55, -0.2], [0.1, -0.55], [0.5, -0.15], [-0.15, 0.25], [0.35, 0.35], [-0.5, 0.45], [0.7, 0.4], [-0.75, 0.1], [0.05, -0.1]];
  const crown = (x, s) => ({ x, y: G - 150 * s, r: 70 * s });
  const bigTree = (x, s = 2.3, n = 9) => {
    const c = crown(x, s);
    return S.tree(x, G, s) + SPOTS.slice(0, n).map(([dx, dy]) => S.apple(c.x + dx * c.r, c.y + dy * c.r, 13 * s)).join('');
  };
  // {挖} placed so the bucket touches the trunk at tx
  const ananAt = (tx, w) => tx - 40 - 217 * w / 600;
  // apples in {卡}'s truck bed; flip when {卡} faces left
  const bed = (flip = false, more = false) => {
    const xs = [110, 160, 210, 260, 305], ys = (i) => 170 - (i % 2) * 10;
    const fx = (x) => (flip ? 600 - x : x);
    return xs.map((x, i) => S.apple(fx(x), ys(i), 24)).join('') + (more ? [135, 185, 235, 285].map(x => S.apple(fx(x), 140, 24)).join('') : '');
  };
  // apples falling, with a short line above each
  const falling = (list) => list.map(([x, y, r = 30]) => S.apple(x, y, r) + S.motion(x, y - r - 10, 90, 2, 60)).join('');

  const book = {
    id: 'pingguo',
    title: '苹果', word: '苹果', cars: ['wajueji', 'kache'], sub: '{挖}和{卡}的故事　新词：苹果',
    cover: {
      label: '一棵大苹果树，左边是{挖:车}，右边是车斗里装满苹果的{卡:车}。',
      scene: day(bigTree(960, 2.3) + A('wajueji', { cx: 380, base: G, w: 500 }) +
        A('kache', { cx: 1540, base: G, w: 480, flip: true, behind: bed(true) })),
      note: '陪读提示：每次读到红色的“苹果”，指一指这两个字，再指一指画面里的苹果。'
    },
    pages: [
      {
        lines: ['高高的树上，', '有红红的苹果。'],
        label: '一棵高高的大树上挂着很多红苹果，{卡}在树下抬头看。',
        scene: day(bigTree(820, 2.5) + A('kache', { cx: 1400, base: G, w: 420, flip: true })),
        note: '一起数一数：树上有几个苹果？'
      },
      {
        lines: ['{卡}想吃苹果，', '可是她够不着。'],
        label: '{卡}在苹果树下，伸长了身子也够不到苹果，很着急。',
        scene: day(bigTree(760, 2.5) + A('kache', { cx: 1100, base: G, w: 560, expr: 'worried', flip: true }) +
          S.sweat(1000, 330, 1.3) + S.sfx('?', 1020, 220, 100)),
        note: '苹果在上面还是下面？'
      },
      {
        lines: ['叮铃铃！叮铃铃！', '苹果太高了。'],
        label: '{卡}很难过，摇着车顶的铃铛，苹果在高高的树上。',
        scene: day(bigTree(420, 2.5) + A('kache', { cx: 1180, base: G, w: 760, expr: 'sad', flip: true }) +
          S.sfx('叮铃铃！', 1380, 160, 92, 8)),
        note: '学一学{卡}的铃声：叮铃铃！'
      },
      {
        lines: ['{挖}听见了：', '“谁要苹果？”'],
        label: '{挖:车}从左边开过来，{卡}在苹果树下。',
        scene: day(bigTree(1100, 2.3) + A('wajueji', { cx: 420, base: G, w: 560, expr: 'surprised' }) + S.motion(90, 400, 0, 3, 90) +
          A('kache', { cx: 1600, base: G, w: 440, expr: 'sad', flip: true })),
        note: '{挖}会帮{卡}吗？'
      },
      {
        lines: ['“我来！”', '{挖}开到树下。'],
        label: '{挖}开到苹果树下，高兴地说“我来！”，{卡}在旁边看。',
        scene: day(bigTree(1060, 2.3) + A('wajueji', { cx: ananAt(1060, 600) - 60, base: G, w: 600 }) +
          A('kache', { cx: 1600, base: G, w: 440, flip: true }) + S.sfx('我来！', 330, 200, 110, -6)),
        note: '一起说：我来！'
      },
      {
        lines: ['{挖}轻轻摇一摇树，', '苹果晃呀晃。'],
        label: '{挖}用铲斗轻轻碰树干，树冠在晃，旁边有晃动的线。',
        scene: (() => {
          const c = crown(1060, 2.3);
          return day(bigTree(1060, 2.3) + S.shake(c.x, c.y, c.r + 30) + A('wajueji', { cx: ananAt(1060, 600), base: G, w: 600 }) +
            A('kache', { cx: 1640, base: G, w: 420, flip: true }));
        })(),
        note: '一起学树晃一晃：摇呀摇！'
      },
      {
        lines: ['咚，咚，咚！', '苹果掉下来了！'],
        label: '三个红苹果从树上掉下来。',
        scene: (() => {
          const c = crown(1060, 2.3);
          return day(bigTree(1060, 2.3, 6) + A('wajueji', { cx: ananAt(1060, 600), base: G, w: 600, expr: 'surprised' }) +
            falling([[c.x - 120, 420], [c.x + 60, 470], [c.x + 220, 400]]) +
            S.sfx('咚！', 1380, 210, 80, 6) + S.sfx('咚！', 1500, 300, 80, -6) + S.sfx('咚！', 1620, 210, 80, 6));
        })(),
        note: '一起数：咚，咚，咚！一共掉下来几个？'
      },
      {
        lines: ['苹果掉进{卡}的车斗里，', '一个，两个，三个。'],
        label: '{卡}停在树下，苹果一个一个掉进车斗里。',
        scene: (() => {
          const w = 640, cx = 960, top = G - 156 * w / 600;
          return day(bigTree(960, 2.3, 4) + A('kache', { cx, base: G, w, behind: bed() }) +
            falling([[cx - 140, top - 150, 28], [cx - 30, top - 260, 28], [cx - 180, top - 350, 28]]) +
            S.numberTag(1, 1360, 230, 40) + S.numberTag(2, 1470, 230, 40) + S.numberTag(3, 1580, 230, 40));
        })(),
        note: '指着 1、2、3 一起数。'
      },
      {
        lines: ['还有苹果！', '再摇一摇，装满啦。'],
        label: '{挖}又摇了摇树，{卡}的车斗里装满了苹果。',
        scene: (() => {
          const c = crown(760, 2.3);
          return day(bigTree(760, 2.3, 2) + S.shake(c.x, c.y, c.r + 30) + A('wajueji', { cx: ananAt(760, 520), base: G, w: 520 }) +
            A('kache', { cx: 1440, base: G, w: 560, flip: true, behind: bed(true, true) }) + S.heart(1450, 230, 1.1));
        })(),
        note: '{卡}的车斗里现在有多少苹果？很多！'
      },
      {
        lines: ['叮铃铃！叮铃铃！', '{卡}说谢谢。'],
        label: '{卡}摇着铃铛谢谢{挖}，两个都很开心，天上有小红心。',
        scene: day(A('wajueji', { cx: 520, base: G, w: 580 }) + A('kache', { cx: 1320, base: G, w: 600, flip: true, behind: bed(true, true) }) +
          S.sfx('叮铃铃！', 1280, 160, 92, -6) + S.heart(900, 220, 1.3) + S.heart(1000, 160, 0.9)),
        note: '你会怎么说谢谢？'
      },
      {
        lines: ['{挖}一个苹果，', '{卡}一个苹果。'],
        label: '{挖}和{卡}面对面，每个前面都有一个大大的红苹果。',
        scene: day(A('wajueji', { cx: 480, base: G, w: 560 }) + S.apple(860, G - 50, 48) +
          S.apple(1080, G - 50, 48) + A('kache', { cx: 1450, base: G, w: 560, flip: true, behind: bed(true) }) +
          S.numberTag(1, 860, 330, 40) + S.numberTag(1, 1080, 330, 40)),
        note: '{挖}几个苹果？{卡}几个苹果？'
      },
      {
        lines: ['红红的苹果，', '甜甜的苹果！'],
        label: '傍晚，{挖}和{卡}在苹果树下，地上一小堆苹果，大家都很开心。',
        scene: S.sky('#F9E3C2') + S.sun(1700, 200, 70, '#FFB54A') + S.farHills(G) + S.flat(G) +
          S.tree(960, G, 2) + A('wajueji', { cx: 460, base: G, w: 520 }) +
          S.apple(900, G - 26, 28) + S.apple(960, G - 26, 28) + S.apple(1020, G - 26, 28) + S.apple(930, G - 74, 28) + S.apple(990, G - 74, 28) +
          A('kache', { cx: 1440, base: G, w: 520, flip: true }) + S.heart(1200, 170, 1.2) + S.heart(1290, 120, 0.8),
        note: '你喜欢吃苹果吗？是什么味道的？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“苹果”？',
      note: '答案：正文里一共 12 个“苹果”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">${S.apple(310, 350, 200)}</svg>`
    }
  };
  Book.define(book);
})();

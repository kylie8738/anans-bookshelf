/* 《轮子去哪儿了？》 可定制书架 3 · 新词：轮子  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车
   Redrawn from the first version in Claude chat; text adjusted to the new rules. */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const day = (extra = '') => S.sky() + S.sun(1780, 100, 56) + S.cloud(380, 110, 1) + S.cloud(1050, 80, 0.8) + S.flat(G) + extra;
  // {挖}'s bucket (not flipped): x of the bucket, y of its bottom
  const bucket = (cx, w) => ({ x: cx - w / 2 + 517 * w / 600, y: G - 44 * w / 600 });
  // the digging scene: {挖} at the sand pile, {卡} watching from the right, something in the bucket
  const dig = (thing, expr = 'happy', lingExpr = 'worried') => {
    const b = bucket(560, 620);
    return day(S.sandPile(1000, G, 560, 190) + A('wajueji', { cx: 560, base: G, w: 620, expr }) + thing(b.x, b.y - 60) +
      A('kache', { cx: 1600, base: G, w: 460, expr: lingExpr, missing: true, flip: true }));
  };
  const downhill = S.makeHill({ x0: 420, y0: 330, x1: 1380, y1: 610 });

  const book = {
    id: 'lunzi',
    title: '轮子去哪儿了？', word: '轮子', cars: ['wajueji', 'kache'], sub: '{挖}和{卡}的故事　新词：轮子',
    cover: {
      label: '{卡:车}少了一个轮子，着急地看着。{挖:车}在沙堆旁边，一个轮子从沙堆里露出来。',
      scene: day(S.looseWheel(1010, G - 160, 56, 20) + S.sandPile(1010, G, 520, 150) +
        A('wajueji', { cx: 520, base: G, w: 520 }) +
        A('kache', { cx: 1520, base: G, w: 480, expr: 'worried', missing: true, flip: true }) +
        S.sfx('?', 1300, 200, 120, 8)),
      note: '陪读提示：每次读到红色的“轮子”，用手指一下这两个字，再指一下画面里的轮子。'
    },
    pages: [
      {
        lines: ['这是{卡:车}，', '{卡}有两个圆圆的轮子。'],
        label: '蓝色的{卡:车}，两个轮子旁边写着 1 和 2。',
        scene: (() => {
          const a = S.wheelAt(900, G, 900, 'back'), b = S.wheelAt(900, G, 900, 'front');
          return day(A('kache', { cx: 900, base: G, w: 900 }) +
            S.arrow(a.x - 180, a.y - 210, a.x - 30, a.y - 50, a.x - 160, a.y - 80) + S.numberTag(1, a.x - 200, a.y - 250) +
            S.arrow(b.x + 200, b.y - 210, b.x + 40, b.y - 50, b.x + 180, b.y - 80) + S.numberTag(2, b.x + 220, b.y - 250));
        })(),
        note: '顺着箭头指一指两个轮子，一起数“一、二”。'
      },
      {
        lines: ['咕噜噜！', '一个轮子跑掉了！'],
        label: '{卡}很惊讶，后面的轮子不见了，只剩下一个虚线圆圈。轮子正往右边滚走。',
        scene: day(A('kache', { cx: 640, base: G, w: 760, expr: 'surprised', missing: true }) +
          S.looseWheel(1500, G - 52, 52, 40) + S.motion(1400, G - 90, 0, 3, 120) +
          S.sfx('咕噜噜！', 1400, 260, 110, -6)),
        note: '虚线圆圈是轮子原来的位置，可以问一问“这里少了什么？”'
      },
      {
        lines: ['轮子滚呀滚，', '滚下了小山坡。'],
        label: '轮子沿着山坡往下滚，{卡}站在坡顶上着急地看着。',
        scene: S.sky() + S.sun(1780, 100, 56) + S.cloud(900, 110, 1) + downhill.draw() +
          A('kache', { cx: 230, base: 330, w: 400, expr: 'worried', missing: true }) +
          S.looseWheel(1010, downhill.y(1010) - 46, 46, 120) +
          S.motion(940, downhill.y(940) - 90, downhill.angle(940), 3, 110),
        note: '用手指跟着轮子从山坡上往下滑。'
      },
      {
        lines: ['扑通！轮子滚进沙堆，', '轮子躲起来了。'],
        label: '一大堆黄色的沙子，轮子只露出上面一小块。',
        scene: day(S.looseWheel(960, G - 225, 66, 60) + S.sandPile(960, G, 780, 210) +
          S.dust(700, G - 120, 1.3) + S.dust(1230, G - 110, 1.2) +
          S.sfx('扑通！', 960, 180, 120, -4)),
        note: '让孩子在沙堆里找一找露出来的轮子。'
      },
      {
        lines: ['叮铃铃！叮铃铃！', '{卡}的轮子呢？'],
        label: '{卡}少了一个轮子，很难过，摇着车顶的铃铛。',
        scene: day(A('kache', { cx: 860, base: G, w: 820, expr: 'sad', missing: true }) +
          S.sfx('叮铃铃！', 1240, 150, 92, 8) + S.sweat(1060, 350, 1.4)),
        note: '{卡}是什么表情？（难过）'
      },
      {
        lines: ['{挖:车}来了：', '“别着急，我帮你找轮子！”'],
        label: '{挖:车}从左边开过来，{卡}在右边，旁边是沙堆。',
        scene: day(S.sandPile(1100, G, 420, 140) +
          A('wajueji', { cx: 480, base: G, w: 600 }) + S.motion(120, 400, 0, 3, 90) +
          A('kache', { cx: 1600, base: G, w: 460, expr: 'worried', missing: true, flip: true })),
        note: '{挖}会怎么找？翻到下一页看看。'
      },
      {
        lines: ['挖一下，挖出一块石头。', '是轮子吗？不是。'],
        label: '{挖}的铲斗里是一块灰色的石头。',
        scene: dig((x, y) => S.rock(x, y + 30, 1.2) + S.sfx('?', x + 10, y - 90, 110)),
        note: '读到“是轮子吗？”先停一下，等孩子回答，再读“不是”。'
      },
      {
        lines: ['再挖一下，挖出一个皮球。', '是轮子吗？不是。'],
        label: '{挖}的铲斗里是一个红白的皮球。',
        scene: dig((x, y) => S.ball(x, y - 10, 56) + S.sfx('?', x + 10, y - 110, 110)),
        note: '皮球也是圆的，可以说一说它和轮子哪里不一样。'
      },
      {
        lines: ['再挖一下，圆圆的……', '是轮子！找到啦！'],
        label: '{挖}的铲斗里是{卡}的轮子，{卡}很惊喜。',
        scene: dig((x, y) => S.looseWheel(x, y - 10, 60, 0) + S.sfx('找到啦！', 1250, 200, 104, -6), 'surprised', 'surprised'),
        note: '一起喊：找到啦！'
      },
      {
        lines: ['{挖}把轮子送回来，', '装到{卡}身上。'],
        label: '{挖}把轮子装回{卡}后面的空位上，箭头指着那里。',
        scene: (() => {
          const a = S.wheelAt(1180, G, 640, 'back');
          return day(A('kache', { cx: 1180, base: G, w: 640, missing: true }) +
            A('wajueji', { cx: 420, base: G, w: 560 }) +
            S.looseWheel(a.x - 70, a.y - 180, a.r, 0) + S.arrow(a.x - 70, a.y - 120, a.x - 6, a.y - 40, a.x - 70, a.y - 60));
        })(),
        note: '指一指：轮子要装到哪里？'
      },
      {
        lines: ['一个轮子，两个轮子，', '都在啦！叮铃铃！'],
        label: '{卡}的两个轮子都装好了，上面写着 1 和 2，{挖}和{卡}都很开心。',
        scene: (() => {
          const a = S.wheelAt(1180, G, 680, 'back'), b = S.wheelAt(1180, G, 680, 'front');
          return day(A('wajueji', { cx: 420, base: G, w: 560 }) + A('kache', { cx: 1180, base: G, w: 680 }) +
            S.numberTag(1, a.x, G + 70) + S.numberTag(2, b.x, G + 70) +
            S.sfx('叮铃铃！', 1360, 150, 84, 8) + S.heart(760, 200, 1.2));
        })(),
        note: '指着数字 1 和 2，一起数轮子。'
      },
      {
        lines: ['轮子转呀转，', '{挖}和{卡}出发啦！'],
        label: '{挖}和{卡}一起往右边开，后面有速度线和小尘土。',
        scene: day(A('wajueji', { cx: 560, base: G, w: 560 }) + A('kache', { cx: 1280, base: G, w: 600 }) +
          S.motion(200, 420, 0, 3, 110) + S.motion(900, 440, 0, 3, 90) + S.dust(960, G - 20, 1)),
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

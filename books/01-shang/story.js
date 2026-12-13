/* 《上山》 安安认字绘本 1 · 新字：上  (故事单: 故事单.md) */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const onHill = (h, key, cx, o = {}) => A(key, Object.assign({ cx, base: h.y(cx), rot: h.angle(cx) }, o));

  // the hill for the climbing pages (4–9): long slope, 婆婆家 on top at the right
  const big = S.makeHill({ x0: 300, y0: 660, x1: 1400, y1: 210 });
  const bigHill = () => S.sky() + S.sun(1360, 100, 50) + S.cloud(360, 120, 1) + S.cloud(900, 90, 0.8) +
    big.draw() + S.house(1690, 210, 0.55);
  const top = (extra = '') => S.sky() + S.sun(1780, 100, 56) + S.cloud(300, 110, 1) + S.cloud(900, 80, 0.8) +
    S.farHills(600) + S.flat(600) + extra;

  // a hill with a long flat bottom (cover, page 2)
  const wide = S.makeHill({ x0: 980, y0: 640, x1: 1460, y1: 250 });

  const book = {
    title: '上山', word: '上山', sub: '安安和玲玲的故事　新词：上山',
    cover: {
      label: '山顶上婆婆校车停在红屋顶的家门口，山脚下是安安挖掘机和装满苹果的玲玲小卡车。',
      scene: S.sky() + S.sun(1180, 110, 54) + S.cloud(420, 120, 1.1) + S.cloud(860, 200, 0.7) +
        wide.draw() + S.house(1800, 250, 0.5) +
        A('popo', { cx: 1620, base: 250, w: 280, flip: true }) +
        A('anan', { cx: 260, base: 640, w: 440 }) +
        A('lingling', { cx: 720, base: 640, w: 440, behind: S.lingApples() }),
      note: '陪读提示：每次读到红色的“上山”，用手指从下往上比一比。'
    },
    pages: [
      {
        lines: ['这是婆婆，', '婆婆家在山顶上。'],
        label: '山顶上，黄色的婆婆校车停在红屋顶的小房子前面，笑着。',
        scene: top(S.house(1360, 600, 1.05) + A('popo', { cx: 700, base: 600, w: 800 })),
        note: '问一问：婆婆在哪里？（在山上）'
      },
      {
        lines: ['安安和玲玲', '要上山看婆婆。'],
        label: '山脚下，安安和玲玲看着前面高高的山，山顶上有婆婆的小房子。',
        scene: S.sky() + S.sun(1180, 110, 54) + S.cloud(500, 110, 1) +
          wide.draw() + S.house(1800, 250, 0.5) + A('popo', { cx: 1620, base: 250, w: 280, flip: true }) +
          A('anan', { cx: 300, base: 640, w: 520 }) + A('lingling', { cx: 790, base: 640, w: 480 }),
        note: '指一指山顶：婆婆在上面。'
      },
      {
        lines: ['玲玲带着大苹果，', '上山送给婆婆。'],
        label: '玲玲小卡车的车斗里装满了红红的大苹果。',
        scene: S.sky() + S.sun(1760, 100, 56) + S.cloud(300, 120, 1) + S.flat(620) +
          S.appleTree(1650, 620, 1.3) + S.appleTree(220, 620, 1.0) +
          A('lingling', { cx: 930, base: 630, w: 980, behind: S.lingApples() }),
        note: '一起数一数：玲玲车上有几个苹果？'
      },
      {
        lines: ['上山！上山！', '玲玲开始上山。'],
        label: '玲玲开上了山坡，后面有速度线。',
        scene: bigHill() + onHill(big, 'lingling', 760, { w: 520, behind: S.lingApples() }) +
          S.motion(500, big.y(500) - 150, big.angle(500), 3, 110),
        note: '读到“上山！上山！”时，可以一起把手往上举。'
      },
      {
        lines: ['山太高了，', '玲玲上山好难呀！'],
        label: '玲玲停在半山腰，很着急，在冒汗，轮子在打滑冒烟。',
        scene: bigHill() + onHill(big, 'lingling', 900, { w: 520, expr: 'worried', behind: S.lingApples() }) +
          S.sweat(1070, big.y(900) - 290, 1.4) + S.sweat(1115, big.y(900) - 250, 1.1) +
          S.dust(680, big.y(680) - 10, 1.2),
        note: '玲玲是什么表情？（着急）'
      },
      {
        lines: ['叮铃铃！叮铃铃！', '玲玲往下滑。'],
        label: '玲玲在往山下滑，很难过，车顶的铃铛在响。',
        scene: bigHill() + onHill(big, 'lingling', 640, { w: 520, expr: 'sad', behind: S.lingApples() }) +
          S.sfx('叮铃铃！', 720, big.y(720) - 400, 84, -8) +
          S.motion(900, big.y(900) - 170, big.angle(900) + 180, 3, 110),
        note: '可以请孩子学一学玲玲的铃声：叮铃铃！'
      },
      {
        lines: ['安安来了：', '“玲玲，我帮你上山！”'],
        label: '安安挖掘机从山脚开过来，玲玲在山坡上回头看。',
        scene: bigHill() + onHill(big, 'lingling', 760, { w: 480, expr: 'worried', behind: S.lingApples() }) +
          A('anan', { cx: 250, base: 660, w: 400 }) + S.motion(60, 530, 0, 3, 50),
        note: '安安是怎么帮忙的？翻到下一页看看。'
      },
      {
        lines: ['安安用长手臂，', '推着玲玲上山。'],
        label: '安安在玲玲后面，用长手臂的铲斗推着玲玲的车尾，两辆车一起往山上开。',
        scene: bigHill() + onHill(big, 'anan', 520, { w: 500 }) +
          onHill(big, 'lingling', 880, { w: 480, behind: S.lingApples() }),
        note: '指一指安安的长手臂。'
      },
      {
        lines: ['上山！上山！', '安安和玲玲一起上山！'],
        label: '安安推着玲玲，快到山顶了，天上写着“加油！”。',
        scene: bigHill() + onHill(big, 'anan', 790, { w: 500 }) +
          onHill(big, 'lingling', 1150, { w: 480, behind: S.lingApples() }) +
          S.sfx('加油！', 520, 200, 110, -6) + S.motion(520, big.y(520) - 120, big.angle(520), 3, 110),
        note: '一起喊：上山！上山！'
      },
      {
        lines: ['上山啦！', '婆婆笑了：“谢谢你们！”'],
        label: '山顶上，婆婆在家门口迎接安安和玲玲，天上有小红心。',
        scene: top(S.house(1680, 600, 0.95) +
          A('anan', { cx: 230, base: 600, w: 420 }) +
          A('lingling', { cx: 680, base: 600, w: 440, behind: S.lingApples() }) +
          A('popo', { cx: 1180, base: 600, w: 520, flip: true }) +
          S.heart(1120, 230, 1.3) + S.heart(1230, 180, 1)),
        note: '婆婆说了什么？'
      },
      {
        lines: ['大家一起吃苹果，', '上山真开心！'],
        label: '傍晚，三辆车围在一起，地上一堆红苹果，大家都很开心。',
        scene: S.sky('#F9E3C2') + S.sun(1700, 200, 70, '#FFB54A') + S.farHills(600) + S.flat(600) +
          A('anan', { cx: 260, base: 600, w: 440 }) +
          S.apple(830, 575, 30) + S.apple(890, 575, 30) + S.apple(860, 530, 30) +
          A('lingling', { cx: 1140, base: 600, w: 440, flip: true }) +
          A('popo', { cx: 1600, base: 600, w: 480, flip: true }) +
          S.heart(860, 400, 1.2) + S.heart(500, 230, 0.9) + S.heart(1250, 220, 0.9),
        note: '你喜欢吃苹果吗？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“上山”？',
      note: '答案：正文里一共 13 个“上山”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <path d="M 30 590 L 330 210 L 600 590 Z" fill="${S.colors.grass}" stroke="#262320" stroke-width="10" stroke-linejoin="round"/>
        <g transform="translate(330 222) translate(-160 -176)">${Cars.draw('lingling', { width: 320 })}</g>
        <path d="M 100 470 V 150 M 40 220 L 100 140 L 160 220" fill="none" stroke="#262320" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 100 470 V 150 M 40 220 L 100 140 L 160 220" fill="none" stroke="#D42C18" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'shangshan' }, book));
})();

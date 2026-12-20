/* 《上山》 可定制书架 1 · 新字：上  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车、校车 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const onHill = (h, key, cx, o = {}) => A(key, Object.assign({ cx, base: h.y(cx), rot: h.angle(cx) }, o));

  // the hill for the climbing pages (4–9): long slope, {校}家 on top at the right
  const big = S.makeHill({ x0: 300, y0: 660, x1: 1400, y1: 210 });
  const bigHill = () => S.sky() + S.sun(1360, 100, 50) + S.cloud(360, 120, 1) + S.cloud(900, 90, 0.8) +
    big.draw() + S.house(1690, 210, 0.55);
  const top = (extra = '') => S.sky() + S.sun(1780, 100, 56) + S.cloud(300, 110, 1) + S.cloud(900, 80, 0.8) +
    S.farHills(600) + S.flat(600) + extra;

  // a hill with a long flat bottom (cover, page 2)
  const wide = S.makeHill({ x0: 980, y0: 640, x1: 1460, y1: 250 });

  const book = {
    title: '上山', word: '上山', cars: ['wajueji', 'kache', 'xiaoche'], sub: '{挖}和{卡}的故事　新词：上山',
    cover: {
      label: '山顶上{校:车}停在红屋顶的家门口，山脚下是{挖:车}和装满苹果的{卡:车}。',
      scene: S.sky() + S.sun(1180, 110, 54) + S.cloud(420, 120, 1.1) + S.cloud(860, 200, 0.7) +
        wide.draw() + S.house(1800, 250, 0.5) +
        A('xiaoche', { cx: 1620, base: 250, w: 280, flip: true }) +
        A('wajueji', { cx: 260, base: 640, w: 440 }) +
        A('kache', { cx: 720, base: 640, w: 440, behind: S.lingApples() }),
      note: '陪读提示：每次读到红色的“上山”，用手指从下往上比一比。'
    },
    pages: [
      {
        lines: ['这是{校}，', '{校}家在山顶上。'],
        label: '山顶上，黄色的{校:车}停在红屋顶的小房子前面，笑着。',
        scene: top(S.house(1360, 600, 1.05) + A('xiaoche', { cx: 700, base: 600, w: 800 })),
        note: '问一问：{校}在哪里？（在山上）'
      },
      {
        lines: ['{挖}和{卡}', '要上山看{校}。'],
        label: '山脚下，{挖}和{卡}看着前面高高的山，山顶上有{校}的小房子。',
        scene: S.sky() + S.sun(1180, 110, 54) + S.cloud(500, 110, 1) +
          wide.draw() + S.house(1800, 250, 0.5) + A('xiaoche', { cx: 1620, base: 250, w: 280, flip: true }) +
          A('wajueji', { cx: 300, base: 640, w: 520 }) + A('kache', { cx: 790, base: 640, w: 480 }),
        note: '指一指山顶：{校}在上面。'
      },
      {
        lines: ['{卡}带着大苹果，', '上山送给{校}。'],
        label: '{卡:车}的车斗里装满了红红的大苹果。',
        scene: S.sky() + S.sun(1760, 100, 56) + S.cloud(300, 120, 1) + S.flat(620) +
          S.appleTree(1650, 620, 1.3) + S.appleTree(220, 620, 1.0) +
          A('kache', { cx: 930, base: 630, w: 980, behind: S.lingApples() }),
        note: '一起数一数：{卡}车上有几个苹果？'
      },
      {
        lines: ['上山！上山！', '{卡}开始上山。'],
        label: '{卡}开上了山坡，后面有速度线。',
        scene: bigHill() + onHill(big, 'kache', 760, { w: 520, behind: S.lingApples() }) +
          S.motion(500, big.y(500) - 150, big.angle(500), 3, 110),
        note: '读到“上山！上山！”时，可以一起把手往上举。'
      },
      {
        lines: ['山太高了，', '{卡}上山好难呀！'],
        label: '{卡}停在半山腰，很着急，在冒汗，轮子在打滑冒烟。',
        scene: bigHill() + onHill(big, 'kache', 900, { w: 520, expr: 'worried', behind: S.lingApples() }) +
          S.sweat(1070, big.y(900) - 290, 1.4) + S.sweat(1115, big.y(900) - 250, 1.1) +
          S.dust(680, big.y(680) - 10, 1.2),
        note: '{卡}是什么表情？（着急）'
      },
      {
        lines: ['叮铃铃！叮铃铃！', '{卡}往下滑。'],
        label: '{卡}在往山下滑，很难过，车顶的铃铛在响。',
        scene: bigHill() + onHill(big, 'kache', 640, { w: 520, expr: 'sad', behind: S.lingApples() }) +
          S.sfx('叮铃铃！', 720, big.y(720) - 360, 84, -8) +
          S.motion(900, big.y(900) - 170, big.angle(900) + 180, 3, 110),
        note: '可以请孩子学一学{卡}的铃声：叮铃铃！'
      },
      {
        lines: ['{挖}来了：', '“{卡}，我帮你上山！”'],
        label: '{挖:车}从山脚开过来，{卡}在山坡上回头看。',
        scene: bigHill() + onHill(big, 'kache', 760, { w: 480, expr: 'worried', behind: S.lingApples() }) +
          A('wajueji', { cx: 250, base: 660, w: 400 }) + S.motion(60, 530, 0, 3, 50),
        note: '{挖}是怎么帮忙的？翻到下一页看看。'
      },
      {
        lines: ['{挖}用长手臂，', '推着{卡}上山。'],
        label: '{挖}在{卡}后面，用长手臂的铲斗推着{卡}的车尾，两辆车一起往山上开。',
        scene: bigHill() + onHill(big, 'wajueji', 520, { w: 500 }) +
          onHill(big, 'kache', 880, { w: 480, behind: S.lingApples() }),
        note: '指一指{挖}的长手臂。'
      },
      {
        lines: ['上山！上山！', '{挖}和{卡}一起上山！'],
        label: '{挖}推着{卡}，快到山顶了，天上写着“加油！”。',
        scene: bigHill() + onHill(big, 'wajueji', 790, { w: 500 }) +
          onHill(big, 'kache', 1150, { w: 480, behind: S.lingApples() }) +
          S.sfx('加油！', 520, 200, 110, -6) + S.motion(520, big.y(520) - 120, big.angle(520), 3, 110),
        note: '一起喊：上山！上山！'
      },
      {
        lines: ['上山啦！', '{校}笑了：“谢谢你们！”'],
        label: '山顶上，{校}在家门口迎接{挖}和{卡}，天上有小红心。',
        scene: top(S.house(1680, 600, 0.95) +
          A('wajueji', { cx: 230, base: 600, w: 420 }) +
          A('kache', { cx: 680, base: 600, w: 440, behind: S.lingApples() }) +
          A('xiaoche', { cx: 1180, base: 600, w: 520, flip: true }) +
          S.heart(1120, 230, 1.3) + S.heart(1230, 180, 1)),
        note: '{校}说了什么？'
      },
      {
        lines: ['大家一起吃苹果，', '上山真开心！'],
        label: '傍晚，三辆车围在一起，地上一堆红苹果，大家都很开心。',
        scene: S.sky('#F9E3C2') + S.sun(1700, 200, 70, '#FFB54A') + S.farHills(600) + S.flat(600) +
          A('wajueji', { cx: 260, base: 600, w: 440 }) +
          S.apple(830, 575, 30) + S.apple(890, 575, 30) + S.apple(860, 530, 30) +
          A('kache', { cx: 1140, base: 600, w: 440, flip: true }) +
          A('xiaoche', { cx: 1600, base: 600, w: 480, flip: true }) +
          S.heart(860, 400, 1.2) + S.heart(500, 230, 0.9) + S.heart(1250, 220, 0.9),
        note: '你喜欢吃苹果吗？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“上山”？',
      note: '答案：正文里一共 13 个“上山”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <path d="M 30 590 L 330 210 L 600 590 Z" fill="${S.colors.grass}" stroke="#262320" stroke-width="10" stroke-linejoin="round"/>
        <g transform="translate(330 222) translate(-160 -176)">${Cars.draw('kache', { width: 320 })}</g>
        <path d="M 100 470 V 150 M 40 220 L 100 140 L 160 220" fill="none" stroke="#262320" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 100 470 V 150 M 40 220 L 100 140 L 160 220" fill="none" stroke="#D42C18" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'shangshan' }, book));
})();

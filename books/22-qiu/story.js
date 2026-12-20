/* 《球掉进沟里了》 可定制书架 22 · 新字：球  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车
   {挖}和{卡}踢球，{挖}一用力，球飞进了有水的沟里。{卡}够不着，急得叮铃铃。{挖}伸出铲斗把球捞上来，大家又一起玩球。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320', WATER = '#7FC4EE';
  const R = 44; // the ball's radius

  // ---------- local props ----------
  // this book's ball: mostly red, with white seams
  const redBall = (x, y, r = 44) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#E0352B" stroke="${INK}" stroke-width="${Math.max(5, r * 0.16)}"/>` +
    `<path d="M ${x - r * 0.95} ${y + r * 0.05} Q ${x} ${y - r * 0.4} ${x + r * 0.95} ${y + r * 0.05} M ${x - r * 0.05} ${y - r * 0.95} Q ${x - r * 0.45} ${y + r * 0.1} ${x + r * 0.05} ${y + r * 0.95}" fill="none" stroke="#FFFFFF" stroke-width="${Math.max(4, r * 0.13)}" stroke-linecap="round"/>` +
    `<circle cx="${x + r * 0.42}" cy="${y - r * 0.5}" r="${r * 0.12}" fill="#FFFFFF" opacity=".8"/>`;
  // the ditch with water in it, from DX0 to DX1 (the right side of the field); the water is low, deep in the ditch
  const DX0 = 1400, DX1 = 1780, WY = G + 80; // WY = water surface
  const ditchBack = () =>
    `<path d="M ${DX0} ${G - 2} L ${DX0 + 18} 712 L ${DX1 - 18} 712 L ${DX1} ${G - 2} Z" fill="#7A5634" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  const ditchWater = (color = WATER) =>
    `<path d="M ${DX0 + 10} ${WY} L ${DX0 + 18} 712 L ${DX1 - 18} 712 L ${DX1 - 10} ${WY} Z" fill="${color}" opacity=".92"/>` +
    `<path d="M ${DX0 + 10} ${WY} H ${DX1 - 10}" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M ${DX0 + 40} ${WY + 34} q 14 -10 28 0 t 28 0 M ${DX1 - 110} ${WY + 50} q 14 -10 28 0 t 28 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`;
  // the ball floating in the middle of the ditch: drawn between the back of the ditch and the water so its bottom is under water
  const BALL_IN = { x: 1590, y: WY - 22 };
  const ditch = (ballIn = false, ripples = false) => ditchBack() +
    (ballIn ? redBall(BALL_IN.x, BALL_IN.y, R) : '') + ditchWater() +
    (ripples ? [80, 110].map(r => `<ellipse cx="${BALL_IN.x}" cy="${WY + 4}" rx="${r}" ry="${r * 0.18}" fill="none" stroke="#FFFFFF" stroke-width="5"/>`).join('') : '');
  // a ball resting on the ground at x
  const ballOn = (x, r = R, base = G) => redBall(x, base - r + 4, r);
  // a dashed trail behind a moving ball, along path d
  const trail = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-dasharray="4 22"/>`;

  const day = (extra = '', opts = {}) => S.sky() + S.sun(240, 100, 54) + S.cloud(760, 110, 0.9) + S.cloud(1500, 80, 0.8) +
    S.flat(G) + ditch(opts.ballIn, opts.ripples) + extra;

  // where everyone stands
  const WA = { cx: 420, base: G, w: 620 };                 // {挖} on the left, playing
  const KC = { cx: 1100, base: G, w: 440, flip: true };   // {卡} facing {挖}
  const KC_EDGE = { cx: 1180, base: G, w: 440 };          // {卡} stopped back from the edge, looking down at the ball
  const WA_EDGE = { cx: 1290, base: G, w: 700 };          // {挖} at the edge, bucket over the ball
  const KC_SIDE = { cx: 600, base: G, w: 440 };           // {卡} moved aside to watch
  const WA_TALK = { cx: 1100, base: G, w: 700, flip: true }; // {挖} next to the ditch, turned to {卡}
  const bkW = S.at('wajueji', WA, 'bucket');
  const bkE = S.at('wajueji', WA_EDGE, 'bucket');
  const bell = (o) => S.at('kache', o, 'bell');
  // the ball sitting in {挖}'s bucket at the ditch. Drawn in {挖}'s own 600 x 340 canvas (actor option front): the ball, then the
  // same bucket (and its teeth) drawn again over its lower half, exactly where the real bucket is
  const BUCKET_FRONT = `<path d="M 486 190 Q 556 196 548 254 Q 536 292 488 286 L 462 264 Z" fill="#9A958E" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    `<path d="M 466 262 L 440 252 L 470 274 Z M 474 276 L 448 272 L 480 284 Z" fill="#D5D3CF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  const waWithBall = () => A('wajueji', Object.assign({}, WA_EDGE, { front: redBall(520, 196, 36) + BUCKET_FRONT }));

  const book = {
    title: '球掉进沟里了', word: '球', cars: ['wajueji', 'kache'],
    sub: '{挖}和{卡}的故事　新字：球',
    cover: {
      label: '{挖:车}和{卡:车}在草地上踢一个红白的球，{卡}的铃铛叮铃铃响。右边有一条有水的沟。',
      scene: day(A('wajueji', WA) + ballOn(830) + S.motion(770, G - 40, 0, 2, 60) + A('kache', KC) +
        S.sfx('叮铃铃！', bell(KC).x + 40, bell(KC).y - 70, 70, 6)),
      note: '陪读提示：指一指：球在哪里？沟在哪里？'
    },
    pages: [
      {
        lines: ['{挖}有一个球，', '红红的，圆圆的。'],
        label: '{挖:车}在草地上，铲斗前面放着一个红白相间的圆球。',
        scene: day(A('wajueji', WA) + ballOn(bkW.x + 30, 56)),
        note: '球是什么颜色的？圆圆的，像什么？'
      },
      {
        lines: ['{挖}踢球，', '{卡}接球。'],
        label: '{挖:车}用铲斗把球踢出去，球在草地上滚向{卡:车}，{卡}在对面等着接球。',
        scene: day(A('wajueji', WA) + A('kache', KC) + trail(`M ${bkW.x + 20} ${G - 20} L 860 ${G - 20}`) + ballOn(880) +
          S.motion(800, G - 60, 0, 2, 60)),
        note: '球滚到谁那里去了？'
      },
      {
        lines: ['叮铃铃！', '{卡}把球推回来。'],
        label: '{卡:车}用车头把球推回去，铃铛叮铃铃地响。球往{挖}那边滚。',
        scene: day(A('wajueji', WA) + A('kache', KC) + ballOn(780) + trail(`M 900 ${G - 20} L 830 ${G - 20}`) +
          S.sfx('叮铃铃！', bell(KC).x + 40, bell(KC).y - 70, 70, 6)),
        note: '学一学小卡车的铃声：叮铃铃！'
      },
      {
        lines: ['{挖}用力一踢——', '球飞得好远！'],
        label: '{挖:车}用力一踢，球高高地飞过{卡:车}的头顶，往右边的沟飞去。{卡}抬头看，很惊讶。',
        scene: day(A('wajueji', WA) + A('kache', Object.assign({ expr: 'surprised' }, KC)) +
          trail(`M ${bkW.x + 30} ${bkW.y - 20} Q 1000 0 1330 150`) + redBall(1360, 170, R) +
          S.sfx('嘭！', bkW.x + 70, bkW.y - 70, 80, -6)),
        note: '球飞到哪里去了？'
      },
      {
        lines: ['咕噜噜，咕噜噜，', '球滚进了沟里！'],
        label: '球落下来，在地上咕噜噜地滚，扑通一声滚进了有水的沟里，漂在水上。{卡:车}转过来看，吓了一跳。',
        scene: day(A('wajueji', Object.assign({ expr: 'surprised' }, WA)) + A('kache', { cx: 1100, base: G, w: 440, expr: 'surprised' }) +
          trail(`M 1330 ${G - 20} L ${BALL_IN.x - 40} ${G - 20}`) +
          [[-70, -70, -30], [70, -70, 30], [0, -96, 0]].map(([dx, dy, r]) => S.drop(BALL_IN.x + dx, BALL_IN.y + dy, 1.1, r)).join('') +
          S.sfx('扑通！', BALL_IN.x + 40, 300, 84, 6), { ballIn: true, ripples: true }),
        note: '球掉到哪里了？'
      },
      {
        lines: ['沟里有水，', '{卡}够不着球。'],
        label: '{卡:车}开到沟前停下，低头看沟里的球。沟很深，球漂在下面的水上，{卡}太小了，够不着。',
        scene: day(A('kache', Object.assign({ expr: 'worried' }, KC_EDGE)) + S.sweat(1060, 360, 1.2), { ballIn: true }),
        note: '小卡车为什么够不着？'
      },
      {
        lines: ['叮铃铃，叮铃铃！', '{卡}好着急。'],
        label: '{卡:车}转过头，对着远处的{挖}使劲地摇铃铛：快来帮忙！',
        scene: day(A('wajueji', Object.assign({ expr: 'surprised' }, WA)) +
          A('kache', Object.assign({ expr: 'sad', flip: true }, KC_EDGE)) +
          S.sfx('叮铃铃！', bell(Object.assign({ flip: true }, KC_EDGE)).x - 40, bell(Object.assign({ flip: true }, KC_EDGE)).y - 70, 72, -6), { ballIn: true }),
        note: '小卡车在说什么？（快来帮忙！）'
      },
      {
        lines: ['{挖}说：“别怕，', '我有长手臂！”'],
        label: '{挖:车}开到沟边，转过来对{卡}说话。{卡}让到一边，看着{挖}。',
        scene: day(A('kache', Object.assign({ expr: 'worried' }, KC_SIDE)) +
          A('wajueji', WA_TALK), { ballIn: true }),
        note: '挖掘机的长手臂在哪里？指一指！'
      },
      {
        lines: ['{挖}伸出铲斗，', '慢慢地，捞呀捞。'],
        label: '{挖:车}把长手臂伸到沟里，铲斗慢慢地去捞水上的球。{卡}在旁边看。',
        scene: day(A('kache', Object.assign({ expr: 'worried' }, KC_SIDE)) + A('wajueji', WA_EDGE) +
          S.arrow(bkE.x + 110, bkE.y - 40, bkE.x + 60, BALL_IN.y - 10, bkE.x + 130, BALL_IN.y - 30), { ballIn: true, ripples: true }),
        note: '慢慢来，捞呀捞！'
      },
      {
        lines: ['捞上来了！', '球在铲斗里！'],
        label: '球被捞上来了，在{挖}的铲斗里，还往下滴水。{卡:车}开心地笑。',
        scene: day(A('kache', KC_SIDE) + waWithBall() + S.heart(720, 330, 1) +
          [[-20, 40], [30, 70], [-40, 100]].map(([dx, dy]) => S.drop(bkE.x + dx, bkE.y + dy, 0.9)).join('')),
        note: '球在哪里？'
      },
      (() => {
        const o = { cx: 560, base: G, w: 480, behind: redBall(225, 150, 52) };
        return {
          lines: ['球放进车斗里，', '{卡}笑了：叮铃铃！'],
          label: '{挖:车}把球放进{卡:车}的车斗里。{卡}开心地摇铃铛，头上有小红心。',
          scene: day(A('kache', o) + A('wajueji', WA_TALK) +
            S.sfx('叮铃铃！', bell(o).x - 60, bell(o).y - 70, 70, -6) + S.heart(380, 260, 1)),
          note: '球放在哪里了？（车斗里）'
        };
      })(),
      {
        lines: ['{挖}和{卡}，', '一起玩球！'],
        label: '回到草地上，{挖:车}和{卡:车}面对面，又开开心心地踢球。',
        scene: day(A('wajueji', WA) + A('kache', KC) + ballOn(840) + S.motion(790, G - 40, 0, 2, 60) +
          S.heart(420, 200, 1) + S.heart(1150, 220, 0.9)),
        note: '你喜欢和谁一起玩球？'
      },
      {
        lines: ['天黑了，', '球也要睡觉啦。'],
        label: '晚上，月亮出来了，沟里的水也变黑了。{挖:车}和{卡:车}困了，球放在{卡}的车斗里，一起睡觉。',
        scene: S.sky('#263A5C') + S.moon(1700, 120, 50) + S.stars([[300, 100], [700, 160, 0.8], [1150, 90], [1450, 190, 0.7]]) +
          S.flat(G, '#4A7A44') + ditchBack() + ditchWater('#2E4F72') +
          A('wajueji', Object.assign({ expr: 'sleepy' }, WA)) + A('kache', Object.assign({ expr: 'sleepy', behind: redBall(375, 150, 52) }, KC)),
        note: '睡觉前，你把玩具放在哪里？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“球”？',
      note: '答案：正文里一共 11 个“球”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">${redBall(310, 310, 210)}</svg>`
    }
  };
  Book.define(Object.assign({ id: 'qiu' }, book));
})();

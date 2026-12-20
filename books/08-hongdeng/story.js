/* 《红灯停》 可定制书架 8 · 新词：红灯  (故事: docs/十个新故事.md 第 3 个)
   用到的车：挖掘机、小卡车、警车
   {警:全}教规则，{挖}拦住要冲过去的{卡}。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320';
  const NIGHT = '#263A5C', NIGHT_GRASS = '#4A7A44';
  const day = (extra = '') => S.sky() + S.sun(1780, 100, 56) + S.cloud(420, 110, 1) + S.cloud(780, 80, 0.8) + S.flat(G) + extra;
  const night = (extra = '') => S.sky(NIGHT) + S.moon(1760, 110, 50) +
    S.stars([[160, 90], [480, 160, 0.8], [820, 70], [1000, 160, 0.7], [1400, 60, 0.9]]) + S.flat(G, NIGHT_GRASS) + extra;

  // the crossing: a grey road patch from x0 to x1 below the ground line, with white zebra stripes
  const crossing = (x0, x1) => {
    const n = Math.floor((x1 - x0 - 30) / 76);
    const pad = (x1 - x0 - (n * 76 - 36)) / 2;
    return `<rect x="${x0}" y="${G}" width="${x1 - x0}" height="170" fill="#8F8A84" stroke="${INK}" stroke-width="7"/>` +
      Array.from({ length: n }, (_, i) => `<rect x="${x0 + pad + i * 76}" y="${G + 22}" width="40" height="96" rx="6" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`).join('');
  };

  // a traffic light standing on the ground at x. lit: 'red' | 'yellow' | 'green' | 'all'. Unlit lamps are dim.
  const LAMPS = [['red', '#E0352B', '#6B4A46'], ['yellow', '#F2C230', '#6E6650'], ['green', '#4CB04A', '#4A5E4E']];
  const lampY = (base, s, i) => base - (250 + 230) * s + (40 + i * 75) * s;
  const tlight = (x, lit = 'red', s = 1, base = G) => {
    const top = base - (250 + 230) * s;
    return `<rect x="${x - 34 * s}" y="${base - 16 * s}" width="${68 * s}" height="${20 * s}" rx="${6 * s}" fill="#5E5A56" stroke="${INK}" stroke-width="6"/>` +
      `<rect x="${x - 12 * s}" y="${base - 254 * s}" width="${24 * s}" height="${242 * s}" fill="#7A7570" stroke="${INK}" stroke-width="7"/>` +
      `<rect x="${x - 58 * s}" y="${top}" width="${116 * s}" height="${230 * s}" rx="${22 * s}" fill="#3B3734" stroke="${INK}" stroke-width="8"/>` +
      LAMPS.map(([name, on, off], i) => {
        const y = lampY(base, s, i), isOn = lit === 'all' || lit === name;
        return (isOn ? `<circle cx="${x}" cy="${y}" r="${54 * s}" fill="${on}" opacity=".35"/>` : '') +
          `<circle cx="${x}" cy="${y}" r="${29 * s}" fill="${isOn ? on : off}" stroke="${INK}" stroke-width="6"/>` +
          (isOn ? `<path d="M ${x - 14 * s} ${y - 10 * s} q ${6 * s} ${-10 * s} ${16 * s} ${-12 * s}" fill="none" stroke="#FFFFFF" stroke-width="${6 * s}" stroke-linecap="round" opacity=".8"/>` : '');
      }).join('');
  };

  // a big truck (no face) with an orange cab and a grey box, facing right; drawn in a 600 x 340 box like the characters
  const bigTruck = (cx, base, w = 600, flip = false) => {
    const k = w / 600;
    const wheel = (x) => `<circle cx="${x}" cy="292" r="38" fill="#3A3633" stroke="${INK}" stroke-width="8"/><circle cx="${x}" cy="292" r="14" fill="#C9C2B6" stroke="${INK}" stroke-width="5"/>`;
    const body = `<rect x="20" y="56" width="368" height="194" rx="12" fill="#B4AFA8" stroke="${INK}" stroke-width="8"/>` +
      `<path d="M 60 96 H 348 M 60 150 H 348 M 60 204 H 348" stroke="#8F8A84" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M 396 250 V 130 Q 396 108 418 108 H 500 Q 530 108 546 140 L 572 196 Q 578 208 578 222 V 250 Z" fill="#FF8A3D" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      `<path d="M 424 128 H 496 Q 512 128 520 144 L 538 186 H 424 Z" fill="#BFE0F0" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
      `<rect x="562" y="210" width="20" height="22" rx="5" fill="#FFE27A" stroke="${INK}" stroke-width="5"/>` +
      `<rect x="14" y="244" width="574" height="26" rx="8" fill="#3A3633" stroke="${INK}" stroke-width="7"/>` +
      wheel(110) + wheel(250) + wheel(490);
    const inner = flip ? `<g transform="translate(600 0) scale(-1 1)">${body}</g>` : body;
    return `<g transform="translate(${cx - w / 2} ${base - 330 * k}) scale(${k})">${inner}</g>`;
  };

  const book = {
    id: 'hongdeng',
    title: '红灯停', word: '红灯', cars: ['wajueji', 'kache', 'jingche'], sub: '{挖}和{警:全}的故事　新词：红灯',
    cover: {
      label: '路口的红绿灯亮着红灯，{警:车}、{挖:车}和{卡:车}排着队，停在斑马线前面等一等。',
      scene: day(crossing(1430, 1720) + S.flowers(1780, 1890, G - 6, 2, 0.8) + tlight(1370, 'red', 1.05) +
        A('kache', { cx: 210, base: G, w: 380 }) + A('wajueji', { cx: 640, base: G, w: 450 }) +
        A('jingche', { cx: 1070, base: G, w: 400 })),
      note: '陪读提示：每次读到红色的“红灯”，指一指这两个字，再指一指画面里亮着的红灯。'
    },
    pages: [
      {
        lines: ['路口有三个灯：', '红灯，黄灯，绿灯。'],
        label: '路口立着一个大大的红绿灯，红、黄、绿三个灯都亮着，旁边标着 1、2、3。{挖:车}抬头看。',
        scene: day(crossing(1340, 1920) + tlight(1180, 'all', 1.1) +
          [0, 1, 2].map(i => S.numberTag(i + 1, 1330, lampY(G, 1.1, i), 38)).join('') +
          A('wajueji', { cx: 560, base: G, w: 600, expr: 'surprised' })),
        note: '从上往下指一指：红灯、黄灯、绿灯，一起数“一、二、三”。'
      },
      {
        lines: ['{警:全}说：', '“红灯停，绿灯走。”'],
        label: '{警:车}在右边，面对{挖}和{卡}讲规则；中间的红绿灯亮着红灯。',
        scene: day(crossing(820, 1120) + tlight(970, 'red', 0.95) +
          A('kache', { cx: 210, base: G, w: 390 }) + A('wajueji', { cx: 590, base: G, w: 450 }) +
          A('jingche', { cx: 1500, base: G, w: 480, flip: true })),
        note: '学{警:称}说：“红灯停，绿灯走。”'
      },
      {
        lines: ['红灯亮了，', '大家都停下来。'],
        label: '红灯亮了。{警}、{挖}和{卡}一个跟着一个，都停在斑马线前面。',
        scene: day(crossing(1400, 1720) + S.flowers(1780, 1890, G - 6, 2, 0.8) + tlight(1350, 'red', 1) +
          A('kache', { cx: 200, base: G, w: 380 }) + A('wajueji', { cx: 610, base: G, w: 440 }) +
          A('jingche', { cx: 1060, base: G, w: 420 })),
        note: '数一数，有几辆车停下来了？'
      },
      {
        lines: ['{卡}看见对面的小花，', '想快快跑过去。'],
        label: '路对面开着漂亮的小花，{卡}很喜欢，往前冲；后面的{挖}吃了一惊。红灯还亮着。',
        scene: day(crossing(1300, 1660) + S.flowers(1720, 1880, G - 6, 3, 0.85) + tlight(1260, 'red', 1) +
          A('wajueji', { cx: 420, base: G, w: 470, expr: 'surprised' }) +
          A('kache', { cx: 1000, base: G, w: 410 }) + S.motion(760, 440, 0, 3, 90) +
          S.heart(1500, 330, 1.1) + S.heart(1600, 250, 0.8)),
        note: '{卡}想去哪里？现在是什么灯？'
      },
      {
        lines: ['“{卡}，停！是红灯！”', '{挖}挡在{卡}前面。'],
        label: '{挖}转过身，挡在{卡}和斑马线中间，伸出长手臂拦着。{卡}吃了一惊。红灯亮着。',
        scene: day(crossing(1340, 1700) + S.flowers(1760, 1890, G - 6, 2, 0.8) + tlight(1290, 'red', 1) +
          A('kache', { cx: 400, base: G, w: 410, expr: 'surprised' }) +
          A('wajueji', { cx: 980, base: G, w: 500, flip: true }) +
          S.sfx('停！', 1080, 150, 110, -6)),
        note: '一起伸出手，像{挖}一样说：“停！”'
      },
      {
        lines: ['一辆大车开过去，', '呼——好快呀！'],
        label: '一辆橙色的大卡车从斑马线上飞快地开过去。{挖}挡在前面，{卡}在后面，都吓了一跳。',
        scene: day(crossing(1000, 1740) + tlight(960, 'red', 1) +
          A('kache', { cx: 210, base: G, w: 380, expr: 'surprised' }) + A('wajueji', { cx: 620, base: G, w: 450, expr: 'surprised' }) +
          bigTruck(1430, G, 600) + S.motion(1110, 330, 0, 3, 80) +
          S.sfx('呼——', 1420, 150, 110, -4)),
        note: '学大车的声音：“呼——”，大车开得快不快？'
      },
      {
        lines: ['{卡}吓了一跳。{挖}说：', '“红灯要等一等。”'],
        label: '{卡}吓得出了汗。{挖}转过身，面对{卡}，温和地说：红灯要等。红灯还亮着。',
        scene: day(crossing(1380, 1760) + tlight(1330, 'red', 1) +
          A('kache', { cx: 470, base: G, w: 420, expr: 'worried' }) + S.sweat(620, 370, 1.3) + S.sweat(660, 410, 1) +
          A('wajueji', { cx: 1040, base: G, w: 500, flip: true })),
        note: '{卡}是什么表情？你过马路的时候要怎么做？'
      },
      {
        lines: ['红灯，红灯，', '我们一起数：一，二，三……'],
        label: '大家停在斑马线前面等红灯，天上有 1、2、3 三个数字。',
        scene: day(crossing(1400, 1920) + tlight(1350, 'red', 1) +
          S.numberTag(1, 1560, 230, 50) + S.numberTag(2, 1700, 230, 50) + S.numberTag(3, 1840, 230, 50) +
          A('kache', { cx: 200, base: G, w: 380 }) + A('wajueji', { cx: 610, base: G, w: 440 }) +
          A('jingche', { cx: 1060, base: G, w: 420 })),
        note: '指着 1、2、3，和孩子一起慢慢数。'
      },
      {
        lines: ['绿灯亮了！', '大家一起走。'],
        label: '红绿灯变成绿灯，{警}在前面，{挖}和{卡}跟着，一起开过斑马线。',
        scene: day(crossing(700, 1400) + tlight(250, 'green', 1) + S.flowers(1790, 1890, G - 6, 2, 0.8) +
          A('kache', { cx: 540, base: G, w: 380 }) + A('wajueji', { cx: 990, base: G, w: 440 }) +
          A('jingche', { cx: 1530, base: G, w: 420 }) +
          S.motion(380, 440, 0, 3, 80) + S.motion(800, 420, 0, 3, 80) + S.motion(1320, 430, 0, 3, 80)),
        note: '现在是什么灯？可以走了吗？'
      },
      {
        lines: ['{警:称}说：“{挖}会看红灯，', '还会照顾{卡:称}。”'],
        label: '过了马路，在小花旁边。{警}面对{挖}说话，{挖}很开心，{卡}在{挖}旁边，有两颗爱心。',
        scene: day(S.flowers(1100, 1200, G - 6, 2, 0.8) + S.flowers(1760, 1890, G - 6, 2, 0.8) +
          A('kache', { cx: 270, base: G, w: 400 }) + A('wajueji', { cx: 720, base: G, w: 480 }) +
          A('jingche', { cx: 1480, base: G, w: 480, flip: true }) +
          S.heart(1040, 220, 1.3) + S.heart(1150, 160, 0.9)),
        note: '{挖}是怎么照顾{卡:称}的？'
      },
      {
        lines: ['{卡}也记住了：', '红灯停，红灯停！'],
        label: '{卡}开心地摇着铃铛，旁边的红绿灯亮着红灯。',
        scene: (() => {
          const o = { cx: 700, base: G, w: 680 };
          const b = S.at('kache', o, 'bell');
          return day(tlight(1320, 'red', 1.05) + A('kache', o) + S.sfx('叮铃铃！', b.x - 40, b.y - 70, 84, -6));
        })(),
        note: '和{卡}一起说：“红灯停，红灯停！”'
      },
      {
        lines: ['晚上回家，{挖}指着', '红灯说：“停！”'],
        label: '晚上，月亮和星星出来了。红灯亮亮的，{挖}抬起长手臂指着红灯，{警}和{卡}停在后面。',
        scene: night(crossing(1600, 1920) + tlight(1550, 'red', 1) +
          A('kache', { cx: 220, base: G, w: 400 }) + A('jingche', { cx: 700, base: G, w: 420 }) +
          A('wajueji', { cx: 1220, base: G, w: 490 }) + S.arrow(1380, 360, 1470, 150, 1400, 220) +
          S.sfx('停！', 1180, 240, 100, -6)),
        note: '下次出门，和孩子一起找一找红灯。'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“红灯”？',
      note: '答案：正文里一共 11 个“红灯”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${tlight(310, 'red', 1.15, 590)}
        <path d="M 40 590 H 580" stroke="#262320" stroke-width="12" stroke-linecap="round"/>
      </svg>`
    }
  };
  Book.define(book);
})();

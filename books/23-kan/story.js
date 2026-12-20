/* 《快来看！》 可定制书架 23 · 新字：看  (故事单: 故事单.md)
   用到的车：挖掘机、校车
   雨停了，山顶上的{校}看见天边有彩虹，喊{挖}“快来看！”。{挖}在山下看不见，努力爬上山，和{校}一起看彩虹。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320';

  // ---------- the hill (side view): slope on the left, {校}'s house and {校} on the flat top at the right ----------
  const hill = S.makeHill({ x0: 250, y0: 660, x1: 1100, y1: 280 });
  const TOP = 280;
  const onHill = (key, cx, o = {}) => Object.assign({ cx, base: hill.y(cx), rot: hill.angle(cx) }, o);
  const XIAO_HILL = { cx: 1760, base: TOP, w: 300, flip: true }; // {校} on the hilltop, looking down the slope
  const hillView = (extra = '') => S.sky() + S.sun(1000, 90, 46) + S.cloud(560, 100, 0.8) +
    hill.draw() + S.house(1250, TOP, 0.6) + extra;

  // ---------- on top of the hill, looking out to the far hills; the rainbow is far away at the right ----------
  const top = (extra = '', { bow = true } = {}) => S.sky() + S.sun(1000, 90, 46) + S.cloud(560, 100, 0.8) +
    (bow ? rainbow(1500, 560, 380) : '') + S.farHills(600) + S.flat(600) + edge() + S.house(190, 600, 0.75) + extra;

  // the edge of the hilltop in the bottom-left corner: the ground drops away to the low land far below
  const edge = () => `<path d="M -20 618 Q 300 626 600 720 L -20 720 Z" fill="#B9DE9A" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    S.tree(70, 690, 0.3) + S.tree(190, 705, 0.26) + S.tree(330, 716, 0.22);
  // a rainbow standing on (cx, cy) with outer radius r; draw it before the far hills so its feet go behind them
  function rainbow(cx, cy, r) {
    const cols = ['#E0352B', '#FF8A3D', '#F2C230', '#6FB24A', '#2F6FD0', '#8A5CC8'], bw = 22;
    const arc = (rr, color, sw) => `<path d="M ${cx - rr} ${cy} A ${rr} ${rr} 0 0 1 ${cx + rr} ${cy}" fill="none" stroke="${color}" stroke-width="${sw}"/>`;
    const mid = r - bw * (cols.length - 1) / 2;
    return arc(mid, INK, bw * cols.length + 12) + cols.map((c, i) => arc(r - i * bw, c, bw)).join('');
  }
  // a grey rain cloud drifting away
  const greyCloud = (x, y, s = 1) => S.cloud(x, y, s).replace('fill="#FFFFFF"', 'fill="#C9CDD3"');
  // a point of a character on the slope: S.at, then turned with the character
  function atRot(key, o, p) {
    const q = S.at(key, o, p), t = (o.rot || 0) * Math.PI / 180, dx = q.x - o.cx, dy = q.y - o.base;
    return { x: o.cx + dx * Math.cos(t) - dy * Math.sin(t), y: o.base + dx * Math.sin(t) + dy * Math.cos(t) };
  }

  const book = {
    title: '快来看！', word: '看', cars: ['wajueji', 'xiaoche'],
    sub: '{挖}和{校}的故事　新字：看',
    cover: {
      label: '山顶上，{挖:车}和{校:车}并排站着，一起看天边一道大大的彩虹。',
      scene: top(A('wajueji', { cx: 620, base: 600, w: 460 }) + A('xiaoche', { cx: 1040, base: 600, w: 440 }) +
        S.heart(820, 250, 1.1)),
      note: '陪读提示：每次读到红色的“看”，就用手指指一指眼睛。'
    },
    pages: [
      {
        lines: ['{校}住在山顶上。', '雨停了，太阳出来了。'],
        label: '山顶上，{校:车}停在小房子旁边，地上有小水坑，灰色的雨云飘走了，太阳出来了。',
        scene: S.sky() + S.sun(1000, 90, 46) + greyCloud(1500, 120, 1.3) + greyCloud(1780, 210, 0.9) +
          S.farHills(600) + S.flat(600) + edge() + S.house(190, 600, 0.75) +
          S.puddle(900, 1180, 606) + S.puddle(1350, 1560, 640, 16) +
          A('xiaoche', { cx: 720, base: 600, w: 560 }),
        note: '问一问：雨停了，天上出来了什么？（太阳）'
      },
      {
        lines: ['{校}往天边一看：', '“哇！”'],
        label: '{校:车}睁大眼睛看着天边：远处的小山上出现了一道彩虹。',
        scene: top(A('xiaoche', { cx: 720, base: 600, w: 560, expr: 'surprised' }) + S.sfx('哇！', 1130, 330, 110, -6)),
        note: '{校}看见了什么？指一指彩虹。'
      },
      {
        lines: ['{校}喊：“{挖}，', '快来看！快来看！”'],
        label: '从侧面看这座山：山顶上{校:车}朝山下大声喊，山脚下小小的{挖:车}听见了。',
        scene: hillView(A('xiaoche', XIAO_HILL) + S.sfx('快来看！', 1700, 96, 76, -4) +
          A('wajueji', { cx: 150, base: 660, w: 300 })),
        note: '一起大声喊：快来看！快来看！'
      },
      {
        lines: ['{挖}在山下，', '什么也看不见。'],
        label: '{挖:车}在山脚下抬头往上看，只看见高高的山坡，头上冒出一个问号。',
        scene: hillView(A('xiaoche', XIAO_HILL) + A('wajueji', { cx: 170, base: 660, w: 340, expr: 'worried' }) +
          S.sfx('？', 330, 380, 130, 0)),
        note: '{挖}为什么看不见？（山太高了，挡住了）'
      },
      (() => {
        const o = onHill('wajueji', 430, { w: 360 });
        return {
          lines: ['“我要上山去看！”', '{挖}开始爬山。'],
          label: '{挖:车}开上了山坡，后面有速度线，{校:车}在山顶上等着。',
          scene: hillView(A('xiaoche', XIAO_HILL) + A('wajueji', o) +
            S.motion(240, hill.y(240) - 120, hill.angle(400), 3, 90)),
          note: '{挖}要去哪里？指一指山顶。'
        };
      })(),
      (() => {
        const o = onHill('wajueji', 620, { w: 360, expr: 'worried' }), c = atRot('wajueji', o, 'hat');
        return {
          lines: ['山好高，坡好陡，', '{挖}累了。'],
          label: '{挖:车}爬到半山腰，很累，在冒汗。',
          scene: hillView(A('xiaoche', XIAO_HILL) + A('wajueji', o) +
            S.sweat(c.x - 60, c.y + 10, 1.3) + S.sweat(c.x - 100, c.y + 50, 1)),
          note: '{挖}是什么表情？（很累）'
        };
      })(),
      {
        lines: ['{校}说：“{挖}，加油！', '再爬一点就看见了！”'],
        label: '{校:车}在山顶上给{挖}加油，{挖:车}又往上爬了一点。',
        scene: hillView(A('xiaoche', XIAO_HILL) + S.sfx('加油！', 1720, 96, 76, -4) +
          A('wajueji', onHill('wajueji', 780, { w: 360 }))),
        note: '一起给{挖}加油：加油！加油！'
      },
      (() => {
        const o = onHill('wajueji', 900, { w: 360 }), b = atRot('wajueji', o, 'bucketBottom');
        return {
          lines: ['{挖}用长手臂，', '一下，一下，往上爬。'],
          label: '{挖:车}把长手臂的铲斗扎进前面的山坡里，一下一下拉着自己往上爬，铲斗边上扬起小土块。',
          scene: hillView(A('xiaoche', XIAO_HILL) + A('wajueji', o) + S.dust(b.x + 10, b.y + 6, 0.9)),
          note: '指一指{挖}的长手臂。'
        };
      })(),
      {
        lines: ['到山顶了！', '{挖}抬头一看——'],
        label: '{挖:车}爬上了山顶，开过小房子，停在{校:车}旁边，睁大眼睛往前看；{校}开心地等着。',
        scene: hillView(A('wajueji', { cx: 1460, base: TOP, w: 300, expr: 'surprised' }) +
          A('xiaoche', Object.assign({}, XIAO_HILL, { flip: false })) + S.heart(1760, 100, 1)),
        note: '猜一猜：{挖}看见了什么？翻过去看看！'
      },
      {
        lines: ['天边有一道彩虹！', '好大，好漂亮！'],
        label: '在山顶上往远处看：天边的小山上有一道大大的彩虹。{挖:车}和{校:车}站在山顶上。',
        scene: top(A('wajueji', { cx: 560, base: 600, w: 460, expr: 'surprised' }) + A('xiaoche', { cx: 960, base: 600, w: 420 })),
        note: '数一数：彩虹有几种颜色？'
      },
      {
        lines: ['“{校}，你看！”', '“看见了，看见了！”'],
        label: '{挖:车}用长手臂指着彩虹（一个箭头从铲斗指向彩虹），{校:车}笑着回答。',
        scene: (() => { const o = { cx: 560, base: 600, w: 460 }, t = S.at('wajueji', o, 'bucket'); return top(A('wajueji', o) + A('xiaoche', { cx: 960, base: 600, w: 420 }) +
          S.arrow(t.x + 30, t.y - 40, 1170, 280, 860, 230)); })(),
        note: '你看见过彩虹吗？在哪里看见的？'
      },
      {
        lines: ['{挖}和{校}一起看，', '看呀看，看不够。'],
        label: '{挖:车}和{校:车}靠在一起看彩虹，头上飘着小红心。',
        scene: top(A('wajueji', { cx: 600, base: 600, w: 460 }) + A('xiaoche', { cx: 980, base: 600, w: 420 }) +
          S.heart(780, 250, 1.2) + S.heart(880, 200, 0.8)),
        note: '学一学：用手做一个小望远镜，看一看。'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“看”？',
      note: '答案：正文里一共 14 个“看”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${rainbow(310, 420, 280)}
        <path d="M 0 420 H 620 V 620 H 0 Z" fill="${S.colors.grass}" stroke="${INK}" stroke-width="8"/>
        <g transform="translate(130 300)">${Cars.draw('wajueji', { width: 360 })}</g>
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'kan' }, book));
})();

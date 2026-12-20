/* 《长长的手》 可定制书架 19 · 新词：手  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车
   {卡}的皮球卡在树上，够不着。{挖}伸出长长的手（长手臂），把球拿下来，还给{卡}。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320';
  const sky = () => S.sky() + S.sun(1790, 96, 54) + S.cloud(420, 110, 1) + S.cloud(760, 70, 0.7);

  // ---------- {挖} with its long arm in any pose ----------
  // The car is drawn as usual, but its own arm is cut away and a new arm is drawn behind the body:
  // shoulder (330,196) -> elbow -> wrist, in the car's 600 x 340 canvas (facing right; flip mirrors it).
  // rot turns the bucket around the wrist (0 = as drawn, opening to the left; 90 = opening up).
  // load: 'ball' = the ball sits in the bucket. Returns { svg, P(x,y) -> scene point, mouth = scene point of the bucket's opening }
  let clipN = 0;
  const limb = (d, color, w) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hub = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F2C230" stroke="${INK}" stroke-width="6"/>` +
    [0, 120, 240].map(a => { const t = (a - 90) * Math.PI / 180; return `<circle cx="${x + Math.cos(t) * r * 0.45}" cy="${y + Math.sin(t) * r * 0.45}" r="${r * 0.14}" fill="${INK}"/>`; }).join('');
  const bucketPath = `<path d="M 486 190 Q 556 196 548 254 Q 536 292 488 286 L 462 264 Z" fill="#9A958E" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    `<path d="M 466 262 L 440 252 L 470 274 Z M 474 276 L 448 272 L 480 284 Z" fill="#D5D3CF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  function digger(o, { elbow = [434, 74], wrist = [497, 204], rot = 0, load = '' } = {}) {
    const w = o.w, h = w * 340 / 600, k = w / 600, id = 'shouarm' + (++clipN), body = Family.heroColor().body;
    const [sx, sy] = [330, 196], [ex, ey] = elbow, [wx, wy] = wrist;
    const P = (X, Y) => ({ x: o.cx - w / 2 + (o.flip ? 600 - X : X) * k, y: o.base - (330 - Y) * k });
    const t = rot * Math.PI / 180, turn = ([X, Y]) => [wx + (X - 497) * Math.cos(t) - (Y - 204) * Math.sin(t), wy + (X - 497) * Math.sin(t) + (Y - 204) * Math.cos(t)];
    const m = turn([462, 228]);
    const inBucket = load === 'ball' ? S.ball(448, 228, 44) : '';
    const bucket = `<g transform="translate(${wx - 497} ${wy - 204}) rotate(${rot} 497 204)">` + inBucket + bucketPath + `</g>`;
    const px = sx + (ex - sx) * 0.55, py = sy + (ey - sy) * 0.55;
    const arm = `<line x1="350" y1="252" x2="${px}" y2="${py}" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>` +
      `<line x1="350" y1="252" x2="${px}" y2="${py}" stroke="#D5D3CF" stroke-width="9" stroke-linecap="round"/>` +
      limb(`M ${sx} ${sy} L ${ex} ${ey} L ${wx} ${wy}`, body, 30) + hub(ex, ey, 11) + bucket + hub(wx, wy, 10);
    const keep = o.flip ? `<rect x="${248 * k}" y="${-2000}" width="${4000}" height="${4000}"/>` : `<rect x="${-4000}" y="${-2000}" width="${4000 + 352 * k}" height="${4000}"/>`;
    const svg = `<g transform="translate(${o.cx} ${o.base}) translate(${-w / 2} ${-h * 330 / 340})">` +
      `<defs><clipPath id="${id}" clipPathUnits="userSpaceOnUse">${keep}</clipPath></defs>` +
      `<svg width="${w}" height="${h}" viewBox="0 0 600 340" overflow="visible">${o.flip ? `<g transform="translate(600 0) scale(-1 1)">${arm}</g>` : arm}</svg>` +
      `<g clip-path="url(#${id})">${Cars.draw('wajueji', Object.assign({}, o, { width: w, cx: undefined, base: undefined }))}</g></g>`;
    return { svg, P, mouth: P(m[0], m[1]) };
  }

  // ---------- the tree with the ball in it ----------
  // trunk at TX; a branch reaches out to the left, and the ball gets stuck in its leaves at BALL
  const TX = 1390, BALL = { x: 1075, y: 180, r: 42 };
  function bigTree({ ball = true, shake = false } = {}) {
    const wood = '#B7793F', leaf = '#4E9A3A';
    const branch = (d, wd) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${wd + 14}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${wood}" stroke-width="${wd}" stroke-linecap="round"/>`;
    const blob = (list) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 7}" fill="${INK}"/>`).join('') +
      list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 1}" fill="${leaf}"/>`).join('');
    return `<path d="M ${TX - 60} ${G + 4} Q ${TX - 38} ${G - 10} ${TX - 36} ${G - 60} L ${TX - 30} ${G - 330} L ${TX + 30} ${G - 330} L ${TX + 36} ${G - 60} Q ${TX + 38} ${G - 10} ${TX + 60} ${G + 4} Z" fill="${wood}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      branch(`M ${TX - 10} ${G - 280} Q ${TX - 150} ${G - 310} ${BALL.x - 10} ${BALL.y + 60}`, 26) +
      blob([[TX, 190, 140], [TX - 130, 245, 88], [TX + 140, 235, 95], [TX + 60, 112, 85], [TX - 70, 122, 80]]) +
      blob([[BALL.x - 40, BALL.y + 20, 62], [BALL.x + 50, BALL.y + 10, 58]]) +
      `<path d="M ${TX - 60} 160 q 30 -26 60 0 M ${TX + 70} 210 q 30 -26 60 0" fill="none" stroke="#6DB650" stroke-width="8" stroke-linecap="round"/>` +
      (ball ? S.ball(BALL.x, BALL.y, BALL.r) : '') +
      (shake ? S.shake(BALL.x, BALL.y + 20, 110) : '');
  }
  const scene = (extra = '', opts = {}) => sky() + S.flat(G) + bigTree(opts) + extra;

  // a thought bubble at (x, y): {卡} thinks of a long arm
  const thought = (x, y, tail) =>
    [[tail.x, tail.y, 10], [(tail.x * 2 + x) / 3, (tail.y * 2 + y) / 3 + 20, 16]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="${INK}" stroke-width="6"/>`).join('') +
    `<ellipse cx="${x}" cy="${y}" rx="190" ry="120" fill="#FFFFFF" stroke="${INK}" stroke-width="7"/>` +
    limb(`M ${x - 120} ${y + 70} L ${x - 30} ${y - 60} L ${x + 60} ${y + 10}`, Family.heroColor().body, 22) +
    `<g transform="translate(${x + 60 - 497 * 0.6} ${y + 10 - 204 * 0.6}) scale(0.6)">${bucketPath}</g>` +
    S.sfx('？', x + 130, y - 20, 90, 0);

  // where everyone stands
  const KA_PLAY = { cx: 600, base: G, w: 420 };                 // playing ball on the grass
  const KA_TREE = { cx: 1080, base: G, w: 420, flip: true };    // under the ball, looking up
  const KA_SIDE = { cx: 1700, base: G, w: 400, flip: true };    // out of the way, right of the tree
  const WA = { cx: 700, base: G, w: 600 };                      // {挖} under the branch, facing right

  const book = {
    title: '长长的手', word: '手', cars: ['wajueji', 'kache'],
    sub: '{挖}和{卡}的故事　新词：手',
    cover: (() => {
      const d = digger(WA, { elbow: [540, -70], wrist: [698, 8], rot: 90 });
      return {
        label: '{挖:车}在大树下伸长了手臂，铲斗正好接住卡在树枝上的皮球；{卡:车}在树的右边看着。',
        scene: scene(A('kache', KA_SIDE) + d.svg),
        note: '陪读提示：指一指挖掘机的“手”在哪里——就是那只长长的手臂。'
      };
    })(),
    pages: [
      {
        lines: ['{卡}在草地上', '玩皮球。'],
        label: '{卡:车}在大树旁边的草地上，用车头顶着一个红白皮球玩。',
        scene: scene(A('kache', KA_PLAY) + S.ball(960, G - 46, 46) + S.motion(900, G - 60, 0, 2, 60), { ball: false }),
        note: '小卡车在玩什么？'
      },
      {
        lines: ['咚！球飞上了树，', '卡在树枝上了。'],
        label: '皮球一下飞得高高的，落在大树伸出来的树枝上，卡在叶子中间。{卡}吓了一跳。',
        scene: scene(A('kache', Object.assign({ expr: 'surprised' }, KA_PLAY)) +
          `<path d="M 960 ${G - 60} Q 980 120 ${BALL.x} ${BALL.y + 40}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 26"/>` +
          S.sfx('咚！', 860, 330, 96, -6), { shake: true }),
        note: '球去哪儿了？指一指。'
      },
      (() => {
        const o = Object.assign({}, KA_TREE, { expr: 'worried', flip: false }), b = S.at('kache', o, 'bell');
        return {
          lines: ['{卡}够呀够，', '够不着。'],
          label: '{卡:车}开到树枝下面，朝着大树抬头看皮球，可是皮球太高了，差得好远。',
          scene: scene(A('kache', o) + S.sweat(b.x - 70, b.y + 10, 1.3) +
            `<path d="M ${BALL.x} ${BALL.y + 60} V ${b.y - 30}" stroke="${INK}" stroke-width="7" stroke-dasharray="4 22" stroke-linecap="round"/>`),
          note: '球高不高？小卡车够得着吗？'
        };
      })(),
      (() => {
        const o = Object.assign({ expr: 'sad' }, KA_TREE);
        return {
          lines: ['{卡}没有手，', '也没有长手臂。'],
          label: '{卡:车}很难过。{卡}想：要是有一只长长的手臂就好了（想的泡泡里是一只长手臂）。',
          scene: scene(A('kache', o) + thought(540, 270, { x: 860, y: 400 })),
          note: '小卡车有手吗？谁有长长的手臂？'
        };
      })(),
      (() => {
        const o = Object.assign({ expr: 'happy' }, KA_TREE), b = S.at('kache', o, 'bell');
        return {
          lines: ['叮铃铃，叮铃铃！', '{挖}开来了。'],
          label: '{卡:车}摇铃铛叫人，{挖:车}从左边开过来了。',
          scene: scene(A('kache', o) + S.sfx('叮铃铃！', b.x + 10, b.y - 70, 76, -6) +
            A('wajueji', { cx: 330, base: G, w: 520 }) + S.motion(80, G - 140, 0, 3, 70)),
          note: '谁来了？'
        };
      })(),
      {
        lines: ['{挖}说：', '“我有长长的手！”'],
        label: '{挖:车}开到树枝下面，伸出长长的手臂给大家看。{卡}让到树的右边。',
        scene: scene(A('kache', KA_SIDE) + A('wajueji', WA)),
        note: '指一指：挖掘机的手在哪里？'
      },
      {
        lines: ['{挖}伸出手，', '伸呀伸，伸呀伸。'],
        label: '{挖:车}把长手臂往上伸，铲斗越来越高。',
        scene: scene(A('kache', Object.assign({ expr: 'surprised' }, KA_SIDE)) + digger(WA, { elbow: [480, 30], wrist: [600, 120], rot: 60 }).svg +
          S.arrow(1080, 420, 1100, 290, 1110, 360)),
        note: '一起学：伸呀伸，伸呀伸！'
      },
      (() => {
        const d = digger(WA, { elbow: [530, -40], wrist: [690, 64], rot: 90 });
        return {
          lines: ['手够到了树枝，', '还差一点点。'],
          label: '铲斗伸到了树枝下面，离皮球只差一点点。',
          scene: scene(A('kache', Object.assign({ expr: 'worried' }, KA_SIDE)) + d.svg),
          note: '还差多少？用两根手指比一比“一点点”。'
        };
      })(),
      {
        lines: ['手再伸长一点，', '够到了！'],
        label: '{挖:车}的手臂再伸高一点，铲斗碰到了皮球。',
        scene: scene(A('kache', Object.assign({ expr: 'surprised' }, KA_SIDE)) + digger(WA, { elbow: [540, -70], wrist: [698, 8], rot: 90 }).svg),
        note: '够到了吗？拍拍手！'
      },
      {
        lines: ['{挖}的手轻轻一勾，', '球掉进了铲斗里。'],
        label: '铲斗轻轻一勾，树叶晃了晃，皮球掉进铲斗里，铲斗往下放了一点。',
        scene: scene(A('kache', KA_SIDE) + digger(WA, { elbow: [530, -20], wrist: [670, 90], rot: 90, load: 'ball' }).svg, { ball: false, shake: true }),
        note: '球现在在哪里？（在铲斗里）'
      },
      (() => {
        const ka = { cx: 1150, base: G, w: 400, flip: true };
        return {
          lines: ['{挖}的手放下来，', '球还给{卡}。'],
          label: '{挖:车}把长手臂慢慢放下来，铲斗里的皮球送到{卡:车}面前。',
          scene: scene(A('kache', ka) + digger(WA, { elbow: [470, 100], wrist: [580, 230], rot: 90, load: 'ball' }).svg, { ball: false }),
          note: '小卡车拿到球了吗？'
        };
      })(),
      (() => {
        const ka = { cx: 1150, base: G, w: 400, flip: true }, b = S.at('kache', ka, 'bell');
        return {
          lines: ['叮铃铃，叮铃铃！', '{卡}好开心。'],
          label: '皮球回到{卡}面前的草地上，{卡:车}开心地摇铃铛，头上有小红心。',
          scene: scene(A('kache', ka) + S.ball(950, G - 46, 46) + A('wajueji', { cx: 560, base: G, w: 560 }) +
            S.sfx('叮铃铃！', b.x - 10, b.y - 70, 76, -6) + S.heart(1300, 330, 1.2) + S.heart(1370, 290, 0.8), { ball: false }),
          note: '小卡车开心的时候会做什么？'
        };
      })(),
      (() => {
        const ka = { cx: 1150, base: G, w: 400, flip: true };
        return {
          lines: ['{挖}说：“我的手，', '也是你的手！”'],
          label: '{挖:车}把长手臂伸到{卡:车}头上，像拍拍{卡}一样，两个都笑了。',
          scene: scene(A('kache', ka) + S.ball(880, G - 46, 46) + digger({ cx: 560, base: G, w: 560 }, { elbow: [620, -40], wrist: [857, 80], rot: 0 }).svg +
            S.heart(1180, 300, 1.3), { ball: false }),
          note: '你会用手帮谁的忙？'
        };
      })(),
      (() => {
        const ka = { cx: 1150, base: G, w: 400, flip: true };
        const d = digger({ cx: 500, base: G, w: 560 }, { elbow: [500, -10], wrist: [650, 60], rot: 60 });
        return {
          lines: ['{挖}的手一抛，', '{卡}一顶，真好玩！'],
          label: '{挖:车}用铲斗把皮球抛起来，{卡:车}用车头一顶，皮球在两个中间飞来飞去。',
          scene: scene(A('kache', ka) + d.svg + S.ball(980, 300, 46) +
            `<path d="M ${d.mouth.x + 20} ${d.mouth.y - 30} Q 900 220 930 270 M 1030 330 Q 1060 370 1040 410" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 24"/>`, { ball: false }),
          note: '我们也来抛球玩吧！'
        };
      })()
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“手”？',
      note: '答案：正文里一共 11 个“手”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${limb('M 60 560 L 250 220 L 420 330', '#DD3B26', 50)}
        ${hub(250, 220, 18)}
        <g transform="translate(${420 - 497 * 1.6} ${330 - 204 * 1.6}) scale(1.6) rotate(90 497 204)">${S.ball(448, 228, 44)}${bucketPath}</g>
        ${hub(420, 330, 16)}
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'shou' }, book));
})();

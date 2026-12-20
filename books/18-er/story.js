/* 《一、二，拉！》 可定制书架 18 · 新词：二  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车、火车、消防车
   回家的路口有一块大石头。{挖}推不动，{火}拉不动。{消}喊“一、二！”，大家跟着节奏一起拉，石头拉开了。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320', WATER = '#7FC4EE', ROPE = '#D9A55A';
  const ROAD = 1360; // the road starts here and goes home to the right; left of it is the grass
  const sky = (c) => S.sky(c) + S.sun(1790, 96, 54) + S.cloud(420, 110, 1) + S.cloud(1120, 80, 0.8);
  const field = (extra = '') => sky() + S.flat(G) + S.tree(60, G - 4, 1.1) + S.road(ROAD, 1940, G) + extra;

  // ---------- local props ----------
  // a big grey rock; (cx, base) = middle of its bottom. tied: a rope is wrapped round it
  const RX = 125, RH = 210;
  function bigRock(cx, base = G, { tied = false } = {}) {
    const P = (dx, dy) => `${cx + dx} ${base + dy}`;
    return `<path d="M ${P(-RX, 4)} Q ${P(-RX - 16, -RH * 0.7)} ${P(-RX * 0.35, -RH)} Q ${P(RX * 0.5, -RH - 12)} ${P(RX, -RH * 0.42)} Q ${P(RX + 14, 0)} ${P(RX * 0.8, 4)} Z" fill="#A7A29A" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      `<path d="M ${P(-60, -150)} q 30 -22 66 -16" fill="none" stroke="#D5D3CF" stroke-width="10" stroke-linecap="round"/>` +
      `<path d="M ${P(40, -60)} l 22 -18 l 8 20 M ${P(-70, -40)} l 18 -12" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>` +
      (tied ? `<path d="M ${P(-RX + 4, -95)} Q ${P(0, -70)} ${P(RX - 2, -95)}" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>` +
        `<path d="M ${P(-RX + 4, -95)} Q ${P(0, -70)} ${P(RX - 2, -95)}" fill="none" stroke="${ROPE}" stroke-width="9" stroke-linecap="round"/>` : '');
  }
  const rockTie = (cx, base = G) => ({ x: cx - RX + 8, y: base - 95 });
  // a rope from p to q; sag = how much it hangs down (0 = pulled tight)
  const rope = (p, q, sag = 0) => {
    const d = `M ${p.x} ${p.y} Q ${(p.x + q.x) / 2} ${(p.y + q.y) / 2 + sag} ${q.x} ${q.y}`;
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${ROPE}" stroke-width="8" stroke-linecap="round"/>`;
  };
  // {消}'s water: an arc from p to q with drops where it lands
  function spray(p, q, lift = 160) {
    const cx = (p.x + q.x) / 2, cy = Math.min(p.y, q.y) - lift, d = `M ${p.x} ${p.y} Q ${cx} ${cy} ${q.x} ${q.y}`;
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="38" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="${WATER}" stroke-width="24" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-dasharray="26 44"/>` +
      `<circle cx="${p.x}" cy="${p.y}" r="13" fill="#9A958E" stroke="${INK}" stroke-width="5"/>` +
      [[-60, 10, -40], [0, -20, 0], [60, 10, 40], [-30, 60, -20], [40, 70, 20]].map(([dx, dy, r]) => S.drop(q.x + dx, q.y + dy, 1.1, r)).join('');
  }

  // ---------- everyone pulling in a line ----------
  // The rock is roped to {火}, {火} to {挖}, {挖} to {卡}; all face left and pull. {消} pushes from the road side and calls "一、二！".
  // shift = how far the rock (and everyone) has moved to the left. kache: false = {卡} not in the line yet
  const ROCK0 = 1480;
  function team({ shift = 0, kache = true, expr = 'happy', mud = false, sfx = true, xfExpr = 'happy' } = {}) {
    const rx = ROCK0 - shift;
    const hc = { cx: 1180 - shift, base: G, w: 320, flip: true, expr, mud };
    const wa = { cx: 840 - shift, base: G, w: 320, flip: true, expr, mud };
    const ka = { cx: 510 - shift, base: G, w: 250, flip: true, expr, mud };
    const xf = { cx: 1745 - Math.min(shift, 160), base: G, w: 320, flip: true, expr: xfExpr };
    return bigRock(rx, G, { tied: true }) +
      rope(rockTie(rx), S.at('huoche', hc, 'back')) +
      rope(S.at('huoche', hc, 'front'), S.at('wajueji', wa, [60, 280])) +
      (kache ? rope(S.at('wajueji', wa, 'bucket'), S.at('kache', ka, 'back')) : '') +
      A('huoche', hc) + A('wajueji', wa) + (kache ? A('kache', ka) : '') + A('xiaofangche', xf) +
      (sfx ? S.sfx('一、二！', 1620, 270, 88, -6) : '');
  }

  const book = {
    title: '一、二，拉！', word: '二', cars: ['wajueji', 'kache', 'huoche', 'xiaofangche'],
    sub: '{挖}一家的故事　新词：二',
    cover: {
      label: '{火:车}、{挖:车}和{卡:车}用绳子连成一排，一起拉一块大石头；{消:车}在石头另一边一边推一边喊“一、二！”。',
      scene: field(team({ shift: 60 }) + S.dust(ROCK0 - 60 + 40, G - 10, 1.2)),
      note: '陪读提示：一起喊“一、二！”，喊到“二”的时候用力拉一下。'
    },
    pages: [
      {
        lines: ['回家的路上，', '有一块大石头。'],
        label: '草地上，{火:车}、{挖:车}和{卡:车}要上路回家，路口有一块大石头挡着。{卡}在最前面，很着急。',
        scene: field(bigRock(ROCK0) + A('huoche', { cx: 330, base: G, w: 400 }) + A('wajueji', { cx: 730, base: G, w: 380 }) +
          A('kache', { cx: 1110, base: G, w: 300, expr: 'worried' })),
        note: '指一指：石头在哪里？'
      },
      (() => {
        const o = { cx: 1110, base: G, w: 300, expr: 'sad' }, b = S.at('kache', o, 'bell');
        return {
          lines: ['{卡}过不去了，', '叮铃铃，叮铃铃！'],
          label: '{卡:车}停在大石头前面，摇着铃铛，有点难过。',
          scene: field(bigRock(ROCK0) + A('huoche', { cx: 330, base: G, w: 400 }) + A('wajueji', { cx: 730, base: G, w: 380, expr: 'worried' }) +
            A('kache', o) + S.sfx('叮铃铃！', b.x - 10, b.y - 70, 76, -6)),
          note: '小卡车为什么过不去？'
        };
      })(),
      {
        lines: ['“一、二，推！”', '{挖}推不动。'],
        label: '{挖:车}开到前面，用铲斗顶着石头使劲推，流汗了，石头一点也不动。{卡}退到后面看着。',
        scene: field(bigRock(ROCK0) + A('huoche', { cx: 330, base: G, w: 400 }) + A('kache', { cx: 700, base: G, w: 300, expr: 'worried' }) +
          A('wajueji', { cx: 1225, base: G, w: 380, expr: 'worried' }) + S.sweat(1180, 380, 1.4) + S.sfx('一、二，推！', 1220, 220, 84, -4)),
        note: '挖掘机推得动吗？'
      },
      (() => {
        const hc = { cx: 1010, base: G, w: 400, flip: true, expr: 'worried' };
        return {
          lines: ['“一、二，拉！”', '{火}也拉不动。'],
          label: '{火:车}用绳子拴住石头，往左边拉，冒着白烟，也拉不动。{挖}和{卡}在后面看着。',
          scene: field(bigRock(ROCK0, G, { tied: true }) + rope(rockTie(ROCK0), S.at('huoche', hc, 'back'), 30) +
            A('kache', { cx: 200, base: G, w: 280, expr: 'worried' }) + A('wajueji', { cx: 560, base: G, w: 360, expr: 'worried' }) +
            A('huoche', hc) + S.sweat(1080, 360, 1.4) + S.sfx('一、二，拉！', 1030, 200, 84, -4)),
          note: '火车拉得动吗？'
        };
      })(),
      (() => {
        const hc = { cx: 1010, base: G, w: 400, flip: true, expr: 'surprised' };
        return {
          lines: ['{消}哈哈笑：', '“大家一起来！”'],
          label: '{消:车}从路的那一边开过来，停在石头右边，哈哈笑着说话。大家都看着{消}。',
          scene: field(bigRock(ROCK0, G, { tied: true }) + rope(rockTie(ROCK0), S.at('huoche', hc, 'back'), 30) +
            A('kache', { cx: 200, base: G, w: 280, expr: 'surprised' }) + A('wajueji', { cx: 560, base: G, w: 360, expr: 'surprised' }) +
            A('huoche', hc) + A('xiaofangche', { cx: 1745, base: G, w: 320, flip: true }) + S.sfx('哈哈！', 1700, 280, 84, 6)),
          note: '消防车有什么办法？'
        };
      })(),
      {
        lines: ['“绳子拴好，', '听我喊：一、二！”'],
        label: '绳子连好了：石头拴着{火:车}，{火}拴着{挖:车}，大家都朝左边站好。{消}在石头右边喊“一、二！”。{卡}在后面看。',
        scene: field(team({ kache: false }) + A('kache', { cx: 330, base: G, w: 260, expr: 'surprised' })),
        note: '一起喊：一、二！'
      },
      (() => {
        const o = { cx: 510, base: G, w: 250, flip: true }, b = S.at('kache', o, 'bell');
        return {
          lines: ['一、二！一、二！', '{卡}也来拉！'],
          label: '{卡:车}也拴上绳子，排在最后面，一边拉一边摇铃铛。{消}喊着“一、二！”。',
          scene: field(team() + S.sfx('叮铃！', b.x - 20, b.y - 60, 66, -6)),
          note: '小卡车站在哪里？（最后面）'
        };
      })(),
      {
        lines: ['一、二！一、二！', '石头动了一下！'],
        label: '大家一起用力拉，石头往左边挪了一点点，下面扬起了尘土。',
        scene: field(team({ shift: 50, expr: 'worried', xfExpr: 'surprised' }) + S.dust(ROCK0 - 50 + 60, G - 8, 1.2)),
        note: '石头动了吗？再喊：一、二！'
      },
      {
        lines: ['一、二！一、二！', '再用力！'],
        label: '大家流着汗使劲拉，身上都是土，石头又往左边挪了一段。',
        scene: field(team({ shift: 150, expr: 'worried', mud: true }) + S.dust(ROCK0 - 150 + 60, G - 8, 1.2) +
          S.sweat(1080 - 150, 380, 1.3) + S.sweat(740 - 150, 390, 1.3)),
        note: '大家用力的时候脸是什么样的？学一学！'
      },
      {
        lines: ['一、二，拉——', '石头拉开了！'],
        label: '石头被拉到了路边的草地上，路口空出来了。大家身上都是土，可开心了。',
        scene: field(team({ shift: 260, mud: true, sfx: false }) + S.sfx('拉——', 1600, 270, 96, -6)),
        note: '石头去哪儿了？路口空了吗？'
      },
      (() => {
        const o = { cx: 1760, base: G, w: 280 }, b = S.at('kache', o, 'bell');
        return {
          lines: ['路通了！', '叮铃铃，叮铃铃！'],
          label: '{卡:车}第一个开上了路，摇着铃铛，{消:车}跟在{卡}后面。大石头在路边草地上，{火:车}和{挖:车}笑着看。',
          scene: field(bigRock(ROCK0 - 260) + A('huoche', { cx: 330, base: G, w: 380, mud: true }) + A('wajueji', { cx: 720, base: G, w: 360, mud: true }) +
            A('xiaofangche', { cx: 1470, base: G, w: 300 }) +
            A('kache', Object.assign({ mud: true }, o)) + S.sfx('叮铃铃！', b.x - 40, b.y - 60, 72, -6)),
          note: '谁第一个开上了路？'
        };
      })(),
      (() => {
        const xf = { cx: 1760, base: G, w: 320, flip: true }, h = S.at('xiaofangche', xf, 'hoseOut');
        return {
          lines: ['{消}喷水：', '“一、二，洗澡啰！”'],
          label: '{消:车}掉过头，用水管喷出两道水，落在{挖:车}和{火:车}身上，把土冲掉了。大家哈哈笑。{卡}在路上等着。',
          scene: field(bigRock(ROCK0 - 260) + A('huoche', { cx: 330, base: G, w: 380 }) + A('wajueji', { cx: 720, base: G, w: 360 }) +
            A('kache', { cx: 1480, base: G, w: 240 }) + A('xiaofangche', xf) + spray(h, { x: 330, y: G - 240 }, 260) + spray(h, { x: 720, y: G - 230 }, 150)),
          note: '消防车又开玩笑了！你喜欢喷水吗？'
        };
      })(),
      {
        lines: ['大家一起回家，', '一、二，一、二！'],
        label: '傍晚，大家干干净净的，在路上排成一队回家：{卡}在最前面，后面是{挖}、{火}和{消}。',
        scene: S.sky('#F7D9B0') + S.sun(1500, 300, 58, '#FF9F45') + S.cloud(420, 110, 1) + S.cloud(1120, 80, 0.8) + S.flat(G) + S.road(-20, 1940, G) +
          A('xiaofangche', { cx: 330, base: G, w: 340 }) + A('huoche', { cx: 790, base: G, w: 380 }) +
          A('wajueji', { cx: 1250, base: G, w: 360 }) + A('kache', { cx: 1660, base: G, w: 270 }) +
          S.motion(120, G - 120, 0, 3, 80) + S.sfx('一、二！', 1010, 210, 84, -6),
        note: '一起走：一、二，一、二！'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“二”？',
      note: '答案：正文里一共 13 个“二”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(-1000 -60) scale(1)">${bigRock(1430, 560, { tied: true })}</g>
        <path d="M 310 405 Q 200 420 40 400" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>
        <path d="M 310 405 Q 200 420 40 400" fill="none" stroke="${ROPE}" stroke-width="12" stroke-linecap="round"/>
        ${S.sfx('一、二！', 310, 200, 110, -6)}
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'er' }, book));
})();

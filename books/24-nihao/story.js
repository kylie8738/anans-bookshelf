/* 《你好，农场！》 可定制书架 24 · 新词：你好  (故事单: 故事单.md)
   用到的车：挖掘机、拖拉机（小鸡、小猪、小羊是这本书自己画的）
   {挖}第一次去{拖}的农场，害羞，躲在草堆后面不敢说话。小鸡、小猪、小羊都来说“你好”。
   {拖}说“我们一起说”，{挖}终于大声说“你好！”，小动物们也都回“你好！”。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 630; // ground line (where the characters stand, at the front of the yard)
  const BACK = 470; // the far edge of the farmyard
  const INK = '#262320', PINK = '#F7A8B8', PINK_DARK = '#E98399', WOOL = '#FFFFFF', FACE = '#5A5550';
  const STRAW = '#F2C94C', STRAW_DARK = '#D9A92E', BARN = '#C8442F', BARN_DARK = '#9E2F20', WOOD = '#B7793F';

  // ---------- local props ----------
  // a red barn; (x, base) = middle of its bottom edge
  function barn(x, base, s = 1) {
    const w = 300 * s, h = 210 * s, x0 = x - w / 2;
    return `<rect x="${x0}" y="${base - h}" width="${w}" height="${h}" fill="${BARN}" stroke="${INK}" stroke-width="8"/>` +
      `<path d="M ${x0 - 24 * s} ${base - h + 6} L ${x0 + 40 * s} ${base - h - 90 * s} L ${x0 + w - 40 * s} ${base - h - 90 * s} L ${x0 + w + 24 * s} ${base - h + 6} Z" fill="${BARN_DARK}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      `<rect x="${x - 60 * s}" y="${base - 130 * s}" width="${120 * s}" height="${130 * s}" fill="#F7F0E2" stroke="${INK}" stroke-width="7"/>` +
      `<path d="M ${x - 60 * s} ${base - 130 * s} L ${x + 60 * s} ${base} M ${x + 60 * s} ${base - 130 * s} L ${x - 60 * s} ${base}" stroke="${INK}" stroke-width="7"/>` +
      `<circle cx="${x}" cy="${base - h - 30 * s}" r="${24 * s}" fill="#F7F0E2" stroke="${INK}" stroke-width="7"/>`;
  }
  // a low wooden fence from x0 to x1 standing on y
  function fence(x0, x1, y, h = 80) {
    let posts = '';
    for (let x = x0; x <= x1; x += 64) posts += `<rect x="${x - 9}" y="${y - h}" width="18" height="${h}" rx="4" fill="${WOOD}" stroke="${INK}" stroke-width="6"/>`;
    const rail = (yy) => `<rect x="${x0 - 10}" y="${yy}" width="${x1 - x0 + 20}" height="14" rx="4" fill="${WOOD}" stroke="${INK}" stroke-width="6"/>`;
    return rail(y - h + 18) + rail(y - h + 50) + posts;
  }
  // a round haystack; (x, base) = middle of its bottom
  function haystack(x, base, w = 260, h = 210) {
    let straws = '';
    for (let i = 0; i < 9; i++) {
      const sx = x - w * 0.36 + (i * w * 0.09), sy = base - h * 0.25 - ((i * 37) % 5) * h * 0.11;
      straws += `<path d="M ${sx} ${sy} q 10 -22 4 -40" fill="none" stroke="${STRAW_DARK}" stroke-width="6" stroke-linecap="round"/>`;
    }
    return `<path d="M ${x - w / 2} ${base} Q ${x - w / 2} ${base - h} ${x} ${base - h} Q ${x + w / 2} ${base - h} ${x + w / 2} ${base} Z" fill="${STRAW}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + straws;
  }
  // the vegetable rows at the back of the yard
  function garden(x0, x1, y) {
    let s = `<rect x="${x0}" y="${y - 14}" width="${x1 - x0}" height="28" rx="14" fill="#A9774A" stroke="${INK}" stroke-width="6"/>`;
    for (let x = x0 + 50, i = 0; x < x1 - 30; x += 110, i++) {
      s += i % 2 ? S.flower(x, y, 0.42, { color: ['#F05A6E', '#F2B630', '#B57EDC'][i % 3] })
        : `<circle cx="${x}" cy="${y - 22}" r="26" fill="#7CC46A" stroke="${INK}" stroke-width="6"/><path d="M ${x} ${y - 46} V ${y - 4} M ${x - 18} ${y - 34} Q ${x} ${y - 20} ${x + 18} ${y - 34}" fill="none" stroke="#4E9A3A" stroke-width="5" stroke-linecap="round"/>`;
    }
    return s;
  }

  // ---------- the animals (simple and round) ----------
  // 小鸡: a round yellow chick; (x, base) = under its feet. flip: looks left. say: beak open
  function chick(x, base, s = 1, { flip = false, say = false } = {}) {
    const d = flip ? -1 : 1, sw = Math.max(4, 5.5 * s), cx = x, cy = base - 32 * s;
    const P = (dx, dy) => `${cx + dx * d * s} ${cy + dy * s}`;
    const ex = cx + 11 * d * s, ey = cy - 8 * s;
    const beak = say
      ? `<path d="M ${P(24, -8)} L ${P(44, -6)} L ${P(25, -1)} Z" fill="#FF9F2E" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>` +
        `<path d="M ${P(24, 3)} L ${P(40, 8)} L ${P(23, 10)} Z" fill="#FF9F2E" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>`
      : `<path d="M ${P(24, -6)} L ${P(44, 0)} L ${P(24, 6)} Z" fill="#FF9F2E" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>`;
    return [-7, 7].map(k => `<path d="M ${cx + k * s} ${base - 6 * s} V ${base} M ${cx + (k - 5) * s} ${base} H ${cx + (k + 5) * s}" stroke="#FF9F2E" stroke-width="${Math.max(3, 4 * s)}" stroke-linecap="round"/>`).join('') +
      `<path d="M ${P(-24, -4)} L ${P(-44, -14)} L ${P(-40, 4)} Z" fill="#FFD34E" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${28 * s}" fill="#FFD34E" stroke="${INK}" stroke-width="${sw}"/>` +
      `<ellipse cx="${cx + 6 * d * s}" cy="${cy + 9 * s}" rx="${15 * s}" ry="${12 * s}" fill="#FFF1B8"/>` +
      `<path d="M ${P(-16, -2)} Q ${P(-10, 18)} ${P(8, 12)} Q ${P(2, -6)} ${P(-16, -2)} Z" fill="#FFD34E" stroke="${INK}" stroke-width="${sw * 0.8}" stroke-linejoin="round"/>` +
      `<path d="M ${P(-4, -28)} q ${4 * d * s} ${-14 * s} ${12 * d * s} ${-8 * s}" fill="none" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>` +
      beak + `<circle cx="${ex}" cy="${ey}" r="${5 * s}" fill="${INK}"/><circle cx="${ex + 1.6 * d * s}" cy="${ey - 1.8 * s}" r="${1.7 * s}" fill="#FFFFFF"/>` +
      `<circle cx="${cx + 13 * d * s}" cy="${cy + 4 * s}" r="${4 * s}" fill="#F59AA6" opacity=".8"/>`;
  }
  // 小猪: a pink round pig; (x, base) = middle under its feet
  function pig(x, base, s = 1, { flip = false, say = false } = {}) {
    const d = flip ? -1 : 1, sw = 6, X = (dx) => x + dx * d * s, Y = (dy) => base - dy * s;
    const leg = (dx) => `<rect x="${X(dx) - 10 * s}" y="${Y(34)}" width="${20 * s}" height="${34 * s}" rx="${6 * s}" fill="${PINK}" stroke="${INK}" stroke-width="${sw}"/>`;
    const hx = X(58), hy = Y(72);
    return leg(-44) + leg(-18) + leg(20) + leg(44) +
      `<path d="M ${X(-66)} ${Y(64)} q ${-22 * d * s} ${-4 * s} ${-16 * d * s} ${14 * s} q ${8 * d * s} ${12 * s} ${-10 * d * s} ${16 * s}" fill="none" stroke="${INK}" stroke-width="${5 * s}" stroke-linecap="round"/>` +
      `<ellipse cx="${x}" cy="${Y(64)}" rx="${74 * s}" ry="${44 * s}" fill="${PINK}" stroke="${INK}" stroke-width="${sw + 1}"/>` +
      `<path d="M ${hx - 26 * d * s} ${hy - 22 * s} L ${hx - 32 * d * s} ${hy - 52 * s} L ${hx - 6 * d * s} ${hy - 32 * s} Z" fill="${PINK_DARK}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
      `<circle cx="${hx}" cy="${hy}" r="${38 * s}" fill="${PINK}" stroke="${INK}" stroke-width="${sw + 1}"/>` +
      `<path d="M ${hx + 6 * d * s} ${hy - 30 * s} L ${hx + 14 * d * s} ${hy - 60 * s} L ${hx + 28 * d * s} ${hy - 26 * s} Z" fill="${PINK_DARK}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
      `<ellipse cx="${hx + 32 * d * s}" cy="${hy + 8 * s}" rx="${14 * s}" ry="${18 * s}" fill="${PINK_DARK}" stroke="${INK}" stroke-width="${sw}"/>` +
      `<circle cx="${hx + 29 * d * s}" cy="${hy + 2 * s}" r="${3 * s}" fill="${INK}"/><circle cx="${hx + 35 * d * s}" cy="${hy + 14 * s}" r="${3 * s}" fill="${INK}"/>` +
      `<circle cx="${hx + 8 * d * s}" cy="${hy - 10 * s}" r="${5.5 * s}" fill="${INK}"/>` +
      (say ? `<ellipse cx="${hx + 8 * d * s}" cy="${hy + 22 * s}" rx="${7 * s}" ry="${8 * s}" fill="#7A2E22" stroke="${INK}" stroke-width="4"/>`
        : `<path d="M ${hx - 4 * d * s} ${hy + 18 * s} q ${10 * d * s} ${10 * s} ${20 * d * s} 0" fill="none" stroke="${INK}" stroke-width="${4.5 * s}" stroke-linecap="round"/>`) +
      `<circle cx="${hx - 14 * d * s}" cy="${hy + 10 * s}" r="${7 * s}" fill="#F05A6E" opacity=".5"/>`;
  }
  // 小羊: a fluffy white sheep with a grey face; (x, base) = middle under its feet
  function sheep(x, base, s = 1, { flip = false, say = false } = {}) {
    const d = flip ? -1 : 1, X = (dx) => x + dx * d * s, Y = (dy) => base - dy * s;
    const leg = (dx) => `<rect x="${X(dx) - 8 * s}" y="${Y(50)}" width="${16 * s}" height="${50 * s}" rx="${6 * s}" fill="${FACE}" stroke="${INK}" stroke-width="5"/>`;
    const puffs = [[-52, 80, 30], [-26, 104, 30], [8, 110, 32], [40, 98, 30], [56, 74, 28], [30, 56, 32], [-8, 54, 32], [-44, 56, 30], [0, 80, 36]]
      .map(([dx, dy, r]) => `<circle cx="${X(dx)}" cy="${Y(dy)}" r="${r * s}" fill="${WOOL}" stroke="${INK}" stroke-width="6"/>`).join('');
    const inner = `<ellipse cx="${X(0)}" cy="${Y(80)}" rx="${60 * s}" ry="${36 * s}" fill="${WOOL}"/>`;
    const hx = X(76), hy = Y(96);
    return leg(-40) + leg(-14) + leg(18) + leg(42) + puffs + inner +
      `<ellipse cx="${hx - 20 * d * s}" cy="${hy - 6 * s}" rx="${22 * s}" ry="${10 * s}" fill="${FACE}" stroke="${INK}" stroke-width="5" transform="rotate(${-25 * d} ${hx - 20 * d * s} ${hy - 6 * s})"/>` +
      `<ellipse cx="${hx}" cy="${hy}" rx="${26 * s}" ry="${32 * s}" fill="${FACE}" stroke="${INK}" stroke-width="6"/>` +
      `<circle cx="${hx - 6 * d * s}" cy="${hy - 32 * s}" r="${14 * s}" fill="${WOOL}" stroke="${INK}" stroke-width="5"/>` +
      `<circle cx="${hx + 10 * d * s}" cy="${hy - 28 * s}" r="${12 * s}" fill="${WOOL}" stroke="${INK}" stroke-width="5"/>` +
      `<circle cx="${hx + 10 * d * s}" cy="${hy - 4 * s}" r="${7 * s}" fill="#FFFFFF"/><circle cx="${hx + 12 * d * s}" cy="${hy - 4 * s}" r="${3.5 * s}" fill="${INK}"/>` +
      (say ? `<ellipse cx="${hx + 10 * d * s}" cy="${hy + 18 * s}" rx="${6 * s}" ry="${7 * s}" fill="#7A2E22" stroke="${INK}" stroke-width="3"/>`
        : `<path d="M ${hx + 2 * d * s} ${hy + 16 * s} q ${8 * d * s} ${8 * s} ${16 * d * s} 0" fill="none" stroke="#FFFFFF" stroke-width="${4 * s}" stroke-linecap="round"/>`);
  }

  // ---------- the farm ----------
  const PEN = { chick: 1680, pig: 1775, sheep: 1870 }; // where the animals are at first: far back, by the barn (small)
  const PEN_BASE = BACK + 62;
  const NEAR = { chick: 800, pig: 960, sheep: 1140 }; // where they stand after running over to {挖}
  const HAY = 560;
  // the hay pile: one big round haystack, and a low row of hay bales in front of it (where {挖} hides)
  const bigHay = () => haystack(HAY, G, 400, 320);
  const bale = (x, w, h) => `<rect x="${x}" y="${G - h}" width="${w}" height="${h + 4}" rx="22" fill="${STRAW}" stroke="${INK}" stroke-width="8"/>` +
    `<path d="M ${x + 24} ${G - h + 22} h ${w - 48} M ${x + 24} ${G - h + 44} h ${w - 48}" stroke="${STRAW_DARK}" stroke-width="6" stroke-linecap="round"/>`;
  const bales = () => bale(40, 170, 66) + bale(200, 170, 66) + bale(360, 120, 66);
  const TUO = { cx: 1450, base: G, w: 460, flip: true }; // {拖} in its yard, facing {挖}
  const farm = (extra = '', { sky = S.sky(), sun = S.sun(1000, 96, 50) } = {}) =>
    sky + sun + S.cloud(420, 100, 0.9) + S.cloud(1420, 80, 0.7) + S.flat(BACK) +
    garden(40, 1300, BACK + 34) + barn(1770, BACK + 10, 1) + fence(1610, 1910, PEN_BASE, 60) + extra;
  // near: the animals in front (big); in the pen at the back they are drawn small
  const K = { chick: 1.5, pig: 1.15, sheep: 1.05 }, KP = 0.5;
  const DRAW = { chick, pig, sheep };
  const one = (kind, x, near = true, o = {}) => DRAW[kind](x, near ? G : PEN_BASE, K[kind] * (near ? 1 : KP), Object.assign({ flip: true }, o));
  const inPen = (...kinds) => kinds.map(k => one(k, PEN[k], false)).join('');
  const animalsAt = (pos, opt = {}) => ['chick', 'pig', 'sheep'].map(k => one(k, pos[k], true, opt[k])).join('');
  // {挖} hiding behind the haystack (the haystack hides its arm and bucket); red cheeks when shy
  const WA_HIDE = { cx: 300, base: G, w: 520 };
  const blush = `<ellipse cx="238" cy="244" rx="14" ry="8" fill="#F59AA6" opacity=".9"/><ellipse cx="328" cy="244" rx="14" ry="8" fill="#F59AA6" opacity=".9"/>`;
  const hiding = (expr = 'worried', shy = true) => A('wajueji', Object.assign({ expr, front: shy ? blush : '' }, WA_HIDE)) + bigHay() + bales();
  const WA_OUT = { cx: 470, base: G, w: 520 }; // {挖} has come out in front of the haystack

  const book = {
    title: '你好，农场！', word: '你好', cars: ['wajueji', 'tuolaji'],
    sub: '{挖}和{拖}的故事　新词：你好',
    cover: {
      label: '{拖}的农场：红色的谷仓，草堆，{挖:车}和{拖:车}在中间，小鸡、小猪、小羊围在旁边。',
      scene: farm(haystack(150, G, 240, 190) + A('wajueji', { cx: 520, base: G, w: 500 }) + one('chick', 850, true, { say: true }) +
        A('tuolaji', { cx: 1180, base: G, w: 460, flip: true }) + one('pig', 1530) + one('sheep', 1760) +
        S.heart(880, 300, 1.1)),
      note: '陪读提示：每次读到红色的“你好”，就挥挥手说一遍。'
    },
    pages: [
      {
        lines: ['{拖}住在农场里，', '突突突，种菜种花。'],
        label: '{拖:车}在农场里开着，身后是一排排青菜和小花，谷仓旁边有小鸡、小猪和小羊。',
        scene: farm(A('tuolaji', { cx: 820, base: G, w: 540 }) + S.sfx('突突突', 1090, 300, 76, -6) +
          animalsAt({ chick: 1250, pig: 1450, sheep: 1700 })),
        note: '学拖拉机的声音：突突突！农场里有哪些小动物？'
      },
      {
        lines: ['今天，{挖}第一次', '来{拖}的农场。'],
        label: '{挖:车}从左边开进农场，{拖:车}在院子里转过身来看。',
        scene: farm(bigHay() + A('wajueji', { cx: 300, base: G, w: 520 }) +
          A('tuolaji', TUO) + inPen('chick', 'pig', 'sheep')),
        note: '你第一次去别人家，会怎么样？'
      },
      {
        lines: ['“你好呀，{挖}！”', '{拖}笑着说。'],
        label: '{拖:车}笑着跟{挖:车}打招呼，{挖}吓了一跳。',
        scene: farm(bigHay() + A('wajueji', { cx: 300, base: G, w: 520, expr: 'surprised' }) +
          A('tuolaji', TUO) + inPen('chick', 'pig', 'sheep')),
        note: '{拖}说了什么？学一学：你好呀！'
      },
      {
        lines: ['{挖}躲在草堆后面，', '不敢说话。'],
        label: '{挖:车}躲到圆圆的草堆后面，只露出脑袋和眼睛，脸红红的。',
        scene: farm(hiding() + A('tuolaji', Object.assign({ expr: 'surprised' }, TUO)) + inPen('chick', 'pig', 'sheep')),
        note: '{挖}怎么了？（害羞，不敢说话）'
      },
      {
        lines: ['小鸡跑过来：', '“叽叽，你好！”'],
        label: '小黄鸡从谷仓那边跑到草堆前面，对着{挖}说你好。',
        scene: farm(hiding() + A('tuolaji', TUO) + one('chick', NEAR.chick, true, { say: true }) +
          S.motion(NEAR.chick + 150, G - 40, 180, 2, 60) + S.sfx('叽叽！', NEAR.chick + 10, G - 140, 60, -4) +
          inPen('pig', 'sheep')),
        note: '学小鸡叫：叽叽，你好！'
      },
      {
        lines: ['小猪跑过来：', '“哼哼，你好！”'],
        label: '小粉猪也跑过来，站在小鸡旁边，对着{挖}说你好。',
        scene: farm(hiding() + A('tuolaji', TUO) + one('chick', NEAR.chick) +
          one('pig', NEAR.pig, true, { say: true }) + S.motion(NEAR.pig + 170, G - 60, 180, 2, 60) +
          S.sfx('哼哼！', NEAR.pig - 20, G - 190, 60, -4) + inPen('sheep')),
        note: '学小猪叫：哼哼，你好！'
      },
      {
        lines: ['小羊跑过来：', '“咩咩，你好！”'],
        label: '小白羊也跑过来，三只小动物站成一排，都看着草堆后面的{挖}。',
        scene: farm(hiding() + A('tuolaji', TUO) + one('chick', NEAR.chick) + one('pig', NEAR.pig) +
          one('sheep', NEAR.sheep, true, { say: true }) +
          S.sfx('咩咩！', NEAR.sheep, G - 200, 60, -4)),
        note: '学小羊叫：咩咩，你好！'
      },
      {
        lines: ['{挖}想说“你好”，', '可是说不出来。'],
        label: '{挖:车}在草堆后面，脸更红了，嘴边只有“……”。小动物们等着。',
        scene: farm(hiding() + S.sfx('……', 420, 455, 70, 0) + A('tuolaji', TUO) + animalsAt(NEAR)),
        note: '你害羞的时候会怎么样？'
      },
      {
        lines: ['{拖}说：“别怕，', '我们一起说：你好！”'],
        label: '{拖:车}笑着对{挖}说话，头上有一颗小红心。',
        scene: farm(hiding('happy') + A('tuolaji', TUO) + S.heart(1450, 340, 1.1) + animalsAt(NEAR)),
        note: '{拖}说什么了？我们也一起说：你好！'
      },
      {
        lines: ['{挖}吸一口气，', '大声说：“你好！”'],
        label: '{挖:车}从草堆后面开出来，站到草堆前面，大声说“你好！”。',
        scene: farm(bigHay() + A('wajueji', WA_OUT) + S.sfx('你好！', 420, 280, 110, -6) +
          A('tuolaji', TUO) + animalsAt(NEAR)),
        note: '一起大声说：你好！'
      },
      {
        lines: ['“你好！你好！你好！”', '小动物们都笑了。'],
        label: '小鸡、小猪、小羊一起回答“你好！”，每只头上都有一个“你好！”。{挖}和{拖}都笑了。',
        scene: farm(bigHay() + A('wajueji', WA_OUT) + A('tuolaji', TUO) +
          animalsAt(NEAR, { chick: { say: true }, pig: { say: true }, sheep: { say: true } }) +
          S.sfx('你好！', NEAR.chick - 10, G - 140, 54, -6) + S.sfx('你好！', NEAR.pig, G - 215, 54, -4) + S.sfx('你好！', NEAR.sheep + 40, G - 290, 54, 4)),
        note: '指一指：谁在说“你好”？'
      },
      (() => {
        const b = S.at('wajueji', WA_OUT, 'bucket');
        return {
          lines: ['{挖}和小动物们，', '玩得真开心！'],
          label: '小鸡站在{挖}的铲斗上，小猪和小羊在旁边跳，{拖}在后面笑，到处是小红心。',
          scene: farm(bigHay() + A('wajueji', WA_OUT) + chick(b.x, b.y - 40, 1.2, { flip: true }) +
            A('tuolaji', TUO) + one('pig', NEAR.pig) + one('sheep', NEAR.sheep) +
            S.heart(860, 330, 1) + S.heart(1020, 280, 0.8) + S.heart(560, 230, 0.9)),
          note: '小鸡站在哪里？（铲斗上）'
        };
      })(),
      {
        lines: ['第二天，{挖}一来，', '就大声说：“你好！”'],
        label: '第二天早上，{挖:车}又开进农场，大声说“你好！”，小动物们开心地跑过来。',
        scene: farm(bigHay() + S.motion(150, G - 150, 0, 3, 80) + A('wajueji', { cx: 430, base: G, w: 520 }) +
          S.sfx('你好！', 430, 280, 100, -6) + A('tuolaji', TUO) +
          animalsAt({ chick: 850, pig: 1005, sheep: 1180 }, { chick: { say: true }, pig: { say: true }, sheep: { say: true } }),
          { sky: S.sky('#F9E3C2'), sun: S.sun(160, 150, 52, '#FFB54A') }),
        note: '明天你见到朋友，会说什么？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“你好”？',
      note: '答案：正文里一共 11 个“你好”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <path d="M 20 470 H 600" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
        <g transform="translate(20 265)">${Cars.draw('wajueji', { width: 360 })}</g>
        ${chick(470, 470, 1.6, { flip: true, say: true })}
        <path d="M 330 120 Q 330 60 400 60 H 540 Q 600 60 600 120 Q 600 180 540 180 H 470 L 440 230 L 440 180 H 400 Q 330 180 330 120 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
        ${S.heart(465, 125, 1.4)}
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'nihao' }, book));
})();

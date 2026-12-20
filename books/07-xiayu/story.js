/* 《下雨了》 可定制书架 7 · 新词：下雨  (故事: docs/十个新故事.md 第 2 个)
   用到的车：挖掘机、小卡车、警车 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320';
  const G = 560; // ground line
  const RAIN_SKY = '#A9B4C0', RAIN_GRASS = '#7CB257', RAIN = '#3F7FC0';

  // ---------- local props ----------
  // a grey rain cloud (the shared cloud shape, painted dark)
  const darkCloud = (x, y, s = 1, color = '#6E7784') => S.cloud(x, y, s).replace('fill="#FFFFFF"', `fill="${color}"`);
  // rain: slanted short lines over the picture. skip(x, y) leaves a place dry (under the umbrella).
  function rain({ n = 120, y0 = -20, y1 = 690, len = 42, skip = () => false, seed = 7 } = {}) {
    let r = seed;
    const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
    const cols = Math.round(Math.sqrt(n * 1920 / (y1 - y0))), rows = Math.ceil(n / cols);
    let s = '';
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const x = (i + rnd()) * 1920 / cols, y = y0 + (j + rnd()) * (y1 - y0) / rows;
      if (skip(x, y)) continue;
      s += `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - 10).toFixed(0)}" y2="${(y + len).toFixed(0)}" stroke="${RAIN}" stroke-width="6" stroke-linecap="round"/>`;
    }
    return s;
  }
  // a rainy day: grey sky, a row of dark clouds, darker grass
  const clouds = [[180, 110, 1.6], [560, 80, 1.9], [960, 120, 1.5], [1340, 80, 1.9], [1740, 115, 1.6]];
  const wet = (extra = '', rainOpts = {}, list = clouds) => S.sky(RAIN_SKY) + list.map(([x, y, s]) => darkCloud(x, y, s)).join('') +
    S.flat(G, RAIN_GRASS) + (rainOpts === false ? '' : rain(rainOpts)) + extra;
  // a lightning bolt from (x, y) down
  const bolt = (x, y, s = 1) =>
    `<path d="M ${x} ${y} L ${x + 60 * s} ${y} L ${x + 30 * s} ${y + 80 * s} L ${x + 72 * s} ${y + 80 * s} L ${x - 14 * s} ${y + 230 * s} L ${x + 12 * s} ${y + 120 * s} L ${x - 30 * s} ${y + 120 * s} Z" fill="#FFE14D" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  // an umbrella held in {挖}'s bucket: the handle sits in the bucket, the pole leans rot degrees to the right.
  // returns the drawing and the dry area under it
  function umbrella(ao, r = 270, len = 220, rot = 22) {
    const b = S.at('wajueji', ao, 'bucket'), t = rot * Math.PI / 180;
    const px = b.x + 4, py = b.y - 6;
    const cx = px + len * Math.sin(t), cy = py - len * Math.cos(t);
    const n = 5, step = 2 * r / n;
    let scallop = '';
    for (let i = n - 1; i >= 0; i--) scallop += ` Q ${cx - r + step * (i + 0.5)} ${cy - r * 0.16} ${cx - r + step * i} ${cy}`;
    const dome = `M ${cx - r} ${cy} A ${r} ${r * 0.78} 0 0 1 ${cx + r} ${cy}` + scallop + ' Z';
    const mid = `M ${cx - r * 0.38} ${cy - r * 0.1} Q ${cx - r * 0.32} ${cy - r * 0.62} ${cx} ${cy - r * 0.78} Q ${cx + r * 0.32} ${cy - r * 0.62} ${cx + r * 0.38} ${cy - r * 0.1} Z`;
    const pole =
      `<path d="M ${px} ${py} L ${cx} ${cy}" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>` +
      `<path d="M ${px} ${py} L ${cx} ${cy}" stroke="#D5D3CF" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M ${px} ${py} q 0 34 -26 30" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>` +
      `<path d="M ${px} ${py} q 0 34 -26 30" fill="none" stroke="#B7793F" stroke-width="8" stroke-linecap="round"/>`;
    const top =
      `<g transform="rotate(${rot} ${cx} ${cy})"><path d="${dome}" fill="#F05A6E" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      `<path d="${mid}" fill="#F2C230" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M ${cx} ${cy - r * 0.78} v -26" stroke="${INK}" stroke-width="10" stroke-linecap="round"/></g>`;
    const skip = (x, y) => x > cx - r - 10 && x < cx + r + 30 && y > cy - r * 0.5;
    return { pole, top, svg: pole + top, skip, cx, cy, r };
  }
  // a little green frog sitting at (x, base); sing opens its mouth
  const frog = (x, base, s = 1, { sing = true, flip = false } = {}) => {
    const d = flip ? -1 : 1;
    return `<ellipse cx="${x}" cy="${base - 38 * s}" rx="${62 * s}" ry="${40 * s}" fill="#6CC04A" stroke="${INK}" stroke-width="7"/>` +
      `<ellipse cx="${x + 8 * s * d}" cy="${base - 26 * s}" rx="${34 * s}" ry="${20 * s}" fill="#CDEBB0" stroke="${INK}" stroke-width="5"/>` +
      [-26, 26].map(dx => `<circle cx="${x + dx * s}" cy="${base - 78 * s}" r="${20 * s}" fill="#6CC04A" stroke="${INK}" stroke-width="6"/>` +
        `<circle cx="${x + dx * s}" cy="${base - 80 * s}" r="${11 * s}" fill="#F3EEE2" stroke="${INK}" stroke-width="4"/><circle cx="${x + dx * s + 3 * s * d}" cy="${base - 81 * s}" r="${5 * s}" fill="${INK}"/>`).join('') +
      (sing ? `<path d="M ${x - 26 * s} ${base - 60 * s} Q ${x} ${base - 30 * s} ${x + 26 * s} ${base - 60 * s} Z" fill="#7A2E22" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
        : `<path d="M ${x - 18 * s} ${base - 54 * s} q ${18 * s} ${14 * s} ${36 * s} 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`) +
      [-46, 46].map(dx => `<ellipse cx="${x + dx * s}" cy="${base - 4 * s}" rx="${22 * s}" ry="${9 * s}" fill="#6CC04A" stroke="${INK}" stroke-width="5"/>`).join('');
  };
  // a round green lily pad on the water
  const pad = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${90 * s}" ry="${22 * s}" fill="#4E9A3A" stroke="${INK}" stroke-width="6"/>`;
  // a rainbow standing on the ground at base, centred on x
  const rainbow = (x, base, r = 620) => ['#E0352B', '#FF8A3D', '#F2C230', '#6CC04A', '#2F6FD8', '#8E5CC8'].map((c, i) => {
    const rr = r - i * 34;
    return `<path d="M ${x - rr} ${base} A ${rr} ${rr * 0.68} 0 0 1 ${x + rr} ${base}" fill="none" stroke="${INK}" stroke-width="40"/>` +
      `<path d="M ${x - rr} ${base} A ${rr} ${rr * 0.68} 0 0 1 ${x + rr} ${base}" fill="none" stroke="${c}" stroke-width="28"/>`;
  }).join('');
  // a little snail (slow, slow)
  const snail = (x, base, s = 1) =>
    `<path d="M ${x - 74 * s} ${base} Q ${x - 74 * s} ${base - 24 * s} ${x - 44 * s} ${base - 24 * s} H ${x + 44 * s} Q ${x + 66 * s} ${base - 30 * s} ${x + 72 * s} ${base - 62 * s} Q ${x + 86 * s} ${base - 80 * s} ${x + 100 * s} ${base - 58 * s} Q ${x + 104 * s} ${base} ${x + 60 * s} ${base} Z" fill="#E9CFA8" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M ${x + 80 * s} ${base - 70 * s} L ${x + 74 * s} ${base - 104 * s} M ${x + 92 * s} ${base - 70 * s} L ${x + 102 * s} ${base - 100 * s}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="${x + 74 * s}" cy="${base - 106 * s}" r="${7 * s}" fill="${INK}"/><circle cx="${x + 102 * s}" cy="${base - 102 * s}" r="${7 * s}" fill="${INK}"/>` +
    `<path d="M ${x + 78 * s} ${base - 46 * s} q ${8 * s} ${7 * s} ${16 * s} 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` +
    `<circle cx="${x - 6 * s}" cy="${base - 58 * s}" r="${40 * s}" fill="#F2B630" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M ${x - 6 * s} ${base - 58 * s} m ${-4 * s} 0 a ${4 * s} ${4 * s} 0 1 1 ${8 * s} 0 a ${10 * s} ${10 * s} 0 1 1 ${-18 * s} 4 a ${18 * s} ${18 * s} 0 1 1 ${32 * s} -8" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  // water splashing up beside a wheel
  const splash = (x, y, s = 1) => S.drop(x - 30 * s, y - 40 * s, 0.9 * s, -30) + S.drop(x, y - 60 * s, s) + S.drop(x + 30 * s, y - 40 * s, 0.9 * s, 30);

  // {挖} holding the umbrella over {卡} (pages 6, 7 and the cover)
  const shelter = (ao, lo, extraRain = {}) => {
    const u = umbrella(ao);
    return { u, rainOpts: Object.assign({ skip: u.skip }, extraRain),
      draw: (lingFirst = false) => lingFirst
        ? A('kache', lo) + A('wajueji', ao) + u.svg
        : A('wajueji', ao) + u.pole + A('kache', lo) + u.top };
  };

  const book = {
    id: 'xiayu',
    title: '下雨了', word: '下雨', cars: ['wajueji', 'kache', 'jingche'], sub: '{挖}和{警:全}的故事　新词：下雨',
    cover: (() => {
      const ao = { cx: 520, base: G, w: 560 }, lo = { cx: 860, base: G, w: 470 };
      const sh = shelter(ao, lo);
      const yo = { cx: 1530, base: G, w: 500, flip: true, lights: true }, l = S.at('jingche', yo, 'lamp');
      return {
        label: '下雨天，乌云下面雨点哗哗地落。{挖:车}用铲斗举着一把红色的大伞，给{卡}挡雨。{警:车}亮着灯开过来。',
        scene: wet(S.beam(l.x, l.y, 1080, 1220, G + 40) + sh.draw() + A('jingche', yo), sh.rainOpts),
        note: '陪读提示：每次读到红色的“下雨”，指一指这两个字，再指一指画面里的雨。'
      };
    })(),
    pages: [
      {
        lines: ['天黑黑，云多多，', '要下雨了。'],
        label: '天变成灰色，天上有好多乌云。{挖}和{卡}抬头看天，有点担心。',
        scene: wet(A('wajueji', { cx: 720, base: G, w: 600, expr: 'surprised' }) +
          A('kache', { cx: 1270, base: G, w: 500, flip: true, expr: 'worried' }), false,
          clouds.concat([[360, 250, 1.3], [1160, 260, 1.4], [1600, 250, 1.2]])),
        note: '数一数，天上有几朵乌云？'
      },
      {
        lines: ['滴答，滴答，', '下雨了！'],
        label: '大大的雨点从乌云里掉下来，一滴落在{挖}的安全帽上，{挖}很吃惊。',
        scene: (() => {
          const ao = { cx: 760, base: G, w: 600, expr: 'surprised' }, h = S.at('wajueji', ao, 'hat');
          return wet(A('wajueji', ao) + A('kache', { cx: 1300, base: G, w: 500, flip: true, expr: 'surprised' }) +
            S.drop(h.x, h.y - 50, 1.6) + S.drop(420, 300, 1.4) + S.drop(1080, 250, 1.4) + S.drop(1600, 330, 1.4) + S.drop(240, 470, 1.2) +
            S.sfx('滴答', 460, 210, 84, -6) + S.sfx('滴答', 1560, 220, 84, 6), false);
        })(),
        note: '学雨点的声音：滴答，滴答。'
      },
      {
        lines: ['下雨了，下雨了，', '雨越下越大。'],
        label: '雨下得很大，到处都是雨线，地上有水坑。{挖}和{卡}都有点着急。',
        scene: wet(S.puddle(140, 420, G + 70, 18) + S.puddle(1500, 1840, G + 90, 18) +
          A('wajueji', { cx: 720, base: G, w: 600, expr: 'worried' }) +
          A('kache', { cx: 1270, base: G, w: 500, flip: true, expr: 'worried' }), { n: 230 }),
        note: '用手指在纸上画雨线：哗——哗——'
      },
      {
        lines: ['轰隆隆！打雷了，', '{卡}怕得发抖。'],
        label: '天上闪电亮了，“轰隆隆”打雷。{卡}很害怕，身子在发抖，{挖}在旁边吃惊地看着。',
        scene: (() => {
          const lo = { cx: 1250, base: G, w: 620, expr: 'worried' }, x = lo.cx;
          return wet(bolt(930, 135, 1.1) +
            A('wajueji', { cx: 400, base: G, w: 520, expr: 'surprised' }) + A('kache', lo) +
            S.shake(x + 10, G - 110, 240) + S.sweat(x + 260, 300, 1.4) + S.sweat(x + 300, 350, 1) +
            S.sfx('轰隆隆！', 1560, 215, 110, -6), { n: 170 });
        })(),
        note: '打雷的时候，你会怕吗？抱一抱孩子。'
      },
      {
        lines: ['{挖}说：“{卡}别怕，', '哥哥在这里。”'],
        label: '{挖:车}开到{卡}旁边，面对面说话。{卡}还有点怕，中间有一颗爱心。',
        scene: wet(A('wajueji', { cx: 640, base: G, w: 620 }) +
          A('kache', { cx: 1300, base: G, w: 520, flip: true, expr: 'worried' }) + S.heart(980, 230, 1.4), { n: 170 }),
        note: '学一学{挖}：“别怕，哥哥在这里。”'
      },
      (() => {
        const ao = { cx: 600, base: G, w: 620 }, lo = { cx: 960, base: G, w: 520, flip: true };
        const sh = shelter(ao, lo), h = S.at('wajueji', ao, 'hat');
        return {
          lines: ['下雨不怕，', '{挖}给{卡}挡雨。'],
          label: '{挖}用铲斗举着一把红色的大伞，伞在{卡}头上，{卡}身上一点雨也没有。雨点落在{挖}身上，{挖}不怕。',
          scene: wet(sh.draw() + S.drop(h.x - 40, h.y - 30, 1.1) + S.drop(h.x + 60, h.y - 10, 1) + S.drop(h.x - 140, h.y + 90, 1), Object.assign(sh.rainOpts, { n: 170 })),
          note: '伞下面有没有雨？{挖}是怎么照顾{卡:称}的？'
        };
      })(),
      (() => {
        const ao = { cx: 420, base: G, w: 540 }, lo = { cx: 790, base: G, w: 450 };
        const sh = shelter(ao, lo);
        const yo = { cx: 1530, base: G, w: 520, flip: true, lights: true }, l = S.at('jingche', yo, 'lamp');
        return {
          lines: ['嘀嘀！{警:全}来了：', '“别着急，跟着我的灯。”'],
          label: '{警:车}亮着红蓝灯从右边开过来，车灯照着{挖}和{卡}。{挖}还举着伞给{卡}挡雨。',
          scene: wet(S.beam(l.x, l.y, 1010, 1200, G + 50) + sh.draw() + A('jingche', yo) +
            S.sfx('嘀嘀！', 1720, 250, 96, 6), sh.rainOpts),
          note: '{警:称}说了什么？一起说：别着急！'
        };
      })(),
      (() => {
        const yo = { cx: 1560, base: G + 10, w: 460, lights: true }, l = S.at('jingche', yo, 'lamp');
        return {
          lines: ['下雨路滑，', '大家慢慢开。'],
          label: '湿湿的马路上有水坑，{警:全}亮着灯在前面带路，{卡}跟在中间，{挖}在最后面，大家都开得慢慢的。路边有一只小蜗牛。',
          scene: wet(S.road(-20, 1940, G - 34) + S.puddle(560, 820, G + 10, 14) + S.puddle(1240, 1380, G + 10, 14) +
            S.beam(l.x, l.y, 1800, 1960, G + 10) +
            A('wajueji', { cx: 380, base: G + 10, w: 480 }) + A('kache', { cx: 1000, base: G + 10, w: 400 }) + A('jingche', yo) +
            splash(890, G + 30, 0.7) + snail(1250, G + 125, 1.4), { n: 150 }),
          note: '谁在前面带路？我们也慢慢开：慢——慢——'
        };
      })(),
      {
        lines: ['下雨了，小花在喝水，', '青蛙在唱歌。'],
        label: '小雨里，左边的小花仰着头接雨点喝水，右边水塘里的荷叶上，两只青蛙张着嘴“呱呱”唱歌。',
        scene: wet(S.flowers(160, 760, G + 40, 4, 1.15) +
          [160, 360, 560, 760].map((x, i) => S.drop(x, G - 260 + (i % 2) * 30, 1.1)).join('') +
          S.puddle(1000, 1860, G + 70, 26) + pad(1230, G + 50, 1.1) + pad(1620, G + 52, 1) +
          frog(1230, G + 48, 1.2) + frog(1620, G + 50, 1.05, { flip: true }) +
          S.sfx('呱呱！', 1420, 300, 100, -6), { n: 90 }),
        note: '学青蛙唱歌：呱呱，呱呱！'
      },
      (() => {
        const yo = { cx: 1180, base: G, w: 500, flip: true };
        return {
          lines: ['到家了！{警:称}说：', '“下雨天，{挖}真勇敢！”'],
          label: '到家了，红屋顶的小房子亮着灯。{警:全}夸{挖}勇敢，{卡}在旁边。',
          scene: wet(S.house(1680, G, 1.15) + `<rect x="1563" y="405" width="80" height="68" rx="7" fill="#FFE27A" stroke="${INK}" stroke-width="7"/>` +
            A('kache', { cx: 250, base: G, w: 440 }) + A('wajueji', { cx: 690, base: G, w: 540 }) + A('jingche', yo) +
            S.heart(940, 230, 1.3), { n: 70 }),
          note: '{挖}哪里勇敢？说一说。'
        };
      })(),
      {
        lines: ['不下雨了，', '太阳出来了！'],
        label: '雨停了，乌云走了，太阳出来了，天上挂着彩虹。地上还有水坑，大家都很开心。',
        scene: S.sky() + rainbow(960, G, 760) + S.sun(1760, 110, 60) + S.cloud(300, 110, 1) + S.cloud(1300, 90, 0.8) + S.flat(G) +
          S.puddle(120, 400, G + 80, 18) + S.puddle(1480, 1800, G + 80, 18) +
          A('kache', { cx: 470, base: G, w: 440 }) + A('wajueji', { cx: 900, base: G, w: 520 }) +
          A('jingche', { cx: 1440, base: G, w: 500, flip: true }),
        note: '彩虹有几种颜色？一起数一数。'
      },
      (() => {
        const lo = { cx: 1250, base: G + 20, w: 560, flip: true }, b = S.at('kache', lo, 'bell');
        return {
          lines: ['{卡}说：叮铃铃！', '下雨也不怕了！'],
          label: '彩虹下面，{卡}开心地在水坑里玩水，摇着铃铛“叮铃铃”。{挖}在旁边看着{卡:称}笑。',
          scene: S.sky() + rainbow(960, G, 760) + S.sun(1760, 110, 60) + S.cloud(300, 110, 1) + S.flat(G) +
            S.puddle(950, 1600, G + 40, 22) +
            A('wajueji', { cx: 560, base: G, w: 600 }) + A('kache', lo) +
            splash(lo.cx - 180, G + 10, 1) + splash(lo.cx + 160, G + 10, 1) +
            S.sfx('叮铃铃！', b.x + 40, b.y - 60, 90, 6) + S.heart(880, 200, 1.2),
          note: '你喜欢下雨天吗？下雨天可以做什么？'
        };
      })()
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“下雨”？',
      note: '答案：正文里一共 10 个“下雨”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${[[170, 330], [260, 410], [350, 330], [450, 410], [215, 490], [405, 490], [310, 470]].map(([x, y]) => S.drop(x, y, 1.6)).join('')}
        ${darkCloud(310, 220, 2.6)}
      </svg>`
    }
  };
  Book.define(book);
})();

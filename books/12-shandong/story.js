/* 《山洞》 可定制书架 · 新词：山洞  (故事: docs/十个新故事.md 第 7 个)
   用到的车：挖掘机、小卡车、校车
   {校}、{挖}、{卡}。{卡}怕黑不敢进，{挖}有点怕，但还是第一个开进去。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320';

  // ---------- outside: a green hill with a stone tunnel mouth ----------
  // a round hill sitting on the ground at g (draw before S.flat so the ground line covers its bottom)
  const hill = (cx, rx, ry, g = G, tufts = true, color = '#7DBE55') =>
    `<path d="M ${cx - rx} ${g + (tufts ? 12 : 0)} C ${cx - rx * 0.92} ${g - ry * 1.3} ${cx + rx * 0.92} ${g - ry * 1.3} ${cx + rx} ${g + (tufts ? 12 : 0)} Z" fill="${color}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + (!tufts ? '' :
    [[-0.45, 0.45], [0.1, 0.75], [0.5, 0.4]].map(([dx, dy]) => {
      const x = cx + dx * rx, y = g - dy * ry;
      return `<path d="M ${x} ${y} l 8 -18 l 6 18 l 8 -14" fill="none" stroke="#5E9E3E" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
    }).join(''));
  // an arch shape standing on the ground at g: middle x, width w, height h
  const arch = (x, w, h, g = G) =>
    `M ${x - w / 2} ${g} V ${g - h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${g - h + w / 2} V ${g} Z`;
  // the tunnel mouth: grey stone rim and a dark hole. deep: rings going in and a tiny light far away (a long tunnel)
  function mouth(x, w = 340, h = 320, { g = G, deep = false, inner = '#221E28' } = {}) {
    const rim = 40, cy = g - h + w / 2, r0 = w / 2, r1 = w / 2 + rim;
    const joints = [200, 235, 270, 305, 340].map(a => {
      const t = a * Math.PI / 180;
      return `<line x1="${x + Math.cos(t) * r0}" y1="${cy + Math.sin(t) * r0}" x2="${x + Math.cos(t) * r1}" y2="${cy + Math.sin(t) * r1}" stroke="${INK}" stroke-width="5"/>`;
    }).join('') + [0.35, 0.75].map(k => {
      const y = cy + (g - cy) * k;
      return `<line x1="${x - r1}" y1="${y}" x2="${x - r0}" y2="${y}" stroke="${INK}" stroke-width="5"/><line x1="${x + r0}" y1="${y}" x2="${x + r1}" y2="${y}" stroke="${INK}" stroke-width="5"/>`;
    }).join('');
    const rings = deep
      ? `<path d="${arch(x, w * 0.66, h * 0.68, g)}" fill="#18151E" stroke="#3A3442" stroke-width="5"/>` +
        `<path d="${arch(x, w * 0.4, h * 0.44, g)}" fill="#100E14" stroke="#3A3442" stroke-width="5"/>` +
        `<path d="${arch(x, w * 0.08, h * 0.1, g)}" fill="#FFE9A8" stroke="${INK}" stroke-width="3"/>`
      : '';
    return `<path d="${arch(x, w + rim * 2, h + rim, g)}" fill="#A7A29A" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + joints +
      `<path d="${arch(x, w, h, g)}" fill="${inner}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + rings;
  }
  // a day outside with the hill and the tunnel mouth
  const outside = ({ hx, rx = 480, ry = 400, mx = hx, mw = 340, mh = 320, deep = false, sun = true } = {}, extra = '') =>
    S.sky() + (sun ? S.sun(hx < 960 ? 1780 : 160, 100, 52) : '') + S.cloud(hx < 960 ? 1200 : 700, 90, 0.8) +
    hill(hx, rx, ry) + S.flat(G) + mouth(mx, mw, mh, { deep }) + extra;

  // ---------- inside the tunnel ----------
  const ceilY = (x) => 96 + 16 * Math.sin(x / 120) + 9 * Math.sin(x / 47);
  // dark (lit = false) or lit up by {校}'s big lights (lit = true)
  function inside(lit = false, extra = '') {
    const c = lit
      ? { wall: '#A8977F', far: '#6B5D4F', ceil: '#7E6E5C', floor: '#C6B393', rock: '#968570' }
      : { wall: '#38323F', far: '#1B1822', ceil: '#27232D', floor: '#4A443C', rock: '#2E2934' };
    const pts = []; for (let x = -20; x <= 1940; x += 40) pts.push(`${x} ${ceilY(x).toFixed(1)}`);
    const rocks = [[140, 260, 70, 46], [430, 190, 54, 36], [1520, 210, 64, 42], [1800, 330, 76, 50], [760, 300, 46, 30], [1240, 300, 52, 34]]
      .map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c.rock}" stroke="${INK}" stroke-width="6"/>`).join('');
    return S.sky(c.wall) + `<path d="${arch(960, 560, 400)}" fill="${c.far}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` + rocks +
      `<path d="M -20 -20 H 1940 L ${pts.reverse().join(' L ')} Z" fill="${c.ceil}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      S.flat(G, c.floor) + extra;
  }
  // {校}'s big lights: a beam from her lamp to the floor, and a glow on the lamp
  const lights = (o, toX, top = 140, bottom = 700) => {
    const l = S.at('xiaoche', o, 'lamp');
    return `<path d="M ${l.x} ${l.y - 14} L ${toX} ${top} L ${toX} ${bottom} L ${l.x} ${l.y + 14} Z" fill="#FFF0B0" opacity=".42"/>` + `<circle cx="${l.x}" cy="${l.y}" r="46" fill="#FFF3B0" opacity=".6"/>`;
  };
  // little stones on the tunnel floor
  const stones = (list) => list.map(([x, s]) => S.rock(x, G + 18, s)).join('');
  // water drops hanging from the tunnel ceiling, each with a little twinkle
  const drips = (xs, s = 1) => xs.map((x, i) => {
    const y = ceilY(x) + 22 * s - 4;
    return S.drop(x, y, s) + S.stars([[x + (i % 2 ? -30 : 30) * s, y + 8 * s, 0.75 * s]]);
  }).join('');
  // small impact lines where the bucket knocks the floor
  const knock = (x, y) => [[-40, -8, -64, -30], [0, -18, 0, -50], [40, -8, 64, -30]].map(([a, b, c2, d]) =>
    `<line x1="${x + a}" y1="${y + b}" x2="${x + c2}" y2="${y + d}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`).join('');
  const ECHO = '#7A706A';

  const book = {
    id: 'shandong',
    title: '山洞', word: '山洞', cars: ['wajueji', 'kache', 'xiaoche'], sub: '{挖}和{校}的故事　新词：山洞',
    cover: {
      label: '一座绿绿的小山，山下有一个黑黑的山洞。{校:车}、{挖:车}和{卡:车}在山洞前面。',
      scene: outside({ hx: 1560, rx: 520, ry: 420, mw: 340, mh: 320 },
        S.flowers(80, 380, G + 120, 3, 0.5) +
        A('kache', { cx: 240, base: G, w: 400 }) + A('wajueji', { cx: 680, base: G, w: 470 }) + A('xiaoche', { cx: 1130, base: G, w: 520 })),
      note: '陪读提示：每次读到红色的“山洞”，指一指这两个字，再指一指画面里黑黑的山洞。'
    },
    pages: [
      {
        lines: ['{校:车}带大家去玩，', '前面有一个山洞。'],
        label: '{校:车}在前面开，{挖}和{卡}跟在后面。前面的小山下有一个山洞。',
        scene: outside({ hx: 1740, rx: 440, ry: 400, mw: 300, mh: 300 },
          A('kache', { cx: 230, base: G, w: 400 }) + A('wajueji', { cx: 690, base: G, w: 470 }) +
          A('xiaoche', { cx: 1190, base: G, w: 530 }) + S.motion(70, 420, 0, 3, 80)),
        note: '指一指：山洞在哪里？谁在最前面？'
      },
      {
        lines: ['山洞黑黑的，', '山洞长长的。'],
        label: '大大的山洞口，里面黑黑的，一圈一圈往里面走，最里面有一个小小的亮点。{挖}看着，有点吃惊。',
        scene: outside({ hx: 1080, rx: 1180, ry: 540, mx: 1150, mw: 600, mh: 480, deep: true, sun: false },
          A('wajueji', { cx: 330, base: G, w: 520, expr: 'surprised' })),
        note: '山洞里面那个小亮点是什么？（山洞的另一头）'
      },
      {
        lines: ['{卡}停在山洞口，', '不敢进去。'],
        label: '{卡:车}停在山洞口前面，有点担心。{校}在后面等着。',
        scene: outside({ hx: 1520, rx: 520, ry: 400, mw: 360, mh: 330 },
          A('xiaoche', { cx: 330, base: G, w: 520 }) + A('kache', { cx: 920, base: G, w: 440, expr: 'worried' })),
        note: '{卡}为什么停下来了？'
      },
      {
        lines: ['叮铃铃……', '{卡}怕山洞。'],
        label: '{卡}小声摇着铃铛，很害怕，在冒汗，后面是黑黑的山洞。',
        scene: (() => {
          const o = { cx: 760, base: G, w: 720, expr: 'worried' }, b = S.at('kache', o, 'bell');
          return outside({ hx: 1620, rx: 480, ry: 400, mw: 340, mh: 320 },
            A('kache', o) + S.sfx('叮铃铃……', b.x - 250, b.y - 30, 76, -6) + S.sweat(b.x + 200, b.y + 40, 1.4) + S.sweat(b.x + 240, b.y + 90, 1));
        })(),
        note: '小声读“叮铃铃……”，问一问：你怕黑吗？'
      },
      {
        lines: ['{挖}说：“玲玲跟着哥哥，', '我先进山洞！”'],
        label: '{挖:车}转过来对着{卡}说话，笑着，很勇敢。{卡}看着{挖}。后面是山洞。',
        scene: outside({ hx: 1780, rx: 380, ry: 380, mw: 280, mh: 290 },
          A('kache', { cx: 450, base: G, w: 450, expr: 'worried' }) + A('wajueji', { cx: 1150, base: G, w: 560, flip: true })),
        note: '安安是哥哥，他怎么照顾妹妹？'
      },
      {
        lines: ['{挖}有一点点怕，', '可是他还是往前开。'],
        label: '山洞里面黑黑的，{挖:车}在冒汗，有一点点怕，但还在往前开。',
        scene: (() => {
          const o = { cx: 960, base: G, w: 600, expr: 'worried' }, h = S.at('wajueji', o, 'hat');
          return inside(false, A('wajueji', o) + S.motion(600, 400, 0, 3, 110) + S.sweat(h.x + 150, h.y + 40, 1.4) + S.sweat(h.x + 190, h.y + 90, 1));
        })(),
        note: '{挖}怕，可是停下来了吗？'
      },
      {
        lines: ['{校}打开大灯，', '山洞亮起来了。'],
        label: '{校:车}打开大灯，一道亮光照进山洞，山洞变亮了，{挖}很开心。',
        scene: (() => {
          const o = { cx: 420, base: G, w: 560 };
          return inside(true, lights(o, 1940) + A('xiaoche', o) + A('wajueji', { cx: 1300, base: G, w: 520 }));
        })(),
        note: '指一指{校}的大灯，灯光照到了哪里？'
      },
      {
        lines: ['山洞里有小石头，', '还有一闪一闪的小水滴。'],
        label: '亮亮的山洞里，地上有几块小石头，山洞顶上挂着一闪一闪的小水滴。{挖}看得很吃惊。',
        scene: (() => {
          const o = { cx: 320, base: G, w: 520 };
          return inside(true, lights(o, 1940) + stones([[1290, 0.7], [1480, 0.5], [1650, 0.8], [1830, 0.55]]) +
            drips([1240, 1420, 1600, 1780], 1.7) + A('xiaoche', o) + A('wajueji', { cx: 900, base: G, w: 500, expr: 'surprised' }));
        })(),
        note: '数一数：有几块小石头？几颗小水滴？'
      },
      {
        lines: ['咚，咚，咚，', '山洞里有回声！'],
        label: '{挖}用铲斗敲一敲地，“咚”！山洞里传来一个比一个小的“咚，咚”。',
        scene: (() => {
          const o = { cx: 300, base: G, w: 520 }, a = { cx: 880, base: G, w: 540 }, b = S.at('wajueji', a, 'bucketBottom');
          return inside(true, lights(o, 1940) + A('xiaoche', o) + A('wajueji', a) + knock(b.x, b.y - 30) +
            S.sfx('咚', b.x + 160, b.y - 10, 104, -6) + S.sfx('咚', b.x + 360, b.y - 150, 84, 4, ECHO) + S.sfx('咚', b.x + 560, b.y - 260, 64, -4, '#A0968E'));
        })(),
        note: '一起学回声：大声说“咚”，再小声说“咚”，再更小声。'
      },
      {
        lines: ['{卡}也进来了，叮铃铃，', '山洞也说叮铃铃！'],
        label: '{卡}从亮亮的山洞口开进来，开心地摇铃。{挖}和{校}在前面回头看，{校}的灯照着{卡}。山洞里传来小小的“叮铃铃”。',
        scene: (() => {
          const l = { cx: 500, base: G, w: 430 }, p = { cx: 1620, base: G, w: 540, flip: true }, b = S.at('kache', l, 'bell');
          const door = `<path d="${arch(130, 300, 330)}" fill="#D8EEF7" stroke="${INK}" stroke-width="8"/>` +
            `<path d="M -20 ${G - 40} H 280 V ${G} H -20 Z" fill="#8CCB5E"/>` + `<path d="${arch(130, 300, 330)}" fill="none" stroke="${INK}" stroke-width="8"/>`;
          return inside(true, lights(p, -20, 160, 700) + door + A('kache', l) + A('wajueji', { cx: 1070, base: G, w: 480, flip: true }) + A('xiaoche', p) +
            S.sfx('叮铃铃！', b.x - 40, b.y - 70, 78, -6) + S.sfx('叮铃铃', 1150, 200, 60, 4, ECHO) + S.sfx('叮铃铃', 1560, 190, 46, -3, '#A0968E'));
        })(),
        note: '先大声“叮铃铃”，再小声学山洞说“叮铃铃”。'
      },
      {
        lines: ['出山洞啦！', '外面有一大片花。'],
        label: '大家从山洞里开出来，{挖}在最前面，外面是一大片开心的小花。',
        scene: outside({ hx: 120, rx: 520, ry: 400, mx: 250, mw: 300, mh: 300 },
          S.flowers(900, 1890, G, 8, 0.62) +
          A('kache', { cx: 640, base: G, w: 390 }) + A('xiaoche', { cx: 1100, base: G, w: 520 }) + A('wajueji', { cx: 1640, base: G, w: 480 }) +
          S.flowers(470, 1880, 690, 12, 0.5)),
        note: '花是什么颜色的？找一找红花、黄花、紫花。'
      },
      {
        lines: ['{校}笑了：', '“安安是勇敢的哥哥。”'],
        label: '花丛里，{校:车}笑着对{挖}说话，{挖}很开心，{卡}在旁边，大家头上有爱心。',
        scene: S.sky() + S.sun(1780, 100, 52) + S.cloud(900, 90, 0.8) + S.flat(G) +
          S.flowers(40, 1880, G, 10, 0.6) +
          A('xiaoche', { cx: 470, base: G, w: 600 }) + A('wajueji', { cx: 1170, base: G, w: 540, flip: true }) + A('kache', { cx: 1660, base: G, w: 440, flip: true }) +
          S.heart(830, 200, 1.2) + S.heart(1430, 150, 0.9) +
          S.flowers(60, 1880, 690, 13, 0.5),
        note: '{挖}哪里勇敢？请孩子说一说。'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“山洞”？',
      note: '答案：正文里一共 11 个“山洞”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${hill(310, 300, 360, 560, false)}
        <path d="M 10 560 H 610" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
        ${mouth(310, 230, 260, { g: 560 })}
      </svg>`
    }
  };
  Book.define(book);
})();

/* 《回家》 可定制书架 · 新词：回家  (故事: docs/十个新故事.md 第 8 个)
   用到的车：挖掘机、小卡车、火车、警车、校车
   {校}、{挖}、{卡}，最后{火+警:称}。{卡}追蝴蝶走丢，{挖}在雾里听铃声找到{卡}。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320';
  const DUSK = '#3E5285', DUSK_GRASS = '#5E8F4E';

  // ---------- park ----------
  const trees = (list) => list.map(([x, s]) => S.tree(x, G, s)).join('');
  // a park clock on a pole, showing five o'clock
  const clock = (x, base, s = 1) => {
    const cy = base - 270 * s, r = 62 * s;
    const t = (150 - 90) * Math.PI / 180; // hour hand at 5
    return `<rect x="${x - 10 * s}" y="${cy}" width="${20 * s}" height="${270 * s}" fill="#6E6964" stroke="${INK}" stroke-width="6"/>` +
      `<circle cx="${x}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="${INK}" stroke-width="8"/>` +
      [0, 90, 180, 270].map(a => { const u = a * Math.PI / 180; return `<circle cx="${x + Math.cos(u) * r * 0.75}" cy="${cy + Math.sin(u) * r * 0.75}" r="${4 * s}" fill="${INK}"/>`; }).join('') +
      `<line x1="${x}" y1="${cy}" x2="${x}" y2="${cy - r * 0.72}" stroke="${INK}" stroke-width="${7 * s}" stroke-linecap="round"/>` +
      `<line x1="${x}" y1="${cy}" x2="${x + Math.cos(t) * r * 0.5}" y2="${cy + Math.sin(t) * r * 0.5}" stroke="#E0352B" stroke-width="${9 * s}" stroke-linecap="round"/>` +
      `<circle cx="${x}" cy="${cy}" r="${7 * s}" fill="${INK}"/>`;
  };
  // a butterfly; (x, y) = its body
  const butterfly = (x, y, s = 1, rot = -10) =>
    `<g transform="rotate(${rot} ${x} ${y})">` +
    [-1, 1].map(d =>
      `<ellipse cx="${x + d * 30 * s}" cy="${y - 20 * s}" rx="${30 * s}" ry="${24 * s}" fill="#F2B630" stroke="${INK}" stroke-width="5" transform="rotate(${d * 25} ${x + d * 30 * s} ${y - 20 * s})"/>` +
      `<ellipse cx="${x + d * 22 * s}" cy="${y + 16 * s}" rx="${20 * s}" ry="${16 * s}" fill="#B57EDC" stroke="${INK}" stroke-width="5"/>` +
      `<circle cx="${x + d * 32 * s}" cy="${y - 22 * s}" r="${7 * s}" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M ${x} ${y - 24 * s} q ${d * 6 * s} ${-20 * s} ${d * 18 * s} ${-26 * s}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`).join('') +
    `<ellipse cx="${x}" cy="${y}" rx="${8 * s}" ry="${28 * s}" fill="${INK}"/></g>`;
  const PARK_TREES = [[120, 1.2], [560, 1], [1480, 1.1], [1840, 1.25]], OPEN_TREES = [[120, 1.2], [1480, 1.1], [1840, 1.25]];
  const park = (extra = '', sky = S.sky() + S.sun(1780, 100, 52) + S.cloud(1000, 90, 0.8), list = PARK_TREES) =>
    sky + S.flat(G) + trees(list) + extra;

  // ---------- fog ----------
  const wave = (y, amp = 20) => {
    const p = []; for (let x = -40; x <= 1960; x += 120) p.push(`Q ${x + 60} ${y - amp} ${x + 120} ${y}`);
    return `M -40 ${y} ` + p.join(' ');
  };
  // white fog over everything drawn so far (draw characters after it so they can still be seen)
  const fog = (o = 0.55) => `<rect x="0" y="0" width="1920" height="700" fill="#FFFFFF" opacity="${o}"/>` +
    [[230, 0.5], [420, 0.55]].map(([y, op]) => `<path d="${wave(y)} V ${y + 110} H -40 Z" fill="#FFFFFF" opacity="${op}"/>`).join('');
  // a low band of fog in front of the wheels
  const fogFront = (y = G - 26, o = 0.6) => `<path d="${wave(y, 26)} V 720 H -40 Z" fill="#FFFFFF" opacity="${o}"/>`;
  // a thought bubble at (x, y) with a little house inside, little circles going down to (fx, fy)
  const thinkHome = (x, y, fx, fy) =>
    [0.25, 0.55].map((k, i) => `<circle cx="${fx + (x - 150 - fx) * k}" cy="${fy + (y + 60 - fy) * k}" r="${12 + i * 8}" fill="#FFFFFF" stroke="${INK}" stroke-width="6"/>`).join('') +
    `<ellipse cx="${x}" cy="${y}" rx="200" ry="130" fill="#FFFFFF" stroke="${INK}" stroke-width="7"/>` +
    S.house(x, y + 90, 0.5) + `<rect x="${x - 55}" y="${y + 15}" width="35" height="30" rx="3" fill="#FFE27A"/>`;
  // {校}'s headlights: a soft cone from her lamp to the side of the picture at x = toX
  const lights = (o, toX, top = 300, bottom = 700) => {
    const l = S.at('xiaoche', o, 'lamp');
    return `<path d="M ${l.x} ${l.y - 14} L ${toX} ${top} L ${toX} ${bottom} L ${l.x} ${l.y + 14} Z" fill="#FFF0B0" opacity=".5"/>` +
      `<circle cx="${l.x}" cy="${l.y}" r="40" fill="#FFF3B0" opacity=".7"/>`;
  };
  // home: a house on a little green hill at the back, with its windows lit (draw before S.flat)
  const home = (x, s = 1, hh = 120) => {
    const b = G - hh;
    return `<path d="M ${x - 520} ${G + 10} Q ${x - 300} ${b - 10} ${x} ${b} Q ${x + 300} ${b - 10} ${x + 520} ${G + 10} Z" fill="${DUSK_GRASS}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      S.house(x, b + 4, s) +
      `<rect x="${x - 110 * s + 6}" y="${b + 4 - 150 * s + 6}" width="${70 * s - 12}" height="${60 * s - 12}" rx="4" fill="#FFE27A"/>` +
      `<circle cx="${x + 30 * s}" cy="${b + 4 - 70 * s}" r="${7 * s}" fill="#FFE27A" stroke="${INK}" stroke-width="4"/>`;
  };
  const dusk = (extra = '') => S.sky(DUSK) + S.moon(1760, 110, 46) + S.stars([[300, 80], [700, 140, 0.8], [1250, 70], [1500, 150, 0.7]]) + extra;

  const book = {
    id: 'huijia',
    title: '回家', word: '回家', cars: ['wajueji', 'kache', 'huoche', 'jingche', 'xiaoche'], sub: '{挖}和{校}的故事　新词：回家',
    cover: {
      label: '傍晚，{校:车}开着大灯在前面，{挖:车}和{卡:车}跟在后面，排好队往亮着灯的家里开。',
      scene: (() => {
        const p = { cx: 1080, base: G, w: 520 };
        return dusk(home(1650, 0.8) + S.flat(G, DUSK_GRASS) +
          A('kache', { cx: 210, base: G, w: 380 }) + A('wajueji', { cx: 610, base: G, w: 450 }) + A('xiaoche', p));
      })(),
      note: '陪读提示：每次读到红色的“回家”，指一指这两个字，再指一指画面里亮着灯的家。'
    },
    pages: [
      {
        lines: ['{挖}和{卡}在公园玩，', '{校}说：“五点回家哦。”'],
        label: '公园里有大树和一个大钟，钟指着五点。{校:车}对{挖}和{卡}说话，{挖}和{卡}看着{校}。',
        scene: park(clock(770, G, 1) +
          A('xiaoche', { cx: 370, base: G, w: 560 }) + A('wajueji', { cx: 1150, base: G, w: 520, flip: true }) + A('kache', { cx: 1630, base: G, w: 440, flip: true })),
        note: '指一指公园的钟：五点了吗？'
      },
      {
        lines: ['{卡}追着一只蝴蝶，', '跑呀跑，跑远了。'],
        label: '{卡:车}开心地追着前面的一只黄色蝴蝶，跑得很快。',
        scene: park(A('kache', { cx: 900, base: G, w: 500 }) + S.motion(600, 400, 0, 3, 120) + butterfly(1350, 230, 1.3), undefined, OPEN_TREES),
        note: '蝴蝶在哪里？蝴蝶是什么颜色的？'
      },
      {
        lines: ['起雾了，白白的，', '{卡}找不到回家的路。'],
        label: '公园里起了白白的雾，大树都看不清了。{卡:车}在雾里，很担心。',
        scene: park(fog(0.6) + A('kache', { cx: 960, base: G, w: 500, expr: 'worried' }) + fogFront() +
          S.sfx('?', 1310, 250, 120, 8)),
        note: '雾是什么颜色的？在雾里能看清吗？'
      },
      {
        lines: ['叮铃铃……叮铃铃……', '{卡}想回家。'],
        label: '浓浓的雾里，{卡}很难过，摇着铃铛。{卡}在想家里的小房子。',
        scene: (() => {
          const o = { cx: 760, base: G, w: 680, expr: 'sad' }, b = S.at('kache', o, 'bell');
          return park(fog(0.7) + A('kache', o) + fogFront() +
            S.sfx('叮铃铃……', b.x - 300, b.y - 40, 70, -6) + S.sfx('叮铃铃……', b.x - 330, b.y + 50, 54, -4, '#7A706A') +
            thinkHome(1500, 190, b.x + 150, b.y + 30));
        })(),
        note: '{卡}在想什么？（家）'
      },
      {
        lines: ['{挖}听见铃声：', '“{卡}，我带你回家！”'],
        label: '{挖:车}在雾里，听见远处小小的“叮铃铃”，往那边看。',
        scene: park(fog(0.65) + A('wajueji', { cx: 700, base: G, w: 580, expr: 'surprised' }) + fogFront() +
          S.sfx('叮铃铃', 1500, 280, 60, 6, '#8A817A')),
        note: '铃声是谁的？'
      },
      {
        lines: ['雾里看不清，{挖}有点怕，', '可是他没有停下来。'],
        label: '浓浓的雾里，{挖:车}有点害怕，在冒汗，但还在往前开。',
        scene: (() => {
          const o = { cx: 960, base: G, w: 600, expr: 'worried' }, h = S.at('wajueji', o, 'hat');
          return park(fog(0.72) + A('wajueji', o) + S.motion(600, 400, 0, 3, 110) + fogFront(G - 30, 0.65) +
            S.sweat(h.x + 150, h.y + 40, 1.4) + S.sweat(h.x + 190, h.y + 90, 1), undefined, OPEN_TREES);
        })(),
        note: '{挖}怕吗？停下来了吗？'
      },
      {
        lines: ['“{卡}，我在这里！', '我们一起回家！”'],
        label: '雾里，{挖}找到了{卡}。{挖}对着{卡}说话，{卡}转过来看见{挖}，很吃惊。',
        scene: park(fog(0.55) + A('wajueji', { cx: 560, base: G, w: 560 }) + A('kache', { cx: 1360, base: G, w: 460, flip: true, expr: 'surprised' }) + fogFront()),
        note: '{挖}找到{卡}了吗？'
      },
      {
        lines: ['找到{卡}了！', '{挖}带着{卡:称}回家。'],
        label: '雾变薄了，{挖}在前面开，{卡}开心地跟在{挖}后面，头上有爱心。',
        scene: park(fog(0.35) + A('kache', { cx: 620, base: G, w: 450 }) + A('wajueji', { cx: 1240, base: G, w: 540 }) +
          S.motion(330, 420, 0, 3, 90) + S.heart(940, 230, 1.1) + fogFront(G - 20, 0.45)),
        note: '谁在前面？谁跟在后面？'
      },
      {
        lines: ['嘀——{校}按喇叭：', '“回家啦，跟着我的灯！”'],
        label: '{校:车}开着大灯来了，按着喇叭“嘀——”，灯光照着{挖}和{卡}。',
        scene: (() => {
          const p = { cx: 1450, base: G, w: 580, flip: true }, l = S.at('xiaoche', p, 'lamp');
          return park(fog(0.4) + lights(p, -20, 280, 700) + A('kache', { cx: 280, base: G, w: 420 }) + A('wajueji', { cx: 760, base: G, w: 500 }) +
            A('xiaoche', p) + S.sfx('嘀——', l.x + 140, 220, 90, -4));
        })(),
        note: '学一学喇叭声：“嘀——”'
      },
      {
        lines: ['一辆，两辆，三辆，', '大家排好队回家。'],
        label: '傍晚，{卡}、{挖}、{校}排成一队往右开，头上是数字 1、2、3，{校}的大灯照着前面的路。',
        scene: (() => {
          const p = { cx: 1340, base: G, w: 540 };
          return park(lights(p, 1940, 330, 700) +
            A('kache', { cx: 250, base: G, w: 400 }) + A('wajueji', { cx: 760, base: G, w: 470 }) + A('xiaoche', p) +
            S.numberTag(1, 250, 150) + S.numberTag(2, 700, 150) + S.numberTag(3, 1300, 150),
            S.sky(S.colors.evening) + S.sun(1640, 110, 56, '#FF8A3D') + S.cloud(470, 80, 0.8));
        })(),
        note: '一起数：一辆、两辆、三辆。'
      },
      {
        lines: ['回家了！家里的灯亮着，', '{火+警:称}在等。'],
        label: '天黑了，小山上的家窗户亮着灯。{校}、{挖}、{卡}开回来了，{火:全}和{警:全}在家门前等着。',
        scene: dusk(home(960, 0.85, 170) + S.flat(G, DUSK_GRASS) +
          A('kache', { cx: 170, base: G, w: 300 }) + A('wajueji', { cx: 510, base: G, w: 360 }) + A('xiaoche', { cx: 920, base: G, w: 400 }) +
          A('jingche', { cx: 1340, base: G, w: 350, flip: true }) + A('huoche', { cx: 1700, base: G, w: 420, flip: true })),
        note: '指一指：亮着灯的窗户在哪里？{火+警:称}在哪里？'
      },
      {
        lines: ['{警:称}抱抱{卡}：', '“回家真好。”'],
        label: '晚上在家门前，{警:全}和{卡}靠在一起抱抱，头上有爱心。{挖}在旁边开心地看着。',
        scene: dusk(home(380, 0.85) + S.flat(G, DUSK_GRASS) +
          A('jingche', { cx: 770, base: G, w: 460 }) + A('kache', { cx: 1105, base: G, w: 420, flip: true }) +
          A('wajueji', { cx: 1630, base: G, w: 470, flip: true }) +
          S.heart(940, 200, 1.4) + S.heart(1060, 140, 0.9) + S.heart(840, 130, 0.8)),
        note: '抱一抱孩子，一起说“回家真好”。'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“回家”？',
      note: '答案：正文里一共 10 个“回家”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${S.house(310, 560, 1.5)}
        <rect x="152" y="342" width="91" height="76" rx="5" fill="#FFE27A"/>
        <path d="M 20 562 H 600" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
      </svg>`
    }
  };
  Book.define(book);
})();

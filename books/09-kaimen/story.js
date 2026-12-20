/* 《开门》 可定制书架 9 · 新词：开门  (故事: docs/十个新故事.md 第 4 个)
   用到的车：挖掘机、小卡车、火车、警车
   车库门打不开：{警:称}说先找原因，{火:称}认真修，{挖}挖出卡住的小石头。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320';
  const NIGHT = '#263A5C', NIGHT_GRASS = '#4A7A44';
  const night = (extra = '', moonX = 160) => S.sky(NIGHT) + S.moon(moonX, 110, 50) +
    S.stars([[420, 80], [700, 150, 0.8], [960, 70], [1100, 190, 0.7]]) + S.flat(G, NIGHT_GRASS) + extra;

  // the family garage: building from x0 to x1 standing on the ground line, with a big roll-up door.
  //   open: the door is rolled up and the light inside is on; stone: the little stone stuck in the left door track;
  //   lamp: the lamp over the door is on. door(x0, x1) gives the door edges.
  const WH = 400, DH = 330, DOOR = '#A9C3D6';
  const door = (x0, x1) => ({ l: x0 + 70, r: x1 - 70 });
  const slats = (l, r, y0, y1) => Array.from({ length: Math.floor((y1 - y0) / 55) }, (_, i) =>
    `<line x1="${l + 14}" y1="${y0 + 55 * (i + 1)}" x2="${r - 14}" y2="${y0 + 55 * (i + 1)}" stroke="#7F9BB2" stroke-width="6" stroke-linecap="round"/>`).join('');
  const garage = (x0, x1, { open = false, stone = false, lamp = false, base = G } = {}) => {
    const { l, r } = door(x0, x1), m = (x0 + x1) / 2, top = base - DH;
    return `<rect x="${x0}" y="${base - WH}" width="${x1 - x0}" height="${WH}" fill="#FFF1D6" stroke="${INK}" stroke-width="8"/>` +
      `<path d="M ${x0 - 40} ${base - WH + 4} L ${m} ${base - WH - 110} L ${x1 + 40} ${base - WH + 4} Z" fill="#DD3B26" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      // the lamp over the door
      (lamp ? `<circle cx="${m}" cy="${top - 34}" r="44" fill="#FFE27A" opacity=".45"/>` : '') +
      `<circle cx="${m}" cy="${top - 34}" r="17" fill="${lamp ? '#FFE27A' : '#B9B4AC'}" stroke="${INK}" stroke-width="6"/>` +
      // the door tracks on both sides
      `<rect x="${l - 18}" y="${top}" width="18" height="${DH}" fill="#7A7570" stroke="${INK}" stroke-width="6"/>` +
      `<rect x="${r}" y="${top}" width="18" height="${DH}" fill="#7A7570" stroke="${INK}" stroke-width="6"/>` +
      (open
        ? `<rect x="${l}" y="${top}" width="${r - l}" height="${DH}" fill="#FFE9A8" stroke="${INK}" stroke-width="8"/>` +
          `<path d="M ${l} ${base - 70} H ${r}" stroke="#E9C77A" stroke-width="6"/>` +
          `<rect x="${l}" y="${top}" width="${r - l}" height="46" fill="${DOOR}" stroke="${INK}" stroke-width="8"/>`
        : `<rect x="${l}" y="${top}" width="${r - l}" height="${DH}" fill="${DOOR}" stroke="${INK}" stroke-width="8"/>` + slats(l, r, top, base) +
          `<rect x="${m - 40}" y="${base - 40}" width="80" height="18" rx="9" fill="#5E5A56" stroke="${INK}" stroke-width="5"/>`) +
      (stone ? pebble(l - 8, base - 2) : '');
  };
  // the little tan stone that got stuck in the door track; (x, y) = middle of its bottom
  const pebble = (x, y, s = 1) =>
    `<path d="M ${x - 26 * s} ${y} Q ${x - 32 * s} ${y - 30 * s} ${x - 6 * s} ${y - 36 * s} Q ${x + 22 * s} ${y - 40 * s} ${x + 30 * s} ${y - 14 * s} Q ${x + 32 * s} ${y} ${x + 20 * s} ${y + 2 * s} Z" fill="#D9A066" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M ${x - 12 * s} ${y - 24 * s} q ${8 * s} ${-6 * s} ${16 * s} ${-4 * s}" fill="none" stroke="#F4D7B0" stroke-width="${5 * s}" stroke-linecap="round"/>`;
  // warm light from the open door spilling onto the ground
  const spill = (x0, x1) => {
    const { l, r } = door(x0, x1);
    return `<path d="M ${l} ${G} L ${r} ${G} L ${r + 70} 700 L ${l - 70} 700 Z" fill="#FFE9A8" opacity=".5"/>`;
  };
  // a red toolbox on {火}'s roof (drawn in his own 600 x 340 canvas, not flipped)
  const toolbox = `<path d="M 128 60 Q 128 38 156 38 Q 184 38 184 60" fill="none" stroke="${INK}" stroke-width="8"/>` +
    `<rect x="104" y="58" width="104" height="42" rx="8" fill="#E0352B" stroke="${INK}" stroke-width="7"/>` +
    `<rect x="146" y="70" width="20" height="12" rx="3" fill="#F2C230" stroke="${INK}" stroke-width="4"/>`;
  // {火}'s little helper arm holding a screwdriver from (x1, y1) to the screw at (x2, y2)
  const screwdriver = (x1, y1, x2, y2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), len = Math.hypot(x2 - x1, y2 - y1);
    const px = (t) => x1 + c * len * t, py = (t) => y1 + s * len * t;
    return `<line x1="${x1}" y1="${y1}" x2="${px(0.45)}" y2="${py(0.45)}" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>` +
      `<line x1="${x1}" y1="${y1}" x2="${px(0.45)}" y2="${py(0.45)}" stroke="#B9B4AC" stroke-width="9" stroke-linecap="round"/>` +
      `<line x1="${px(0.45)}" y1="${py(0.45)}" x2="${px(0.7)}" y2="${py(0.7)}" stroke="${INK}" stroke-width="30" stroke-linecap="round"/>` +
      `<line x1="${px(0.45)}" y1="${py(0.45)}" x2="${px(0.7)}" y2="${py(0.7)}" stroke="#F2C230" stroke-width="18" stroke-linecap="round"/>` +
      `<line x1="${px(0.7)}" y1="${py(0.7)}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>` +
      `<line x1="${px(0.7)}" y1="${py(0.7)}" x2="${x2}" y2="${y2}" stroke="#D5D3CF" stroke-width="5" stroke-linecap="round"/>`;
  };
  // a screw head with a little turning arrow around it
  const screw = (x, y) =>
    `<circle cx="${x}" cy="${y}" r="13" fill="#D5D3CF" stroke="${INK}" stroke-width="5"/>` +
    `<path d="M ${x - 30} ${y - 26} A 40 40 0 0 1 ${x + 34} ${y - 20}" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M ${x + 20} ${y - 30} L ${x + 36} ${y - 18} L ${x + 18} ${y - 12}" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  // a dashed ring to point at something small
  const ring = (x, y, r = 50) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#FFE27A" stroke-width="7" stroke-dasharray="14 12"/>`;
  // where {挖}'s bucket ends up (not flipped): x and the y of its bottom
  const bucket = (cx, w) => ({ x: cx - w / 2 + 517 * w / 600, y: G - 44 * w / 600 });
  // inside the garage at bedtime: warm wall, wooden floor, a window with the night sky, the closed door on the right
  const inside = (extra = '') =>
    `<rect x="0" y="0" width="1920" height="700" fill="#EBD3A6"/>` +
    `<rect x="760" y="70" width="420" height="230" rx="12" fill="${NIGHT}" stroke="${INK}" stroke-width="8"/>` +
    S.moon(1080, 150, 40) + S.stars([[850, 130, 0.8], [960, 220, 0.7]]) +
    `<path d="M 970 70 V 300" stroke="${INK}" stroke-width="8"/>` +
    S.flat(G, '#B98A5A') +
    `<rect x="1580" y="${G - DH}" width="340" height="${DH}" fill="${DOOR}" stroke="${INK}" stroke-width="8"/>` + slats(1580, 1920, G - DH, G) + extra;

  const book = {
    id: 'kaimen',
    title: '开门', word: '开门', cars: ['wajueji', 'kache', 'huoche', 'jingche'], sub: '{挖}一家的故事　新词：开门',
    cover: {
      label: '晚上，红屋顶的车库门关着。{火:车}、{警:车}、{卡:车}和{挖:车}一家在门前，门上有个问号。',
      scene: night(garage(1300, 1900, { stone: true }) +
        A('huoche', { cx: 230, base: G, w: 440 }) + A('jingche', { cx: 650, base: G, w: 360 }) +
        A('kache', { cx: 1010, base: G, w: 350 }) + A('wajueji', { cx: 1400, base: G, w: 410 }) +
        S.sfx('?', 1700, 330, 120, 8)),
      note: '陪读提示：每次读到红色的“开门”，指一指这两个字，再指一指画面里的车库门。'
    },
    pages: [
      {
        lines: ['天黑了，{挖}要开门，', '车库的门关着。'],
        label: '晚上，月亮和星星出来了。{挖:车}开到红屋顶的车库前面，大大的车库门关着。',
        scene: night(garage(1100, 1900, { stone: true }) + A('wajueji', { cx: 600, base: G, w: 580 })),
        note: '天黑了吗？车库的门是开着还是关着？'
      },
      {
        lines: ['{挖}说：“开门，开门！”', '门不动。'],
        label: '{挖}对着车库门喊开门，门一动也不动，门上有个问号，{挖}很吃惊。',
        scene: night(garage(1100, 1900, { stone: true }) + A('wajueji', { cx: 720, base: G, w: 580, expr: 'surprised' }) +
          S.sfx('?', 1500, 330, 130, 8)),
        note: '学{挖}大声说：“开门，开门！”'
      },
      {
        lines: ['{卡}也说：叮铃铃！', '开门呀！'],
        label: '{卡:车}开到车库门前，摇着车顶的铃铛；{挖}在后面看着。',
        scene: (() => {
          const o = { cx: 900, base: G, w: 480 };
          const b = S.at('kache', o, 'bell');
          return night(garage(1160, 1900, { stone: true }) + A('wajueji', { cx: 380, base: G, w: 540 }) + A('kache', o) +
            S.sfx('叮铃铃！', b.x - 20, b.y - 60, 84, -6));
        })(),
        note: '一起摇摇手，学{卡}：叮铃铃！'
      },
      {
        lines: ['开门，开门，', '门就是不开。'],
        label: '{挖}和{卡}都很着急，冒着汗，车库门还是紧紧地关着。',
        scene: night(garage(1160, 1900, { stone: true }) +
          A('wajueji', { cx: 420, base: G, w: 540, expr: 'worried' }) + S.sweat(560, 290, 1.4) +
          A('kache', { cx: 940, base: G, w: 450, expr: 'worried' }) + S.sweat(1010, 380, 1.2) +
          S.sfx('?', 1420, 300, 110, -6) + S.sfx('?', 1620, 260, 90, 8)),
        note: '{挖}和{卡}是什么表情？（着急）'
      },
      {
        lines: ['{警:全}说：“别着急，', '开门要先找找原因。”'],
        label: '{警:车}从左边开过来，面对{挖}和{卡}，冷静地说话；两辆车在车库门前转过身来听。',
        scene: night(garage(1300, 1900, { stone: true }) +
          A('jingche', { cx: 360, base: G, w: 480 }) +
          A('kache', { cx: 900, base: G, w: 420, flip: true }) +
          A('wajueji', { cx: 1380, base: G, w: 500, flip: true })),
        note: '门打不开，可能是为什么？先猜一猜。'
      },
      {
        lines: ['{火:全}来帮忙开门，', '他最会修东西。'],
        label: '{火:车}开过来，车顶上放着红色的工具箱；{挖}在车库门前开心地等{火:称}。',
        scene: night(garage(1300, 1900, { stone: true }) +
          A('huoche', { cx: 600, base: G, w: 620, front: toolbox }) + S.motion(230, 400, 0, 3, 100) +
          A('wajueji', { cx: 1240, base: G, w: 480, flip: true })),
        note: '{火:称}车顶上带了什么？（工具箱）'
      },
      {
        lines: ['{火:称}用灯照一照，', '门上卡了一块小石头！'],
        label: '{火}的车灯照着车库门左下角的门轨，那里卡着一块小石头，用黄圈圈出来了。{火}很吃惊。',
        scene: (() => {
          const o = { cx: 820, base: G, w: 600, expr: 'surprised' };
          const l = S.at('huoche', o, 'lamp'), d = door(1180, 1900);
          return night(garage(1180, 1900, { stone: true }) + S.beam(l.x, l.y, d.l - 70, d.l + 60, G) +
            ring(d.l - 4, G - 24, 52) + A('huoche', o) + S.sfx('!', d.l + 10, G - 110, 110, 0));
        })(),
        note: '找一找：小石头在哪里？'
      },
      {
        lines: ['{挖}说：“我来帮你开门！”', '他轻轻把石头挖出来。'],
        label: '{挖}用铲斗轻轻把小石头从门轨里挖出来，石头在铲斗里；{火}在后面看着。',
        scene: (() => {
          const w = 520, cx = 1254 - 517 * w / 600 + w / 2, b = bucket(cx, w);
          return night(garage(1180, 1900) + A('huoche', { cx: 380, base: G, w: 520 }) +
            A('wajueji', { cx, base: G, w }) + pebble(b.x + 4, b.y - 30) + S.heart(780, 230, 1));
        })(),
        note: '{挖}是轻轻地挖，还是用力地挖？'
      },
      {
        lines: ['{火:称}认真拧好螺丝：', '“好了，开门吧！”'],
        label: '{火}伸出小手臂，用螺丝刀认真地拧门轨上的螺丝；{挖}在后面看。',
        scene: (() => {
          const o = { cx: 930, base: G, w: 560 };
          const f = S.at('huoche', o, 'front'), d = door(1180, 1900);
          return night(garage(1180, 1900) + A('wajueji', { cx: 360, base: G, w: 500 }) + A('huoche', o) +
            screwdriver(f.x - 6, f.y - 10, d.l - 9, G - 120) + screw(d.l - 9, G - 120) +
            S.sfx('咔哒！', d.l + 170, G - 190, 84, -6));
        })(),
        note: '学{火:称}拧螺丝，小手转一转。'
      },
      {
        lines: ['“一，二，三，开门！”', '门开了！'],
        label: '车库门卷上去了，里面的灯亮了，暖暖的光照出来。一家人在门前很开心，天上有 1、2、3。',
        scene: night(garage(1340, 1920, { open: true, lamp: true }) + spill(1340, 1920) +
          S.numberTag(1, 480, 240, 48) + S.numberTag(2, 620, 240, 48) + S.numberTag(3, 760, 240, 48) +
          A('huoche', { cx: 220, base: G, w: 420 }) + A('jingche', { cx: 620, base: G, w: 350 }) +
          A('kache', { cx: 960, base: G, w: 340, expr: 'surprised' }) + A('wajueji', { cx: 1300, base: G, w: 400, expr: 'surprised' })),
        note: '一起数“一、二、三”，再大声说“开门！”'
      },
      {
        lines: ['开门啦！大家开进家里，', '{卡}第一个进去。'],
        label: '车库门开着，灯亮着。{卡}第一个开进门里，{挖}、{警}和{火}跟在后面。',
        scene: night(garage(1340, 1920, { open: true, lamp: true }) + spill(1340, 1920) +
          A('huoche', { cx: 210, base: G, w: 400 }) + A('jingche', { cx: 600, base: G, w: 360 }) +
          A('wajueji', { cx: 1060, base: G, w: 440 }) + A('kache', { cx: 1600, base: G, w: 380 }) +
          S.motion(1370, 440, 0, 3, 70)),
        note: '谁第一个进去？谁第二个？'
      },
      {
        lines: ['睡觉前，{挖}说：', '“明天我来开门！”'],
        label: '车库里面，窗外是月亮和星星。大家都困了，准备睡觉；{挖}对着车库门，说明天自己来开门。',
        scene: inside(A('huoche', { cx: 240, base: G, w: 440, expr: 'sleepy' }) + A('jingche', { cx: 650, base: G, w: 360, expr: 'sleepy' }) +
          A('kache', { cx: 1000, base: G, w: 350, expr: 'sleepy' }) + A('wajueji', { cx: 1380, base: G, w: 410, expr: 'sleepy' }) +
          S.sfx('z z', 380, 150, 70, 0) + S.sfx('z z', 700, 378, 60, 0)),
        note: '小声一点读，和孩子一起说晚安。'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“开门”？',
      note: '答案：正文里一共 13 个“开门”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(310 590) scale(0.82) translate(-310 -590)">${garage(40, 580, { open: true, lamp: true, base: 590 })}${S.arrow(310, 530, 310, 340)}</g>
        <path d="M 30 590 H 590" stroke="#262320" stroke-width="12" stroke-linecap="round"/>
      </svg>`
    }
  };
  Book.define(book);
})();

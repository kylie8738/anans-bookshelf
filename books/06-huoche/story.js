/* 《火车》 可定制书架 6 · 新词：火车  (故事: docs/十个新故事.md 第 1 个)
   用到的车：挖掘机、小卡车、火车 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320';
  const G = 560;   // ground line: the railway track
  const FG = 645;  // a lane nearer to us, in front of the track ({挖} and {卡} stand here)
  const day = (extra = '') => S.sky() + S.sun(1780, 100, 56) + S.cloud(380, 110, 1) + S.cloud(1050, 80, 0.8) + S.flat(G) + extra;

  // ---------- local props ----------
  const RAIL = '#8E8A84', RAIL_NEW = '#C9C4BC', SLEEPER = '#8A5A33', HOLE = '#5A3D26';
  const GAP = [900, 1100]; // where the track is broken
  const rock = (x, y, s) => S.rock(x, y, s).replace('#A7A29A', '#C9B48E'); // a sandy big stone

  // the railway track from x0 to x1 seen from the side. broken: a hole and a missing piece of rail between GAP.
  // fixed: the rock is in the hole and a new shiny piece of rail lies over it.
  function track(x0 = -20, x1 = 1940, { broken = false, fixed = false, rockIn = false } = {}) {
    const [a, b] = GAP;
    const inGap = (x) => (broken || fixed) && x > a - 30 && x < b + 30;
    let s = '';
    if (broken || fixed) {
      s += `<path d="M ${a - 30} ${G + 2} Q ${a - 10} ${G + 96} ${(a + b) / 2} ${G + 100} Q ${b + 10} ${G + 96} ${b + 30} ${G + 2} Z" fill="${HOLE}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
      if (rockIn || fixed) s += fixed ? rock((a + b) / 2, G + 92, 1.5) : rock((a + b) / 2, G + 96, 1.8);
      else s += `<g transform="rotate(-24 ${a + 70} ${G + 60})">` + // the broken bit of rail lying in the hole
        `<rect x="${a + 10}" y="${G + 52}" width="120" height="16" rx="3" fill="${RAIL}" stroke="${INK}" stroke-width="6"/></g>`;
    }
    for (let x = x0 + 30; x < x1; x += 96) {
      if (inGap(x) && !fixed) continue;
      if (inGap(x) && fixed && (x < a || x > b)) continue;
      s += `<rect x="${x - 23}" y="${G + 4}" width="46" height="22" rx="3" fill="${SLEEPER}" stroke="${INK}" stroke-width="6"/>`;
    }
    const rail = (p, q, color = RAIL) =>
      `<rect x="${p}" y="${G - 8}" width="${q - p}" height="16" rx="3" fill="${color}" stroke="${INK}" stroke-width="6"/>` +
      `<line x1="${p + 10}" y1="${G - 3}" x2="${q - 10}" y2="${G - 3}" stroke="#E4E1DC" stroke-width="4" stroke-linecap="round"/>`;
    if (broken && !fixed) {
      // rail ends with a jagged broken edge
      s += `<path d="M ${x0} ${G - 8} H ${a} L ${a - 12} ${G - 1} L ${a + 4} ${G + 8} H ${x0} Z" fill="${RAIL}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
        `<path d="M ${x1} ${G - 8} H ${b} L ${b + 12} ${G - 1} L ${b - 4} ${G + 8} H ${x1} Z" fill="${RAIL}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
    } else if (fixed) {
      s += rail(x0, a) + rail(b, x1) + rail(a - 8, b + 8, RAIL_NEW) +
        [a + 8, a + 30, b - 30, b - 8].map(x => `<circle cx="${x}" cy="${G}" r="5" fill="${INK}"/>`).join('');
    } else s += rail(x0, x1);
    return s;
  }

  // a watermelon lying on its side; (x, y) = middle, r = half its width
  const melon = (x, y, r = 46) =>
    `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.8}" fill="#3E9A4F" stroke="${INK}" stroke-width="7"/>` +
    [-0.5, 0, 0.5].map(k => `<path d="M ${x + k * r} ${y - r * 0.78} Q ${x + k * r * 1.35} ${y} ${x + k * r} ${y + r * 0.78}" fill="none" stroke="#1F6A2E" stroke-width="${r * 0.13}" stroke-linecap="round"/>`).join('') +
    `<path d="M ${x - r * 0.5} ${y - r * 0.5} q ${r * 0.2} ${-r * 0.18} ${r * 0.42} ${-r * 0.2}" fill="none" stroke="#9FD48A" stroke-width="${r * 0.1}" stroke-linecap="round"/>`;
  // a slice of watermelon: half a circle, flat red side up; rot tilts it
  const slice = (x, y, r = 50, rot = 0) =>
    `<g transform="rotate(${rot} ${x} ${y})">` +
    `<path d="M ${x - r} ${y} A ${r} ${r} 0 0 0 ${x + r} ${y} Z" fill="#3E9A4F" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M ${x - r * 0.8} ${y} A ${r * 0.8} ${r * 0.8} 0 0 0 ${x + r * 0.8} ${y} Z" fill="#F0525A"/>` +
    `<path d="M ${x - r} ${y} H ${x + r}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` +
    [[-0.4, 0.25], [0, 0.45], [0.4, 0.25], [-0.15, 0.62], [0.2, 0.6]].map(([dx, dy]) =>
      `<ellipse cx="${x + dx * r}" cy="${y + dy * r}" rx="${r * 0.05}" ry="${r * 0.08}" fill="${INK}"/>`).join('') + `</g>`;
  // half a watermelon on the ground, cut side up-front
  const halfMelon = (x, base, r = 90) =>
    `<path d="M ${x - r} ${base - r * 0.55} A ${r} ${r * 0.7} 0 0 0 ${x + r} ${base - r * 0.55} Z" fill="#3E9A4F" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
    `<ellipse cx="${x}" cy="${base - r * 0.55}" rx="${r}" ry="${r * 0.28}" fill="#F0525A" stroke="${INK}" stroke-width="7"/>` +
    [[-0.5, 0], [-0.1, -0.08], [0.3, 0.04], [0.6, -0.04], [0.1, 0.1]].map(([dx, dy]) =>
      `<ellipse cx="${x + dx * r}" cy="${base - r * 0.55 + dy * r}" rx="${r * 0.04}" ry="${r * 0.06}" fill="${INK}"/>`).join('');
  // a flat wagon from x0 to x1 running on the track; coupler at the right end to {火}'s back; load = what lies on it
  const DECK = G - 96;
  const wagon = (x0, x1, load = '') =>
    load +
    `<rect x="${x0 + 30}" y="${G - 70}" width="${x1 - x0 - 60}" height="24" rx="6" fill="#4A4540" stroke="${INK}" stroke-width="7"/>` +
    `<rect x="${x0}" y="${DECK}" width="${x1 - x0}" height="32" rx="6" fill="#B7793F" stroke="${INK}" stroke-width="7"/>` +
    Array.from({ length: Math.floor((x1 - x0) / 80) }, (_, i) => `<line x1="${x0 + 60 + i * 80}" y1="${DECK + 6}" x2="${x0 + 60 + i * 80}" y2="${DECK + 26}" stroke="${INK}" stroke-width="4"/>`).join('') +
    `<rect x="${x1 - 4}" y="${G - 82}" width="44" height="14" rx="5" fill="#9A958E" stroke="${INK}" stroke-width="5"/>` +
    [x0 + 80, x1 - 80].map(x => `<circle cx="${x}" cy="${G - 30}" r="26" fill="#6E6964" stroke="${INK}" stroke-width="7"/><circle cx="${x}" cy="${G - 30}" r="9" fill="#D9D6D0" stroke="${INK}" stroke-width="5"/>`).join('');
  // a pile of watermelons on a wagon deck between x0 and x1
  const melonLoad = (x0, x1, r = 44) => {
    const n = Math.max(2, Math.floor((x1 - x0 - 30) / (r * 2.05)));
    const step = (x1 - x0) / n, top = [];
    for (let i = 0; i < n - 1; i++) top.push(melon(x0 + step * (i + 1), DECK - r * 0.8 * 2.4, r));
    return Array.from({ length: n }, (_, i) => melon(x0 + step * (i + 0.5), DECK - r * 0.78, r)).join('') + top.join('');
  };
  // {火}'s red toolbox with a spanner and a hammer
  const toolbox = (x, base, s = 1) =>
    `<g transform="rotate(-20 ${x - 30 * s} ${base - 80 * s})"><rect x="${x - 40 * s}" y="${base - 130 * s}" width="${18 * s}" height="${80 * s}" rx="${6 * s}" fill="#B7793F" stroke="${INK}" stroke-width="6"/>` +
    `<rect x="${x - 62 * s}" y="${base - 150 * s}" width="${62 * s}" height="${30 * s}" rx="${6 * s}" fill="#9A958E" stroke="${INK}" stroke-width="6"/></g>` +
    `<path d="M ${x + 34 * s} ${base - 60 * s} L ${x + 48 * s} ${base - 136 * s}" stroke="${INK}" stroke-width="${22 * s}" stroke-linecap="round"/>` +
    `<path d="M ${x + 34 * s} ${base - 60 * s} L ${x + 48 * s} ${base - 136 * s}" stroke="#D5D3CF" stroke-width="${11 * s}" stroke-linecap="round"/>` +
    `<path d="M ${x + 28 * s} ${base - 160 * s} a ${22 * s} ${22 * s} 0 1 0 ${40 * s} ${6 * s} l ${-14 * s} ${4 * s} l ${-6 * s} ${-14 * s} Z" fill="#D5D3CF" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M ${x - 30 * s} ${base - 86 * s} V ${base - 104 * s} H ${x + 30 * s} V ${base - 86 * s}" fill="none" stroke="${INK}" stroke-width="${10 * s}" stroke-linejoin="round"/>` +
    `<rect x="${x - 80 * s}" y="${base - 86 * s}" width="${160 * s}" height="${86 * s}" rx="${8 * s}" fill="#DD3B26" stroke="${INK}" stroke-width="7"/>` +
    `<rect x="${x - 80 * s}" y="${base - 86 * s}" width="${160 * s}" height="${22 * s}" rx="${6 * s}" fill="#B82E1D" stroke="${INK}" stroke-width="6"/>` +
    `<rect x="${x - 14 * s}" y="${base - 70 * s}" width="${28 * s}" height="${16 * s}" rx="${3 * s}" fill="#F2C230" stroke="${INK}" stroke-width="4"/>`;
  // a yellow tape measure pulled from x0 to its case at x1, at height y
  const tape = (x0, x1, y) =>
    `<rect x="${x0}" y="${y - 9}" width="${x1 - x0}" height="18" fill="#F2C230" stroke="${INK}" stroke-width="5"/>` +
    Array.from({ length: Math.floor((x1 - x0) / 20) }, (_, i) => `<line x1="${x0 + 10 + i * 20}" y1="${y - 9}" x2="${x0 + 10 + i * 20}" y2="${y - (i % 5 ? 2 : -4)}" stroke="${INK}" stroke-width="3"/>`).join('') +
    `<rect x="${x0 - 8}" y="${y - 14}" width="12" height="28" rx="3" fill="#9A958E" stroke="${INK}" stroke-width="4"/>` +
    `<rect x="${x1}" y="${y - 42}" width="76" height="76" rx="18" fill="#F2C230" stroke="${INK}" stroke-width="7"/>` +
    `<circle cx="${x1 + 38}" cy="${y - 4}" r="18" fill="#DD3B26" stroke="${INK}" stroke-width="5"/>`;
  // a little sparkle (new, shiny)
  const sparkle = (x, y, s = 1) =>
    `<path d="M ${x} ${y - 24 * s} Q ${x + 4 * s} ${y - 4 * s} ${x + 24 * s} ${y} Q ${x + 4 * s} ${y + 4 * s} ${x} ${y + 24 * s} Q ${x - 4 * s} ${y + 4 * s} ${x - 24 * s} ${y} Q ${x - 4 * s} ${y - 4 * s} ${x} ${y - 24 * s} Z" fill="#FFE27A" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;

  // {火} (facing right) on the track: cx, w. Returns where his back coupler is, so a wagon can join on.
  const guiBack = (cx, w) => cx - w / 2 + 82 * w / 600;
  // the broken-track scene: {火} at the left with one melon wagon behind him
  const GO = { cx: 620, base: G, w: 640 };
  const stopped = (o = {}, extra = '', trackOpts = { broken: true }) =>
    day(track(-20, 1940, trackOpts) + wagon(-80, guiBack(GO.cx, GO.w) - 36, melonLoad(-60, guiBack(GO.cx, GO.w) - 56)) +
      A('huoche', Object.assign({}, GO, o)) + extra);

  const book = {
    id: 'huoche',
    title: '火车', word: '火车', cars: ['wajueji', 'kache', 'huoche'], sub: '{挖}和{火:全}的故事　新词：火车',
    cover: {
      label: '绿色的{火:车}在铁轨上，拉着一车大西瓜，烟囱冒着白烟。{挖:车}和{卡:车}在前面看着火车。',
      scene: (() => {
        const o = { cx: 980, base: G, w: 600 }, bx = guiBack(o.cx, o.w);
        return day(track() + wagon(bx - 440, bx - 36, melonLoad(bx - 420, bx - 56)) + A('huoche', o) +
          A('wajueji', { cx: 1440, base: FG, w: 460, flip: true }) +
          A('kache', { cx: 1740, base: FG, w: 380, flip: true }) +
          S.sfx('呜呜！', 1160, 150, 96, -6));
      })(),
      note: '陪读提示：每次读到红色的“火车”，指一指这两个字，再指一指画面里的{火:车}。'
    },
    pages: [
      {
        lines: ['这是爸爸，', '爸爸是一辆大火车。'],
        label: '大大的绿色{火:车}停在铁轨上，{挖:车}在旁边看着{火:称}，中间有一颗爱心。',
        scene: day(track() + A('huoche', { cx: 720, base: G, w: 720 }) +
          A('wajueji', { cx: 1440, base: FG, w: 520, flip: true }) + S.heart(1130, 230, 1.3)),
        note: '指一指：哪个是{火:称}？哪个是{挖}？'
      },
      {
        lines: ['火车呜呜叫，', '火车拉着大西瓜。'],
        label: '{火:车}冒着白烟往右开，“呜呜”地叫，后面两节车厢上装满了大西瓜。',
        scene: (() => {
          const o = { cx: 1420, base: G, w: 600 }, bx = guiBack(o.cx, o.w);
          return day(track() + wagon(bx - 440, bx - 36, melonLoad(bx - 420, bx - 56)) +
            wagon(bx - 920, bx - 516, melonLoad(bx - 900, bx - 536)) + A('huoche', o) +
            S.motion(bx - 950, 400, 0, 3, 100) + S.sfx('呜呜！', 1340, 150, 110, -6));
        })(),
        note: '学火车叫：呜——呜——！再数一数有几个西瓜。'
      },
      {
        lines: ['{挖}和{卡}', '跑来看火车。'],
        label: '{火:车}拉着西瓜停在左边，{挖}和{卡}从右边开过来看火车。',
        scene: (() => {
          const o = { cx: 700, base: G, w: 560 }, bx = guiBack(o.cx, o.w);
          return day(track() + wagon(bx - 440, bx - 36, melonLoad(bx - 420, bx - 56)) + A('huoche', o) +
            A('wajueji', { cx: 1220, base: FG, w: 480, flip: true }) +
            A('kache', { cx: 1630, base: FG, w: 410, flip: true }) +
            S.motion(1800, 540, 180, 3, 80));
        })(),
        note: '谁跑在前面？谁跟在后面？'
      },
      {
        lines: ['咔！火车停下来了，', '前面的铁轨坏了。'],
        label: '{火:车}很吃惊，急忙停下来。前面的铁轨断了，地上有一个大坑，断掉的铁轨掉在坑里。',
        scene: stopped({ expr: 'surprised' }, S.sfx('咔！', 1000, 330, 130, -6) + S.dust(850, G - 20, 1)),
        note: '指一指：铁轨哪里坏了？'
      },
      {
        lines: ['叮铃铃！叮铃铃！', '火车过不去了！'],
        label: '{卡}在坏掉的铁轨另一边，着急地摇铃铛。{挖}也很着急，{火:车}停在坑前面过不去。',
        scene: stopped({ expr: 'worried' },
          A('wajueji', { cx: 1690, base: FG, w: 500, flip: true, expr: 'worried' }) +
          A('kache', { cx: 1290, base: FG, w: 420, flip: true, expr: 'worried' }) +
          S.sfx('叮铃铃！', 1250, 290, 84, -6)),
        note: '一起摇铃铛：叮铃铃！叮铃铃！'
      },
      {
        lines: ['{火:全}不着急，', '他最喜欢修东西。'],
        label: '{火:全}笑眯眯的，一点也不着急，旁边放着红色的工具箱，里面有扳手和锤子。',
        scene: stopped({ expr: 'happy' }, toolbox(1000, FG + 10, 1.25) + S.heart(940, 250, 1.2)),
        note: '工具箱里有什么？你会修东西吗？'
      },
      {
        lines: ['{火:称}看一看，量一量，', '一点也不马虎。'],
        label: '{火:全}认真地看着坑，用黄色的卷尺从车头一直量到坑的另一边。',
        scene: stopped({ expr: 'happy' }, tape(810, 1110, G - 40) + toolbox(1500, FG + 10, 1) +
          S.sfx('?', 1000, 330, 100, 0)),
        note: '用手指跟着卷尺，从车头量到坑的那一边。'
      },
      {
        lines: ['{挖}说：“我帮火车！”', '他搬来一块大石头。'],
        label: '{挖:车}从右边开过来，铲斗里举着一块大石头，对着{火:全}说话。',
        scene: (() => {
          const o = { cx: 1500, base: G, w: 600, flip: true }, b = S.at('wajueji', o, 'bucket');
          return stopped({ expr: 'happy' }, rock(b.x + 6, b.y + 4, 1.35) + A('wajueji', o) +
            S.motion(1780, 500, 180, 3, 90));
        })(),
        note: '{挖}搬来了什么？它是什么颜色的？'
      },
      {
        lines: ['石头很重，{挖}不怕，', '一下，两下，搬好了！'],
        label: '{挖}用铲斗把大石头推进坑里，累得冒汗，但是很开心。',
        scene: (() => {
          const o = { cx: 1210, base: G, w: 560, flip: true };
          return stopped({ expr: 'happy' }, A('wajueji', o) + S.sweat(1345, 290, 1.4) + S.sweat(1380, 345, 1) +
            S.numberTag(1, 1480, 200) + S.numberTag(2, 1600, 200) + S.sfx('嘿哟！', 1000, 260, 90, -6),
          { broken: true, rockIn: true });
        })(),
        note: '一起数：一下，两下！'
      },
      {
        lines: ['{火:称}修好了铁轨，', '火车可以走了。'],
        label: '坑里垫好了大石头，上面换上了一段新的亮亮的铁轨。{火}、{挖}和{卡}都很开心。',
        scene: stopped({ expr: 'happy' },
          sparkle(1000, 470, 1.2) + sparkle(1130, 500, 0.8) + sparkle(890, 500, 0.8) +
          A('wajueji', { cx: 1690, base: FG, w: 500, flip: true }) +
          A('kache', { cx: 1290, base: FG, w: 420, flip: true }) + S.heart(1150, 250, 1.2),
          { fixed: true }),
        note: '翻回第 4 页比一比：铁轨哪里不一样了？'
      },
      {
        lines: ['呜呜！火车开过去，', '{挖}和{卡}坐火车！'],
        label: '{火:车}拉着两节车厢往右开，{挖}坐在前面的车厢上，{卡}坐在后面的车厢上，都很开心。',
        scene: (() => {
          const o = { cx: 1560, base: G, w: 560 }, bx = guiBack(o.cx, o.w);
          const w1 = [bx - 440, bx - 36], w2 = [bx - 900, bx - 496];
          return day(track() + wagon(w1[0], w1[1]) + wagon(w2[0], w2[1]) +
            A('wajueji', { cx: (w1[0] + w1[1]) / 2 + 10, base: DECK + 4, w: 390 }) +
            A('kache', { cx: (w2[0] + w2[1]) / 2, base: DECK + 4, w: 340 }) + A('huoche', o) +
            S.motion(w2[0] - 20, 400, 0, 3, 110) + S.sfx('呜呜！', 1420, 150, 110, -6));
        })(),
        note: '你坐过火车吗？火车上能看见什么？'
      },
      {
        lines: ['大家一起吃西瓜，', '谢谢火车，谢谢{挖}！'],
        label: '大家在铁轨旁边吃西瓜：地上有半个大西瓜，{挖}的铲斗里有一块西瓜，{卡}车斗里也有西瓜。',
        scene: (() => {
          const ao = { cx: 1280, base: FG, w: 500, flip: true }, b = S.at('wajueji', ao, 'bucket');
          return day(track() + A('huoche', { cx: 560, base: G, w: 620 }) + halfMelon(930, FG + 10, 100) +
            A('wajueji', ao) + slice(b.x - 4, b.y - 30, 52, 10) +
            A('kache', { cx: 1690, base: FG, w: 420, flip: true, behind: melon(350, 172, 40) + melon(450, 168, 40) }) +
            S.heart(780, 200, 1.1) + S.heart(1500, 180, 1) + S.sfx('谢谢！', 980, 290, 96, -6));
        })(),
        note: '你喜欢吃西瓜吗？我们也说一声“谢谢”。'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“火车”？',
      note: '答案：正文里一共 11 个“火车”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="440" width="580" height="16" rx="3" fill="${RAIL}" stroke="${INK}" stroke-width="7"/>
        ${[70, 190, 310, 430, 550].map(x => `<rect x="${x - 26}" y="458" width="52" height="24" rx="3" fill="${SLEEPER}" stroke="${INK}" stroke-width="6"/>`).join('')}
        ${A('huoche', { cx: 310, base: 448, w: 600 })}
      </svg>`
    }
  };
  Book.define(book);
})();

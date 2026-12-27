/* 《火车》 可定制书架 6 · 新词：火车  (故事: docs/十个新故事.md 第 1 个)
   用到的车：挖掘机、小卡车、火车 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320';
  const G = 560;   // the railway track is always drawn at this height; S.zoom / <g> moves the camera
  // The place: the railway runs from the farm (left) over a bridge and along golden fields to the sea (right).
  // {火} comes from the left; {挖} and {卡} come from the right. Light: morning -> noon -> sunset -> evening.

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
  // the whole train: {火} and n wagons full of melons (three on each)
  const train = (o, n = 1, r = 58) => {
    const bx = guiBack(o.cx, o.w);
    return Array.from({ length: n }, (_, i) => wagon(bx - 440 - i * 440, bx - 36 - i * 440, melonLoad(bx - 420 - i * 440, bx - 56 - i * 440, r))).join('') + A('huoche', o);
  };
  const GO = { cx: 620, base: G, w: 640 }; // where he stops, in front of the hole
  const at = (x, y, k, s, rot = 0) => `<g transform="translate(${x} ${y}) scale(${k})${rot ? ` rotate(${rot})` : ''}">${s}</g>`;
  const line = (d, w = 8, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // steam blowing back from the chimney, one long cloud: list = [x, y, r]
  const steam = (list, o = 1) => `<g opacity="${o}">` + list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 4}" fill="${INK}"/>`).join('') + list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 3}" fill="#FFFFFF"/>`).join('') + '</g>';

  // ---------- far away (no ink): golden fields, telegraph poles, a windmill, the sea ----------
  const field = (x, y, w, h, c = '#F0CF6E', d = '#DDB651') => `<path d="M ${x} ${y} Q ${x + w * 0.5} ${y - h} ${x + w} ${y} Z" fill="${c}"/>` + [0.25, 0.4, 0.55, 0.7].map(k => `<path d="M ${x + w * k} ${y} Q ${x + w * (k + 0.04)} ${y - h * 0.3} ${x + w * (0.35 + k * 0.32)} ${y - h * 0.42}" fill="none" stroke="${d}" stroke-width="6"/>`).join('');
  const poles = (y, h, xs, c = '#8D7A66') => xs.map(x => `<path d="M ${x} ${y} V ${y - h} M ${x - h * 0.16} ${y - h * 0.86} H ${x + h * 0.16}" stroke="${c}" stroke-width="${h * 0.05}" fill="none"/>`).join('') + xs.slice(1).map((x, i) => `<path d="M ${xs[i]} ${y - h * 0.86} Q ${(x + xs[i]) / 2} ${y - h * 0.7} ${x} ${y - h * 0.86}" stroke="${c}" stroke-width="3" fill="none"/>`).join('');
  const windmill = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M -34 0 L -20 -120 H 20 L 34 0 Z" fill="#F6E7D0"/><path d="M -24 -118 Q 0 -160 24 -118 Z" fill="#C95B4B"/><rect x="-9" y="-34" width="18" height="34" fill="#8A6244"/>` + [20, 110, 200, 290].map(a => `<rect x="-7" y="-92" width="14" height="86" rx="3" transform="translate(0 -122) rotate(${a})" fill="#FFFFFF" stroke="#C9B79C" stroke-width="3"/>`).join('') + '</g>';
  const wheat = (list, c = '#E3B94F') => list.map(([x, y, s = 1]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M 0 0 Q 2 -40 -4 -70 M 14 0 Q 18 -36 24 -58 M -14 0 Q -18 -34 -28 -52" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><ellipse cx="-4" cy="-78" rx="8" ry="17" fill="${c}"/><ellipse cx="27" cy="-66" rx="8" ry="16" fill="${c}" transform="rotate(18 27 -66)"/><ellipse cx="-32" cy="-60" rx="8" ry="16" fill="${c}" transform="rotate(-20 -32 -60)"/></g>`).join('');
  // a big magnifying glass
  const lens = (x, y, r, inside) => `<clipPath id="lens"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><path d="M ${x + r * 0.7} ${y + r * 0.7} l ${r * 0.7} ${r * 0.7}" stroke="${INK}" stroke-width="${r * 0.36}" stroke-linecap="round"/><path d="M ${x + r * 0.78} ${y + r * 0.78} l ${r * 0.62} ${r * 0.62}" stroke="#B7793F" stroke-width="${r * 0.2}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${r}" fill="#EAF6FB"/><g clip-path="url(#lens)">${inside}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="26"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#F2C230" stroke-width="13"/><path d="M ${x - r * 0.6} ${y - r * 0.25} Q ${x - r * 0.5} ${y - r * 0.6} ${x - r * 0.15} ${y - r * 0.68}" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>`;
  const lantern = (x, y, c) => `<circle cx="${x}" cy="${y + 30}" r="66" fill="#FFE9A8" opacity=".2"/><path d="M ${x} ${y - 8} v 12" stroke="${INK}" stroke-width="6"/><ellipse cx="${x}" cy="${y + 30}" rx="28" ry="26" fill="${c}" stroke="${INK}" stroke-width="6"/><path d="M ${x - 14} ${y + 5} h 28 M ${x - 14} ${y + 56} h 28" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;

  const book = {
    id: 'huoche',
    title: '火车', word: '火车', cars: ['wajueji', 'kache', 'huoche'], sub: '{挖}和{火:全}的故事　新词：火车',
    cover: {
      label: '绿色的{火:车}拉着一车大西瓜开过来，白烟往后飘。{挖:车}和{卡:车}在铁轨旁边看着火车。',
      scene: (() => {
        const o = { cx: 620, base: G, w: 640 };
        return S.land('morning', 560, { sunAt: [1330, 330], r: 90 }) + field(1000, 526, 620, 90) + field(-100, 526, 700, 120) + windmill(1720, 510, 1) + S.farTree(1560, 530, 0.9, 'morning') + line('M 0 526 H 1920', 6) +
          S.zoom(steam([[652, 226, 20], [622, 216, 27], [580, 214, 34], [526, 204, 40], [462, 204, 46], [390, 198, 50], [310, 202, 54], [226, 196, 56], [140, 200, 58]]) + track(-200, 1700) + train(o), 679, 385, 1.35) +
          S.shadow(1370, 684, 420) + S.shadow(1720, 680, 310) + A('kache', { cx: 1725, base: 678, w: 340, flip: true }) + A('wajueji', { cx: 1400, base: 682, w: 480, flip: true }) + S.sfx('呜呜！', 1330, 160, 140, -6) + wheat([[1850, 560, 0.9]]);
      })(),
      note: '陪读提示：每次读到红色的“火车”，指一指这两个字，再指一指画面里的{火:车}。'
    },
    pages: [
      {
        lines: ['这是爸爸，', '爸爸是一辆大火车。'],
        label: '早上的火车站，{火:车}大大的，几乎占满了画面；{挖:车}在旁边小小的，抬头看着{火:称}，中间有一颗爱心。',
        scene: (() => {
          return S.land('morning', 520, { sunAt: [1180, 300], r: 110 }) + field(900, 486, 900, 90) + S.farHouse(1700, 476, 1.2) + S.farTree(1830, 482, 1, 'morning') + line('M 0 486 H 1920', 6) +
            S.zoom(track(-200, 1700) + A('huoche', { cx: 620, base: G, w: 640 }), 800, 424, 2.05) + S.shadow(1500, 694, 460) + A('wajueji', { cx: 1500, base: 690, w: 520, flip: true }) + S.heart(1270, 190, 2.6);
        })(),
        note: '指一指：哪个是{火:称}？哪个是{挖}？'
      },
      {
        lines: ['火车呜呜叫，', '火车拉着大西瓜。'],
        label: '远远地看，{火:车}拉着两节车厢开过高高的石桥，桥下有小河。每节车厢上有三个大西瓜，白烟飘得长长的。',
        scene: (() => {
          const o = { cx: 1300, base: G, w: 640 }, id = 'arch', piers = [330, 590, 850, 1110, 1370, 1630];
          return S.land('morning', 520, { sunAt: [300, 130], r: 66, hills: 1.25 }) + S.puff(1790, 210, 0.9, 'morning') + field(40, 560, 700, 80) + field(1150, 556, 760, 80) +
            '<rect y="546" width="1920" height="160" fill="#8CC46B"/><path d="M 700 700 Q 900 620 830 580 Q 780 556 860 546 H 960 Q 900 566 980 590 Q 1100 640 1130 700 Z" fill="#8FD0EE"/>' + line('M 850 660 h 60 M 930 636 h 50 M 960 680 h 70', 6, '#FFFFFF') +
            `<path fill-rule="evenodd" d="M -20 306 H 1940 V 640 H ${piers[5] + 26} ` + piers.slice(1).reverse().map((x, i) => { const a = piers[4 - i]; return `V 640 H ${x - 26} V 470 Q ${x - 26} 380 ${(x + a) / 2} 380 Q ${a + 26} 380 ${a + 26} 470 V 640 H ${a - 26}`; }).join(' ') + ` H -20 Z" fill="#D9C4A0" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + line('M 0 358 H 1920', 5, '#B79F78') + [[120, 420], [210, 480], [90, 540], [250, 570], [1740, 430], [1820, 500], [1760, 570]].map(([x, y]) => line(`M ${x} ${y} h 50`, 7, '#B79F78')).join('') +
            '<path d="M -20 720 V 600 Q 130 570 280 640 Q 320 670 330 720 Z M 1940 720 V 590 Q 1780 580 1660 640 Q 1620 670 1610 720 Z" fill="#8CCB5E" stroke="#262320" stroke-width="8"/>' +
            S.zoom(steam([[1332, 226, 20], [1302, 216, 27], [1258, 210, 35], [1200, 200, 42], [1130, 198, 48], [1050, 188, 54], [960, 188, 58], [864, 178, 62], [764, 180, 66], [660, 172, 68]]) + track(-900, 2600) + train(o, 2, 66), 850, 612, 0.62) + S.sfx('呜呜！', 1530, 130, 110, 5);
        })(),
        note: '学火车叫：呜——呜——！再数一数有几个西瓜。'
      },
      {
        lines: ['{挖}和{卡}', '跑来看火车。'],
        label: '{挖}跑在前面，{卡}跟在后面，一起冲下山坡。远处，{火:车}拉着西瓜慢慢开过。',
        scene: (() => {
          const run = (key, o, y) => `<g transform="rotate(-7 ${o.cx} ${y})">` + S.shadow(o.cx, y + 2, o.w * 0.8) + (key === 'wajueji' ? S.digger(Object.assign({ base: y }, o), { elbow: [450, 30], wrist: [560, 20], rot: 100 }).svg : A(key, Object.assign({ base: y }, o))) + '</g>';
          return S.land('morning', 286, { sunAt: [980, 90], r: 56, hills: 0.8 }) + field(800, 254, 900, 70) + '<rect y="250" width="1920" height="250" fill="#A5D585"/>' + poles(254, 110, [60, 330, 600, 870, 1140, 1410, 1680, 1950]) +
            S.zoom(steam([[732, 226, 20], [702, 216, 27], [658, 210, 35], [600, 200, 42], [530, 198, 48], [450, 190, 54], [360, 190, 58], [264, 182, 62]]) + track(-1200, 3400) + train({ cx: 700, base: G, w: 640 }, 2, 66), 1420, 740, 0.5) +
            '<path d="M -20 720 V 676 Q 500 640 960 560 Q 1500 470 1940 440 V 720 Z" fill="#8CCB5E" stroke="#262320" stroke-width="9"/><path d="M 60 720 Q 900 640 1940 520 V 610 Q 1100 700 700 720 Z" fill="#EADBB4"/>' +
            run('wajueji', { cx: 830, w: 620, flip: true }, 660) + run('kache', { cx: 1480, w: 460, flip: true, expr: 'happy' }, 584) + S.dust(1240, 620, 1.1) + S.dust(1740, 550, 1) + wheat([[1880, 700, 1.3], [1800, 716, 1.1], [420, 700, 1.1]]);
        })(),
        note: '谁跑在前面？谁跟在后面？'
      },
      {
        lines: ['咔！火车停下来了，', '前面的铁轨坏了。'],
        label: '特写：{火:车}吃了一惊，急忙停下来。前面的铁轨断了，地上有一个大坑，断掉的铁轨掉在坑里。',
        scene: (() => {
          return S.land('noon', 540, { sunAt: [1560, 110], r: 60 }) + field(1080, 506, 700, 80) + S.farTree(1800, 510, 1.1) +
            S.zoom(S.soil(50, 566, 1910, 200) + track(-200, 1700, { broken: true }) + train(Object.assign({ expr: 'surprised' }, GO), 1, 66) + S.dust(560, 548, 0.8) + S.dust(840, 540, 0.9) + line('M 860 470 l 40 -26 M 868 500 l 46 -6 M 850 440 l 26 -36', 7), 760, 424, 1.45) + S.sfx('咔！', 1330, 330, 190, -8);
        })(),
        note: '指一指：铁轨哪里坏了？'
      },
      {
        lines: ['叮铃铃！叮铃铃！', '火车过不去了！'],
        label: '从大坑里往上看：左边的{火:车}过不去，右边的{卡}着急地摇铃铛，{挖}也很着急，断掉的铁轨在坑底。',
        scene: (() => {
          const g = 330, L = 600, R = 1290, rail = (a, b) => `<rect x="${a}" y="${g - 8}" width="${b - a}" height="16" fill="${RAIL}" stroke="${INK}" stroke-width="6"/>`, ties = (a, b) => Array.from({ length: Math.floor((b - a) / 96) + 1 }, (_, i) => `<rect x="${a + i * 96}" y="${g + 6}" width="46" height="22" rx="3" fill="${SLEEPER}" stroke="${INK}" stroke-width="6"/>`).join('');
          return S.land('noon', g + 40, { sunAt: [940, 100], r: 58 }) + S.puff(760, 200, 0.7) + S.soil(0, g, 1920, 380) + `<path d="M ${L} ${g} Q ${L + 20} 520 ${L + 110} 640 Q 950 700 ${R - 110} 640 Q ${R - 20} 520 ${R} ${g} Z" fill="#50341F"/>` + line(`M 0 ${g} H ${L} Q ${L + 20} 520 ${L + 110} 640 Q 950 700 ${R - 110} 640 Q ${R - 20} 520 ${R} ${g} H 1920`, 10) +
            ties(10, L - 70) + ties(R + 20, 1920) + rail(-20, L + 26) + rail(R - 26, 1940) + `<g transform="rotate(-16 930 600)"><rect x="790" y="588" width="290" height="26" rx="4" fill="${RAIL}" stroke="${INK}" stroke-width="8"/><path d="M 806 597 H 1064" stroke="#E4E1DC" stroke-width="5"/></g><g transform="rotate(24 1090 630)"><rect x="1060" y="600" width="70" height="34" rx="4" fill="${SLEEPER}" stroke="${INK}" stroke-width="7"/></g>` +
            A('huoche', { cx: 290, base: g - 8, w: 600, expr: 'worried' }) + A('kache', { cx: 1438, base: g - 6, w: 330, flip: true, expr: 'worried' }) + S.digger({ cx: 1746, base: g - 6, w: 400, flip: true, expr: 'worried' }, { elbow: [420, 60], wrist: [480, 130], rot: 30 }).svg +
            S.sfx('叮铃铃！', 1400, 120, 96, -5);
        })(),
        note: '一起摇铃铛：叮铃铃！叮铃铃！'
      },
      {
        lines: ['{火:全}不着急，', '他最喜欢修东西。'],
        label: '大特写：{火:全}笑眯眯的，一点也不着急。前面放着大大的红色工具箱，里面有扳手和锤子。',
        scene: (() => {
          return S.land('noon', 590, { sunAt: [1720, 120], r: 64 }) + field(1000, 556, 900, 100) + windmill(1800, 550, 1.1) + line('M 0 556 H 1920', 7) +
            S.zoom(track(-200, 1700) + train(GO, 1, 66), 772, 398, 1.9) + S.shadow(1440, 696, 460) + toolbox(1440, 696, 2.5) + sparkle(1610, 270, 1.6) + sparkle(1270, 330, 1.2) + S.heart(1090, 170, 2);
        })(),
        note: '工具箱里有什么？你会修东西吗？'
      },
      {
        lines: ['{火:称}看一看，量一量，', '一点也不马虎。'],
        label: '两格画：{火:全}用放大镜看一看断掉的铁轨；再用黄色的卷尺从车头量到坑的另一边。',
        scene: S.panels([
          (w, h) => S.land('noon', 520, { sunAt: null }) + at(-816, -290, 1.45, S.soil(-400, 566, 2600, 260) + track(-200, 1700, { broken: true }) + A('huoche', Object.assign({ label: false }, GO))) +
            lens(490, 470, 104, `<rect x="380" y="350" width="240" height="240" fill="#EAF6FB"/><path d="M 380 440 H 540 L 505 470 L 545 500 H 380 Z" fill="${RAIL}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>` + line('M 390 456 H 500', 7, '#E4E1DC')),
          (w, h) => S.land('noon', 470, { sunAt: [1080, 100], r: 52 }) + field(640, 440, 600, 70) + at(-470, -200, 1.2, S.soil(50, 566, 1910, 200) + track(-200, 1700, { broken: true }) + A('huoche', GO) + tape(816, 1112, 500)) + S.sfx('?', 660, 200, 120, 6)
        ], { widths: [1, 1.8] }),
        note: '用手指跟着卷尺，从车头量到坑的那一边。'
      },
      {
        lines: ['{挖}说：“我帮火车！”', '他搬来一块大石头。'],
        label: '{挖:车}大大的，在前面高高地举着一块大石头，对着远处坑那边的{火:全}说话。',
        scene: (() => {
          const d = S.digger({ cx: 1390, base: 694, w: 1000, flip: true }, { elbow: [436, 50], wrist: [552, 74], rot: 100 }), m = d.mouth;
          return S.land('noon', 440, { sunAt: [1690, 90], r: 60 }) + field(-60, 408, 760, 70) + '<rect y="404" width="1920" height="300" fill="#84C95A"/>' + poles(410, 120, [40, 300, 560, 820, 1080]) +
            S.zoom(track(-400, 3200, { broken: true }) + train(GO, 2, 66), 1190, 420, 0.62) + '<path d="M -20 720 V 640 Q 700 590 1940 610 V 720 Z" fill="#A5D585"/>' + S.shadow(1450, 694, 760) + rock(m.x, m.y + 26, 2.1) + d.svg +
            S.sweat(1500, 110, 2) + wheat([[90, 700, 1.4], [190, 716, 1.1], [1880, 700, 1.3]]);
        })(),
        note: '{挖}搬来了什么？它是什么颜色的？'
      },
      {
        lines: ['石头很重，{挖}不怕，', '一下，两下，搬好了！'],
        label: '两格画：一下，{挖}把大石头推到坑边；两下，大石头掉进坑里，刚刚好！{挖}累得冒汗，但是很开心。',
        scene: S.panels([
          (w, h) => { const o = { cx: 1380, base: G, w: 600, flip: true }; return S.land('noon', 540, { sunAt: null }) + field(60, 508, 560, 70) + at(-830, -40, 1, S.soil(50, 566, 1910, 200) + track(-200, 1900, { broken: true }) + `<g transform="rotate(-14 1080 540)">${rock(1066, 552, 1.75)}</g>` + A('wajueji', o) + S.sweat(1330, 210, 1.8)) + S.numberTag(1, 90, 90, 56) + S.sfx('嘿哟！', 300, 250, 110, -8); },
          (w, h) => { const d = S.digger({ cx: 1290, base: G, w: 520, flip: true }, { elbow: [440, 60], wrist: [470, -40], rot: 140 }); return S.land('noon', 540, { sunAt: null }) + windmill(130, 500, 0.9) + at(-930, -140, 1.2, S.soil(50, 566, 1910, 200) + track(-200, 1900, { broken: true, rockIn: true }) + d.svg + S.sweat(1370, 250, 1.7) + S.dust(890, 545, 0.7) + S.dust(1120, 545, 0.7)) + S.numberTag(2, 830, 90, 56) + S.sfx('咚！', 330, 260, 130, 6); }
        ]),
        note: '一起数：一下，两下！'
      },
      {
        lines: ['{火:称}修好了铁轨，', '火车可以走了。'],
        label: '傍晚，坑里垫着大石头，上面换上了一段新的亮亮的铁轨。{火}正要开过去，{挖}和{卡}在对面高兴地等着。',
        scene: (() => {
          const d = S.digger({ cx: 1372, base: 554, w: 330, flip: true }, { elbow: [430, 40], wrist: [470, -50], rot: 150 });
          return S.land('dusk', 480, { sunAt: [1260, 250], r: 90 }) + field(900, 446, 900, 80, '#E0A95A', '#C98F48') + S.puff(300, 100, 1, 'dusk') +
            S.zoom(S.soil(50, 566, 1910, 200) + track(-200, 1900, { fixed: true }) + train({ cx: 764, base: G, w: 640 }, 1, 66) + sparkle(1010, 520, 0.8) + sparkle(1080, 480, 1.1) + sparkle(985, 470, 0.7) + d.svg + A('kache', { cx: 1210, base: 554, w: 220, flip: true }) + S.heart(1130, 350, 0.9), 1000, 450, 1.85);
        })(),
        note: '翻回第 4 页比一比：铁轨哪里不一样了？'
      },
      {
        lines: ['呜呜！火车开过去，', '{挖}和{卡}坐火车！'],
        label: '太阳落到海上，{火:车}沿着海边往高处开，{挖}坐在前面的车厢上，{卡}坐在后面的车厢上，都很开心。',
        scene: (() => {
          const o = { cx: 1440, base: G, w: 600 }, bx = guiBack(o.cx, o.w), w1 = [bx - 440, bx - 36], w2 = [bx - 900, bx - 496];
          return S.land('dusk', 470, { sunAt: [760, 330], r: 130, hills: 0, near: false }) + '<rect y="400" width="1920" height="300" fill="#5C6FA6"/>' + [[760, 430, 260], [760, 460, 190], [760, 492, 230], [760, 526, 130]].map(([x, y, w]) => line(`M ${x - w / 2} ${y} h ${w}`, 12, '#FFB56B')).join('') + [[150, 440], [360, 500], [1150, 450], [1700, 430]].map(([x, y]) => line(`M ${x} ${y} h 80`, 6, '#8E9CC9')).join('') +
            `<path d="M 250 404 l -36 -22 h 100 l -30 22 Z" fill="#FFF1D6"/><path d="M 262 378 v -64 l 44 60 Z" fill="#FFFFFF"/>` + S.puff(330, 110, 1.1, 'dusk') + S.puff(1770, 90, 0.8, 'dusk') +
            '<g transform="translate(960 575) rotate(-6) scale(1.2) translate(-985 -540)">' + '<path d="M -200 572 H 2200 V 1100 H -200 Z" fill="#7FA04F" stroke="#262320" stroke-width="8"/>' + steam([[1466, 244, 20], [1438, 232, 27], [1398, 224, 34], [1346, 212, 40], [1284, 206, 46], [1214, 196, 50], [1140, 190, 52]]) + track(-300, 2300) + wagon(w1[0], w1[1]) + wagon(w2[0], w2[1]) +
            A('wajueji', { cx: (w1[0] + w1[1]) / 2 + 14, base: DECK + 4, w: 430 }) + A('kache', { cx: (w2[0] + w2[1]) / 2, base: DECK + 4, w: 400 }) + A('huoche', o) + S.motion(w2[0] - 20, 400, 0, 3, 110) + '</g>' +
            S.sfx('呜呜！', 740, 150, 130, -6);
        })(),
        note: '你坐过火车吗？火车上能看见什么？'
      },
      {
        lines: ['大家一起吃西瓜，', '谢谢火车，谢谢{挖}！'],
        label: '晚上，彩灯下面，大家一起吃西瓜：中间有半个大西瓜，{挖}的铲斗里有一块，{卡}的车斗里也有西瓜，{火:车}在后面笑。',
        scene: (() => {
          const d = S.digger({ cx: 330, base: 688, w: 640 }, { elbow: [420, 70], wrist: [520, 120], rot: 100 }), L = [[120, 74], [340, 108], [560, 126], [1280, 134], [1550, 112], [1800, 74]], c = ['#F05A6E', '#F2C230', '#6DB44F', '#F2C230', '#F05A6E', '#6DB44F'];
          return S.land('night', 480, { sunAt: [1690, 250], r: 54 }) + S.farHouse(150, 440, 1, { lit: true }) + S.farHouse(1500, 436, 0.8, { lit: true, roof: '#5E8FC4' }) + S.farTree(1620, 440, 0.9, 'night') + '<ellipse cx="960" cy="660" rx="960" ry="150" fill="#FFE9A8" opacity=".16"/>' + line('M -20 40 Q 960 210 1940 40', 6) +
            at(0, -46, 1, track(-100, 2000)) + A('huoche', { cx: 950, base: 514, w: 860 }) + L.map(([x, y], i) => lantern(x, y, c[i])).join('') +
            S.shadow(280, 690, 520) + S.shadow(1590, 690, 540) + slice(d.mouth.x, d.mouth.y - 34, 66, 6) + d.svg + A('kache', { cx: 1590, base: 688, w: 600, flip: true, behind: melon(350, 164, 44) + melon(450, 160, 44) }) +
            S.shadow(960, 686, 330) + halfMelon(960, 664, 150) + S.heart(1230, 270, 1.6);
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

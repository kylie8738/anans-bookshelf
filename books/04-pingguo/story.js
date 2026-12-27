/* 《苹果》 可定制书架 4 · 新词：苹果  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车
   Redrawn from the first version in Claude chat; text adjusted to the new rules (12 pages, 苹果 x 12). */
(function () {
  const S = Scenes, INK = '#262320';
  const A = (key, o) => S.actor(key, o);
  // The place: one big apple tree on a hill of orchards. {挖}'s field is to the left, {卡} waits on the right of the tree.
  // Nine apples: 9 on the tree -> 3 fall (6 left) -> 7 in the truck (2 left on the tree) -> one each, 5 in the truck.

  // ---------- leaves, tree, apples ----------
  // a cloud of leaves with one ink outline round all of it; list = [x, y, r]
  const leafy = (list, sw = 9, c = '#4E9A3A', hi = '#6DB44F') =>
    `<g stroke="${INK}" stroke-width="${sw * 2}">${list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>` +
    list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('') +
    list.map(([x, y, r]) => `<path d="M ${x - r * 0.62} ${y - r * 0.1} Q ${x - r * 0.55} ${y - r * 0.62} ${x - r * 0.05} ${y - r * 0.68}" fill="none" stroke="${hi}" stroke-width="${r * 0.16}" stroke-linecap="round"/>`).join('');
  const SPOTS = [[-190, -430], [-20, -590], [150, -480], [-110, -330], [70, -370], [215, -400], [-100, -500], [30, -470], [120, -580]];
  // the big tree: (x, y) = foot of the trunk; about 680 high at s = 1; n = apples still on it; sway = crown leans
  const tree = (x, y, s = 1, { n = 9, sway = 0, r = 27 } = {}) => `<g transform="translate(${x} ${y}) scale(${s})">` +
    `<path d="M -84 4 Q -36 -24 -36 -140 L -30 -250 L -120 -350 L -84 -372 L 0 -300 L 90 -380 L 124 -352 L 32 -240 L 36 -140 Q 36 -24 84 4 Z" fill="#A9713C" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>` +
    `<path d="M -8 -60 V -130 M 12 -110 V -190" stroke="#7F5228" stroke-width="7" stroke-linecap="round"/>` +
    `<g transform="rotate(${sway} 0 -250)">` + leafy([[-190, -420, 108], [-100, -520, 122], [60, -550, 125], [195, -440, 112], [100, -360, 98], [-70, -350, 102], [0, -450, 120]]) +
    SPOTS.slice(0, n).map(([a, b]) => S.apple(a, b, r)).join('') + '</g></g>';
  // an apple on a stalk, hanging from (x, y); a = how far it swings
  const hang = (x, y, r, len = 40, a = 0) => `<g transform="rotate(${a} ${x} ${y})"><path d="M ${x} ${y} V ${y + len + r * 0.3}" stroke="${INK}" stroke-width="${Math.max(6, r * 0.12)}" stroke-linecap="round"/>` + bigApple(x, y + len + r, r) + '</g>';
  const gloss = (x, y, r) => `<path d="M ${x - r * 0.6} ${y + r * 0.05} Q ${x - r * 0.6} ${y - r * 0.45} ${x - r * 0.22} ${y - r * 0.58}" fill="none" stroke="#FF9C8E" stroke-width="${r * 0.13}" stroke-linecap="round"/>`;
  // a big apple seen close: two shoulders, a dip for the stalk, a leaf
  const bigApple = (x, y, r) => { const sw = 4 + r * 0.07; return `<g transform="translate(${x} ${y}) scale(${r / 100})"><path d="M 0 -62 Q -30 -96 -66 -78 Q -112 -52 -98 12 Q -82 84 -32 98 Q 0 88 32 98 Q 82 84 98 12 Q 112 -52 66 -78 Q 30 -96 0 -62 Z" fill="#E0352B" stroke="${INK}" stroke-width="${sw * 100 / r}" stroke-linejoin="round"/><path d="M -28 -66 Q 0 -48 28 -66" fill="none" stroke="${INK}" stroke-width="${sw * 80 / r}" stroke-linecap="round"/><path d="M 0 -58 Q -2 -96 14 -122" fill="none" stroke="${INK}" stroke-width="${sw * 110 / r}" stroke-linecap="round"/><path d="M 10 -92 Q 36 -140 88 -118 Q 66 -74 10 -92 Z" fill="#6DB44F" stroke="${INK}" stroke-width="${sw * 80 / r}" stroke-linejoin="round"/></g>` + gloss(x, y, r); };
  // an apple with a bite out of it
  const bitten = (x, y, r) => bigApple(x, y, r) + `<path d="M ${x + r * 0.98} ${y - r * 0.5} Q ${x + r * 0.62} ${y - r * 0.55} ${x + r * 0.62} ${y - r * 0.22} Q ${x + r * 0.3} ${y - r * 0.05} ${x + r * 0.58} ${y + r * 0.2} Q ${x + r * 0.55} ${y + r * 0.5} ${x + r * 0.95} ${y + r * 0.42} Q ${x + r * 1.12} 0 ${x + r * 0.98} ${y - r * 0.5} Z" fill="#FFF1C9" stroke="${INK}" stroke-width="${r * 0.12}" stroke-linejoin="round"/>`.replace(/ 0 (?=[\d.]+ [\d.]+ Z)/, ` ${y} `);
  // n apples in {卡}'s truck bed (drawn behind her); flip when she faces left
  const BED = [[118, 168], [180, 168], [242, 168], [303, 168], [149, 120], [211, 120], [272, 120]];
  const bed = (n, flip = true) => BED.slice(0, n).map(([x, y]) => S.apple(flip ? 600 - x : x, y, 30)).join('');
  const leaf = (x, y, r, s = 1) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M -26 0 Q 0 -24 26 0 Q 0 24 -26 0 Z" fill="#6DB44F" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  const fallLines = (x, y, r, len = 90) => [-0.5, 0, 0.5].map(d => `<path d="M ${x + d * r * 1.3} ${y - r - 26 - (d ? 0 : 24)} v ${-len}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`).join('');
  const rings = (x, y, a0, list, w = 9) => list.map(r => { const p = (a) => `${x + Math.cos(a * Math.PI / 180) * r} ${y + Math.sin(a * Math.PI / 180) * r}`; return `<path d="M ${p(a0 - 28)} A ${r} ${r} 0 0 1 ${p(a0 + 28)}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>`; }).join('');

  // ---------- far away: orchards in rows and a red barn (no ink) ----------
  const farApple = (x, y, s, t) => S.farTree(x, y, s, t) + [[-32, -66], [-4, -100], [28, -58], [10, -74]].map(([a, b]) => `<circle cx="${x + a * s}" cy="${y + b * s}" r="${6 * s}" fill="#D9564A"/>`).join('');
  const row = (x0, x1, y, s, t, n) => Array.from({ length: n }, (_, i) => farApple(x0 + (x1 - x0) * i / (n - 1), y + (i % 2) * 8, s, t)).join('');
  const barn = (x, y, s = 1, c = '#C95B4B') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="60" y="-150" width="46" height="150" rx="8" fill="#D9D3C8"/><path d="M 60 -146 Q 83 -186 106 -146 Z" fill="#9FB3BD"/><path d="M -80 0 V -78 L -50 -122 H 30 L 60 -78 V 0 Z" fill="${c}"/><rect x="-36" y="-58" width="52" height="58" fill="#F6E7D0"/><path d="M -36 -58 L 16 0 M 16 -58 L -36 0" stroke="${c}" stroke-width="7"/></g>`;
  const daisies = (list) => list.map(([x, y, s = 1]) => [0, 72, 144, 216, 288].map(a => `<circle cx="${x + Math.cos(a / 57.3) * 9 * s}" cy="${y + Math.sin(a / 57.3) * 7 * s}" r="${6 * s}" fill="#FFFFFF"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${5.5 * s}" fill="#F2C230"/>`).join('');
  const line = (d, w = 8) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  const book = {
    id: 'pingguo',
    title: '苹果', word: '苹果', cars: ['wajueji', 'kache'], sub: '{挖}和{卡}的故事　新词：苹果',
    cover: {
      label: '大苹果树的树枝伸在头顶上，挂着红苹果。{挖:车}的铲斗里有一个苹果，{卡:车}的车斗里装满苹果。',
      scene: (() => {
        const g = 590, d = S.digger({ cx: 600, base: g + 40, w: 760, expr: 'happy' }, { elbow: [430, 80], wrist: [540, 120], rot: 62 }), m = d.P(538, 88);
        return S.land('noon', g, { sunAt: [345, 250], r: 58 }) + S.puff(1250, 260, 0.8) + barn(1010, g - 58, 0.9) + row(1120, 1880, g - 34, 0.75, 'noon', 7) +
          line(`M 0 ${g - 34} H 1920`, 7) + daisies([[930, 660], [1010, 684], [1850, 660]]) +
          `<path d="M -60 720 Q 40 560 20 380 Q 10 200 -60 60 L 120 -40 Q 210 60 420 70 Q 800 90 1180 40 L 1190 62 Q 800 140 440 128 Q 250 124 190 220 Q 170 480 260 720 Z" fill="#A9713C" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><path d="M 70 300 Q 100 420 80 540 M 120 200 Q 140 300 130 380" fill="none" stroke="#7F5228" stroke-width="10" stroke-linecap="round"/>` +
          leafy([[240, 10, 90], [420, -10, 100], [600, 0, 90], [790, -10, 95], [980, -4, 88], [1160, -8, 96], [1340, 0, 100], [1520, -14, 104], [1700, 0, 100], [1880, 0, 110]], 10) +
          hang(800, 70, 40, 34) + hang(1130, 60, 46, 30) + hang(1400, 90, 40, 20) + hang(1650, 84, 48, 22) + hang(1830, 96, 38, 24) +
          S.shadow(520, g + 42, 560) + S.shadow(1460, g + 46, 640) + bigApple(m.x, m.y, 52) + d.svg + A('kache', { cx: 1460, base: g + 44, w: 700, flip: true, behind: bed(7) });
      })(),
      note: '陪读提示：每次读到红色的“苹果”，指一指这两个字，再指一指画面里的苹果。'
    },
    pages: [
      {
        lines: ['高高的树上，', '有红红的苹果。'],
        label: '早上，高高的大树站在小山上，挂着九个红苹果，{卡}小小的，在树下抬头看。',
        scene: (() => {
          const g = 560;
          return S.land('morning', g, { sunAt: [330, 150], r: 66 }) + S.puff(640, 90, 0.8, 'morning') + S.puff(1640, 150, 1, 'morning') + barn(300, g - 78, 1) + row(470, 760, g - 60, 0.6, 'morning', 4) + row(1300, 1880, g - 64, 0.6, 'morning', 7) +
            `<path d="M -20 720 V 640 Q 480 650 760 580 Q 1000 540 1240 580 Q 1500 640 1940 620 V 720 Z" fill="#8CCB5E" stroke="${INK}" stroke-width="8"/>` +
            tree(960, 580, 0.86) + S.shadow(1400, 622, 250) + A('kache', { cx: 1400, base: 622, w: 290, flip: true }) +
            S.tuft(620, 640, 1.1) + S.tuft(1740, 650, 1) + daisies([[180, 670], [420, 676], [1580, 676], [1130, 640]]);
        })(),
        note: '一起数一数：树上有几个苹果？'
      },
      {
        lines: ['{卡}想吃苹果，', '可是她够不着。'],
        label: '{卡}在树枝下面，抬头看着上面的红苹果，苹果挂得太高，够不着，很着急。',
        scene: (() => {
          const g = 610, o = { cx: 960, base: 690, w: 1000, expr: 'worried', flip: true };
          return S.land('morning', g, { sunAt: [180, 330], r: 80 }) + row(1500, 1900, g - 34, 1, 'morning', 4) + line(`M 0 ${g - 34} H 1920`, 7) +
            `<path d="M 1960 20 Q 1500 60 1100 40 Q 700 20 420 80 L 424 100 Q 700 60 1100 84 Q 1500 110 1960 90 Z" fill="#A9713C" stroke="${INK}" stroke-width="10"/>` +
            leafy([[420, 60, 74], [560, 14, 80], [760, -20, 90], [980, -10, 80], [1200, -10, 92], [1430, 0, 90], [1660, -6, 100], [1870, 10, 100]], 10) +
            hang(560, 80, 52, 30, 0) + hang(770, 62, 46, 20, 0) + hang(1150, 74, 46, 22, 0) + hang(1530, 84, 50, 24, 0) +
            `<path d="M 831 252 V 200" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 20"/>` +
            S.shadow(960, 690, 860) + A('kache', o) + S.sweat(960, 290, 2.2) + S.sweat(1010, 340, 1.6) + S.sfx('?', 420, 380, 150, -10);
        })(),
        note: '苹果在上面还是下面？'
      },
      {
        lines: ['叮铃铃！叮铃铃！', '苹果太高了。'],
        label: '从高高的树上往下看：大大的苹果就在眼前，{卡}在下面小小的，难过地摇着铃铛。',
        scene: (() => {
          const o = { cx: 990, base: 480, w: 400, expr: 'sad', flip: true }, b = S.at('kache', o, 'bell');
          return `<rect width="1920" height="700" fill="#A5D585"/><path d="M -20 150 Q 500 40 960 200 Q 1400 350 1940 180 V 330 Q 1400 500 960 340 Q 500 190 -20 310 Z" fill="#EADBB4"/><ellipse cx="960" cy="500" rx="520" ry="170" fill="#7DBB57"/>` +
            daisies([[620, 400], [1330, 520], [1260, 610], [700, 590], [700, 44], [1240, 120], [560, 480]]) + S.tuft(1370, 440, 1) + S.tuft(640, 540, 1) + S.tuft(1060, 620, 1) +
            S.shadow(990, 482, 360) + A('kache', o) + rings(b.x, b.y, -90, [44, 74]) + S.sfx('叮铃铃！', 960, 190, 100, -5) +
            leafy([[-10, 40, 190], [180, -30, 150], [60, 300, 150], [-20, 560, 190], [200, 690, 150], [390, 760, 120]], 14) + leafy([[1930, 60, 200], [1720, -40, 150], [1880, 330, 150], [1940, 580, 190], [1700, 700, 140], [1520, 770, 110]], 14) +
            hang(300, 60, 118, 50, -6) + hang(125, 410, 88, 30, 5) + hang(1752, 316, 128, 40, 6) + hang(1690, 70, 74, 24, 0);
        })(),
        note: '学一学{卡}的铃声：叮铃铃！'
      },
      {
        lines: ['{挖}听见了：', '“谁要苹果？”'],
        label: '{挖:车}在田里挖土，听见远远的铃声，抬头看：远处的小山上，{卡}小小的，在苹果树下。',
        scene: (() => {
          const d = S.digger({ cx: 540, base: 690, w: 1000, expr: 'surprised' }, { elbow: [430, 62], wrist: [520, 170], rot: 62, load: 'dirt' });
          return S.land('morning', 420, { sunAt: [260, 110], r: 66 }) + S.puff(760, 80, 0.9, 'morning') + barn(60, 370, 0.8) + row(1000, 1240, 396, 0.45, 'morning', 4) +
            `<path d="M 940 640 Q 1000 470 1240 390 Q 1420 316 1560 310 Q 1780 310 1960 420 V 700 H 940 Z" fill="#8CCB5E" stroke="${INK}" stroke-width="7"/>` + tree(1500, 322, 0.42) + A('kache', { cx: 1740, base: 340, w: 200, expr: 'sad', flip: true }) +
            `<path d="M 1080 700 Q 1330 470 1626 338 L 1650 338 Q 1440 470 1290 700 Z" fill="#EADBB4"/>` +
            `<path d="M -20 560 Q 700 500 1960 600 V 720 H -20 Z" fill="#B98552" stroke="${INK}" stroke-width="8"/>` + [600, 636, 672].map(y => `<path d="M 0 ${y} Q 900 ${y - 40} 1920 ${y + 26}" fill="none" stroke="#946238" stroke-width="10"/>`).join('') +
            S.shadow(440, 690, 800) + d.svg + S.lump(1130, 660, 22) + S.lump(1200, 676, 15, 40) + S.sfx('叮铃铃！', 1190, 210, 84, -8);
        })(),
        note: '{挖}会帮{卡}吗？'
      },
      {
        lines: ['“我来！”', '{挖}开到树下。'],
        label: '{挖}从左边飞快地开上小山坡，喊着“我来！”，{卡}在山顶的苹果树旁边笑了。',
        scene: (() => {
          const y = (x) => 650 - (x - 100) * 0.235, cx = 640, d = S.digger({ cx, base: y(cx), w: 680, expr: 'happy' }, { elbow: [440, 40], wrist: [540, 60], rot: 110 });
          return S.land('noon', 520, { sunAt: [620, 80], r: 58 }) + S.puff(1000, 130, 0.9) + barn(130, 470, 0.7) + row(230, 560, 486, 0.5, 'noon', 5) +
            `<path d="M -20 672 L 100 650 L 1240 382 Q 1330 366 1420 370 L 1960 390 V 720 H -20 Z" fill="#8CCB5E" stroke="${INK}" stroke-width="8"/><path d="M -20 720 L 1240 440 L 1960 470 V 540 L 1260 520 L 260 740 Z" fill="#EADBB4"/>` +
            tree(1400, 376, 0.54) + A('kache', { cx: 1720, base: 384, w: 320, flip: true }) +
            `<g transform="rotate(-13.2 ${cx} ${y(cx)})">` + d.svg + S.dust(330, y(cx) - 10, 1.2) + S.motion(330, y(cx) - 190, 0, 3, 130) + '</g>' + S.sfx('我来！', 330, 190, 150, -8) + daisies([[1100, 580], [1500, 600], [1750, 640], [900, 660]]);
        })(),
        note: '一起说：我来！'
      },
      {
        lines: ['{挖}轻轻摇一摇树，', '苹果晃呀晃。'],
        label: '大特写：{挖}用铲斗轻轻碰着大树干，树叶下面的苹果左右晃。',
        scene: (() => {
          const g = 640, d = S.digger({ cx: 580, base: 690, w: 1120, expr: 'happy' }, { elbow: [470, 96], wrist: [610, 150], rot: -8 }), tx = d.P(661, 0).x + 62, B = [[960, 76, 46, -18], [1150, 146, 44, 16], [1490, 176, 54, -18], [1765, 118, 48, 18]];
          return S.land('noon', g, { sunAt: [130, 110], r: 64 }) + barn(130, g - 50, 0.9) + row(1450, 1880, g - 34, 0.9, 'noon', 4) + line(`M 0 ${g - 34} H 1920`, 7) + tree(tx, 740, 1.8, { n: 0, sway: 3 }) +
            B.map(([x, y, r, a], i) => hang(x, y, r, 40, a) + [[-1, 1], [-1], [1], [1]][i].map(k => `<path d="M ${x + k * (r + 50)} ${y + 60} q ${k * 14} 34 0 70" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`).join('')).join('') +
            S.shadow(470, 690, 900) + d.svg + line(`M ${tx + 110} 400 q 22 34 0 70 M ${tx + 146} 392 q 30 44 0 88`) + S.sfx('摇呀摇', 1690, 470, 110, -5);
        })(),
        note: '一起学树晃一晃：摇呀摇！'
      },
      {
        lines: ['咚，咚，咚！', '苹果掉下来了！'],
        label: '从树下往上看：三个大大的红苹果从头顶掉下来，咚，咚，咚！{挖}和{卡}吃惊地张着嘴。',
        scene: (() => {
          const g = 640, F = [[640, 270, 82], [950, 430, 120], [1270, 250, 92]];
          return S.land('noon', g, { sunAt: null, hills: 0.7 }) + S.puff(350, 230, 0.9) + S.puff(1620, 250, 1) + line(`M 0 ${g - 34} H 1920`, 7) +
            `<path d="M 800 740 Q 870 600 880 0 H 1040 Q 1050 600 1120 740 Z" fill="#A9713C" stroke="${INK}" stroke-width="10"/>` +
            leafy([[60, -20, 110], [250, -30, 100], [440, -10, 105], [650, -30, 105], [850, -14, 100], [1060, -20, 104], [1260, -30, 104], [1450, -6, 104], [1650, -30, 100], [1850, -10, 110]], 12) +
            F.map(([x, y, r]) => fallLines(x, y, r, 70) + bigApple(x, y, r)).join('') + leaf(480, 170, 30) + leaf(1110, 220, -40) + leaf(1440, 200, 60) + leaf(800, 160, 10) +
            S.sfx('咚！', 470, 300, 120, -10) + S.sfx('咚！', 1190, 560, 120, 6) + S.sfx('咚！', 1490, 350, 120, 8) +
            A('wajueji', { cx: 400, base: 690, w: 560, expr: 'surprised' }) + A('kache', { cx: 1600, base: 690, w: 540, flip: true, expr: 'surprised' });
        })(),
        note: '一起数：咚，咚，咚！一共掉下来几个？'
      },
      {
        lines: ['苹果掉进{卡}的车斗里，', '一个，两个，三个。'],
        label: '三格画：一个苹果掉进{卡}的车斗，两个，三个。',
        scene: S.panels([1, 2, 3].map(n => (w, h) => {
          const W = 400 + n * 85, o = { cx: 300, base: 600, w: W, flip: true, expr: n === 2 ? 'surprised' : 'happy' }, k = W / 600;
          const at = ([x, y]) => [300 - W / 2 + (600 - x) * k, 600 - (330 - y) * k], [ax, ay] = at([[240, 168], [285, 168], [175, 168]][n - 1]);
          const lying = [[], [[150, 168]], [[118, 168], [272, 168]]][n - 1].map(([x, y]) => S.apple(600 - x, y, 34)).join('');
          return S.land('noon', 560, { sunAt: null }) + (n === 1 ? barn(120, 500, 0.7) : n === 2 ? row(40, 300, 520, 0.6, 'noon', 4) : S.puff(150, 230, 0.8)) + line('M 0 526 H 640', 7) +
            leafy([[20, -16, 80], [160, -30, 84], [310, -16, 84], [460, -26, 80], [600, -10, 84]], 9) + S.shadow(300, 602, W * 0.85) + A('kache', Object.assign({ behind: lying }, o)) +
            fallLines(ax, ay - 110, 34, 70) + bigApple(ax, ay - 110, 34 * k + 6) + S.numberTag(n, 100, 170, 62);
        })),
        note: '指着 1、2、3 一起数。'
      },
      {
        lines: ['还有苹果！', '再摇一摇，装满啦。'],
        label: '{挖}伸长手臂再摇一摇树枝，树上只剩两个苹果，{卡}的车斗里装满了红苹果。',
        scene: (() => {
          const g = 600, d = S.digger({ cx: 545, base: g + 24, w: 680, expr: 'happy' }, { elbow: [468, 26], wrist: [600, -40], rot: -30 });
          return S.land('noon', g, { sunAt: [1690, 130], r: 64 }) + S.puff(300, 120, 1) + row(1500, 1900, g - 34, 0.8, 'noon', 5) + barn(110, g - 50, 0.8) + line(`M 0 ${g - 34} H 1920`, 7) +
            tree(1215, g + 4, 0.93, { n: 2, sway: 5 }) + [[1590, 150], [1580, 290]].map(([x, y]) => line(`M ${x} ${y - 34} q 26 34 0 68`)).join('') + leaf(1470, 440, -30) + leaf(1560, 510, 20) + leaf(870, 330, 70, 0.9) +
            S.shadow(475, g + 26, 520) + S.shadow(1130, g + 38, 620) + d.svg + A('kache', { cx: 1130, base: g + 36, w: 690, flip: true, behind: bed(7) }) + S.heart(860, 440, 1.4) + daisies([[1600, 660], [1720, 640], [760, 676]]);
        })(),
        note: '{卡}的车斗里现在有多少苹果？很多！'
      },
      {
        lines: ['叮铃铃！叮铃铃！', '{卡}说谢谢。'],
        label: '大特写：{卡}和{挖}脸对着脸，{卡}摇着铃铛说谢谢，车斗里满满的苹果，天上有红心。',
        scene: (() => {
          const d = S.digger({ cx: 470, base: 716, w: 1060, expr: 'happy' }, { elbow: [408, 74], wrist: [468, -8], rot: 140 }), o = { cx: 1410, base: 716, w: 1080, flip: true, behind: bed(7) }, b = S.at('kache', o, 'bell');
          return `<defs><linearGradient id="warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC46B"/><stop offset="1" stop-color="#FFF3CF"/></linearGradient></defs><rect width="1920" height="700" fill="url(#warm)"/><circle cx="880" cy="430" r="330" fill="#FFF3CF" opacity=".45"/><circle cx="880" cy="430" r="220" fill="#FFF3CF" opacity=".7"/><path d="M 0 480 Q 380 380 800 500 T 1920 440 V 700 H 0 Z" fill="#C9DE93"/><rect y="586" width="1920" height="120" fill="#9CCB5E"/>` + row(640, 900, 580, 0.7, 'noon', 3) + line('M 0 586 H 1920', 7) + S.shadow(420, 716, 900) + S.shadow(1410, 716, 960) +
            d.svg + A('kache', o) + rings(b.x, b.y, -90, [60, 96], 11) + S.sfx('叮铃铃！', 1590, 185, 120, 6) + S.heart(860, 330, 2.4) + S.heart(960, 220, 1.7) + S.heart(1040, 380, 1.3);
        })(),
        note: '你会怎么说谢谢？'
      },
      {
        lines: ['{挖}一个苹果，', '{卡}一个苹果。'],
        label: '傍晚，红格子布上放着两个大苹果：{挖}前面一个，{卡}前面一个。',
        scene: (() => {
          const g = 520, id = 'cloth', d = S.digger({ cx: 440, base: g + 46, w: 640, expr: 'happy' }, { elbow: [400, 60], wrist: [470, 120], rot: 20 });
          return S.land('dusk', g, { sunAt: [1690, 250], r: 80 }) + S.puff(700, 110, 1, 'dusk') + barn(200, g - 60, 0.9, '#8E4A52') + row(760, 1180, g - 40, 0.7, 'dusk', 5) + line(`M 0 ${g - 34} H 1920`, 7) +
            S.shadow(370, g + 48, 480) + S.shadow(1500, g + 48, 560) + d.svg + A('kache', { cx: 1500, base: g + 46, w: 640, flip: true, behind: bed(5) }) +
            `<clipPath id="${id}"><path d="M 420 590 H 1500 L 1680 720 H 240 Z"/></clipPath><g clip-path="url(#${id})"><rect y="580" width="1920" height="140" fill="#FFF6E3"/>` + Array.from({ length: 17 }, (_, i) => i % 2 ? '' : `<path d="M ${960 + (i - 8.5) * 64} 590 h 64 L ${960 + (i - 7.5) * 86} 720 h -86 Z" fill="#E86A5E" opacity=".75"/>`).join('') + `<rect y="616" width="1920" height="34" fill="#E86A5E" opacity=".55"/><rect y="686" width="1920" height="34" fill="#E86A5E" opacity=".55"/></g>` + line('M 420 590 H 1500 L 1680 720 M 420 590 L 240 720') +
            S.shadow(740, 660, 220) + S.shadow(1190, 660, 220) + bigApple(740, 552, 110) + bigApple(1190, 552, 110);
        })(),
        note: '{挖}几个苹果？{卡}几个苹果？'
      },
      {
        lines: ['红红的苹果，', '甜甜的苹果！'],
        label: '太阳下山，小山上的大树下，{挖}和{卡}一起吃苹果，每个苹果都咬了一大口。',
        scene: (() => {
          return S.land('dusk', 600, { sunAt: [960, 330], r: 210 }) + S.puff(300, 130, 1.1, 'dusk') + S.puff(1600, 100, 0.9, 'dusk') + barn(150, 520, 0.8, '#8E4A52') + row(290, 480, 548, 0.5, 'dusk', 3) + row(1500, 1880, 540, 0.5, 'dusk', 5) +
            `<path d="M -20 700 V 660 Q 460 540 960 536 Q 1460 540 1940 660 V 720 H -20 Z" fill="#6E9445" stroke="${INK}" stroke-width="8"/>` + tree(960, 548, 0.78, { n: 2 }) +
            S.shadow(560, 580, 360) + S.shadow(1370, 580, 360) + A('wajueji', { cx: 590, base: 578, w: 420 }) + A('kache', { cx: 1370, base: 580, w: 410, flip: true, behind: bed(5) }) +
            bitten(850, 596, 46) + bitten(1100, 596, 46) + S.heart(620, 270, 1.5) + S.heart(1330, 260, 1.5) + S.heart(1420, 180, 1);
        })(),
        note: '你喜欢吃苹果吗？是什么味道的？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“苹果”？',
      note: '答案：正文里一共 12 个“苹果”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">${S.apple(310, 350, 200)}</svg>`
    }
  };
  Book.define(book);
})();

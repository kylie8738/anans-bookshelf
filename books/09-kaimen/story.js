/* 《开门》 可定制书架 9 · 新词：开门  (故事: docs/十个新故事.md 第 4 个；2026-12 新画风)
   用到的车：挖掘机、小卡车、火车、警车
   车库门打不开：{警:称}说先找原因，{火:称}认真修，{挖}挖出卡住的小石头。
   地图：海边的小山，灯塔和大海在左边，车库（家）在右边的山坡上，大家从左边开过来。石头卡在门的左边轨道下面。
   时间：天刚黑 → 月亮越升越高 → 睡觉。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320', DOOR = '#A9C3D6', SLAT = '#7F9BB2', WOOD = '#B98A5A';
  const T = S.TIMES.night;

  // ---------- 车库 ----------
  // the little tan stone that got stuck in the door track; (x, y) = middle of its bottom
  const pebble = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M -26 0 Q -32 -30 -6 -36 Q 22 -40 30 -14 Q 32 0 20 2 Z" fill="#D9A066" stroke="${INK}" stroke-width="${Math.min(6, 9 / s)}" stroke-linejoin="round"/><path d="M -12 -24 q 8 -6 16 -4" fill="none" stroke="#F4D7B0" stroke-width="5" stroke-linecap="round"/></g>`;
  // the garage seen from the front. (x, base) = middle of the door on the ground; at s = 1 it is 800 wide, the door 600 x 330.
  // open: rolled up, light on inside; lamp: the lamp over the door is on; stone: the stone stuck in the left track
  const home = (x, base, s = 1, { open = false, stone = false, lamp = true, inside = '', fine = false } = {}) => {
    const t = -330;
    return `<g transform="translate(${x} ${base}) scale(${s})">` +
      `<rect x="180" y="-520" width="60" height="110" fill="#B9A48C" stroke="${INK}" stroke-width="8"/>` +
      `<rect x="-400" y="-400" width="800" height="400" fill="#FFF1D6" stroke="${INK}" stroke-width="8"/>` +
      (fine ? [[-386, -330], [-350, -250], [-386, -180], [-352, -110], [-384, -50], [346, -300], [370, -210], [340, -120], [368, -50]].map(([a, b]) => `<rect x="${a}" y="${b}" width="26" height="13" rx="4" fill="#EBCFA4"/>`).join('') : '') +
      `<path d="M -440 -396 L 0 -510 L 440 -396 Z" fill="#DD3B26" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      `<rect x="-318" y="${t}" width="18" height="330" fill="#7A7570" stroke="${INK}" stroke-width="6"/><rect x="300" y="${t}" width="18" height="330" fill="#7A7570" stroke="${INK}" stroke-width="6"/>` +
      (open
        ? `<rect x="-300" y="${t}" width="600" height="330" fill="#FFE9A8" stroke="${INK}" stroke-width="8"/><path d="M -296 -74 H 296 V -4 H -296 Z" fill="#E9BF7E"/>${inside}<rect x="-300" y="${t}" width="600" height="42" fill="${DOOR}" stroke="${INK}" stroke-width="8"/><path d="M -286 ${t + 21} H 286" stroke="${SLAT}" stroke-width="5"/>`
        : `<rect x="-300" y="${t}" width="600" height="330" fill="${DOOR}" stroke="${INK}" stroke-width="8"/>` + [1, 2, 3, 4, 5].map(i => `<path d="M -286 ${t + 55 * i} H 286" stroke="${SLAT}" stroke-width="6" stroke-linecap="round"/>`).join('') +
          [-220, 30].map(a => `<rect x="${a}" y="-262" width="190" height="84" rx="10" fill="#3A4B78" stroke="${INK}" stroke-width="7"/><path d="M ${a + 24} -194 l 40 -52 M ${a + 54} -194 l 40 -52" stroke="#6F86B8" stroke-width="7" stroke-linecap="round"/>`).join('') +
          `<rect x="-40" y="-42" width="80" height="18" rx="9" fill="#5E5A56" stroke="${INK}" stroke-width="5"/>`) +
      (lamp ? `<circle cx="0" cy="-364" r="80" fill="#FFE27A" opacity=".2"/><circle cx="0" cy="-364" r="46" fill="#FFE27A" opacity=".4"/>` : '') + `<circle cx="0" cy="-364" r="17" fill="${lamp ? '#FFE27A' : '#B9B4AC'}" stroke="${INK}" stroke-width="6"/>` +
      (fine ? [-270, -150, 150, 270].map(a => `<circle cx="${a}" cy="-306" r="5" fill="${SLAT}"/><circle cx="${a}" cy="-84" r="5" fill="${SLAT}"/>`).join('') : '') + (stone ? pebble(-309, -1) : '') + '</g>';
  };
  // the door from the inside: slats filling the box
  const slats = (x0, x1, y0, y1, step = 62) => `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#7E93B4"/>` + Array.from({ length: Math.floor((y1 - y0) / step) }, (_, i) => `<path d="M ${x0} ${y0 + step * (i + 1)} H ${x1}" stroke="#647A9E" stroke-width="7"/>`).join('');

  // ---------- 海边的夜 ----------
  // night sky, sea with moonlight (horizon at hz), lighthouse. moon: [x, y, r] or null
  const sea = (hz, { moon = [300, 150, 60], shore = hz + 60, tower = null } = {}) => S.land('night', hz, { sunAt: moon && moon.slice(0, 2), r: moon ? moon[2] : 0, hills: 0, near: false }) +
    `<rect y="${hz}" width="1920" height="${702 - hz}" fill="#25426F"/>` + (moon ? [0, 1, 2, 3].map(i => `<path d="M ${moon[0] - 60 + i * 11} ${hz + 12 + i * 15} h ${120 - i * 22}" stroke="#FFF1B8" stroke-width="6" stroke-linecap="round" opacity="${0.75 - i * 0.12}"/>`).join('') : '') +
    [[120, 18], [520, 30], [860, 14], [1180, 32], [1500, 16], [1780, 30]].map(([x, y]) => `<path d="M ${x} ${hz + y} h 60" stroke="#4A6C9E" stroke-width="5" stroke-linecap="round"/>`).join('') +
    (tower ? lighthouse(...tower) : '') + (shore ? `<rect y="${shore}" width="1920" height="${702 - shore}" fill="${T.mid}"/>` : '');
  const lighthouse = (x, base, s = 1) => `<g transform="translate(${x} ${base}) scale(${s})"><defs><linearGradient id="beamL" x1="1" x2="0" y1="0" y2="0"><stop offset="0" stop-color="#FFF1B8" stop-opacity=".5"/><stop offset="1" stop-color="#FFF1B8" stop-opacity="0"/></linearGradient><linearGradient id="beamR" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#FFF1B8" stop-opacity=".5"/><stop offset="1" stop-color="#FFF1B8" stop-opacity="0"/></linearGradient></defs><path d="M 0 -176 L -420 -240 V -130 Z" fill="url(#beamL)"/><path d="M 0 -176 L 420 -230 V -120 Z" fill="url(#beamR)"/><path d="M -80 6 Q -60 -24 0 -24 Q 60 -24 80 6 Z" fill="#1D3050"/><path d="M -26 -16 L -16 -160 H 16 L 26 -16 Z" fill="#C9CCDD"/><path d="M -23 -60 L -20 -100 H 20 L 23 -60 Z" fill="#B0535A"/><rect x="-15" y="-190" width="30" height="30" fill="#FFE27A"/><path d="M -22 -188 L 0 -214 L 22 -188 Z" fill="#B0535A"/></g>`;
  const pines = (list) => list.map(([x, y, s]) => S.farPine(x, y, s, 'night')).join('');
  const ground = (y, c = T.near, line = true) => `<rect x="-10" y="${y}" width="1940" height="${712 - y}" fill="${c}"/>` + (line ? `<path d="M -10 ${y} H 1930" stroke="${INK}" stroke-width="7"/>` : '');
  // warm light on the ground in front of the door lamp or the open door
  const glow = (x, y, rx, ry = rx * 0.13, o = 0.3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#FFE9A8" opacity="${o}"/>`;

  // ---------- 修东西 ----------
  // a red toolbox: middle of its bottom at (x, y)
  const toolbox = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}"><path d="M -28 -40 Q -28 -62 0 -62 Q 28 -62 28 -40" fill="none" stroke-width="8"/><rect x="-52" y="-42" width="104" height="42" rx="8" fill="#E0352B" stroke-width="7"/><rect x="-10" y="-30" width="20" height="12" rx="3" fill="#F2C230" stroke-width="4"/></g>`;
  // {火}'s little helper arm holding a screwdriver from (x1, y1) to the screw at (x2, y2); w = thickness
  const screwdriver = (x1, y1, x2, y2, w = 1) => {
    const p = (t) => `${x1 + (x2 - x1) * t} ${y1 + (y2 - y1) * t}`, bar = (a, b, d, c) => `<path d="M ${p(a)} L ${p(b)}" stroke="${INK}" stroke-width="${(d + 11) * w}" stroke-linecap="round"/><path d="M ${p(a)} L ${p(b)}" stroke="${c}" stroke-width="${d * w}" stroke-linecap="round"/>`;
    return bar(0.7, 0.99, 6, '#D5D3CF') + bar(0, 0.45, 10, '#B9B4AC') + bar(0.45, 0.72, 20, '#F2C230');
  };
  const screw = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="15" fill="#D5D3CF" stroke="${INK}" stroke-width="5"/><path d="M -9 0 H 9 M 0 -9 V 9" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>`;
  const turning = (x, y, r) => `<g fill="none" stroke="#FFE27A" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"><path d="M ${x - r * 0.8} ${y - r * 0.6} A ${r} ${r} 0 0 1 ${x + r * 0.95} ${y - r * 0.3}"/><path d="M ${x + r * 0.5} ${y - r * 0.5} L ${x + r * 0.97} ${y - r * 0.24} L ${x + r * 1.2} ${y - r * 0.75}"/></g>`;
  const smoke = (list) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F7F5F0" stroke="${INK}" stroke-width="6"/>`).join('');
  const calls = (x, y, s = 1, d = 1) => `<path transform="translate(${x} ${y}) scale(${s * d} ${s})" d="M 0 -26 L 56 -56 M 8 4 H 74 M 0 34 L 56 62" stroke="#FFFFFF" stroke-width="13" stroke-linecap="round"/>`;

  const book = {
    id: 'kaimen',
    title: '开门', word: '开门', cars: ['wajueji', 'kache', 'huoche', 'jingche'], sub: '{挖}一家的故事　新词：开门',
    cover: (() => {
      const d = S.digger({ cx: 1270, base: 672, w: 560, flip: true, expr: 'surprised' }, { elbow: [450, 40], wrist: [560, 96], rot: -30 });
      return {
        label: '晚上，海边的红屋顶车库关着门，门上有一个大问号，门上面亮着一盏小灯。{火:车}和{卡:车}在左边，{挖:车}和{警:车}在右边，一家人都看着这扇门。',
        scene: sea(400, { moon: [170, 130, 62], shore: 470, tower: [430, 452, 0.9] }) + pines([[60, 500, 0.9], [1840, 500, 1.2], [1720, 500, 0.9]]) + ground(560) + glow(960, 600, 520, 64) + home(960, 564, 1.04, { stone: true }) +
          S.shadow(215, 632, 370) + A('huoche', { cx: 225, base: 630, w: 440 }) + S.shadow(470, 686, 300) + A('kache', { cx: 490, base: 684, w: 390, expr: 'surprised' }) + S.shadow(1705, 652, 370) + A('jingche', { cx: 1705, base: 650, w: 400, flip: true }) + S.shadow(1330, 674, 300) + d.svg +
          S.sfx('?', 860, 470, 200, 8),
        note: '陪读提示：每次读到红色的“开门”，指一指这两个字，再指一指画面里的车库门。'
      };
    })(),
    pages: [
      (() => { // 1 远景：山坡上的家
        const y = (x) => x < 300 ? 610 : x > 1240 ? 430 : 610 - 180 * (1 - Math.cos((x - 300) / 940 * Math.PI)) / 2, a = (x) => Math.atan((y(x + 5) - y(x - 5)) / 10) * 180 / Math.PI;
        let p = ''; for (let x = -10; x <= 1930; x += 20) p += `${x < 0 ? 'M' : 'L'} ${x} ${y(x).toFixed(1)} `;
        return {
          lines: ['天黑了，{挖}要开门，', '车库的门关着。'],
          label: '天刚黑，月亮从海上升起来，灯塔亮了。小小的{挖:车}正开上弯弯的山坡，坡顶是红屋顶的车库，大门关着。',
          scene: sea(440, { moon: [230, 250, 80], shore: null, tower: [850, 470, 0.85] }) + pines([[1060, 470, 1], [1150, 455, 0.7], [1880, 450, 1.4]]) + `<path d="${p} V 710 H -10 Z" fill="${T.near}" stroke="${INK}" stroke-width="8"/><path d="${p.replace(/([ML]) (-?\d+) ([\d.]+)/g, (m, c, x, v) => `${c} ${x} ${+v + 15}`)}" fill="none" stroke="#8C93A6" stroke-width="22"/>` +
            glow(1560, 445, 330, 26, 0.35) + home(1560, 434, 0.68, { stone: true }) + A('wajueji', { cx: 660, base: y(660) + 6, w: 300, rot: a(640) }),
          note: '天黑了吗？车库的门是开着还是关着？'
        };
      })(),
      (() => { // 2 特写：敲门
        const d = S.digger({ cx: 590, base: 740, w: 1040, expr: 'surprised' }, { elbow: [446, 40], wrist: [556, 118], rot: -26 });
        return {
          lines: ['{挖}说：“开门，开门！”', '门不动。'],
          label: '{挖}开到大大的车库门前，用铲斗敲敲门，张大嘴喊：开门，开门！门一动也不动，门上有个问号。',
          scene: S.land('night', 640, { sunAt: [130, 170], r: 66, near: false }) + pines([[50, 640, 1.5], [270, 640, 1]]) + ground(640) + glow(1560, 670, 620, 60) + home(1590, 644, 1.78, { stone: true, fine: true }) + d.svg + calls(1200, 400, 1.15).replace('#FFFFFF', '#FFE27A').replace(/^/, calls(1200, 400, 1.15).replace('#FFFFFF', INK).replace('stroke-width="13"', 'stroke-width="25"')) +
            S.sfx('?', 1540, 330, 250, 8),
          note: '学{挖}大声说：“开门，开门！”'
        };
      })(),
      (() => { // 3 从车库里面往外看
        const o = { cx: 1300, base: 516, w: 620 }, b = S.at('kache', o, 'bell');
        return {
          lines: ['{卡}也说：叮铃铃！', '开门呀！'],
          label: '从黑黑的车库里面，隔着门上的窗户往外看：{卡:车}在窗外使劲摇铃铛，叮铃铃！{挖}在旁边看着。月光照进来，照在地上的皮球和小木箱上。',
          scene: sea(380, { moon: [330, 200, 50], shore: 440 }) + pines([[900, 470, 1], [1730, 470, 1.2]]) + ground(500, T.near, false) + A('wajueji', { cx: 640, base: 516, w: 620 }) + A('kache', o) + `<g fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"><path d="M ${b.x - 42} ${b.y - 16} q -20 26 0 54 M ${b.x + 42} ${b.y - 16} q 20 26 0 54"/></g>` +
            // the door from inside, with the window cut out
            `<path fill-rule="evenodd" d="M 0 0 H 1920 V 700 H 0 Z M 250 130 H 1670 Q 1700 130 1700 160 V 470 Q 1700 500 1670 500 H 250 Q 220 500 220 470 V 160 Q 220 130 250 130 Z" fill="#3B4668"/>` + [60, 122].map(y => `<path d="M 0 ${y - 20} H 1920" stroke="#2D3654" stroke-width="8"/>`).join('') + `<path d="M 0 550 H 1920" stroke="#2D3654" stroke-width="8"/>` + [240, 380].map(y => `<path d="M 0 ${y} H 200 M 1720 ${y} H 1920" stroke="#2D3654" stroke-width="8"/>`).join('') +
            `<path d="M 962 130 V 500" stroke="${INK}" stroke-width="34"/><path d="M 962 130 V 500" stroke="#5F6E98" stroke-width="20"/><rect x="220" y="130" width="1480" height="370" rx="30" fill="none" stroke="${INK}" stroke-width="34"/><rect x="220" y="130" width="1480" height="370" rx="30" fill="none" stroke="#5F6E98" stroke-width="20"/>` +
            `<path d="M 0 610 H 1920 V 700 H 0 Z" fill="#4A4258"/><path d="M 0 610 H 1920" stroke="${INK}" stroke-width="7"/><path d="M 380 616 H 1010 L 1100 700 H 420 Z M 1060 616 H 1640 L 1800 700 H 1150 Z" fill="#A9BFE8" opacity=".3"/>` +
            S.ball(330, 632, 50) + `<g stroke="${INK}" stroke-width="7" stroke-linejoin="round"><rect x="1500" y="560" width="190" height="112" rx="6" fill="#9A7148"/><path d="M 1504 598 H 1686 M 1504 636 H 1686" stroke="#6E4F33"/></g>` +
            S.sfx('叮铃铃！', 1310, 102, 108, -2),
          note: '一起摇摇手，学{卡}：叮铃铃！'
        };
      })(),
      { // 4 分格：推、摇、等
        lines: ['开门，开门，', '门就是不开。'],
        label: '三格画：第一格，{挖}用铲斗推门，出汗了；第二格，{卡}用头顶门，也出汗了；第三格，两个都累了，着急地坐在关着的门前面。月亮越升越高。',
        scene: S.panels([
          (w, h) => sea(330, { moon: [100, 220, 40], shore: 400 }) + ground(520) + glow(520, 560, 380, 40) + home(600, 524, 1, { stone: true }) + S.shadow(130, 592, 220) + S.digger({ cx: 196, base: 590, w: 420, expr: 'worried' }, { elbow: [430, 80], wrist: [500, 160], rot: -30 }).svg + S.sweat(48, 330, 2) + S.sweat(260, 330, 2),
          (w, h) => sea(330, { moon: [100, 140, 40], shore: 400 }) + ground(520) + glow(520, 560, 380, 40) + home(640, 524, 1, { stone: true }) + S.shadow(190, 592, 330) + A('kache', { cx: 220, base: 590, w: 430, expr: 'worried', rot: -4 }) + S.dust(70, 580, 0.8) + S.sweat(210, 330, 2) + S.sweat(170, 370, 1.6),
          (w, h) => sea(330, { moon: [70, 80, 40], shore: 400 }) + ground(480) + glow(330, 530, 420, 50) + home(340, 484, 1.02, { stone: true }) + S.shadow(140, 574, 220) + S.digger({ cx: 204, base: 572, w: 400, expr: 'worried' }, { elbow: [420, 120], wrist: [420, 216], rot: 30 }).svg + S.shadow(456, 628, 240) + A('kache', { cx: 456, base: 626, w: 290, flip: true, expr: 'worried' })
        ]),
        note: '{挖}和{卡}是什么表情？（着急）'
      },
      { // 5 警车很大，在前面
        lines: ['{警:全}说：“别着急，', '开门要先找找原因。”'],
        label: '大大的{警:车}从左边开过来，警灯亮着，笑着慢慢说话。远一点的地方，{卡}和{挖}在车库门前转过身来听，车库门还关着。',
        scene: sea(330, { moon: [1010, 110, 56], shore: 390, tower: [250, 380, 0.8] }) + pines([[1080, 420, 0.9], [1880, 430, 1.1]]) + ground(460) + glow(1510, 500, 420, 40) + home(1520, 464, 0.8, { stone: true }) +
          `<path d="M 925 555 L 1200 505 L 1300 610 L 925 580 Z" fill="#FFF0B4" opacity=".4"/>` + S.shadow(1110, 552, 240) + A('kache', { cx: 1095, base: 550, w: 330, flip: true }) + S.shadow(1660, 562, 220) + A('wajueji', { cx: 1600, base: 560, w: 410, flip: true }) + S.shadow(560, 682, 860) + A('jingche', { cx: 550, base: 680, w: 1020, lights: true }),
        note: '门打不开，可能是为什么？先猜一猜。'
      },
      { // 6 远景：大月亮前面的火车
        lines: ['{火:全}来帮忙开门，', '他最会修东西。'],
        label: '又大又圆的月亮前面，{火:车}开上了小山顶，冒着白烟，车顶上放着红色的工具箱。山坡下面，{卡}、{挖}和{警}小小的，在车库门前等{火:称}。',
        scene: sea(600, { moon: [640, 280, 235], shore: null }) + pines([[1130, 560, 1], [1880, 560, 1.2], [60, 560, 1.4]]) + `<path d="M -10 520 Q 300 414 640 414 Q 940 414 1120 510 Q 1220 562 1400 562 H 1930 V 710 H -10 Z" fill="${T.near}" stroke="${INK}" stroke-width="8"/>` + glow(1610, 580, 300, 26, 0.35) + home(1610, 566, 0.62, { stone: true }) +
          smoke([[640, 112, 26], [560, 84, 32], [470, 74, 38], [366, 88, 44]]) + A('huoche', { cx: 640, base: 420, w: 560, front: toolbox(156, 100) }) + S.motion(360, 300, 0, 3, 110).replace(/#262320/g, '#FFFFFF') +
          S.shadow(1270, 632, 190) + A('kache', { cx: 1280, base: 630, w: 230, flip: true }) + S.shadow(1590, 642, 150) + S.digger({ cx: 1560, base: 640, w: 290, flip: true }, { elbow: [412, 40], wrist: [456, -26], rot: 150 }).svg + S.shadow(1790, 632, 190) + A('jingche', { cx: 1790, base: 630, w: 230, flip: true }),
        note: '{火:称}车顶上带了什么？（工具箱）'
      },
      (() => { // 7 放大镜：小石头
        const o = { cx: 350, base: 660, w: 640, expr: 'surprised' }, l = S.at('huoche', o, 'lamp'), hx = 1080, hs = 0.96, sx = hx - 309 * hs, sy = 600, L = [1590, 350, 300];
        return {
          lines: ['{火:称}用灯照一照，', '门上卡了一块小石头！'],
          label: '{火}的车灯照着车库门的左下角。旁边一个大圆圈，像放大镜一样，把那里放大了：门的轨道里卡着一块小石头！{火}很吃惊。',
          scene: sea(400, { moon: [520, 100, 50], shore: 470 }) + pines([[80, 500, 1]]) + ground(596) + home(hx, 600, hs, { stone: true }) + `<path d="M ${l.x} ${l.y - 14} L ${sx + 40} ${sy - 74} L ${sx + 50} ${sy + 24} L ${l.x} ${l.y + 14} Z" fill="#FFF0B4" opacity=".6"/>` + pebble(sx, sy - 1, 1.05) +
            S.shadow(340, 662, 520) + A('huoche', o) + `<circle cx="${sx}" cy="${sy - 18}" r="50" fill="none" stroke="#FFE27A" stroke-width="10"/><path d="M ${sx + 14} ${sy - 66} L ${L[0] - 150} ${L[1] - 258} M ${sx + 20} ${sy + 28} L ${L[0] - 90} ${L[1] + 286}" stroke="#FFE27A" stroke-width="7" stroke-dasharray="4 18" stroke-linecap="round"/>` +
            `<clipPath id="lens"><circle cx="${L[0]}" cy="${L[1]}" r="${L[2]}"/></clipPath><g clip-path="url(#lens)"><rect x="1200" y="0" width="720" height="700" fill="#FFF1D6"/><rect x="1470" y="-20" width="230" height="560" fill="#7A7570" stroke="${INK}" stroke-width="12"/><rect x="1505" y="-20" width="160" height="560" fill="#5E5A56"/><rect x="1700" y="-20" width="300" height="560" fill="${DOOR}" stroke="${INK}" stroke-width="12"/><path d="M 1720 160 H 1920 M 1720 360 H 1920" stroke="${SLAT}" stroke-width="12"/><rect x="1200" y="534" width="720" height="200" fill="${T.near}"/><path d="M 1200 534 H 1920" stroke="${INK}" stroke-width="12"/><ellipse cx="1570" cy="470" rx="260" ry="180" fill="#FFF0B4" opacity=".45"/>${pebble(1580, 532, 5.6)}</g>` +
            `<circle cx="${L[0]}" cy="${L[1]}" r="${L[2] + 6}" fill="none" stroke="${INK}" stroke-width="34"/><circle cx="${L[0]}" cy="${L[1]}" r="${L[2] + 6}" fill="none" stroke="#F2C230" stroke-width="18"/>` + S.sfx('!', 690, 270, 200, 8),
          note: '找一找：小石头在哪里？'
        };
      })(),
      (() => { // 8 特写：铲斗里的石头
        const d = S.digger({ cx: 790, base: 770, w: 1180 }, { elbow: [430, 40], wrist: [560, 132], rot: 50 }), m = d.mouth, hs = 2.1, tx = 1560, k = 1180 / 600;
        // the front of the bucket once more, over the stone, so the stone sits inside
        const lip = `<g transform="translate(${790 - 590} ${770 - 330 * k}) scale(${k}) translate(${560 - 497} ${132 - 204}) rotate(50 497 204)"><path d="M 486 190 Q 556 196 548 254 Q 536 292 488 286 L 462 264 Z" fill="#9A958E" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><circle cx="497" cy="204" r="10" fill="#F2C230" stroke="${INK}" stroke-width="6"/></g>`;
        return {
          lines: ['{挖}说：“我来帮你开门！”', '他轻轻把石头挖出来。'],
          label: '{挖}离我们很近，慢慢地、轻轻地用铲斗把小石头从门的轨道里挖出来。石头稳稳地躺在铲斗里，轨道空了。{火}在远处笑着看。',
          scene: sea(420, { moon: [420, 130, 50], shore: 480 }) + pines([[1080, 540, 1]]) + ground(560, T.near) + glow(1650, 640, 420, 60) + home(tx + 309 * hs, 650, hs, { fine: true }) + `<path d="M ${tx - 6} 610 Q ${tx - 20} 440 ${m.x + 130} ${m.y + 10}" fill="none" stroke="#FFE27A" stroke-width="10" stroke-dasharray="2 24" stroke-linecap="round"/>` +
            S.shadow(140, 574, 220) + A('huoche', { cx: 145, base: 572, w: 300 }) + d.svg + pebble(m.x - 8, m.y + 20, 2.9) + lip + S.heart(180, 270, 1.8),
          note: '{挖}是轻轻地挖，还是用力地挖？'
        };
      })(),
      (() => { // 9 特写：拧螺丝
        const o = { cx: 610, base: 742, w: 1120 }, f = S.at('huoche', o, 'front'), hs = 2.3, tx = 1400, sy = 330;
        return {
          lines: ['{火:称}认真拧好螺丝：', '“好了，开门吧！”'],
          label: '{火}的大脸很认真。{火:称}伸出小手臂，用黄色的螺丝刀拧门轨上的螺丝，咔哒！红色的工具箱放在地上。',
          scene: sea(520, { moon: [150, 130, 60], shore: 590 }) + ground(640) + home(tx + 309 * hs, 650, hs, { fine: true }) + screw(tx, 160, 1.7) + screw(tx, 500, 1.7) + A('huoche', o) + toolbox(1190, 688, 1.75) +
            screw(tx, sy, 2) + screwdriver(f.x - 14, f.y - 60, tx - 8, sy + 6, 2.1) + turning(tx, sy, 78) + S.sfx('咔哒！', 1190, 170, 150, -7),
          note: '学{火:称}拧螺丝，小手转一转。'
        };
      })(),
      (() => { // 10 最大的画面：门开了，光照出来
        const d = S.digger({ cx: 330, base: 676, w: 600, expr: 'surprised' }, { elbow: [412, 40], wrist: [456, -26], rot: 150 });
        const rays = Array.from({ length: 15 }, (_, i) => { const a = (-176 + i * 12.3) * Math.PI / 180, b = a + 0.11; return `<path d="M 960 420 L ${960 + Math.cos(a) * 1500} ${420 + Math.sin(a) * 1500} L ${960 + Math.cos(b) * 1500} ${420 + Math.sin(b) * 1500} Z" fill="#FFCF6B" opacity=".5"/>`; }).join('');
        const room = `<circle cx="0" cy="-250" r="90" fill="#FFFFFF" opacity=".55"/><rect x="-250" y="-150" width="150" height="12" fill="#B7793F"/><rect x="-236" y="-190" width="34" height="40" fill="#E46A5E"/><rect x="-190" y="-180" width="26" height="30" fill="#6FB3AC"/><circle cx="-130" cy="-166" r="16" fill="#5E8FC4"/><rect x="100" y="-150" width="150" height="12" fill="#B7793F"/><rect x="120" y="-196" width="24" height="46" fill="#5E8FC4"/><rect x="146" y="-186" width="24" height="36" fill="#F2B630"/><circle cx="212" cy="-168" r="18" fill="#E46A5E"/>`;
        return {
          lines: ['“一，二，三，开门！”', '门开了！'],
          label: '一，二，三！大大的车库门卷上去了，里面的灯亮了，金黄色的光一下子照出来，照亮了整个晚上。{挖}、{卡}、{火}和{警}都看呆了，好开心。',
          scene: sea(420, { moon: null, shore: 480 }) + pines([[60, 540, 1.3], [1870, 540, 1.3]]) + ground(600) + rays + home(960, 604, 1.28, { open: true, inside: room }) + `<path d="M 576 606 H 1344 L 1500 704 H 420 Z" fill="#FFE9A8" opacity=".75"/>` +
            S.numberTag(1, 846, 306, 52) + S.numberTag(2, 960, 306, 52) + S.numberTag(3, 1074, 306, 52) + S.shadow(250, 678, 330) + d.svg + S.shadow(740, 684, 330) + A('kache', { cx: 750, base: 682, w: 420, expr: 'surprised' }) + S.shadow(1180, 684, 350) + A('huoche', { cx: 1190, base: 682, w: 430, flip: true }) + S.shadow(1650, 676, 430) + A('jingche', { cx: 1650, base: 674, w: 500, flip: true, lights: true }),
          note: '一起数“一、二、三”，再大声说“开门！”'
        };
      })(),
      { // 11 从家里往外看：一个一个开进来
        lines: ['开门啦！大家开进家里，', '{卡}第一个进去。'],
        label: '在暖暖的家里往门外看。{卡}第一个开进来，离我们最近，好开心。{挖}第二个，正开过门口，{警}和{火}还在外面，一个跟着一个。外面是月亮和大海。',
        scene: sea(330, { moon: [420, 200, 48], shore: 380 }) + pines([[1130, 420, 1], [120, 420, 0.9]]) + ground(410, T.near, false) + `<path d="M 60 480 Q 500 440 1240 560 V 640 H 60 Z" fill="#8C93A6"/>` +
          S.shadow(300, 484, 200) + A('huoche', { cx: 300, base: 482, w: 290 }) + S.shadow(590, 512, 240) + A('jingche', { cx: 590, base: 510, w: 310 }) +
          `<path fill-rule="evenodd" d="M 0 0 H 1920 V 700 H 0 Z M 130 130 H 1220 V 560 H 130 Z" fill="#F3CE8E"/><path d="M 0 560 H 1920 V 700 H 0 Z" fill="${WOOD}"/><path d="M 0 610 H 1920 M 0 660 H 1920" stroke="#9E7347" stroke-width="5"/><path d="M 0 560 H 130 M 1220 560 H 1920" stroke="${INK}" stroke-width="8"/><path d="M 130 560 H 1220" stroke="#7A7570" stroke-width="14"/>` +
          `<path d="M 130 560 V 100 H 1220 V 560" fill="none" stroke="${INK}" stroke-width="30"/><path d="M 130 560 V 100 H 1220 V 560" fill="none" stroke="#7A7570" stroke-width="16"/><rect x="130" y="60" width="1090" height="84" rx="10" fill="${DOOR}" stroke="${INK}" stroke-width="8"/><path d="M 150 102 H 1200" stroke="${SLAT}" stroke-width="6"/>` +
          // lamp and shelf
          `<path d="M 1560 0 V 60" stroke="${INK}" stroke-width="8"/><circle cx="1560" cy="110" r="130" fill="#FFF6D0" opacity=".5"/><path d="M 1500 104 Q 1510 56 1560 56 Q 1610 56 1620 104 Z" fill="#E46A5E" stroke="${INK}" stroke-width="7"/><circle cx="1560" cy="112" r="18" fill="#FFE27A" stroke="${INK}" stroke-width="5"/>` +
          `<rect x="1660" y="268" width="230" height="20" fill="#A8693A" stroke="${INK}" stroke-width="6"/>` + S.ball(1720, 232, 32) + `<rect x="1776" y="206" width="34" height="58" fill="#5E8FC4" stroke="${INK}" stroke-width="5"/><rect x="1812" y="218" width="30" height="46" fill="#F2B630" stroke="${INK}" stroke-width="5"/>` +
          S.shadow(850, 616, 330) + A('wajueji', { cx: 920, base: 614, w: 520 }) + S.shadow(1510, 676, 560) + A('kache', { cx: 1530, base: 674, w: 720 }) + `<path d="M 1236 500 H 1190 M 1236 540 H 1160 M 1236 580 H 1196" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`,
        note: '谁第一个进去？谁第二个？'
      },
      (() => { // 12 睡觉了
        const d = S.digger({ cx: 560, base: 706, w: 900, expr: 'happy' }, { elbow: [430, 110], wrist: [470, 222], rot: 10 });
        return {
          lines: ['睡觉前，{挖}说：', '“明天我来开门！”'],
          label: '灯关小了，家里静静的。左边的车库门关好了。{挖}离我们最近，快睡着了，还想着明天来开门。{卡}、{警}和{火}也睡着了，窗外的月亮升得很高。',
          scene: `<rect width="1920" height="700" fill="#5B5478"/><rect x="0" y="0" width="1920" height="700" fill="#F2B66C" opacity=".12"/>` + slats(-10, 880, 90, 560) + `<path d="M -10 90 H 880 V 560" fill="none" stroke="${INK}" stroke-width="22"/><path d="M -10 90 H 880 V 560" fill="none" stroke="#6B6A80" stroke-width="10"/>` +
            `<rect x="1070" y="50" width="470" height="260" rx="14" fill="#1D2F57"/><g fill="#FFF3C9"><circle cx="1130" cy="110" r="5"/><circle cx="1210" cy="200" r="4"/><circle cx="1480" cy="230" r="5"/><circle cx="1250" cy="90" r="4"/></g><circle cx="1390" cy="140" r="86" fill="#FFF1B8" opacity=".25"/><circle cx="1390" cy="140" r="52" fill="#FFF1B8"/><rect x="1070" y="50" width="470" height="260" rx="14" fill="none" stroke="${INK}" stroke-width="28"/><rect x="1070" y="50" width="470" height="260" rx="14" fill="none" stroke="#A8693A" stroke-width="14"/><path d="M 1305 60 V 300" stroke="${INK}" stroke-width="16"/><path d="M 1305 60 V 300" stroke="#A8693A" stroke-width="7"/>` +
            `<rect y="500" width="1920" height="210" fill="#7A5A55"/><path d="M 0 500 H 1920" stroke="${INK}" stroke-width="8"/><path d="M 0 580 H 1920 M 0 650 H 1920" stroke="#664944" stroke-width="5"/>` +
            `<ellipse cx="1720" cy="250" rx="180" ry="170" fill="#FFE27A" opacity=".16"/><ellipse cx="1720" cy="250" rx="100" ry="96" fill="#FFE27A" opacity=".25"/><path d="M 1720 236 l 11 24 26 3 -19 18 5 26 -23 -13 -23 13 5 -26 -19 -18 26 -3 Z" transform="translate(0 -20)" fill="#FFE27A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
            S.shadow(1130, 552, 330) + A('jingche', { cx: 1130, base: 550, w: 390, expr: 'sleepy' }) + S.shadow(1700, 582, 370) + A('huoche', { cx: 1705, base: 580, w: 450, expr: 'sleepy' }) + S.shadow(1340, 682, 380) + A('kache', { cx: 1345, base: 680, w: 470, expr: 'sleepy' }) + S.shadow(480, 706, 560) + d.svg + S.sfx('z z', 1370, 405, 80, -8),
          note: '小声一点读，和孩子一起说晚安。'
        };
      })()
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“开门”？',
      note: '答案：正文里一共 13 个“开门”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${home(310, 590, 0.68, { open: true })}${S.arrow(310, 560, 310, 420)}
        <path d="M 10 590 H 610" stroke="#262320" stroke-width="12" stroke-linecap="round"/>
      </svg>`
    }
  };
  Book.define(book);
})();

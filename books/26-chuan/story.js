/* 《小船开啦》 可定制书架 26 · 新字：船  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车
   {卡}开上小船，可是船停在沙子上，下面没有水。{挖}挖一条沟，让河水来找船，船就漂起来了。
   地图：沙滩在左边，河在右边；远处是石桥和柳树。船一直朝右。时间：早上 → 中午 → 傍晚 → 晚上。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320', WOOD = '#C98A4B', WOOD_D = '#8F5A2C';
  const SAND = { morning: '#F3DCA6', noon: '#F2D796', dusk: '#D3A274', night: '#59627F' };
  const WET = { morning: '#DDBE82', noon: '#DDBB74', dusk: '#B08060', night: '#454E6C' };
  const WATER = { morning: '#8FD0EE', noon: '#7FC4EE', dusk: '#8C86B8', night: '#2B4C7A' };
  const DEEP = '#4F9FCB';
  const at = (x, y, s, body, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${body}</g>`;
  const line = (d, w = 8, c = INK, more = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;

  // ---------- the boat ----------
  // drawn 660 wide, keel at (0,0), bow at the right. MOON (last page) is bent the same way.
  const HULL = 'M -330 -210 Q -250 -120 0 -115 Q 250 -120 330 -210 Q 300 -20 150 0 H -150 Q -300 -20 -330 -210 Z';
  const MOON = 'M -330 -210 Q -190 -112 0 -112 Q 190 -112 330 -210 Q 270 0 0 0 Q -270 0 -330 -210 Z';
  // b = { x, y (keel), k (size), rot, truck: options for {卡} or null }
  function boat(b) {
    const back = `<path d="M -330 -210 Q -210 -168 0 -166 Q 210 -168 330 -210 Q 250 -110 0 -105 Q -250 -110 -330 -210 Z" fill="${WOOD_D}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
    const flag = `<path d="M -296 -190 V -330" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M -296 -328 L -214 -300 L -296 -268 Z" fill="#F08A24" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
    const front = `<path d="${HULL}" fill="${WOOD}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>` +
      `<path d="M -318 -158 Q -230 -78 0 -74 Q 230 -78 318 -158 L 309 -128 Q 220 -50 0 -46 Q -220 -50 -309 -128 Z" fill="#FFF6E3"/>` +
      line('M -232 -46 Q -160 -24 0 -22 Q 160 -24 232 -46', 5, WOOD_D) + `<path d="${HULL}" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>` +
      `<circle cx="306" cy="-176" r="10" fill="#F2C230" stroke="${INK}" stroke-width="5"/>`;
    return at(b.x, b.y, b.k, flag + back + (b.truck ? A('kache', Object.assign({ cx: 0, base: -69, w: 480 }, b.truck)) : '') + front, b.rot || 0);
  }
  const onBoat = (b, px, py) => { const t = (b.rot || 0) * Math.PI / 180; return { x: b.x + b.k * (px * Math.cos(t) - py * Math.sin(t)), y: b.y + b.k * (px * Math.sin(t) + py * Math.cos(t)) }; };
  const bow = (b) => onBoat(b, 306, -176);
  const bell = (b) => onBoat(b, 62, -273);
  const ding = (p, s = 1) => line(`M ${p.x - 40 * s} ${p.y - 24 * s} q ${-20 * s} ${24 * s} 0 ${50 * s} M ${p.x + 40 * s} ${p.y - 24 * s} q ${20 * s} ${24 * s} 0 ${50 * s}`, 8);
  const rope = (a, b, sag = 40) => { const d = `M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + sag} ${b.x} ${b.y}`; return line(d, 16) + line(d, 7, '#F3DCA6'); };

  // ---------- the river side ----------
  const bridge = (x, y, s, c = '#C9BFAE', c2 = '#AFA594') => at(x, y, s, `<path d="M -240 0 V -52 Q 0 -124 240 -52 V 0 H 196 Q 190 -58 130 -58 Q 72 -58 66 0 H 58 Q 50 -76 0 -76 Q -50 -76 -58 0 H -66 Q -72 -58 -130 -58 Q -190 -58 -196 0 Z" fill="${c}"/><path d="M -248 -52 Q 0 -126 248 -52 V -64 Q 0 -140 -248 -64 Z" fill="${c2}"/>`);
  const willow = (x, y, s, t = 'noon') => at(x, y, s, `<path d="M -9 2 Q -2 -70 -12 -130 H 14 Q 6 -70 12 2 Z" fill="${t === 'night' ? '#3E3B3A' : '#8A6244'}"/><g fill="${S.TIMES[t].tree}"><path d="M -90 -40 Q -112 -150 -40 -186 Q 0 -212 44 -184 Q 110 -150 92 -36 Q 80 -26 74 -70 Q 66 -16 52 -34 Q 46 -90 38 -104 Q 26 -60 18 -84 Q 0 -120 -16 -86 Q -26 -60 -38 -100 Q -44 -30 -58 -24 Q -66 -30 -72 -72 Q -80 -30 -90 -40 Z"/></g>`);
  const wave = (x, y, s = 1, c = '#FFFFFF') => line(`M ${x} ${y} q ${14 * s} ${-11 * s} ${28 * s} 0 t ${28 * s} 0`, 6 * Math.min(1.3, s), c, 'opacity=".85"');
  // sand with the river on the right. shore = path from the horizon to the bottom, along the water's edge
  const beach = (t, g, shore, o = {}) => S.land(t, g, Object.assign({}, o, { near: false })) + (o.far || '') +
    `<rect y="${g - 34}" width="1920" height="${740 - g}" fill="${SAND[t]}"/>` +
    (shore ? `<path d="${shore} L 1940 720 V ${g - 34} Z" fill="${WATER[t]}"/>` + line(shore, 26, WET[t]) + line(shore, 9, '#FFFFFF', 'opacity=".8"') : '');
  const dots = (list, c = '#D2AC62') => list.map(([x, y, r = 6]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
  const shell = (x, y, s = 1, c = '#F7B6A6') => at(x, y, s, `<path d="M 0 16 L -26 -8 Q -20 -30 0 -30 Q 20 -30 26 -8 Z" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` + line('M 0 12 V -24 M -4 10 L -14 -18 M 4 10 L 14 -18', 3));
  // water in front of the boat: see-through, with an ink line on top
  const front = (x0, x1, y, t = 'noon', o = 0.62) => { const n = Math.ceil((x1 - x0) / 160); let d = `M ${x0} ${y}`; for (let i = 0; i < n; i++) d += ` q 40 ${i % 2 ? 14 : -14} 80 0 t 80 0`; return `<path d="${d} V 720 H ${x0} Z" fill="${WATER[t]}" opacity="${o}"/>` + line(d, 7); };
  const rays = (x, y, r0, r1, n = 20, c = '#FFFFFF', o = 0.4) => `<g opacity="${o}">` + Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, d = Math.PI / n * 0.5, p = (r, t) => `${x + Math.cos(t) * r} ${y + Math.sin(t) * r}`; return `<path d="M ${p(r0, a - d)} L ${p(r1, a - d)} L ${p(r1, a + d)} L ${p(r0, a + d)} Z" fill="${c}"/>`; }).join('') + '</g>';
  // a duckling swimming to the right; (x, y) = the water line
  const duck = (x, y, s, { open = false, sleep = false } = {}) => at(x, y, s, `<path d="M -74 -52 Q -40 -34 -6 -44 Q 40 -46 56 -20 Q 58 18 10 22 H -30 Q -68 14 -74 -52 Z" fill="#FFD34E" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
    (open ? `<path d="M 66 -92 L 104 -104 L 92 -84 L 104 -66 L 64 -74 Z" fill="#F08A24" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` : `<path d="M 66 -92 L 102 -80 L 64 -70 Z" fill="#F08A24" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`) +
    `<circle cx="36" cy="-82" r="36" fill="#FFD34E" stroke="${INK}" stroke-width="7"/><path d="M 4 -53 Q 24 -42 44 -46 L 40 -30 L 6 -34 Z" fill="#FFD34E"/>` +
    (sleep ? line('M 40 -86 q 8 8 16 0', 5) : `<circle cx="48" cy="-88" r="6" fill="${INK}"/>`) + line('M -34 -22 Q -14 2 12 -14', 6));
  const fish = (x, y, s, c, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M -34 0 L -66 -24 V 24 Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><ellipse rx="42" ry="25" fill="${c}" stroke="${INK}" stroke-width="6"/><circle cx="20" cy="-5" r="5" fill="${INK}"/>${line('M 26 8 q 6 2 9 -3', 4)}</g>`;
  const drySoil = (y, h) => `<rect y="${y}" width="1920" height="${h}" fill="#EBCB86"/><path d="M 0 ${y + h * 0.42} q 240 -36 480 0 t 480 0 t 480 0 t 480 0 V 720 H 0 Z" fill="#DDB76C"/><path d="M 0 ${y + h * 0.76} q 320 30 640 0 t 640 0 t 640 0 V 720 H 0 Z" fill="#C99E55"/>` +
    dots(Array.from({ length: 34 }, (_, i) => [(i * 257 + 60) % 1500, y + 40 + (i * i * 53 + i * 31) % (h - 60), 5 + i % 4 * 2]), '#B98D45');

  // ---------- the pictures ----------
  const pic = {};

  // cover: the boat sails, the digger on the bank
  pic[0] = () => {
    const b = { x: 1190, y: 640, k: 1.42, rot: -3, truck: {} };
    return S.land('noon', 400, { sunAt: [860, 120], r: 64, hills: 0.8, near: false }) + S.puff(640, 90, 0.8) + S.puff(1680, 110, 1) + bridge(1640, 372, 0.9) + willow(760, 372, 0.8) + willow(1880, 372, 0.9) +
      `<rect y="366" width="1920" height="340" fill="${WATER.noon}"/>` + wave(840, 420) + wave(1700, 450, 1.2) + wave(1780, 540, 1.4) +
      boat(b) + front(560, 1940, 585) + wave(1000, 660, 1.6) + wave(1480, 650, 1.6) +
      `<path d="M -10 470 H 470 Q 610 480 640 580 Q 660 660 740 712 H -10 Z" fill="${SAND.noon}" stroke="${INK}" stroke-width="8"/>` + dots([[80, 640], [300, 670], [480, 640], [560, 680]]) +
      S.digger({ cx: 330, base: 610, w: 640 }, { elbow: [440, 60], wrist: [520, -20], rot: 150 }).svg + ding(bell(b), 1.4);
  };
  // 1 特写: the little curved boat; a friend on each side
  pic[1] = () => beach('morning', 330, 'M 1420 296 Q 1880 330 1800 470 T 1880 710', { sunAt: [250, 110], r: 54, hills: 0.7, far: bridge(1660, 302, 0.7) + willow(80, 304, 0.8, 'morning') + willow(1880, 304, 0.7, 'morning') }) + S.puff(700, 80, 0.8) +
    S.shadow(260, 592, 360) + A('wajueji', { cx: 320, base: 590, w: 580 }) + S.shadow(1570, 562, 330) + A('kache', { cx: 1570, base: 560, w: 440, flip: true }) +
    boat({ x: 990, y: 640, k: 1.15 }) + `<path d="M 620 668 Q 800 614 990 614 Q 1180 614 1360 668 Z" fill="${SAND.morning}"/>` + line('M 660 658 Q 820 614 990 614 Q 1160 614 1320 658', 6, '#CBA357') + dots([[600, 676], [860, 660], [1140, 654], [160, 660], [1600, 650]]) + shell(430, 664, 1.1) + shell(1470, 650, 0.9, '#F5CF7A');
  // 2 远景: the truck drives up the plank into the boat; the river is over there, on the right
  pic[2] = () => {
    const b = { x: 1010, y: 590, k: 0.72, truck: {} };
    return beach('morning', 250, 'M 1180 216 Q 1560 250 1420 380 Q 1330 480 1520 560 T 1600 710', { sunAt: [300, 90], r: 44, hills: 0.65, far: bridge(1560, 224, 0.75) + willow(120, 226, 0.6, 'morning') + willow(960, 226, 0.6, 'morning') + willow(1840, 226, 0.7, 'morning') }) + S.puff(820, 70, 0.7) +
      [[1560, 330], [1720, 420], [1660, 560], [1800, 640]].map(([x, y]) => wave(x, y, 1.1)).join('') + dots([[120, 420], [560, 380], [700, 660], [1220, 660], [1160, 420]]) +
      S.shadow(1010, 592, 350) + boat(b) + `<path d="M 776 442 L 798 456 L 610 612 L 582 598 Z" fill="#D9A566" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
      S.shadow(230, 602, 370) + A('wajueji', { cx: 290, base: 600, w: 580 }) + ding(bell(b), 0.9) + S.sfx('叮铃铃！', 1040, 322, 104, -5) + shell(1290, 600, 0.8);
  };
  // 3 特写: not one bit
  pic[3] = () => {
    const b = { x: 1080, y: 740, k: 1.85, truck: { expr: 'surprised' } };
    return beach('morning', 470, 'M 1700 436 Q 1900 460 1860 560 T 1930 710', { sunAt: [420, 120], r: 58, hills: 0.9, far: willow(60, 442, 1.1, 'morning') + willow(1840, 442, 1, 'morning') }) + S.puff(760, 90, 1) +
      A('wajueji', { cx: 210, base: 520, w: 380, expr: 'surprised' }) + boat(b) +
      `<path d="M 340 716 Q 560 652 1080 650 Q 1600 652 1820 716 Z" fill="${SAND.morning}" stroke="${INK}" stroke-width="7"/>` + dots([[620, 686], [900, 690], [1200, 684], [1500, 688]]) + S.sfx('？', 1640, 240, 220, 10);
  };
  // 4 push!
  pic[4] = () => {
    const b = { x: 1370, y: 640, k: 1.2, rot: 2, truck: { expr: 'worried' } };
    return beach('noon', 330, 'M 1560 296 Q 1900 330 1850 440 T 1900 710', { sunAt: [1000, 90], r: 52, hills: 0.7, far: bridge(1730, 302, 0.7) + willow(1180, 304, 0.8) }) + S.puff(560, 90, 0.9) +
      S.shadow(1370, 642, 620) + boat(b) + `<path d="M 1060 664 Q 1200 606 1370 622 T 1690 664 Z" fill="${SAND.noon}"/>` + line('M 1090 658 Q 1210 610 1370 622 T 1660 658', 6, '#CBA357') +
      S.shadow(455, 664, 660) + S.digger({ cx: 556, base: 662, w: 920, expr: 'worried' }, { elbow: [450, 76], wrist: [548, 204], rot: 0 }).svg +
      S.dust(170, 640, 1.5) + S.sweat(318, 262, 2.6) + S.sweat(690, 200, 2.2) + S.sfx('嘿哟！', 910, 180, 140, -6);
  };
  // 5 剖面: dry sand under the boat, the water is far away
  pic[5] = () => {
    const g = 370, b = { x: 1050, y: 392, k: 0.8, truck: { expr: 'worried' } };
    return S.land('noon', g, { sunAt: [1020, 80], r: 46, hills: 0.7, near: false }) + S.puff(700, 70, 0.7) + bridge(1700, g - 26, 0.7) + willow(1420, g - 26, 0.7) + `<rect y="${g - 34}" width="1920" height="60" fill="${SAND.noon}"/>` +
      drySoil(g, 340) + `<path d="M 1500 ${g - 34} Q 1560 ${g} 1600 480 Q 1630 640 1720 720 H 1940 V ${g - 34} Z" fill="${WATER.noon}"/>` + line('M 1572 408 q 40 -14 80 0 t 80 0 t 80 0 t 80 0 t 80 0', 7) + wave(1700, 540, 1.3) + wave(1790, 630, 1.3) +
      line(`M -10 ${g} H 1490 Q 1570 ${g + 4} 1600 480 Q 1630 640 1720 720`, 9) + boat(b) + line('M 800 500 l 50 30 l -20 40 M 1010 470 l -20 50 l 44 34 l -14 40 M 1200 500 l -40 34 l 24 40', 7, '#A97C38') + shell(720, 560, 1.3) + shell(1300, 580, 1.2, '#F5CF7A') +
      S.digger({ cx: 380, base: g - 3, w: 680, expr: 'surprised' }, { elbow: [440, 70], wrist: [520, 170], rot: 20 }).svg;
  };
  // 6 an idea
  pic[6] = () => {
    const small = { x: 1430, y: 676, k: 0.6, truck: { expr: 'happy' } };
    return beach('noon', 540, 'M 1760 506 Q 1900 530 1850 600 T 1900 710', { sunAt: null, hills: 0.6, far: willow(70, 512, 0.9) }) + rays(420, 440, 150, 2200, 20, '#FFFFFF', 0.4) +
      S.digger({ cx: 470, base: 740, w: 930 }, { elbow: [436, 52], wrist: [500, -46], rot: 160 }).svg +
      [[770, 470, 16], [826, 420, 24]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" stroke="${INK}" stroke-width="7"/>`).join('') +
      `<path d="M 930 400 Q 840 330 920 240 Q 900 110 1060 100 Q 1160 20 1300 66 Q 1420 10 1530 66 Q 1690 40 1740 150 Q 1860 220 1790 320 Q 1770 430 1610 410 Q 1500 460 1390 418 Q 1260 460 1150 412 Q 1010 450 930 400 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="9"/>` +
      `<path d="M 960 350 H 1760 Q 1750 392 1610 382 Q 1500 424 1390 390 Q 1260 424 1150 384 Q 1020 410 960 370 Z" fill="${SAND.noon}"/><path d="M 1540 384 Q 1580 330 1590 236 q 24 -14 48 0 t 48 0 t 48 0 t 40 0 Q 1786 330 1740 366 Q 1650 408 1540 384 Z" fill="${WATER.noon}"/>` + line('M 1590 236 q 24 -14 48 0 t 48 0 t 48 0 t 40 0', 6) + wave(1680, 282, 1) + wave(1690, 352, 0.9) +
      `<path d="M 1650 290 H 1490 V 250 L 1400 316 L 1490 382 V 342 H 1650 Z" fill="${WATER.noon}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + boat({ x: 1175, y: 358, k: 0.6 }) +
      S.shadow(1430, 678, 300) + boat(small);
  };
  // 7 分格: down, up, and a long, long ditch
  pic[7] = () => {
    const bit = (h0, o, pose, hole) => S.land('noon', 330, { sunAt: null, hills: 0.7, near: false }) + `<rect y="296" width="700" height="160" fill="${SAND.noon}"/>` + `<g transform="translate(-200 0)">${drySoil(450, 260)}</g>` + hole + S.digger(o, pose).svg;
    const o = { cx: 215, base: 446, w: 450 };
    return S.panels([
      () => S.puff(0, 0, 0) + bit(0, o, { elbow: [486, 176], wrist: [516, 330], rot: 30 }, `<path d="M 340 450 Q 360 540 430 536 Q 500 520 530 450 Z" fill="#A9803F"/>` + line('M -10 450 H 340 Q 360 540 430 536 Q 500 520 530 450', 8)) + S.sfx('嘿！', 380, 170, 120, -6),
      () => bit(0, o, { elbow: [450, 40], wrist: [560, 90], rot: 62, load: 'dirt' }, `<path d="M 250 450 Q 280 600 400 596 Q 500 580 530 450 Z" fill="#A9803F"/>` + line('M -10 450 H 250 Q 280 600 400 596 Q 500 580 530 450', 8) + `<rect x="0" y="446" width="330" height="1" fill="none"/>`) + S.sfx('哟！', 150, 170, 120, 6),
      (w, h) => {
        const d = 'M 210 330 Q 330 470 420 420 T 610 520';
        return `<g transform="translate(-300 0)">${S.land('noon', 150, { sunAt: null, hills: 0.4, near: false })}</g>` + `<rect y="116" width="900" height="600" fill="${SAND.noon}"/><path d="M 600 116 Q 760 200 690 330 T 700 700 H 900 V 116 Z" fill="${WATER.noon}"/>` + line('M 600 116 Q 760 200 690 330 T 700 700', 20, WET.noon) + line('M 600 116 Q 760 200 690 330 T 700 700', 7, '#FFFFFF') +
          S.ditch(d, false, 40) + boat({ x: 170, y: 340, k: 0.46, truck: {} }) + S.dirt(250, 560, 0.5) + S.dirt(410, 596, 0.6) + A('wajueji', { cx: 470, base: 370, w: 330 }) + dots([[90, 480], [160, 590], [560, 610]]);
      }
    ], { widths: [1, 1, 1.5] });
  };
  // 8 here comes the water
  pic[8] = () => {
    const g = 330, b = { x: 560, y: 610, k: 1.25, rot: -9, truck: { expr: 'surprised' } };
    return beach('noon', g, null, { sunAt: [1060, 80], r: 46, hills: 0.7, far: willow(80, g - 26, 0.8) + bridge(1750, g - 26, 0.6) }) + S.puff(1560, 90, 0.8) +
      `<path d="M 60 720 Q 90 420 240 ${g + 50} H 1940 V 720 Z" fill="${WET.noon}"/>` + line(`M 60 720 Q 90 420 240 ${g + 50} H 1940`, 8) + dots([[1150, 420], [1350, 440], [1700, 420], [1840, 450]], '#B98D45') +
      A('wajueji', { cx: 1440, base: g + 46, w: 560, flip: true }) +
      boat(b) +
      `<path d="M 1940 470 Q 1700 440 1500 476 T 1130 440 Q 1010 400 950 460 Q 1010 456 1010 510 Q 960 560 850 580 Q 560 604 94 574 L 60 720 H 1940 Z" fill="${WATER.noon}" fill-opacity=".9" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      line('M 1070 470 Q 1090 540 1010 590 M 1200 500 Q 1400 540 1560 510 T 1880 520 M 1160 580 Q 1400 620 1800 590', 10, '#FFFFFF', 'opacity=".85"') +
      [[930, 400, 1.8, -20], [1010, 350, 1.5, 10], [880, 470, 1.3, -40]].map(([x, y, s, r]) => S.drop(x, y, s, r)).join('') +
      line('M 96 330 q -40 60 -20 130 M 1040 250 q 34 40 30 90', 9) + S.sfx('哗啦啦！', 1420, 660, 130, -3);
  };
  // 9 水面上下: water under the boat at last
  pic[9] = () => {
    const y = 455, b = { x: 1130, y: 530, k: 1.5, rot: -4, truck: {} }, p = bell(b);
    return S.land('noon', 380, { sunAt: null, hills: 0.7, near: false }) + rays(1130, 300, 120, 2000, 22, '#FFE27A', 0.65) + bridge(1770, 354, 0.6) +
      `<rect y="346" width="1920" height="370" fill="${WATER.noon}"/>` + wave(1780, 400, 1.2) + `<path d="M 300 670 Q 700 650 1100 676 T 1940 670 V 720 H 300 Z" fill="${WET.noon}"/>` +
      boat(b) + front(300, 1940, y, 'noon', 0).replace(/<path[^>]*opacity="0"\/>/, '') + `<path d="M 300 ${y} H 1940 V 720 H 300 Z" fill="${DEEP}" opacity=".5"/>` +
      `<path d="M -10 372 H 500 Q 470 560 400 720 H -10 Z" fill="${SAND.noon}" stroke="${INK}" stroke-width="8"/>` + dots([[80, 480], [240, 560], [360, 470], [150, 650]]) + A('wajueji', { cx: 245, base: 374, w: 460 }) +
      fish(620, 600, 1.2, '#F08A24') + fish(1500, 610, 1, '#F7B6C6', -1) + fish(1720, 530, 0.8, '#F2C230', -1) +
      [[890, 610, 9], [920, 580, 6], [1350, 600, 8], [1320, 640, 6]].map(([x, yy, r]) => `<circle cx="${x}" cy="${yy}" r="${r}" fill="#D4EEFB" stroke="#FFFFFF" stroke-width="4"/>`).join('') +
      ding(p, 1.4) + S.sfx('叮铃铃！', 952, 120, 80, -6) + S.sfx('叮铃铃！', 1530, 110, 104, 5);
  };
  // 10 too small for a big digger
  pic[10] = () => {
    const b = { x: 480, y: 660, k: 0.72, truck: {} }, d = S.digger({ cx: 1290, base: 500, w: 900, flip: true }, { elbow: [452, 74], wrist: [526, 176], rot: 20 });
    return S.land('noon', 300, { sunAt: null, hills: 0.8, near: false }) + S.puff(420, 90, 0.9) + S.puff(1780, 120, 0.8) + `<rect y="266" width="1920" height="200" fill="${S.TIMES.noon.near}"/>` + willow(120, 300, 0.9) + bridge(560, 300, 0.7) + willow(1830, 310, 1) +
      `<path d="M -10 420 Q 500 390 1000 400 T 1940 390 V 560 H -10 Z" fill="${SAND.noon}"/><path d="M -10 512 Q 400 490 960 524 T 1940 520 V 720 H -10 Z" fill="${WATER.noon}"/>` + line('M -10 512 Q 400 490 960 524 T 1940 520', 9) + dots([[120, 460], [420, 450], [1720, 460], [1840, 440]]) +
      S.shadow(1370, 502, 640) + d.svg + boat(b) + front(150, 830, 630, 'noon', 0.7) + [[940, 600], [1250, 660], [1560, 590], [1760, 670], [40, 600]].map(([x, y]) => wave(x, y, 1.4)).join('') + rope(bow(b), d.P(526, 176), 60) + S.heart(760, 220, 1.6);
  };
  // 11 远景: one on the land, one on the water
  pic[11] = () => {
    const b = { x: 640, y: 560, k: 0.58, truck: {} }, o = { cx: 1240, base: 366, w: 580 }, hook = { x: o.cx - 290 + 62 * 580 / 600, y: o.base - 105 * 580 / 600 };
    return S.land('noon', 230, { sunAt: [1500, 90], r: 48, hills: 0.6, near: false }) + S.puff(420, 70, 0.8) + `<rect y="196" width="1920" height="200" fill="${S.TIMES.noon.near}"/>` + willow(160, 270, 0.9) + willow(520, 250, 0.7) + S.farHouse(780, 236, 0.7) + willow(1760, 280, 1) + S.farHouse(1600, 230, 0.6, { roof: '#5E8FC0' }) +
      `<path d="M -10 330 Q 500 300 1000 338 T 1940 330 V 410 Q 1400 440 960 412 T -10 420 Z" fill="${SAND.noon}"/><path d="M -10 416 Q 500 380 960 410 T 1940 402 V 720 H -10 Z" fill="${WATER.noon}"/>` + line('M -10 416 Q 500 380 960 410 T 1940 402', 9) +
      S.shadow(1170, 368, 400) + A('wajueji', o) + rope(bow(b), hook, 24) + boat(b) + front(390, 890, 534, 'noon', 0.7) +
      line('M 380 560 q -60 14 -120 0 M 360 600 q -80 18 -170 0', 7, '#FFFFFF') + [[1040, 500], [1300, 600], [1560, 480], [1720, 620], [120, 500], [760, 650]].map(([x, y]) => wave(x, y, 1.3)).join('') +
      [[1780, 712, 1.2], [1850, 716, 1.5]].map(([x, y, s]) => at(x, y, s, line('M 0 0 Q -4 -70 6 -120 M 0 0 Q 22 -50 42 -80 M 0 0 Q -24 -40 -40 -66', 10, '#4E9A3A'))).join('');
  };
  // 12 傍晚: three ducklings behind the boat
  pic[12] = () => {
    const b = { x: 1150, y: 640, k: 1.12, rot: -2, truck: {} }, o = { cx: 1740, base: 336, w: 430 }, hook = { x: o.cx - 215 + 62 * 430 / 600, y: o.base - 105 * 430 / 600 };
    return S.land('dusk', 330, { sunAt: [1290, 210], r: 92, hills: 0.7, near: false }) + S.puff(300, 90, 1, 'dusk') + bridge(420, 302, 0.9, '#8E6F80', '#7A5D70') + willow(80, 304, 0.9, 'dusk') + willow(760, 304, 0.8, 'dusk') +
      `<path d="M 1420 350 Q 1500 304 1940 300 V 380 H 1420 Z" fill="${SAND.dusk}"/><rect y="326" width="1920" height="390" fill="${WATER.dusk}"/><path d="M 1400 326 H 1940 V 372 Q 1600 384 1400 326 Z" fill="${SAND.dusk}"/>` + line('M -10 326 H 1400 Q 1600 384 1930 372', 6, '#5A5078') +
      [[1290, 350, 180], [1290, 384, 120], [1300, 418, 150]].map(([x, y, w]) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="12" rx="6" fill="#FFC98A" opacity=".8"/>`).join('') +
      A('wajueji', o) + rope(bow(b), hook, 10) + boat(b) + front(740, 1560, 592, 'dusk', 0.7) +
      duck(600, 590, 1.3, { open: true }) + duck(350, 610, 1.15) + duck(130, 590, 1, { open: true }) +
      [[600, 630, 105], [350, 645, 95], [130, 622, 85]].map(([x, y, r]) => line(`M ${x - r} ${y} Q ${x} ${y + 18} ${x + r} ${y}`, 7, '#FFFFFF', 'opacity=".8"')).join('') + wave(1000, 670, 1.5) + wave(1500, 676, 1.5) +
      S.sfx('嘎嘎嘎！', 300, 412, 112, -5);
  };
  // 13 晚安: the moon has the same shape as the boat
  pic[13] = () => {
    const quiet = (svg) => svg.replace(/<text[^>]*>z z<\/text>/g, '');
    const b = { x: 1220, y: 640, k: 0.95, rot: 0, truck: { expr: 'sleepy' } };
    return S.land('night', 400, { sunAt: null, hills: 0.7, near: false }) + bridge(1780, 372, 0.8, '#45557A', '#3A4869') + willow(760, 374, 0.9, 'night') +
      `<circle cx="1230" cy="140" r="330" fill="#FFF1B8" opacity=".05"/><circle cx="1230" cy="140" r="250" fill="#FFF1B8" opacity=".06"/>` + at(1240, 206, 0.66, `<path d="${MOON}" fill="#FFF1B8"/>`, -8) +
      `<rect y="366" width="1920" height="350" fill="${WATER.night}"/>` + [[1240, 400, 200], [1660, 470, 90], [960, 500, 80], [1730, 610, 110]].map(([x, y, w]) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="9" rx="4" fill="#FFF1B8" opacity=".5"/>`).join('') +
      quiet(boat(b)) + front(860, 1940, 602, 'night', 0.7) + [1615, 1735, 1855].map((x, i) => duck(x, 632 + (i % 2) * 24, 0.55, { sleep: true })).join('') +
      `<path d="M -10 500 H 700 Q 820 510 850 600 Q 870 670 930 712 H -10 Z" fill="${SAND.night}" stroke="${INK}" stroke-width="8"/>` + S.shadow(330, 640, 560) + `<path d="M 760 545 V 462" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M 760 545 V 462" stroke="${WOOD_D}" stroke-width="13" stroke-linecap="round"/>` + rope({ x: 760, y: 486 }, onBoat(b, -306, -176), 40) + quiet(S.digger({ cx: 390, base: 638, w: 740, expr: 'sleepy' }, { elbow: [430, 96], wrist: [478, 226], rot: 0 }).svg) +
      [[520, 320, 44], [560, 274, 58], [1396, 410, 38], [1436, 366, 50]].map(([x, y, f]) => `<text x="${x}" y="${y}" font-family="'Noto Sans SC',sans-serif" font-weight="900" font-size="${f}" fill="#FFF1C4">z</text>`).join('');
  };

  const book = {
    title: '小船开啦', word: '船', cars: ['wajueji', 'kache'],
    sub: '{挖}和{卡}的故事　新字：船',
    cover: {
      label: '{卡:车}坐在弯弯的小船里，在河上开。{挖:车}在岸边高高地举起铲斗。',
      scene: pic[0](),
      note: '陪读提示：指一指：谁在船上？谁在岸上？'
    },
    pages: [
      { lines: ['河边有一条船，', '小小的，弯弯的。'], label: '近看：沙滩上有一条弯弯的小木船，插着一面小旗。{挖:车}在左边看，{卡:车}在右边看。', scene: pic[1](), note: '用手指沿着船边画一画：弯弯的，像什么？' },
      { lines: ['{卡}开上船，', '叮铃铃，开船啦！'], label: '从高处看河边：{卡:车}从木板开到了小船上，{挖:车}在旁边看。河在右边。', scene: pic[2](), note: '看一看：船在水里，还是在沙子上？' },
      { lines: ['咦？船不动。', '一点儿也不动。'], label: '近看：{卡:车}坐在船里，很惊讶。船停在沙子上。', scene: pic[3](), note: '猜一猜：船为什么不动？' },
      { lines: ['{挖}用力推船，', '嘿哟！船还是不动。'], label: '{挖:车}用铲斗用力推船尾，累得出汗。{卡:车}在船里很担心。', scene: pic[4](), note: '一起用力推：嘿哟！嘿哟！' },
      { lines: ['{挖}低头一看：', '船下面没有水！'], label: '从侧面看地下：船下面全是干干的沙子，水在右边很远的地方。', scene: pic[5](), note: '水在哪里？指一指！' },
      { lines: ['{挖}说：“我有办法！', '让水来找船。”'], label: '{挖:车}高高地举起铲斗，想到一个办法：让河水流到船那里。', scene: pic[6](), note: '挖掘机想到了什么办法？看看大泡泡。' },
      { lines: ['挖呀挖，挖呀挖，', '挖出一条长长的沟。'], label: '三格：{挖:车}把铲斗挖进沙子里；挖起一斗沙；一条长长的沟，从船那里弯弯地伸向河边。', scene: pic[7](), note: '用手指从船开始，沿着沟走到河边。' },
      { lines: ['哗啦啦，水来了！', '船摇一摇。'], label: '河水哗啦啦地冲进沟里，冲到船下面。船摇了一下，{卡:车}很惊讶。', scene: pic[8](), note: '学一学水的声音：哗啦啦！也摇一摇身体。' },
      { lines: ['船漂起来了！', '叮铃铃！叮铃铃！'], label: '水面上和水面下：船漂在水上，下面有小鱼。{卡:车}开心地摇铃铛，{挖:车}在岸上笑。', scene: pic[9](), note: '船下面现在有什么？数一数小鱼。（三条）' },
      { lines: ['船太小，{挖}坐不下。', '“没关系，我拉着船走！”'], label: '{挖:车}很大，小船很小。{挖}用铲斗拉着船的绳子。', scene: pic[10](), note: '谁大？谁小？绳子在哪里？' },
      { lines: ['{挖}在岸上走，', '船在水里走。'], label: '远远地看：{挖:车}在岸上往前开，用绳子拉着水里的小船，{卡:车}坐在船上。', scene: pic[11](), note: '谁在岸上？谁在水里？去水边玩，要和大人一起。' },
      { lines: ['嘎嘎嘎！小鸭子来了，', '跟着船一起走。'], label: '傍晚，太阳快下山了。三只小鸭子跟在船后面，{挖:车}在前面拉着船。', scene: pic[12](), note: '有几只小鸭子？（三只）学一学：嘎嘎嘎！' },
      { lines: ['天黑了，月亮弯弯的，', '像一条小船。'], label: '晚上，弯弯的月亮和小船一样的形状。{卡:车}在船里睡着了，{挖:车}在岸上睡着了，三只小鸭子也睡着了。', scene: pic[13](), note: '比一比：月亮和船，哪里一样？' }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“船”？',
      note: '答案：正文里一共 15 个“船”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">${boat({ x: 310, y: 440, k: 0.86 })}<path d="M 10 412 q 38 -16 75 0 t 75 0 t 75 0 t 75 0 t 75 0 t 75 0 t 75 0 t 75 0 V 500 H 10 Z" fill="#7FC4EE" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></svg>`
    }
  };
  Book.define(Object.assign({ id: 'chuan' }, book));
})();

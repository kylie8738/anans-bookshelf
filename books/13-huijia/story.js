/* 《回家》 可定制书架 · 新词：回家  (故事: docs/十个新故事.md 第 8 个)
   用到的车：挖掘机、小卡车、火车、警车、校车
   {校}、{挖}、{卡}，最后{火+警:称}。{卡}追蝴蝶走丢，{挖}在雾里听铃声找到{卡}。
   地图：公园在左边（西），家在右边的小山上；一路往右走。时间：五点前 → 起雾 → 傍晚 → 晚上。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320';

  let n = 0;
  const id = (p) => 'hj' + p + (++n);
  const many = (list, f) => list.map(a => f(...a)).join('');

  // ---------- park ----------
  // the big park clock, five o'clock
  const clock = (x, cy, r, base) => {
    const t = (150 - 90) * Math.PI / 180;
    return `<rect x="${x - r * 0.12}" y="${cy}" width="${r * 0.24}" height="${base - cy}" fill="#6E6964" stroke="${INK}" stroke-width="8"/>` +
      `<circle cx="${x}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="${INK}" stroke-width="${r * 0.13}"/><circle cx="${x}" cy="${cy}" r="${r}" fill="none" stroke="#F2C230" stroke-width="${r * 0.05}"/>` +
      Array.from({ length: 12 }, (_, i) => {
        const h = i + 1, u = (h * 30 - 90) * Math.PI / 180;
        return `<text x="${x + Math.cos(u) * r * 0.74}" y="${cy + Math.sin(u) * r * 0.74 + r * 0.075}" text-anchor="middle" font-family="'Noto Sans SC',sans-serif" font-weight="900" font-size="${r * (h === 5 ? 0.3 : 0.2)}" fill="${h === 5 ? '#E0352B' : INK}">${h}</text>`;
      }).join('') +
      `<path d="M ${x} ${cy} V ${cy - r * 0.56}" stroke="${INK}" stroke-width="${r * 0.08}" stroke-linecap="round"/>` +
      `<path d="M ${x} ${cy} L ${x + Math.cos(t) * r * 0.44} ${cy + Math.sin(t) * r * 0.44}" stroke="#E0352B" stroke-width="${r * 0.11}" stroke-linecap="round"/><circle cx="${x}" cy="${cy}" r="${r * 0.08}" fill="${INK}"/>`;
  };
  const slide = (x, base, s = 1) => `<g transform="translate(${x} ${base}) scale(${s})" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">` +
    `<path d="M 96 0 V -190 M 146 0 V -190 M 96 -50 H 146 M 96 -95 H 146 M 96 -140 H 146" fill="none" stroke-width="10"/>` +
    `<path d="M 160 -190 H 80 Q -30 -170 -80 -40 Q -92 -8 -140 -8 V 8 Q -76 10 -56 -34 Q -10 -140 88 -160 H 160 Z" fill="#F08A24"/><path d="M 76 -190 V -236 H 164 V -190" fill="none" stroke-width="9"/></g>`;
  const swing = (x, base, s = 1) => `<g transform="translate(${x} ${base}) scale(${s})" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round">` +
    `<path d="M -150 0 L -110 -230 L -70 0 M 70 0 L 110 -230 L 150 0 M -110 -230 H 110"/><path d="M -50 -230 L -66 -60 M 0 -230 L -10 -60 M 20 -230 L 34 -62 M 66 -230 L 86 -62" stroke-width="5"/>` +
    `<path d="M -76 -58 H 0 M 26 -60 H 96" stroke="${INK}" stroke-width="20"/><path d="M -76 -58 H 0 M 26 -60 H 96" stroke="#DD3B26" stroke-width="9"/></g>`;
  // a butterfly; (x, y) = its body
  const butterfly = (x, y, s = 1, rot = -10) =>
    `<g transform="rotate(${rot} ${x} ${y})">` +
    [-1, 1].map(d =>
      `<ellipse cx="${x + d * 30 * s}" cy="${y - 20 * s}" rx="${30 * s}" ry="${24 * s}" fill="#F2B630" stroke="${INK}" stroke-width="5" transform="rotate(${d * 25} ${x + d * 30 * s} ${y - 20 * s})"/>` +
      `<ellipse cx="${x + d * 22 * s}" cy="${y + 16 * s}" rx="${20 * s}" ry="${16 * s}" fill="#B57EDC" stroke="${INK}" stroke-width="5"/>` +
      `<circle cx="${x + d * 32 * s}" cy="${y - 22 * s}" r="${7 * s}" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M ${x} ${y - 24 * s} q ${d * 6 * s} ${-20 * s} ${d * 18 * s} ${-26 * s}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`).join('') +
    `<ellipse cx="${x}" cy="${y}" rx="${8 * s}" ry="${28 * s}" fill="${INK}"/></g>`;
  // the way the butterfly flew
  const flight = (d) => `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 20"/>`;

  // ---------- fog ----------
  const wash = (cs) => { const g = id('w'); return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">${cs.map((c, i) => `<stop offset="${i / (cs.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="1920" height="700" fill="url(#${g})"/>`; };
  const glow = (x, y, r, c, o = 1) => { const g = id('g'); return `<defs><radialGradient id="${g}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset=".45" stop-color="${c}" stop-opacity="${o * 0.6}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})"/>`; };
  // a soft bank of fog: thick at the top edge, melting away downwards
  const puffy = (y, h, o = 0.8, c = '#FFFFFF', shift = 0) => {
    const g = id('m'); let d = `M ${-200 + shift} ${y}`;
    for (let x = -200 + shift, i = 0; x < 1960; x += 240, i++) d += ` q ${60 + i % 2 * 30} ${-46 - i % 3 * 16} 120 -12 q 60 -30 120 12`;
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset=".5" stop-color="${c}" stop-opacity="${o * 0.7}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><path d="${d} V ${y + h} H -200 Z" fill="url(#${g})"/>`;
  };
  // softer: no edge at all, only paler and paler
  const mist = (y, h, o = 0.8, c = '#FFFFFF', shift = 0) => {
    const g = id('s'), z = 40 + shift * 0.3;
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity="0"/><stop offset=".45" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><path d="M 0 ${y - 60} Q 480 ${y - 60 - z} 960 ${y - 60} T 1920 ${y - 60} V ${y + h + 30} Q 1440 ${y + h + 30 + z} 960 ${y + h + 30} T 0 ${y + h + 30} Z" fill="url(#${g})"/>`;
  };
  // trees seen through the fog: only a pale shape
  const ghost = (x, base, s, c) => `<g transform="translate(${x} ${base}) scale(${s})" fill="${c}"><path d="M -12 0 Q -4 -60 -8 -120 H 10 Q 6 -60 16 0 Z"/><circle cx="-48" cy="-140" r="56"/><circle cx="46" cy="-146" r="52"/><circle cx="0" cy="-200" r="64"/></g>`;
  // a bare old tree with long arms
  const claw = (x, base, s, c, flip = false) => `<g transform="translate(${x} ${base}) scale(${flip ? -s : s} ${s})" fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="M -46 10 Q -10 -120 -6 -260 Q -4 -340 30 -420 L 44 10 Z" fill="${c}" stroke-width="10"/><path d="M 10 -250 Q 110 -300 180 -270 M 14 -330 Q 90 -430 210 -400" stroke-width="26"/><path d="M 180 -270 q 50 10 70 50 M 180 -270 q 60 -30 100 -10 M 210 -400 q 60 10 90 50 M 210 -400 q 50 -40 100 -34 M 24 -400 Q -20 -480 -90 -500 M 28 -410 Q 50 -500 120 -540" stroke-width="13"/></g>`;
  const FOG = '#AEBFC6';

  // ---------- home ----------
  const WARM = '#FFE27A';
  const home = (x, base, s = 1, tall = 230) => {
    const T = -tall, win = (wx, wy) => `<rect x="${wx}" y="${wy}" width="84" height="74" rx="6" fill="${WARM}" stroke="${INK}" stroke-width="7"/><path d="M ${wx + 42} ${wy + 3} v 68 M ${wx + 3} ${wy + 37} h 78" stroke="${INK}" stroke-width="5"/>`;
    return glow(x, base + (T + 30) * s, 430 * s, '#FFD98A', 0.55) + `<g transform="translate(${x} ${base}) scale(${s})" stroke-linejoin="round">` +
      `<rect x="86" y="${T - 160}" width="44" height="110" fill="#B9603F" stroke="${INK}" stroke-width="8"/>` +
      `<rect x="-180" y="${T}" width="360" height="${tall}" fill="#FFF1D6" stroke="${INK}" stroke-width="9"/>` +
      `<path d="M -222 ${T + 6} L 0 ${T - 160} L 222 ${T + 6} Z" fill="#DD3B26" stroke="${INK}" stroke-width="9"/><circle cx="0" cy="${T - 56}" r="28" fill="${WARM}" stroke="${INK}" stroke-width="7"/>` +
      win(-148, T + 40) + win(64, T + 40) +
      `<path d="M -46 0 V -98 Q -46 -138 0 -138 Q 46 -138 46 -98 V 0 Z" fill="#B7793F" stroke="${INK}" stroke-width="8"/><circle cx="28" cy="-62" r="7" fill="${WARM}" stroke="${INK}" stroke-width="4"/></g>`;
  };
  // where {校}'s lamp is, also when she is on a slope
  const lampOf = (o) => { const l = S.at('xiaoche', o, [543, 255]), a = (o.rot || 0) * Math.PI / 180, dx = l.x - o.cx, dy = l.y - o.base; return { x: o.cx + dx * Math.cos(a) - dy * Math.sin(a), y: o.base + dx * Math.sin(a) + dy * Math.cos(a) }; };
  // {校}'s headlights
  const lights = (o, toX, top, bottom, op = 0.5, end = 0) => {
    const l = lampOf(o), g = id('l'), right = toX > l.x;
    return `<defs><linearGradient id="${g}" x1="${right ? 0 : 1}" y1="0" x2="${right ? 1 : 0}" y2="0"><stop offset="0" stop-color="#FFE98F" stop-opacity="${op + 0.35}"/><stop offset="1" stop-color="#FFF0B0" stop-opacity="${end}"/></linearGradient></defs>` +
      `<path d="M ${l.x} ${l.y - 14} L ${toX} ${top} L ${toX} ${bottom} L ${l.x} ${l.y + 14} Z" fill="url(#${g})"/>`;
  };
  const lampGlow = (o, r = 40) => { const l = lampOf(o); return glow(l.x, l.y, r, '#FFF3B0', 1); };

  const book = {
    id: 'huijia',
    title: '回家', word: '回家', cars: ['wajueji', 'kache', 'huoche', 'jingche', 'xiaoche'], sub: '{挖}和{校}的故事　新词：回家',
    cover: {
      label: '晚上，{校:车}开着大灯在前面，{挖:车}和{卡:车}跟在后面，排好队往小山上亮着灯的家里开。',
      scene: (() => {
        const hill = S.makeHill({ x0: -200, y0: 700, x1: 1330, y1: 420 }, S.TIMES.night.near), on = (cx, w, extra) => Object.assign({ cx, base: hill.y(cx) + 14, w, rot: hill.angle(cx) }, extra);
        const p = on(1050, 460);
        return S.land('night', 520, { sunAt: [330, 150], r: 70, near: false }) + many([[90, 1.2], [560, 0.9], [700, 1.2], [1180, 1]], (x, s) => S.farPine(x, 560, s, 'night')) +
          hill.draw() + `<path d="M 0 ${hill.y(0) + 34} L 1310 ${hill.y(1310) + 34} Q 1420 438 1640 446" fill="none" stroke="#5B6072" stroke-width="46"/>` + home(1640, 430, 0.95) +
          `<g transform="rotate(${hill.angle(1050)} ${p.cx} ${p.base})">` + lights(Object.assign({}, p, { rot: 0 }), 1440, 380, 480) + `</g>` +
          A('kache', on(250, 370)) + A('wajueji', on(660, 430)) + A('xiaoche', p) +
          S.flower(1430, 690, 0.8, { color: '#F2B630' }) + S.flower(1510, 695, 0.65);
      })(),
      note: '陪读提示：每次读到红色的“回家”，指一指这两个字，再指一指画面里亮着灯的家。'
    },
    pages: [
      {
        lines: ['{挖}和{卡}在公园玩，', '{校}说：“五点回家哦。”'],
        label: '公园里有秋千和滑梯，近处有一个大钟，钟指着五点。{校:车}对{挖}和{卡}说话，{挖}和{卡}看着{校}。',
        scene: S.land('noon', 420, { sunAt: [1240, 110], r: 56 }) + S.puff(760, 120, 0.9) + S.puff(1640, 90, 0.7) +
          many([[520, 1], [640, 1.3], [1420, 0.9], [1860, 1.4]], (x, s) => S.farTree(x, 402, s)) +
          `<path d="M 0 610 Q 700 560 1920 640 V 700 H 0 Z" fill="#E9DDB8"/>` +
          swing(1050, 440, 0.85) + slide(1610, 500, 1.15) +
          S.shadow(700, 612, 500) + S.shadow(1330, 622, 330) + S.shadow(1720, 612, 280) +
          A('xiaoche', { cx: 690, base: 612, w: 570 }) + A('wajueji', { cx: 1240, base: 624, w: 460, flip: true }) + A('kache', { cx: 1700, base: 612, w: 370, flip: true }) +
          clock(205, 235, 175, 720) + S.tuft(60, 690, 1.6) + S.tuft(330, 696, 1.6) + S.tuft(1860, 690, 1.4),
        note: '指一指公园的钟：五点了吗？'
      },
      {
        lines: ['{卡}追着一只蝴蝶，', '跑呀跑，跑远了。'],
        label: '三张小图：{卡:车}追着一只黄色的蝴蝶，越跑越远，越来越小。',
        scene: S.panels([
          (w) => S.land('noon', 500, { sunAt: null }) + S.puff(230, 110, 0.8) + S.farTree(70, 480, 1.7) +
            flight('M 40 250 Q 200 330 330 200 T 600 150') + S.shadow(330, 612, 440) + A('kache', { cx: 330, base: 610, w: 560 }) + S.motion(90, 440, 0, 3, 60) + butterfly(690, 130, 1.25),
          (w) => S.land('noon', 440, { sunAt: null, hills: 1.3 }) + S.puff(400, 90, 0.7) + S.farTree(500, 420, 1.2) + S.farTree(70, 425, 0.9) +
            `<path d="M -40 640 Q 200 540 600 470" fill="none" stroke="#E9DDB8" stroke-width="70"/>` +
            flight('M 10 330 Q 130 220 230 280 T 440 190') + A('kache', { cx: 285, base: 556, w: 310, rot: -11 }) + S.motion(120, 545, -11, 3, 50) + butterfly(470, 180, 0.9) +
            S.flower(490, 640, 0.9, { color: '#B57EDC' }) + S.flower(570, 650, 0.75),
          (w) => S.land('noon', 380, { sunAt: null }) + puffy(230, 150, 0.9) +
            `<path d="M 60 700 Q 40 560 260 500 T 330 350" fill="none" stroke="#E9DDB8" stroke-width="44" stroke-linecap="round"/><path d="M 0 700 Q 60 560 200 500 L 280 520 Q 170 580 190 700 Z" fill="#E9DDB8"/>` +
            many([[60, 1], [130, 0.7], [430, 0.8]], (x, s) => S.farTree(x, 372, s)) + S.farTree(40, 560, 1.5) + A('kache', { cx: 300, base: 372, w: 150 }) + butterfly(415, 262, 0.55) + flight('M 220 250 Q 290 300 380 268')
        ], { widths: [1.45, 1.1, 0.85] }),
        note: '蝴蝶在哪里？蝴蝶是什么颜色的？'
      },
      {
        lines: ['起雾了，白白的，', '{卡}找不到回家的路。'],
        label: '到处都是白白的雾，大树只看得见影子。小小的{卡:车}停在岔路口，不知道走哪条路。',
        scene: wash(['#D3DFE4', '#EDF3F4', '#F7F9F6']) + many([[230, 420, 1.5], [610, 410, 1.1], [1010, 400, 1.2], [1420, 415, 1.6], [1790, 420, 1.3]], (x, y, s) => ghost(x, y, s, '#D5E0E3')) + mist(300, 170, 0.8) +
          `<path d="M 0 480 Q 900 420 1920 480 V 700 H 0 Z" fill="#D3E3CB"/>` +
          `<path d="M 700 720 Q 800 590 560 530 Q 400 490 120 486 L 130 470 Q 480 468 700 520 Q 880 560 930 540 Q 960 500 952 462 L 974 462 Q 985 510 1030 545 Q 1130 550 1300 510 Q 1500 466 1760 464 L 1770 480 Q 1500 490 1330 545 Q 1130 610 1240 720 Z" fill="#EFE8D2"/>` +
          many([[70, 520, 2, 1], [1660, 540, 2.2, 1]], (x, y, s) => ghost(x, y, s, '#BCCDD0')) + mist(420, 130, 0.85, '#FFFFFF', 90) +
          S.shadow(930, 622, 330) + A('kache', { cx: 930, base: 620, w: 380, expr: 'worried' }) +
          `<g stroke="${INK}" stroke-width="7" stroke-linejoin="round"><rect x="1258" y="330" width="22" height="300" fill="#8A6244"/><path d="M 1140 348 L 1170 322 H 1300 V 376 H 1170 Z" fill="#F5EFE0"/><path d="M 1410 418 L 1380 392 H 1240 V 446 H 1380 Z" fill="#F5EFE0"/></g>` +
          S.sfx('?', 720, 330, 130, -10) + S.sfx('?', 1080, 250, 100, 10) + mist(658, 60, 0.95),
        note: '雾是什么颜色的？在雾里能看清吗？'
      },
      {
        lines: ['叮铃铃……叮铃铃……', '{卡}想回家。'],
        label: '浓浓的雾里，{卡}的脸很近，很难过，摇着铃铛。{卡}在想家里的小房子。',
        scene: (() => {
          const o = { cx: 620, base: 790, w: 1220, expr: 'sad' }, b = S.at('kache', o, 'bell');
          return wash(['#C3D0DA', '#E3EAEC', '#F2F4F1']) + ghost(1240, 700, 2.6, '#CEDADF') + ghost(1840, 720, 3, '#C2D0D7') + ghost(60, 620, 2, '#CEDADF') + mist(330, 260, 0.7) +
            A('kache', o) + S.shake(b.x, b.y, 62) +
            S.sfx('叮铃铃……', 400, 170, 110, -6) + S.sfx('叮铃铃……', 300, 330, 74, -4, '#6F7C86') +
            `<g fill="#FFFFFF" stroke="${INK}" stroke-width="7"><circle cx="1080" cy="430" r="18"/><circle cx="1160" cy="390" r="28"/><path d="M 1290 380 Q 1170 370 1190 270 Q 1150 170 1270 140 Q 1310 40 1430 70 Q 1530 10 1620 80 Q 1760 70 1770 180 Q 1850 270 1750 340 Q 1700 430 1590 395 Q 1490 450 1420 400 Q 1350 430 1290 380 Z"/></g>` +
            home(1480, 372, 0.72) + mist(712, 30, 0.8) + S.tuft(1630, 700, 1.8, '#7FA98C');
        })(),
        note: '{卡}在想什么？（家）'
      },
      {
        lines: ['{挖}听见铃声：', '“{卡}，我带你回家！”'],
        label: '{挖:车}在很近的地方，睁大眼睛听。很远很远的雾里传来“叮铃铃”。',
        scene: (() => {
          const d = S.digger({ cx: 470, base: 730, w: 1040, expr: 'surprised' }, { elbow: [430, 70], wrist: [530, 175], rot: 10 });
          return wash(['#C9D3E0', '#E9ECEB', '#F6F3EA']) + many([[1130, 470, 1], [1290, 460, 0.8], [1480, 470, 1.1], [1840, 480, 1.4]], (x, y, s) => ghost(x, y, s, '#D3DDE2')) + mist(330, 170, 0.8) +
            `<path d="M 0 560 Q 1100 470 1920 510 V 700 H 0 Z" fill="#CFDFC9"/>` + ghost(1760, 600, 1.9, FOG) +
            many([[0, 70], [1, 130], [2, 190]], (i, r) => `<path d="M ${1690 - r} ${270 - r * 0.55} Q ${1690 - r * 1.45} 300 ${1690 - r} ${330 + r * 0.55}" fill="none" stroke="#5E6C78" stroke-width="${11 - i * 2}" stroke-linecap="round" opacity="${0.9 - i * 0.2}"/>`) +
            S.sfx('叮铃铃', 1560, 160, 92, 5, '#5E6C78') + S.sfx('叮铃铃', 1210, 250, 60, -5, '#8495A1') + mist(500, 200, 0.85, '#FFFFFF', 60) +
            d.svg + many([[1180, 640, 1.7], [1330, 670, 1.4]], (x, y, s) => S.tuft(x, y, s, '#7FA98C'));
        })(),
        note: '铃声是谁的？'
      },
      {
        lines: ['雾里看不清，{挖}有点怕，', '可是他没有停下来。'],
        label: '灰灰的浓雾里，老树像伸着长长的手。小小的{挖:车}有点害怕，在冒汗，但还在往前开，后面留下长长的车印。',
        scene: (() => {
          const o = { cx: 830, base: 606, w: 430, expr: 'worried' };
          return wash(['#7C8BA3', '#A9B4C2', '#CBD0D2']) + glow(1560, 380, 420, '#FFF6DC', 0.75) + many([[330, 470, 1], [560, 455, 0.75], [1330, 455, 0.8]], (x, y, s) => claw(x, y, s, '#97A5B5', x > 900)) + mist(330, 200, 0.55, '#DDE4EA') +
            `<path d="M 0 560 Q 900 480 1920 540 V 700 H 0 Z" fill="#8FA592"/><path d="M -20 640 Q 400 610 760 612 M -20 672 Q 400 640 780 634" fill="none" stroke="#6E8274" stroke-width="13" stroke-dasharray="22 12"/>` +
            claw(150, 640, 1.35, '#5F6E82') + claw(1790, 660, 1.45, '#5F6E82', true) + mist(470, 130, 0.45, '#DDE4EA', 70) +
            S.shadow(760, 606, 240) + A('wajueji', o) + S.sweat(655, 372, 2.2) + S.sweat(880, 350, 2.6) + S.motion(600, 520, 0, 3, 90) +
            mist(636, 110, 0.7, '#E3E8EA');
        })(),
        note: '{挖}怕吗？停下来了吗？'
      },
      {
        lines: ['“{卡}，我在这里！', '我们一起回家！”'],
        label: '找到了！雾散开了一块，{挖}高高地举起手臂，和{卡}面对面，很近很近。{卡}又惊又喜。',
        scene: (() => {
          const d = S.digger({ cx: 520, base: 742, w: 1080, expr: 'happy' }, { elbow: [430, 34], wrist: [540, 6], rot: 150 });
          return wash(['#C4CEDD', '#E4E6E8', '#F3EBDC']) + ghost(60, 560, 2.2, '#C2CED8') + ghost(1860, 580, 2.4, '#C2CED8') + glow(900, 330, 900, '#FFE3A0', 1) +
            many([[-70], [-45], [-20], [5], [30], [55]], (a) => `<path d="M 900 400 L 830 -700 L 970 -700 Z" transform="rotate(${a} 900 400)" fill="#FFF6D2" opacity=".45"/>`) +
            `<path d="M -20 660 Q 960 600 1940 660 V 720 H -20 Z" fill="#A9CB8E"/>` +
            d.svg + A('kache', { cx: 1260, base: 742, w: 940, flip: true, expr: 'surprised' }) + S.sfx('!', 1330, 200, 150, 10);
        })(),
        note: '{挖}找到{卡}了吗？'
      },
      {
        lines: ['找到{卡}了！', '{挖}带着{卡:称}回家。'],
        label: '太阳快下山了。{挖}在前面，{卡}跟在后面，从雾里开上了小山坡。山下全是白白的雾，远处的小山上有家。',
        scene: (() => {
          const h = S.makeHill({ x0: 60, y0: 690, x1: 1220, y1: 480 }, '#8DBB63'), on = (cx, w) => ({ cx, base: h.y(cx) + 4, w, rot: h.angle(cx) });
          return wash(['#93A8CC', '#F6D3B4', '#FFE9BE']) + glow(1330, 270, 330, '#FFC46B', 0.9) + `<circle cx="1330" cy="270" r="66" fill="#FFB24F"/>` +
            `<path d="M 0 330 Q 200 210 430 320 T 900 330 T 1920 400 V 700 H 0 Z" fill="#A9B4CB"/><path d="M 1400 700 Q 1500 330 1720 300 Q 1860 290 1960 380 V 700 Z" fill="#94AE84"/>` +
            many([[1560, 372, 0.8], [1850, 330, 0.9]], (x, y, s) => S.farPine(x, y, s, 'dusk')) + glow(1720, 270, 110, '#FFE9A0', 1) + S.farHouse(1720, 306, 1.05, { lit: true }) +
            puffy(330, 200, 0.95, '#FFF6EA') + puffy(420, 260, 0.95, '#FFFDF6', 100) + S.farPine(250, 470, 1, 'dusk') + S.farPine(330, 480, 0.7, 'dusk') + puffy(450, 200, 0.9, '#FFFDF6', 30) +
            h.draw() + A('kache', on(560, 370)) + A('wajueji', on(1000, 440)) + S.heart(770, 330, 1.5) +
            puffy(610, 140, 0.95, '#FFFDF6', 50) + S.tuft(1500, 560, 1.4);
        })(),
        note: '谁在前面？谁跟在后面？'
      },
      {
        lines: ['嘀——{校}按喇叭：', '“回家啦，跟着我的灯！”'],
        label: '大大的{校:车}开着大灯来了，按着喇叭“嘀——”，一道长长的灯光照着小小的{挖}和{卡}。',
        scene: (() => {
          const p = { cx: 1440, base: 706, w: 1090, flip: true };
          return wash(['#6E6A9C', '#C99AA8', '#F3C9A2']) + many([[180, 450, 1.1], [520, 440, 0.8], [880, 450, 1.2], [1850, 470, 1.6]], (x, y, s) => ghost(x, y, s, '#AD8DA8')) + mist(300, 200, 0.45, '#F6E2DC') +
            `<path d="M 0 520 Q 900 480 1920 520 V 700 H 0 Z" fill="#76905C"/><path d="M 0 575 Q 900 560 1920 640 V 700 H 0 Z" fill="#A89A97"/>` +
            lights(p, -20, 200, 700, 0.6, 0.2) + S.shadow(255, 612, 260) + S.shadow(590, 620, 250) +
            A('kache', { cx: 255, base: 612, w: 350 }) + A('wajueji', { cx: 660, base: 622, w: 410 }) + A('xiaoche', p) + lampGlow(p, 110) +
            S.sfx('嘀——', 1110, 160, 140, -5);
        })(),
        note: '学一学喇叭声：“嘀——”'
      },
      {
        lines: ['一辆，两辆，三辆，', '大家排好队回家。'],
        label: '太阳下山，天空红红的。{卡}、{挖}、{校}排成一队过一座弯弯的石桥，头上是数字 1、2、3，{校}的大灯照着前面的路。',
        scene: (() => {
          const y = (x) => 456 + Math.pow((x - 960) / 960, 2) * 74, a = (x) => Math.atan(148 * (x - 960) / 960 / 960) * 180 / Math.PI;
          const on = (cx, w) => ({ cx, base: y(cx) + 3, w, rot: a(cx) }), p = on(1450, 560);
          const deck = `Q 960 382 1940 531`;
          return S.land('dusk', 470, { sunAt: [1130, 300], r: 170, near: false }) + S.puff(420, 90, 1, 'dusk') + many([[60, 1.4], [600, 0.9], [1880, 1.3]], (x, s) => S.farPine(x, 470, s, 'dusk')) +
            `<rect y="500" width="1920" height="200" fill="#C98A86"/><rect y="560" width="1920" height="140" fill="#8C6E92"/>` +
            many([[1130, 570, 330], [1100, 612, 240], [1150, 652, 170]], (x, yy, w) => `<rect x="${x - w / 2}" y="${yy}" width="${w}" height="13" rx="6" fill="#FFC98A"/>`) + many([[300, 640], [560, 610], [1560, 640]], (x, yy) => `<rect x="${x}" y="${yy}" width="120" height="9" rx="4" fill="#F0B09A" opacity=".7"/>`) +
            `<path d="M -20 531 ${deck} V 720 H 1770 Q 1760 556 1580 552 Q 1400 556 1390 720 H 1250 Q 1240 520 960 516 Q 680 520 670 720 H 530 Q 520 556 340 552 Q 160 556 150 720 H -20 Z" fill="#B7A79A" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
            `${many([[60, 600], [100, 660], [590, 610], [560, 575], [620, 640], [600, 690], [1300, 640], [1330, 590], [1420, 575], [1310, 690], [1830, 600], [1870, 650], [1800, 690]], (x, yy) => `<rect x="${x - 26}" y="${yy - 12}" width="52" height="22" rx="7" fill="#A39386"/>`)}<path d="M -20 531 ${deck}" fill="none" stroke="#D9CBBB" stroke-width="16" transform="translate(0 12)"/><path d="M -20 531 ${deck}" fill="none" stroke="${INK}" stroke-width="8"/>` +
            lights(Object.assign({}, p), 1940, 420, 560) + A('kache', on(330, 430)) + A('wajueji', on(880, 480)) + A('xiaoche', p) + lampGlow(p, 60) +
            S.numberTag(1, 330, 232, 54) + S.numberTag(2, 800, 134, 54) + S.numberTag(3, 1430, 152, 54);
        })(),
        note: '一起数：一辆、两辆、三辆。'
      },
      {
        lines: ['回家了！家里的灯亮着，', '{火+警:称}在等。'],
        label: '天黑了，大大的家窗户亮着灯。{火:全}和{警:全}在家门前等着，{校}、{挖}、{卡}从远处的小路上开回来了。',
        scene: (() => {
          const p = { cx: 740, base: 520, w: 330 };
          return S.land('night', 480, { sunAt: [270, 120], r: 58 }) + many([[60, 1.3], [420, 0.9], [980, 1.2], [1870, 1.6]], (x, s) => S.farPine(x, 462, s, 'night')) +
            `<path d="M -20 446 Q 500 470 980 548 L 1180 700 H 520 Q 500 580 -20 492 Z" fill="#5B6072"/><path d="M 1140 560 H 1920 V 700 H 980 Z" fill="#4E8257"/>` + glow(1450, 600, 560, '#FFD98A', 0.5) +
            home(1440, 580, 1.12, 330) + lights(p, 1000, 480, 590) +
            A('kache', { cx: 190, base: 474, w: 215 }) + A('wajueji', { cx: 470, base: 496, w: 275 }) + A('xiaoche', p) + lampGlow(p, 44) +
            S.shadow(1150, 668, 380) + S.shadow(1640, 668, 420) + A('jingche', { cx: 1150, base: 668, w: 430, flip: true }) + A('huoche', { cx: 1650, base: 668, w: 500, flip: true });
        })(),
        note: '指一指：亮着灯的窗户在哪里？{火+警:称}在哪里？'
      },
      {
        lines: ['{警:称}抱抱{卡}：', '“回家真好。”'],
        label: '在家里暖暖的灯光下，{警:全}和{卡}脸贴着脸抱抱，头上有爱心。{挖}在旁边开心地看着。',
        scene: (() => {
          const pane = (x, w) => `<rect x="${x}" y="70" width="${w}" height="330" rx="16" fill="#FFE9A0" stroke="${INK}" stroke-width="12"/><path d="M ${x + w / 2} 76 V 394 M ${x + 6} 230 H ${x + w - 6}" stroke="${INK}" stroke-width="9"/><rect x="${x - 26}" y="394" width="${w + 52}" height="30" rx="8" fill="#B7793F" stroke="${INK}" stroke-width="9"/>`;
          const bulbs = [[90, 62], [260, 96], [450, 74], [1360, 60], [1500, 96], [1690, 92], [1850, 56]];
          return wash(['#F0B878', '#F7D29A', '#F4C98C']) + glow(940, 260, 820, '#FFF3C4', 0.95) + pane(610, 640) +
            `<path d="M 0 40 Q 260 150 610 40 M 1250 40 Q 1580 150 1920 30" fill="none" stroke="${INK}" stroke-width="5"/>` + many(bulbs, (x, y) => glow(x, y + 16, 70, '#FFF6C8', 1) + `<ellipse cx="${x}" cy="${y + 16}" rx="15" ry="19" fill="#FFD34E" stroke="${INK}" stroke-width="5"/>`) +
            `<rect y="580" width="1920" height="130" fill="#B98255"/><path d="M 0 580 H 1920" stroke="${INK}" stroke-width="8"/>` + S.shadow(900, 676, 1240) + S.shadow(1745, 640, 300) +
            S.digger({ cx: 1660, base: 640, w: 560, flip: true }, { elbow: [412, 60], wrist: [452, -40], rot: 150 }).svg +
            A('jingche', { cx: 540, base: 680, w: 880 }) + A('kache', { cx: 1168, base: 680, w: 830, flip: true }) +
            S.heart(920, 220, 2.6) + S.heart(1050, 140, 1.5) + S.heart(790, 130, 1.4);
        })(),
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

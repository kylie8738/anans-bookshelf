/* 《一朵水云》 可定制书架 20 · 新字：云  (故事单: 故事单.md)
   用到的车：挖掘机、消防车
   天上的云像小狗、像球。球云帮{挖}挡太阳，风一吹，云飘走了，{挖}好热。{消}用水管往天上喷水，做了一朵“水云”。 */
(function () {
  const S = Scenes, T = S.TIMES;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320', WATER = '#7FC4EE', MIST = '#DDF1FC';
  // 地图：麦田和大风车。{挖}在左边，{消}从右边来；风从左往右吹；太阳在右边。早上 → 中午（好热）→ 傍晚。

  // ---------- wheat country (far things: no ink) ----------
  const WHEAT = { morning: ['#EED79A', '#E2C67F'], noon: ['#F3D26C', '#E4BC4E'], dusk: ['#D9A860', '#C28F4E'] };
  const windmill = (x, y, s = 1, a = 20, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M -34 0 L -22 -130 H 22 L 34 0 Z" fill="#FBF3E2"/><path d="M -26 -128 Q 0 -172 26 -128 Z" fill="#C8664E"/><rect x="-9" y="-36" width="18" height="36" fill="#8A6244"/><rect x="-7" y="-92" width="14" height="18" fill="#BFE0F0"/>` +
    (o.spin ? `<circle cx="0" cy="-134" r="112" fill="#FFFFFF" opacity=".35"/>` : '') +
    [0, 90, 180, 270].map(d => `<g transform="rotate(${a + d} 0 -134)"><path d="M 0 -134 V -246" stroke="#8A6244" stroke-width="6"/><path d="M 3 -240 H 26 V -160 H 3 Z" fill="#F2E3C6"/><path d="M 3 -213 H 26 M 3 -187 H 26" stroke="#B99A6E" stroke-width="3"/></g>`).join('') + '<circle cx="0" cy="-134" r="8" fill="#6B4A32"/></g>';
  const bale = (x, y, s = 1, t = 'noon') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="-52" width="66" height="54" rx="8" fill="${WHEAT[t][1]}"/><circle cx="-8" cy="-25" r="27" fill="${WHEAT[t][0]}"/><circle cx="-8" cy="-25" r="16" fill="none" stroke="${WHEAT[t][1]}" stroke-width="5"/></g>`;
  // sky, hills, golden fields and the grass in front, from the horizon g down
  function farm(t, g, { sunAt, r, grass = g + 40, hills = 0.8 } = {}) {
    const [a, b] = WHEAT[t];
    let rows = '';
    for (let i = 0; i < 13; i++) rows += `<path d="M ${i * 160 - 60} ${g + 60} Q ${i * 150 + 20} ${g - 10} ${i * 130 + 170} ${g - 42}" fill="none" stroke="${b}" stroke-width="7" opacity=".7"/>`;
    const id = 'wheat' + t + g;
    return S.land(t, g, { sunAt, r, hills, near: false }) + `<clipPath id="${id}"><path d="M 0 ${g - 20} Q 500 ${g - 60} 1000 ${g - 24} T 1920 ${g - 40} V 700 H 0 Z"/></clipPath><g clip-path="url(#${id})"><rect y="${g - 90}" width="1920" height="800" fill="${a}"/>${rows}</g>` +
      `<path d="M 0 ${grass} Q 480 ${grass - 26} 960 ${grass} T 1920 ${grass - 6} V 710 H 0 Z" fill="${T[t].near}"/>`;
  }
  // stalks of wheat in front; lean: how far the wind bends them
  const stalk = (x, y, s, lean, c) => { const ex = x + lean * s, ey = y - 110 * s + Math.abs(lean) * 0.35 * s, a = Math.atan2(lean, 110) * 180 / Math.PI * 1.4; return `<path d="M ${x} ${y} Q ${x} ${y - 60 * s} ${ex} ${ey}" fill="none" stroke="${c[1]}" stroke-width="${6 * s}" stroke-linecap="round"/><g transform="translate(${ex} ${ey}) rotate(${a}) scale(${s})" fill="${c[0]}"><ellipse cy="-26" rx="8" ry="14"/><ellipse cx="-9" cy="-6" rx="7" ry="13" transform="rotate(-24 -9 -6)"/><ellipse cx="9" cy="-6" rx="7" ry="13" transform="rotate(24 9 -6)"/></g>`; };
  const wheat = (x0, x1, y, s = 1, lean = 8, t = 'noon') => { let out = ''; for (let x = x0, i = 0; x < x1; x += 34 * s, i++) out += stalk(x, y + (i * 13) % 22, s * (0.85 + (i * 7 % 5) * 0.07), lean + (i % 3) * 4, [WHEAT[t][0], '#C79A3A']); return out; };
  // a curl of wind
  const gust = (x, y, s = 1, w = 11, c = '#FFFFFF') => `<path transform="translate(${x} ${y}) scale(${s})" d="M 0 0 C 120 -40 220 40 330 0 C 400 -28 380 -90 330 -82 C 292 -74 300 -36 334 -40 M 40 46 C 150 16 250 80 400 44" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const rays = (x, y, c, o, n = 14, len = 1900, turn = 0.1) => Array.from({ length: n }, (_, i) => { const a = i * Math.PI * 2 / n + turn, b = a + Math.PI / n; return `<path d="M ${x} ${y} L ${x + Math.cos(a) * len} ${y + Math.sin(a) * len} L ${x + Math.cos(b) * len} ${y + Math.sin(b) * len} Z" fill="${c}" opacity="${o}"/>`; }).join('');
  // put something (rays, a rainbow) in the sky, behind the hills of a farm()
  const behindHills = (farmland, content) => farmland.replace('<path', () => content + '<path');
  const rainbow = (x, y, r, o = 0.6) => ['#EE6A5E', '#F6A04D', '#F8D85A', '#7CC46A', '#5DA9E0', '#9A7FCB'].map((c, i) => `<circle cx="${x}" cy="${y}" r="${r - i * 17}" fill="none" stroke="${c}" stroke-width="18" opacity="${o}"/>`).join('');

  // ---------- clouds: they are characters here, so they keep an outline ----------
  // circles [x, y, r] with one ink line round the whole shape and a soft shadow underneath
  const puffs = (list, fill = '#FFFFFF', shade = '#D3E6F2', sw = 8) =>
    list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + sw}" fill="${INK}"/>`).join('') +
    list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${shade}"/>`).join('') +
    list.map(([x, y, r]) => `<circle cx="${x - r * 0.04}" cy="${y - r * 0.14}" r="${r * 0.87}" fill="${fill}"/>`).join('');
  // a cloud like a little dog (body, legs, head, ear, tail), facing right unless flip
  function dogCloud(x, y, s = 1, { flip = false, fill, shade } = {}) {
    const d = flip ? -1 : 1, P = (a, b) => [x + a * d * s, y + b * s], sw = Math.max(4, 7 * Math.sqrt(s));
    const parts = [[-75, 58, 24], [-28, 64, 24], [34, 64, 24], [80, 58, 24], [-138, -56, 17], [-118, -22, 22], [-60, 10, 50], [60, 10, 50], [0, 0, 58], [170, -40, 30], [122, -58, 50]].map(([a, b, r]) => [...P(a, b), r * s]);
    const [ex, ey] = P(140, -74), [nx, ny] = P(196, -46), [kx, ky] = P(100, -56), [mx, my] = P(172, -22);
    return puffs(parts, fill, shade, sw) +
      `<ellipse cx="${kx}" cy="${ky}" rx="${16 * s}" ry="${34 * s}" fill="${shade || '#D3E6F2'}" stroke="${INK}" stroke-width="${sw * 0.8}" transform="rotate(${12 * d} ${kx} ${ky})"/>` +
      `<circle cx="${ex}" cy="${ey}" r="${8 * s}" fill="${INK}"/><circle cx="${nx}" cy="${ny}" r="${10 * s}" fill="${INK}"/>` +
      `<path d="M ${mx - 16 * d * s} ${my - 4 * s} Q ${mx} ${my + 10 * s} ${mx + 14 * d * s} ${my - 6 * s}" fill="none" stroke="${INK}" stroke-width="${sw * 0.8}" stroke-linecap="round"/>`;
  }
  // a round cloud like a big ball: little puffs all round and ball seams
  function ballCloud(x, y, s = 1, { fill, shade } = {}) {
    const r = 82 * s, list = [], c = '#A9CFE6';
    for (let i = 0; i < 10; i++) { const t = i * Math.PI / 5; list.push([x + Math.cos(t) * r * 0.95, y + Math.sin(t) * r * 0.95, 22 * s]); }
    return puffs([...list, [x, y, r]], fill, shade, Math.max(4, 7 * Math.sqrt(s))) +
      `<path d="M ${x - r * 0.9} ${y - r * 0.1} Q ${x} ${y - r * 0.6} ${x + r * 0.9} ${y - r * 0.1} M ${x - r * 0.8} ${y + r * 0.35} Q ${x} ${y - r * 0.05} ${x + r * 0.8} ${y + r * 0.35} M ${x + r * 0.1} ${y - r * 0.95} Q ${x - r * 0.45} ${y} ${x + r * 0.1} ${y + r * 0.95}" fill="none" stroke="${c}" stroke-width="${9 * s}" stroke-linecap="round"/>`;
  }
  const DUSK = { fill: '#FFE9DC', shade: '#EDB7AE' };
  // the "water cloud": pale blue. rain = its drops reach down to this y
  function waterCloud(x, y, s = 1, { rain = 0, skip = () => false, n = 9 } = {}) {
    const list = [[-110, 14, 46], [140, 20, 40], [40, 26, 50], [-40, 30, 46], [-50, -12, 62], [90, -4, 56], [20, -26, 66]].map(([a, b, r]) => [x + a * s, y + b * s, r * s]);
    let drops = '';
    if (rain) for (let i = 0; i < n; i++) { const dx = x + (-140 + i * 290 / (n - 1)) * s, dy = y + 96 * s + ((i * 53) % 4) * (rain - y - 96 * s) / 4; if (!skip(dx, dy)) drops += S.drop(dx, dy, 0.9 * Math.sqrt(s) + 0.2); }
    return drops + puffs(list, MIST, '#A8D8F2', Math.max(4, 7 * Math.sqrt(s))) +
      [[-58, -26], [32, -44], [104, -18]].map(([a, b]) => `<path d="M ${x + (a - 18) * s} ${y + b * s} q ${18 * s} ${-12 * s} ${36 * s} 0" fill="none" stroke="#FFFFFF" stroke-width="${7 * s}" stroke-linecap="round"/>`).join('');
  }

  // ---------- {消}'s water ----------
  // {消} with the ladder up: a red hose runs up to a brass nozzle; tip = where the water starts
  function hoseCar(o, angle, len) {
    const tip = S.at('xiaofangche', o, Cars.ladderTip(angle, len)), foot = S.at('xiaofangche', o, [178, 134]), k = o.w / 640;
    return { tip, svg: A('xiaofangche', Object.assign({ ladder: angle, ladderLen: len }, o)) +
      `<path d="M ${foot.x} ${foot.y} L ${tip.x} ${tip.y}" stroke="${INK}" stroke-width="${24 * k}" stroke-linecap="round"/><path d="M ${foot.x} ${foot.y} L ${tip.x} ${tip.y}" stroke="#DD3B26" stroke-width="${12 * k}" stroke-linecap="round"/><circle cx="${tip.x}" cy="${tip.y}" r="${17 * k}" fill="#F2B630" stroke="${INK}" stroke-width="${6 * k}"/>` };
  }
  // a jet of water from p to q, bending through c
  const jet = (p, c, q, w = 26) => { const d = `M ${p.x} ${p.y} Q ${c[0]} ${c[1]} ${q[0]} ${q[1]}`; return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 14}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${WATER}" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${w * 0.25}" stroke-linecap="round" stroke-dasharray="26 44"/>`; };
  const drops = (list) => list.map(a => S.drop(...a)).join('');
  // {挖}'s eyes closed, happy (over the open eyes, in {挖}'s own canvas; no "z z")
  const happyClosed = [252, 312].map(ex => `<circle cx="${ex}" cy="214" r="16" fill="#F3EEE2" stroke="${INK}" stroke-width="6"/><path d="M ${ex - 11} 218 Q ${ex} 204 ${ex + 11} 218" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`).join('');
  const pool = (cx, y, rx, ry = rx * 0.13) => `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}" fill="${WATER}" stroke="${INK}" stroke-width="7"/><path d="M ${cx - rx * 0.5} ${y} q 18 -10 36 0 t 36 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`;
  const shade = (cx, y, rx, ry = 40, o = 0.32) => `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}" fill="#1F5A4A" opacity="${o}"/>`;

  const book = {
    title: '一朵水云', word: '云', cars: ['wajueji', 'xiaofangche'],
    sub: '{挖}和{消}的故事　新字：云',
    cover: {
      label: '麦田边，{消:车}举起水管往天上喷水，喷出一朵大大的淡蓝色水云，水珠落在{挖:车}身上，后面有一道彩虹。天上还有一朵像小狗的云和一朵像球的云。',
      scene: (() => {
        const h = hoseCar({ cx: 1480, base: 664, w: 660, flip: true }, 42, 300);
        return behindHills(farm('noon', 540, { sunAt: null, grass: 590 }), rainbow(900, 760, 700, 0.6)) + windmill(1810, 540, 0.9, 25) + dogCloud(230, 150, 0.95) + ballCloud(1700, 140, 0.8) + shade(620, 668, 430) + h.svg + jet(h.tip, [1230, 40], [980, 190]) +
          waterCloud(690, 175, 1.75, { rain: 560 }) + A('wajueji', { cx: 660, base: 664, w: 560 }) + wheat(-10, 180, 720, 1.2);
      })(),
      note: '陪读提示：指一指天上的云：哪一朵像小狗？哪一朵像球？'
    },
    pages: [
      { // 1 远景：天好大
        lines: ['天上有一朵云，', '像一只小狗。'],
        label: '早上，大大的天空里有一朵大白云，有头、有耳朵、有四条腿和小尾巴，像一只小狗。小小的{挖:车}在麦田边抬头看。',
        scene: farm('morning', 590, { sunAt: [230, 150], grass: 640 }) + windmill(1720, 580, 0.95, 10) + bale(1500, 612, 0.8, 'morning') + bale(1390, 622, 0.6, 'morning') + dogCloud(1010, 270, 2.15) + S.shadow(330, 662, 220) +
          A('wajueji', { cx: 380, base: 660, w: 350 }),
        note: '指一指：小狗云的耳朵在哪里？尾巴在哪里？'
      },
      { // 2 从云上面往下看
        lines: ['又来一朵云，', '像一个大球。'],
        label: '从高高的天上往下看：小狗云后面又飘来一朵圆圆的大云，像一个大球。下面是一块一块的田，{挖:车}好小好小，在看它们。',
        scene: (() => {
          const f = [['M -10 90 L 520 90 L 380 330 L -10 360 Z', '#A9D27E'], ['M 520 90 L 1050 90 L 1040 320 L 380 330 Z', '#EBD08A'], ['M 1050 90 L 1500 90 L 1700 300 L 1040 320 Z', '#92C76C'], ['M 1500 90 L 1930 90 V 290 L 1700 300 Z', '#E2C67F'], ['M -10 360 L 380 330 L 160 710 H -10 Z', '#EED79A'], ['M 380 330 L 1040 320 L 1020 710 H 160 Z', '#8CC46B'], ['M 1040 320 L 1700 300 L 1930 560 V 710 H 1020 Z', '#EED79A'], ['M 1700 300 L 1930 290 V 560 Z', '#7DB75E']];
          let rows = ''; for (let i = 0; i < 9; i++) rows += `<path d="M ${560 + i * 56} 100 L ${430 + i * 70} 316" stroke="#D9BC72" stroke-width="6"/><path d="M ${1090 + i * 70} 330 L ${1090 + i * 110} 700" stroke="#DDBF78" stroke-width="8"/>`;
          return S.land('morning', 90, { sunAt: null, hills: 0.35 }) + f.map(([d, c]) => `<path d="${d}" fill="${c}"/>`).join('') + rows + `<path d="M 380 330 L 160 710 M 1040 320 L 1020 710 M -10 360 L 1700 300 L 1930 290 M 520 90 L 380 330 M 1050 90 L 1040 320" fill="none" stroke="#F7EBCB" stroke-width="20"/>` +
            windmill(1810, 292, 0.7, 30) + S.farTree(110, 330, 0.7, 'morning') + S.farTree(180, 320, 0.55, 'morning') + shade(620, 560, 250, 50, 0.2) + shade(1520, 470, 190, 36, 0.2) +
            ballCloud(500, 240, 2.05) + dogCloud(1400, 220, 1.35) + gust(20, 470, 0.7, 13) + S.shadow(870, 652, 190) + A('wajueji', { cx: 910, base: 650, w: 300 });
        })(),
        note: '这朵云像什么？圆圆的，像球！'
      },
      { // 3 特写：阴凉
        lines: ['球云挡住了太阳，', '{挖}真凉快！'],
        label: '球云飘到太阳前面，把太阳挡住了，只有光从边上漏出来。大大的{挖:车}在云的影子里，凉凉的，很开心。',
        scene: behindHills(farm('noon', 480, { sunAt: null, grass: 560 }), rays(1500, 210, '#FFF3B0', 0.55) + `<circle cx="1500" cy="210" r="215" fill="#FFD34E" opacity=".75"/>`) + windmill(1240, 480, 0.8, 40) + `<path d="M -10 700 V 590 Q 500 540 1010 580 Q 1240 610 1190 710 Z" fill="#1F5A4A" opacity=".33"/>` + ballCloud(1500, 210, 1.85) +
          S.digger({ cx: 520, base: 742, w: 1140 }, { elbow: [470, 40], wrist: [590, 150], rot: 0 }).svg + wheat(1430, 1920, 730, 1.25, 8),
        note: '太阳去哪儿了？（躲在球云后面）'
      },
      { // 4 大风
        lines: ['呼——风来了，', '云飘走了。'],
        label: '呼——一阵大风从左边吹来，麦子都弯了腰，风车转得飞快。小狗云和球云往右边飘走了，太阳又露了出来。{挖:车}很惊讶。',
        scene: farm('noon', 500, { sunAt: [900, 120], r: 64, grass: 570 }) + windmill(1130, 490, 1, 62, { spin: true }) + gust(60, 300, 1) + gust(700, 330, 0.9) + gust(1060, 120, 0.8) + S.sfx('呼——', 330, 160, 150, -5) +
          `<g transform="rotate(14 1420 270)">${dogCloud(1420, 270, 1.05)}</g>` + ballCloud(1770, 120, 1.05) + S.shadow(560, 654, 400) + A('wajueji', { cx: 640, base: 650, w: 640, expr: 'surprised' }) + wheat(-40, 330, 730, 1.2, 74) + wheat(1000, 1920, 735, 1.2, 74) +
          [[1010, 440, 30], [1190, 380, -20], [260, 480, 10]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M -24 0 Q 0 -20 26 0 Q 0 20 -24 0 Z" fill="#8CC65C" stroke="${INK}" stroke-width="5"/>`).join(''),
        note: '学一学风的声音：呼——'
      },
      { // 5 大太阳
        lines: ['太阳出来了，', '{挖}好热，好热！'],
        label: '大大的太阳晒下来，天都变成了橙色，小花垂下了头。{挖:车}热得直流汗，长手臂也抬不起来了。',
        scene: `<rect width="1920" height="700" fill="#FFC46B"/>` + rays(1420, 220, '#FFE08A', 0.75, 18) + [[340, 0.28], [270, 0.45], [200, 1]].map(([r, o]) => `<circle cx="1420" cy="220" r="${r}" fill="${o === 1 ? '#FFF0A0' : '#FFF3C0'}" opacity="${o}"/>`).join('') + `<circle cx="1420" cy="220" r="176" fill="#FF9F2E"/>` +
          `<path d="M 0 520 Q 480 470 960 510 T 1920 490 V 710 H 0 Z" fill="#E8B04C"/><path d="M 0 590 Q 480 556 960 590 T 1920 580 V 710 H 0 Z" fill="#C9BE5A"/><path d="M 1060 620 l 60 26 l -20 40 M 1120 646 l 80 -10 M 1500 640 l 50 22 l 60 -14 M 1550 662 l -10 34" fill="none" stroke="#9C8A3A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
          [0, 1, 2].map(i => `<path d="M ${1130 + i * 90} 560 q 24 -30 0 -60 t 0 -60" fill="none" stroke="#FFF3C0" stroke-width="12" stroke-linecap="round" opacity=".8"/>`).join('') + S.shadow(420, 694, 560) +
          S.digger({ cx: 560, base: 690, w: 900, expr: 'worried' }, { elbow: [424, 106], wrist: [486, 236], rot: 6 }).svg + S.sweat(170, 330, 3) + S.sweat(110, 460, 2.4) + S.sweat(640, 230, 3) + S.sweat(890, 300, 2.4) + S.flower(1700, 690, 1.15, { droop: true }) + S.flower(1300, 696, 0.85, { droop: true, color: '#B57EDC' }),
        note: '热的时候，你会怎么样？'
      },
      { // 6 远景：山坡上喊
        lines: ['{挖}喊：“云，云，', '快回来呀！”'],
        label: '小小的{挖:车}开到高高的山坡边，对着很远很远的天边喊。小狗云和球云已经变得很小很小了，{挖}有点难过。',
        scene: farm('noon', 560, { sunAt: [1080, 120], r: 74, grass: 640 }) + windmill(1290, 556, 0.5, 15) + S.farHouse(1420, 560, 0.6) + S.farHouse(1500, 566, 0.5, { roof: '#5E8FC4' }) + [[1130, 560, 0.5], [1590, 562, 0.6], [1840, 566, 0.7]].map(a => S.farTree(...a)).join('') +
          dogCloud(1610, 330, 0.36) + ballCloud(1790, 290, 0.36) + `<path d="M -10 372 Q 330 340 640 384 Q 830 420 880 540 Q 900 640 960 710 H -10 Z" fill="#84C95A" stroke="${INK}" stroke-width="8"/><path d="M 700 440 Q 780 500 800 600" fill="none" stroke="#5E9F45" stroke-width="8" stroke-linecap="round"/>` +
          S.tuft(110, 470, 1.5) + S.tuft(520, 520, 1.5) + S.shadow(340, 380, 220) + A('wajueji', { cx: 400, base: 378, w: 420, expr: 'sad' }) + [0, 1, 2].map(i => `<path d="M ${760 + i * 90} ${210 - i * 26} q ${26 + i * 6} ${46 + i * 14} 0 ${92 + i * 30}" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`).join(''),
        note: '云在哪里？（很远很远，在天边）'
      },
      { // 7 特写：{消}
        lines: ['{消}开来了：', '“我来做一朵云！”'],
        label: '大大的{消:车}笑嘻嘻地从右边开过来，车后面扬起灰尘。{挖:车}在左边抬头看着，很惊讶。',
        scene: farm('noon', 460, { sunAt: [1700, 90], r: 60, grass: 540 }) + bale(560, 500, 0.9) + S.lane(0, 1920, 606, 110) + S.shadow(1230, 696, 1120) + S.shadow(210, 634, 300) + A('wajueji', { cx: 270, base: 630, w: 470, expr: 'surprised' }) +
          S.dust(1840, 620, 2.2) + S.dust(1760, 560, 1.2) + A('xiaofangche', { cx: 1230, base: 690, w: 1230, flip: true }) + S.motion(1900, 330, 0, 3, 90),
        note: '消防车要怎么做云呢？猜一猜！'
      },
      { // 8 往上看
        lines: ['{消}举起水管，', '往天上喷水。'],
        label: '从低低的地方往上看：{消:车}把水管举得高高的，水一直喷到天上，水花四处飞。小小的{挖:车}抬头看。',
        scene: (() => {
          const h = hoseCar({ cx: 1420, base: 690, w: 780, flip: true }, 58, 250);
          return farm('noon', 640, { sunAt: [1790, 120], r: 58, grass: 660, hills: 0.45 }) + S.puff(180, 470, 0.7) + h.svg + jet(h.tip, [1130, -180], [560, 120], 40) + puffs([[330, 160, 42], [400, 175, 46], [480, 172, 48], [555, 160, 40], [380, 110, 54], [470, 95, 62], [540, 120, 46], [440, 148, 52]], MIST, '#A8D8F2') +
            drops([[290, 270, 1.6, -30], [390, 300, 1.6, -10], [500, 290, 1.6, 10], [225, 110, 1.6, -80], [620, 250, 1.4, 30], [720, 180, 1.3, 40]]) + S.shadow(330, 684, 260) + A('wajueji', { cx: 390, base: 682, w: 420, expr: 'surprised' });
        })(),
        note: '水往哪里喷？（往天上）'
      },
      { // 9 最大的一页：水云和彩虹
        lines: ['哗——', '天上有一朵水云！'],
        label: '哗——水变成了一朵好大好大的淡蓝色水云，后面亮起一道彩虹！小小的{挖:车}在水云下面，{消:车}在右边还在喷水。',
        scene: (() => {
          const h = hoseCar({ cx: 1560, base: 672, w: 480, flip: true }, 52, 300);
          return `<rect width="1920" height="700" fill="#BFE6F7"/>` + rays(800, 300, '#FFFFFF', 0.35, 16) + rainbow(900, 700, 660, 0.75) + `<path d="M 0 600 Q 480 560 960 596 T 1920 586 V 710 H 0 Z" fill="${WHEAT.noon[0]}"/><path d="M 0 636 Q 480 610 960 636 T 1920 630 V 710 H 0 Z" fill="${T.noon.near}"/>` +
            shade(780, 676, 520, 30) + h.svg + jet(h.tip, [1290, 60], [1150, 210], 24) + waterCloud(740, 215, 2.75) + drops([[440, 470, 1.4], [560, 510, 1.2], [1020, 470, 1.4], [930, 520, 1.1], [1130, 440, 1.2]]) + A('wajueji', { cx: 770, base: 674, w: 330 }) + S.sfx('哗——', 1660, 130, 130, 6);
        })(),
        note: '水云是什么颜色的？'
      },
      { // 10 特写：真舒服
        lines: ['水云下面，', '凉凉的，真舒服！'],
        label: '特写：水云就在头顶上，小水珠滴答滴答落在{挖:车}身上，地上积了一小片水。{挖}闭着眼睛笑，好舒服。{消:车}在后面看着。',
        scene: farm('noon', 470, { sunAt: null, grass: 550 }) + `<rect width="1920" height="700" fill="#6FB6DB" opacity=".32"/>` + drops([[1180, 300, 1.8], [1290, 400, 1.6], [1120, 460, 1.5], [1240, 540, 1.7], [60, 330, 1.7], [1370, 260, 1.5], [1010, 250, 1.5]]) + S.shadow(1570, 604, 420) +
          A('xiaofangche', { cx: 1600, base: 600, w: 500, flip: true }) + pool(1290, 650, 210) + A('wajueji', { cx: 560, base: 780, w: 1220, front: happyClosed }) + waterCloud(560, -50, 2.7) + drops([[330, 235, 1.6], [230, 330, 1.7], [960, 330, 1.6], [130, 210, 1.4], [890, 180, 1.4]]) +
          [[1200, 640], [1380, 646]].map(([x, y]) => `<path d="M ${x - 26} ${y - 22} l -10 -18 M ${x} ${y - 26} v -22 M ${x + 26} ${y - 22} l 10 -18" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`).join(''),
        note: '小水珠落下来，凉不凉？'
      },
      { // 11 三格：舀、甩、小水云
        lines: ['{挖}用铲斗舀水，', '也做一朵小水云！'],
        label: '三格画：{挖:车}用铲斗在水洼里舀水；铲斗往上一甩，水飞上了天；天上多了一朵小小的水云，{消:车}哈哈笑。大水云还在{挖}上面。',
        scene: S.panels([(w, h) => {
          const o = { cx: 250, base: 560, w: 520 };
          return `<rect width="${w}" height="${h}" fill="#BFE6F7"/><rect y="420" width="${w}" height="300" fill="${WHEAT.noon[0]}"/><rect y="490" width="${w}" height="300" fill="${T.noon.near}"/>` + waterCloud(170, 10, 1.25) + S.shadow(160, 562, 280) + pool(430, 582, 100, 24) + S.digger(o, { elbow: [440, 74], wrist: [506, 262], rot: 0 }).svg +
            `<path d="M 336 578 Q 430 556 524 578 Q 524 606 430 606 Q 336 606 336 578 Z" fill="${WATER}"/><path d="M 338 580 Q 340 607 430 607 Q 522 607 524 580" fill="none" stroke="${INK}" stroke-width="7"/>` + drops([[350, 500, 1, -30], [500, 480, 1.1, 30]]);
        }, (w, h) => {
          const o = { cx: 250, base: 560, w: 520 }, d = S.digger(o, { elbow: [450, 30], wrist: [560, 70], rot: 80 });
          return `<rect width="${w}" height="${h}" fill="#BFE6F7"/>` + rays(420, 180, '#FFFFFF', 0.4, 12, 900) + `<rect y="440" width="${w}" height="300" fill="${WHEAT.noon[0]}"/><rect y="500" width="${w}" height="300" fill="${T.noon.near}"/>` + waterCloud(130, 0, 1.15) + S.shadow(160, 562, 280) + pool(430, 582, 90, 20) +
            jet({ x: d.mouth.x, y: d.mouth.y }, [d.mouth.x - 10, 170], [430, 110], 22) + d.svg + drops([[360, 120, 1.2, -50], [400, 50, 1.2, -10], [470, 60, 1.2, 30], [495, 140, 1.2, 60]]);
        }, (w, h) => `<rect width="${w}" height="${h}" fill="#BFE6F7"/><rect y="430" width="${w}" height="300" fill="${WHEAT.noon[0]}"/><rect y="496" width="${w}" height="300" fill="${T.noon.near}"/>` + windmill(690, 440, 0.6, 30) + waterCloud(130, 10, 1.15) + S.shadow(130, 582, 200) + S.shadow(570, 582, 320) +
            A('wajueji', { cx: 180, base: 580, w: 360 }) + A('xiaofangche', { cx: 560, base: 580, w: 370, flip: true }) + waterCloud(420, 215, 0.62, { rain: 380, n: 5 }) + S.sfx('哈哈！', 620, 130, 84, 6)
        ], { widths: [1, 1, 1.42] }),
        note: '铲斗是怎么把水甩上天的？你也想做一朵水云吗？'
      },
      { // 12 傍晚的天空
        lines: ['风吹来好多云，', '像小狗，像球！'],
        label: '傍晚，风吹来了好多粉粉的云：大大的小狗云、球云，还有小小的云。太阳躲在球云后面。小小的{挖:车}和{消:车}一起抬头看。',
        scene: behindHills(farm('dusk', 600, { sunAt: null, grass: 640 }), rays(1440, 230, '#FFE0A0', 0.3, 16) + `<circle cx="1440" cy="230" r="190" fill="#FFB45E" opacity=".8"/>`) + windmill(240, 596, 1.05, 35) + bale(1700, 628, 0.9, 'dusk') +
          [[110, 110, 0.7], [1790, 90, 0.8], [1080, 90, 0.55], [1800, 400, 0.65], [200, 290, 0.45]].map(([x, y, s]) => puffs([[x - 60 * s, y, 36 * s], [x + 46 * s, y - 6 * s, 42 * s], [x - 10 * s, y - 20 * s, 54 * s]], DUSK.fill, DUSK.shade, 5)).join('') + gust(340, 440, 0.9, 11, '#FFE9DC') + gust(1080, 420, 0.75, 12, '#FFE9DC') +
          dogCloud(640, 210, 1.6, DUSK) + ballCloud(1440, 230, 1.6, DUSK) + S.shadow(760, 672, 220) + S.shadow(1170, 672, 330) + A('wajueji', { cx: 800, base: 670, w: 330 }) + A('xiaofangche', { cx: 1170, base: 670, w: 380, flip: true }),
        note: '找一找：小狗云在哪里？球云在哪里？'
      },
      { // 13 近景：谢谢
        lines: ['谢谢{消}！', '水云真好玩！'],
        label: '傍晚，{挖:车}和{消:车}面对面靠得很近。{消}又往上喷了一朵小水云，小水珠落在中间，两个都笑了，头上有小红心。',
        scene: (() => {
          const o = { cx: 1470, base: 686, w: 900, flip: true }, p = S.at('xiaofangche', o, 'hoseOut');
          return farm('dusk', 480, { sunAt: [960, 400], r: 130, grass: 580 }) + S.shadow(330, 690, 520) + S.shadow(1450, 690, 760) + dogCloud(230, 110, 0.5, DUSK) + ballCloud(1770, 110, 0.6, DUSK) + A('wajueji', { cx: 460, base: 688, w: 860 }) + A('xiaofangche', o) +
            jet(p, [p.x - 60, 330], [990, 220], 22) + `<circle cx="${p.x}" cy="${p.y}" r="17" fill="#F2B630" stroke="${INK}" stroke-width="7"/>` + waterCloud(960, 150, 1.05, { rain: 470, n: 7, skip: (x) => x > 975 }) + S.heart(690, 130, 1.7) + S.heart(610, 70, 1) + S.heart(1290, 160, 1.3);
        })(),
        note: '说一说：谢谢！'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“云”？',
      note: '答案：正文里一共 12 个“云”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <rect x="30" y="60" width="560" height="500" rx="40" fill="#BFE6F7" stroke="${INK}" stroke-width="8"/>
        ${dogCloud(270, 240, 1.2)}
        ${waterCloud(340, 450, 0.8)}
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'yun' }, book));
})();

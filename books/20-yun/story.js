/* 《一朵水云》 可定制书架 20 · 新字：云  (故事单: 故事单.md)
   用到的车：挖掘机、消防车
   天上的云像小狗、像球。球云帮{挖}挡太阳，风一吹，云飘走了，{挖}好热。{消}用水管往天上喷水，做了一朵“水云”。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320', WATER = '#7FC4EE', MIST = '#E3F4FD';
  const SUN = { x: 1260, y: 110 };

  // ---------- local props ----------
  // a puffy shape made of circles [x, y, r], with one ink outline round the whole thing
  const puffs = (list, fill = '#FFFFFF', sw = 8) =>
    list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + sw}" fill="${INK}"/>`).join('') +
    list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');

  // a cloud shaped like a little dog (body, legs, head, ear, tail), facing right unless flip
  function dogCloud(x, y, s = 1, { flip = false } = {}) {
    const d = flip ? -1 : 1, P = (a, b) => [x + a * d * s, y + b * s];
    const parts = [[-60, 10, 50], [0, 0, 58], [60, 10, 50], [-75, 58, 24], [-28, 64, 24], [34, 64, 24], [80, 58, 24],
      [122, -58, 50], [170, -40, 30], [-118, -22, 22], [-138, -56, 17]].map(([a, b, r]) => [...P(a, b), r * s]);
    const [ex, ey] = P(140, -74), [nx, ny] = P(196, -46), [kx, ky] = P(100, -56), [mx, my] = P(172, -22);
    return puffs(parts) +
      `<ellipse cx="${kx}" cy="${ky}" rx="${16 * s}" ry="${34 * s}" fill="#FFFFFF" stroke="${INK}" stroke-width="6" transform="rotate(${12 * d} ${kx} ${ky})"/>` +
      `<circle cx="${ex}" cy="${ey}" r="${8 * s}" fill="${INK}"/>` +
      `<circle cx="${nx}" cy="${ny}" r="${10 * s}" fill="${INK}"/>` +
      `<path d="M ${mx - 16 * d * s} ${my - 4 * s} Q ${mx} ${my + 10 * s} ${mx + 14 * d * s} ${my - 6 * s}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  }
  // a round cloud like a big ball: a circle with little puffs all round and ball seams
  function ballCloud(x, y, s = 1) {
    const r = 82 * s, list = [[x, y, r]];
    for (let i = 0; i < 10; i++) { const t = i * Math.PI / 5; list.push([x + Math.cos(t) * r * 0.95, y + Math.sin(t) * r * 0.95, 22 * s]); }
    return puffs(list) +
      `<path d="M ${x - r * 0.9} ${y - r * 0.1} Q ${x} ${y - r * 0.6} ${x + r * 0.9} ${y - r * 0.1}" fill="none" stroke="#B9DDF0" stroke-width="${9 * s}" stroke-linecap="round"/>` +
      `<path d="M ${x - r * 0.8} ${y + r * 0.35} Q ${x} ${y - r * 0.05} ${x + r * 0.8} ${y + r * 0.35}" fill="none" stroke="#B9DDF0" stroke-width="${9 * s}" stroke-linecap="round"/>` +
      `<path d="M ${x + r * 0.1} ${y - r * 0.95} Q ${x - r * 0.45} ${y} ${x + r * 0.1} ${y + r * 0.95}" fill="none" stroke="#B9DDF0" stroke-width="${9 * s}" stroke-linecap="round"/>`;
  }
  // the "water cloud": a pale blue puffy cloud; rain = little drops falling from it down to y = rain
  function waterCloud(x, y, s = 1, { rain = 0 } = {}) {
    const list = [[-110, 14, 46], [-50, -12, 62], [20, -26, 66], [90, -4, 56], [140, 20, 40], [40, 26, 50], [-40, 30, 46]]
      .map(([a, b, r]) => [x + a * s, y + b * s, r * s]);
    let drops = '';
    if (rain) for (let i = 0; i < 9; i++) {
      const dx = (-140 + i * 36) * s, dy = y + 90 * s + ((i * 53) % 4) * (rain - y - 90 * s) / 4;
      drops += S.drop(x + dx, dy, 0.9 * s);
    }
    return drops + puffs(list, MIST) +
      [[-50, -20], [40, -30], [100, 0]].map(([a, b]) => `<path d="M ${x + (a - 18) * s} ${y + b * s} q ${18 * s} ${-12 * s} ${36 * s} 0" fill="none" stroke="#FFFFFF" stroke-width="${7 * s}" stroke-linecap="round"/>`).join('');
  }
  // water from {消}'s hose: an arc from p (the hose) to q, lift = how high it bends
  function spray(p, q, lift = 160, { drops = true, nozzle = true, width = 24 } = {}) {
    const cx = (p.x + q.x) / 2, cy = Math.min(p.y, q.y) - lift, d = `M ${p.x} ${p.y} Q ${cx} ${cy} ${q.x} ${q.y}`;
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${width + 14}" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="${WATER}" stroke-width="${width}" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-dasharray="26 44"/>` +
      (nozzle ? `<circle cx="${p.x}" cy="${p.y}" r="13" fill="#9A958E" stroke="${INK}" stroke-width="5"/>` : '') +
      (drops ? [[-44, -20, -40], [0, -44, 0], [44, -20, 40]].map(([dx, dy, r]) => S.drop(q.x + dx, q.y + dy, 1, r)).join('') : '');
  }
  // a cool shadow on the grass
  const shade = (cx, rx = 360) => `<ellipse cx="${cx}" cy="${G + 34}" rx="${rx}" ry="42" fill="#5E9E45" opacity=".55"/>`;
  // a hot sun: bigger, orange, with a ring of heat
  const hotSun = (x = SUN.x, y = SUN.y) => `<circle cx="${x}" cy="${y}" r="104" fill="#FFE9A8" opacity=".7"/>` + S.sun(x, y, 64, '#FFB627');
  // a little pale cloud far away at the right edge (the clouds the wind blew away)
  const farClouds = () => S.cloud(1850, 70, 0.45) + S.cloud(1760, 120, 0.35);
  const day = (extra = '', sun = S.sun(SUN.x, SUN.y, 56)) => S.sky() + sun + extra;

  const WA = { cx: 640, base: G, w: 600 };                // {挖} standing in the field, facing right (towards the sky and {消})
  const XF = { cx: 1440, base: G, w: 640, flip: true };   // {消} comes from the right, facing {挖}
  const wa = (o = {}) => A('wajueji', Object.assign({}, WA, o));
  const xf = (o = {}) => A('xiaofangche', Object.assign({}, XF, o));
  // {消} raises the ladder; a red hose runs up the ladder to a brass nozzle at the top, and the water starts there
  const LADDER = 38;
  const hose = S.at('xiaofangche', XF, Cars.ladderTip(LADDER, 300));
  const hoseFoot = S.at('xiaofangche', XF, [190, 100]);
  const xfHose = () => xf({ ladder: LADDER }) +
    `<path d="M ${hoseFoot.x} ${hoseFoot.y} L ${hose.x} ${hose.y}" stroke="${INK}" stroke-width="24" stroke-linecap="round"/>` +
    `<path d="M ${hoseFoot.x} ${hoseFoot.y} L ${hose.x} ${hose.y}" stroke="#DD3B26" stroke-width="12" stroke-linecap="round"/>` +
    `<circle cx="${hose.x}" cy="${hose.y}" r="17" fill="#F2B630" stroke="${INK}" stroke-width="6"/>`;
  // {挖}'s eyes closed, happy (drawn over the open eyes, in {挖}'s own canvas; no "z z")
  const happyClosed = [252, 312].map(ex => `<circle cx="${ex}" cy="214" r="16" fill="#F3EEE2" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M ${ex - 11} 218 Q ${ex} 204 ${ex + 11} 218" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`).join('');
  // {挖}'s bucket tipped up (turned about the end of the arm), flicking water out; the splash hides the bucket's usual place
  const BUCKET = `<path d="M 486 190 Q 556 196 548 254 Q 536 292 488 286 L 462 264 Z" fill="#9A958E" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    `<path d="M 466 262 L 440 252 L 470 274 Z M 474 276 L 448 272 L 480 284 Z" fill="#D5D3CF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  const bucketUp = puffs([[520, 236, 40], [548, 268, 30], [500, 284, 26], [556, 222, 24]], MIST, 7) +
    `<g transform="rotate(60 497 204)">${BUCKET}</g>` +
    `<circle cx="497" cy="204" r="10" fill="#F2C230" stroke="${INK}" stroke-width="6"/>`;
  // the clouds in the sky at the start (and again at the end)
  const DOG = [780, 170], BALL_AT_SUN = [SUN.x + 10, SUN.y + 30];

  const book = {
    title: '一朵水云', word: '云', cars: ['wajueji', 'xiaofangche'],
    sub: '{挖}和{消}的故事　新字：云',
    cover: {
      label: '{消:车}用水管往天上喷水，喷出一朵淡蓝色的水云，水珠落在{挖:车}身上。天上还有一朵像小狗的云和一朵像球的云。',
      scene: day(dogCloud(260, 150, 0.85) + ballCloud(1780, 140, 0.8)) + S.flat(G) +
        xfHose() + spray(hose, { x: 920, y: 200 }, 140, { drops: false }) +
        wa() + waterCloud(720, 140, 1, { rain: 300 }),
      note: '陪读提示：指一指天上的云：哪一朵像小狗？哪一朵像球？'
    },
    pages: [
      {
        lines: ['天上有一朵云，', '像一只小狗。'],
        label: '晴天，{挖:车}在草地上看天。天上一朵白云，有头、有耳朵、有四条腿和小尾巴，像一只小狗。',
        scene: day(dogCloud(...DOG)) + S.flat(G) + wa(),
        note: '指一指：小狗云的耳朵在哪里？尾巴在哪里？'
      },
      {
        lines: ['又来一朵云，', '像一个大球。'],
        label: '小狗云后面又飘来一朵圆圆的云，上面有球的花纹，像一个大球。',
        scene: day(dogCloud(...DOG) + ballCloud(1560, 190) + S.motion(1440, 170, 0, 3, 70)) + S.flat(G) + wa(),
        note: '这朵云像什么？圆圆的，像球！'
      },
      {
        lines: ['球云挡住了太阳，', '{挖}真凉快！'],
        label: '球云飘到太阳前面，把太阳挡住了。草地上有一大片云的影子，{挖}在影子里，凉凉的，很开心。',
        scene: day(dogCloud(...DOG) + ballCloud(...BALL_AT_SUN)) + S.flat(G) + shade(800, 520) + wa(),
        note: '太阳去哪儿了？（躲在球云后面）'
      },
      {
        lines: ['呼——风来了，', '云飘走了。'],
        label: '一阵大风从左边吹来，小狗云和球云都往右边飘走了，太阳又露了出来。{挖}很惊讶。',
        scene: day(dogCloud(1520, 260, 0.75) + ballCloud(1810, 140, 0.75) + S.motion(1350, 250, 0, 3, 90) + S.motion(1715, 90, 0, 2, 70)) +
          S.flat(G) + S.sfx('呼——', 240, 170, 110, -6) + wa({ expr: 'surprised' }),
        note: '学一学风的声音：呼——'
      },
      {
        lines: ['太阳出来了，', '{挖}好热，好热！'],
        label: '大太阳好晒。云都飘到很远很远的天边去了。{挖}热得出汗了。',
        scene: day(farClouds(), hotSun()) + S.flat(G) + wa({ expr: 'worried' }) +
          S.sweat(470, 290, 1.4) + S.sweat(850, 260, 1.2) + S.sweat(420, 350, 1.1),
        note: '热的时候，你会怎么样？'
      },
      {
        lines: ['{挖}喊：“云，云，', '快回来呀！”'],
        label: '{挖:车}对着天边远远的小云喊，可是云太远了，{挖}有点难过。',
        scene: day(farClouds(), hotSun()) + S.flat(G) + wa({ expr: 'sad' }) +
          S.sweat(470, 290, 1.3) + S.arrow(1560, 220, 1700, 150, 1640, 220),
        note: '云在哪里？（很远很远，在天边）'
      },
      {
        lines: ['{消}开来了：', '“我来做一朵云！”'],
        label: '{消:车}从右边开过来，笑嘻嘻地说话。{挖}看着{消}，很好奇。',
        scene: day(farClouds(), hotSun()) + S.flat(G) + xf() + S.motion(1790, G - 150, 180, 3, 100) +
          wa({ expr: 'surprised' }) + S.sweat(470, 290, 1.2),
        note: '消防车要怎么做云呢？猜一猜！'
      },
      {
        lines: ['{消}举起水管，', '往天上喷水。'],
        label: '{消:车}的水管对着天上，哗哗地喷出一道高高的水。{挖}抬头看。',
        scene: day(farClouds(), hotSun()) + S.flat(G) + xfHose() +
          spray(hose, { x: 820, y: 110 }, 190) + wa({ expr: 'surprised' }),
        note: '水往哪里喷？（往天上）'
      },
      {
        lines: ['哗——', '天上有一朵水云！'],
        label: '水喷到天上，变成一朵淡蓝色的水云，正好在{挖}的上面。草地上有了水云的影子。',
        scene: day(farClouds(), hotSun()) + S.flat(G) + shade(660, 400) + xfHose() +
          spray(hose, { x: 830, y: 190 }, 140, { drops: false }) + waterCloud(650, 120) +
          S.sfx('哗——', 1560, 150, 90, 6) + wa(),
        note: '水云是什么颜色的？'
      },
      {
        lines: ['水云下面，', '凉凉的，真舒服！'],
        label: '水云下着小小的水珠，落在{挖:车}身上，旁边地上积了一小片水。{挖}闭着眼睛，好舒服。',
        scene: day(farClouds(), hotSun()) + S.flat(G) + shade(660, 400) + S.puddle(740, 1000, G + 40) +
          xf() + wa({ front: happyClosed }) + waterCloud(650, 100, 1, { rain: 380 }),
        note: '小水珠落下来，凉不凉？'
      },
      {
        lines: ['{挖}用铲斗舀水，', '也做一朵小水云！'],
        label: '{挖:车}用铲斗从水洼里舀起水，铲斗往上一翻，把水甩上天，变成一朵小小的水云。大水云还在{挖}上面。{消}在旁边哈哈笑。',
        scene: day(farClouds(), hotSun()) + S.flat(G) + shade(660, 400) + S.puddle(740, 1000, G + 40) + xf() +
          wa({ front: bucketUp }) + spray({ x: 806, y: 420 }, { x: 990, y: 300 }, 90, { nozzle: false, width: 18 }) +
          waterCloud(650, 100, 1, { rain: 300 }) + waterCloud(1010, 270, 0.55) +
          S.sfx('哈哈！', 1560, 230, 80, 6),
        note: '铲斗是怎么把水甩上天的？你也想做一朵水云吗？'
      },
      {
        lines: ['风吹来好多云，', '像小狗，像球！'],
        label: '风又吹来了好多云：小狗云、球云，还有小小的白云。太阳躲在球云后面，草地上都是凉凉的影子。{挖}和{消}都笑了。',
        scene: day(dogCloud(...DOG) + ballCloud(...BALL_AT_SUN) + S.cloud(300, 110, 0.9) + S.cloud(1700, 90, 0.7)) + S.flat(G) +
          shade(960, 900) + xf() + wa() + S.motion(170, 330, 0, 3, 100) + S.sfx('呼——', 190, 230, 90, -6),
        note: '找一找：小狗云在哪里？球云在哪里？'
      },
      {
        lines: ['谢谢{消}！', '水云真好玩！'],
        label: '{消:车}又往上喷了一朵小水云，小水珠落下来。{挖:车}开心地笑，头上有小红心。',
        scene: day(dogCloud(...DOG) + ballCloud(...BALL_AT_SUN) + S.cloud(300, 110, 0.9) + S.cloud(1700, 90, 0.7)) + S.flat(G) +
          xfHose() + spray(hose, { x: 1010, y: 300 }, 100, { drops: false }) + waterCloud(990, 270, 0.55, { rain: 430 }) +
          wa() + S.heart(560, 200, 1.1) + S.heart(470, 160, 0.8),
        note: '说一说：谢谢！'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“云”？',
      note: '答案：正文里一共 12 个“云”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <rect x="30" y="60" width="560" height="500" rx="40" fill="#D8EEF7" stroke="${INK}" stroke-width="8"/>
        ${dogCloud(260, 260, 1.15)}
        ${waterCloud(330, 450, 0.75, { rain: 0 })}
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'yun' }, book));
})();

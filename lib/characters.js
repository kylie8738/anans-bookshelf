/* 可定制书架 · 角色库
   Every character is drawn in code, so any book can call:
     Cars.draw('wajueji', { expr: 'happy', flip: false, width: 400, lights: false })
   Characters are cars, not people: the name painted on each car (and the hero's colour) comes from
   the family settings in lib/family.js. The old keys (anan, lingling…) still work as aliases.
   and get an SVG string. Expressions: happy, worried, surprised, sleepy, sad.
   All characters share one canvas (600 x 340, wheels resting on y ~ 330) and one style:
   thick ink outline, slightly wobbly line, paper grain, white round eyes on the side of the body.
   Reference drawings: ref/四辆车.png, ref/婆婆.webp */
(function (root) {
  const INK = '#262320';
  const C = {
    red: '#DD3B26', hat: '#F2C230', yellow: '#F2B630', blue: '#2F6FD0', navy: '#1F4FA8',
    green: '#3E9A4F', darkGreen: '#2B7A3A', white: '#F7F5F0', glass: '#BFE0F0', dark: '#4A4540',
    grey: '#9A958E', lightGrey: '#D5D3CF', tyre: '#6E6964', hub: '#D9D6D0', eye: '#F3EEE2',
    copBlue: '#2F6FD8', copRed: '#E0352B', tear: '#7FC4EE', mouth: '#7A2E22', busShadow: '#C98F1E',
    orange: '#F08A24', orangeDark: '#D9701A'
  };
  const W = 600, H = 340;

  // ---------- small drawing helpers ----------
  const rr = (x, y, w, h, r, fill, sw = 8) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
  const circ = (cx, cy, r, fill, sw = 8) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
  const path = (d, fill, sw = 8) =>
    `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const line = (x1, y1, x2, y2, sw = 7, color = INK) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/>`;
  // a thick limb: ink stroke underneath, colour on top
  const limb = (d, color, w) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // yellow hub with three dots (挖掘机, 小卡车)
  const dotHub = (cx, cy, r) => circ(cx, cy, r, C.hat, 6) +
    [0, 120, 240].map(a => {
      const t = (a - 90) * Math.PI / 180;
      return `<circle cx="${cx + Math.cos(t) * r * 0.45}" cy="${cy + Math.sin(t) * r * 0.45}" r="${r * 0.14}" fill="${INK}"/>`;
    }).join('');
  const wheel = (cx, cy, r, hub = 'grey') =>
    circ(cx, cy, r, C.tyre, 8) + (hub === 'yellow' ? dotHub(cx, cy, r * 0.5) : circ(cx, cy, r * 0.36, C.hub, 6));

  // ---------- the face: the same for every character ----------
  // x,y = centre between the eyes; r = eye radius; gap = half the distance between eyes; dir = 1 looks right
  function face(x, y, r, gap, expr, dir) {
    const sw = Math.max(4, r * 0.38), lx = x - gap, rx = x + gap, pr = r * 0.42;
    const eye = (ex, rr_, px, py, p) =>
      `<circle cx="${ex}" cy="${y}" r="${rr_}" fill="${C.eye}" stroke="${INK}" stroke-width="${sw}"/>` +
      `<circle cx="${ex + px}" cy="${y + py}" r="${p}" fill="${INK}"/>`;
    const stroke = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`;
    const brows = () => // inner ends raised = worried / sad
      line(lx - r * 0.8, y - r * 1.5, lx + r * 0.7, y - r * 2.0, sw) +
      line(rx + r * 0.8, y - r * 1.5, rx - r * 0.7, y - r * 2.0, sw);
    const mw = gap * 0.55, my = y + r * 1.45; // mouth half-width and height

    if (expr === 'sleepy') {
      return stroke(`M ${lx - r * 0.8} ${y} Q ${lx} ${y + r * 0.6} ${lx + r * 0.8} ${y}`) +
        stroke(`M ${rx - r * 0.8} ${y} Q ${rx} ${y + r * 0.6} ${rx + r * 0.8} ${y}`) +
        stroke(`M ${x - mw * 0.5} ${my} Q ${x} ${my + r * 0.35} ${x + mw * 0.5} ${my}`) +
        `<text x="${x + (gap + r * 1.6) * dir}" y="${y - r * 1.1}" font-family="'Noto Sans SC',sans-serif" font-weight="900" font-size="${r * 1.3}" fill="${INK}" text-anchor="middle">z z</text>`;
    }
    if (expr === 'surprised') {
      return eye(lx, r * 1.15, 0, 0, pr * 0.8) + eye(rx, r * 1.15, 0, 0, pr * 0.8) +
        `<ellipse cx="${x}" cy="${my + r * 0.25}" rx="${r * 0.5}" ry="${r * 0.65}" fill="${C.mouth}" stroke="${INK}" stroke-width="${sw * 0.8}"/>`;
    }
    if (expr === 'worried') {
      return eye(lx, r, 0, 0, pr) + eye(rx, r, 0, 0, pr) + brows() +
        stroke(`M ${x - mw} ${my + r * 0.2} q ${mw / 2} ${-r * 0.45} ${mw} 0 t ${mw} 0`);
    }
    if (expr === 'sad') {
      return eye(lx, r, 0, r * 0.35, pr) + eye(rx, r, 0, r * 0.35, pr) + brows() +
        stroke(`M ${x - mw} ${my + r * 0.45} Q ${x} ${my - r * 0.35} ${x + mw} ${my + r * 0.45}`) +
        `<path d="M ${rx + r * 0.2} ${y + r * 1.2} q ${r * 0.4} ${r * 0.65} 0 ${r} q ${-r * 0.4} ${-r * 0.35} 0 ${-r} Z" fill="${C.tear}" stroke="${INK}" stroke-width="${sw * 0.5}"/>`;
    }
    // happy (default): pupils look up and forward, small smile
    return eye(lx, r, r * 0.3 * dir, -r * 0.22, pr) + eye(rx, r, r * 0.3 * dir, -r * 0.22, pr) +
      stroke(`M ${x - mw} ${my - r * 0.1} Q ${x} ${my + r * 0.75} ${x + mw} ${my - r * 0.1}`);
  }

  // 消防车's ladder: pivot at (150, 110) on the back of the roof, angle in degrees (0 = lying flat), len = length
  const LADDER_PIVOT = [150, 110];
  function ladder(angle, len) {
    const [px, py] = LADDER_PIVOT, x0 = 126, x1 = px + len;
    const rungs = []; for (let x = x0 + 34; x < x1 - 10; x += 52) rungs.push(line(x, 100, x, 124, 6));
    return `<g transform="rotate(${-angle} ${px} ${py})">` + rr(x0, 92, x1 - x0, 14, 6, C.lightGrey, 6) + rr(x0, 116, x1 - x0, 14, 6, C.lightGrey, 6) + rungs.join('') + '</g>' +
      (angle ? circ(px, 128, 16, C.grey, 6) : '');
  }
  // where the top of 消防车's ladder is, in his own 600 x 340 canvas (facing right)
  const ladderTip = (angle, len = 322) => {
    const t = angle * Math.PI / 180;
    return [LADDER_PIVOT[0] + len * Math.cos(t), LADDER_PIVOT[1] - len * Math.sin(t)];
  };

  // ---------- the eight characters ----------
  // body(opts) draws the vehicle facing right, without its name and face.
  // label and face are drawn separately so a flipped character keeps readable text.
  const CHARS = {
    wajueji: {
      points: { bucket: [517, 250], bucketBottom: [517, 286], hat: [262, 30], cab: [262, 130] },
      vehicle: '挖掘机', hero: true, role: '孩子自己（主角）',
      marks: '黄色安全帽，长手臂和灰色铲斗，黑色履带上有两个黄色轮子',
      personality: '勇敢，有时候也会害怕，但还是会去做；爱帮忙，不怕脏，用长手臂解决问题',
      label: { x: 158, y: 238, size: 50, fill: '#FFFFFF', max: 112, long: { x: 165, max: 132 } }, // long: between the grille and the eyes
      face: { x: 282, y: 214, r: 15.5, gap: 30 },
      body: (o) =>
        // arm behind the body: piston, boom, stick, bucket
        line(350, 252, 394, 156, 20) + line(350, 252, 394, 156, 9, C.lightGrey) +
        limb('M 330 196 L 434 74 L 497 204', o.body, 30) +
        dotHub(434, 74, 11) +
        path('M 486 190 Q 556 196 548 254 Q 536 292 488 286 L 462 264 Z', C.grey) +
        path('M 466 262 L 440 252 L 470 274 Z M 474 276 L 448 272 L 480 284 Z', C.lightGrey, 5) +
        dotHub(497, 204, 10) +
        // track
        rr(154, 254, 80, 24, 4, C.dark, 6) +
        rr(48, 270, 290, 60, 30, C.dark) +
        `<path d="M 72 276 H 314 M 72 324 H 314" stroke="#2F2B28" stroke-width="5" stroke-dasharray="10 8"/>` +
        dotHub(86, 300, 17) + dotHub(300, 300, 17) + circ(160, 302, 10, C.lightGrey, 5) + circ(226, 302, 10, C.lightGrey, 5) +
        // cab, house, hat
        rr(192, 88, 138, 106, 12, o.body) +
        rr(212, 102, 98, 62, 10, C.glass, 7) +
        rr(62, 178, 286, 84, 18, o.body) +
        line(76, 200, 92, 200, 4) + line(76, 212, 92, 212, 4) + line(76, 224, 92, 224, 4) +
        path('M 206 82 Q 206 30 262 30 Q 318 30 318 82 Z', o.hat) +
        rr(190, 76, 146, 18, 9, o.hat, 7) + rr(252, 20, 20, 13, 6, o.hat, 5) +
        `<path d="M 226 56 Q 236 42 252 38" fill="none" stroke="#FFF6D8" stroke-width="5" stroke-linecap="round"/>`
    },
    kache: {
      points: { bell: [377, 82], bed: [210, 172], back: [90, 230], front: [488, 230] },
      vehicle: '蓝色小卡车', role: '最小的家人',
      marks: '车顶一个圆圆的黄色铃铛，车斗上有一圈黄边，黄色轮心',
      personality: '还不会说话，只会摇铃铛：叮铃铃；遇到困难时挖掘机来帮忙',
      label: { x: 208, y: 248, size: 48, fill: '#FFFFFF', max: 220 },
      face: { x: 400, y: 222, r: 15, gap: 35 },
      body: (o) =>
        rr(100, 258, 380, 22, 8, C.navy, 7) +
        rr(84, 190, 252, 72, 8, C.blue) +
        line(114, 200, 114, 254, 4) + line(306, 200, 306, 254, 4) +
        rr(76, 174, 268, 20, 8, C.hat, 7) +
        line(377, 104, 377, 120, 6) +
        circ(377, 100, 15, C.hat, 6) + line(364, 100, 390, 100, 4) + circ(377, 82, 5, C.hat, 4) +
        `<path d="M 330 262 V 136 Q 330 118 348 118 H 452 Q 476 118 478 142 L 480 262 Z" fill="${C.blue}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
        rr(348, 136, 108, 56, 12, C.glass, 7) +
        rr(470, 206, 18, 28, 6, C.hat, 6) +
        rr(462, 256, 26, 20, 6, C.lightGrey, 6) +
        // missing: the back wheel ran off (《轮子去哪儿了？》), only a dashed circle is left
        (o && o.missing ? `<circle cx="170" cy="298" r="31" fill="none" stroke="${INK}" stroke-width="6" stroke-dasharray="10 10"/>` : wheel(170, 298, 31, 'yellow')) +
        wheel(404, 298, 31, 'yellow')
    },
    huoche: {
      points: { chimney: [402, 40], lamp: [455, 252], cab: [155, 166], back: [82, 260], front: [468, 260] },
      vehicle: '绿色火车', role: '家人',
      marks: '深绿色车顶和烟囱，烟囱冒三个白烟圈，黄色圆顶，黄色缓冲器，轮子之间有连杆',
      personality: '喜欢修东西，做事非常认真、一丝不苟；力气大，能拉货（比如西瓜）',
      label: { x: 154, y: 244, size: 50, fill: '#FFFFFF', max: 116 },
      face: { x: 356, y: 206, r: 19, gap: 44 },
      body: () =>
        circ(362, 34, 7, C.white, 5) + circ(381, 55, 10, C.white, 6) + circ(402, 82, 14, C.white, 6) +
        rr(381, 118, 44, 48, 6, C.green) + rr(368, 100, 70, 24, 8, C.darkGreen) +
        path('M 286 162 Q 286 140 307 140 Q 328 140 328 162 Z', C.hat, 7) +
        rr(82, 248, 380, 28, 8, C.darkGreen) +
        rr(206, 160, 246, 98, 40, C.green) +
        rr(442, 232, 26, 40, 6, C.hat, 6) +
        rr(86, 122, 138, 136, 8, C.green) +
        rr(72, 98, 168, 28, 10, C.darkGreen) +
        rr(116, 140, 78, 52, 8, C.glass, 7) +
        wheel(145, 296, 29) + wheel(271, 296, 29) + wheel(397, 296, 29) +
        rr(138, 304, 266, 12, 6, C.lightGrey, 5)
    },
    jingche: {
      points: { lamp: [495, 237], siren: [283, 110], back: [84, 240], front: [502, 240] },
      vehicle: '白色警车', role: '家人',
      marks: '车顶红蓝警灯，黄色盾牌徽章，蓝色腰线，红色尾灯',
      personality: '冷静、有办法：遇到事先说“别着急”，再教挖掘机自己想办法，不替它做',
      scale: 1.16,
      label: { x: 196, y: 252, size: 44, fill: C.copBlue, max: 180 },
      face: { x: 420, y: 232, r: 15, gap: 35 },
      body: (o) =>
        (o.lights ? `<circle cx="264" cy="122" r="48" fill="${C.copRed}" opacity=".25"/><circle cx="302" cy="122" r="48" fill="${C.copBlue}" opacity=".25"/>` : '') +
        rr(238, 132, 90, 12, 4, C.dark, 5) +
        rr(244, 108, 40, 28, 6, C.copRed, 6) + rr(282, 108, 40, 28, 6, C.copBlue, 6) +
        path('M 172 212 L 214 152 Q 222 142 236 142 L 344 142 Q 356 142 364 152 L 410 212 Z', C.white) +
        path('M 228 158 L 282 158 L 282 204 L 198 204 Z', C.glass, 7) +
        path('M 296 158 L 346 158 Q 352 158 356 164 L 384 204 L 296 204 Z', C.glass, 7) +
        rr(84, 200, 418, 88, 40, C.white) +
        `<rect x="104" y="266" width="244" height="13" rx="6" fill="${C.copBlue}" stroke="${INK}" stroke-width="4"/>` +
        line(288, 212, 288, 266, 4, '#B9B4AC') +
        `<path d="M 310 226 H 336 V 244 Q 336 258 323 262 Q 310 258 310 244 Z" fill="${C.hat}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
        rr(80, 224, 16, 22, 5, C.copRed, 5) + rr(486, 226, 18, 22, 6, C.hat, 5) +
        wheel(174, 300, 29) + wheel(412, 300, 29)
    },
    xiaoche: {
      points: { lamp: [543, 255], roofLights: [250, 60], door: [500, 210], back: [56, 200], front: [556, 220] },
      vehicle: '黄色校车', role: '家人',
      marks: '车顶前后两个红灯，五个蓝窗户，车头上有脸，名字是黑色的',
      personality: '温和、慢慢开，载大家出门',
      dy: 18, // drawn a little high; move down so the wheels touch the ground line like the others
      label: { x: 212, y: 236, size: 60, fill: INK, shadow: C.busShadow, max: 260 },
      face: { x: 494, y: 178, r: 13.5, gap: 28 },
      body: () =>
        rr(76, 44, 26, 14, 5, C.copRed, 6) + rr(400, 44, 26, 14, 5, C.copRed, 6) +
        `<path d="M 440 134 H 528 Q 548 134 548 156 V 254 H 440 Z" fill="${C.yellow}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
        rr(56, 56, 392, 200, 26, C.yellow) +
        [78, 150, 222, 296, 370].map(x => rr(x, 84, 62, 58, 12, C.glass, 7)).join('') +
        line(56, 162, 448, 162, 7) + line(360, 176, 360, 244, 4, '#B8860B') +
        rr(530, 224, 26, 26, 6, C.lightGrey, 6) +
        wheel(150, 276, 36) + wheel(486, 276, 36)
    },
    xiaofangche: {
      points: { front: [544, 209], siren: [417, 90], hoseOut: [544, 236], back: [104, 200] },
      vehicle: '红色云梯消防车', role: '家人',
      marks: '车顶一架银色长梯子，红色警灯，白色腰线，三个轮子',
      personality: '爱开玩笑，有点调皮：用水管给大家喷水玩，爬梯子逗挖掘机，是家里最好玩的人',
      label: { x: 238, y: 206, size: 52, fill: '#FFFFFF', max: 230 },
      face: { x: 458, y: 197, r: 15, gap: 33 },
      body: (o) =>
        rr(104, 252, 432, 26, 8, C.dark, 7) +
        rr(104, 140, 262, 116, 12, C.copRed) +
        line(190, 150, 190, 246, 4) + line(280, 150, 280, 246, 4) +
        `<rect x="104" y="222" width="262" height="14" fill="${C.white}" stroke="${INK}" stroke-width="5"/>` +
        // ladder lying on the roof (raised ladders are drawn after the cab, below)
        circ(150, 128, 16, C.grey, 6) + (o.ladder ? '' : ladder(0, 322)) +
        // cab
        `<path d="M 356 256 V 132 Q 356 110 378 110 H 476 Q 522 110 532 152 L 542 256 Z" fill="${C.copRed}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
        rr(376, 126, 96, 52, 10, C.glass, 7) +
        rr(392, 88, 50, 24, 7, C.copRed, 6) + `<path d="M 402 94 h 30" stroke="#FFB0A8" stroke-width="5" stroke-linecap="round"/>` +
        `<rect x="356" y="236" width="186" height="14" fill="${C.white}" stroke="${INK}" stroke-width="5"/>` +
        rr(526, 196, 18, 26, 6, C.hat, 6) + rr(530, 250, 22, 22, 6, C.lightGrey, 6) +
        wheel(168, 296, 32) + wheel(268, 296, 32) + wheel(456, 296, 32) +
        (o.ladder ? ladder(o.ladder, o.ladderLen || 322) : '')
    },
    // 拖拉机 and 救护车 (added for 《这是我们家》); the tractor has no trailer: a story draws one if it needs it
    tuolaji: {
      points: { chimney: [431, 96], front: [520, 230], back: [96, 262] },
      vehicle: '橙色拖拉机', role: '家人',
      marks: '橙色车身，后面一对大轮子、前面一对小轮子，车头一根小烟囱',
      personality: '会种东西，在农场照顾小动物，一边干活一边哼歌',
      label: { x: 312, y: 232, size: 44, fill: INK, max: 120 },
      face: { x: 438, y: 212, r: 15, gap: 31 },
      body: () =>
        circ(420, 74, 8, C.white, 5) + circ(436, 52, 11, C.white, 6) +
        rr(422, 96, 20, 78, 6, C.dark, 6) +
        rr(196, 168, 322, 96, 16, C.orange) +
        rr(506, 190, 18, 58, 6, C.lightGrey, 6) +
        rr(96, 70, 150, 140, 12, C.orange) +
        rr(114, 88, 114, 58, 10, C.glass, 7) +
        rr(82, 52, 178, 24, 10, C.dark, 7) +
        path('M 84 266 Q 84 182 160 182 Q 236 182 236 266 Z', C.orangeDark, 7) +
        circ(160, 268, 60, C.tyre, 9) + circ(160, 268, 24, C.hat, 6) +
        [0, 45, 90, 135, 180, 225, 270, 315].map(d => { const t = d * Math.PI / 180; return line(160 + Math.cos(t) * 36, 268 + Math.sin(t) * 36, 160 + Math.cos(t) * 53, 268 + Math.sin(t) * 53, 6); }).join('') +
        circ(468, 298, 32, C.tyre, 8) + circ(468, 298, 13, C.hat, 5)
    },
    jiuhuche: {
      points: { light: [262, 98], heart: [176, 175], front: [556, 250], back: [100, 240] },
      vehicle: '白色救护车', role: '家人',
      marks: '白色车身，红色腰线，一颗大红心，车顶一个蓝色闪灯',
      personality: '温柔、细心，谁不舒服都第一个发现，总是说“让我看看”',
      label: { x: 300, y: 228, size: 44, fill: C.copRed, max: 140 },
      face: { x: 496, y: 216, r: 14, gap: 28 },
      body: (o) =>
        (o.lights ? `<circle cx="262" cy="112" r="52" fill="${C.copBlue}" opacity=".25"/>` : '') +
        rr(232, 100, 60, 28, 8, C.copBlue, 6) +
        rr(100, 124, 330, 168, 24, C.white) +
        `<path d="M 416 124 H 516 Q 550 124 556 164 L 564 292 H 416 Z" fill="${C.white}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
        `<path d="M 440 140 H 510 Q 530 140 534 160 L 538 180 H 440 Z" fill="${C.glass}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
        `<rect x="104" y="264" width="456" height="12" fill="#E0352B" stroke="${INK}" stroke-width="5"/>` +
        
        `<path d="M 176 216 C 132 186 136 150 160 150 C 169 150 174 156 176 163 C 178 156 183 150 192 150 C 216 150 220 186 176 216 Z" fill="#E0352B" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
        rr(552, 226, 16, 22, 5, C.hat, 5) + rr(96, 216, 14, 22, 5, C.copRed, 5) +
        wheel(190, 298, 31) + wheel(468, 298, 31)
    }
  };

  // old keys (people) → cars
  const ALIAS = { anan: 'wajueji', lingling: 'kache', guigui: 'huoche', yunyun: 'jingche', popo: 'xiaoche', yeye: 'xiaofangche' };
  const F = () => root.Family;
  const nameOf = (key) => (F() ? F().label(key) : key);
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // rough width of a name in em: CJK 1, Latin letters ~0.6–0.75 (Noto Sans SC Black)
  function ems(t) {
    let w = 0;
    for (const ch of t) {
      if (ch.charCodeAt(0) > 0x2E80) w += 1;
      else if (/[ilj.'·]/.test(ch)) w += 0.34;
      else if (ch === ' ') w += 0.3;
      else if (/[mwMW]/.test(ch)) w += 0.92;
      else if (/[A-Z]/.test(ch)) w += 0.74;
      else w += 0.62;
    }
    return w * 1.04;
  }
  // the painted name gets smaller when it is long, so it never runs off its panel
  const fitSize = (L, t) => Math.min(L.size, (L.max || 999) / Math.max(1, ems(t)));

  let uid = 0;
  function defs(id) {
    // wobble: tiny displacement so lines look hand-drawn; grain: dark specks inside the shapes
    return `<defs><filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="9" result="g"/>
<feColorMatrix in="g" type="matrix" values="0 0 0 0 0.15  0 0 0 0 0.13  0 0 0 0 0.12  1.1 0 0 0 -0.55" result="ga"/>
<feComposite in="ga" in2="d" operator="in" result="gi"/>
<feMerge><feMergeNode in="d"/><feMergeNode in="gi"/></feMerge>
</filter></defs>`;
  }

  // Returns an SVG string. opts: expr, flip, width, lights, label (false hides the name), closeup (face only),
  //   missing (小卡车 without its back wheel), mud (muddy splashes), ladder: angle + ladderLen (消防车 raises its ladder)
  function draw(key, opts = {}) {
    key = ALIAS[key] || key;
    const c = CHARS[key];
    if (!c) throw new Error('unknown character: ' + key);
    const o = Object.assign({ expr: 'happy', flip: false, width: 300, lights: false, label: true }, opts);
    if (c.hero) { // the child's colour
      const hc = F() ? F().heroColor() : { body: C.red, label: '#FFFFFF' };
      o.body = hc.body; o.hat = hc.hat || C.hat;
    }
    const name = nameOf(key);
    const vehicle = c.hero ? (F() ? F().fill('{挖:色}') : '') + c.vehicle : c.vehicle;
    const id = 'rough' + (++uid);
    const mx = (x) => (o.flip ? W - x : x);
    const dir = o.flip ? -1 : 1;
    const dy = c.dy || 0;
    const L = Object.assign({}, c.label, { y: c.label.y + dy }), Fc = Object.assign({}, c.face, { y: c.face.y + dy });
    if (c.hero && F()) L.fill = F().heroColor().label;
    // a long name: use the label's wider box if it has one, smaller text, centred on the same line
    if (L.long && fitSize(L, name) < L.size) Object.assign(L, L.long);
    const size = +fitSize(L, name).toFixed(1), lift = +((L.size - size) * 0.36).toFixed(1);
    const text = (dx, dy, fill) =>
      `<text x="${mx(L.x) + dx}" y="${L.y - lift + dy}" text-anchor="middle" font-family="'Noto Sans SC',sans-serif" font-weight="900" font-size="${size}" fill="${fill}">${esc(name)}</text>`;
    const label = o.label === false ? '' : (L.shadow ? text(3, 4, L.shadow) : '') + text(0, 0, L.fill);
    const raw = dy ? `<g transform="translate(0 ${dy})">${c.body(o)}</g>` : c.body(o);
    const body = o.flip ? `<g transform="translate(${W},0) scale(-1,1)">${raw}</g>` : raw;
    // closeup: crop the view to the face only (expression charts, reaction shots)
    // per-character size, scaled around the middle of the ground line (300, 330)
    const k = c.scale || 1, GX = 300, GY = 330;
    let vb = [0, 0, W, H];
    if (o.closeup) {
      const bw = ((Fc.gap + Fc.r) * 2 + Fc.r * 3.2) * k, bh = bw * 0.7;
      const fx = GX + (mx(Fc.x) - GX) * k, fy = GY + (Fc.y - GY) * k;
      vb = [fx - bw / 2, fy - bh * 0.48, bw, bh];
    }
    // mud: brown splashes over the lower body (any character)
    const mud = o.mud ? [[118, 272, 18], [200, 282, 12], [250, 270, 20], [330, 284, 13], [380, 272, 16], [140, 300, 10], [300, 302, 10]]
      .map(([x, y, r], i) => `<path d="M ${mx(x) - r} ${y + dy} q ${r * 0.3} ${-r * 1.1} ${r} ${-r * 0.8} q ${r * 0.9} ${-r * 0.2} ${r} ${r * 0.7} q ${-r * 0.1} ${r * 0.9} ${-r} ${r * 0.8} q ${-r * 0.9} ${r * 0.1} ${-r} ${-r * 0.7} Z" fill="${i % 3 ? '#8A5A33' : '#A9774A'}" stroke="${INK}" stroke-width="4"/>`).join('') : '';
    const inner = body + mud + label + face(mx(Fc.x), Fc.y, Fc.r, Fc.gap, o.expr, dir);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" overflow="visible" width="${o.width}" height="${Math.round(o.width * vb[3] / vb[2])}" role="img" aria-label="${esc(name)}，${vehicle}">` +
      `<g>` +
      (k === 1 ? inner : `<g transform="translate(${GX} ${GY}) scale(${k}) translate(${-GX} ${-GY})">${inner}</g>`) +
      `</g></svg>`;
  }

  const api = { draw, ladderTip, characters: CHARS, alias: ALIAS, nameOf, expressions: ['happy', 'worried', 'surprised', 'sleepy', 'sad'], colors: C, ink: INK };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Cars = api;
})(typeof window !== 'undefined' ? window : globalThis);

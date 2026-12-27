/* 《森林天黑了》 可定制书架 5 · 新词：森林  (故事单: 故事单.md)
   用到的车：挖掘机、警车
   Redrawn from the first version in Claude chat; text adjusted to the new rules (12 pages, 森林 x 11). */
(function () {
  const S = Scenes, INK = '#262320';
  const A = (key, o) => S.actor(key, o).replace(/<text[^>]*>z z<\/text>/, ''); // the tiny built-in z's fall on the car's edge; zz() draws bigger ones
  // The place: a deep forest on the left, home on the right. {警} comes from the right and leads the way out to the right.
  // Light: noon -> sunset -> night. The owl's tree is at the left; its two eyes are seen first (page 5), then the owl (page 9).

  // ---------- trees ----------
  // a row of pointy trees far away, one colour, no ink; sizes vary
  const wood = (y, s, c, { x0 = -40, x1 = 1960, step = 120, k = 0 } = {}) => {
    let out = '';
    for (let x = x0, i = k; x <= x1; x += step * s, i++) {
      const h = s * (0.8 + ((i * 37) % 50) / 100), dx = ((i * 53) % 40 - 20) * s;
      out += `<path transform="translate(${(x + dx).toFixed(1)} ${y}) scale(${h.toFixed(3)})" d="M -10 6 V -26 H -74 L -30 -100 H -56 L -20 -170 H -38 L 0 -250 L 38 -170 H 20 L 56 -100 H 30 L 74 -26 H 10 V 6 Z"/>`;
    }
    return `<g fill="${c}">${out}</g>`;
  };
  // a trunk so tall that its top is out of the picture
  const trunk = (x, w, y, c = '#5C4433', bark = '#46321F', ink = true) =>
    `<path d="M ${x - w * 0.95} ${y + 6} Q ${x - w * 0.5} ${y - 30} ${x - w * 0.5} ${y - 170} V -20 H ${x + w * 0.5} V ${y - 170} Q ${x + w * 0.5} ${y - 30} ${x + w * 0.95} ${y + 6} Z" fill="${c}" ${ink ? `stroke="${INK}" stroke-width="9" stroke-linejoin="round"` : ''}/>` +
    `<path d="M ${x - w * 0.2} ${y - 90} v -120 M ${x + w * 0.16} ${y - 230} v -130 M ${x - w * 0.1} ${y - 420} v -90" stroke="${bark}" stroke-width="${Math.max(6, w * 0.06)}" stroke-linecap="round"/>`;
  const leafy = (list, c, sw = 9) => (sw ? `<g stroke="${INK}" stroke-width="${sw * 2}">${list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>` : '') + list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
  const line = (d, w = 8, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // ---------- light ----------
  // {警}'s headlight shining up at a round patch (tx, ty) of size r
  const light = (l, tx, ty, r) => {
    const dx = tx - l.x, dy = ty - l.y, L = Math.hypot(dx, dy), a = Math.atan2(dy, dx), b = Math.acos(r / L);
    const p = (t) => `${(tx - Math.cos(a + t) * r).toFixed(1)} ${(ty - Math.sin(a + t) * r).toFixed(1)}`;
    return `<path d="M ${l.x} ${l.y} L ${p(b)} A ${r} ${r} 0 1 ${1} ${p(-b)} Z" fill="#FFE9A8" opacity=".42"/><circle cx="${tx}" cy="${ty}" r="${r * 0.86}" fill="#FFF3C9" opacity=".35"/>`;
  };
  const glow = (x, y, r, c, o = 0.3) => [1, 0.66, 0.4].map(k => `<circle cx="${x}" cy="${y}" r="${r * k}" fill="${c}" opacity="${o}"/>`).join('');
  // rays of red and blue light spreading from the siren
  const rays = (x, y) => Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 + 6) * Math.PI / 180, b = a + 0.3, R = 2200;
    return `<path d="M ${x} ${y} L ${(x + Math.cos(a) * R).toFixed(0)} ${(y + Math.sin(a) * R).toFixed(0)} L ${(x + Math.cos(b) * R).toFixed(0)} ${(y + Math.sin(b) * R).toFixed(0)} Z" fill="${i % 2 ? '#E0352B' : '#3F86F0'}" opacity=".34"/>`;
  }).join('');
  const note = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(8)"><path d="M 0 0 V -62 L 44 -72 V -12" fill="none" stroke="#FFFFFF" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="-12" cy="2" rx="21" ry="17" fill="#FFFFFF"/><ellipse cx="32" cy="-10" rx="21" ry="17" fill="#FFFFFF"/><path d="M 0 0 V -62 L 44 -72 V -12" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="-12" cy="2" rx="14" ry="10" fill="${INK}"/><ellipse cx="32" cy="-10" rx="14" ry="10" fill="${INK}"/></g>`;
  const zz = (x, y, size = 60) => S.sfx('z', x, y, size, -8) + S.sfx('z', x + size * 0.7, y - size * 0.6, size * 0.75, 8);
  const mushroom = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M -12 0 Q -8 -24 -10 -38 H 10 Q 8 -24 12 0 Z" fill="#FFF1D6" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M -40 -34 Q -34 -78 0 -78 Q 34 -78 40 -34 Z" fill="#E0503F" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="-14" cy="-52" r="6" fill="#FFF"/><circle cx="12" cy="-60" r="6" fill="#FFF"/><circle cx="20" cy="-44" r="4.5" fill="#FFF"/></g>`;
  // a rabbit asleep, curled up
  const rabbit = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><circle cx="92" cy="-30" r="20" fill="#FFFFFF"/><path d="M -70 0 Q -80 -96 20 -96 Q 100 -90 96 0 Z" fill="#D9C2A6"/><path d="M -52 -78 Q 0 -128 70 -112 Q 78 -88 -30 -58 Z" fill="#D9C2A6"/><ellipse cx="-58" cy="-42" rx="50" ry="42" fill="#E8D5BC"/><path d="M -88 -44 q 10 9 20 0 M -56 -42 q 10 9 20 0 M -72 -24 q 6 6 12 0" fill="none" stroke-width="5"/></g>`;

  const book = {
    id: 'senlin',
    title: '森林天黑了', word: '森林', cars: ['wajueji', 'jingche'], sub: '{挖}和{警}的故事　新词：森林',
    cover: {
      label: '夜晚的森林，{警:车}亮着红蓝灯，灯光照着大树枝上的猫头鹰，{挖:车}抬头看。',
      scene: (() => {
        const g = 590, m = { cx: 1430, base: 662, w: 800, flip: true, lights: true };
        return S.land('night', g, { sunAt: [1740, 110], r: 56 }) + wood(g - 20, 1.1, '#27485A') + wood(g - 6, 1.5, '#1E3B42', { k: 5, step: 150 }) + `<rect y="${g - 16}" width="1920" height="140" fill="#3B6B4A"/>` + line(`M 0 ${g - 16} H 1920`, 7) +
          light(S.at('jingche', m, 'lamp'), 470, 250, 240) + trunk(90, 190, 680) + S.owl(470, 390, 1.75) +
          S.shadow(860, 668, 380) + S.shadow(1430, 664, 760) + A('wajueji', { cx: 830, base: 664, w: 470, flip: true, expr: 'surprised' }) + A('jingche', m) + mushroom(330, 676, 0.9);
      })(),
      note: '陪读提示：每次读到红色的“森林”，指一指这两个字，再指一指画面里的树。'
    },
    pages: [
      {
        lines: ['{挖}在森林里玩，', '玩了好久好久。'],
        label: '中午，从高处看森林里的一块空地，周围都是树。{挖:车}在空地上挖呀挖，地上已经有好几个坑和土堆。',
        scene: (() => {
          const d = S.digger({ cx: 900, base: 500, w: 430, expr: 'happy' }, { elbow: [440, 60], wrist: [530, 190], rot: 20, load: 'dirt' }), pit = (x, y, s) => S.hole(x, y, 74 * s) + S.dirt(x + 150 * s, y, 0.62 * s);
          return S.land('noon', 250, { sunAt: [1000, 70], r: 46 }) + wood(262, 0.7, '#6FAE74') + wood(290, 0.9, '#5A9E63', { k: 7 }) + `<rect y="282" width="1920" height="420" fill="#6DB44F"/><ellipse cx="960" cy="500" rx="800" ry="200" fill="#A5D585"/>` +
            `<path d="M 330 520 Q 500 380 760 420 Q 1100 330 1400 420 Q 1640 500 1400 590 Q 1000 660 620 610 Q 430 590 520 510" fill="none" stroke="#C9B07E" stroke-width="26" stroke-linecap="round" stroke-dasharray="12 16" opacity=".9"/>` +
            [[110, 420, 1], [300, 370, 0.8], [1640, 370, 0.8], [1830, 420, 1]].map(([x, y, s]) => S.pine(x, y, s)).join('') + pit(480, 440, 0.8) + pit(560, 590, 1) + pit(1370, 590, 1) + S.shadow(860, 502, 320) + d.svg + S.hole(1090, 512, 80) + S.dirt(1290, 440, 0.8) +
            [[60, 700, 1.5], [270, 770, 1.3], [1680, 770, 1.3], [1880, 700, 1.5]].map(([x, y, s]) => S.pine(x, y, s)).join('') + S.sfx('挖呀挖', 620, 300, 100, -6);
        })(),
        note: '{挖}在森林里做什么？'
      },
      {
        lines: ['森林里的树高高的，', '{挖}玩得真开心。'],
        label: '从地上往上看，高高的大树一直伸到天上，{挖}在树下小小的，旁边有三朵小花。',
        scene: (() => {
          const T = [[-160, 560, 200, 760, 110, 44], [260, 720, 190, 850, 190, 34], [1640, 740, 200, 1080, 190, 36], [2090, 540, 210, 1170, 100, 46], [-120, 60, 130, 650, 40, 26], [2050, 40, 130, 1280, 30, 26]];
          return `<rect width="1920" height="700" fill="#3F8F4A"/>` + leafy([[250, 120, 210], [500, 420, 190], [120, 420, 180], [1450, 430, 190], [1680, 130, 210], [1830, 430, 180]], '#4FA257', 0) + leafy([[700, 60, 150], [820, 200, 130], [960, 250, 130], [1110, 200, 140], [1220, 60, 150], [960, 60, 200]], '#CDEBF6', 0) +
            `<circle cx="990" cy="80" r="120" fill="#FFE58A" opacity=".5"/><circle cx="990" cy="80" r="62" fill="#FFD34E"/>` + [[960, 210, 560, 700], [1000, 210, 1380, 700], [980, 210, 900, 700]].map(([a, b, c, e]) => `<path d="M ${a - 20} ${b} L ${c - 90} ${e} H ${c + 90} L ${a + 20} ${b} Z" fill="#FFF6C9" opacity=".22"/>`).join('') +
            T.map(([x, y, w, a, b, v]) => { const n = Math.atan2(b - y, a - x) + Math.PI / 2, c = Math.cos(n), s = Math.sin(n); return `<path d="M ${x - c * w / 2} ${y - s * w / 2} L ${a - c * v / 2} ${b - s * v / 2} L ${a + c * v / 2} ${b + s * v / 2} L ${x + c * w / 2} ${y + s * w / 2} Z" fill="#A9713C" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>` + line(`M ${x + (a - x) * 0.35} ${y + (b - y) * 0.35} L ${x + (a - x) * 0.6} ${y + (b - y) * 0.6}`, 9, '#7F5228'); }).join('') +
            leafy([[640, 40, 62], [700, 110, 60], [780, 170, 56], [830, 215, 44]], '#57B05A', 8) + leafy([[1290, 40, 62], [1230, 110, 60], [1150, 170, 56], [1090, 215, 44]], '#57B05A', 8) +
            `<path d="M -20 720 V 670 Q 480 580 960 584 Q 1440 588 1940 670 V 720 Z" fill="#8CCB5E" stroke="${INK}" stroke-width="9"/>` + S.shadow(930, 640, 340) + A('wajueji', { cx: 960, base: 640, w: 440 }) + S.heart(1190, 400, 1.3) +
            S.flower(560, 680, 0.8) + S.flower(660, 690, 0.7, { color: '#F2B630' }) + S.flower(1330, 690, 0.8, { color: '#B57EDC' });
        })(),
        note: '树高还是{挖}高？'
      },
      {
        lines: ['太阳下山了，', '森林变红了。'],
        label: '傍晚，大大的红太阳落到森林后面，树干和地上都变红了，{挖}看着太阳。',
        scene: (() => {
          const id = 'red';
          return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C4473F"/><stop offset=".55" stop-color="#F58A4B"/><stop offset=".85" stop-color="#FFC772"/></linearGradient></defs><rect width="1920" height="700" fill="url(#${id})"/>` + glow(1240, 400, 420, '#FFD36B', 0.28) + '<circle cx="1240" cy="400" r="190" fill="#FF6A3A"/>' +
            wood(585, 0.8, '#D8644A', { step: 100 }) + wood(596, 1.15, '#B94A41', { k: 4, step: 210 }) + '<rect y="580" width="1920" height="130" fill="#A4503A"/><path d="M 1080 580 H 1400 L 1640 700 H 760 Z" fill="#F58A4B" opacity=".6"/>' + line('M 0 580 H 1920', 7) +
            trunk(120, 120, 640, '#6E2F33', '#531F26') + trunk(905, 84, 610, '#6E2F33', '#531F26') + trunk(1600, 110, 640, '#6E2F33', '#531F26') + trunk(1840, 150, 690, '#5A2430', '#431A24') +
            leafy([[-20, -30, 120], [180, -60, 130], [400, -70, 110], [620, -60, 110], [830, -50, 110], [1020, -70, 105], [1240, -80, 110], [1450, -60, 110], [1640, -40, 120], [1880, -30, 130]], '#7F333A', 9) +
            S.shadow(400, 662, 500) + A('wajueji', { cx: 480, base: 660, w: 620 });
        })(),
        note: '太阳去哪里了？'
      },
      {
        lines: ['天黑了，', '森林变得黑黑的。'],
        label: '天黑了，大大的月亮下面，黑黑的森林一眼看不到头。{挖}在林子中间，小小的，有点吃惊。',
        scene: (() => {
          return S.land('night', 330, { sunAt: [1430, 130], r: 92, hills: 0.62 }) + '<rect y="290" width="1920" height="220" fill="#22404E"/>' + wood(380, 0.55, '#2B4C62') + wood(440, 0.8, '#254455', { k: 3 }) + wood(520, 1.05, '#1F3B47', { k: 8 }) +
            '<rect y="500" width="1920" height="210" fill="#1B3439"/><ellipse cx="700" cy="560" rx="330" ry="70" fill="#4C7D63"/><ellipse cx="700" cy="556" rx="250" ry="46" fill="#5F9474"/>' + wood(610, 1.0, '#1B3439', { x1: 330, k: 2 }) + wood(610, 1.05, '#1B3439', { x0: 1130, k: 6 }) +
            S.shadow(680, 582, 210) + A('wajueji', { cx: 710, base: 580, w: 280, expr: 'surprised' }) + wood(745, 0.95, '#142A2F', { k: 11, step: 135, x1: 440 }) + wood(745, 0.95, '#142A2F', { k: 3, step: 135, x0: 1010 }) + wood(765, 0.6, '#142A2F', { k: 5, x0: 500, x1: 980 });
        })(),
        note: '天上有什么？（月亮、星星）'
      },
      {
        lines: ['森林里呜呜响，', '这是什么声音？'],
        label: '黑黑的大树上，两只大大的眼睛亮亮的，“呜——呜——”。{挖}在树下小小的，吓了一跳。',
        scene: (() => {
          return '<rect width="1920" height="700" fill="#1C2E47"/>' + wood(600, 1.2, '#223A50', { x0: 1000 }) + '<rect y="580" width="1920" height="130" fill="#2B5140"/>' + line('M 0 580 H 1920', 7) + trunk(480, 210, 690, '#3E3330', '#2C2422') +
            leafy([[1060, 60, 130], [910, 190, 150], [740, 330, 130], [560, 400, 130], [360, 400, 130], [170, 320, 150], [30, 180, 160], [420, 200, 230], [670, 140, 220], [170, 60, 200], [870, 20, 170]], '#17302F', 10) + leafy([[590, 210, 170], [420, 240, 150]], '#122625', 0) +
            S.glowEyes(520, 230, 3.1) + S.sfx('呜——', 1290, 190, 130, -8) + S.sfx('呜——', 1130, 370, 90, 6) + S.shadow(1600, 672, 440) + A('wajueji', { cx: 1540, base: 670, w: 540, flip: true, expr: 'surprised' }) + mushroom(1020, 660, 1);
        })(),
        note: '可以问一问“你觉得是谁在叫？”，先不说答案。'
      },
      {
        lines: ['{挖}有一点点怕：', '“森林里有谁呀？”'],
        label: '大特写：{挖:车}缩着手臂，皱着眉头，冒着汗，身后弯弯的树枝像手一样，黑黑的树里有两只亮眼睛。',
        scene: (() => {
          const d = S.digger({ cx: 780, base: 800, w: 1400, expr: 'worried' }, { elbow: [418, 86], wrist: [430, 226], rot: 40 });
          const claw = 'M 1960 90 Q 1700 150 1500 90 Q 1390 60 1340 120 M 1660 125 Q 1540 180 1500 270 M 1780 118 Q 1720 230 1640 300 M 1500 90 Q 1420 20 1350 14';
          const claw2 = 'M -40 60 Q 90 110 230 70 Q 320 50 360 110 M 110 100 Q 190 160 200 250 M 40 80 Q 60 180 30 270';
          return '<rect width="1920" height="700" fill="#1C2E47"/>' + glow(860, 330, 720, '#3E6284', 0.3) + wood(700, 2, '#1A3040', { step: 170, k: 2 }) + line(claw, 40, '#101E2B') + line(claw2, 36, '#101E2B') + S.glowEyes(108, 400, 1.15) +
            d.svg + S.sweat(1010, 60, 3.4) + S.sweat(1085, 130, 2.4) + S.sweat(545, 100, 2.6);
        })(),
        note: '{挖}是什么表情？你怕黑吗？'
      },
      {
        lines: ['远远的，一闪一闪，', '红灯，蓝灯。'],
        label: '从黑黑的大树中间看过去，远远的小路尽头，一红一蓝两盏小灯在闪，{挖}往那边看。',
        scene: (() => {
          const X = 1270, Y = 330;
          return '<rect width="1920" height="700" fill="#223A5C"/>' + wood(400, 0.6, '#2F5070') + glow(X - 60, Y, 210, '#E0352B', 0.24) + glow(X + 60, Y, 210, '#3F86F0', 0.24) + wood(430, 0.8, '#28465F', { x1: 1080, k: 5 }) + wood(430, 0.8, '#28465F', { x0: 1470, k: 3 }) +
            '<rect y="410" width="1920" height="300" fill="#2B5140"/><path d="M 1235 410 H 1315 Q 1300 520 1130 720 H 560 Q 1120 560 1235 410 Z" fill="#6E7B72"/><path d="M 1235 410 H 1275 Q 1200 540 1000 640 Q 1190 510 1235 410 Z" fill="#E0352B" opacity=".25"/><path d="M 1275 410 H 1315 Q 1300 500 1190 620 Q 1260 510 1275 410 Z" fill="#3F86F0" opacity=".3"/>' +
            `<circle cx="${X - 34}" cy="${Y + 30}" r="21" fill="#FF4A3D" stroke="${INK}" stroke-width="6"/><circle cx="${X + 34}" cy="${Y + 30}" r="21" fill="#4A92FF" stroke="${INK}" stroke-width="6"/>` + [[-1, -100, '#FFB0A8'], [1, 100, '#B5D4FF']].map(([k, dx, c]) => line(`M ${X + dx - 6 * k} ${Y - 40} l ${26 * k} -28 M ${X + dx + 14 * k} ${Y + 26} h ${40 * k}`, 9, c)).join('') +
            trunk(880, 70, 500, '#33454C', '#26353B') + trunk(1540, 96, 560, '#2E3C44', '#212D34') + S.shadow(480, 652, 380) + A('wajueji', { cx: 520, base: 650, w: 480, expr: 'surprised' }) + S.sfx('?', 725, 340, 130, 8) +
            trunk(60, 190, 720, '#17242C', '#0F181E') + trunk(1800, 230, 730, '#17242C', '#0F181E');
        })(),
        note: '红灯蓝灯是谁的？猜一猜。'
      },
      {
        lines: ['是{警:称}！', '{警:称}来森林接{挖}了。'],
        label: '{警:车}大大的，亮着红蓝灯来了，灯光照亮了整个画面，{挖}高兴地迎过去。',
        scene: (() => {
          const m = { cx: 1300, base: 684, w: 1130, flip: true, lights: true }, s = S.at('jingche', m, 'siren'), l = S.at('jingche', m, 'lamp'), d = S.digger({ cx: 330, base: 676, w: 640, expr: 'happy' }, { elbow: [400, 40], wrist: [440, -50], rot: 150 });
          return '<rect width="1920" height="700" fill="#2A3F68"/>' + rays(s.x - 60, s.y) + wood(600, 1.3, '#1E3B42', { step: 160, k: 3 }) + '<rect y="586" width="1920" height="120" fill="#3B6B4A"/>' + line('M 0 586 H 1920', 7) +
            `<path d="M ${l.x} ${l.y - 16} L -20 400 V 700 H 260 L ${l.x} ${l.y + 18} Z" fill="#FFE9A8" opacity=".5"/>` + S.shadow(270, 678, 520) + S.shadow(1300, 688, 1080) + d.svg + A('jingche', m) + S.heart(690, 250, 2.2) + S.heart(800, 150, 1.4) + S.heart(620, 130, 1.1);
        })(),
        note: '你喜欢{警:称}来接你吗？'
      },
      {
        lines: ['{警:称}的灯照亮了森林，', '原来是猫头鹰在唱歌。'],
        label: '{警}的灯照亮了树枝，一只大大的猫头鹰站在亮光里唱歌，“呜——”。{挖}在下面抬头看。',
        scene: (() => {
          const m = { cx: 1595, base: 686, w: 610, flip: true, lights: true };
          return S.land('night', 610, { sunAt: null }) + wood(600, 1.3, '#1E3B42', { step: 140 }) + '<rect y="586" width="1920" height="120" fill="#3B6B4A"/>' + line('M 0 586 H 1920', 7) + trunk(50, 240, 720) + light(S.at('jingche', m, 'lamp'), 470, 270, 330) +
            leafy([[130, 60, 80], [230, 0, 90], [360, -30, 80]], '#6FAE5A', 9) + S.owl(470, 470, 2.7) + leafy([[885, 466, 30], [936, 478, 34], [926, 518, 32]], '#5E9F55', 7) + S.sfx('呜——', 880, 170, 130, -6) + note(720, 330, 1.1) + note(800, 420, 0.8) +
            S.shadow(1160, 688, 260) + S.shadow(1590, 688, 580) + A('wajueji', { cx: 1120, base: 684, w: 350, flip: true, expr: 'surprised' }) + A('jingche', m);
        })(),
        note: '翻回第 5 页，看看树上那两只亮亮的眼睛是谁的。'
      },
      {
        lines: ['{警:称}说：', '“森林也要睡觉了。”'],
        label: '三格画：猫头鹰闭上眼睛；{挖}困了，{警}在旁边；小兔子在地下的洞里睡着了。',
        scene: S.panels([
          (w, h) => S.land('night', 560, { sunAt: null }) + wood(596, 1.2, '#1E3B42', { step: 130 }) + '<rect y="586" width="600" height="80" fill="#3B6B4A"/>' + line('M 0 586 H 600', 7) + trunk(-10, 110, 680) + S.owl(250, 440, 1.5, { sleepy: true }) + zz(330, 170, 72),
          (w, h) => S.land('night', 540, { sunAt: [w - 110, 110], r: 48 }) + wood(520, 0.9, '#27485A') + wood(530, 1.2, '#1E3B42', { k: 6, step: 160 }) + '<rect y="520" width="1920" height="140" fill="#3B6B4A"/>' + line('M 0 520 H 1920', 7) + S.shadow(200, 602, 330) + S.shadow(665, 604, 430) + A('wajueji', { cx: 225, base: 600, w: 410, expr: 'sleepy' }) + zz(85, 390, 60) + A('jingche', { cx: 675, base: 602, w: 440, flip: true }) + S.heart(440, 270, 1.2),
          (w, h) => S.land('night', 250, { sunAt: null }) + wood(240, 0.7, '#1E3B42') + S.soil(0, 250, 620, 420) + '<rect y="236" width="620" height="22" fill="#3B6B4A"/>' + line('M 0 236 H 620', 7) + `<path d="M 250 236 Q 240 330 110 380 Q 40 520 180 560 H 330 Q 440 520 380 420 Q 340 350 360 236 Z" fill="#50341F" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + rabbit(230, 552, 1.05) + zz(290, 400, 60) + S.flower(110, 244, 0.62, { droop: true })
        ], { widths: [1, 2, 1] }),
        note: '小声一点读，大家都要睡觉了。'
      },
      {
        lines: ['{挖}跟着{警:称}，', '开出了森林。'],
        label: '从高处看：弯弯的小路从黑黑的森林里出来，{警}亮着灯开在前面，{挖}跟在后面，右边远处有一座亮着灯的小房子。',
        scene: (() => {
          const m = { cx: 1290, base: 480, w: 400, lights: true }, l = S.at('jingche', m, 'lamp');
          return S.land('night', 230, { sunAt: [1230, 74], r: 42, hills: 0.6 }) + '<rect y="196" width="1920" height="510" fill="#3F7350"/><path d="M 1100 700 Q 1500 560 1920 600 V 700 Z" fill="#4C8259"/>' +
            '<path d="M -20 430 Q 260 520 560 440 Q 860 360 1160 450 Q 1500 540 1660 400 Q 1720 330 1700 262 H 1750 Q 1790 360 1720 450 Q 1560 620 1130 530 Q 860 460 580 540 Q 260 620 -20 530 Z" fill="#8C8F86"/>' + glow(1730, 206, 140, '#FFD98A', 0.16) + S.farHouse(1730, 262, 1.3, { lit: true }) +
            wood(260, 0.6, '#264B4A', { x1: 1000 }) + wood(330, 0.85, '#22433F', { x1: 880, k: 4 }) + wood(400, 1.05, '#1D3A38', { x1: 610, k: 9 }) + S.pine(960, 350, 0.62, true) + S.pine(1080, 320, 0.5, true) +
            `<path d="M ${l.x} ${l.y - 8} L 1960 350 L 1960 600 L ${l.x} ${l.y + 10} Z" fill="#FFE9A8" opacity=".45"/>` + S.shadow(800, 504, 300) + S.shadow(1290, 482, 380) + A('wajueji', { cx: 830, base: 502, w: 370 }) + A('jingche', m) +
            wood(780, 1.35, '#17302F', { x1: 560, k: 2, step: 130 });
        })(),
        note: '谁在前面？谁在后面？'
      },
      {
        lines: ['晚安，猫头鹰。', '晚安，森林。'],
        label: '回到家里，从大窗户往外看：月亮、黑黑的森林，猫头鹰在树枝上睡着了。{挖}和{警}在屋里也困了。',
        scene: (() => {
          const id = 'win', x = 420, y = 50, w = 760, h = 370;
          return '<rect width="1920" height="700" fill="#7A5C7E"/>' + Array.from({ length: 13 }, (_, i) => `<rect x="${i * 160}" width="76" height="560" fill="#84668A"/>`).join('') + '<rect y="556" width="1920" height="150" fill="#A9714B"/>' + line('M 0 556 H 1920', 8) + '<ellipse cx="960" cy="650" rx="860" ry="42" fill="#E8B774"/>' +
            glow(1560, 130, 380, '#FFD98A', 0.17) + line('M 1560 -10 V 70', 9) + `<path d="M 1490 130 Q 1500 66 1560 66 Q 1620 66 1630 130 Z" fill="#F2C230" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M 1536 134 a 24 24 0 0 0 48 0 Z" fill="#FFF3C9" stroke="${INK}" stroke-width="6"/>` +
            `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/></clipPath><g clip-path="url(#${id})"><g transform="translate(0 -170)">` + S.land('night', 560, { sunAt: [610, 330], r: 50 }) + '<rect y="500" width="1920" height="200" fill="#22404E"/>' + wood(600, 0.75, '#27485A') + wood(640, 1, '#1E3B42', { k: 5 }) + '</g>' + S.owl(960, 330, 1.35, { sleepy: true }) + '</g>' +
            `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="none" stroke="${INK}" stroke-width="34"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="none" stroke="#FFF1D6" stroke-width="20"/>` + line(`M 740 ${y + 14} V ${y + h - 14}`, 26) + line(`M 740 ${y + 14} V ${y + h - 14}`, 14, '#FFF1D6') + `<rect x="380" y="420" width="840" height="30" rx="8" fill="#FFF1D6" stroke="${INK}" stroke-width="7"/>` +
            S.shadow(420, 662, 480) + S.shadow(1430, 664, 700) + A('wajueji', { cx: 470, base: 660, w: 590, expr: 'sleepy' }) + A('jingche', { cx: 1410, base: 662, w: 690, flip: true, expr: 'sleepy' }) + zz(270, 340, 64) + zz(1262, 392, 64) + S.sfx('晚安', 210, 180, 110, -6);
        })(),
        note: '最后一句小声读，和孩子一起说晚安。'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“森林”？',
      note: '答案：正文里一共 11 个“森林”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${S.pine(170, 590, 1.25)}${S.pine(450, 590, 1.25)}${S.pine(310, 600, 1.6)}
        <path d="M 20 596 H 600" stroke="#262320" stroke-width="12" stroke-linecap="round"/>
      </svg>`
    }
  };
  Book.define(book);
})();

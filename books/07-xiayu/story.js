/* 《下雨了》 可定制书架 7 · 新词：下雨  (故事: docs/十个新故事.md 第 2 个；2026-12 新画风)
   用到的车：挖掘机、小卡车、警车
   地图：有风车的草地在左边，石桥和池塘在中间，家在右边。警车从右边（家的方向）来接他们。
   时间：早上变天 → 大雨、打雷 → 小雨到家 → 中午太阳出来。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const INK = '#262320';

  // ---------- 天气 ----------
  // a dark rain cloud, no outline, with a lighter top so that single clouds can be counted
  const darkCloud = (x, y, s = 1, c = '#66728A', hi = '#8592A8') => `<g transform="translate(${x} ${y}) scale(${s})">` +
    `<g fill="${hi}"><circle cx="-74" cy="-6" r="44"/><circle cx="-14" cy="-38" r="62"/><circle cx="62" cy="-14" r="50"/></g>` +
    `<g fill="${c}"><circle cx="-78" cy="8" r="40"/><circle cx="-14" cy="-16" r="56"/><circle cx="62" cy="2" r="46"/><rect x="-122" y="0" width="236" height="50" rx="25"/></g></g>`;
  // falling rain; skip(x, y) keeps a place dry (under the umbrella)
  function rain(n = 120, { len = 46, skip = () => false, w = 1960, h = 700, color = '#EDF6FB', o = 0.8 } = {}) {
    let r = 7, s = '';
    const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
    const cols = Math.max(1, Math.round(Math.sqrt(n * w / h))), rows = Math.ceil(n / cols);
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const x = (i + rnd()) * w / cols, y = -30 + (j + rnd()) * h / rows;
      if (!skip(x, y) && !skip(x - 12, y + len)) s += `M ${x.toFixed(0)} ${y.toFixed(0)} l -12 ${len} `;
    }
    return `<path d="${s}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" opacity="${o}"/>`;
  }
  const tint = (c, o) => `<rect width="1920" height="700" fill="${c}" opacity="${o}"/>`;
  // rings where drops hit water or the wet ground
  const rings = (list) => list.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.24}" fill="none" stroke="#FFFFFF" stroke-width="5" opacity=".75"/>`).join('');
  const pool = (x, y, rx, ry = rx * 0.14) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#8CC5E3" stroke="${INK}" stroke-width="6"/><path d="M ${x - rx * 0.55} ${y - ry * 0.25} q ${rx * 0.2} ${-ry * 0.4} ${rx * 0.45} 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`;
  // water flying up; (x, y) = where the wheel meets the water
  const splash = (x, y, s = 1, d = 1) => `<path transform="translate(${x} ${y}) scale(${s * d} ${s})" d="M -10 10 Q 10 -70 74 -112 Q 58 -62 74 -44 Q 100 -92 152 -92 Q 118 -52 126 -28 Q 156 -46 186 -34 Q 140 14 96 16 Z" fill="#8FD0F0" stroke="${INK}" stroke-width="${7 / s}" stroke-linejoin="round"/>` +
    S.drop(x + 110 * s * d, y - 140 * s, 0.9 * s, 25 * d) + S.drop(x + 196 * s * d, y - 92 * s, 0.75 * s, 45 * d);
  const bolt = (x, y, s = 1) =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M 0 0 L 66 0 L 34 84 L 82 80 L -22 250 L 10 128 L -40 132 Z" fill="#FFE96B" stroke="${INK}" stroke-width="${10 / s}" stroke-linejoin="round"/>`;

  // ---------- 地方 ----------
  // the windmill stands on the left of the meadow, in the distance
  const mill = (x, base, s = 1, wall = '#F3E6CC', roof = '#B9705F', a = 20) => `<g transform="translate(${x} ${base}) scale(${s})"><path d="M -34 0 L -22 -120 H 22 L 34 0 Z" fill="${wall}"/><path d="M -28 -118 Q 0 -160 28 -118 Z" fill="${roof}"/><rect x="-9" y="-34" width="18" height="34" fill="#8A6244"/>` +
    `<g transform="translate(0 -118) rotate(${a})">${[0, 90, 180, 270].map(r => `<path transform="rotate(${r})" d="M -3 0 V -92 H 20 V -20 H 3 V 0 Z" fill="#FFFFFF" opacity=".9"/>`).join('')}</g></g>`;
  const trees = (list, t) => list.map(([x, y, s]) => S.farTree(x, y, s, t)).join('');
  // wind: curly lines
  const wind = (x, y, s = 1, o = 0.8) => `<path transform="translate(${x} ${y}) scale(${s})" d="M 0 0 H 190 q 44 0 44 -32 q 0 -26 -26 -26 q -22 0 -22 20 M 40 34 H 270" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity="${o}"/>`;

  // ---------- 伞 ----------
  // the red umbrella: held at (px, py), its edge is centred on (cx, cy), r wide to each side
  function umbrella(px, py, cx, cy, r, k = 0.42, sw = 9) {
    const n = 5, step = 2 * r / n, H = r * k;
    let edge = '';
    for (let i = n - 1; i >= 0; i--) edge += ` Q ${cx - r + step * (i + 0.5)} ${cy - r * 0.12} ${cx - r + step * i} ${cy}`;
    const rib = (t) => `<path d="M ${cx - r + step * t} ${cy} Q ${cx - (r - step * t) * 0.8} ${cy - H * 0.8} ${cx} ${cy - H}" fill="none" stroke="${INK}" stroke-width="${sw * 0.6}"/>`;
    const pole = [[sw * 2.3, INK], [sw * 0.9, '#E4E0D8']].map(([w, c]) => `<path d="M ${px} ${py + 26} L ${px} ${py - 10} L ${cx} ${cy - H * 0.5}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
    const top = `<path d="M ${cx} ${cy - H} v ${-r * 0.06}" stroke="${INK}" stroke-width="${sw * 1.5}" stroke-linecap="round"/>` +
      `<path d="M ${cx - r} ${cy} C ${cx - r * 0.86} ${cy - H * 0.95} ${cx - r * 0.4} ${cy - H} ${cx} ${cy - H} C ${cx + r * 0.4} ${cy - H} ${cx + r * 0.86} ${cy - H * 0.95} ${cx + r} ${cy}${edge} Z" fill="#F05A6E" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
      `<path d="M ${cx - r + step * 2} ${cy} Q ${cx - step * 0.4} ${cy - H * 0.8} ${cx} ${cy - H} Q ${cx + step * 0.4} ${cy - H * 0.8} ${cx - r + step * 3} ${cy} Q ${cx} ${cy - r * 0.12} ${cx - r + step * 2} ${cy} Z" fill="#F2C230" stroke="${INK}" stroke-width="${sw * 0.6}" stroke-linejoin="round"/>` + rib(1) + rib(4);
    // drops bouncing off the top
    const bounce = [-0.75, -0.45, -0.12, 0.25, 0.55, 0.82].map((t, i) => { const x = cx + r * t, y = cy - H * Math.sqrt(1 - t * t * 0.95) - 14; return `<path d="M ${x - 16} ${y - 6} l -10 -16 M ${x} ${y - 10} v -20 M ${x + 16} ${y - 6} l 10 -16" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`; }).join('');
    return { pole, top, bounce, skip: (x, y) => x > cx - r && x < cx + r - 16 && y > cy - H * 0.9 };
  }

  // ---------- 小动物 ----------
  // a frog sitting at (x, base) with its mouth open, singing
  const frog = (x, base, s = 1, flip = false) => `<g transform="translate(${x} ${base}) scale(${flip ? -s : s} ${s})" stroke="${INK}" stroke-linejoin="round">` +
    `<ellipse cx="0" cy="-38" rx="62" ry="40" fill="#6CC04A" stroke-width="5"/><ellipse cx="8" cy="-24" rx="34" ry="19" fill="#CDEBB0" stroke-width="3.5"/>` +
    [-26, 26].map(d => `<circle cx="${d}" cy="-78" r="20" fill="#6CC04A" stroke-width="4.5"/><circle cx="${d}" cy="-80" r="12" fill="#F3EEE2" stroke-width="3"/><circle cx="${d + 3}" cy="-81" r="5" fill="${INK}" stroke="none"/>`).join('') +
    `<path d="M -28 -60 Q 0 -24 28 -60 Z" fill="#7A2E22" stroke-width="4"/>` +
    [-46, 46].map(d => `<ellipse cx="${d}" cy="-4" rx="22" ry="9" fill="#6CC04A" stroke-width="4"/>`).join('') + '</g>';
  const fish = (x, y, s, c, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})" stroke="${INK}" stroke-width="5" stroke-linejoin="round"><path d="M -34 0 L -66 -24 V 24 Z" fill="${c}"/><ellipse cx="0" cy="0" rx="42" ry="25" fill="${c}"/><circle cx="20" cy="-5" r="5" fill="${INK}" stroke="none"/><path d="M 24 9 q 6 3 12 -1" fill="none" stroke-linecap="round" stroke-width="4"/></g>`;
  const snail = (x, base, s = 1) => `<g transform="translate(${x} ${base}) scale(${s})" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">` +
    `<path d="M 80 -70 L 74 -104 M 92 -70 L 102 -100" fill="none"/><path d="M -74 0 Q -74 -24 -44 -24 H 44 Q 66 -30 72 -62 Q 86 -80 100 -58 Q 104 0 60 0 Z" fill="#E9CFA8"/>` +
    `<circle cx="74" cy="-106" r="6" fill="${INK}"/><circle cx="102" cy="-102" r="6" fill="${INK}"/><path d="M 76 -46 q 8 7 16 0" fill="none"/>` +
    `<circle cx="-6" cy="-58" r="42" fill="#F2B630"/><path d="M -6 -58 m -4 0 a 4 4 0 1 1 8 0 a 10 10 0 1 1 -18 4 a 18 18 0 1 1 32 -8" fill="none"/></g>`;
  // a soft rainbow in seven colours (far away, no outline)
  const rainbow = (x, base, r, w = 26, o = 0.9) => `<g fill="none" stroke-width="${w + 1}" opacity="${o}">` + ['#F0605A', '#FF9A4D', '#FFD84F', '#7CCB62', '#62C7DA', '#5A8BE0', '#A273D2'].map((c, i) =>
    `<circle cx="${x}" cy="${base}" r="${r - i * w}" stroke="${c}"/>`).join('') + '</g>';

  const book = {
    id: 'xiayu',
    title: '下雨了', word: '下雨', cars: ['wajueji', 'kache', 'jingche'], sub: '{挖}和{警:全}的故事　新词：下雨',
    cover: (() => {
      const g = 610, d = S.digger({ cx: 600, base: g, w: 720 }, { elbow: [440, 40], wrist: [560, 90], rot: -8 });
      const h = d.P(584, 140), u = umbrella(h.x, h.y, 1080, 230, 480, 0.4);
      const yo = { cx: 1660, base: 520, w: 380, flip: true, lights: true }, l = S.at('jingche', yo, 'lamp');
      return {
        label: '下雨天，雨哗哗地落。{挖:车}高高举着一把红色的大伞，{卡}在伞下面笑，一点雨也没有。{警:车}亮着灯从远处开过来，风车在后面。',
        scene: S.land('rain', 500) + mill(150, 390, 1.3) + trees([[330, 470, 1.1], [1430, 462, 0.9], [1850, 470, 1.2]], 'rain') + darkCloud(260, 90, 1.5) + darkCloud(1700, 100, 1.7) +
          rain(170, { skip: u.skip }) + `<path d="M ${l.x} ${l.y - 8} L 1300 520 L 1420 560 L ${l.x} ${l.y + 8} Z" fill="#FFF0B4" opacity=".6"/>` +
          S.shadow(1660, 520, 330) + A('jingche', yo) + `<ellipse cx="1080" cy="${g + 14}" rx="470" ry="54" fill="#A5C97C"/>` + S.shadow(1110, g + 34, 470) + S.shadow(560, g, 420) +
          d.svg + u.pole + A('kache', { cx: 1110, base: g + 34, w: 600 }) + u.top + u.bounce +
          pool(1640, 640, 170) + rings([[1600, 636, 40], [1720, 646, 26]]) + pool(130, 662, 150),
        note: '陪读提示：每次读到红色的“下雨”，指一指这两个字，再指一指画面里的雨。'
      };
    })(),
    pages: [
      { // 1 远景：天很大，车很小
        lines: ['天黑黑，云多多，', '要下雨了。'],
        label: '早上，大大的草地上，风吹着小草，天空一边亮、一边暗，五朵大乌云飘过来了。小小的{挖}和{卡}在草地上抬头看天。',
        scene: S.land('morning', 590, { sunAt: [150, 330], r: 50 }) + `<defs><linearGradient id="gloom" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#5D6A86" stop-opacity=".1"/><stop offset=".45" stop-color="#5D6A86" stop-opacity=".62"/><stop offset="1" stop-color="#3F4B68" stop-opacity=".85"/></linearGradient></defs><rect width="1920" height="700" fill="url(#gloom)"/>` +
          darkCloud(520, 130, 1.15, '#7F8AA0', '#A2ABBD') + darkCloud(890, 250, 1.35, '#6A7690', '#8F9AB0') + darkCloud(1180, 105, 1.4, '#59657F', '#7C88A0') + darkCloud(1420, 320, 1.3, '#4F5B76', '#717D97') + darkCloud(1700, 150, 1.65, '#434E69', '#667290') +
          mill(270, 470, 1.25, '#F3E6CC', '#B9705F', 38) + wind(520, 400, 1) + wind(1080, 500, 0.8) +
          `<g transform="translate(0 0)">${[[60, 640], [300, 668], [1130, 655], [1240, 684], [1500, 640], [1760, 670]].map(([x, y]) => `<path d="M ${x} ${y} q 12 -40 52 -46 M ${x + 16} ${y} q 14 -28 44 -28" fill="none" stroke="#4C8056" stroke-width="7" stroke-linecap="round"/>`).join('')}</g>` +
          S.shadow(620, 632, 230) + A('wajueji', { cx: 640, base: 630, w: 320, expr: 'surprised' }) + S.shadow(940, 632, 190) + A('kache', { cx: 940, base: 630, w: 270, expr: 'worried' }),
        note: '数一数，天上有几朵乌云？'
      },
      (() => { // 2 特写：第一滴雨
        const o = { cx: 760, base: 810, w: 1040, expr: 'surprised' }, d = S.digger(o, { elbow: [470, 110], wrist: [530, 235] }), h = S.at('wajueji', o, 'hat');
        return {
          lines: ['滴答，滴答，', '下雨了！'],
          label: '一颗大大的雨点落在{挖}的黄色安全帽上，溅开了。{挖}很吃惊，{卡}在后面抬头看，天上又掉下来几颗雨点。',
          scene: S.land('rain', 640) + darkCloud(1050, 40, 2.6, '#7C899C', '#99A5B5') + darkCloud(260, 20, 2.2, '#8794A6', '#A3AEBD') + trees([[70, 612, 1.3], [1840, 610, 1.4], [1280, 606, 1]], 'rain') +
            S.shadow(1540, 668, 400) + A('kache', { cx: 1530, base: 666, w: 500, flip: true, expr: 'surprised' }) + d.svg +
            `<path d="M ${h.x - 70} ${h.y - 18} l -46 -34 M ${h.x - 40} ${h.y - 46} l -22 -48 M ${h.x + 40} ${h.y - 46} l 22 -48 M ${h.x + 70} ${h.y - 18} l 46 -34" stroke="#EAF7FF" stroke-width="14" stroke-linecap="round"/>` +
            S.drop(h.x, h.y - 52, 3) + S.drop(250, 300, 2.6) + S.drop(1010, 150, 2.6) + S.drop(1340, 330, 2.2) + S.drop(1790, 200, 2.6) + S.drop(180, 560, 1.8) +
            S.sfx('滴答', 350, 160, 130, -8) + S.sfx('滴答', 1540, 170, 130, 7),
          note: '学雨点的声音：滴答，滴答。'
        };
      })(),
      { // 3 分格：小雨、中雨、大雨
        lines: ['下雨了，下雨了，', '雨越下越大。'],
        label: '三格画：第一格，几点小雨；第二格，雨变大了，地上有了水坑；第三格，雨哗哗地下，水坑变得很大，{挖}和{卡}都着急了。',
        scene: S.panels([
          (w, h) => S.land('rain', 470) + mill(110, 360, 1) + darkCloud(400, 90, 0.9, '#8794A6', '#A3AEBD') + rain(16, { w, h, len: 30 }) +
            S.shadow(200, 526, 210) + A('wajueji', { cx: 220, base: 525, w: 290, expr: 'surprised' }) + S.shadow(460, 566, 190) + A('kache', { cx: 460, base: 564, w: 260, flip: true, expr: 'surprised' }) + pool(270, 610, 76, 15),
          (w, h) => S.land('rain', 400) + tint('#4B5A74', 0.18) + darkCloud(150, 80, 1.2) + darkCloud(460, 60, 1.3) + rain(60, { w, h }) + pool(320, 594, 200, 34) + rings([[230, 590, 34], [400, 600, 26]]) +
            A('wajueji', { cx: 205, base: 470, w: 370, expr: 'worried' }) + A('kache', { cx: 455, base: 562, w: 320, flip: true, expr: 'worried' }),
          (w, h) => S.land('rain', 330) + tint('#33415E', 0.42) + darkCloud(110, 50, 1.4, '#434E69', '#5A6682') + darkCloud(420, 40, 1.7, '#434E69', '#5A6682') + rain(150, { w, h, len: 70 }) +
            A('wajueji', { cx: 200, base: 392, w: 400, expr: 'worried' }) + `<path d="M -10 560 Q 150 520 300 532 T 620 540 V 660 H -10 Z" fill="#7FB6D6" stroke="${INK}" stroke-width="7"/>` + rings([[60, 610, 40], [250, 632, 46], [540, 620, 40]]) +
            A('kache', { cx: 370, base: 588, w: 430, flip: true, expr: 'worried' }) + rings([[285, 592, 44], [459, 592, 44]])
        ]),
        note: '用手指在纸上画雨线：哗——哗——'
      },
      (() => { // 4 大特写：打雷
        const o = { cx: 1180, base: 745, w: 1120, expr: 'worried' };
        return {
          lines: ['轰隆隆！打雷了，', '{卡}怕得发抖。'],
          label: '天一下子变得很黑，一道大闪电劈下来，“轰隆隆”！{卡}离我们很近，吓得发抖，头上冒汗。{挖}在远一点的地方也吃了一惊。',
          scene: `<defs><linearGradient id="storm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23264A"/><stop offset="1" stop-color="#6F6F9E"/></linearGradient></defs><rect width="1920" height="700" fill="url(#storm)"/>` +
            `<g fill="#FFF6C8"><ellipse cx="560" cy="250" rx="520" ry="420" opacity=".14"/><ellipse cx="560" cy="270" rx="340" ry="330" opacity=".2"/></g>` +
            darkCloud(200, 50, 2, '#33385F', '#4A4F78') + darkCloud(1540, 30, 2.6, '#33385F', '#4A4F78') + darkCloud(900, 10, 2.2, '#3A3F68', '#50567F') +
            `<path d="M 0 520 Q 340 410 760 500 T 1500 480 T 1920 500 V 700 H 0 Z" fill="#3F4A6C"/><path d="M 0 590 Q 500 560 1000 584 T 1920 580 V 700 H 0 Z" fill="#456A5C"/>` + mill(120, 500, 1.1, '#8E8FA8', '#6A5470', 65) +
            rain(150, { len: 66, color: '#B9C6EA', o: 0.6 }) + bolt(610, -10, 2.35) +
            S.shadow(290, 652, 280) + A('wajueji', { cx: 310, base: 650, w: 430, expr: 'surprised' }) +
            A('kache', o) + S.sweat(1610, 340, 2.6) + S.sweat(1680, 410, 2.1) + S.sweat(1600, 455, 1.8) +
            `<g fill="none" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round"><path d="M 742 470 q -36 40 0 84 M 700 450 q -52 62 0 124 M 1655 500 q 36 40 0 84 M 1698 480 q 52 62 0 124"/></g>` +
            S.sfx('轰隆隆！', 1130, 190, 150, -6),
          note: '打雷的时候，你会怕吗？抱一抱孩子。'
        };
      })(),
      (() => { // 5 两个人靠在一起，手臂抱住小卡车
        const d = S.digger({ cx: 640, base: 790, w: 1080 }, { elbow: [450, 12], wrist: [560, 34], rot: -8 });
        return {
          lines: ['{挖}说：“{卡}别怕，', '哥哥在这里。”'],
          label: '{挖}紧紧靠着{卡}，长长的手臂轻轻放在{卡:称}头上，像一个抱抱。{卡}还有点怕，看着{挖}，中间有爱心。',
          scene: S.land('rain', 430) + tint('#4C5475', 0.3) + mill(120, 350, 1.2, '#D9D3CC', '#9C6A66', 10) + trees([[1850, 400, 1.1], [1600, 396, 0.9]], 'rain') + darkCloud(1500, 70, 1.8, '#59657F', '#7C88A0') + darkCloud(170, 60, 1.7, '#59657F', '#7C88A0') +
            rain(110) + A('kache', { cx: 1360, base: 740, w: 960, flip: true, expr: 'worried' }) + d.svg +
            S.heart(860, 130, 2.4) + S.heart(985, 70, 1.4),
          note: '学一学{挖}：“别怕，哥哥在这里。”'
        };
      })(),
      (() => { // 6 大伞
        const g = 640, d = S.digger({ cx: 470, base: g, w: 860 }, { elbow: [430, 26], wrist: [560, 66], rot: -8 });
        const h = d.P(584, 116), u = umbrella(h.x, h.y, 1180, 232, 640, 0.32, 11);
        return {
          lines: ['下雨不怕，', '{挖}给{卡}挡雨。'],
          label: '{挖}用长手臂举起一把好大好大的红伞。伞下面的地是干的，{卡}在里面笑了。雨点落在{挖}的安全帽上，{挖}不怕。',
          scene: S.land('rain', 480) + tint('#4C5475', 0.12) + trees([[1890, 446, 1.2], [1770, 446, 0.9]], 'rain') + rain(330, { len: 60, skip: u.skip, o: 0.9 }) +
            `<ellipse cx="1190" cy="652" rx="600" ry="66" fill="#B4D488"/>` + S.shadow(400, g, 480) + S.shadow(1230, g + 24, 600) + d.svg + u.pole + A('kache', { cx: 1250, base: g + 24, w: 800, flip: true }) + u.top + u.bounce +
            S.drop(416, 124, 2) + S.drop(200, 170, 1.5) + S.drop(90, 330, 1.5) + `<path d="M 372 176 l -34 -26 M 386 158 l -16 -34 M 446 158 l 16 -34 M 460 176 l 34 -26" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>` +
            pool(1850, 610, 110, 18) + rings([[1840, 608, 36]]),
          note: '伞下面有没有雨？{挖}是怎么照顾{卡:称}的？'
        };
      })(),
      (() => { // 7 警车在前面很大，两辆车在远处很小
        const yo = { cx: 1330, base: 672, w: 1120, flip: true, lights: true }, l = S.at('jingche', yo, 'lamp');
        const g = 420, d = S.digger({ cx: 250, base: g, w: 330 }, { elbow: [440, 40], wrist: [560, 90], rot: -8 }), h = d.P(584, 140), u = umbrella(h.x, h.y, 480, 236, 185, 0.42, 5);
        return {
          lines: ['嘀嘀！{警:全}来了：', '“别着急，跟着我的灯。”'],
          label: '大大的{警:车}从右边开过来，亮着红蓝灯，两道光穿过雨，照到远处的小路上。{挖}和{卡}在远处，小小的，还打着红伞。',
          scene: S.land('rain', 400) + tint('#26304F', 0.45) + mill(90, 330, 0.8, '#A9A9B8', '#7D5F6E') + trees([[1830, 380, 1], [1700, 376, 0.8]], 'rain') +
            `<path d="M -20 412 Q 480 396 640 430 Q 900 480 1920 560 V 700 H 700 Q 620 500 -20 448 Z" fill="#8A8F9E"/><path d="M -20 412 Q 480 396 640 430 Q 900 480 1920 560 M -20 448 Q 620 500 700 700" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` +
            rain(150, { color: '#C8D6EE', o: 0.65, skip: u.skip }) + `<path d="M ${l.x + 10} ${l.y - 22} L 90 330 L 220 452 L ${l.x + 10} ${l.y + 22} Z" fill="#FFF0B4" opacity=".5"/>` +
            S.shadow(235, g, 210) + S.shadow(480, g + 14, 210) + d.svg + u.pole + A('kache', { cx: 490, base: g + 14, w: 270 }) + u.top +
            S.shadow(1330, 672, 1000) + A('jingche', yo) + S.sfx('嘀嘀！', 890, 170, 140, -8),
          note: '{警:称}说了什么？一起说：别着急！'
        };
      })(),
      (() => { // 8 远景：石桥
        const y = (x) => 372 + 150 * Math.pow((x - 980) / 880, 2), a = (x) => Math.atan(300 * (x - 980) / (880 * 880)) * 180 / Math.PI;
        const arc = (x0, x1, dy = 0) => { let p = ''; for (let i = 0; i <= 24; i++) { const x = x0 + (x1 - x0) * i / 24; p += `${i ? 'L' : 'M'} ${x.toFixed(0)} ${(y(x) + dy).toFixed(1)} `; } return p; };
        const on = (key, o) => A(key, Object.assign({ base: y(o.cx) + 10, rot: a(o.cx) }, o));
        const hole = (x, w, top) => `<path d="M ${x - w} 640 V ${top + w} A ${w} ${w} 0 0 1 ${x + w} ${top + w} V 640 Z" fill="#5E7F92" stroke="${INK}" stroke-width="8"/>`;
        const lx = 1400, lp = { x: 1548, y: y(1548) - 48 };
        return {
          lines: ['下雨路滑，', '大家慢慢开。'],
          label: '一座弯弯的石桥，桥下是小河。{警:全}亮着灯在前面带路，{卡}在桥顶上，{挖}跟在最后面，大家都开得慢慢的。河边一只小蜗牛也在慢慢爬。',
          scene: S.land('rain', 470) + trees([[80, 436, 1], [1850, 436, 1.1], [1760, 440, 0.8]], 'rain') + darkCloud(360, 90, 1.5) + darkCloud(1130, 70, 1.4) + darkCloud(1720, 110, 1.3) + rain(120) +
            `<rect y="560" width="1920" height="150" fill="#86BBD4"/>` +
            `<path d="${arc(-20, 1940)} V 640 H -20 Z" fill="#C9C0B2" stroke="${INK}" stroke-width="8"/>` + hole(620, 120, 455) + hole(980, 150, 425) + hole(1340, 120, 455) +
            `<path d="${arc(-20, 1940, 14)}" fill="none" stroke="#9FA5B2" stroke-width="22"/><path d="${arc(-20, 1940)}" fill="none" stroke="${INK}" stroke-width="7"/>` +
            `<path d="${arc(700, 820, 12)}" fill="none" stroke="#E4F3FB" stroke-width="9" stroke-linecap="round"/><path d="${arc(1190, 1270, 12)}" fill="none" stroke="#E4F3FB" stroke-width="9" stroke-linecap="round"/>` +
            `<path d="M 0 622 H 1920 V 700 H 0 Z" fill="#86BBD4"/><path d="M 340 650 q 40 -14 80 0 t 80 0 M 900 640 q 40 -14 80 0 t 80 0 M 760 680 q 40 -14 80 0 t 80 0" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity=".8"/>` + rings([[620, 640, 40], [1180, 672, 46], [1090, 640, 24]]) +
            `<path d="M ${lp.x} ${lp.y - 8} L 1880 470 L 1890 560 L ${lp.x} ${lp.y + 8} Z" fill="#FFF0B4" opacity=".6"/>` +
            on('wajueji', { cx: 560, w: 380 }) + on('kache', { cx: 975, w: 320 }) + on('jingche', { cx: lx, w: 360, lights: true }) +
            `<path d="M 1360 710 Q 1420 610 1640 604 T 1940 580 V 710 Z" fill="#78AC63" stroke="${INK}" stroke-width="8"/>` + snail(1610, 668, 1.35) +
            `<path d="M -20 590 Q 170 590 270 710 H -20 Z" fill="#78AC63" stroke="${INK}" stroke-width="8"/>`,
          note: '谁在前面带路？我们也慢慢开：慢——慢——'
        };
      })(),
      { // 9 水面上下
        lines: ['下雨了，小花在喝水，', '青蛙在唱歌。'],
        label: '小雨里，左边岸上三朵小花仰着头喝雨水。右边是池塘，两只青蛙坐在荷叶上，张大嘴“呱呱”唱歌；水下面有小鱼在听。',
        scene: S.land('rain', 330) + trees([[900, 300, 1], [1010, 300, 0.7], [1800, 300, 1.1]], 'rain') + darkCloud(860, 50, 1.2, '#8794A6', '#A3AEBD') +
          `<defs><linearGradient id="pond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AD3E8"/><stop offset="1" stop-color="#3F86A8"/></linearGradient></defs><rect x="600" y="400" width="1320" height="310" fill="url(#pond)"/>` +
          `<path d="M 1130 700 q -30 -60 6 -120 q 30 -60 0 -110 M 1500 700 q 34 -70 0 -140 q -20 -50 8 -90 M 1790 710 q -26 -50 4 -100" fill="none" stroke="#3E8C5B" stroke-width="16" stroke-linecap="round"/>` +
          rain(60, { len: 34, skip: (x, y) => y > 380 && x > 640 }) + `<path d="M 610 400 H 1920" stroke="${INK}" stroke-width="7"/>` + rings([[840, 420, 40], [1390, 424, 46], [1860, 420, 30]]) +
          `<clipPath id="bank"><path d="M -20 400 H 600 Q 720 402 730 470 Q 740 600 800 720 H -20 Z"/></clipPath><g clip-path="url(#bank)">${S.soil(-20, 400, 840, 310)}<rect x="-20" y="392" width="840" height="34" fill="#78AC63"/></g><path d="M -20 400 H 600 Q 720 402 730 470 Q 740 600 800 720" fill="none" stroke="${INK}" stroke-width="8"/>` +
          [130, 340, 560].map(x => `<path d="M ${x} 410 q -6 40 -34 66 M ${x} 410 q 4 50 0 84 M ${x} 410 q 10 36 36 58" fill="none" stroke="#E9CFA8" stroke-width="8" stroke-linecap="round"/>`).join('') +
          S.flower(130, 412, 1.75, { color: '#F05A6E' }) + S.flower(340, 412, 1.8, { color: '#F2B630' }) + S.flower(560, 412, 1.7, { color: '#B57EDC' }) +
          [[130, 46], [340, 44], [560, 58], [235, 130], [455, 150]].map(([x, y]) => S.drop(x, y, 1.6)).join('') +
          [[1130, 1.5], [1610, 1.3]].map(([x, s]) => `<ellipse cx="${x}" cy="404" rx="${125 * s}" ry="${20 * s}" fill="#4E9A3A" stroke="${INK}" stroke-width="7"/>`).join('') + frog(1130, 402, 1.9) + frog(1610, 402, 1.55, true) +
          fish(960, 560, 1.15, '#FF9A4D') + fish(1330, 610, 0.9, '#FFD84F', true) + fish(1690, 560, 1, '#F0808C', true) + S.sfx('呱呱！', 1385, 140, 130, -6),
        note: '学青蛙唱歌：呱呱，呱呱！'
      },
      (() => { // 10 从家里的窗户往外看
        const yo = { cx: 1390, base: 560, w: 560, flip: true };
        return {
          lines: ['到家了！{警:称}说：', '“下雨天，{挖}真勇敢！”'],
          label: '到家了。从暖暖的家里往窗外看：雨变小了，{卡}、{挖}和{警:车}都到了窗前，{警:全}对着{挖}笑，夸{挖}勇敢。窗台上有一盆小花。',
          scene: S.land('rain', 470) + trees([[330, 440, 0.9], [1120, 440, 0.8], [1640, 440, 1]], 'rain') + darkCloud(520, 110, 1.1, '#8794A6', '#A3AEBD') + darkCloud(1300, 100, 1.2, '#8794A6', '#A3AEBD') + rain(50, { len: 32 }) +
            A('kache', { cx: 390, base: 562, w: 390 }) + A('wajueji', { cx: 810, base: 562, w: 600 }) + A('jingche', yo) + S.heart(1085, 170, 1.9) + S.heart(1165, 110, 1.1) +
            // the room: wall with a window cut out, curtains, sill
            `<path fill-rule="evenodd" d="M 0 0 H 1920 V 700 H 0 Z M 190 44 H 1730 V 566 H 190 Z" fill="#F0BE84"/><g fill="#E6AC6C">${[60, 1800].map(x => `<rect x="${x}" y="0" width="28" height="700"/>`).join('')}</g>` +
            `<rect x="190" y="44" width="1540" height="522" fill="none" stroke="${INK}" stroke-width="38"/><rect x="190" y="44" width="1540" height="522" fill="none" stroke="#A8693A" stroke-width="24"/>` +
            [[0, 1], [1920, -1]].map(([x, d]) => `<g transform="translate(${x} 0) scale(${d} 1)"><path d="M 60 14 H 290 Q 280 210 170 330 Q 214 440 200 556 H 60 Z" fill="#6FB3AC" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M 130 20 Q 138 190 128 320 M 210 20 Q 205 200 150 318 M 128 350 Q 138 450 120 550" fill="none" stroke="#4A8A84" stroke-width="7" stroke-linecap="round"/><path d="M 60 316 Q 130 356 180 322" fill="none" stroke="#F2C230" stroke-width="20" stroke-linecap="round"/></g>`).join('') +
            `<path d="M 40 16 H 1880" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M 40 16 H 1880" stroke="#A8693A" stroke-width="12" stroke-linecap="round"/>` +
            `<rect x="100" y="572" width="1720" height="52" rx="12" fill="#C98A50" stroke="${INK}" stroke-width="8"/>` +
            S.flower(1760, 516, 0.8, { color: '#F2B630' }) + `<path d="M 1710 510 H 1810 L 1794 574 H 1726 Z" fill="#5E8FC4" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`,
          note: '{挖}哪里勇敢？说一说。'
        };
      })(),
      { // 11 远景：雨停了
        lines: ['不下雨了，', '太阳出来了！'],
        label: '雨停了，乌云飘走了，大大的太阳照着草地，一条弯弯的彩虹架在天上。{卡}、{挖}和{警:车}小小的，在山坡上看彩虹，水坑里也有彩虹的影子。',
        scene: S.land('noon', 540, { sunAt: [250, 150], r: 84 }) + S.puff(560, 120, 1, 'noon') + darkCloud(1790, 90, 1.1, '#A9B8C8', '#C6D1DC') + rainbow(1130, 560, 500, 24) +
          `<path d="M 0 500 Q 340 400 760 490 T 1500 470 T 1920 500 V 700 H 0 Z" fill="${S.TIMES.noon.mid}"/>` + mill(180, 480, 1.1) + trees([[1560, 480, 1], [1680, 486, 1.3], [1840, 490, 1]], 'noon') + S.farHouse(1400, 482, 0.9) +
          `<path d="M -20 610 Q 380 470 900 530 T 1940 560 V 720 H -20 Z" fill="${S.TIMES.noon.near}" stroke="${INK}" stroke-width="8"/>` +
          S.shadow(560, 538, 190) + S.shadow(830, 538, 220) + S.shadow(1170, 556, 250) +
          A('kache', { cx: 560, base: 538, w: 270 }) + A('wajueji', { cx: 860, base: 540, w: 340 }) + A('jingche', { cx: 1180, base: 556, w: 310, flip: true }) +
          `<clipPath id="mir"><ellipse cx="480" cy="640" rx="270" ry="38"/></clipPath><ellipse cx="480" cy="640" rx="270" ry="38" fill="#A9DDF2"/><g clip-path="url(#mir)"><g transform="translate(0 1275) scale(1 -1)">${rainbow(480, 520, 190, 11, 0.85)}</g></g><ellipse cx="480" cy="640" rx="270" ry="38" fill="none" stroke="${INK}" stroke-width="7"/>` +
          S.flower(1480, 660, 0.8) + S.flower(1590, 680, 0.75, { color: '#F2B630' }),
        note: '彩虹有几种颜色？一起数一数。'
      },
      (() => { // 12 大特写：踩水坑
        const lo = { cx: 1130, base: 690, w: 1180, flip: true };
        return {
          lines: ['{卡}说：叮铃铃！', '下雨也不怕了！'],
          label: '{卡}冲进大水坑里，水花飞得高高的，车顶的铃铛“叮铃铃”地响，{卡:称}笑得好开心。{挖}在旁边看着笑，后面还有彩虹。',
          scene: S.land('noon', 470, { sunAt: [110, 90], r: 66 }) + rainbow(1500, 620, 620, 30, 0.75) + `<path d="M 0 440 Q 500 380 1000 430 T 1920 420 V 700 H 0 Z" fill="${S.TIMES.noon.near}"/>` + trees([[700, 420, 0.8], [1860, 420, 1.1]], 'noon') +
            S.shadow(250, 560, 350) + A('wajueji', { cx: 290, base: 558, w: 520 }) +
            `<path d="M 330 660 Q 460 590 900 584 H 1500 Q 1880 594 1940 640 V 720 H 330 Q 300 690 330 660 Z" fill="#8FD0F0" stroke="${INK}" stroke-width="8"/>` + A('kache', lo) +
            splash(740, 712, 1.45, -1) + splash(1490, 712, 1.6, 1) + `<path d="M 520 692 q 75 -44 150 0 t 150 0 t 150 0 t 150 0 t 150 0 t 150 0 t 150 0 t 150 0 V 720 H 520 Z" fill="#8FD0F0"/><path d="M 520 692 q 75 -44 150 0 t 150 0 t 150 0 t 150 0 t 150 0 t 150 0 t 150 0 t 150 0" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>` +
            S.sfx('叮铃铃！', 1330, 150, 140, 5) + S.heart(620, 130, 1.8),
          note: '你喜欢下雨天吗？下雨天可以做什么？'
        };
      })()
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“下雨”？',
      note: '答案：正文里一共 10 个“下雨”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${[[170, 330], [260, 410], [350, 330], [450, 410], [215, 490], [405, 490], [310, 470]].map(([x, y]) => S.drop(x, y, 1.6)).join('')}
        ${S.cloud(310, 220, 2.6).replace('fill="#FFFFFF"', 'fill="#6E7784"')}
      </svg>`
    }
  };
  Book.define(book);
})();

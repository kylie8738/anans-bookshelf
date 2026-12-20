/* 《这是我们家》 可定制书架 16 · 新词：这是  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车、火车、警车、校车、消防车、拖拉机、救护车
   全家第一次一起出场：拍全家照时{卡}太小被挡住了，{救}第一个发现，{挖}把{卡}请到最前面。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320', WATER = '#7FC4EE';
  const sky = (extra = '') => S.sky() + S.sun(1790, 96, 54) + S.cloud(420, 110, 1) + S.cloud(1120, 80, 0.8) + extra;
  // the yard in front of the house, with the camera on its stand at the right
  const yard = (extra = '', { cam = true, house = true } = {}) =>
    sky() + S.flat(G) + (house ? S.house(250, G, 0.95) : '') + (cam ? camera(1700, G) : '') + extra;

  // ---------- local props ----------
  // a camera on three legs; (x, base) = where the legs meet the ground. flash: a burst of light
  function camera(x, base, s = 1, { flash = false } = {}) {
    const top = base - 250 * s;
    const leg = (dx) => `<line x1="${x}" y1="${top + 40 * s}" x2="${x + dx * s}" y2="${base}" stroke="${INK}" stroke-width="${10 * s}" stroke-linecap="round"/>`;
    return leg(-60) + leg(60) + leg(8) +
      (flash ? [0, 40, 80, 120, 160, 200, 240, 280, 320].map(a => {
        const t = a * Math.PI / 180;
        return `<line x1="${x - 70 * s + Math.cos(t) * 60 * s}" y1="${top - 30 * s + Math.sin(t) * 60 * s}" x2="${x - 70 * s + Math.cos(t) * 110 * s}" y2="${top - 30 * s + Math.sin(t) * 110 * s}" stroke="#FFD34E" stroke-width="${12 * s}" stroke-linecap="round"/>`;
      }).join('') + `<circle cx="${x - 70 * s}" cy="${top - 30 * s}" r="${46 * s}" fill="#FFF3B0" opacity=".9"/>` : '') +
      `<rect x="${x - 90 * s}" y="${top - 40 * s}" width="${180 * s}" height="${110 * s}" rx="${16 * s}" fill="#4A4540" stroke="${INK}" stroke-width="8"/>` +
      `<rect x="${x + 20 * s}" y="${top - 62 * s}" width="${50 * s}" height="${26 * s}" rx="${6 * s}" fill="#9A958E" stroke="${INK}" stroke-width="6"/>` +
      `<circle cx="${x - 92 * s}" cy="${top + 15 * s}" r="${36 * s}" fill="#BFE0F0" stroke="${INK}" stroke-width="8"/>` +
      `<circle cx="${x - 92 * s}" cy="${top + 15 * s}" r="${15 * s}" fill="#2F6FD0" stroke="${INK}" stroke-width="5"/>` +
      `<rect x="${x - 60 * s}" y="${top - 64 * s}" width="${36 * s}" height="${28 * s}" rx="${5 * s}" fill="#FFD34E" stroke="${INK}" stroke-width="6"/>`;
  }
  const camTop = (x, base, s = 1) => ({ x: x - 42 * s, y: base - 314 * s }); // where the bird sits / presses

  // a round little yellow bird; (x, y) = under its feet. fly: wings up. flip: looks left
  function bird(x, y, s = 1, { flip = false, fly = false, happy = true } = {}) {
    const d = flip ? -1 : 1, sw = Math.max(4, 5.5 * s), cx = x, cy = y - 30 * s;
    const P = (dx, dy) => `${cx + dx * d * s} ${cy + dy * s}`;
    const ex = cx + 11 * d * s, ey = cy - 8 * s;
    const wing = fly
      ? `<path d="M ${P(4, -16)} Q ${P(-6, -66)} ${P(-58, -60)} Q ${P(-46, -48)} ${P(-54, -38)} Q ${P(-38, -34)} ${P(-42, -22)} Q ${P(-22, -22)} ${P(-10, -6)} Z" fill="#FFD34E" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`
      : `<path d="M ${P(-16, -2)} Q ${P(-10, 18)} ${P(8, 12)} Q ${P(2, -6)} ${P(-16, -2)} Z" fill="#FFD34E" stroke="${INK}" stroke-width="${sw * 0.8}" stroke-linejoin="round"/>`;
    const feet = fly ? '' : [-7, 7].map(k => `<path d="M ${cx + k * s} ${y - 4 * s} V ${y} M ${cx + (k - 5) * s} ${y} H ${cx + (k + 5) * s}" stroke="#FF9F2E" stroke-width="${Math.max(3, 4 * s)}" stroke-linecap="round"/>`).join('');
    const eye = happy
      ? `<path d="M ${ex - 6 * s} ${ey + 2 * s} Q ${ex} ${ey - 7 * s} ${ex + 6 * s} ${ey + 2 * s}" fill="none" stroke="${INK}" stroke-width="${sw * 0.8}" stroke-linecap="round"/>`
      : `<circle cx="${ex}" cy="${ey}" r="${5 * s}" fill="${INK}"/>`;
    return `<path d="M ${P(-24, -4)} L ${P(-46, -16)} L ${P(-42, 4)} Z" fill="#FFD34E" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` + feet +
      `<circle cx="${cx}" cy="${cy}" r="${28 * s}" fill="#FFD34E" stroke="${INK}" stroke-width="${sw}"/>` +
      `<ellipse cx="${cx + 6 * d * s}" cy="${cy + 9 * s}" rx="${15 * s}" ry="${12 * s}" fill="#FFF1B8"/>` +
      wing + `<path d="M ${P(24, -6)} L ${P(44, 0)} L ${P(24, 6)} Z" fill="#FF9F2E" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>` + eye +
      `<circle cx="${cx + 13 * d * s}" cy="${cy + 4 * s}" r="${4 * s}" fill="#F59AA6" opacity=".8"/>`;
  }

  // a short piece of railway for {火} to stand on
  function rails(x0, x1, y = G) {
    let s = '';
    for (let x = x0 + 30; x < x1; x += 96) s += `<rect x="${x - 23}" y="${y + 4}" width="46" height="22" rx="3" fill="#8A5A33" stroke="${INK}" stroke-width="6"/>`;
    return s + `<rect x="${x0}" y="${y - 8}" width="${x1 - x0}" height="16" rx="3" fill="#8E8A84" stroke="${INK}" stroke-width="6"/>` +
      `<line x1="${x0 + 10}" y1="${y - 3}" x2="${x1 - 10}" y2="${y - 3}" stroke="#E4E1DC" stroke-width="4" stroke-linecap="round"/>`;
  }

  // the water from {消}'s hose: an arc from p to q, and a little rainbow in the spray
  function spray(p, q, lift = 160) {
    const cx = (p.x + q.x) / 2, cy = Math.min(p.y, q.y) - lift, d = `M ${p.x} ${p.y} Q ${cx} ${cy} ${q.x} ${q.y}`;
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="38" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="${WATER}" stroke-width="24" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-dasharray="26 44"/>` +
      `<circle cx="${p.x}" cy="${p.y}" r="13" fill="#9A958E" stroke="${INK}" stroke-width="5"/>` +
      [[-50, -34, -40], [0, -60, 0], [50, -34, 40]].map(([dx, dy, r]) => S.drop(q.x + dx, q.y + dy, 1, r)).join('');
  }
  function rainbow(cx, cy, r) {
    const cols = ['#E0352B', '#FF8A3D', '#F2C230', '#6FB24A', '#2F6FD0'], bw = 16;
    const arc = (rr, color, sw) => `<path d="M ${cx - rr} ${cy} A ${rr} ${rr} 0 0 1 ${cx + rr} ${cy}" fill="none" stroke="${color}" stroke-width="${sw}"/>`;
    return arc(r - bw * 2, INK, bw * cols.length + 12) + cols.map((c, i) => arc(r - i * bw, c, bw)).join('');
  }

  // {拖}'s little wooden cart full of flowers, hitched behind it. o = the tractor's actor options (facing right)
  function flowerCart(o) {
    const k = o.w / 600, hitch = S.at('tuolaji', o, 'back');
    const x1 = hitch.x - 20 * k, x0 = x1 - 300 * k, top = o.base - 170 * k, bot = o.base - 60 * k;
    const cols = ['#F05A6E', '#FFD34E', '#F59AA6', '#FF8A3D', '#B784E0'];
    let fl = '';
    for (let i = 0; i < 6; i++) fl += S.flower(x0 + 30 * k + i * 48 * k, top + 26 * k, 0.75 * k, { color: cols[i % cols.length] });
    return fl +
      `<line x1="${x1 - 10 * k}" y1="${bot - 20 * k}" x2="${hitch.x}" y2="${hitch.y - 30 * k}" stroke="${INK}" stroke-width="${10 * k}" stroke-linecap="round"/>` +
      `<rect x="${x0}" y="${top}" width="${x1 - x0}" height="${bot - top}" rx="${10 * k}" fill="#B7793F" stroke="${INK}" stroke-width="8"/>` +
      `<line x1="${x0 + 10 * k}" y1="${(top + bot) / 2}" x2="${x1 - 10 * k}" y2="${(top + bot) / 2}" stroke="${INK}" stroke-width="4"/>` +
      `<circle cx="${(x0 + x1) / 2}" cy="${o.base - 36 * k}" r="${36 * k}" fill="#6E6964" stroke="${INK}" stroke-width="8"/>` +
      `<circle cx="${(x0 + x1) / 2}" cy="${o.base - 36 * k}" r="${13 * k}" fill="#F2C230" stroke="${INK}" stroke-width="5"/>`;
  }

  // ---------- the family standing for the photo ----------
  // back row: the four grandparents, standing higher up so their names show over the front row.
  // front row: {警}, {卡}, {火}, and {挖} at the right end (its arm reaches into the empty space, not over anyone).
  // kache: 'front' (in its place) | 'none' (gap between {警} and {火}) | 'hidden' (behind {校}, only its bell peeks over the roof)
  //        | 'found' (behind {校} with its cab and sad face sticking out at the side)
  // away: back-row keys not drawn in their place (e.g. {救} walking over to look)
  const BACK = [['tuolaji', 270], ['xiaoche', 740], ['jiuhuche', 1200], ['xiaofangche', 1700]];
  const BACK_BASE = G - 92, FRONT_BASE = G + 116;
  const KACHE_HIDDEN = { cx: 685, base: BACK_BASE - 70, w: 300, expr: 'sad' };
  const KACHE_FOUND = { cx: 500, base: BACK_BASE, w: 300, expr: 'sad' }; // (no longer used by a page)
  function family({ kache = 'front', expr = {}, away = [], extraBack = '' } = {}) {
    const e = (k) => expr[k] || 'happy';
    const behind = kache === 'hidden' ? A('kache', KACHE_HIDDEN) : kache === 'found' ? A('kache', KACHE_FOUND) : '';
    return behind + BACK.filter(([k]) => !away.includes(k)).map(([k, x]) => A(k, { cx: x, base: BACK_BASE, w: 390, expr: e(k) })).join('') +
      extraBack +
      A('jingche', { cx: 250, base: FRONT_BASE, w: 430, expr: e('jingche') }) +
      (kache === 'front' ? A('kache', { cx: 700, base: FRONT_BASE, w: 400, expr: e('kache') }) : '') +
      A('huoche', { cx: 1140, base: FRONT_BASE, w: 400, expr: e('huoche') }) +
      A('wajueji', { cx: 1580, base: FRONT_BASE, w: 470, expr: e('wajueji') });
  }
  // the empty place in the front row, marked with a dashed outline on the grass
  const spot = (cx = 700, y = FRONT_BASE) =>
    `<ellipse cx="${cx}" cy="${y - 10}" rx="200" ry="34" fill="#A8DA80" stroke="#FFFFFF" stroke-width="10" stroke-dasharray="26 18"/>`;
  // the photo itself, shrunk into a frame at (x, y) with width w
  function photo(x, y, w) {
    const k = w / 1920, h = 700 * k;
    return `<rect x="${x - 22}" y="${y - 22}" width="${w + 44}" height="${h + 44}" rx="10" fill="#B7793F" stroke="${INK}" stroke-width="8"/>` +
      `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 1920 700"><rect width="1920" height="700" fill="#D8EEF7"/>` +
      S.sun(1790, 96, 54) + S.flat(G - 120) + family() + `</svg>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="6"/>`;
  }

  const book = {
    title: '这是我们家', word: '这是', cars: ['wajueji', 'kache', 'huoche', 'jingche', 'xiaoche', 'xiaofangche', 'tuolaji', 'jiuhuche'],
    sub: '{挖}一家的故事　新词：这是',
    cover: {
      label: '红屋顶的家门口，八辆车站成两排准备拍照：后排是{拖:车}、{校:车}、{救:车}和{消:车}，{校}和{救}在中间，前排是{警:车}、{卡:车}、{火:车}和{挖:车}，{卡}在{警}和{火}中间。',
      scene: sky() + S.flat(G - 120) + family(),
      note: '陪读提示：每次读到“这是”，就用手指一指画面里的车。'
    },
    pages: [
      {
        lines: ['这是我，{挖}！', '今天要拍全家照。'],
        label: '{挖:车}在家门口笑着，旁边架着一台相机，一只小黄鸟停在相机上。',
        scene: yard(A('wajueji', { cx: 920, base: G, w: 640 }) + bird(camTop(1700, G).x, camTop(1700, G).y, 1.2, { flip: true })),
        note: '挖掘机就是你！指一指：这是谁？'
      },
      (() => {
        const o = { cx: 980, base: G, w: 560 }, b = S.at('kache', o, 'bell');
        return {
          lines: ['这是{卡}，', '叮铃铃，叮铃铃！'],
          label: '{卡:车}从左边开过来，车顶的铃铛叮铃铃地响。',
          scene: yard(A('kache', o) + S.sfx('叮铃铃！', b.x + 20, b.y - 70, 90, -6) + S.motion(560, G - 120, 0, 3, 110)),
          note: '指着小卡车问：这是谁？一起学铃声：叮铃铃！'
        };
      })(),
      {
        lines: ['这是{火}，', '呜——开来了！'],
        label: '{火:车}在一段铁轨上开过来，烟囱冒着白烟。',
        scene: yard(rails(560, 1500) + A('huoche', { cx: 1020, base: G, w: 620 }) + S.sfx('呜——', 1380, 230, 96, -4) + S.motion(600, G - 150, 0, 3, 110)),
        note: '这是谁？学火车叫：呜——'
      },
      {
        lines: ['这是{警}，', '“别着急，慢慢来。”'],
        label: '{警:车}亮着红蓝警灯，慢慢地开过来，笑着说话。',
        scene: yard(A('jingche', { cx: 1000, base: G, w: 580, lights: true })),
        note: '这是谁？学一学：别着急，慢慢来。'
      },
      (() => {
        const hill = S.makeHill({ x0: 250, y0: 240, x1: 1250, y1: G });
        return {
          lines: ['这是{校}，', '从山顶上开下来。'],
          label: '{校:车}从高高的山坡上慢慢开下来，山顶上是{校}的小房子，蓝色的屋顶。',
          scene: sky() + hill.draw() + S.house(150, 240, 0.55).replace(/#DD3B26/g, '#3F7BD6') + // 校车's own house: a blue roof, not our red one
           
            A('xiaoche', { cx: 820, base: hill.y(820), rot: hill.angle(820), w: 520 }) + camera(1700, G),
          note: '这是谁？校车住在哪里？（山顶上）'
        };
      })(),
      (() => {
        const o = { cx: 760, base: G, w: 600 }, h = S.at('xiaofangche', o, 'hoseOut');
        return {
          lines: ['这是{消}，', '喷水真好玩！'],
          label: '{消:车}一边开一边用水管往天上喷水，水花里有一道小彩虹。',
          scene: yard(rainbow(1300, G, 260) + A('xiaofangche', o) + spray(h, { x: 1380, y: G - 40 }, 220), { cam: false }),
          note: '这是谁？水里有什么颜色？'
        };
      })(),
      (() => {
        const o = { cx: 1180, base: G, w: 560 };
        return {
          lines: ['这是{拖}，', '突突突，带来一车花。'],
          label: '{拖:车}拉着一个装满花的小木车开过来，烟囱冒出小圆圈。',
          scene: yard(flowerCart(o) + A('tuolaji', o) + S.sfx('突突突', 1420, 150, 80, -6), { cam: false }),
          note: '这是谁？学拖拉机的声音：突突突！'
        };
      })(),
      {
        lines: ['这是{救}，', '嘀嘟，嘀嘟，来啦！'],
        label: '{救:车}开过来，车顶的蓝灯一闪一闪。',
        scene: yard(A('jiuhuche', { cx: 1000, base: G, w: 600, lights: true }) + S.sfx('嘀嘟！', 1300, 240, 90, -6) + S.motion(560, G - 130, 0, 3, 110)),
        note: '这是谁？学救护车的声音：嘀嘟，嘀嘟！'
      },
      (() => {
        const b = S.at('kache', KACHE_HIDDEN, 'bell');
        return {
          lines: ['大家站好，要拍照了。', '咦，{卡}呢？'],
          hide: ['kache'], // hidden behind 校车 on purpose: only its bell peeks over the roof
          label: '七辆车在家门口站成两排准备拍照，前排{警}和{火}中间空着。{挖}很惊讶。仔细看，{校:车}车顶后面露出一个小铃铛。',
          scene: sky() + S.flat(G - 120) + family({ kache: 'hidden', expr: { wajueji: 'surprised' } }) +
            spot() + S.sfx('？', 700, 650, 150, 0),
          note: '小卡车去哪儿了？找一找，哪里有一个小铃铛？'
        };
      })(),
      (() => {
        const b = S.at('kache', KACHE_HIDDEN, 'bell');
        return {
          lines: ['叮铃铃……', '声音从后面来。'],
          hide: ['kache'], // still behind 校车: the bell rings over the roof
          label: '{校:车}车顶后面，小铃铛叮铃铃地响。大家都回头去看。',
          scene: sky() + S.flat(G - 120) +
            family({ kache: 'hidden', expr: { wajueji: 'surprised', jiuhuche: 'surprised', jingche: 'surprised', huoche: 'surprised' } }) +
            spot() + S.sfx('叮铃铃……', b.x + 150, b.y - 60, 64, -4),
          note: '铃声是从哪里来的？'
        };
      })(),
      (() => {
        // close-up of the school bus: 小卡车 is behind it (where the bell was), its cab and sad face sticking out at the back end.
        // {救} has come round to that end and looks.
        const ll = { cx: 760, base: G + 20, w: 400, flip: true, expr: 'sad' };
        return {
          lines: ['{救}说：“让我看看。”', '{卡}被挡住了！'],
          label: '{救:车}开到大大的{校:车}后面，探头一看：{卡}就躲在{校:车}后面，只露出车头，又小又难过。',
          scene: sky() + S.flat(G) +
            A('kache', ll) + A('xiaoche', { cx: 1180, base: G + 40, w: 760 }) +
            A('jiuhuche', { cx: 300, base: G + 60, w: 480, expr: 'surprised' }),
          note: '小卡车躲在哪里？为什么难过？（太小了，被大车挡住了）'
        };
      })(),
      (() => {
        // the empty place in the front row; {卡} comes from the left (from behind the bus), {挖} on the right points at the place
        const o = { cx: 1500, base: G + 90, w: 600, flip: true }, bk = S.at('wajueji', o, 'bucket');
        const sx = 900;
        return {
          lines: ['{挖}说：“{卡}，来！', '这是你的位置！”'],
          label: '草地上画着白圈，那是前排正中间空着的位置。{挖:车}用长手臂指着它，{卡}从左边开心地开过来，头上有小红心。',
          scene: sky() + S.flat(G - 120) +
            `<ellipse cx="${sx}" cy="${G + 80}" rx="240" ry="40" fill="#A8DA80" stroke="#FFFFFF" stroke-width="10" stroke-dasharray="26 18"/>` +
            A('wajueji', o) + S.arrow(bk.x - 40, bk.y + 10, sx + 130, G + 60, bk.x - 120, bk.y - 60) +
            A('kache', { cx: 360, base: G + 100, w: 460 }) + S.motion(40, G - 20, 0, 3, 70) +
            S.heart(380, G - 230, 1.2) + S.heart(480, G - 270, 0.8),
          note: '指一指：小卡车的位置在哪里？'
        };
      })(),
      {
        lines: ['小鸟一按，咔嚓！', '这是我们家！'],
        label: '全家照：八辆车都笑着，{卡}在前排中间。小鸟按完相机，开心地飞了起来。',
        scene: sky() + S.flat(G - 120) + family() +
          S.sfx('咔嚓！', 900, 150, 120, -4) + camera(1835, 692, 0.45, { flash: true }) + bird(camTop(1835, 692, 0.45).x, camTop(1835, 692, 0.45).y, 0.8, { flip: true }),
        note: '数一数，照片里有几辆车？'
      },
      {
        lines: ['照片挂在墙上，', '这是我们家。'],
        label: '晚上屋里，墙上挂着那张全家照，窗外有月亮和星星。{挖}和{卡}在照片下面，困了。',
        scene: `<rect x="0" y="0" width="1920" height="700" fill="#F2DDBA"/>` +
          `<rect x="0" y="560" width="1920" height="140" fill="#C8955E" stroke="${INK}" stroke-width="8"/>` +
          `<rect x="1500" y="90" width="300" height="250" rx="14" fill="#1F2A55" stroke="${INK}" stroke-width="8"/>` +
          S.moon(1700, 170, 40) + S.stars([[1570, 140, 0.6], [1620, 260, 0.5], [1760, 280, 0.5]]) +
          `<line x1="1650" y1="94" x2="1650" y2="336" stroke="${INK}" stroke-width="6"/><line x1="1504" y1="215" x2="1796" y2="215" stroke="${INK}" stroke-width="6"/>` +
          photo(330, 46, 880) +
          A('wajueji', { cx: 620, base: 690, w: 420, expr: 'sleepy' }) + A('kache', { cx: 1100, base: 690, w: 340, flip: true, expr: 'sleepy' }),
        note: '拿出你们家的照片，一起说：“这是＿＿。”'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“这是”？',
      note: '答案：正文里一共 11 个“这是”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(0 40)">${photo(40, 120, 540)}</g>
        <path d="M 470 560 L 380 430 M 340 470 L 380 425 L 430 450" fill="none" stroke="${INK}" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 470 560 L 380 430 M 340 470 L 380 425 L 430 450" fill="none" stroke="#D42C18" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'zheshi' }, book));
})();

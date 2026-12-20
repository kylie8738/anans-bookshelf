/* 《一铲，一铲》 可定制书架 17 · 新词：一  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车
   路上有一个大坑，{卡}过不去。{挖}的铲斗一次只能挖一铲，一铲一铲把坑填平了。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320', DIRT = '#A9774A', DIRT_DARK = '#7A5634', HOLE = '#5A3D26';
  const sky = () => S.sky() + S.sun(1790, 96, 54) + S.cloud(420, 110, 1) + S.cloud(1120, 80, 0.8);

  // ---------- {挖} with its long arm in any pose ----------
  // The car is drawn as usual, but its own arm is cut away and a new arm is drawn behind the body:
  // shoulder (330,196) -> elbow -> wrist, in the car's 600 x 340 canvas (facing right; flip mirrors it).
  // rot turns the bucket around the wrist (0 = as drawn, opening to the left; 90 = opening up; -70 = tipping out).
  // load: 'dirt' = a scoop of earth in the bucket. Returns { svg, P(x,y) -> scene point, mouth = scene point of the bucket's opening }
  let clipN = 0;
  const limb = (d, color, w) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hub = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F2C230" stroke="${INK}" stroke-width="6"/>` +
    [0, 120, 240].map(a => { const t = (a - 90) * Math.PI / 180; return `<circle cx="${x + Math.cos(t) * r * 0.45}" cy="${y + Math.sin(t) * r * 0.45}" r="${r * 0.14}" fill="${INK}"/>`; }).join('');
  function digger(o, { elbow = [434, 74], wrist = [497, 204], rot = 0, load = '' } = {}) {
    const w = o.w, h = w * 340 / 600, k = w / 600, id = 'yiarm' + (++clipN), body = Family.heroColor().body;
    const [sx, sy] = [330, 196], [ex, ey] = elbow, [wx, wy] = wrist;
    const P = (X, Y) => ({ x: o.cx - w / 2 + (o.flip ? 600 - X : X) * k, y: o.base - (330 - Y) * k });
    const t = rot * Math.PI / 180, turn = ([X, Y]) => [wx + (X - 497) * Math.cos(t) - (Y - 204) * Math.sin(t), wy + (X - 497) * Math.sin(t) + (Y - 204) * Math.cos(t)];
    const m = turn([462, 228]);
    const inBucket = load === 'dirt'
      ? `<ellipse cx="468" cy="228" rx="26" ry="46" transform="rotate(18 468 228)" fill="${DIRT}" stroke="${INK}" stroke-width="7"/>` +
        `<circle cx="458" cy="214" r="6" fill="${DIRT_DARK}"/><circle cx="462" cy="244" r="5" fill="${DIRT_DARK}"/>`
      : '';
    const bucket = `<g transform="translate(${wx - 497} ${wy - 204}) rotate(${rot} 497 204)">` + inBucket +
      `<path d="M 486 190 Q 556 196 548 254 Q 536 292 488 286 L 462 264 Z" fill="#9A958E" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      `<path d="M 466 262 L 440 252 L 470 274 Z M 474 276 L 448 272 L 480 284 Z" fill="#D5D3CF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`;
    const px = sx + (ex - sx) * 0.55, py = sy + (ey - sy) * 0.55;
    const arm = `<line x1="350" y1="252" x2="${px}" y2="${py}" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>` +
      `<line x1="350" y1="252" x2="${px}" y2="${py}" stroke="#D5D3CF" stroke-width="9" stroke-linecap="round"/>` +
      limb(`M ${sx} ${sy} L ${ex} ${ey} L ${wx} ${wy}`, body, 30) + hub(ex, ey, 11) + bucket + hub(wx, wy, 10);
    const keep = o.flip ? `<rect x="${248 * k}" y="${-2000}" width="${4000}" height="${4000}"/>` : `<rect x="${-4000}" y="${-2000}" width="${4000 + 352 * k}" height="${4000}"/>`;
    const svg = `<g transform="translate(${o.cx} ${o.base}) translate(${-w / 2} ${-h * 330 / 340})">` +
      `<defs><clipPath id="${id}" clipPathUnits="userSpaceOnUse">${keep}</clipPath></defs>` +
      `<svg width="${w}" height="${h}" viewBox="0 0 600 340" overflow="visible">${o.flip ? `<g transform="translate(600 0) scale(-1 1)">${arm}</g>` : arm}</svg>` +
      `<g clip-path="url(#${id})">${Cars.draw('wajueji', Object.assign({}, o, { width: w, cx: undefined, base: undefined }))}</g></g>`;
    return { svg, P, mouth: P(m[0], m[1]) };
  }

  // ---------- the road, the hole and the earth ----------
  const PIT = { cx: 760, rx: 230 }, DEPTH = 120, INSET = 54;
  // the big hole in the road, seen from the side. fill: 0 = empty … 1 = full (a little heap); pressed: flat and smooth
  function pit(fill = 0, { pressed = false } = {}) {
    const { cx, rx } = PIT, bot = G + DEPTH;
    const xl = (y) => cx - rx + INSET * (y - G) / DEPTH, xr = (y) => cx + rx - INSET * (y - G) / DEPTH;
    let s = `<path d="M ${cx - rx} ${G} L ${xl(bot)} ${bot} L ${xr(bot)} ${bot} L ${cx + rx} ${G} Z" fill="${HOLE}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
    if (pressed) // filled and pressed flat: the road goes on over it, with a patch of new earth
      return s.replace(HOLE, DIRT) + `<rect x="${cx - rx - 4}" y="${G}" width="${2 * rx + 8}" height="44" fill="#BFA27C" stroke="${INK}" stroke-width="7"/>` +
        [[-0.5, 0.5], [-0.1, 0.75], [0.3, 0.45], [0.1, 0.2]].map(([dx, dy]) => `<circle cx="${cx + dx * rx}" cy="${G + 44 + (DEPTH - 44) * dy}" r="7" fill="${DIRT_DARK}"/>`).join('');
    if (fill > 0) {
      const ly = bot - DEPTH * Math.min(1, fill), bump = pressed ? 0 : fill >= 1 ? 34 : 16;
      s += `<path d="M ${xl(ly)} ${ly} L ${xl(bot)} ${bot} L ${xr(bot)} ${bot} L ${xr(ly)} ${ly} Q ${cx} ${ly - bump * 2} ${xl(ly)} ${ly} Z" fill="${pressed ? '#9C6B40' : DIRT}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
        (pressed ? '' : [[-0.5, 0.35], [-0.15, 0.6], [0.2, 0.3], [0.5, 0.55], [0, 0.15]].map(([dx, dy]) =>
          `<circle cx="${cx + dx * rx}" cy="${ly + (bot - ly) * dy}" r="7" fill="${DIRT_DARK}"/>`).join(''));
    }
    return s;
  }
  const road = () => S.road(-20, PIT.cx - PIT.rx + 4, G) + S.road(PIT.cx + PIT.rx - 4, 1940, G);
  // the pile of earth at the roadside; s gets smaller as it is used up
  const PILE = 1730;
  const pile = (s = 1) => s > 0 ? S.dirt(PILE, G, s) : '';
  const scene = (extra = '', { fill = 0, pressed = false, pileS = 1.15 } = {}) => sky() + S.flat(G) + pile(pileS) + road() + pit(fill, { pressed }) + extra;
  // earth falling out of the bucket into the hole
  const falling = (p, to = G + 40) => {
    let s = '';
    for (let i = 0; i < 5; i++) {
      const y = p.y + 30 + i * (to - p.y - 30) / 5, x = p.x + (i % 2 ? 18 : -14) + i * 3;
      s += `<circle cx="${x}" cy="${y}" r="${16 - i}" fill="${DIRT}" stroke="${INK}" stroke-width="5"/>`;
    }
    return s;
  };

  // {卡} waiting at the edge of the hole (left), facing right
  const KACHE = { cx: 390, base: G, w: 380 };
  // {挖}'s two places: tipping earth into the hole (facing left), and scooping at the pile (facing right)
  const WA = { cx: 1270, base: G, w: 520 };
  const dump = (expr = 'happy', load = 'dirt') => digger(Object.assign({}, WA, { flip: true, expr }), { elbow: [560, -40], wrist: [720, 70], rot: -70, load });
  const scoop = (expr = 'happy') => digger(Object.assign({}, WA, { expr }), { elbow: [580, 60], wrist: [760, 230], rot: 95, load: 'dirt' });

  const book = {
    title: '一铲，一铲', word: '一', cars: ['wajueji', 'kache'],
    sub: '{挖}和{卡}的故事　新词：一',
    cover: (() => {
      const d = scoop();
      return {
        label: '路上有一个大坑，坑里已经填了一点土。{挖:车}在路边的土堆前，铲斗里装着满满一铲土；{卡:车}在坑的左边看着。',
        scene: scene(A('kache', KACHE) + d.svg, { fill: 0.4 }),
        note: '陪读提示：指一指铲斗：这是“一铲土”。'
      };
    })(),
    pages: [
      {
        lines: ['路上有一个大坑，', '{卡}过不去了。'],
        label: '路中间有一个又大又深的坑。{卡:车}停在坑的左边，很着急。路边有一堆土。',
        scene: scene(A('kache', Object.assign({ expr: 'worried' }, KACHE)) + S.sweat(KACHE.cx + 120, G - 230, 1.3)),
        note: '指一指：坑在哪里？小卡车为什么过不去？'
      },
      (() => {
        const o = Object.assign({ expr: 'sad' }, KACHE), b = S.at('kache', o, 'bell');
        return {
          lines: ['叮铃铃，叮铃铃！', '{卡}好着急。'],
          label: '{卡:车}摇着车顶的铃铛叫人帮忙，叮铃铃。',
          scene: scene(A('kache', o) + S.sfx('叮铃铃！', b.x + 40, b.y - 60, 84, -6)),
          note: '一起摇铃铛：叮铃铃！谁会来帮忙？'
        };
      })(),
      {
        lines: ['{挖}开来了：', '“别怕，我来填！”'],
        label: '{挖:车}从右边开过来，笑着对{卡}说话。',
        scene: scene(A('kache', Object.assign({ expr: 'surprised' }, KACHE)) + A('wajueji', Object.assign({ flip: true }, WA)) + S.motion(1600, G - 170, 180, 3, 110)),
        note: '挖掘机来了！它要用什么来填坑？'
      },
      (() => {
        const o = Object.assign({ flip: true, expr: 'surprised' }, WA);
        return {
          lines: ['路边有一堆土，', '可是坑太大了！'],
          label: '{挖:车}回头看看路边的一堆土，又看看大大的坑。{卡}在坑的左边等着。',
          scene: scene(A('kache', KACHE) + A('wajueji', o) + S.arrow(1700, G - 150, 820, G - 30, 1250, 20)),
          note: '指一指：土在哪里？坑在哪里？'
        };
      })(),
      (() => {
        const d = scoop();
        return {
          lines: ['{挖}的铲斗不大，', '一次只能挖一铲。'],
          label: '{挖:车}转过身，在土堆里挖起满满一铲土，铲斗里的土冒出来了。',
          scene: scene(A('kache', KACHE) + d.svg + S.sfx('嘿！', 1560, 220, 90, 6)),
          note: '指一指铲斗：一铲土有多少？'
        };
      })(),
      (() => {
        const d = dump();
        return {
          lines: ['一铲土，倒进坑里，', '哗啦！'],
          label: '{挖:车}转回来，长手臂伸到坑上面，铲斗一歪，一铲土哗啦啦掉进坑里。',
          scene: scene(A('kache', KACHE) + d.svg + falling(d.mouth) + S.sfx('哗啦！', 640, 250, 96, -6), { fill: 0.12, pileS: 1.1 }),
          note: '一起说：哗啦！'
        };
      })(),
      (() => {
        const d = dump();
        return {
          lines: ['再一铲土，倒进坑里，', '哗啦！'],
          label: '又是一铲土，哗啦啦掉进坑里。坑底多了一层土。',
          scene: scene(A('kache', KACHE) + d.svg + falling(d.mouth) + S.sfx('哗啦！', 640, 250, 96, -6), { fill: 0.25, pileS: 1.05 }),
          note: '坑里的土多了还是少了？'
        };
      })(),
      (() => {
        const d = dump();
        return {
          lines: ['一铲，一铲，又一铲，', '坑变小了！'],
          label: '{挖:车}一铲一铲地倒土，坑里的土越来越高，路边的土堆越来越小。{卡}笑了。',
          scene: scene(A('kache', KACHE) + d.svg + falling(d.mouth, G - 20) +
            S.sfx('哗啦！', 560, 200, 76, -8) + S.sfx('哗啦！', 760, 290, 76, 4), { fill: 0.65, pileS: 0.8 }),
          note: '一起数：一铲，一铲，又一铲！'
        };
      })(),
      (() => {
        const d = dump('worried'), o = Object.assign({}, KACHE), b = S.at('kache', o, 'bell');
        return {
          lines: ['{挖}好累，流汗了。', '{卡}摇铃铛：叮铃铃！'],
          label: '坑快填满了。{挖:车}累得流汗，{卡:车}在旁边摇铃铛给{挖}加油。',
          scene: scene(A('kache', o) + d.svg + falling(d.mouth, G - 40) + S.sweat(1232, 392, 1.6) + S.sweat(1204, 436, 1.1) +
            S.sfx('叮铃铃！', b.x + 20, b.y - 60, 80, -6), { fill: 0.85, pileS: 0.6 }),
          note: '挖掘机累了。我们怎么给它加油？'
        };
      })(),
      (() => {
        const d = dump('happy');
        return {
          lines: ['最后一铲！', '坑填满了！'],
          label: '最后一铲土倒下去，坑满了，还鼓起一个小土包。土堆没有了。',
          scene: scene(A('kache', Object.assign({ expr: 'surprised' }, KACHE)) + d.svg + falling(d.mouth, G - 60), { fill: 1, pileS: 0 }),
          note: '土堆去哪儿了？（都填进坑里了）'
        };
      })(),
      (() => {
        // {挖} has driven up to the filled hole and presses it flat with the bottom of its bucket
        const o = { cx: 1000, base: G, w: 520, flip: true }, d = digger(o, { elbow: [450, 90], wrist: [560, 246], rot: 0 });
        return {
          lines: ['{挖}用铲斗压一压，', '路平平的。'],
          label: '{挖:车}开到填好的地方，用铲斗把土压平。{卡}在旁边看。',
          scene: scene(A('kache', KACHE) + d.svg + S.sfx('咚咚！', 860, 320, 84, -6), { fill: 1, pressed: true, pileS: 0 }),
          note: '学一学：压一压，压一压！'
        };
      })(),
      {
        lines: ['{卡}开过去了，', '叮铃铃，叮铃铃！'],
        label: '{卡:车}开开心心地从填平的路上开过去，{挖:车}在后面笑着看。',
        scene: scene(A('wajueji', { cx: 290, base: G, w: 460 }) + A('kache', { cx: 1000, base: G, w: 380 }) + S.motion(770, G - 120, 0, 3, 100) +
          S.sfx('叮铃铃！', 1110, 260, 80, -6), { fill: 1, pressed: true, pileS: 0 }),
        note: '小卡车过去了！它开心吗？'
      },
      {
        lines: ['一铲，一铲，', '大坑不见了！'],
        label: '{挖:车}和{卡:车}在修好的路上靠在一起，头上有小红心。',
        scene: scene(A('wajueji', { cx: 1180, base: G, w: 540, flip: true }) + A('kache', { cx: 760, base: G, w: 400 }) +
          S.heart(960, 170, 1.4) + S.heart(1060, 120, 0.9), { fill: 1, pressed: true, pileS: 0 }),
        note: '大坑是怎么不见的？（一铲一铲填平的）'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“一”？',
      note: '答案：正文里一共 13 个“一”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <path d="M 120 470 Q 310 380 500 470 Z" fill="${DIRT}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>
        <g transform="translate(-130 -36) scale(1.1)">
          <ellipse cx="350" cy="290" rx="120" ry="44" fill="${DIRT}" stroke="${INK}" stroke-width="9"/>
          <circle cx="320" cy="280" r="9" fill="${DIRT_DARK}"/><circle cx="390" cy="292" r="8" fill="${DIRT_DARK}"/>
          <path d="M 230 300 Q 240 420 350 420 Q 460 420 470 300 Z" fill="#9A958E" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>
          <path d="M 470 300 L 560 150" stroke="${INK}" stroke-width="44" stroke-linecap="round"/>
          <path d="M 470 300 L 560 150" stroke="#DD3B26" stroke-width="28" stroke-linecap="round"/>
        </g>
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'yi' }, book));
})();

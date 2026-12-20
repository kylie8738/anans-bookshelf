/* 《小鸟》 可定制书架 · 新词：小鸟  (故事: docs/十个新故事.md 第 6 个)
   用到的车：挖掘机、小卡车、消防车
   {消}、{挖}、{卡}。大风把一只小鸟吹下鸟窝，{挖}用铲斗轻轻托起小鸟，{卡}陪着，{消}的梯子帮忙送回鸟窝。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320';
  const day = (extra = '') => S.sky() + S.sun(1780, 100, 56) + S.cloud(300, 100, 0.9) + S.flat(G) + extra;

  // ---------- props ----------
  const CHICK = '#FFD34E', CHICK_BELLY = '#FFF1B8', MOM = '#E9773C', MOM_BELLY = '#FFD9B0', BEAK = '#FF9F2E', PINK = '#F59AA6';
  const WOOD = '#B7793F', LEAF = '#4E9A3A', NEST = '#A8743F', NEST_DARK = '#7A5634';

  // a round little bird; (x, y) = the middle under its feet. flip: looks left.
  // pose: happy (smiling eyes) | look (open eyes) | sad (open eyes, brows, a tear) | sing (beak open, happy eyes)
  // fly: wings up, no feet. mom: the bigger orange mother bird
  function bird(x, y, s = 1, { flip = false, pose = 'look', fly = false, mom = false } = {}) {
    const d = flip ? -1 : 1, sw = Math.max(4, 5.5 * s);
    const col = mom ? MOM : CHICK, belly = mom ? MOM_BELLY : CHICK_BELLY;
    const cx = x, cy = y - 30 * s, R = 28 * s;
    const P = (dx, dy) => `${cx + dx * d * s} ${cy + dy * s}`;
    const ex = cx + 11 * d * s, ey = cy - 8 * s;
    const open = pose === 'sing' || pose === 'sad';
    const beak = open
      ? `<path d="M ${P(24, -6)} L ${P(44, -4)} L ${P(25, 1)} Z" fill="${BEAK}" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>` +
        `<path d="M ${P(24, 5)} L ${P(40, 10)} L ${P(23, 12)} Z" fill="${BEAK}" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>`
      : `<path d="M ${P(24, -6)} L ${P(44, 0)} L ${P(24, 6)} Z" fill="${BEAK}" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>`;
    const eye = pose === 'happy' || pose === 'sing'
      ? `<path d="M ${ex - 6 * s} ${ey + 2 * s} Q ${ex} ${ey - 7 * s} ${ex + 6 * s} ${ey + 2 * s}" fill="none" stroke="${INK}" stroke-width="${sw * 0.8}" stroke-linecap="round"/>`
      : `<circle cx="${ex}" cy="${ey}" r="${5 * s}" fill="${INK}"/><circle cx="${ex + 1.6 * d * s}" cy="${ey - 1.8 * s}" r="${1.7 * s}" fill="#FFFFFF"/>`;
    const sad = pose === 'sad'
      ? `<path d="M ${ex - 9 * d * s} ${ey - 13 * s} L ${ex + 5 * d * s} ${ey - 9 * s}" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>` +
        `<path d="M ${ex - 3 * d * s} ${ey + 8 * s} q ${4 * s} ${7 * s} 0 ${10 * s} q ${-4 * s} ${-3 * s} 0 ${-10 * s} Z" fill="#7FC4EE" stroke="${INK}" stroke-width="${sw * 0.45}"/>`
      : '';
    const wing = fly
      ? `<path d="M ${P(4, -16)} Q ${P(-6, -66)} ${P(-58, -60)} Q ${P(-46, -48)} ${P(-54, -38)} Q ${P(-38, -34)} ${P(-42, -22)} Q ${P(-22, -22)} ${P(-10, -6)} Z" fill="${col}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`
      : `<path d="M ${P(-16, -2)} Q ${P(-10, 18)} ${P(8, 12)} Q ${P(2, -6)} ${P(-16, -2)} Z" fill="${col}" stroke="${INK}" stroke-width="${sw * 0.8}" stroke-linejoin="round"/>`;
    const farWing = fly ? `<path d="M ${P(-6, -22)} Q ${P(-10, -70)} ${P(-40, -78)} Q ${P(-34, -60)} ${P(-40, -50)} Q ${P(-24, -44)} ${P(-24, -30)} Z" fill="${col}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` : '';
    const feet = fly ? '' : [-7, 7].map(k => `<path d="M ${cx + k * s} ${y - 4 * s} V ${y} M ${cx + (k - 5) * s} ${y} H ${cx + (k + 5) * s}" stroke="${BEAK}" stroke-width="${Math.max(3, 4 * s)}" stroke-linecap="round"/>`).join('');
    return `<g>` + farWing +
      `<path d="M ${P(-24, -4)} L ${P(-46, -16)} L ${P(-42, 4)} Z" fill="${col}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
      feet +
      `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${col}" stroke="${INK}" stroke-width="${sw}"/>` +
      `<ellipse cx="${cx + 6 * d * s}" cy="${cy + 9 * s}" rx="${15 * s}" ry="${12 * s}" fill="${belly}"/>` +
      `<path d="M ${P(-2, -27)} q ${-4 * d * s} ${-12 * s} ${6 * d * s} ${-14 * s} M ${P(4, -27)} q ${4 * d * s} ${-10 * s} ${12 * d * s} ${-8 * s}" fill="none" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>` +
      wing + beak + eye + sad +
      (pose === 'sad' ? '' : `<circle cx="${cx + 13 * d * s}" cy="${cy + 4 * s}" r="${4 * s}" fill="${PINK}" opacity=".8"/>`) + `</g>`;
  }

  // a nest; (x, y) = middle of its rim. inside = birds drawn first so the nest hides their feet
  function nest(x, y, s = 1, inside = '') {
    const twigs = [[-70, 8, -20, 30], [-40, 30, 30, 22], [10, 12, 70, 14], [-60, 22, -10, 44], [20, 36, 62, 26]]
      .map(([a, b, c, e]) => `<path d="M ${x + a * s} ${y + b * s} L ${x + c * s} ${y + e * s}" stroke="${NEST_DARK}" stroke-width="${5 * s}" stroke-linecap="round"/>`).join('');
    return `<ellipse cx="${x}" cy="${y}" rx="${86 * s}" ry="${16 * s}" fill="${NEST_DARK}" stroke="${INK}" stroke-width="${6 * s}"/>` + inside +
      `<path d="M ${x - 92 * s} ${y} Q ${x - 84 * s} ${y + 56 * s} ${x} ${y + 58 * s} Q ${x + 84 * s} ${y + 56 * s} ${x + 92 * s} ${y} Q ${x} ${y + 18 * s} ${x - 92 * s} ${y} Z" fill="${NEST}" stroke="${INK}" stroke-width="${7 * s}" stroke-linejoin="round"/>` + twigs;
  }
  // n baby birds sitting in the nest
  const chicks = (x, y, s = 1, n = 3, pose = 'happy') =>
    [[-50, false], [0, false], [50, true]].slice(0, n).map(([dx, f], i) =>
      bird(x + (n === 2 ? (i ? 28 : -28) : dx) * s, y + 24 * s, 0.85 * s, { flip: n === 2 ? !!i : f, pose })).join('');

  // the big tree: trunk at tx, a branch going left to bx at height by; the nest sits on the branch at NX
  function bigTree(tx, bx, by) {
    const cy = by - 140;
    const blobs = [[30, -60, 200], [-110, 10, 110], [190, 20, 140], [100, 110, 110], [-20, 90, 95]];
    const branch = `M ${tx} ${by + 22} Q ${(tx + bx) / 2} ${by + 12} ${bx} ${by}`;
    return `<rect x="${tx - 36}" y="${by - 40}" width="72" height="${G - by + 40}" fill="${WOOD}" stroke="${INK}" stroke-width="7"/>` +
      `<path d="${branch}" fill="none" stroke="${INK}" stroke-width="40" stroke-linecap="round"/>` +
      `<path d="${branch}" fill="none" stroke="${WOOD}" stroke-width="26" stroke-linecap="round"/>` +
      `<ellipse cx="${bx - 6}" cy="${by - 22}" rx="26" ry="13" fill="${LEAF}" stroke="${INK}" stroke-width="5" transform="rotate(-40 ${bx - 6} ${by - 22})"/>` +
      blobs.map(([dx, dy, r]) => `<circle cx="${tx + dx}" cy="${cy + dy}" r="${r}" fill="${INK}" stroke="${INK}" stroke-width="16"/>`).join('') +
      blobs.map(([dx, dy, r]) => `<circle cx="${tx + dx}" cy="${cy + dy}" r="${r}" fill="${LEAF}"/>`).join('') +
      `<path d="M ${tx - 60} ${cy + 20} q 20 -16 40 0 M ${tx + 100} ${cy - 50} q 20 -16 40 0 M ${tx + 150} ${cy + 80} q 20 -16 40 0" fill="none" stroke="#2F6E2A" stroke-width="6" stroke-linecap="round"/>`;
  }
  const branchTop = (tx, bx, by, x) => by + 14 * (x - bx) / (tx - bx) - 12;

  // wind: curly lines blowing to the right
  const wind = (x, y, s = 1) => [[0, 0, 1], [40, 60, 0.8], [-20, 120, 0.9]].map(([dx, dy, k]) => {
    const X = x + dx * s, Y = y + dy * s, L = 200 * k * s;
    return `<path d="M ${X} ${Y} H ${X + L} q ${36 * s} 0 ${36 * s} ${-28 * s} q 0 ${-24 * s} ${-24 * s} ${-24 * s} q ${-18 * s} 0 ${-18 * s} ${18 * s}" fill="none" stroke="${INK}" stroke-width="${7 * s}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join('');
  const grass = (list) => list.map(([x, y = G + 50, s = 1]) =>
    `<path d="M ${x} ${y} l ${8 * s} ${-22 * s} l ${6 * s} ${22 * s} l ${8 * s} ${-18 * s}" fill="none" stroke="#6FB24A" stroke-width="${6 * s}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  // a little music note
  const note = (x, y, s = 1, rot = 0) =>
    `<g transform="rotate(${rot} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${11 * s}" ry="${8 * s}" fill="${INK}" transform="rotate(-20 ${x} ${y})"/>` +
    `<path d="M ${x + 9 * s} ${y - 2 * s} V ${y - 40 * s} q ${12 * s} ${6 * s} ${16 * s} ${18 * s}" fill="none" stroke="${INK}" stroke-width="${5 * s}" stroke-linecap="round"/></g>`;

  // {挖} stretching his long arm up: turn the whole arm around the shoulder (330, 196)
  const SHOULDER = [330, 196];
  const turn = ([x, y], deg) => {
    const t = -deg * Math.PI / 180, dx = x - SHOULDER[0], dy = y - SHOULDER[1];
    return [SHOULDER[0] + dx * Math.cos(t) - dy * Math.sin(t), SHOULDER[1] + dx * Math.sin(t) + dy * Math.cos(t)];
  };
  function ananUp(o, deg = 40) {
    const svg = A('wajueji', o);
    const p = svg.indexOf('<line x1="350" y1="252"'), a = svg.indexOf('<path d="M 330 196 L 434 74'), b = svg.indexOf('<rect x="154" y="254"');
    if (p < 0 || a < p || b < a) return svg; // drawing changed: fall back to the normal arm
    // the arm turns up; the little piston is left out (it would stick out on its own)
    return svg.slice(0, p) + `<g transform="rotate(${-deg} ${SHOULDER[0]} ${SHOULDER[1]})">` + svg.slice(a, b) + '</g>' + svg.slice(b);
  }
  // the top of the raised bucket
  const bucketUp = (o, deg = 40) => S.at('wajueji', o, turn([520, 196], deg));
  // where something rests in the (normal) bucket, like a little bed
  const inBucket = (o) => S.at('wajueji', o, [506, 262]);
  // the front of the bucket, drawn over the bird so it sits inside like in a little bed
  const cup = (o) => {
    const q = (x, y) => { const p = S.at('wajueji', o, [x, y]); return p.x + ' ' + p.y; };
    return `<path d="M ${q(464, 238)} Q ${q(508, 258)} ${q(552, 236)} L ${q(548, 254)} Q ${q(536, 292)} ${q(488, 286)} L ${q(462, 264)} Z" fill="#9A958E" stroke="${INK}" stroke-width="${8 * o.w / 600}" stroke-linejoin="round"/>`;
  };
  const birdInBucket = (o, s, opts) => { const b = inBucket(o); return bird(b.x, b.y, s, opts) + cup(o); };

  // {消}'s ladder aimed at a point (tx, ty) in the scene
  function ladderTo(o, tx, ty) {
    const k = o.w / 600;
    let X = (tx - (o.cx - o.w / 2)) / k; const Y = 330 - (o.base - ty) / k;
    if (o.flip) X = 600 - X;
    const dx = X - 150, dy = 110 - Y;
    return Object.assign({}, o, { ladder: Math.atan2(dy, dx) * 180 / Math.PI, ladderLen: Math.hypot(dx, dy) });
  }
  const tipOf = (o) => S.at('xiaofangche', o, Cars.ladderTip(o.ladder, o.ladderLen));
  const ladderFoot = (o) => S.at('xiaofangche', o, [140, 122]);

  // ---------- the standard tree scene: nest on the long branch ----------
  const TX = 1340, BX = 780, BY = 250, NS = 1.4;
  const NX = 1010, NY = branchTop(TX, BX, BY, NX) - 22 * NS; // nest rim
  const treeScene = (n = 3, extra = '', pose = 'happy') =>
    day(bigTree(TX, BX, BY) + nest(NX, NY, NS, chicks(NX, NY, NS, n, pose)) +
      grass([[160], [460, G + 95], [1560, G + 70], [1820]]) + extra);

  const YE = { cx: 840, base: G, w: 580 };

  const book = {
    id: 'xiaoniao',
    title: '小鸟', word: '小鸟', cars: ['wajueji', 'kache', 'xiaofangche'], sub: '{挖}和{消}的故事　新词：小鸟',
    cover: {
      label: '一棵大树，树枝上有一个鸟窝，里面有两只黄色的小鸟，鸟妈妈在旁边。{挖:车}的铲斗里托着一只小鸟，{消:车}和{卡:车}在旁边。',
      scene: (() => {
        const o = { cx: 700, base: G, w: 540 };
        return treeScene(2, A('xiaofangche', { cx: 250, base: G, w: 520 }) + A('wajueji', o) + birdInBucket(o, 1, { pose: 'happy' }) +
          bird(NX - 280, NY - 20, 1.3, { mom: true, fly: true }) +
          A('kache', { cx: 1660, base: G, w: 430, flip: true }));
      })(),
      note: '陪读提示：每次读到红色的“小鸟”，指一指这两个字，再找一找画面里的小鸟。'
    },
    pages: [
      {
        lines: ['大树上有一个鸟窝，', '鸟窝里有三只小鸟。'],
        label: '一棵大树，长长的树枝上有一个鸟窝，鸟窝里有三只黄色的小鸟，上面写着 1、2、3。',
        scene: treeScene(3, S.numberTag(1, NX - 95, NY - 115, 34) + S.numberTag(2, NX, NY - 150, 34) + S.numberTag(3, NX + 95, NY - 115, 34)),
        note: '指着 1、2、3，一起数一数小鸟。'
      },
      {
        lines: ['风呼呼地吹，', '一只小鸟掉下来了！'],
        label: '大风从左边吹过来，大树在摇，一只小鸟从鸟窝里掉了下来，很害怕。',
        scene: treeScene(2, S.shake(TX + 30, BY - 200, 250) + wind(170, 200, 1.1) + S.sfx('呼呼！', 320, 480, 96, -6) +
          bird(NX - 60, 440, 1.3, { pose: 'sad' }) + S.motion(NX - 40, 330, 90, 3, 50) + S.sfx('啊！', NX - 220, 420, 84, -8), 'look'),
        note: '学一学风声：呼——呼——'
      },
      {
        lines: ['小鸟在草地上，', '叽叽，叽叽，找妈妈。'],
        label: '小鸟坐在草地上，张着嘴叫妈妈。旁边有小草，高高的鸟窝在树上。',
        scene: treeScene(2, grass([[NX - 290, G + 30, 1.3], [NX - 60, G + 40, 1.4], [NX + 120, G + 20, 1.2]]) +
          bird(NX - 160, G + 40, 1.7, { pose: 'sad', flip: true }) +
          S.sfx('叽叽！', NX - 400, G - 130, 84, -8) + S.sfx('叽叽！', NX - 470, G - 30, 70, 6), 'look'),
        note: '学一学小鸟叫：叽叽，叽叽！'
      },
      {
        lines: ['{卡}停下来，', '轻轻地陪着小鸟。'],
        label: '{卡:车}停在小鸟旁边，温柔地看着它，小鸟不那么害怕了。',
        scene: (() => {
          const bx = 960;
          return treeScene(2, A('kache', { cx: 1240, base: G, w: 470, flip: true }) +
            bird(bx, G + 40, 1.6, { pose: 'look' }) + grass([[bx - 120, G + 30, 1.2], [bx + 70, G + 46, 1.1]]) +
            S.heart(1060, 380, 1.1), 'look');
        })(),
        note: '{卡}是怎么陪小鸟的？轻轻地，不吵它。'
      },
      {
        lines: ['{挖}说：“小鸟别怕，', '我送你回家。”'],
        label: '{挖:车}开过来，低下头对草地上的小鸟说话，小鸟抬头看着{挖}。{卡}在旁边。',
        scene: (() => {
          const o = { cx: 520, base: G, w: 560 }, b = S.at('wajueji', o, 'bucket');
          return treeScene(2, A('wajueji', o) + bird(b.x + 150, G + 40, 1.6, { pose: 'look', flip: true }) +
            A('kache', { cx: 1640, base: G, w: 460, flip: true }), 'look');
        })(),
        note: '学一学{挖}说话：小鸟别怕！'
      },
      {
        lines: ['{挖}用铲斗，', '像小床一样托起小鸟。'],
        label: '小鸟{挖}稳稳地坐在{挖}的铲斗里，像躺在小床上，{挖}开心地笑。',
        scene: (() => {
          const o = { cx: 520, base: G, w: 640 }, b = inBucket(o);
          return treeScene(2, A('wajueji', o) + birdInBucket(o, 1.2, { pose: 'happy' }) + S.heart(b.x + 70, b.y - 110, 1) +
            A('kache', { cx: 1640, base: G, w: 470, flip: true }));
        })(),
        note: '铲斗像什么？（小床）'
      },
      {
        lines: ['可是鸟窝太高了，', '{挖}够不着。'],
        label: '{挖}把长手臂举得高高的，铲斗里的小鸟离鸟窝还差好远，{挖}很着急。',
        scene: (() => {
          const o = { cx: 0, base: G, w: 500, expr: 'worried' };
          o.cx = NX - 300 - bucketUp(Object.assign(o, { cx: 0 })).x; const b = bucketUp(o);
          return treeScene(2, ananUp(o) + bird(b.x, b.y + 6, 1, { pose: 'look' }) +
            `<path d="M ${b.x + 30} ${b.y - 80} Q ${b.x + 60} ${NY - 90} ${NX - 120} ${NY - 20}" fill="none" stroke="${INK}" stroke-width="7" stroke-dasharray="6 18" stroke-linecap="round"/>` +
            S.sfx('?', b.x + 170, b.y + 30, 110) + S.sweat(o.cx - 140, 330, 1.2), 'look');
        })(),
        note: '鸟窝在上面，小鸟在下面，还差多远？'
      },
      {
        lines: ['{消}开来了：', '“哈哈，{消}的梯子最长！”'],
        label: '{消:车}从左边开过来，车顶有长长的梯子，笑得很开心。{挖}托着小鸟，转过身看{消}。',
        scene: (() => {
          const ye = { cx: 440, base: G, w: 600 }, si = S.at('xiaofangche', ye, 'siren');
          const o = { cx: 1200, base: G, w: 520, flip: true };
          return treeScene(2, A('xiaofangche', ye) + S.motion(ye.cx - 250, 400, 0, 3, 70) + S.sfx('哈哈！', si.x + 10, si.y - 60, 92, -6) +
            A('wajueji', o) + birdInBucket(o, 1, { pose: 'look', flip: true }), 'look');
        })(),
        note: '谁的梯子最长？'
      },
      {
        lines: ['{挖}扶着梯子，', '{消}把小鸟送上去。'],
        label: '{消}的梯子升到鸟窝旁边，小鸟坐在梯子顶上。{挖}在后面用铲斗扶着梯子下面。',
        scene: (() => {
          const ye = ladderTo(YE, NX - 110, NY + 30), f = ladderFoot(ye), t = tipOf(ye);
          const an = { cx: 0, base: G, w: 520 }; an.cx = f.x - bucketUp(Object.assign(an, { cx: 0 })).x;
          return treeScene(2, A('xiaofangche', ye) + ananUp(an) + bird(t.x - 6, t.y - 10, 1, { pose: 'happy' }) +
            S.heart(t.x - 90, t.y - 60, 0.9) +
            A('kache', { cx: 1660, base: G, w: 430, flip: true }), 'look');
        })(),
        note: '小鸟坐在哪里？（梯子上）'
      },
      {
        lines: ['小鸟回家了！', '鸟妈妈飞回来了。'],
        label: '鸟窝里又有三只小鸟了。橘色的鸟妈妈张开翅膀飞回来，大家在树下开心地看着。',
        scene: treeScene(3, bird(NX - 300, NY - 10, 1.4, { mom: true, fly: true }) + S.motion(NX - 380, NY - 60, 0, 3, 90) +
          A('xiaofangche', { cx: 330, base: G, w: 520 }) + A('wajueji', { cx: 820, base: G, w: 480 }) +
          A('kache', { cx: 1660, base: G, w: 420, flip: true }) + S.heart(NX - 10, NY - 120, 1)),
        note: '鸟窝里现在有几只小鸟？谁飞回来了？'
      },
      {
        lines: ['叽叽叽！三只小鸟一起唱：', '谢谢{挖}，谢谢{消}！'],
        label: '三只小鸟在鸟窝里张嘴唱歌，鸟妈妈站在树枝上，空中有音符。{消}和{挖}在树下笑。',
        scene: treeScene(3, bird(NX - 185, branchTop(TX, BX, BY, NX - 185) + 4, 1.2, { mom: true, pose: 'happy' }) +
          note(NX - 90, NY - 120, 1, -10) + note(NX + 10, NY - 150, 1.1, 10) + note(NX + 100, NY - 120, 0.9) +
          S.sfx('叽叽叽！', NX - 470, NY - 20, 84, -8) +
          A('xiaofangche', { cx: 300, base: G, w: 540 }) + A('wajueji', { cx: 780, base: G, w: 500 }) +
          S.heart(560, 290, 1.1) + S.heart(1080, 380, 0.9), 'sing'),
        note: '一起唱：叽叽叽！谢谢！'
      },
      {
        lines: ['第二天，小鸟飞下来，', '停在{卡}的铃铛上。'],
        label: '第二天早上，一只小鸟飞下来，停在{卡}车顶的黄色铃铛上，{卡}开心地笑了。',
        scene: (() => {
          const o = { cx: 960, base: G, w: 640 }, b = S.at('kache', o, 'bell');
          return day(bigTree(1640, 1400, 230) + nest(1520, branchTop(1640, 1400, 230, 1520) - 22, 0.8, chicks(1520, branchTop(1640, 1400, 230, 1520) - 22, 0.8, 2)) +
            grass([[300], [600, G + 90]]) + A('kache', o) + bird(b.x, b.y - 6, 1.1, { pose: 'happy', flip: true }) +
            S.motion(b.x + 90, b.y - 90, 30, 2, 70) + S.heart(b.x - 120, b.y - 50, 1));
        })(),
        note: '小鸟停在哪里？指一指{卡}的铃铛。'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“小鸟”？',
      note: '答案：正文里一共 10 个“小鸟”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <circle cx="310" cy="310" r="270" fill="#D8EEF7" stroke="#262320" stroke-width="12"/>
        <path d="M 80 470 Q 310 450 540 480" fill="none" stroke="#262320" stroke-width="44" stroke-linecap="round"/>
        <path d="M 80 470 Q 310 450 540 480" fill="none" stroke="#B7793F" stroke-width="28" stroke-linecap="round"/>
        ${bird(320, 450, 4, { pose: 'happy' })}
      </svg>`
    }
  };
  Book.define(book);
})();

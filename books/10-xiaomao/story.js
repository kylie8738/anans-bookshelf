/* 《小猫》 可定制书架 · 新词：小猫  (故事: docs/十个新故事.md 第 5 个)
   用到的车：挖掘机、小卡车、消防车
   {消}、{挖}、{卡}。小猫爬上大树下不来，{挖}够不着也不放弃，去找{消}；调皮{消}用长梯子救小猫。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320';
  const day = (extra = '') => S.sky() + S.sun(1780, 100, 56) + S.cloud(300, 100, 0.9) + S.flat(G) + extra;

  // ---------- props ----------
  const FUR = '#F5A54A', FUR_DARK = '#D9822B', CREAM = '#FFF1DC', PINK = '#F59AA6', WOOD = '#B7793F', LEAF = '#4E9A3A';

  // a little ginger kitten sitting; (x, y) = the middle under its bottom. pose: happy | scared | wink. flip: tail on the left, looks left
  function kitten(x, y, s = 1, { pose = 'happy', flip = false } = {}) {
    const d = flip ? -1 : 1, sw = Math.max(4, 6 * s);
    const hx = x + 5 * d * s, hy = y - 74 * s, R = 32 * s;
    const p = (dx, dy) => `${x + dx * s} ${y + dy * s}`;
    const h = (dx, dy) => `${hx + dx * s} ${hy + dy * s}`;
    const tail = `M ${p(-24 * d, -14)} Q ${p(-70 * d, -20)} ${p(-62 * d, -62)} Q ${p(-58 * d, -80)} ${p(-44 * d, -78)}`;
    const ear = (k) => {
      const back = pose === 'scared' ? 10 : 0; // scared ears lie flatter
      return `<path d="M ${h(k * 30, -8 + back * 0.4)} L ${h(k * (26 + back), -46 + back)} L ${h(k * 6, -28)} Z" fill="${FUR}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
        `<path d="M ${h(k * 24, -16 + back * 0.4)} L ${h(k * (23 + back * 0.8), -36 + back)} L ${h(k * 12, -26)} Z" fill="${PINK}"/>`;
    };
    const openEye = (ex) => `<circle cx="${hx + ex * s}" cy="${hy - 2 * s}" r="${6.5 * s}" fill="${INK}"/><circle cx="${hx + (ex + 2) * s}" cy="${hy - 4.5 * s}" r="${2.2 * s}" fill="#FFFFFF"/>`;
    const bigEye = (ex) => `<circle cx="${hx + ex * s}" cy="${hy - 3 * s}" r="${10 * s}" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw * 0.8}"/><circle cx="${hx + ex * s}" cy="${hy - 2 * s}" r="${4 * s}" fill="${INK}"/>`;
    const shutEye = (ex) => `<path d="M ${h(ex - 8, 0)} Q ${h(ex, -10)} ${h(ex + 8, 0)}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`;
    let eyes, mouth;
    const nose = `<path d="M ${h(-5, 7)} L ${h(5, 7)} L ${h(0, 12)} Z" fill="${PINK}" stroke="${INK}" stroke-width="${sw * 0.6}" stroke-linejoin="round"/>`;
    const smile = `<path d="M ${h(-10, 14)} Q ${h(-5, 21)} ${h(0, 14)} Q ${h(5, 21)} ${h(10, 14)}" fill="none" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>`;
    if (pose === 'scared') {
      eyes = bigEye(-13) + bigEye(13) +
        `<path d="M ${h(-22, -18)} L ${h(-7, -14)} M ${h(22, -18)} L ${h(7, -14)}" stroke="${INK}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>`;
      mouth = `<ellipse cx="${hx}" cy="${hy + 19 * s}" rx="${5 * s}" ry="${7 * s}" fill="#7A2E22" stroke="${INK}" stroke-width="${sw * 0.6}"/>`;
    } else if (pose === 'wink') {
      eyes = (d > 0 ? openEye(-13) + shutEye(13) : shutEye(-13) + openEye(13));
      mouth = smile + `<path d="M ${h(-4, 17)} Q ${h(0, 28)} ${h(4, 17)} Z" fill="#E0566A" stroke="${INK}" stroke-width="${sw * 0.5}"/>`;
    } else {
      eyes = shutEye(-13) + shutEye(13);
      mouth = smile;
    }
    const cheeks = pose === 'scared' ? '' : `<circle cx="${hx - 21 * s}" cy="${hy + 10 * s}" r="${5 * s}" fill="${PINK}" opacity=".8"/><circle cx="${hx + 21 * s}" cy="${hy + 10 * s}" r="${5 * s}" fill="${PINK}" opacity=".8"/>`;
    const whisk = [-1, 1].map(k => `<path d="M ${h(k * 22, 6)} L ${h(k * 42, 2)} M ${h(k * 22, 12)} L ${h(k * 42, 14)}" stroke="${INK}" stroke-width="${Math.max(2.5, 3 * s)}" stroke-linecap="round"/>`).join('');
    return `<g>` +
      `<path d="${tail}" fill="none" stroke="${INK}" stroke-width="${22 * s}" stroke-linecap="round"/>` +
      `<path d="${tail}" fill="none" stroke="${FUR}" stroke-width="${11 * s}" stroke-linecap="round"/>` +
      `<ellipse cx="${x}" cy="${y - 28 * s}" rx="${32 * s}" ry="${30 * s}" fill="${FUR}" stroke="${INK}" stroke-width="${sw}"/>` +
      `<path d="M ${p(-12, -48)} q ${12 * s} ${10 * s} ${24 * s} 0 L ${p(10, -10)} L ${p(-10, -10)} Z" fill="${CREAM}"/>` +
      `<ellipse cx="${x - 13 * s}" cy="${y - 4 * s}" rx="${11 * s}" ry="${7 * s}" fill="${CREAM}" stroke="${INK}" stroke-width="${sw * 0.8}"/>` +
      `<ellipse cx="${x + 13 * s}" cy="${y - 4 * s}" rx="${11 * s}" ry="${7 * s}" fill="${CREAM}" stroke="${INK}" stroke-width="${sw * 0.8}"/>` +
      ear(-1) + ear(1) +
      `<circle cx="${hx}" cy="${hy}" r="${R}" fill="${FUR}" stroke="${INK}" stroke-width="${sw}"/>` +
      `<path d="M ${h(-8, -30)} l ${2 * s} ${10 * s} M ${h(0, -31)} l 0 ${11 * s} M ${h(8, -30)} l ${-2 * s} ${10 * s}" stroke="${FUR_DARK}" stroke-width="${4 * s}" stroke-linecap="round"/>` +
      cheeks + eyes + nose + mouth + whisk + `</g>`;
  }

  // the tall tree: trunk at tx, a long branch going left to bx at height by (the top of the branch)
  // branchY(x) = where something sits on the branch
  const branchY = (tx, bx, by, x) => by + 14 * (x - bx) / (tx - bx) - 12;
  function tallTree(tx, bx, by) {
    const cy = by - 150;
    const blobs = [[20, -40, 190], [-120, 30, 105], [175, 30, 135], [90, 110, 105], [-40, 95, 90]];
    const branch = `M ${tx} ${by + 22} Q ${(tx + bx) / 2} ${by + 12} ${bx} ${by}`;
    return `<rect x="${tx - 34}" y="${by - 40}" width="68" height="${G - by + 40}" fill="${WOOD}" stroke="${INK}" stroke-width="7"/>` +
      `<path d="${branch}" fill="none" stroke="${INK}" stroke-width="40" stroke-linecap="round"/>` +
      `<path d="${branch}" fill="none" stroke="${WOOD}" stroke-width="26" stroke-linecap="round"/>` +
      `<ellipse cx="${bx - 6}" cy="${by - 22}" rx="26" ry="13" fill="${LEAF}" stroke="${INK}" stroke-width="5" transform="rotate(-40 ${bx - 6} ${by - 22})"/>` +
      blobs.map(([dx, dy, r]) => `<circle cx="${tx + dx}" cy="${cy + dy}" r="${r}" fill="${INK}" stroke="${INK}" stroke-width="16"/>`).join('') +
      blobs.map(([dx, dy, r]) => `<circle cx="${tx + dx}" cy="${cy + dy}" r="${r}" fill="${LEAF}"/>`).join('') +
      `<path d="M ${tx - 60} ${cy + 20} q 20 -16 40 0 M ${tx + 90} ${cy - 50} q 20 -16 40 0 M ${tx + 140} ${cy + 80} q 20 -16 40 0" fill="none" stroke="#2F6E2A" stroke-width="6" stroke-linecap="round"/>`;
  }
  const grass = (list) => list.map(([x, y = G + 50]) =>
    `<path d="M ${x} ${y} l 8 -20 l 6 20 l 8 -16" fill="none" stroke="#6FB24A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`).join('');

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
  // the top of the raised bucket (where it pushes against something)
  const bucketUp = (o, deg = 40) => S.at('wajueji', o, turn([520, 196], deg));

  // {消}'s ladder aimed at a point (tx, ty) in the scene
  function ladderTo(o, tx, ty) {
    const k = o.w / 600;
    let X = (tx - (o.cx - o.w / 2)) / k; const Y = 330 - (o.base - ty) / k;
    if (o.flip) X = 600 - X;
    const dx = X - 150, dy = 110 - Y;
    return Object.assign({}, o, { ladder: Math.atan2(dy, dx) * 180 / Math.PI, ladderLen: Math.hypot(dx, dy) });
  }
  const tipOf = (o) => S.at('xiaofangche', o, Cars.ladderTip(o.ladder, o.ladderLen));
  // bottom end of the raised ladder (just behind the turning point on the roof)
  const ladderFoot = (o) => S.at('xiaofangche', o, [140, 122]);

  // {卡}'s truck bed with the kitten in it (drawn in {卡}'s own 600 x 340 canvas, behind the yellow rim)
  const bedKitten = (flip, pose = 'happy', s = 1.5) => kitten(flip ? 390 : 210, 186, s, { pose, flip });

  // {消} sticks out his tongue (his own 600 x 340 canvas, facing right, with expr: 'surprised')
  const tongue = `<path d="M 444 224 Q 442 262 458 262 Q 474 262 472 224 Z M 458 232 V 250" fill="${PINK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  // the gap between {挖}'s bucket and the branch: a dashed line with little ends
  const gap = (x, y1, y2) =>
    `<path d="M ${x} ${y1} V ${y2}" stroke="${INK}" stroke-width="7" stroke-dasharray="6 16" stroke-linecap="round"/>` +
    `<path d="M ${x - 22} ${y1} H ${x + 22} M ${x - 22} ${y2} H ${x + 22}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  // a dashed jump line
  const hop = (x1, y1, x2, y2, h = 120) =>
    `<path d="M ${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.min(y1, y2) - h} ${x2} ${y2}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 22"/>`;

  // ---------- the standard tree scene ----------
  const TX = 1260, BX = 930, BY = 190;
  const KX = 1010, KY = branchY(TX, BX, BY, KX);
  const treeScene = (extra = '', pose = 'scared', withKitten = true) =>
    day(tallTree(TX, BX, BY) + grass([[180], [520, G + 90], [1600, G + 70], [1820]]) +
      (withKitten ? kitten(KX, KY, 1.25, { pose, flip: true }) : '') + extra);

  // {消} under the tree, facing the tree
  const YE = { cx: 840, base: G, w: 580 };

  const book = {
    id: 'xiaomao',
    title: '小猫', word: '小猫', cars: ['wajueji', 'kache', 'xiaofangche'], sub: '{挖}和{消}的故事　新词：小猫',
    cover: {
      label: '一棵高高的大树，树枝上坐着一只橘色小猫。{消:车}升起长梯子，{挖:车}在后面扶着梯子，{卡:车}在树的另一边看。',
      scene: (() => {
        const ye = ladderTo(YE, KX - 40, KY + 30), f = ladderFoot(ye);
        const an = { cx: 0, base: G, w: 500 }; const bu = bucketUp(Object.assign(an, { cx: 0 }));
        an.cx = f.x - bu.x;
        return treeScene(A('xiaofangche', ye) + ananUp(an) +
          A('kache', { cx: 1620, base: G, w: 440, flip: true }), 'happy');
      })(),
      note: '陪读提示：每次读到红色的“小猫”，指一指这两个字，再指一指树上的小猫。'
    },
    pages: [
      {
        lines: ['树上有一只小猫，', '小猫喵喵叫。'],
        label: '一棵高高的大树，长长的树枝上坐着一只橘色的小猫，小猫张着嘴在叫。',
        scene: treeScene(S.sfx('喵！', KX - 210, KY - 50, 96, -10) + S.sfx('喵！', KX - 330, KY + 70, 80, 8)),
        note: '学一学小猫叫：喵——喵——'
      },
      {
        lines: ['小猫爬得太高了，', '下不来了。'],
        label: '小猫紧紧抓着高高的树枝，害怕地往下看，树下离地面好远。',
        scene: treeScene(S.sweat(KX - 70, KY - 120, 1.3) + S.sweat(KX + 60, KY - 130, 1.1) +
          S.arrow(KX - 130, KY + 60, KX - 130, G - 40, KX - 150, (KY + G) / 2) +
          S.sfx('好高！', 560, 330, 100, -6)),
        note: '小猫在上面还是下面？它为什么害怕？'
      },
      {
        lines: ['{卡}着急：叮铃铃！', '小猫怎么办？'],
        label: '{卡:车}停在树下，抬头看着小猫，很着急，摇着铃铛。',
        scene: (() => {
          const o = { cx: 600, base: G, w: 470, expr: 'worried' }, b = S.at('kache', o, 'bell');
          return treeScene(A('kache', o) + S.sfx('叮铃铃！', b.x - 40, b.y - 50, 84, -6) + S.sweat(b.x + 110, b.y + 40, 1.2));
        })(),
        note: '学一学{卡}着急的铃声：叮铃铃！'
      },
      {
        lines: ['{挖}伸长手臂，', '还是够不到小猫。'],
        label: '{挖:车}把长手臂伸得高高的，铲斗离小猫还差一大截，{挖}很着急。',
        scene: (() => {
          const o = { cx: 0, base: G, w: 560, expr: 'worried' }, bu = bucketUp(Object.assign(o, { cx: 0 }), 42);
          o.cx = KX - 30 - bu.x; const b = bucketUp(o, 42), top = branchY(TX, BX, BY, b.x) + 34;
          return treeScene(ananUp(o, 42) + gap(b.x, b.y - 10, top) +
            S.sfx('?', b.x + 80, (b.y + top) / 2 + 30, 100) + S.sweat(o.cx - 150, 300, 1.2) +
            A('kache', { cx: 1650, base: G, w: 440, expr: 'worried', flip: true }));
        })(),
        note: '比一比：铲斗和小猫，还差多远？'
      },
      {
        lines: ['{挖}不放弃：', '“我去找{消}！”'],
        label: '{挖}转过身，开得飞快去找{消}，后面有速度线和尘土。{卡}留在树下陪着小猫。',
        scene: treeScene(A('wajueji', { cx: 420, base: G, w: 520, flip: true }) +
          S.motion(800, 400, 180, 3, 110) + S.dust(720, G - 20, 1.1) + S.dust(640, G - 10, 0.8) +
          A('kache', { cx: 1620, base: G, w: 440, flip: true, expr: 'worried' })),
        note: '{挖}要去找谁？'
      },
      {
        lines: ['呜哇呜哇！{消}来了，', '车顶有一架长梯子。'],
        label: '红色的{消:车}开过来，车顶上躺着一架长长的银色梯子，警灯在叫。{挖}跟在后面。',
        scene: (() => {
          const o = { cx: 920, base: G, w: 600 }, si = S.at('xiaofangche', o, 'siren');
          return day(tallTree(1640, 1360, BY) + kitten(1430, branchY(1640, 1360, BY, 1430), 1.1, { pose: 'scared', flip: true }) +
            A('wajueji', { cx: 250, base: G, w: 460 }) + A('xiaofangche', o) + S.motion(o.cx - 250, 400, 0, 3, 80) +
            S.sfx('呜哇呜哇！', si.x - 10, si.y - 70, 92, -5) +
            S.arrow(o.cx - 330, 170, o.cx - 210, 280, o.cx - 320, 260));
        })(),
        note: '指一指：长梯子在哪里？学一学：呜哇呜哇！'
      },
      {
        lines: ['{消}笑着说：“小猫别怕，', '{消}来啦！”'],
        label: '{消}开到树下，笑着抬头看小猫，小猫也低头看{消}。{挖}在后面。',
        scene: treeScene(A('wajueji', { cx: 330, base: G, w: 480 }) + A('xiaofangche', { cx: 820, base: G, w: 600 }) +
          S.sfx('哈哈！', 1060, 330, 84, 6) +
          A('kache', { cx: 1650, base: G, w: 420, flip: true })),
        note: '学一学{消}说话：小猫别怕！'
      },
      {
        lines: ['梯子升呀升，', '{挖}在下面扶稳。'],
        label: '{消}车顶的梯子慢慢升高，伸向小猫的树枝。{挖}在{消}后面，用铲斗稳稳地扶住梯子下面。',
        scene: (() => {
          const ye = ladderTo(YE, KX - 50, KY + 40), f = ladderFoot(ye), t = tipOf(ye);
          const an = { cx: 0, base: G, w: 520 }; an.cx = f.x - bucketUp(Object.assign(an, { cx: 0 })).x;
          const ux = (t.x - f.x) / Math.hypot(t.x - f.x, t.y - f.y), uy = (t.y - f.y) / Math.hypot(t.x - f.x, t.y - f.y);
          const ax = (k, off) => f.x + (t.x - f.x) * k + uy * off, ay = (k, off) => f.y + (t.y - f.y) * k - ux * off;
          return treeScene(A('xiaofangche', ye) + ananUp(an) +
            S.arrow(ax(0.45, 70), ay(0.45, 70), ax(0.85, 70), ay(0.85, 70)) +
            S.sfx('升呀升', ax(0.4, 150), ay(0.4, 150), 76, Math.atan2(uy, ux) * 180 / Math.PI) +
            A('kache', { cx: 1650, base: G, w: 420, flip: true }), 'scared');
        })(),
        note: '梯子往上还是往下？{挖}在帮什么忙？'
      },
      {
        lines: ['{消}轻轻抱住小猫，', '慢慢放下来。'],
        label: '小猫坐在梯子顶上，梯子慢慢往下放，箭头朝下。{挖}还在扶着梯子。',
        scene: (() => {
          const ye = ladderTo(YE, KX - 190, KY + 150), f = ladderFoot(ye), t = tipOf(ye);
          const an = { cx: 0, base: G, w: 520 }; an.cx = f.x - bucketUp(Object.assign(an, { cx: 0 })).x;
          return treeScene(A('xiaofangche', ye) + ananUp(an) + kitten(t.x - 10, t.y - 14, 1.15, { pose: 'happy', flip: true }) +
            S.motion(t.x - 60, t.y - 160, 90, 3, 70) + S.heart(t.x - 120, t.y - 70, 0.9) +
            A('kache', { cx: 1650, base: G, w: 420, flip: true }), 'scared', false);
        })(),
        note: '轻轻地，慢慢地——用手指慢慢往下滑。'
      },
      {
        lines: ['小猫跳到{卡}车上，', '{卡}笑了。'],
        label: '梯子放低了，小猫从梯子上一跳，跳进{卡}的车斗里，{卡}开心地笑了。',
        scene: (() => {
          const ye = { cx: 560, base: G, w: 560, ladder: 12, ladderLen: 330 }, t = tipOf(ye);
          const lo = { cx: 1180, base: G, w: 470, flip: true, behind: bedKitten(true) }, bd = S.at('kache', lo, 'bed');
          return day(tallTree(1700, 1460, BY) + A('xiaofangche', ye) + hop(t.x + 10, t.y - 20, bd.x - 20, bd.y - 120, 130) +
            A('kache', lo) + S.sfx('跳！', (t.x + bd.x) / 2, Math.min(t.y, bd.y) - 170, 90, -6) + S.heart(bd.x + 40, bd.y - 210, 1.1));
        })(),
        note: '小猫跳到哪里去了？'
      },
      {
        lines: ['{消}做了个鬼脸，', '小猫也学他眨眼睛！'],
        label: '{消}瞪大眼睛、张大嘴，做了个好玩的鬼脸。{卡}车斗里的小猫也眨了眨一只眼睛。',
        scene: (() => {
          const ye = { cx: 620, base: G, w: 640, expr: 'surprised' }, fr = S.at('xiaofangche', ye, 'front');
          return day(A('xiaofangche', Object.assign({ front: tongue }, ye)) + S.sfx('略略略～', fr.x - 10, 230, 76, -6) +
            A('kache', { cx: 1360, base: G, w: 520, flip: true, behind: bedKitten(true, 'wink', 1.7) }) +
            S.sfx('眨！', 1420, 200, 76, 8));
        })(),
        note: '你也来做个鬼脸，眨一眨眼睛！'
      },
      {
        lines: ['喵！小猫说谢谢，', '谢谢{消}，谢谢{挖}！'],
        label: '小猫坐在{卡}的车斗里开心地笑，{消}、{挖}和{卡}都很开心，天上有小红心。',
        scene: (() => {
          const lo = { cx: 1000, base: G, w: 470, behind: bedKitten(false, 'happy', 1.7) }, bd = S.at('kache', lo, 'bed');
          return day(A('xiaofangche', { cx: 380, base: G, w: 560 }) + A('kache', lo) +
            A('wajueji', { cx: 1550, base: G, w: 520, flip: true }) +
            S.sfx('喵！', bd.x - 130, bd.y - 150, 96, -8) + S.heart(bd.x + 110, bd.y - 190, 1.2) + S.heart(bd.x + 190, bd.y - 120, 0.8));
        })(),
        note: '小猫谢谢谁？你会怎么说谢谢？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“小猫”？',
      note: '答案：正文里一共 10 个“小猫”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <circle cx="310" cy="310" r="270" fill="#D8EEF7" stroke="#262320" stroke-width="12"/>
        <path d="M 80 500 Q 310 482 540 508" fill="none" stroke="#262320" stroke-width="44" stroke-linecap="round"/>
        <path d="M 80 500 Q 310 482 540 508" fill="none" stroke="#B7793F" stroke-width="28" stroke-linecap="round"/>
        ${kitten(330, 488, 3, { pose: 'happy' })}
      </svg>`
    }
  };
  Book.define(book);
})();

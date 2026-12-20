/* 《洗车》 可定制书架 9 · 新词：洗车  (docs/十个新故事.md)
   用到的车：挖掘机、小卡车、火车、警车、校车、消防车 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const INK = '#262320', WATER = '#7FC4EE', MUD = '#8A5A33', MUD_LIGHT = '#A9774A';
  const day = (extra = '') => S.sky() + S.sun(1780, 100, 56) + S.cloud(380, 110, 1) + S.cloud(1050, 80, 0.8) + S.flat(G) + extra;
  // after the rain: grey-ish clouds, the sun just peeking out
  const wet = (extra = '') => S.sky('#CFE3EC') + S.sun(1800, 90, 46) + S.cloud(300, 100, 1.1) + S.cloud(900, 70, 0.9) + S.cloud(1450, 120, 1) + S.flat(G) + extra;
  // put a character in and remember its options so S.at can find its points
  const put = (key, o) => ({ o, svg: A(key, Object.assign({ base: G }, o)), at: (p) => S.at(key, Object.assign({ base: G }, o), p) });

  // ---------- local props ----------
  // a brown mud puddle lying on the ground from x0 to x1
  const mudPuddle = (x0, x1, y = G, depth = 28) =>
    `<path d="M ${x0} ${y + 6} Q ${x0 + 20} ${y - depth} ${x0 + 60} ${y - depth} H ${x1 - 60} Q ${x1 - 20} ${y - depth} ${x1} ${y + 6} Z" fill="${MUD}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
    Array.from({ length: Math.max(1, Math.floor((x1 - x0) / 200)) }, (_, i) =>
      `<path d="M ${x0 + 80 + i * 200} ${y - depth / 2} q 15 -9 30 0 t 30 0" fill="none" stroke="${MUD_LIGHT}" stroke-width="6" stroke-linecap="round"/>`).join('');
  // a flying blob of mud
  const mudDrop = (x, y, s = 1, rot = 0) =>
    `<path transform="rotate(${rot} ${x} ${y})" d="M ${x} ${y - 22 * s} Q ${x + 16 * s} ${y} ${x + 12 * s} ${y + 8 * s} Q ${x} ${y + 22 * s} ${x - 12 * s} ${y + 8 * s} Q ${x - 16 * s} ${y} ${x} ${y - 22 * s} Z" fill="${MUD}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  const mudSplash = (x, y, s = 1) =>
    [[-60, -40, 1, -35], [-20, -80, 1.2, -10], [30, -70, 1, 20], [70, -30, 0.9, 40]].map(([dx, dy, k, r]) => mudDrop(x + dx * s, y + dy * s, k * s, r)).join('');
  // a mud spot sitting on a character (hat, roof)
  const mudSpot = (x, y, r = 18) =>
    `<path d="M ${x - r} ${y} q ${r * 0.3} ${-r * 1.1} ${r} ${-r * 0.8} q ${r * 0.9} ${-r * 0.2} ${r} ${r * 0.7} q ${-r * 0.1} ${r * 0.9} ${-r} ${r * 0.8} q ${-r * 0.9} ${r * 0.1} ${-r} ${-r * 0.7} Z" fill="${MUD}" stroke="${INK}" stroke-width="4"/>`;
  // the water from {消}'s hose: an arc from p (the hose) to q, lift = how high it bows up
  const spray = (p, q, lift = 120, w = 24, splashIt = true) => {
    const cx = (p.x + q.x) / 2, cy = Math.min(p.y, q.y) - lift;
    const d = `M ${p.x} ${p.y} Q ${cx} ${cy} ${q.x} ${q.y}`;
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 14}" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="${WATER}" stroke-width="${w}" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${w * 0.25}" stroke-linecap="round" stroke-dasharray="26 44"/>` +
      `<circle cx="${p.x}" cy="${p.y}" r="${w * 0.55}" fill="#9A958E" stroke="${INK}" stroke-width="5"/>` +
      (splashIt ? splash(q.x, q.y) : '');
  };
  // drops bursting out where the water lands
  const splash = (x, y, s = 1) =>
    [[-50, -34, 1, -40], [0, -60, 1.1, 0], [50, -34, 1, 40], [-74, 12, 0.9, -70], [74, 12, 0.9, 70]].map(([dx, dy, k, r]) =>
      S.drop(x + dx * s, y + dy * s, k * s, r)).join('');
  // water falling like a shower over x0..x1, from y0 down to y1
  const shower = (x0, x1, y0, y1, n = 7) => {
    let out = '';
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < 3; j++) {
        const x = x0 + (x1 - x0) * (i + 0.5 + (j % 2) * 0.4) / n, y = y0 + (y1 - y0) * (j / 2.2) + ((i * 37) % 30);
        out += S.drop(x, y, 0.9);
      }
    }
    return out;
  };
  const bubble = (x, y, r = 22) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#E8F6FD" stroke="${INK}" stroke-width="5"/>` +
    `<path d="M ${x - r * 0.55} ${y - r * 0.1} Q ${x - r * 0.5} ${y - r * 0.55} ${x - r * 0.1} ${y - r * 0.6}" fill="none" stroke="#FFFFFF" stroke-width="${Math.max(3, r * 0.2)}" stroke-linecap="round"/>`;
  const bubbles = (list) => list.map(([x, y, r]) => bubble(x, y, r)).join('');
  // white soap foam sitting on a roof
  const foam = (x, y, s = 1) =>
    [[-28, 4, 18], [26, 6, 17], [0, -4, 22], [-12, -24, 15], [14, -22, 14]].map(([dx, dy, r]) =>
      `<circle cx="${x + dx * s}" cy="${y + dy * s}" r="${r * s}" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/>`).join('');
  // a twinkle: shiny clean
  const sparkle = (x, y, s = 1) =>
    `<path d="M ${x} ${y - 26 * s} Q ${x + 5 * s} ${y - 5 * s} ${x + 26 * s} ${y} Q ${x + 5 * s} ${y + 5 * s} ${x} ${y + 26 * s} Q ${x - 5 * s} ${y + 5 * s} ${x - 26 * s} ${y} Q ${x - 5 * s} ${y - 5 * s} ${x} ${y - 26 * s} Z" fill="#FFF3B0" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  const rainbow = (cx, cy, r) => {
    const cols = ['#E0352B', '#FF8A3D', '#F2C230', '#6FB24A', '#2F6FD0'], bw = 22;
    const arc = (rr, color, sw) => `<path d="M ${cx - rr} ${cy} A ${rr} ${rr} 0 0 1 ${cx + rr} ${cy}" fill="none" stroke="${color}" stroke-width="${sw}"/>`;
    const mid = r - bw * (cols.length - 1) / 2;
    return arc(mid, INK, bw * cols.length + 14) + cols.map((c, i) => arc(r - i * bw, c, bw)).join('');
  };

  // ---------- characters used on several pages ----------
  const cover = (() => {
    const yy = put('xiaofangche', { cx: 420, w: 540 });
    const an = put('wajueji', { cx: 1180, w: 500, flip: true, mud: true });
    const ll = put('kache', { cx: 1640, w: 400, flip: true, mud: true });
    return wet(mudPuddle(940, 1880) + yy.svg + an.svg + ll.svg +
      spray(yy.at('hoseOut'), an.at('hat'), 170) +
      bubbles([[860, 150, 26], [930, 90, 18], [1390, 160, 22], [1470, 100, 16], [1560, 190, 20]]));
  })();

  const book = {
    id: 'xiche',
    title: '洗车', word: '洗车', cars: ['wajueji', 'kache', 'huoche', 'jingche', 'xiaoche', 'xiaofangche'], sub: '{挖}和{消}的故事　新词：洗车',
    cover: {
      label: '红色的{消:车}用水管喷出一道水，喷在满身泥巴的{挖:车}头上，{卡:车}也是泥巴车，天上飘着泡泡。',
      scene: cover,
      note: '陪读提示：每次读到红色的“洗车”，用手做冲水的样子，“哗——”一下。'
    },
    pages: [
      {
        lines: ['下过雨，路上都是泥巴，', '{挖}和{卡}玩泥巴。'],
        label: '雨停了，地上有两大片泥水坑。{挖}用铲斗拍泥巴，{卡}在泥坑里开，泥点飞起来。',
        scene: (() => {
          const an = put('wajueji', { cx: 620, w: 580 });
          const ll = put('kache', { cx: 1400, w: 480, flip: true });
          const b = an.at('bucketBottom');
          return wet(mudPuddle(380, 1000) + mudPuddle(1120, 1760) + an.svg + ll.svg +
            mudSplash(b.x + 10, b.y + 10, 1.1) + mudSplash(1180, G - 10, 0.9) + mudSplash(1600, G - 10, 0.9) +
            S.sfx('啪嗒！', 1010, 250, 96, -6));
        })(),
        note: '问一问：下过雨，地上有什么？'
      },
      {
        lines: ['{挖}变成了泥巴车，', '{卡}也变成了泥巴车。'],
        label: '{挖}和{卡}身上都是泥巴，连安全帽和车顶上也有泥点，两个都笑哈哈。',
        scene: (() => {
          const an = put('wajueji', { cx: 600, w: 620, mud: true });
          const ll = put('kache', { cx: 1360, w: 520, flip: true, mud: true });
          const h = an.at('hat'), bl = ll.at('bell');
          return wet(mudPuddle(240, 1800) + an.svg + ll.svg +
            mudSpot(h.x - 30, h.y + 40, 18) + mudSpot(h.x + 34, h.y + 56, 13) + mudSpot(an.at('bucket').x, an.at('bucket').y - 10, 16) +
            mudSpot(bl.x - 60, bl.y + 70, 14) + mudSpot(ll.at('bed').x - 90, ll.at('bed').y + 6, 16) +
            S.sfx('哈哈！', 980, 230, 90, -6));
        })(),
        note: '指一指：泥巴在哪里？{挖}身上，{卡}身上。'
      },
      {
        lines: ['{校}说：“哎呀，', '要洗车啦！”'],
        label: '黄色的{校:车}从右边开来，看见两辆泥巴车，吓了一跳。',
        scene: (() => {
          const an = put('wajueji', { cx: 420, w: 480, mud: true });
          const ll = put('kache', { cx: 880, w: 400, mud: true });
          const pp = put('xiaoche', { cx: 1480, w: 540, flip: true, expr: 'surprised' });
          return wet(mudPuddle(180, 1100) + an.svg + ll.svg + pp.svg + S.sfx('哎呀！', 1600, 240, 96, 6));
        })(),
        note: '学{校}说一句：“哎呀！”'
      },
      {
        lines: ['{消}开来了：', '“洗车？交给{消}！”'],
        label: '红色的{消:车}开过来，响着警笛，笑嘻嘻的。两辆泥巴车在右边看着。',
        scene: (() => {
          const yy = put('xiaofangche', { cx: 600, w: 560 });
          const an = put('wajueji', { cx: 1250, w: 460, flip: true, mud: true });
          const ll = put('kache', { cx: 1660, w: 380, flip: true, mud: true });
          return wet(mudPuddle(1020, 1860) + S.motion(230, 400, 0, 3, 110) + yy.svg + an.svg + ll.svg +
            S.sfx('嘀嘟嘀嘟！', 560, 240, 80, -6));
        })(),
        note: '{消}的水管在哪里？指一指车头下面。'
      },
      {
        lines: ['{消}打开水管，', '哗——给{挖}洗车！'],
        label: '{消}的水管喷出一道长长的水，落在泥巴{挖}的头上，水花溅开。',
        scene: (() => {
          const yy = put('xiaofangche', { cx: 420, w: 540 });
          const an = put('wajueji', { cx: 1360, w: 540, flip: true, mud: true, expr: 'surprised' });
          return wet(mudPuddle(1060, 1700) + yy.svg + an.svg + spray(yy.at('hoseOut'), an.at('hat'), 150) +
            S.sfx('哗啦啦！', 640, 250, 96, -6));
        })(),
        note: '一起说：哗——！'
      },
      {
        lines: ['洗车水好凉，{挖}不怕：', '“再来，再来！”'],
        label: '水哗哗地浇在{挖}身上，泥巴冲掉了，{挖}{挖:色色}的，开心地笑着，地上一片清水。',
        scene: (() => {
          const yy = put('xiaofangche', { cx: 300, w: 480 });
          const an = put('wajueji', { cx: 1250, w: 640, flip: true });
          const h = an.at('hat');
          return wet(S.puddle(900, 1640, G, 20) + yy.svg + an.svg + spray(yy.at('hoseOut'), h, 170) +
            S.drop(h.x - 140, h.y + 130, 1.1, -20) + S.drop(h.x + 150, h.y + 150, 1.1, 20) + S.drop(h.x + 220, h.y + 60, 1, 40) +
            S.drop(1600, 430, 1, 10) + S.drop(1680, 480, 0.9, 20) +
            S.sfx('哗啦啦！', 560, 240, 90, -6));
        })(),
        note: '水凉不凉？{挖}怕不怕？'
      },
      {
        lines: ['{卡}有点怕水，{挖}说：', '“我陪你一起洗车。”'],
        label: '干净的{挖}对着满身泥巴的{卡}说话，{卡}有点害怕，流着汗。{消}在后面拿着滴水的水管等着。',
        scene: (() => {
          const yy = put('xiaofangche', { cx: 230, w: 380 });
          const an = put('wajueji', { cx: 760, w: 520 });
          const ll = put('kache', { cx: 1380, w: 450, flip: true, mud: true, expr: 'worried' });
          const h = yy.at('hoseOut'), bl = ll.at('bell');
          return wet(S.puddle(300, 800, G, 16) + mudPuddle(1200, 1720) + yy.svg + an.svg + ll.svg +
            S.drop(h.x + 8, h.y + 34, 0.8) + S.sweat(bl.x - 80, bl.y + 50, 1.3) + S.heart(1080, 230, 1.1));
        })(),
        note: '{卡}怕什么？{挖}怎么帮忙？'
      },
      {
        lines: ['哗哗哗，洗车真好玩，', '泡泡飞上了天。'],
        label: '{消}把水喷得高高的，像下雨一样落在{挖}和{卡}身上，车顶上都是白白的泡沫，很多泡泡飞上天。',
        scene: (() => {
          const yy = put('xiaofangche', { cx: 330, w: 460 });
          const an = put('wajueji', { cx: 1020, w: 460, flip: true });
          const ll = put('kache', { cx: 1500, w: 390, flip: true });
          const h = an.at('hat'), bl = ll.at('bell');
          const top = { x: 1180, y: 190 };
          return wet(S.puddle(760, 1800, G, 18) + yy.svg + an.svg + ll.svg +
            foam(h.x, h.y + 40, 1.1) + foam(ll.at('bed').x + 10, ll.at('bed').y - 4, 1) + foam(an.at('bucket').x, an.at('bucket').y - 40, 0.8) +
            spray(yy.at('hoseOut'), top, 120, 24, false) + shower(820, 1660, 210, 360, 8) +
            bubbles([[640, 90, 24], [760, 160, 18], [1300, 160, 26], [1640, 60, 18], [1560, 170, 22], [1720, 230, 28], [1860, 300, 16], [1100, 70, 18]]) +
            S.sfx('哗哗哗！', 560, 200, 86, -6));
        })(),
        note: '数一数，天上有几个泡泡？'
      },
      {
        lines: ['{消}调皮地一转，', '给{校}也洗车！'],
        label: '{消:车}转过身，把水喷到{校:车}的车顶上，{校}吓了一跳。{挖}和{卡}在旁边笑。',
        scene: (() => {
          const pp = put('xiaoche', { cx: 380, w: 520, expr: 'surprised' });
          const yy = put('xiaofangche', { cx: 1060, w: 500, flip: true });
          const an = put('wajueji', { cx: 1480, w: 340, flip: true });
          const ll = put('kache', { cx: 1770, w: 290, flip: true });
          const r = pp.at('roofLights');
          return day(pp.svg + yy.svg + an.svg + ll.svg + spray(yy.at('hoseOut'), { x: r.x + 60, y: r.y }, 150) +
            S.arrow(1250, 270, 1000, 250, 1140, 180) + S.sfx('嘿嘿！', 1330, 190, 84, 6));
        })(),
        note: '{消}是不是很调皮？{校}是什么表情？'
      },
      {
        lines: ['{校}笑着说：', '“{消}，你也要洗车！”'],
        label: '{校}身上湿湿的，笑着对{消}说话。{消}的轮子溅满了泥巴，站在泥坑里不好意思。',
        scene: (() => {
          const pp = put('xiaoche', { cx: 520, w: 540 });
          const yy = put('xiaofangche', { cx: 1360, w: 540, flip: true, mud: true, expr: 'surprised' });
          const r = pp.at('roofLights');
          return day(mudPuddle(1060, 1700) + pp.svg + yy.svg +
            S.drop(r.x - 120, r.y + 20, 1) + S.drop(r.x + 80, r.y + 30, 0.9, 10) + S.drop(r.x + 210, r.y + 50, 1, -10) +
            mudSplash(1100, G - 10, 0.9) + S.sfx('哈哈！', 320, 260, 90, -6));
        })(),
        note: '{消}身上哪里有泥巴？'
      },
      {
        lines: ['大家一起洗车，', '{火+警:称}也来了。'],
        label: '{消}把水喷得高高的，像下雨一样落在大家身上。{火:车称}和{警:车称}从左边开来，{挖}、{卡}、{校}都在水里笑。',
        scene: (() => {
          const gg = put('huoche', { cx: 200, w: 380 });
          const yu = put('jingche', { cx: 520, w: 330 });
          const an = put('wajueji', { cx: 870, w: 370 });
          const ll = put('kache', { cx: 1160, w: 310 });
          const pp = put('xiaoche', { cx: 1415, w: 350 });
          const yy = put('xiaofangche', { cx: 1745, w: 360, flip: true });
          return day(S.puddle(620, 1500, G, 16) + gg.svg + yu.svg + an.svg + ll.svg + pp.svg + yy.svg +
            S.motion(50, 400, 0, 2, 50) +
            spray(yy.at('hoseOut'), { x: 1050, y: 130 }, 230, 22, false) + shower(640, 1440, 180, 340, 8) +
            bubbles([[300, 230, 18], [700, 130, 22], [1180, 90, 18], [1600, 200, 20], [880, 60, 16]]));
        })(),
        note: '数一数，一共有几辆车？（六辆）'
      },
      {
        lines: ['洗车洗好了，', '大家亮晶晶，真漂亮！'],
        label: '雨后出了彩虹。六辆车都洗干净了，亮晶晶的，身边闪着小星星。',
        scene: (() => {
          const gg = put('huoche', { cx: 200, w: 380 });
          const yu = put('jingche', { cx: 530, w: 330 });
          const an = put('wajueji', { cx: 880, w: 370 });
          const ll = put('kache', { cx: 1170, w: 310, flip: true });
          const pp = put('xiaoche', { cx: 1440, w: 360, flip: true });
          const yy = put('xiaofangche', { cx: 1755, w: 360, flip: true });
          return S.sky() + S.sun(1800, 90, 50) + rainbow(960, G, 560) + S.flat(G) +
            gg.svg + yu.svg + an.svg + ll.svg + pp.svg + yy.svg +
            sparkle(90, 330, 1) + sparkle(330, 300, 0.8) + sparkle(700, 330, 0.9) + sparkle(1010, 330, 1) +
            sparkle(1290, 360, 0.8) + sparkle(1600, 330, 1) + sparkle(1880, 320, 0.8) +
            S.heart(960, 210, 1);
        })(),
        note: '“亮晶晶”是什么样子？指一指小星星。'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“洗车”？',
      note: '答案：正文里一共 10 个“洗车”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <path d="M 170 330 L 200 560 Q 202 580 222 580 H 398 Q 418 580 420 560 L 450 330 Z" fill="#2F6FD0" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>
        <path d="M 190 330 Q 310 170 430 330" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
        ${foam(240, 320, 2)}${foam(380, 320, 2)}${foam(310, 300, 2.2)}
        ${bubble(150, 200, 40)}${bubble(470, 160, 52)}${bubble(300, 110, 30)}${bubble(520, 300, 26)}
        ${S.drop(110, 360, 2)}${S.drop(520, 430, 1.8)}
        <path d="M 40 600 H 580" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
      </svg>`
    }
  };
  Book.define(book);
})();

/* 《森林天黑了》 可定制书架 5 · 新词：森林  (故事单: 故事单.md)
   用到的车：挖掘机、警车
   Redrawn from the first version in Claude chat; text adjusted to the new rules (12 pages, 森林 x 11). */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  const NIGHT = '#263A5C', NIGHT_GRASS = '#4A7A44';
  const day = (extra = '', s = 1) => S.sky() + S.sun(1780, 100, 56) + S.cloud(1450, 90, 0.8) + S.flat(G) + S.forest(G, false, s) + extra;
  const night = (extra = '', skip = []) => S.sky(NIGHT) + S.moon(1700, 120, 54) +
    S.stars([[260, 90], [520, 150, 0.8], [880, 70], [1180, 140, 0.7], [1440, 60, 0.9], [1840, 230, 0.7]]) +
    S.flat(G, NIGHT_GRASS) + S.forest(G, true, 1, skip) + extra;
  // {警}'s headlight when she faces left (flip: true): her size is scaled 1.16 around the ground point
  const lamp = (cx, w) => ({ x: cx + (74 - 300) * w / 600 * 1.16, y: G + (222 - 330) * w / 600 * 1.16 });
  // a soft light from the lamp up into a tree at (tx, ty)
  const light = (l, tx, ty, r = 170) =>
    `<path d="M ${l.x} ${l.y - 12} L ${tx - r * 0.3} ${ty - r} L ${tx - r * 0.3} ${ty + r} L ${l.x} ${l.y + 12} Z" fill="#FFE9A8" opacity=".5"/>` +
    `<circle cx="${tx}" cy="${ty}" r="${r}" fill="#FFE9A8" opacity=".4"/>`;
  // red and blue lights far away between the trees
  const farLights = (x, y, s = 1) =>
    `<circle cx="${x - 30 * s}" cy="${y}" r="${46 * s}" fill="#E0352B" opacity=".35"/><circle cx="${x + 30 * s}" cy="${y}" r="${46 * s}" fill="#2F6FD8" opacity=".35"/>` +
    `<circle cx="${x - 30 * s}" cy="${y}" r="${14 * s}" fill="#E0352B" stroke="#262320" stroke-width="4"/><circle cx="${x + 30 * s}" cy="${y}" r="${14 * s}" fill="#2F6FD8" stroke="#262320" stroke-width="4"/>`;

  const book = {
    id: 'senlin',
    title: '森林天黑了', word: '森林', cars: ['wajueji', 'jingche'], sub: '{挖}和{警}的故事　新词：森林',
    cover: {
      label: '夜晚的森林，月亮和星星。{警:车}亮着红蓝灯，灯光照着树上的猫头鹰，{挖:车}在旁边。',
      scene: night(light(lamp(1440, 520), 560, 300) + S.owl(560, 330, 1) +
        A('wajueji', { cx: 900, base: G, w: 460 }) + A('jingche', { cx: 1440, base: G, w: 520, flip: true, lights: true }), [2]),
      note: '陪读提示：每次读到红色的“森林”，指一指这两个字，再指一指画面里的树。'
    },
    pages: [
      {
        lines: ['{挖}在森林里玩，', '玩了好久好久。'],
        label: '白天的森林里有很多树，{挖:车}在树前面挖土，旁边一堆土。',
        scene: day(S.dirt(1260, G, 1) + A('wajueji', { cx: 780, base: G, w: 640 }) + S.sfx('挖呀挖', 380, 240, 84, -6)),
        note: '{挖}在森林里做什么？'
      },
      {
        lines: ['森林里的树高高的，', '{挖}玩得真开心。'],
        label: '大大的树，{挖}在树下面显得小小的，开心地笑着，地上有小花。',
        scene: S.sky() + S.sun(1780, 100, 56) + S.flat(G) + S.forest(G, false, 1.45) +
          S.flowers(260, 560, G + 30, 3, 0.8) + A('wajueji', { cx: 960, base: G + 40, w: 420 }) + S.heart(1110, 330, 1),
        note: '树高还是{挖}高？'
      },
      {
        lines: ['太阳下山了，', '森林变红了。'],
        label: '傍晚，红红的太阳落到树后面，天空和森林都变成了橘红色。{挖}抬头看。',
        scene: S.sky('#F7B98A') + S.sun(1180, 430, 110, '#FF8A3D') + S.flat(G, '#9DB85A') + S.forest(G, false, 1, [5]) +
          `<rect x="0" y="0" width="1920" height="700" fill="#FF7A3D" opacity=".18"/>` +
          A('wajueji', { cx: 560, base: G, w: 560 }),
        note: '太阳去哪里了？'
      },
      {
        lines: ['天黑了，', '森林变得黑黑的。'],
        label: '天黑了，月亮和星星出来了，森林黑黑的，{挖}有点吃惊。',
        scene: night(A('wajueji', { cx: 960, base: G, w: 600, expr: 'surprised' })),
        note: '天上有什么？（月亮、星星）'
      },
      {
        lines: ['森林里呜呜响，', '这是什么声音？'],
        label: '黑黑的树上有两只亮亮的眼睛，旁边写着“呜——呜——”。',
        scene: night(S.glowEyes(1270, 300, 1.2) + S.sfx('呜——呜——', 1270, 190, 84, -4) +
          A('wajueji', { cx: 520, base: G, w: 560, expr: 'surprised' })),
        note: '可以问一问“你觉得是谁在叫？”，先不说答案。'
      },
      {
        lines: ['{挖}有一点点怕：', '“森林里有谁呀？”'],
        label: '{挖:车}很着急，在冒汗，后面的树上有两只亮眼睛。',
        scene: night(S.glowEyes(1500, 260, 1) + A('wajueji', { cx: 840, base: G, w: 820, expr: 'worried' }) +
          S.sweat(1080, 300, 1.4) + S.sweat(1120, 350, 1)),
        note: '{挖}是什么表情？你怕黑吗？'
      },
      {
        lines: ['远远的，一闪一闪，', '红灯，蓝灯。'],
        label: '远处的树中间有一红一蓝两个小灯在闪，{挖}往那边看。',
        scene: night(farLights(1620, 470, 1) + S.sfx('?', 1620, 330, 90, 0) +
          A('wajueji', { cx: 640, base: G, w: 600, expr: 'surprised' }), [6]),
        note: '红灯蓝灯是谁的？猜一猜。'
      },
      {
        lines: ['是{警:称}！', '{警:称}来森林接{挖}了。'],
        label: '{警:车}亮着红蓝灯开过来，{挖}很开心。',
        scene: night(A('wajueji', { cx: 540, base: G, w: 560 }) +
          A('jingche', { cx: 1360, base: G, w: 560, flip: true, lights: true }) + S.motion(1760, 420, 180, 3, 90) +
          S.heart(940, 240, 1.2)),
        note: '你喜欢{警:称}来接你吗？'
      },
      {
        lines: ['{警:称}的灯照亮了森林，', '原来是猫头鹰在唱歌。'],
        label: '{警}的车灯照到左边的树上，树枝上站着一只猫头鹰。',
        scene: night(light(lamp(1460, 560), 470, 330, 190) + S.owl(470, 360, 1.15) +
          A('wajueji', { cx: 950, base: G, w: 440, expr: 'surprised' }) +
          A('jingche', { cx: 1460, base: G, w: 560, flip: true, lights: true }) +
          S.sfx('呜——', 470, 130, 72, -4), [1, 2]),
        note: '翻回第 5 页，看看树上那两只亮亮的眼睛是谁的。'
      },
      {
        lines: ['{警:称}说：', '“森林也要睡觉了。”'],
        label: '猫头鹰闭上眼睛，{挖}也有点困了，{警}在旁边。',
        scene: night(S.owl(430, 330, 1, { sleepy: true }) + S.sfx('z z', 560, 170, 64, 0) +
          A('wajueji', { cx: 860, base: G, w: 520, expr: 'sleepy' }) +
          A('jingche', { cx: 1440, base: G, w: 560, flip: true }), [1]),
        note: '小声一点读，大家都要睡觉了。'
      },
      {
        lines: ['{挖}跟着{警:称}，', '开出了森林。'],
        label: '{警}在前面开路，{挖}跟在后面，往右边开出了森林。',
        scene: night(A('wajueji', { cx: 720, base: G, w: 480 }) + A('jingche', { cx: 1360, base: G, w: 500 }) +
          S.motion(380, 420, 0, 3, 100) + S.motion(1040, 430, 0, 3, 80), [4, 5, 6, 7]),
        note: '谁在前面？谁在后面？'
      },
      {
        lines: ['晚安，猫头鹰。', '晚安，森林。'],
        label: '到家了，小房子的窗户亮着灯，{挖}和{警}都困了，远处是黑黑的森林。',
        scene: S.sky(NIGHT) + S.moon(1700, 120, 54) + S.stars([[300, 100], [620, 60, 0.8], [1000, 120], [1380, 70, 0.8]]) +
          S.flat(G, NIGHT_GRASS) + S.pine(120, G, 0.9, true) + S.pine(320, G, 1.1, true) + S.owl(300, 260, 0.6, { sleepy: true, branch: false }) +
          S.house(1500, G, 1) + `<rect x="1394" y="414" width="62" height="52" rx="6" fill="#FFE27A"/>` +
          A('wajueji', { cx: 640, base: G, w: 460, expr: 'sleepy' }) + A('jingche', { cx: 1040, base: G, w: 460, flip: true, expr: 'sleepy' }) +
          S.sfx('晚安', 860, 190, 90, -4),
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

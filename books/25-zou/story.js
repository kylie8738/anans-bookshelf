/* 《慢慢走》 可定制书架 25 · 新字：走  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车
   {挖}和{卡}出门玩，前面是一条窄窄的小路，两边都是水。{卡}不敢走，铃铛小小声地响。
   {挖}说“我陪你走”，在前面一步一步带着{卡}慢慢走过去。回家的时候，{卡}自己走过了小路。 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 590; // where the wheels stand (on the banks and on the little path)
  const INK = '#262320', WATER = '#7FC4EE', WATER_HI = '#D4EEFB', PATH = '#D9B77A', PATH_DARK = '#B8955A';
  const X0 = 600, X1 = 1320; // the little path between the two ponds

  // ---------- the place ----------
  const sky = (evening = false) => evening
    ? S.sky('#F9E3C2') + S.sun(1000, 494, 64, '#FFB54A') + S.cloud(500, 110, 0.9)
    : S.sky() + S.sun(1760, 96, 52) + S.cloud(420, 110, 1) + S.cloud(1100, 80, 0.8);
  // ripples and a lily pad on the water
  const ripple = (x, y) => `<path d="M ${x} ${y} q 15 -10 30 0 t 30 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`;
  const lily = (x, y, s = 1) => `<path d="M ${x} ${y} L ${x + 34 * s} ${y - 6 * s} A ${36 * s} ${14 * s} 0 1 1 ${x + 34 * s} ${y + 6 * s} Z" fill="#6FB24A" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  // the two ponds and the narrow path between them (side view: pond behind, path, pond in front)
  function ponds() {
    let stones = '';
    for (let x = X0 - 30; x < X1 + 30; x += 74) stones += `<ellipse cx="${x}" cy="${G + 10 + ((x / 74) % 2) * 4}" rx="7" ry="4" fill="${PATH_DARK}"/>`;
    return `<rect x="${X0}" y="${G - 64}" width="${X1 - X0}" height="64" rx="30" fill="${WATER}" stroke="${INK}" stroke-width="7"/>` +
      ripple(X0 + 120, G - 34) + ripple(X0 + 420, G - 40) + lily(X1 - 160, G - 30, 0.8) +
      `<rect x="${X0 - 4}" y="${G + 16}" width="${X1 - X0 + 8}" height="200" rx="44" fill="${WATER}" stroke="${INK}" stroke-width="7"/>` +
      ripple(X0 + 80, G + 70) + ripple(X0 + 300, G + 96) + ripple(X0 + 520, G + 64) + lily(X0 + 200, G + 64, 1) + lily(X1 - 120, G + 100, 0.9) +
      `<rect x="${X0 - 70}" y="${G - 6}" width="${X1 - X0 + 140}" height="28" rx="12" fill="${PATH}" stroke="${INK}" stroke-width="7"/>` + stones;
  }
  const place = (extra = '', evening = false) => sky(evening) + S.flat(G - 70) + ponds() +
    S.tree(110, G - 70, 0.8) + S.tree(1820, G - 70, 0.9) + S.flowers(1420, 1800, G + 108, 4, 0.5) + S.flowers(60, 460, G + 108, 4, 0.5) + extra;

  // ---------- helpers ----------
  const KA = (cx, o = {}) => Object.assign({ cx, base: G + 6, w: 440 }, o);
  const WA = (cx, o = {}) => Object.assign({ cx, base: G + 6, w: 450 }, o);
  const bell = (o) => S.at('kache', o, 'bell');
  // a little ring sound next to the bell, small (soft) or big (happy)
  const ring = (o, text, size, dx = 90, dy = -60) => { const b = bell(o); return S.sfx(text, b.x + (o.flip ? -dx : dx), b.y + dy, size, -6); };
  const sweatOn = (o) => { const b = bell(o), d = o.flip ? 1 : -1; return S.sweat(b.x + d * 120, b.y + 20, 1.2) + S.sweat(b.x + d * 160, b.y + 60, 0.9); };

  const book = {
    title: '慢慢走', word: '走', cars: ['wajueji', 'kache'],
    sub: '{挖}和{卡}的故事　新字：走',
    cover: (() => {
      const k = KA(820);
      return {
        label: '窄窄的小路两边都是水，{卡:车}走在小路上，{挖:车}在前面回头看着{卡}，铃铛叮铃铃地响。',
        scene: place(A('kache', k) + A('wajueji', WA(1220, { flip: true })) + ring(k, '叮铃铃', 64)),
        note: '陪读提示：每次读到红色的“走”，就用两根手指在桌上“走”一步。'
      };
    })(),
    pages: [
      {
        lines: ['{挖}和{卡}出门玩。', '走呀走，走呀走。'],
        label: '草地上，{卡:车}在前面，{挖:车}在后面，一起往前开，后面有速度线。',
        scene: sky() + S.flat(G - 70) + S.tree(1700, G - 70, 1) + S.tree(260, G - 70, 0.8) + S.flowers(800, 1100, G + 80, 4, 0.6) +
          A('wajueji', WA(560, { w: 500 })) + A('kache', KA(1150, { w: 480 })) +
          S.motion(290, G - 120, 0, 3, 90) + S.motion(900, G - 100, 0, 3, 80),
        note: '用手指在桌上走一走：走呀走，走呀走。'
      },
      {
        lines: ['前面有一条小路，', '窄窄的，长长的。'],
        label: '前面是一条窄窄的小路，小路两边都是水。{卡:车}和{挖:车}停在小路前面。',
        scene: place(A('wajueji', WA(200)) + A('kache', KA(470, { expr: 'surprised' }))),
        note: '指一指：小路在哪里？两边是什么？（水）'
      },
      (() => {
        const k = KA(470, { expr: 'worried' });
        return {
          lines: ['小路两边都是水。', '{卡}停下来，不敢走。'],
          label: '{卡:车}停在小路口，很害怕，冒着汗。',
          scene: place(A('wajueji', WA(200, { expr: 'worried' })) + A('kache', k) + sweatOn(k)),
          note: '{卡}为什么不敢走？'
        };
      })(),
      (() => {
        const k = KA(470, { expr: 'sad' });
        return {
          lines: ['叮铃……叮铃……', '{卡}的铃铛小小声。'],
          label: '{卡:车}很难过，车顶的铃铛小小声地响，“叮铃……”写得小小的。',
          scene: place(A('wajueji', WA(200)) + A('kache', k) + ring(k, '叮铃……', 30, 60, -40)),
          note: '小声学一学：叮铃……叮铃……'
        };
      })(),
      {
        lines: ['{挖}说：“别怕，', '我陪你走。”'],
        label: '{挖:车}开到{卡:车}前面，转过身对着{卡}的车头，笑着说话，头上有小红心。{卡}还有点担心。',
        scene: place(A('kache', KA(470, { expr: 'worried' })) + A('wajueji', WA(950, { flip: true })) + S.heart(1020, 260, 1.1)),
        note: '{挖}说了什么？你害怕的时候，谁陪你？'
      },
      {
        lines: ['“我在前面走，', '你跟着我。”'],
        label: '{挖:车}先开上小路，在前面慢慢走；{卡:车}在小路口看着{挖}。',
        scene: place(A('kache', KA(400, { expr: 'worried' })) + A('wajueji', WA(900))),
        note: '谁在前面？谁在后面？'
      },
      {
        lines: ['一步，一步，', '慢慢走。'],
        label: '{挖:车}在前面，{卡:车}跟在后面，都走上了窄窄的小路。',
        scene: place(A('kache', KA(760)) + A('wajueji', WA(1140))),
        note: '我们也慢慢地走：一步，一步。'
      },
      (() => {
        const k = KA(950, { expr: 'worried' });
        return {
          lines: ['走到一半，', '{卡}又不敢走了。'],
          label: '小路中间，{卡:车}停下来看着下面的水，又害怕了，冒着汗。{挖:车}在前面快到头了。',
          scene: place(A('kache', k) + sweatOn(k) + A('wajueji', WA(1340))),
          note: '{卡}停在哪里了？（小路中间）'
        };
      })(),
      {
        lines: ['{挖}停下来说：', '“看着我，别看水。”'],
        label: '{挖:车}停下来，转过身对着{卡:车}笑，{卡}抬头看着{挖}。',
        scene: place(A('wajueji', WA(1230, { flip: true })) + A('kache', KA(950, { expr: 'surprised' })) + S.heart(1330, 290, 1)),
        note: '{挖}是怎么帮{卡}的？'
      },
      {
        lines: ['一步，一步，', '慢慢地走过去。'],
        label: '{卡:车}看着前面的{挖}，一步一步走到小路的另一头。{挖}已经在对面等着。',
        scene: place(A('kache', KA(1200)) + S.motion(950, G - 100, 0, 2, 70) + A('wajueji', WA(1700, { flip: true }))),
        note: '快到了！一起数：一步，两步，三步……'
      },
      (() => {
        const k = KA(1330, { w: 420 });
        return {
          lines: ['走过去啦！', '叮铃铃！叮铃铃！'],
          label: '{卡:车}走到了对面的草地上，铃铛大声地响：叮铃铃！{挖:车}在旁边笑。',
          scene: place(A('wajueji', WA(1725, { flip: true, w: 400 })) + A('kache', k) + ring(k, '叮铃铃！', 80, 20, -90)),
          note: '大声学：叮铃铃！叮铃铃！'
        };
      })(),
      {
        lines: ['{卡}开心极了，', '还想再走一次！'],
        label: '{卡:车}转过身，看着刚走过的小路，很开心；头上有小红心。{挖:车}在旁边笑。',
        scene: place(A('wajueji', WA(1725, { flip: true, w: 400 })) + A('kache', KA(1330, { w: 420, flip: true })) +
          S.heart(1300, 300, 1.2) + S.heart(1400, 250, 0.8)),
        note: '你学会一件事以后，是不是也想再来一次？'
      },
      (() => {
        const k = KA(360, { flip: true });
        return {
          lines: ['回家的时候，', '{卡}自己走过了小路！'],
          label: '傍晚，{卡:车}自己走过小路，到了这一边，铃铛叮铃铃地响。{挖:车}在对面喊“真棒！”，也开上小路，跟在{卡}后面回家。太阳快下山了。',
          scene: place(A('kache', k) + ring(k, '叮铃铃！', 64, 60, -70) + A('wajueji', WA(1380, { flip: true })) + S.motion(1660, G - 120, 180, 2, 70) +
            S.sfx('真棒！', 1300, 290, 80, -4), true),
          note: '{卡}自己走过去了！给{卡}拍拍手。'
        };
      })()
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“走”？',
      note: '答案：正文里一共 14 个“走”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="430" width="580" height="160" rx="40" fill="${WATER}" stroke="${INK}" stroke-width="8"/>
        ${ripple(80, 520)}${ripple(420, 550)}
        <rect x="0" y="408" width="620" height="30" rx="12" fill="${PATH}" stroke="${INK}" stroke-width="8"/>
        <g transform="translate(150 230)">${Cars.draw('kache', { width: 320 })}</g>
        <path d="M 120 140 H 470 M 410 90 L 480 140 L 410 190" fill="none" stroke="${INK}" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 120 140 H 470 M 410 90 L 480 140 L 410 190" fill="none" stroke="#D42C18" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'zou' }, book));
})();

/* 《水》 可定制书架 2 · 新字：水  (故事单: 故事单.md)
   用到的车：挖掘机、小卡车、警车 */
(function () {
  const S = Scenes;
  const A = (key, o) => S.actor(key, o);
  const G = 560; // ground line
  // where {挖}'s bucket is, so the hole goes right under it
  const bucketX = (cx, w) => cx - w / 2 + 517 * w / 600;
  // where {警}'s headlight is when she faces left (flip: true)
  const lampX = (cx, w) => cx - w / 2 + 74 * w / 600;
  const lampY = (w) => G + (222 - 330) * w / 600;
  const day = (extra = '') => S.sky() + S.sun(1780, 100, 56) + S.cloud(380, 110, 1) + S.cloud(1050, 80, 0.8) + S.flat(G) + extra;

  const book = {
    title: '水', word: '水', cars: ['wajueji', 'kache', 'jingche'], sub: '{挖}和{警}的故事　新字：水',
    cover: {
      label: '{挖:车}挖出一个洞，洞里喷出一股水。白色的{警:车}亮着红蓝灯在旁边，路边的小花笑着。',
      scene: day(S.dirt(1010, G, 0.9) + S.hole(bucketX(520, 540), G, 100) +
        A('wajueji', { cx: 520, base: G, w: 540, expr: 'surprised' }) +
        S.spout(bucketX(520, 540), G, 330) +
        A('jingche', { cx: 1360, base: G, w: 460, flip: true, lights: true }) +
        S.flowers(1640, 1860, G, 3, 1)),
      note: '陪读提示：读到红色的“水”，用手指做水流的样子，从上往下比一比。'
    },
    pages: [
      {
        lines: ['{挖}最爱挖洞。', '挖呀挖，挖呀挖。'],
        label: '{挖}在路边的空地上挖洞，旁边堆着一堆土，远处有几朵低着头的小花。',
        scene: day(S.dirt(1240, G, 1) + S.hole(bucketX(760, 640), G, 90) +
          A('wajueji', { cx: 760, base: G, w: 640 }) +
          S.flowers(1640, 1840, G, 3, 0.8, { droop: true }) +
          S.sfx('挖呀挖', 400, 230, 84, -6)),
        note: '一起学{挖}挖洞的样子：挖呀挖！'
      },
      {
        lines: ['路边有几朵小花，', '小花低着头，好渴呀。'],
        label: '大太阳下，几朵小花低着头，叶子垂下来，闭着眼睛。',
        scene: S.sky() + S.sun(1560, 150, 90, '#FFB54A') + S.cloud(300, 110, 0.9) + S.flat(600) +
          S.dirt(180, 600, 0.6) + S.flowers(560, 1260, 612, 4, 1.8, { droop: true }),
        note: '问一问：小花怎么了？'
      },
      {
        lines: ['咦？洞里有什么？', '哗啦啦！水冒出来了！'],
        label: '{挖}的洞里喷出一大股水，水花溅了{挖}一身，{挖}吓了一跳。',
        scene: day(S.dirt(1120, G, 0.9) + S.hole(bucketX(600, 620), G, 110) +
          A('wajueji', { cx: 600, base: G, w: 620, expr: 'surprised' }) +
          S.spout(bucketX(600, 620), G, 430, 1.2) +
          S.drop(520, 250, 1.3, -20) + S.drop(600, 200, 1.1, 10) +
          S.sfx('哗啦啦！', 1380, 200, 110, -6)),
        note: '一起说：哗啦啦！'
      },
      {
        lines: ['水越冒越多，', '水流到路上了。'],
        label: '水从洞里不停地冒出来，流过草地，流到路上，路上积了一大片水。',
        scene: day(S.road(1040, 1940, G) + S.hole(bucketX(420, 540), G, 100) +
          A('wajueji', { cx: 420, base: G, w: 540, expr: 'worried' }) +
          S.spout(bucketX(420, 540), G, 150, 0.7) +
          S.stream(`M 690 ${G - 10} Q 850 ${G - 4} 1040 ${G - 10}`, 26) +
          S.puddle(1000, 1860, G, 24)),
        note: '指一指：水流到哪里了？'
      },
      {
        lines: ['路上都是水，', '{卡}过不去了！'],
        label: '{卡:车}停在路上一大片水前面，很着急，车顶的铃铛在响。',
        scene: day(S.road(880, 1940, G) + S.hole(bucketX(230, 380), G, 70) +
          A('wajueji', { cx: 230, base: G, w: 380, expr: 'worried' }) +
          S.stream(`M 420 ${G - 8} L 520 ${G - 8}`, 22) +
          S.puddle(500, 1250, G, 28) +
          A('kache', { cx: 1560, base: G, w: 500, flip: true, expr: 'worried' }) +
          S.sfx('叮铃铃！', 1480, 290, 80, 6)),
        note: '{卡}为什么过不去？'
      },
      {
        lines: ['{挖}着急了：', '“水，水，别跑啦！”'],
        label: '{挖}用铲斗去挡水，可是水从铲斗旁边溜走了，水花四溅。',
        scene: day(S.puddle(560, 1560, G, 26) +
          A('wajueji', { cx: 760, base: G, w: 680, expr: 'worried' }) +
          S.stream(`M 1150 ${G - 14} Q 1350 ${G - 20} 1600 ${G - 10}`, 24) +
          S.drop(1120, 470, 1.2, 30) + S.drop(1190, 430, 1, 40) + S.drop(930, 470, 1.1, -30) +
          S.sweat(560, 260, 1.4)),
        note: '{挖}挡住水了吗？'
      },
      {
        lines: ['嘀嘀！{警:全}来了，', '车顶的灯红红蓝蓝。'],
        label: '白色的{警:车}亮着红蓝灯开过来，{挖}看见{警:称}，睁大了眼睛。',
        scene: day(S.puddle(140, 1080, G, 24) +
          A('wajueji', { cx: 420, base: G, w: 520, expr: 'surprised' }) +
          A('jingche', { cx: 1380, base: G, w: 560, flip: true, lights: true }) +
          S.motion(1700, 430, 180, 3, 100) +
          S.sfx('嘀嘀！', 1520, 170, 100, 6)),
        note: '指一指{警:称}车顶的灯：红色，蓝色。'
      },
      {
        lines: ['{警:称}说：“别着急，', '我们挖一条小沟。”'],
        label: '{警}用车灯照着地面，地上一条白色的虚线，从{挖}的洞一直画到远处的小花那里。',
        scene: day(S.hole(bucketX(420, 520), G, 90) + S.puddle(330, 700, G, 18) +
          A('wajueji', { cx: 420, base: G, w: 520 }) +
          S.flowers(1700, 1880, G, 3, 0.8, { droop: true }) +
          A('jingche', { cx: 1400, base: G, w: 520, flip: true, lights: true }) +
          S.beam(lampX(1400, 520), lampY(520), 880, 1160, 660) +
          S.guide(`M 640 610 Q 900 690 1160 630 T 1790 620`)),
        note: '白色的虚线是什么？（小沟要挖在这里）'
      },
      {
        lines: ['{挖}挖呀挖，', '水顺着小沟走了。'],
        label: '{挖}在地上挖出一条弯弯的小沟，水跟在后面，顺着小沟流。',
        scene: day(S.hole(240, G, 80) + S.dirt(620, G, 0.45) +
          S.flowers(1700, 1880, G, 3, 0.9, { droop: true }) +
          A('wajueji', { cx: 1000, base: G, w: 600 }) +
          S.ditch(`M 280 610 Q 600 690 900 640 T ${bucketX(1000, 600)} 620`) +
          S.guide(`M ${bucketX(1000, 600) + 40} 620 Q 1480 600 1770 630`) +
          S.sfx('挖呀挖', 420, 230, 84, -6)),
        note: '水跟着谁走？（跟着小沟走）'
      },
      {
        lines: ['水去哪里了？', '水流到小花那里！'],
        label: '小沟一直通到小花脚下，水流进了花丛，小花还低着头。',
        scene: day(S.hole(260, G, 70) +
          A('wajueji', { cx: 300, base: G, w: 420, expr: 'surprised' }) +
          S.ditch(`M 440 620 Q 800 690 1100 640 T 1560 610`) +
          S.puddle(1460, 1900, G, 16) +
          S.flowers(1500, 1860, G, 4, 1.3, { droop: true }) +
          S.drop(1440, 470, 1.2, 0)),
        note: '小花喝到水了吗？翻到下一页看看。'
      },
      {
        lines: ['小花喝饱了水，', '抬起头笑了。'],
        label: '小花都抬起了头，开得红红黄黄，笑着，脚下是清清的水。',
        scene: S.sky() + S.sun(1700, 120, 70) + S.cloud(360, 110, 1) + S.flat(600) +
          S.ditch(`M -20 670 Q 600 630 1000 670 T 1940 655`) +
          S.flowers(420, 1500, 612, 5, 1.8) +
          S.heart(760, 200, 1.2) + S.heart(1180, 170, 1),
        note: '小花现在怎么样了？（喝饱了水，笑了）'
      },
      {
        lines: ['{卡}也能过去了。', '{警:称}说：“{挖}真棒！”'],
        label: '路上的水没有了，{卡}开了过去。{挖}和{警:全}在小花旁边，都很开心。',
        scene: day(S.road(900, 1940, G) +
          A('wajueji', { cx: 360, base: G, w: 460 }) +
          S.flowers(620, 760, G, 2, 0.9) +
          A('jingche', { cx: 1010, base: G, w: 420, flip: true }) +
          A('kache', { cx: 1560, base: G, w: 460 }) +
          S.motion(1300, 440, 0, 3, 90) +
          S.ditch(`M -20 650 Q 500 690 900 640`) +
          S.heart(360, 210, 1) + S.heart(1010, 230, 1)),
        note: '{挖}做了什么，{警:称}说{挖}真棒？'
      }
    ],
    card: {
      ask: '翻回去找一找：故事里有几个“水”？',
      note: '答案：正文里一共 10 个“水”。',
      pic: `<svg viewBox="0 0 620 620" xmlns="http://www.w3.org/2000/svg">
        ${S.drop(310, 250, 7)}
        <path d="M 270 150 Q 250 220 260 290" fill="none" stroke="#FFFFFF" stroke-width="18" stroke-linecap="round"/>
        ${S.stream('M 20 590 Q 310 550 600 590', 36)}
        ${S.flower(130, 590, 1.5)}${S.flower(490, 590, 1.5, { color: '#F2B630' })}
      </svg>`
    }
  };
  Book.define(Object.assign({ id: 'shui' }, book));
})();

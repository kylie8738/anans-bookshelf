/* 可定制书架 · 家庭设定
   Loaded before every other script. Holds:
   - the cars (who exists in the stories). Stories refer to cars, never to people.
   - this family's settings, kept only in this browser (localStorage), never sent anywhere:
       { v: 1, child: { name, color }, cars: { kache: { call, name }, ... } }
     call = 称呼 (爸爸, 妈妈… or anything typed); name = optional 名字 shown before the 称呼 (小美妈妈).
     A car nobody claimed is called by its car name (小卡车, 消防车…), so every book reads complete.
   - fill(text): swaps the placeholders in story templates for this family's words.

   Placeholders (X = 挖 卡 火 警 校 消 拖 救, one per car):
     {X}      what the car is called       小美 / 妈妈 / 警车          (also the name painted on the car)
     {X:全}   名字 + 称呼                   小美妈妈 / 妈妈 / 警车
     {X:称}   称呼 first                    妈妈 / 小美 / 警车
     {X:车}   who + car                     小美警车 / 妈妈警车 / 警车
     {X:车称} 名字 + car + 称呼             小美警车妈妈 / 警车妈妈 / 警车
     {X+Y:称} two 称呼 together             爸爸妈妈 / 火车和警车
   For the child (挖):  {挖} name, {挖:车} name + 挖掘机, {挖:色} 红色, {挖:色色} 红红 */
(function (root) {
  const KEY = 'custom-bookshelf-v1';

  // The cars. 'drawn: true' ones are in lib/characters.js. Room is left for eight (both sets of grandparents):
  // add a new car here and in characters.js, and it appears in the settings page and on the shelf.
  const CARS = [
    { key: 'wajueji', t: '挖', car: '挖掘机', hero: true },
    { key: 'kache', t: '卡', car: '小卡车', hint: '小小的，还不会说话，只会摇铃铛' },
    { key: 'huoche', t: '火', car: '火车', hint: '力气大，最喜欢修东西' },
    { key: 'jingche', t: '警', car: '警车', hint: '冷静，总说“别着急”' },
    { key: 'xiaoche', t: '校', car: '校车', hint: '温和，慢慢开，家在山顶上' },
    { key: 'xiaofangche', t: '消', car: '消防车', hint: '爱开玩笑，用水管喷水玩' },
    { key: 'tuolaji', t: '拖', car: '拖拉机', hint: '住在农场，会种东西，突突突' },
    { key: 'jiuhuche', t: '救', car: '救护车', hint: '温柔细心，总说“让我看看”' }
  ];
  const byT = Object.fromEntries(CARS.map(c => [c.t, c]));
  const byKey = Object.fromEntries(CARS.map(c => [c.key, c]));

  const COLORS = {
    red: { word: '红', body: '#DD3B26', label: '#FFFFFF' },
    yellow: { word: '黄', body: '#F2A922', label: '#262320', hat: '#FFE27A' },
    blue: { word: '蓝', body: '#2F6FD0', label: '#FFFFFF' },
    green: { word: '绿', body: '#3E9A4F', label: '#FFFFFF' }
  };
  // what the setup page starts with for a new family; every one can be changed or cleared (小卡车 starts empty)
  const DEFAULTS = { huoche: { call: '爸爸' }, jingche: { call: '妈妈' }, xiaoche: { call: '外婆' },
    xiaofangche: { call: '外公' }, tuolaji: { call: '爷爷' }, jiuhuche: { call: '奶奶' } };
  const CALLS = ['爸爸', '妈妈', '爷爷', '奶奶', '外公', '外婆', '哥哥', '姐姐', '弟弟', '妹妹'];

  // names are typed by people: keep letters, CJK, spaces, · and -; at most 12 characters
  const clean = (s) => String(s || '').replace(/[<>&"'`{}\\\/=;:()\[\]]/g, '').replace(/\s+/g, ' ').trim().slice(0, 12);

  function normalize(s) {
    if (!s || typeof s !== 'object' || !s.child) return null;
    const out = { v: 1, child: { name: clean(s.child.name), color: COLORS[s.child.color] ? s.child.color : 'red' }, cars: {} };
    if (!out.child.name) return null;
    for (const c of CARS) {
      if (c.hero) continue;
      const v = (s.cars || {})[c.key] || {};
      const call = clean(v.call), name = clean(v.name);
      if (call || name) out.cars[c.key] = Object.assign({}, call && { call }, name && { name });
    }
    return out;
  }
  function load() {
    try { return normalize(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return null; }
  }
  let current = normalize({"v":1,"child":{"name":"安安","color":"red"},"cars":{"kache":{"call":"妹妹","name":"玲玲"},"huoche":{"call":"爸爸"},"jingche":{"call":"妈妈"},"xiaoche":{"call":"婆婆"},"xiaofangche":{"call":"爷爷"},"tuolaji":{"call":"papi"},"jiuhuche":{"call":"mami"}}}); // fixed

  const get = () => current || { v: 1, child: { name: '小挖掘机', color: 'red' }, cars: {} };

  // ---------- the words for each car ----------
  function words(t) {
    const c = byT[t], s = get();
    if (!c) return null;
    if (c.hero) {
      const col = COLORS[s.child.color];
      return { '': s.child.name, '车': s.child.name + c.car, '色': col.word + '色', '色色': col.word + col.word };
    }
    const v = s.cars[c.key] || {}, call = v.call || '', name = v.name || '';
    const who = name || call;
    return {
      '': who || c.car,
      '全': (name + call) || c.car,
      '称': call || name || c.car,
      '车': who + c.car,
      '车称': name + c.car + call
    };
  }
  // two 称呼 side by side: 爸爸妈妈 reads as one word; anything else gets a 和
  const PAIRS = ['爸爸妈妈', '爷爷奶奶', '外公外婆', '哥哥姐姐', '弟弟妹妹'];
  const pair = (a, b) => (PAIRS.includes(a + b) ? a + b : a + '和' + b);

  function fill(text) {
    return String(text).replace(/\{([^{}:+]+)(?:\+([^{}:]+))?(?::([^{}]+))?\}/g, (m, a, b, form = '') => {
      const wa = words(a);
      if (!wa) return m;
      if (b) { const wb = words(b); return wb ? pair(wa[form], wb[form]) : m; }
      return form in wa ? wa[form] : m;
    });
  }
  // every string anywhere inside a book object
  function fillAll(x) {
    if (typeof x === 'string') return fill(x);
    if (Array.isArray(x)) return x.map(fillAll);
    if (x && typeof x === 'object') { const o = {}; for (const k in x) o[k] = fillAll(x[k]); return o; }
    return x;
  }

  function save(s) {
    const n = normalize(s);
    if (!n) return false;
    localStorage.setItem(KEY, JSON.stringify(n));
    current = n;
    return true;
  }
  // for tests and previews: use these settings now, without saving
  function use(s) { current = normalize(s); }
  function clear() { localStorage.removeItem(KEY); current = null; }

  // what is painted on a car / used in its picture description
  const label = (key) => words(byKey[key].t)[''];
  const heroColor = () => COLORS[get().child.color];

  root.Family = {
    CARS, COLORS, CALLS, DEFAULTS, byKey,
    isSet: () => !!current, get, save, use, clear, fill, fillAll, label, heroColor, normalize, clean
  };
})(typeof window !== 'undefined' ? window : globalThis);

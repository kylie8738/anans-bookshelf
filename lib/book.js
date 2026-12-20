/* 可定制书架 · 排版、翻页和书架
   A book is a plain object, registered with Book.define(book):
     { id, title, word, cars, sub, cover: { scene, label, note }, pages: [{ scene, label, lines: ['…','…'], note }], card: { pic, ask, note } }
   Story text is a template: {挖}, {卡:全}, {警:称}… are filled from the family settings (lib/family.js) here,
   when the book is defined. The pictures already carry this family's names and colour (lib/characters.js reads them).
   The target word is coloured red automatically wherever it appears.
   Then one of:
     Book.start()                – a single book page (books/NN-x/index.html): read it, or ?print=1 / ?shot=N for the PDF tools
     Book.start({ shelf: true }) – the bookshelf app (index.html): all defined books as cards, #id opens one */
(function (root) {
  const books = [];
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // colour every occurrence of the target word
  const mark = (text, word) => esc(text).split(esc(word)).join(`<span class="lz">${esc(word)}</span>`);

  // all pages of a book, cover first and word card last
  const pagesOf = (book) => [Object.assign({ kind: 'cover' }, book.cover)]
    .concat(book.pages.map((p, k) => Object.assign({ n: k + 1 }, p)))
    .concat([Object.assign({ kind: 'card' }, book.card)]);

  function pageHTML(book, p) {
    const note = `<aside class="note">${esc(p.note || '')}</aside>`;
    if (p.kind === 'cover') {
      return `<section class="page cover">${Scenes.svg(p.scene, p.label)}<div class="rule"></div>
        <div class="story"><h1 class="title">${p.titleHTML || mark(book.title, book.word)}</h1><p class="sub">${esc(book.sub || '')}</p></div>${note}</section>`;
    }
    if (p.kind === 'card') {
      return `<section class="page card"><div class="pic">${p.pic}</div>
        <h1 class="word${book.word.length > 1 ? ' two' : ''}">${esc(book.word)}</h1><p class="ask">${esc(p.ask)}</p>${note}</section>`;
    }
    return `<section class="page">${Scenes.svg(p.scene, p.label)}<div class="rule"></div>
      <div class="story">${p.lines.map(l => `<p class="line">${mark(l, book.word)}</p>`).join('')}</div>
      <div class="pg">${p.n}</div>${note}</section>`;
  }

  // ---------- PDF tools: every page stacked (?print) or one page alone (?shot=N) ----------
  function printLayout(book, only) {
    document.body.className = 'print';
    const list = pagesOf(book).filter((p, i) => !only || i === only - 1);
    document.body.innerHTML = list.map(p => pageHTML(book, p)).join('');
  }

  // ---------- the reader: pages side by side in a native horizontal scroller ----------
  const icon = {
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>',
    tip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>'
  };
  let reader = null;

  function openReader(book, { home = true } = {}) {
    closeReader();
    const list = pagesOf(book);
    const el = document.createElement('div');
    el.className = 'reader';
    el.innerHTML =
      `<div class="track">${list.map(p => `<div class="slot">${pageHTML(book, p)}</div>`).join('')}</div>` +
      (home ? `<button class="btn home" aria-label="回到书架">${icon.home}</button>` : '') +
      `<button class="btn tipbtn" aria-label="陪读提示">${icon.tip}</button>` +
      `<div class="tipbox" hidden></div>` +
      `<button class="btn side prev" aria-label="上一页">${icon.prev}</button>` +
      `<button class="btn side next" aria-label="下一页">${icon.next}</button>` +
      `<div class="count"></div>`;
    document.body.appendChild(el);
    document.body.classList.add('reading');
    const track = el.querySelector('.track'), slots = [...el.querySelectorAll('.slot')];
    const tipbox = el.querySelector('.tipbox'), count = el.querySelector('.count');
    let at = 0;

    const fit = () => {
      const s = Math.min(el.clientWidth / 1920, el.clientHeight / 1080);
      el.style.setProperty('--s', s);
    };
    const update = () => {
      const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
      if (i === at && count.textContent) return;
      at = Math.max(0, Math.min(slots.length - 1, i));
      count.textContent = `${at + 1} / ${slots.length}`;
      el.querySelector('.prev').disabled = at === 0;
      el.querySelector('.next').disabled = at === slots.length - 1;
      tipbox.hidden = true;
    };
    const go = (i) => slots[Math.max(0, Math.min(slots.length - 1, i))].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(at + 1);
      if (e.key === 'ArrowLeft') go(at - 1);
      if (e.key === 'Escape' && home) location.hash = '';
    };

    track.addEventListener('scroll', update, { passive: true });
    el.querySelector('.prev').addEventListener('click', () => go(at - 1));
    el.querySelector('.next').addEventListener('click', () => go(at + 1));
    el.querySelector('.tipbtn').addEventListener('click', () => {
      const note = slots[at].querySelector('.note').textContent.trim();
      tipbox.textContent = note || '这一页没有提示。';
      tipbox.hidden = !tipbox.hidden;
    });
    tipbox.addEventListener('click', () => (tipbox.hidden = true));
    if (home) el.querySelector('.home').addEventListener('click', () => { location.hash = ''; });
    addEventListener('resize', fit);
    addEventListener('keydown', onKey);
    reader = { el, cleanup: () => { removeEventListener('resize', fit); removeEventListener('keydown', onKey); } };
    fit(); update();
    track.focus({ preventScroll: true });
  }

  function closeReader() {
    if (!reader) return;
    reader.cleanup(); reader.el.remove(); reader = null;
    document.body.classList.remove('reading');
  }

  // ---------- the shelf ----------
  function shelfHTML() {
    return books.map((b, i) =>
      `<a class="book" href="#${b.id}" aria-label="${esc(b.title)}">` +
      `<span class="cov">${Scenes.svg(b.cover.scene, b.cover.label)}</span>` +
      `<span class="w">${esc(b.word)}</span><span class="n">${i + 1}</span></a>`).join('');
  }

  function start({ shelf = false } = {}) {
    const q = new URLSearchParams(location.search);
    if (!shelf) {
      const book = books[0];
      document.title = book.title;
      if (q.has('print')) return printLayout(book);
      if (q.has('shot')) return printLayout(book, Number(q.get('shot')));
      return openReader(book, { home: false });
    }
    const grid = document.getElementById('shelf');
    grid.innerHTML = shelfHTML();
    if (!routed) { addEventListener('hashchange', route); routed = true; }
    route();
  }
  // the shelf can be started again after the family settings change (books are defined again first)
  let routed = false;
  function route() {
    const book = books.find(b => b.id === location.hash.slice(1));
    if (book) openReader(book); else closeReader();
  }

  root.Book = { reset: () => { closeReader(); books.length = 0; }, define: (b) => books.push(root.Family ? Family.fillAll(b) : b), start, mark, books };
})(window);

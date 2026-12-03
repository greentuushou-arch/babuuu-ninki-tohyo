(function () {
  'use strict';
  const shop = window.SHOP_DATA;
  const query = new URLSearchParams(location.search);
  const WEEK = '日月火水木金土';
  const JST_OFFSET_MS = 9 * 3600 * 1000;
  const BOARD_ROWS = 5;
  const FLAG_COUNT = 22;
  /* 候補ごとの色 [濃い色, 写真の下地, 文字用]（babuuu.の黄/ピンク/青を順番に） */
  const COLORS = [['#C8102E', '#FBE4E6', '#9E0C24'], ['#1E6B4F', '#E2F0E8', '#16523C'], ['#B88A2C', '#F7E8C4', '#8A6618']]; // クリスマスカラー（赤・緑・金）
  const FLAG_COLORS = ['#C8102E', '#E3B04B', '#1E6B4F', '#FFF7E6'];
  const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (id) => document.getElementById(id);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function add(parent, ...children) { parent.append(...children); return parent; }
  function tint(node, no) {
    const [c, cl, ink] = COLORS[(no - 1) % COLORS.length];
    node.style.setProperty('--c', c);
    node.style.setProperty('--cl', cl);
    node.style.setProperty('--c-ink', ink);
    return node;
  }
  function picture(c, index, alt) {
    const src = c.imgs[index];
    if (!src) return el('span', 'ph', '商品写真');
    const img = el('img');
    img.src = src;
    img.alt = alt;
    img.loading = 'lazy';
    return img;
  }
  const byNo = (no) => shop.candidates.find((c) => c.no === no);
  /* 商品名の先頭にブランド名が付いていたら外す（ブランド名は別の行に出す） */
  const itemName = (c) => (c.brand && c.name.startsWith(c.brand) ? c.name.slice(c.brand.length).trim() : c.name);

  /* 日本時間で読む。0:00は日付だけ見せる(開始が20:00なので、しめきりの23:59は出す) */
  function jst(iso) {
    const d = new Date(new Date(iso).getTime() + JST_OFFSET_MS);
    const hm = d.getUTCHours() + ':' + String(d.getUTCMinutes()).padStart(2, '0');
    return { md: (d.getUTCMonth() + 1) + '/' + d.getUTCDate(), week: WEEK[d.getUTCDay()], hm: hm === '0:00' ? '' : hm };
  }
  function dateText(iso) { const d = jst(iso); return d.md + '(' + d.week + ')' + (d.hm ? ' ' + d.hm : ''); }
  function dateNode(iso, tail) {
    const d = jst(iso);
    return add(el('span'), el('b', '', d.md), '(' + d.week + ')' + (d.hm ? ' ' + d.hm : '') + (tail || ''));
  }
  function rangeNode(target, start, end) { add(target, dateNode(start, '〜'), ' ', dateNode(end)); }

  const STATES = {
    before: { label: 'まもなく投票スタート', btn: 'まもなく投票開始', go: 'エントリー商品を見る', to: '#cands', open: false },
    open: { label: '投票受付中', btn: 'この商品に投票', go: 'エントリー商品を見て投票する', to: '#cands', open: true },
    closed: { label: '投票は終了しました', btn: '投票は終了しました', go: '途中経過を見る', to: '#tally', open: false },
    final: { label: '結果を発表しました', btn: '投票は終了しました', go: '結果を見る', to: '#tally', open: false }
  };

  /* 見本のときだけ ?state=before|open|closed、?phase=mid|final(&n=1〜5) で確認できる */
  function demoResult() {
    const phase = query.get('phase');
    if (!shop.demo || !['mid', 'final'].includes(phase)) return null;
    const order = [5, 2, 11, 8, 1, 3, 12, 4, 6, 7, 9, 10];
    const shown = Math.min(Number(query.get('n')) || order.length, order.length); // &n=1 で1位だけ入れた状態を確認
    return { phase, updated: phase === 'final' ? '1/5 12:00' : '12/14 12:00', rows: order.slice(0, shown).map((no, i) => ({ no, rank: i + 1 })) };
  }
  function votingState(result) {
    if (result.phase === 'final') return STATES.final;
    if (shop.demo && STATES[query.get('state')]) return STATES[query.get('state')];
    const now = Date.now();
    if (now < new Date(shop.vote.openFrom || shop.vote.start)) return STATES.before;
    return now <= new Date(shop.vote.end) ? STATES.open : STATES.closed;
  }

  function voteButton(c, state) {
    const btn = el('a', 'vote', state.btn);
    if (!state.open) btn.classList.add('vote--off');
    if (state.open && c.couponUrl) {
      btn.href = c.couponUrl;
      btn.target = '_blank';
      btn.rel = 'noopener';
    } else {
      btn.setAttribute('aria-disabled', 'true'); // クーポンURL未設定の間は押せない
    }
    return btn;
  }

  /* ----- 詳しく見る（ポップアップ） ----- */
  const dialog = $('detail');
  function closeDetail() {
    if (dialog.open) dialog.close();
  }
  function detailPhotos(c) {
    const frag = document.createDocumentFragment();
    const photo = tint(el('div', 'detail__photo'), c.no);
    photo.append(picture(c, 0, c.name));
    frag.append(photo);
    if (c.imgs.length < 2) return frag;
    const thumbs = el('div', 'detail__thumbs');
    c.imgs.forEach((src, i) => {
      const b = tint(el('button'), c.no);
      b.type = 'button';
      b.setAttribute('aria-label', '写真' + (i + 1));
      b.setAttribute('aria-pressed', String(i === 0));
      b.append(picture(c, i, ''));
      b.addEventListener('click', () => {
        photo.replaceChildren(picture(c, i, c.name));
        thumbs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      });
      thumbs.append(b);
    });
    frag.append(thumbs);
    return frag;
  }
  function openDetail(no, state) {
    const c = byNo(no);
    if (!c) return;
    if (typeof dialog.showModal !== 'function') { location.hash = 'cand-' + no; return; }
    const body = $('detailBody');
    tint(body, c.no);
    const name = el('p', 'detail__name', itemName(c));
    name.id = 'detailName';
    const head = add(el('p', 'detail__no'), 'No.' + c.no, el('span', 'detail__brand', c.brand || ''));
    body.replaceChildren(detailPhotos(c), head, name);
    if (c.color) body.append(el('p', 'detail__color', 'カラー：' + c.color));
    if (c.price) body.append(add(el('p', 'detail__price'), el('b', '', c.price.toLocaleString()), '円(税込)'));
    body.append(el('p', 'detail__text', c.text));
    const points = el('ul', 'detail__points');
    c.points.forEach((p) => points.append(el('li', '', p)));
    body.append(points, voteButton(c, state));
    if (c.itemUrl) {
      const link = el('a', 'detail__item', '商品ページを見る');
      link.href = c.itemUrl;
      body.append(link);
    }
    document.documentElement.classList.add('is-modal');
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  function setupDialog() {
    $('detailClose').addEventListener('click', closeDetail);
    dialog.addEventListener('click', (e) => { if (e.target === dialog) closeDetail(); });
    dialog.addEventListener('close', () => document.documentElement.classList.remove('is-modal'));
  }

  /* ----- 各ブロック ----- */
  function renderHead(state) {
    $('demo').hidden = !shop.demo;
    $('state').textContent = state.label;
    rangeNode($('voteTerm'), shop.vote.start, shop.vote.end);
    rangeNode($('sideTerm'), shop.vote.start, shop.vote.end);
    $('go').textContent = state.go;
    $('go').href = state.to;
    const couponNote = '投票すると' + jst(shop.coupon.start).md + '〜' + jst(shop.coupon.end).md + 'に店内で使えるクーポンを獲得できます';
    $('fvCoupon').textContent = couponNote;
    $('noteCoupon').textContent = couponNote + '。';
    $('howNote').textContent = couponNote + '。';
    const flags = document.querySelector('.flags');
    for (let i = 0; i < FLAG_COUNT; i++) {
      const f = el('i');
      f.style.setProperty('--f', FLAG_COLORS[i % FLAG_COLORS.length]);
      f.style.setProperty('--i', i);
      flags.append(f);
    }
    const url = shop.anniversaryUrl;
    document.querySelectorAll('.js-anniv').forEach((a) => { a.href = url || '#'; });
    document.querySelectorAll('.js-anniv, .js-anniv-wrap').forEach((n) => { n.hidden = !url && !shop.demo; });
  }

  function renderMini(state) {
    shop.candidates.forEach((c) => {
      const mini = tint(el('button'), c.no);
      mini.type = 'button';
      mini.setAttribute('aria-label', 'No.' + c.no + ' ' + c.short + ' を詳しく見る');
      add(mini, add(el('span', 'mini__img'), picture(c, 0, '')), el('b', '', c.no));
      mini.addEventListener('click', () => openDetail(c.no, state));
      $('mini').append(add(el('li'), mini));
    });
  }

  function renderCards(state) {
    shop.candidates.forEach((c) => {
      const card = tint(el('article', 'card'), c.no);
      card.id = 'cand-' + c.no;
      const photo = add(el('button', 'card__img'), picture(c, 0, c.name));
      photo.type = 'button';
      photo.setAttribute('aria-label', c.short + ' を詳しく見る');
      photo.addEventListener('click', () => openDetail(c.no, state));
      const more = el('button', 'more', '詳しく見る');
      more.type = 'button';
      more.addEventListener('click', () => openDetail(c.no, state));
      const brand = add(el('p', 'card__brand'), el('span', 'card__no', c.no), c.brand || '');
      add(card, photo, brand, el('p', 'card__name', itemName(c)));
      if (c.color) card.append(el('p', 'card__color', c.color));
      add(card, el('span', 'card__gap'), more, voteButton(c, state));
      $('cards').append(card);
    });
  }

  /* ----- 途中経過のパタパタ掲示板（ページの一番上）
     発表前: 5段とも「？？？？？」。ときどき1段だけ商品名がちらっとめくれて、また？に戻る
     発表後: 入っている順位だけ、下の順位から順にめくれて止まり、1位は最後に長めにめくれて光る
     result.js の rows は1位だけ・3位までなど途中まででもよい（残りは？のまま） ----- */
  const WAIT_NAME = '？？？？？';
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  function flipOnce(node, text) {
    node.classList.remove('is-flip');
    void node.offsetWidth;
    node.classList.add('is-flip');
    node.textContent = text;
  }
  async function spin(node, choices, finalText, times, gap) {
    if (reduceMotion) { node.textContent = finalText; return; }
    for (let k = 0; k < times; k++) {
      flipOnce(node, choices[Math.floor(Math.random() * choices.length)]);
      await sleep(gap + k * 5); // だんだんゆっくり止まる
    }
    flipOnce(node, finalText);
  }
  function buildRows() {
    return Array.from({ length: BOARD_ROWS }, (_, i) => {
      const li = el('li');
      const rank = add(el('span', 'flap flap--rank'), String(i + 1), el('small', '', '位'));
      add(li, rank, el('span', 'flap flap--no', '?'), el('span', 'flap flap--name flap--wait', WAIT_NAME));
      $('flaprows').append(li);
      return li;
    });
  }
  function tease(rows, spinNames) {
    if (reduceMotion || !rows.length) return;
    setInterval(async () => {
      const li = rows[Math.floor(Math.random() * rows.length)];
      if (li.classList.contains('is-busy')) return;
      li.classList.add('is-busy');
      const name = li.querySelector('.flap--name');
      await spin(name, spinNames, WAIT_NAME, 6, 90);
      li.classList.remove('is-busy');
    }, 2600);
  }
  async function reveal(rows, top, spinNames, spinNos) {
    const order = top.map((_, i) => i).reverse(); // 下の順位から、1位は最後
    for (const i of order) {
      const li = rows[i];
      const c = byNo(top[i].no);
      const isFirst = i === 0;
      li.classList.add('is-busy');
      li.querySelector('.flap--rank').firstChild.textContent = String(top[i].rank);
      const name = li.querySelector('.flap--name');
      await Promise.all([
        spin(li.querySelector('.flap--no'), spinNos, String(c.no), isFirst ? 14 : 6, 55),
        spin(name, spinNames, c.short, isFirst ? 18 : 8, 60)
      ]);
      name.classList.remove('flap--wait');
      li.classList.remove('is-busy');
      li.classList.add(isFirst ? 'is-top' : 'is-set');
      await sleep(isFirst ? 0 : 250);
    }
  }
  function renderFlapboard(result) {
    const isOpen = result.phase === 'mid' || result.phase === 'final';
    const top = isOpen ? [...result.rows].sort((a, b) => a.rank - b.rank).slice(0, BOARD_ROWS).filter((r) => byNo(r.no)) : [];
    $('tallyTitle').textContent = result.phase === 'final' ? '結果発表' : '途中経過';
    $('lamp').textContent = result.phase === 'final' ? '確定' : top.length ? '更新' : '集計中';
    $('lamp').classList.toggle('is-final', result.phase === 'final');
    $('tallyNote').textContent = top.length ? result.updated + ' 時点の順位' : '途中経過は お楽しみに';
    $('tallyMore').textContent = result.phase === 'final'
      ? 'たくさんの投票ありがとうございました'
      : (top.length ? '5位まで発表 ' : '') + shop.vote.updateNote;
    const rows = buildRows();
    const spinNames = shop.candidates.map((c) => c.short);
    const spinNos = shop.candidates.map((c) => String(c.no));
    const waiting = rows.slice(top.length);
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      reveal(rows, top, spinNames, spinNos).then(() => tease(waiting, spinNames));
    };
    if (!('IntersectionObserver' in window)) { start(); return; }
    new IntersectionObserver((entries, io) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      start();
    }), { threshold: 0.3 }).observe($('flapboard'));
  }

  function renderLottery() {
    rangeNode($('lotTerm'), shop.lottery.start, shop.lottery.end);
    $('winners').textContent = shop.lottery.winners;
    shop.candidates.forEach((c) => {
      const li = tint(el('li'), c.no);
      li.append(add(el('span', 'lot__ph'), picture(c, 0, '')), el('span', 'lot__nm', c.short));
      $('lotThumbs').append(li);
    });
  }

  function renderSchedule() {
    const steps = [
      ['投票スタート', shop.vote.start],
      ['投票しめきり', shop.vote.end],
      ['結果発表', shop.vote.finalDate, 'ごろ']
    ];
    steps.forEach(([label, iso, tail]) => $('schedList').append(add(el('li'), el('span', '', label), dateNode(iso, tail))));
  }

  const result = demoResult() || window.VOTE_RESULT;
  const state = votingState(result);
  setupDialog();
  renderHead(state);
  renderMini(state);
  renderCards(state);
  renderFlapboard(result);
  renderLottery();
  renderSchedule();
})();

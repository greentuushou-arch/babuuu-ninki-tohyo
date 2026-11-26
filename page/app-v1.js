(function () {
  'use strict';
  const shop = window.SHOP_DATA;
  const query = new URLSearchParams(location.search);
  const WEEK = '日月火水木金土';
  const JST_OFFSET_MS = 9 * 3600 * 1000;
  /* 候補ごとの色(babuuu.の黄/ピンク/青を順番に) */
  const COLORS = [['#EC5586', '#FFE4EC'], ['#2E9BD0', '#DDF0F9'], ['#E8A800', '#FFF2C7']];
  const $ = (id) => document.getElementById(id);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function add(parent, ...children) { parent.append(...children); return parent; }
  function tint(node, no) {
    const [c, cl] = COLORS[(no - 1) % COLORS.length];
    node.style.setProperty('--c', c);
    node.style.setProperty('--cl', cl);
    return node;
  }

  /* 端末の時差に左右されないよう日本時間で読む。0:00と23:59は日付だけ見せる */
  function jst(iso) {
    const d = new Date(new Date(iso).getTime() + JST_OFFSET_MS);
    const hm = d.getUTCHours() + ':' + String(d.getUTCMinutes()).padStart(2, '0');
    return { md: (d.getUTCMonth() + 1) + '/' + d.getUTCDate(), week: WEEK[d.getUTCDay()], hm: hm === '0:00' || hm === '23:59' ? '' : hm };
  }
  function dateText(iso) { const d = jst(iso); return d.md + '(' + d.week + ')' + (d.hm ? ' ' + d.hm : ''); }
  function dateNode(iso, tail) {
    const d = jst(iso);
    return add(el('span'), el('b', '', d.md), '(' + d.week + ')' + (d.hm ? ' ' + d.hm : '') + (tail || ''));
  }
  function rangeNode(target, start, end) { add(target, dateNode(start, '〜'), ' ', dateNode(end)); }

  const STATES = {
    before: { label: '12月3日から投票スタート', btn: 'まもなく投票開始', go: 'エントリー商品を見る', to: '#cands', open: false },
    open: { label: '投票受付中', btn: '投票する', go: 'エントリー商品を見て投票する', to: '#cands', open: true },
    closed: { label: '投票は終了しました', btn: '投票は終了しました', go: '開票ボードを見る', to: '#tally', open: false },
    final: { label: '結果を発表しました', btn: '投票は終了しました', go: '開票結果を見る', to: '#tally', open: false }
  };

  /* 見本のときだけ ?state=before|open|closed、?phase=mid|final、&votes=0 で確認できる */
  function demoResult() {
    const phase = query.get('phase');
    if (!shop.demo || !['mid', 'final'].includes(phase)) return null;
    const votes = [812, 1450, 640, 1203, 388, 972, 455, 701, 1108, 296, 530, 865];
    const rows = shop.candidates.map((c, i) => ({ no: c.no, votes: votes[i % votes.length] }))
      .sort((a, b) => b.votes - a.votes)
      .map((r, i) => (query.get('votes') === '0' ? { no: r.no, rank: i + 1 } : { ...r, rank: i + 1 }));
    return { phase, updated: phase === 'final' ? '12/26 12:00' : '12/14 12:00', rows };
  }
  function votingState(result) {
    if (result.phase === 'final') return STATES.final;
    if (shop.demo && STATES[query.get('state')]) return STATES[query.get('state')];
    const now = Date.now();
    if (now < new Date(shop.vote.start)) return STATES.before;
    return now <= new Date(shop.vote.end) ? STATES.open : STATES.closed;
  }

  function photo(c, className) {
    const box = tint(el('span', className), c.no);
    if (c.img) {
      const img = el('img');
      img.src = c.img;
      img.alt = c.name;
      box.append(img);
    } else {
      box.append(el('span', 'slot__ph', '商品写真'));
    }
    return box;
  }

  function renderHead(state) {
    $('demo').hidden = !shop.demo;
    $('state').textContent = state.label;
    rangeNode($('voteTerm'), shop.vote.start, shop.vote.end);
    $('couponYen').textContent = shop.coupon.yen;
    $('couponTerm').textContent = jst(shop.coupon.start).md + '〜' + jst(shop.coupon.end).md;
    $('go').textContent = state.go;
    $('go').href = state.to;
  }

  function renderBoard() {
    shop.candidates.forEach((c, i) => {
      const slot = tint(el('a', 'slot'), c.no);
      slot.href = '#cand-' + c.no;
      slot.style.setProperty('--i', i);
      $('board').append(add(slot, photo(c, 'slot__img'), el('span', 'slot__no', c.no), el('span', 'slot__name', c.short)));
    });
  }

  function voteButton(c, state) {
    const btn = el('a', 'vote');
    btn.append(state.btn);
    if (state.open) btn.append(el('small', '', '100円OFFクーポンがもらえる'));
    if (!state.open) btn.classList.add('vote--off');
    if (state.open && c.couponUrl) btn.href = c.couponUrl;
    else btn.setAttribute('aria-disabled', 'true'); // URL未設定の間は押せない(見た目はそのまま)
    return btn;
  }

  function renderCandidates(state) {
    shop.candidates.forEach((c) => {
      const card = tint(el('article', 'card'), c.no);
      card.id = 'cand-' + c.no;
      const img = add(photo(c, 'card__img'), el('span', 'card__no', c.no));
      add(card, img, el('p', 'card__name', c.name));
      if (c.price) card.append(add(el('p', 'card__price'), el('b', '', c.price.toLocaleString()), '円(税込)'));
      card.append(voteButton(c, state));
      if (c.itemUrl) {
        const link = el('a', 'card__item', '商品ページを見る');
        link.href = c.itemUrl;
        card.append(link);
      }
      $('list').append(card);
    });
  }

  function rose() {
    const ring = (count, radius, size, fill) => Array.from({ length: count }, (_, i) =>
      `<ellipse cx="50" cy="${50 - radius}" rx="${size}" ry="${size * 1.15}" fill="${fill}" transform="rotate(${(360 / count) * i + radius} 50 50)"/>`).join('');
    const box = el('span', 'rose');
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = `<svg viewBox="0 0 100 100" width="100%" height="100%">${ring(12, 33, 13, '#D9416E')}${ring(10, 24, 13, '#EC5586')}${ring(8, 14, 11, '#FF7FA5')}${ring(5, 6, 7, '#FFC2D4')}</svg>`;
    return box;
  }

  function rankLabel(n) { return add(el('span', 'plate__rank'), el('b', '', n), '位'); }

  function renderWaiting() {
    $('tallyTitle').textContent = '開票ボード';
    $('tallyNote').textContent = '中間発表は ' + dateText(shop.vote.midDate);
    $('plates').classList.add('plates--wait');
    [1, 2, 3].forEach((n) => $('plates').append(add(el('li', 'plate'), rankLabel(n), el('span', 'plate__wait', '発表をお待ちください'))));
  }

  function renderTally(result) {
    if (result.phase !== 'mid' && result.phase !== 'final') { renderWaiting(); return; }
    const isFinal = result.phase === 'final';
    const shortOf = (no) => (shop.candidates.find((c) => c.no === no) || { short: '候補' + no }).short;
    $('tallyTitle').textContent = isFinal ? '開票結果' : '中間発表';
    $('tallyNote').textContent = result.updated + ' 時点の集計';
    $('plates').classList.toggle('plates--rank', result.rows.some((r) => r.votes === undefined));
    result.rows.forEach((r) => {
      const li = add(el('li', 'plate' + (r.rank === 1 ? ' plate--1' : '')), rankLabel(r.rank), el('span', 'plate__name', shortOf(r.no)));
      if (r.votes !== undefined) li.append(add(el('span', 'plate__votes'), el('b', '', r.votes.toLocaleString()), '票'));
      if (isFinal && r.rank === 1) li.append(rose());
      $('plates').append(li);
    });
    new IntersectionObserver((entries, io) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.disconnect();
    }), { threshold: 0.2 }).observe($('plates'));
  }

  function renderLottery() {
    rangeNode($('lotTerm'), shop.lottery.start, shop.lottery.end);
    $('winners').textContent = shop.lottery.winners;
    shop.candidates.forEach((c) => {
      const li = tint(el('li'), c.no);
      if (c.img) { const img = el('img'); img.src = c.img; img.alt = ''; li.append(img); } else li.textContent = c.no;
      $('lotThumbs').append(li);
    });
  }

  function renderSchedule() {
    const steps = [['投票スタート', shop.vote.start], ['中間発表', shop.vote.midDate], ['投票しめきり', shop.vote.end], ['結果発表', shop.vote.finalDate], ['クーポンが使える', shop.coupon.start]];
    steps.forEach(([label, iso]) => $('sched').append(add(el('li'), el('span', '', label), dateNode(iso))));
  }

  const result = demoResult() || window.VOTE_RESULT;
  const state = votingState(result);
  renderHead(state);
  renderBoard();
  renderCandidates(state);
  renderTally(result);
  renderLottery();
  renderSchedule();
})();

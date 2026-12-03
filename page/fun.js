/* 推しアイテム総選挙：ワクワクの仕掛け（動物のあいさつ・投票の「+1票」・スクロールで登場） */
(function () {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* FVの動物：タップで吹き出し */
  document.querySelectorAll('.guest').forEach((g) => {
    let timer = 0;
    g.addEventListener('click', () => {
      g.classList.remove('is-hi');
      void g.offsetWidth; // アニメーションをもう一度動かす
      g.classList.add('is-hi');
      clearTimeout(timer);
      timer = setTimeout(() => g.classList.remove('is-hi'), 1800);
    });
  });

  /* 投票ボタン：押すと「+1票」が浮かぶ（ボタンは後から作られるので、まとめて受け取る） */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.vote');
    if (!btn || btn.classList.contains('vote--off') || btn.getAttribute('aria-disabled')) return;
    const tag = document.createElement('span');
    tag.className = 'plus1';
    tag.textContent = '+1票';
    btn.append(tag);
    setTimeout(() => tag.remove(), 1200);
  });

  /* スクロールで少しずつ登場（カードは少しずつずらす） */
  if (reduce || !('IntersectionObserver' in window)) return;
  const start = () => {
    const targets = document.querySelectorAll('.cands__head, .steps li, .card, .lot__prize, .lot__card, .lot__nudge, .back__btn');
    if (!targets.length) return;
    document.documentElement.classList.add('js-rv');
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      io.unobserve(en.target);
    }), { threshold: 0.12 });
    targets.forEach((t) => {
      if (t.classList.contains('card')) {
        const i = Array.prototype.indexOf.call(t.parentNode.children, t);
        t.style.setProperty('--d', (i % 2) * 0.12 + 's');
      }
      t.classList.add('rv');
      io.observe(t);
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

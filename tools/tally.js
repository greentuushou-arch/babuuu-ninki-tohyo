/* 票の集計（純粋関数）。集計ツールとテストの両方から使う。店舗ページには載せない。 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Tally = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const DEFAULT_WEIGHTS = Object.freeze({ fav: 1, buy: 3 });

  function toCount(value, label) {
    const text = String(value === undefined || value === null ? '' : value).replace(/[,，\s]/g, '');
    if (text === '') throw new Error(label + 'が空です');
    if (!/^\d+$/.test(text)) throw new Error(label + 'は0以上の整数で入れてください');
    return Number(text);
  }

  /* お気に入りは開始時からの増加分だけ。解除で減った場合は0票。注文はキャンセルを除く。 */
  function countVotes(row, weights) {
    const w = weights || DEFAULT_WEIGHTS;
    const at = '候補' + row.no + 'の';
    const favStart = toCount(row.favStart, at + '開始時お気に入り数');
    const favNow = toCount(row.favNow, at + '現在のお気に入り数');
    const orders = toCount(row.orders, at + '注文数');
    const canceled = toCount(row.canceled, at + 'キャンセル数');
    if (canceled > orders) throw new Error(at + 'キャンセル数が注文数より多くなっています');
    const favGain = Math.max(0, favNow - favStart);
    const buys = orders - canceled;
    return { no: row.no, favGain, buys, votes: favGain * w.fav + buys * w.buy };
  }

  /* クーポン獲得＝1票の方式。RMSのクーポン獲得数をそのまま票にする */
  function countCoupons(row) {
    return { no: row.no, votes: toCount(row.coupons, '候補' + row.no + 'のクーポン獲得数') };
  }

  /* 同票は同順位（1,2,2,4）。並びは票の多い順、同票は候補番号順。counter で数え方を変えられる */
  function rank(rows, weights, counter) {
    const count = counter || ((r) => countVotes(r, weights));
    const counted = rows.map(count);
    const sorted = [...counted].sort((a, b) => b.votes - a.votes || a.no - b.no);
    return sorted.map((r) => ({ ...r, rank: 1 + sorted.filter((x) => x.votes > r.votes).length }));
  }

  /* 公開用。売上数とお気に入り数は含めない。votes を出さない設定なら順位だけにする。 */
  function toPublic(ranked, options) {
    return {
      phase: options.phase,
      updated: options.updated,
      rows: ranked.map((r) => (options.showVotes ? { no: r.no, rank: r.rank, votes: r.votes } : { no: r.no, rank: r.rank }))
    };
  }

  return { DEFAULT_WEIGHTS, countVotes, countCoupons, rank, toPublic };
});

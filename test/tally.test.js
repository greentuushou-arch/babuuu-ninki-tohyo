const test = require('node:test');
const assert = require('node:assert');
const { countVotes, countCoupons, rank, toPublic } = require('../tools/tally.js');
const row = (no, favStart, favNow, orders, canceled = 0) => ({ no, favStart, favNow, orders, canceled });

test('お気に入り増加1票＋購入3票で数える', () => assert.equal(countVotes(row(1, 100, 130, 10)).votes, 60));
test('お気に入りが減っても票はマイナスにならない', () => assert.equal(countVotes(row(1, 100, 80, 2)).votes, 6));
test('キャンセル分は除く', () => assert.equal(countVotes(row(1, 0, 0, 10, 4)).votes, 18));
test('カンマ付きの数字を読める', () => assert.equal(countVotes(row(1, '1,000', '1,250', '0', '0')).votes, 250));
test('空欄や文字はエラーにする', () => {
  assert.throws(() => countVotes(row(1, '', 1, 1)), /空です/);
  assert.throws(() => countVotes(row(2, 'abc', 1, 1)), /整数/);
  assert.throws(() => countVotes(row(2, -5, 1, 1)), /整数/);
});
test('キャンセルが注文より多ければエラー', () => assert.throws(() => countVotes(row(1, 0, 0, 1, 2)), /多く/));
test('同票は同順位で次を飛ばす', () => {
  const r = rank([row(1, 0, 5, 0), row(2, 0, 9, 0), row(3, 0, 5, 0), row(4, 0, 1, 0)]);
  assert.deepEqual(r.map((x) => [x.no, x.rank]), [[2, 1], [1, 2], [3, 2], [4, 4]]);
});
test('公開データに売上数とお気に入り数が出ない', () => {
  const ranked = rank([row(1, 0, 5, 3), row(2, 0, 9, 1)]);
  const shown = toPublic(ranked, { phase: 'mid', updated: 'x', showVotes: true });
  assert.deepEqual(Object.keys(shown.rows[0]).sort(), ['no', 'rank', 'votes']);
  const hidden = toPublic(ranked, { phase: 'mid', updated: 'x', showVotes: false });
  assert.deepEqual(Object.keys(hidden.rows[0]).sort(), ['no', 'rank']);
});
test('元データを書き換えない', () => {
  const rows = Object.freeze([Object.freeze(row(1, 0, 1, 1)), Object.freeze(row(2, 0, 2, 1))]);
  rank(rows);
  assert.equal(rows[0].no, 1);
});

test('クーポン方式は獲得数がそのまま票になる', () => {
  const r = rank([{ no: 1, coupons: '1,200' }, { no: 2, coupons: '1500' }, { no: 3, coupons: 1200 }], null, countCoupons);
  assert.deepEqual(r.map((x) => [x.no, x.votes, x.rank]), [[2, 1500, 1], [1, 1200, 2], [3, 1200, 2]]);
});
test('クーポン獲得数の空欄はエラー', () => assert.throws(() => countCoupons({ no: 4, coupons: '' }), /候補4のクーポン獲得数が空です/));

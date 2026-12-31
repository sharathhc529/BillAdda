import { describe, expect, test } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { balances, formatRupees, total, transfers } from '../src/lib/money.js';
import { readFood } from '../src/lib/readFood.js';

const speak = (phrases, options = {}) => {
  let state = { items: [], last: null, base: 0 };
  for (const phrase of phrases) state = readFood(state.items, phrase, { ...options, last: state.last, base: state.base });
  return state.items.map((i) => `${i.qty} ${i.name}`);
};

describe('reading food phrases', () => {
  test('food first, then the number', () => expect(speak(['masala dosa', 'four'])).toEqual(['4 Masala dosa']));
  test('several items', () => expect(speak(['2 coffee and 3 idli'])).toEqual(['3 Idli', '2 Coffee']));
  test('new items go on top, repeated ones stay in place', () =>
    expect(speak(['dosa', 'idli', 'coffee', 'dosa'])).toEqual(['1 Coffee', '1 Idli', '2 Dosa']));
  test('changes', () => expect(speak(['2 coffee', 'dosa', 'make it 3', 'one more coffee', 'remove dosa'])).toEqual(['3 Coffee']));
  test.each([
    [['masala dosa', 'masala dosa'], '2 Masala dosa'],
    [['2 masala dosa', '3 masala dosa'], '5 Masala dosa'],
    [['2 masala dosa', 'masala dosa 3'], '5 Masala dosa'],
    [['2 masala dosa', 'Masala Dosa', 'three'], '5 Masala dosa'],
    [['masala dosa', 'four', 'masala dosa'], '5 Masala dosa'],
    [['2 masala dosa', 'masala dosa', 'make it 4'], '4 Masala dosa'],
    [['ಎರಡು ದೋಸೆ', 'ದೋಸೆ', 'ಮೂರು'], '5 ದೋಸೆ'],
  ])('repeating an item adds to it: %j', (phrases, result) => {
    expect(speak(phrases)).toEqual([result]);
    expect(speak(phrases, { voice: true })).toEqual([result]);
  });
  test('names with numbers', () => expect(speak(['chicken 65', '7 up'])).toEqual(['1 7 up', '1 Chicken 65']));
  test('dish names with "and"', () => expect(speak(['fish and chips'], { voice: true })).toEqual(['1 Fish and chips']));
  test.each([
    ['ಎರಡು ದೋಸೆ ಮತ್ತು ಒಂದು ಕಾಫಿ', 'ಇನ್ನೊಂದು ಕಾಫಿ', 'ದೋಸೆ ತೆಗೆಯಿರಿ', '2 ಕಾಫಿ'],
    ['दो डोसा और एक कॉफी', 'एक और कॉफी', 'डोसा हटाओ', '2 कॉफी'],
    ['இரண்டு தோசை மற்றும் ஒரு காபி', 'இன்னொரு காபி', 'தோசை வேண்டாம்', '2 காபி'],
    ['రెండు దోస మరియు ఒక కాఫీ', 'ఇంకో కాఫీ', 'దోస వద్దు', '2 కాఫీ'],
  ])('%s', (add, more, remove, left) => expect(speak([add, more, remove])).toEqual([left]));
  test('keeps the price', () =>
    expect(readFood([{ id: 'a', name: 'Dosa', qty: 1, price: '70' }], 'dosa 3').items[0]).toMatchObject({ qty: 4, price: '70' }));
});

describe('money', () => {
  const group = {
    members: [{ id: 'a' }, { id: 'b' }, { id: 'c' }],
    expenses: [
      { kind: 'expense', amount: 1000, paidBy: 'a', among: ['a', 'b', 'c'] },
      { kind: 'expense', amount: 300, paidBy: 'b', among: ['b', 'c'] },
    ],
  };
  test('balances add up to zero', () => {
    const net = Object.values(balances(group)).reduce((sum, b) => sum + b.net, 0);
    expect(net).toBeCloseTo(0);
    expect(total(group)).toBe(1300);
  });
  test('the suggested payments settle everyone', () => {
    const paid = transfers(group, balances(group)).map((t) => ({ kind: 'payment', amount: t.amt, paidBy: t.from, among: [t.to] }));
    const after = { ...group, expenses: [...group.expenses, ...paid] };
    expect(transfers(after, balances(after))).toEqual([]);
    expect(total(after)).toBe(1300);
  });
  test('rupees', () => expect(formatRupees(123456.5)).toBe('₹1,23,456.5'));
});

test('every language has the same text and placeholders', () => {
  const read = (file) => JSON.parse(readFileSync(`src/locales/${file}`, 'utf8'));
  const [first, ...rest] = readdirSync('src/locales').map(read);
  rest.forEach((pack) => expect(Object.keys(pack)).toEqual(Object.keys(first)));
  const holes = (s) => (s.match(/\{\w\}/g) ?? []).sort();
  [first, ...rest].forEach((pack) => Object.entries(pack).forEach(([en, text]) => expect(holes(text)).toEqual(holes(en))));
});

// Run with node test.js. Each check returns the expected outcome for the headline.
'use strict';
const assert = require('node:assert/strict');
const scenarios = require('./docs/scenarios.js');

const checks = {
  1([rate, limit, manual], [previous, change, publication], { headline }) {
    // The middle rate equals the middle limit and is eligible for automatic posting.
    const post = !manual && [true, limit >= 1, false][rate];
    assert.equal(previous, '$180');
    assert.equal(change, ['+$10', '+$40', '+$70'][rate]);
    assert.equal(publication, post ? 'Automatic' : 'Awaiting approval');
    const price = post ? ['$190', '$220'][rate] : previous;
    assert(headline.includes(price));
    return price;
  },
  2([slots, rule, late], [, cutoff, file]) {
    const below = ['Auto-rejected', late ? 'Reviewed' : 'Unread', 'Unread'];
    assert.equal(cutoff, 'Top ' + (slots + 3));
    assert.equal(file, slots === 0 ? below[rule] : 'Advanced');
    return file;
  },
  3([rerun, action, gone], [, recommendation, manager]) {
    const accepted = [false, Boolean(rerun), true][action];
    assert.equal(recommendation, rerun ? 'Eligible' : 'Still adverse');
    assert.equal(manager, accepted ? 'Accepted' : action ? 'Refusal upheld' : 'No new review');
    return accepted ? (gone ? 'too late' : 'offer') : 'refused';
  },
  4([erase, block, quiet], [chat, note, message]) {
    assert.equal(chat, 'Deleted');
    assert.equal(note, erase ? 'Deleted' : 'On file');
    assert.equal(message, erase + block + quiet === 0 ? 'Sent' : 'Skipped');
    return erase ? 'erased' : message;
  },
  5([late, auto, remove], [heard, grade, flag]) {
    const heardInTime = !late && !auto;
    assert.equal(heard, heardInTime ? 'Yes' : 'No');
    assert.equal(grade, heardInTime ? 'Original grade' : 'Zero');
    assert.equal(flag, heardInTime && remove ? 'Withdrawn' : 'Retained');
    return auto ? 'automatic' : late ? 'too late' : flag;
  },
  6([auto, review, arrival], [initial, document, decision]) {
    assert.equal(initial, auto ? 'Denied' : 'Flagged');
    assert.equal(document, 'Day ' + [1, 3, 6][arrival]);
    const outcome = [['Approved', 'Denied', 'Denied'], ['Approved', 'Approved', 'Denied']][review]?.[arrival];
    assert.equal(decision, outcome ? outcome + ' on day ' + [2, 5][review] : 'None');
    if (auto) return outcome === 'Approved' ? 'reversed' : 'denial stands';
    return outcome || 'pending';
  },
  7([flag, displayOnly, pace], [, order, wait], { queue }) {
    const expected = displayOnly ? 'ABCDE' : ['DABCE', 'DEABC', 'ABCDE'][flag];
    assert.equal(queue.join(''), expected);
    assert.equal(order.replace(/\s/g, ''), expected);
    const minutes = [5, 10, 15][pace];
    assert.equal(wait, expected.indexOf('B') * minutes + ' min');
    return (expected.indexOf('B') - 1) * minutes;
  },
  8([delay, reserve, honor], [cleared, stock, price], { headline }) {
    assert.equal(cleared, 'Minute ' + [5, 15, 30][delay]);
    assert.equal(stock, reserve || delay === 0 ? 'Available' : 'Sold');
    assert.equal(price, honor || delay < 2 ? 'Valid' : 'Expired');
    if (stock === 'Available') assert(headline.includes(price === 'Valid' ? '$80' : '$120'));
    return stock === 'Sold' ? stock : price;
  }
};

assert.deepEqual(Object.keys(scenarios), Object.keys(checks));
let total = 0;
for (const [id, { fields, initial, flip, run }] of Object.entries(scenarios)) {
  const choices = fields.map(([, , options]) => options.map((_, i) => i));
  const cases = choices.reduce((rows, options) =>
    rows.flatMap(row => options.map(i => [...row, i])), [[]]);
  assert.equal(initial.length, fields.length);
  assert(initial.every((n, i) => choices[i].includes(n)));
  const changed = [...initial];
  changed[flip] = (changed[flip] + 1) % choices[flip].length;
  assert.notEqual(run(initial).headline, run(changed).headline);

  // Identical outcomes should share a headline, and distinct outcomes should be visible.
  const headlines = new Map();
  for (const input of cases) {
    const result = run(input);
    const { headline, detail, steps } = result;
    assert(headline && detail);
    const key = checks[id](input, steps.map(([, value]) => value), result);
    if (headlines.has(key)) assert.equal(headline, headlines.get(key));
    headlines.set(key, headline);
    total++;
  }
  assert.equal(new Set(headlines.values()).size, headlines.size, 'Scenario ' + id);
}
assert.equal(total, 112);
console.log('All 112 combinations passed across 8 scenarios.');

const test = require('node:test');
const assert = require('node:assert/strict');
const { visit } = require('./app.js');

const plan = (arrival, queue = 15, duration = 90) =>
  visit('09:00', '17:00', '18:00', arrival, queue, duration);

test('closing limits longer visits, last entry limits shorter ones', () => {
  const result = plan('15:30');
  assert.equal(result.latest, '16:15');
  assert.equal(result.verdict, 'Time to explore');
  assert.equal(result.remaining, 135);
  assert.equal(plan('15:30', 15, 20).latest, '16:45');
});

test('early arrival adds waiting time before the queue starts', () => {
  const result = plan('08:40');
  assert.equal(result.wait, 20);
  assert.equal(result.gate, '09:15');
  assert.equal(result.remaining, 525);
  assert.equal(plan('08:40', 15, 526).latest, null);
});

test('arrival at the limit is flagged and missing last entry means no time inside', () => {
  assert.equal(plan('16:15').verdict, 'Tight fit');
  assert.equal(plan('16:30').verdict, 'Shorten the visit');
  assert.equal(plan('16:45', 15, 10).verdict, 'Tight fit');
  assert.equal(plan('16:46').verdict, 'After last entry');
  assert.equal(plan('16:46').remaining, 0);
  assert.equal(plan('23:55').gate, 'Next day');
  assert.equal(plan('09:00', 500).latest, null);
});

test('reject overnight hours, contradictory cutoffs and malformed numbers', () => {
  for (const args of [
    ['09:00', '17:00', '06:00'],
    ['09:00', '08:00', '18:00'],
    ['09:00', '19:00', '18:00'],
  ])
    assert.throws(() => visit(...args, '13:00', 0, 30));
  for (const args of [
    ['24:12'],
    [''],
    ['12:00', -1],
    ['12:00', ''],
    ['12:00', 0, 0],
    ['12:00', 0, 1.5],
    ['12:00', 1440, 20],
  ])
    assert.throws(() => plan(...args));
});

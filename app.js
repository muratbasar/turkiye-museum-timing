'use strict';

function minutes(value) {
  if (typeof value !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) {
    throw new Error('Complete all four times on the same local day.');
  }
  const [hours, mins] = value.split(':').map(Number);
  return hours * 60 + mins;
}

function clock(time) {
  if (time >= 1440) return 'Next day';
  return [Math.floor(time / 60), time % 60].map((n) => String(n).padStart(2, '0')).join(':');
}

function visit(opens, lastEntry, closes, arrival, queue, duration) {
  const [open, last, close, arrive] = [opens, lastEntry, closes, arrival].map(minutes);
  if (open >= close || last < open || last > close) {
    throw new Error('Closing must be later than opening. Set last entry within those hours.');
  }
  if (
    ![queue, duration].every((v) => /^\d+$/.test(String(v)) && Number(v) < 1440) ||
    Number(duration) < 1
  ) {
    throw new Error(
      'Use whole minutes below 1,440. Allow at least one minute inside. A zero queue is fine.',
    );
  }

  const wait = Math.max(0, open - arrive);
  const gate = arrive + wait + Number(queue);
  // Respect both constraints even if the museum stops admitting people long before closing.
  const lastStart = Math.min(last, close - Number(duration));
  const latest = lastStart - Number(queue);
  const remaining = gate <= last ? close - gate : 0;
  const spare = close - gate - Number(duration);
  let verdict, explanation;
  if (gate > last) {
    verdict = 'After last entry';
    explanation =
      'The queue would end ' +
      (gate - last) +
      ' min after the entry cutoff. Do not count on admission.';
  } else if (spare < 0) {
    verdict = 'Shorten the visit';
    explanation =
      'Entry is within the cutoff, but the full visit would run ' + -spare + ' min beyond closing.';
  } else if (gate === last || spare === 0) {
    verdict = 'Tight fit';
    explanation =
      gate === last
        ? 'You would reach the gate exactly at last entry. Even a short delay could prevent admission.'
        : 'You would finish exactly at closing. Leave more time for the exit.';
  } else {
    verdict = 'Time to explore';
    explanation =
      'You could enter at ' +
      clock(gate) +
      ' and finish at ' +
      clock(gate + Number(duration)) +
      ', with ' +
      spare +
      ' min before closing.';
  }
  if (latest < open) {
    explanation += ' Even starting the queue at opening would not allow this full visit.';
  }
  return {
    verdict,
    explanation,
    wait,
    remaining,
    gate: clock(gate),
    latest: latest < open ? null : clock(latest),
  };
}

function mount() {
  const el = (id) => document.getElementById(id);
  const ids = ['opens', 'last-entry', 'closes', 'arrival', 'queue', 'duration'];
  function render() {
    let result;
    try {
      result = visit(...ids.map((id) => el(id).value));
    } catch (error) {
      el('timing').hidden = true;
      el('verdict').textContent = 'Check your inputs';
      el('explanation').textContent = error.message;
      return;
    }
    el('timing').hidden = false;
    el('verdict').textContent = result.verdict;
    el('explanation').textContent = result.explanation;
    el('latest').textContent = result.latest ?? 'No full visit fits';
    el('wait').textContent = result.wait + ' min';
    el('gate').textContent = result.gate;
    el('remaining').textContent = result.remaining + ' min';
  }
  for (const id of ids) el(id).addEventListener('input', render);
  el('restore').addEventListener('click', () => {
    for (const id of ids) el(id).value = el(id).defaultValue;
    render();
  });
  render();
}

if (typeof module !== 'undefined') module.exports = { visit };
if (typeof document !== 'undefined') mount();

if (typeof document !== 'undefined') {
  document.getElementById('print-plan').addEventListener('click', () => window.print());
}

// The engine's thread. tools/build-page.mjs puts the engine and DATA in front
// of this. The page sends {job, settings}; this thread answers with
//   {type: 'entry', job, head, entries}  new entries, in order, as taken;
//   {type: 'done', job, result}          the whole ranking;
//   {type: 'sure', job, sure}            how sure each entry is.
// Ranking runs in one go, so the page ends this thread to drop a job that is
// being ranked. The uncertainty pass runs in slices, between which a new job
// is picked up.

const SLICE = 2, SAMPLES = 40;
let current = 0;

onmessage = (ev) => {
  const { job, settings } = ev.data;
  current = job;
  let batch = [];
  let last = 0;
  const result = rank(DATA, settings, {
    onEntry: (entry, head) => {
      batch.push(entry);
      // The first entry at once, then a batch every 40 ms.
      const now = performance.now();
      if (batch.length === 1 && last === 0 || now - last > 40) {
        postMessage({ type: 'entry', job, head, entries: batch });
        batch = [];
        last = now;
      }
    },
  });
  postMessage({ type: 'done', job, result });
  const order = result.entries;
  const all = order.map(() => []);
  let done = 0;
  const step = () => {
    if (job !== current) return;
    const part = robustness(DATA, settings, order, { samples: SLICE, seed: 1 + done, raw: true });
    part.forEach((list, i) => all[i].push(...list));
    done += SLICE;
    if (done >= SAMPLES) postMessage({ type: 'sure', job, sure: all.map((list) => ({ pAbove1: list.filter((x) => x > 1).length / list.length })) });
    else setTimeout(step, 0);
  };
  setTimeout(step, 0);
};

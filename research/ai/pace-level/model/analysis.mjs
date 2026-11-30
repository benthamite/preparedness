// Tests of the proposed AI timing model's assumptions. Run: node analysis.mjs
// Prints tables; REVIEW.md in this folder interprets them.
import fs from 'node:fs';
import * as M from './model.mjs';

const data = JSON.parse(fs.readFileSync(new URL('../../../../data/model.json', import.meta.url)));
const ai = data.ai, lt = ai.leadTime;
const view = (t, v) => t[v];
const ratesOf = (hz, v = 'mid') => { const s = ai.hazards[hz], r = s.us || s.all; return { now: view(r.now, v), tr: view(r.transition, v), af: view(r.after, v) }; };

// Placeholder figures (illustration only; the research would replace them).
// a0: attack ability already here; peak: progress at which 90% is here; h: years for
// defenders to respond to half of a new ability; res: share never blocked; g: power on
// speed; old: share of today's risk the same defences remove; d50: (calendar variant only).
export const FIG = {
  pandemicSevere: { a0: 0.1,  peak: 0.8, h: 5,   res: 0.5,  g: 1.2, old: 0,   d50: 7 },
  cyberOutage:    { a0: 0.04, peak: 0.8, h: 4,   res: 0.3,  g: 1.2, old: 0,   d50: 5 },
  paymentsOutage: { a0: 0.04, peak: 0.5, h: 1.2, res: 0.03, g: 1.2, old: 0.5, d50: 1.5 },
  aiFraud:        { a0: 0.25, peak: 1.0, h: 3,   res: 0.5,  g: 1.0, old: 0,   d50: 4 },
  bankingCrisis:  { a0: 0.03, peak: 1.0, h: 3,   res: 0.1,  g: 1.5, old: 0,   d50: 4 },
  civilUnrest:    { a0: 0.02, peak: 1.0, h: 6,   res: 0.1,  g: 1.5, old: 0,   d50: 8 },
  greatPowerWar:  { a0: 0.02, peak: 1.0, h: 3,   res: 0.2,  g: 1.7, old: 0,   d50: 4 },
};
const HZ = Object.keys(FIG);
const C = M.DEFAULTS;
const pct = (x, d = 2) => (x * 100).toFixed(d);
const pad = (s, n) => String(s).padStart(n);
const head = (t) => console.log('\n## ' + t + '\n');
const row = (...c) => console.log(c.join('  '));

// Today's engine, for comparison: average change over five years for an automation year.
function leadFactor(leads, values, L) { if (L <= leads[0]) return values[0]; for (let i = 1; i < leads.length; i++) if (L <= leads[i]) return values[i - 1] + (values[i] - values[i - 1]) * (L - leads[i - 1]) / (leads[i] - leads[i - 1]); return values[values.length - 1]; }
const mid = (x) => (x && typeof x === 'object' && 'mid' in x ? x.mid : x);
function engineShift(hz, L) {
  const { now, tr, af } = ratesOf(hz), T = lt.turbulentYears, R = lt.runUpYears;
  const f = leadFactor(lt.leads, lt.hazards[hz].factors.map(mid), L), share = leadFactor(lt.leads, lt.afterShareByLead.map(mid), L);
  const peak = Math.min(1, now + (tr - now) * f);
  const rate = (u) => { if (u >= L) return af + (tr - af) * share * Math.max(0, 1 - (u - L) / T); const tb = L - T; const x = u >= tb ? 1 : u >= tb - R ? (u - (tb - R)) / R : 0; return now + (peak - now) * x; };
  return M.average(rate) - now;
}
const pExist = (L, v = 'mid') => { const p0 = Math.min(view(ai.pExistential, v), 0.999999), o = p0 / (1 - p0) * leadFactor(lt.leads, lt.existential.map(mid), L + 1); return o / (1 + o); };
const curve = (L, lo = 0.4, hi = 3, n = 10) => M.leads(lo * L, L, hi * L, n);
const shift = (hz, L, cfg = C, fig = FIG[hz]) => { const r = ratesOf(hz), P = M.path(fig, r, L, cfg); return P ? M.average(P.total) - r.now : NaN; };
const shiftCurve = (hz, L, cfg = C, fig = FIG[hz], n = 10) => { const r = ratesOf(hz), cal = M.calibrate(fig, r, cfg); if (!cal) return NaN; const Ls = curve(L, 0.4, 3, n); return Ls.reduce((a, l) => a + M.average(M.path(fig, r, l, cfg, cal).total), 0) / Ls.length - r.now; };
const DATES = [2028, 2029, 2030, 2032, 2035, 2040, 2050];
const Lof = (y) => y + 0.5 - 2027;

// ------------------------------------------------------------------
head('1. Invariants, every hazard, three views, dates 2027.5 to 2060');
row(pad('hazard', 16), pad('view', 4), 'scale', 'AIshare', 'refAvg=tr', 'min>=0', 'floor<=', 'smooth', 'issues');
for (const hz of HZ) for (const v of ['lo', 'mid', 'hi']) {
  const r = ratesOf(hz, v), cal = M.calibrate(FIG[hz], r, C);
  if (!cal) { row(pad(hz, 16), pad(v, 4), 'no calibration (transition <= today, or no rise)'); continue; }
  const ref = M.path(FIG[hz], r, C.refLead, C, cal); let s = 0, m = 0; for (let u = cal.window[0] + C.dt / 2; u < cal.window[1]; u += C.dt) { s += ref.total(u); m++; }
  let minR = 1, below = 0, kink = 0, issues = [], clampHit = 0;
  // Corners: the largest jump in slope between adjacent steps, at a step and at
  // half that step. On a smooth curve halving the step halves the jump (ratio 2);
  // at a corner the jump stays (ratio 1). The first three months are left out: the
  // model starts from rest at the start of 2027, which is a corner by construction.
  const jump = (P, h) => { let k = 0, prev, prevd; for (let u = 0.25; u < 39; u += h) { const x = P.total(u); if (prev !== undefined) { const dd = (x - prev) / h; if (prevd !== undefined) k = Math.max(k, Math.abs(dd - prevd)); prevd = dd; } prev = x; } return k; };
  for (let L = 0.5; L <= 33; L += 0.5) {
    const P = M.path(FIG[hz], r, L, C, cal);
    for (let u = 0; u < 39; u += C.dt) {
      const x = P.total(u); minR = Math.min(minR, x); if (x === 0 && u < P.asi) clampHit++;
      if (u <= P.asi && x < P.floorAt(P.progress(u)) - 1e-9) below++;
    }
    if (L >= 1 && L % 2 === 0) { const F = { ...C, dt: 1 / 192 }, Pf = M.path(FIG[hz], r, L, F, M.calibrate(FIG[hz], r, F)), j1 = jump(Pf, 1 / 12), j2 = jump(Pf, 1 / 24); if (j1 > 1e-9) kink = Math.max(kink, j2 / j1); }
  }
  if (clampHit) issues.push('rate held at zero ' + clampHit + ' times');
  if (r.tr <= r.now) issues.push('transition<=today');
  if (!cal.ok) issues.push('AI share of today > 100%');
  if (cal.N < 1 || cal.N > 5) issues.push('scale outside 1-5');
  row(pad(hz, 16), pad(v, 4), pad(cal.N.toFixed(2), 5), pad(pct(cal.share0, 0) + '%', 7), pad(pct(s / m) + '/' + pct(r.tr), 11), pad(minR >= 0 ? 'yes' : 'NO', 6), pad(below ? 'NO ' + below : 'yes', 7), pad(kink.toFixed(2), 6), issues.join('; '));
}
console.log('\n"smooth": worst ratio of slope jumps at a half-month step to those at a month step, on a model grid eight times finer. About 0.5 means smooth; near 1 means a corner.');

// ------------------------------------------------------------------
head('2. What each revision changes: average change over the next five years, percentage points (middle date alone)');
const TOUR = { ...C, defence: 'calendar', refLead: 5, refBefore: 3.5, refToAsi: false, roadKind: 'tour' };
const steps = [
  ['tour model (calendar defence, sized on the 3.5 years before mid-2032)', TOUR],
  ['+ last phase from the AI Futures gap without the extra year', { ...TOUR, roadKind: 'runs' }],
  ['+ defence counted from when each ability arrives', { ...TOUR, roadKind: 'runs', defence: 'reactive' }],
  ['+ sized on the window the research meant (1 year before mid-2029, to superintelligence)', C],
];
for (const hz of ['pandemicSevere', 'cyberOutage', 'paymentsOutage', 'greatPowerWar']) {
  console.log(hz); row(pad('', 84), ...DATES.map((y) => pad(y, 6)));
  row(pad("today's engine (its year = this date + 1)", 84), ...DATES.map((y) => pad(pct(engineShift(hz, Lof(y) + 1)), 6)));
  for (const [name, cfg] of steps) row(pad(name, 84), ...DATES.map((y) => pad(pct(shift(hz, Lof(y), cfg)), 6)));
  row(pad('  final model, whole reader curve (0.4 to 3 times)', 84), ...DATES.map((y) => pad(pct(shiftCurve(hz, Lof(y))), 6)));
}

// ------------------------------------------------------------------
head('3. Which figures matter: change in the five-year average when one figure moves across its plausible range (whole curve), percentage points');
const RANGES = { a0: [0.5, 2, 'x'], peak: [0.6, 1.3, 'x'], h: [0.5, 2, 'x'], res: [0.5, 1.6, 'x'], g: [1, 2, '='], old: [0, 0.5, '='] };
for (const hz of ['pandemicSevere', 'cyberOutage', 'paymentsOutage', 'greatPowerWar']) {
  console.log(hz + '   (base, low, high) by middle date'); row(pad('', 8), ...[2029, 2032, 2040].map((y) => pad(y, 22)));
  for (const [k, [lo, hi, mode]] of Object.entries(RANGES)) {
    const cells = [2029, 2032, 2040].map((y) => {
      const f = FIG[hz], v = (m) => { const q = { ...f, [k]: mode === 'x' ? f[k] * m : m }; if (k === 'a0') q.a0 = Math.min(q.a0, 0.6); if (k === 'res') q.res = Math.min(q.res, 0.9); return shiftCurve(hz, Lof(y), C, q); };
      return pad(`${pct(shiftCurve(hz, Lof(y)))} ${pct(v(lo))} ${pct(v(hi))}`, 22);
    });
    row(pad(k, 8), ...cells);
  }
}

// ------------------------------------------------------------------
head('4. Structural assumptions: five-year average change (whole curve), percentage points');
const variants = [
  ['base', C],
  ['half of progress before last phase: 0.3', { ...C, halfPoint: 0.3 }],
  ['half of progress before last phase: 0.7', { ...C, halfPoint: 0.7 }],
  ['steady progress', { ...C, roadKind: 'steady' }],
  ['last phase fixed at 2.5 years', { ...C, roadKind: 'fixed' }],
  ['reference date mid-2028', { ...C, refLead: 1.5 }],
  ['reference date mid-2031', { ...C, refLead: 4.5 }],
  ['reference window ends at top-expert AI', { ...C, refToAsi: false }],
  ['reference window opens 2 years before', { ...C, refBefore: 2 }],
  ['what has arrived did so over 2 years', { ...C, pastYears: 2 }],
  ['what has arrived did so over 8 years', { ...C, pastYears: 8 }],
  ['superintelligence gap halved', { ...C, asiA: 0.225 }],
  ['superintelligence gap doubled', { ...C, asiA: 0.9 }],
  ['risk half gone 0.5 years after superintelligence', { ...C, removeHalf: 0.5 }],
  ['risk half gone 4 years after superintelligence', { ...C, removeHalf: 4 }],
];
for (const hz of ['pandemicSevere', 'cyberOutage', 'greatPowerWar']) {
  console.log(hz); row(pad('', 50), ...DATES.map((y) => pad(y, 6)));
  for (const [name, cfg] of variants) row(pad(name, 50), ...DATES.map((y) => pad(pct(shiftCurve(hz, Lof(y), cfg)), 6)));
}

// ------------------------------------------------------------------
head('5. Number of dates drawn from the reader curve: five-year average change, pandemicSevere');
row(pad('dates', 6), ...DATES.map((y) => pad(y, 7)));
for (const n of [3, 5, 10, 20, 50, 200]) row(pad(n, 6), ...DATES.map((y) => pad(pct(shiftCurve('pandemicSevere', Lof(y), C, FIG.pandemicSevere, n), 3), 7)));
console.log('\nSame, wide curve (a quarter to 8 times):');
for (const n of [10, 50, 200]) row(pad(n, 6), ...DATES.map((y) => { const r = ratesOf('pandemicSevere'), cal = M.calibrate(FIG.pandemicSevere, r, C), Ls = curve(Lof(y), 0.25, 8, n); return pad(pct(Ls.reduce((a, l) => a + M.average(M.path(FIG.pandemicSevere, r, l, C, cal).total), 0) / Ls.length - r.now, 3), 7); }));

// ------------------------------------------------------------------
head('6. Speed and totals: total added risk while above today\'s rate, percentage points, by date of top-expert AI and power on speed');
for (const hz of ['pandemicSevere', 'cyberOutage', 'greatPowerWar']) {
  console.log(hz); row(pad('power', 6), ...[2029, 2032, 2040, 2055].map((y) => pad(y, 7)), '   peak yearly rate %:', ...[2029, 2032, 2040, 2055].map((y) => pad(y, 6)));
  for (const g of [1, 1.5, 2]) {
    const r = ratesOf(hz), fig = { ...FIG[hz], g };
    const cells = [2029, 2032, 2040, 2055].map((y) => { const P = M.path(fig, r, Lof(y), C); let tot = 0, mx = 0; for (let u = C.dt / 2; u < 39; u += C.dt) { const x = P.total(u); tot += Math.max(0, x - r.now) * C.dt; mx = Math.max(mx, x); } return [tot, mx]; });
    row(pad(g, 6), ...cells.map((c) => pad(pct(c[0]), 7)), '                      ', ...cells.map((c) => pad(pct(c[1]), 6)));
  }
}

// ------------------------------------------------------------------
head('7. What superintelligence removing all risk does to hazards AI does not drive, and existential risk');
row(pad('middle date', 12), pad('risk kept, 5y', 14), pad('risk kept, 10y', 15), pad('P(exist)', 9), pad('survival 5y', 12), pad('rate: weighted', 15), pad('unweighted', 11), ' (pandemicSevere, % a year)');
for (const y of [2028, 2029, 2030, 2032, 2035, 2040, 2050]) {
  const L = Lof(y), Ls = curve(L);
  const keep = (yrs) => Ls.reduce((a, l) => a + M.average(M.remaining(l, C), yrs), 0) / Ls.length;
  const H = M.horizon(FIG.pandemicSevere, ratesOf('pandemicSevere'), Ls, C, (l) => pExist(l));
  row(pad(y, 12), pad(pct(keep(5), 0) + '%', 14), pad(pct(keep(10), 0) + '%', 15), pad(pct(pExist(L), 0) + '%', 9), pad(pct(H.survival, 0) + '%', 12), pad(pct(H.rate, 3), 15), pad(pct(H.plainRate, 3), 11));
}

// ------------------------------------------------------------------
head('8. Views: does the calibration hold for the sceptical and concerned figures?');
for (const hz of HZ) for (const v of ['lo', 'hi']) { const r = ratesOf(hz, v); row(pad(hz, 16), pad(v, 3), 'today', pad(pct(r.now, 3), 7), 'transition', pad(pct(r.tr, 3), 7), 'ratio', pad((r.tr / r.now).toFixed(1), 5)); }

// ------------------------------------------------------------------
head('9. Yearly path, pandemicSevere, middle date alone (% a year)');
const yrs = [2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2036, 2038, 2040, 2045];
row(pad('date', 6), ...yrs.map((y) => pad(y, 6)), '  superintelligence');
for (const y of [2028, 2029, 2032, 2040]) { const P = M.path(FIG.pandemicSevere, ratesOf('pandemicSevere'), Lof(y), C); row(pad(y, 6), ...yrs.map((t) => pad(pct(P.total(t + 0.5 - 2027)), 6)), '  ' + (2027 + P.asi).toFixed(1)); }

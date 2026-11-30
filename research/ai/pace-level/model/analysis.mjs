// Tests of the proposed AI timing model's assumptions. Run: node analysis.mjs
// Prints tables; REVIEW.md in this folder interprets them. Exits with an error
// if a property that must hold does not.
import fs from 'node:fs';
import * as M from './model.mjs';

const data = JSON.parse(fs.readFileSync(new URL('../../../../data/model.json', import.meta.url)));
const ai = data.ai, lt = ai.leadTime;
const ratesAt = (hz, loc, v) => { const r = ai.hazards[hz][loc]; return { now: r.now[v], tr: r.transition[v], survivable: r.survivable === undefined ? 1 : r.survivable }; };
const ratesOf = (hz, v = 'mid') => ratesAt(hz, ai.hazards[hz].us ? 'us' : 'all', v);

// Placeholder figures by family (illustration only; the research would replace them).
// a0: attack ability already here; peak: progress at which 90% is here; h: years for
// defenders to respond to half of a new ability; res: share never blocked; g: power on
// speed; old: share of today's non-AI risk the same defences remove.
const FAMILY = {
  bio:      { a0: 0.1,  peak: 0.8, h: 5,   res: 0.5,  g: 1.2, old: 0 },
  grid:     { a0: 0.04, peak: 0.8, h: 4,   res: 0.3,  g: 1.2, old: 0 },
  payments: { a0: 0.04, peak: 0.5, h: 1.2, res: 0.03, g: 1.2, old: 0.5 },
  firms:    { a0: 0.04, peak: 0.7, h: 2.5, res: 0.2,  g: 1.2, old: 0 },
  fraud:    { a0: 0.25, peak: 1.0, h: 3,   res: 0.5,  g: 1.0, old: 0 },
  economy:  { a0: 0.03, peak: 1.0, h: 3,   res: 0.1,  g: 1.5, old: 0 },
  unrest:   { a0: 0.02, peak: 1.0, h: 6,   res: 0.1,  g: 1.5, old: 0 },
  war:      { a0: 0.02, peak: 1.0, h: 3,   res: 0.2,  g: 1.7, old: 0 },
};
const FAMILY_OF = { pandemicModerate: 'bio', pandemicSevere: 'bio', cyberOutage: 'grid', gridLong: 'grid', waterSystemFailure: 'grid', paymentsOutage: 'payments', commsOutage: 'firms', cyberSupplyShock: 'firms', aiFraud: 'fraud', bankingCrisis: 'economy', supplyShock: 'economy', civilUnrest: 'unrest', greatPowerWar: 'war', nuclearNear: 'war', nuclearFar: 'war' };
const FIG = (hz) => FAMILY[FAMILY_OF[hz]];
const ALL = Object.keys(ai.hazards), MAIN = ['pandemicSevere', 'cyberOutage', 'paymentsOutage', 'greatPowerWar'];
const C = M.DEFAULTS, SHORT = { ...C, refWindow: 'toAsi' };
const pct = (x, d = 2) => (x * 100).toFixed(d), pad = (s, n) => String(s).padStart(n), padE = (s, n) => String(s).padEnd(n);
const head = (t) => console.log('\n## ' + t + '\n'), row = (...c) => console.log(c.join('  '));
const failures = [];
const must = (ok, msg) => { if (!ok) failures.push(msg); return ok; };
const DATES = [2028, 2029, 2030, 2032, 2035, 2040, 2050], Lof = (y) => y + 0.5 - 2027;
const curve = (L, lo = 0.4, hi = 3, cfg = C) => M.leads(Math.max(cfg.minLead, lo * L), L, hi * L, cfg);
const mid = (x) => (x && typeof x === 'object' && 'mid' in x ? x.mid : x);
function leadFactor(leads, values, L) { if (L <= leads[0]) return values[0]; for (let i = 1; i < leads.length; i++) if (L <= leads[i]) return values[i - 1] + (values[i] - values[i - 1]) * (L - leads[i - 1]) / (leads[i] - leads[i - 1]); return values[values.length - 1]; }
// Total existential chance for a date, from the engine's table, which is indexed
// on full labour automation: taken here as one year after top-expert AI.
const pExist = (L, v = 'mid') => { const p0 = Math.min(ai.pExistential[v], 0.999999), o = p0 / (1 - p0) * leadFactor(lt.leads, lt.existential.map(mid), L + 1); return o / (1 + o); };
// Today's engine: average change over five years, its year taken as this date + 1.
function engineShift(hz, L) {
  const s = ai.hazards[hz], r = s.us || s.all, now = r.now.mid, tr = r.transition.mid, af = r.after.mid, T = lt.turbulentYears, R = lt.runUpYears;
  const f = leadFactor(lt.leads, lt.hazards[hz].factors.map(mid), L), share = leadFactor(lt.leads, lt.afterShareByLead.map(mid), L), peak = Math.min(1, now + (tr - now) * f);
  const rate = (u) => { if (u >= L) return af + (tr - af) * share * Math.max(0, 1 - (u - L) / T); const tb = L - T; const x = u >= tb ? 1 : u >= tb - R ? (u - (tb - R)) / R : 0; return now + (peak - now) * x; };
  return M.average(rate) - now;
}
// Five-year change, whole reader curve, no existential weighting.
const change = (hz, L, cfg = C, fig = FIG(hz), v = 'mid') => { const r = ratesOf(hz, v), cal = M.calibrate(fig, r, cfg); if (!cal.ok) return NaN; const Ls = curve(L, 0.4, 3, cfg); return Ls.reduce((a, l) => a + M.average(M.path(fig, r, l, cfg, cal).total), 0) / Ls.length - r.now; };

// ------------------------------------------------------------------
head('1. Coverage: every AI-driven hazard, location and view; do the figures give a valid size?');
for (const [label, cfg] of [['Sizes on the research\'s five years (default)', C], ['Sizes on the period up to superintelligence', SHORT]]) {
  let ok = 0, bad = 0; const reasons = {};
  for (const hz of ALL) for (const loc of Object.keys(ai.hazards[hz])) for (const v of ['lo', 'mid', 'hi']) {
    const issues = M.validate(FIG(hz), ratesAt(hz, loc, v), cfg);
    if (issues.length) { bad++; (reasons[hz] = reasons[hz] || []).push(`${loc}/${v}: ${issues[0]}`); } else ok++;
  }
  console.log(`${label}: ${ok} valid, ${bad} without a valid size.`);
  for (const [hz, rs] of Object.entries(reasons)) console.log(`  ${padE(hz, 18)} ${rs.length} cases, e.g. ${rs[0]}`);
}

// ------------------------------------------------------------------
head('2. Sizes: the two ways of matching the research\'s transition rate (central view, United States)');
row(padE('hazard', 18), pad('today', 6), pad('trans.', 6), ' | five years:', pad('size K', 7), pad('AI share', 9), pad('peak 2029', 10), ' | to superintelligence:', pad('size K', 7), pad('AI share', 9), pad('peak 2029', 10));
for (const hz of ALL) {
  const r = ratesOf(hz), cell = (cfg) => { const cal = M.calibrate(FIG(hz), r, cfg); if (!cal.ok) return [pad('none', 7), pad(isNaN(cal.share0) ? '' : pct(cal.share0, 0) + '%', 9), pad('', 10)]; const P = M.path(FIG(hz), r, 2.5, cfg, cal); let mx = 0; for (let u = 0; u < 12; u += 1 / 24) mx = Math.max(mx, P.total(u)); return [pad(pct(cal.K), 7), pad(pct(cal.share0, 0) + '%', 9), pad(pct(mx), 10)]; };
  row(padE(hz, 18), pad(pct(r.now), 6), pad(pct(r.tr), 6), '             ', ...cell(C), '                        ', ...cell(SHORT));
}
console.log('\n"peak 2029": the highest yearly rate, in %, when top-expert AI comes in mid-2029.');

// ------------------------------------------------------------------
head('3. Properties that must hold');
// 3a. The reference average equals the transition rate, by independent integration.
let worst = 0;
for (const hz of ALL) for (const v of ['lo', 'mid', 'hi']) for (const cfg of [C, SHORT]) {
  const r = ratesOf(hz, v), cal = M.calibrate(FIG(hz), r, cfg); if (!cal.ok) continue;
  const P = M.path(FIG(hz), r, cfg.refLead, cfg, cal), [a, b] = cal.window, n = 20001; let s = 0;
  for (let i = 0; i <= n; i++) s += (i === 0 || i === n ? 0.5 : 1) * P.total(a + (b - a) * i / n);
  worst = Math.max(worst, Math.abs(s / n - r.tr) / r.tr);
}
console.log(`a. Reference average equals the transition rate: worst relative error ${(worst * 100).toFixed(3)}%.`);
must(worst < 0.002, 'reference average differs from the transition rate by more than 0.2%');
// 3b. Floor: the path never goes below it before superintelligence, and reaches it after a long stall.
let below = 0, gapMax = 0;
for (const hz of ALL) for (const v of ['lo', 'mid', 'hi']) {
  const r = ratesOf(hz, v), fig = FIG(hz), cal = M.calibrate(fig, r, C); if (!cal.ok) continue;
  for (const L of [1, 2.5, 6, 15, 30]) { const P = M.path(fig, r, L, C, cal); for (let u = 0; u <= P.asi; u += 1 / 12) if (P.total(u) < P.floorAt(P.progress(u)) - 1e-10) below++; }
  for (const stop of [0, 1.5, 3, 5]) { const P = M.path(fig, r, 6, C, cal, stop, 400), x = P.progress(stop), late = P.total(399); gapMax = Math.max(gapMax, Math.abs(late - P.floorAt(x)) / Math.max(r.now, 1e-9)); }
}
console.log(`b. State risk is the floor: path below the floor in ${below} checks; after a 400-year stall the rate differs from the floor by at most ${(gapMax * 100).toFixed(3)}% of today's rate.`);
must(below === 0, 'the path goes below the state-risk floor'); must(gapMax < 0.01, 'a stalled path does not settle on the floor');
// 3c. The backlog equation: at g = 1, the integral of B equals (ability gained + B at start - B at end) x h / ln 2.
let idErr = 0;
for (const fam of Object.keys(FAMILY)) for (const L of [2, 6, 20]) { const s = M.simulate(FAMILY[fam], L, C, undefined, 60); let I = 0; const n = 60 * 96; for (let i = 0; i < n; i++) I += s.B((i + 0.5) / 96) / 96; const want = (s.o(60) - s.o0 + s.B0 - s.B(60)) * FAMILY[fam].h / Math.LN2; idErr = Math.max(idErr, Math.abs(I - want) / want); }
console.log(`c. Backlog equation: worst relative error of the integral identity ${(idErr * 100).toFixed(3)}%.`);
must(idErr < 0.01, 'the backlog integral identity fails');
// 3d. Smoothness: slope jumps at a half-month step against a month step, on the delivered grid and on one four times finer.
const jump = (P, h) => { let k = 0, prev, prevd; for (let u = 0.25; u < 39; u += h) { const x = P.total(u); if (prev !== undefined) { const dd = (x - prev) / h; if (prevd !== undefined) k = Math.max(k, Math.abs(dd - prevd)); prevd = dd; } prev = x; } return k; };
let sm = 0, smFine = 0;
for (const hz of MAIN) for (const L of [1, 2.5, 6, 15]) { const r = ratesOf(hz); for (const [cfg, set] of [[C, (x) => (sm = Math.max(sm, x))], [{ ...C, dt: C.dt / 4 }, (x) => (smFine = Math.max(smFine, x))]]) { const P = M.path(FIG(hz), r, L, cfg), j1 = jump(P, 1 / 12), j2 = jump(P, 1 / 24); if (j1 > 1e-12) set(j2 / j1); } }
console.log(`d. Smoothness: worst ratio of slope jumps (0.5 is smooth, 1 is a corner): ${sm.toFixed(2)} as delivered, ${smFine.toFixed(2)} on a grid four times finer.`);
must(sm < 0.75, 'the delivered curve has a corner');
// 3e. Progress never slows before top-expert AI, and abilities with a late peak still arrive.
let slow = 0, minArr = 1;
for (const L of [0.1, 0.25, 0.5, 1, 2, 2.5, 4, 10, 30]) { const c = M.progress(L, C); let prev = 0, prevd = 0; for (let u = L / 200; u <= L; u += L / 200) { const d = c(u) - prev; if (d < prevd - 1e-9) slow++; prevd = d; prev = c(u); } const s = M.simulate(FAMILY.war, L, C, undefined, L + 20); minArr = Math.min(minArr, s.o(L + 20)); }
console.log(`e. Progress: slows in ${slow} steps before top-expert AI; the latest-arriving ability reaches at least ${pct(minArr, 0)}% twenty years after it.`);
must(slow === 0, 'progress slows before top-expert AI'); must(minArr > 0.95, 'a late ability never arrives');
// 3f. Inputs are checked.
const throws = (f) => { try { f(); return false; } catch (e) { return true; } };
const checks = [throws(() => M.leads(1, 1, 2)), throws(() => M.leads(0.01, 1, 2)), throws(() => M.average(() => 1, 0)), Math.abs(M.listWeight({ local: 0.01, Ls: [5], years: 0.1 }).survival - 1) < 1e-12, M.validate({ ...FAMILY.fraud, a0: 0.5 }, { now: 0.1, tr: 0.3 }).length > 0, M.path({ ...FAMILY.fraud, a0: 0.5 }, { now: 0.1, tr: 0.3 }, 3) === null];
console.log(`f. Inputs: ${checks.filter(Boolean).length} of ${checks.length} bad-input checks behave (tied dates, a date before 2027, a zero horizon, a short horizon, figures implying more than 100%, a path refused).`);
must(checks.every(Boolean), 'a bad-input check fails');

// ------------------------------------------------------------------
head('4. Five-year change in the yearly probability, percentage points, by middle date (whole reader curve, central view)');
for (const hz of MAIN) {
  console.log(hz); row(pad('', 44), ...DATES.map((y) => pad(y, 6)));
  row(pad("today's engine (its year = this date + 1)", 44), ...DATES.map((y) => pad(pct(engineShift(hz, Lof(y) + 1)), 6)));
  row(pad('sizes on the research\'s five years', 44), ...DATES.map((y) => pad(pct(change(hz, Lof(y), C)), 6)));
  row(pad('sizes on the period up to superintelligence', 44), ...DATES.map((y) => pad(pct(change(hz, Lof(y), SHORT)), 6)));
}

// ------------------------------------------------------------------
head('5. Which figures matter: five-year change when one figure moves across a plausible range (base, low, high)');
const RANGES = { a0: [0.5, 2, 'x'], peak: [0.6, 1.3, 'x'], h: [0.5, 2, 'x'], res: [0.5, 1.6, 'x'], g: [1, 2, '='], old: [0, 0.5, '='] };
for (const hz of MAIN) {
  console.log(hz); row(pad('', 6), ...[2029, 2032, 2040].map((y) => pad(y, 20)), pad('AI share of today (base, low, high)', 38));
  for (const [k, [lo, hi, mode]] of Object.entries(RANGES)) {
    const f = FIG(hz), q = (m) => { const o = { ...f, [k]: mode === 'x' ? f[k] * m : m }; o.a0 = Math.min(o.a0, 0.6); o.res = Math.min(o.res, 0.9); return o; }, r = ratesOf(hz);
    const sh = (fig) => { const c = M.calibrate(fig, r, C); return c.ok ? pct(c.share0, 0) + '%' : 'none'; };
    row(pad(k, 6), ...[2029, 2032, 2040].map((y) => pad(`${pct(change(hz, Lof(y)))} ${pct(change(hz, Lof(y), C, q(lo)))} ${pct(change(hz, Lof(y), C, q(hi)))}`, 20)), pad(`${sh(f)} ${sh(q(lo))} ${sh(q(hi))}`, 38));
  }
}
console.log('\n"none": the figures have no valid size. This table shows the five-year average only; it does not show the effect on the ranking, which needs the engine.');

// ------------------------------------------------------------------
head('6. Assumptions that are not hazard figures: five-year change (whole curve, central view)');
const variants = [
  ['base', C],
  ['share of progress before the last phase: 0.3', { ...C, halfPoint: 0.3 }],
  ['share of progress before the last phase: 0.7', { ...C, halfPoint: 0.7 }],
  ['steady progress', { ...C, roadKind: 'steady' }],
  ['reference date mid-2028', { ...C, refLead: 1.5 }],
  ['reference date mid-2031', { ...C, refLead: 4.5 }],
  ['research\'s AGI is top-expert AI (no year between)', { ...C, refBefore: 0 }],
  ['research\'s AGI two years before top-expert AI', { ...C, refBefore: 2 }],
  ['superintelligence gap halved', { ...C, asiA: 0.225 }],
  ['superintelligence gap doubled', { ...C, asiA: 0.9 }],
  ['risk half gone 0.5 years after superintelligence', { ...C, removeHalf: 0.5 }],
  ['risk half gone 4 years after superintelligence', { ...C, removeHalf: 4 }],
  ['what has arrived did so over 2 years, not 4', { ...C, pastYears: 2 }],
];
for (const hz of ['pandemicSevere', 'greatPowerWar']) {
  console.log(hz); row(pad('', 50), ...DATES.map((y) => pad(y, 6)));
  for (const [name, cfg] of variants) row(pad(name, 50), ...DATES.map((y) => { const x = change(hz, Lof(y), cfg); return pad(isNaN(x) ? 'none' : pct(x), 6); }));
}

// ------------------------------------------------------------------
head('7. Does arriving sooner mean more risk in total? Added risk summed over all years, percentage-point-years (one date, no reader curve)');
row(padE('hazard, view', 26), pad('power', 6), ...[2029, 2032, 2040, 2055].map((y) => pad(y, 8)), '  highest yearly rate %:', ...[2029, 2055].map((y) => pad(y, 7)));
for (const [hz, v] of [['pandemicSevere', 'mid'], ['cyberOutage', 'mid'], ['paymentsOutage', 'mid'], ['paymentsOutage', 'hi'], ['aiFraud', 'mid'], ['greatPowerWar', 'mid']]) for (const g of [1, 1.5, 2]) {
  const r = ratesOf(hz, v), fig = { ...FIG(hz), g }, cal = M.calibrate(fig, r, C); if (!cal.ok) { row(padE(hz + ', ' + v, 26), pad(g, 6), 'no valid size'); continue; }
  const cells = [2029, 2032, 2040, 2055].map((y) => { const P = M.path(fig, r, Lof(y), C, cal, undefined, 80); let tot = 0, mx = 0; for (let u = 1 / 48; u < 80; u += 1 / 24) { const x = P.total(u), rem = M.remaining(Lof(y), C)(u); tot += (x - r.now * rem) / 24; mx = Math.max(mx, x); } return [tot, mx]; });
  row(padE(hz + ', ' + v, 26), pad(g, 6), ...cells.map((c) => pad(pct(c[0]), 8)), '                        ', pad(pct(cells[0][1]), 7), pad(pct(cells[3][1]), 7));
}
console.log('\nAdded risk is the rate less what today\'s rate would be with the same removal by superintelligence. It can be negative where defences remove old risk.');

// ------------------------------------------------------------------
head('8. How many dates to draw from the reader\'s curve: five-year average rate, % a year');
row(padE('case', 52), ...[10, 30, 100, 1000].map((n) => pad(n, 8)));
for (const [name, hz, v, q] of [['default curve, middle 2029, pandemic central', 'pandemicSevere', 'mid', [1, 2.5, 7.5]], ['default curve, middle 2040, pandemic central', 'pandemicSevere', 'mid', [5.4, 13.5, 40.5]], ['wide: 3, 20, 50 years, pandemic concerned', 'pandemicSevere', 'hi', [3, 20, 50]], ['narrow and near: 0.3, 0.6, 1.2 years, war central', 'greatPowerWar', 'mid', [0.3, 0.6, 1.2]], ['very wide: 1, 8, 60 years, payments central', 'paymentsOutage', 'mid', [1, 8, 60]]]) {
  const r = ratesOf(hz, v), cal = M.calibrate(FIG(hz), r, C);
  row(padE(name, 52), ...[10, 30, 100, 1000].map((n) => { if (!cal.ok) return pad('none', 8); const Ls = M.leads(...q, { ...C, dates: n }); return pad(pct(Ls.reduce((a, l) => a + M.average(M.path(FIG(hz), r, l, C, cal).total), 0) / Ls.length, 3), 8); }));
}

// ------------------------------------------------------------------
head('9. Superintelligence and existential risk: what is left of a hazard AI does not drive (an earthquake)');
row(pad('middle date', 12), pad('5y: rate kept', 14), pad('survival', 9), pad('weight kept', 12), pad('product', 8), '|', pad('10y: rate kept', 15), pad('survival', 9), pad('weight kept', 12), pad('product', 8), '|', pad('P(exist), middle', 17), pad('over the curve', 15));
for (const y of DATES) {
  const L = Lof(y), Ls = curve(L), cell = (yrs) => { const w = M.listWeight({ local: 1, Ls, pX: (l) => pExist(l), years: yrs }), keep = M.listWeight({ local: 1, Ls, years: yrs }).weight; return [pad(pct(keep, 0) + '%', yrs === 5 ? 14 : 15), pad(pct(w.survival, 0) + '%', 9), pad(pct(w.weight, 1) + '%', 12), pad(pct(keep * w.survival, 1) + '%', 8)]; };
  row(pad(y, 12), ...cell(5), '|', ...cell(10), '|', pad(pct(pExist(L), 0) + '%', 17), pad(pct(Ls.reduce((a, l) => a + pExist(l), 0) / Ls.length, 0) + '%', 15));
}
console.log('\n"weight kept" is the joint average the list must use. "product" multiplies the two separate averages; where they differ, applying survival after averaging would be wrong.');

// ------------------------------------------------------------------
head('10. Yearly path, severe pandemic, central view, one date (% a year)');
const yrs = [2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2036, 2038, 2040, 2045];
row(pad('date', 6), ...yrs.map((y) => pad(y, 6)), '  superintelligence');
for (const y of [2028, 2029, 2032, 2040]) { const P = M.path(FIG('pandemicSevere'), ratesOf('pandemicSevere'), Lof(y), C); row(pad(y, 6), ...yrs.map((t) => pad(pct(P.total(t + 0.5 - 2027)), 6)), '  ' + (2027 + P.asi).toFixed(1)); }

if (failures.length) { console.log('\nFAILED:\n- ' + failures.join('\n- ')); process.exit(1); }
console.log('\nAll required properties hold.');

// The proposed AI timing model, as a standalone module for testing.
//
// It is not wired into the engine (src/model.mjs). It exists so that the
// model's assumptions can be tested and reviewed before the engine is changed.
// SPEC.md in this folder describes it in words.
//
// Time `u` is in years from the start of 2027. `L` is the years from then to
// top-expert AI (AI at least as good as top experts at virtually all cognitive
// tasks). Rates are yearly probabilities.

export const DEFAULTS = {
  // Sizes. The existing research gives a rate `tr` for "the five years starting
  // when AGI arrives". Three assumptions connect that to this model:
  refLead: 2.5,           // the date of top-expert AI the figures are taken to describe: mid-2029
  refBefore: 1,           // the research's AGI comes this many years before top-expert AI
  refWindow: 'fiveYears', // 'fiveYears': the research's own window, including the fall after
                          // superintelligence. 'toAsi': from AGI to superintelligence only.
  // Progress towards top-expert AI.
  roadKind: 'runs',       // 'runs' (AI Futures gap), 'fixed' or 'steady'
  halfPoint: 0.5,         // share of progress made before the last phase starts
  // Defence.
  pastYears: 4,           // what has already arrived did so evenly over this many years
  // Superintelligence.
  asiA: 0.45, asiB: 0.8,  // years from top-expert AI to superintelligence: asiA * L^asiB
  removeHalf: 1.5,        // years after superintelligence for half of all risk to be gone
  // The reader's curve.
  dates: 30,              // equally likely dates drawn from it
  minLead: 0.1,           // dates earlier than this many years from 2027 are moved to it
  // Numerical.
  dt: 1 / 48,
};

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const LN2 = Math.LN2;
const need = (ok, msg) => { if (!ok) throw new Error(msg); };

// ---- Progress ----

// Length of the last phase before top-expert AI.
export function lastPhase(L, kind) {
  if (kind === 'steady') return L / 2;
  if (kind === 'fixed') return Math.min(2.5, 0.7 * L);
  // 'runs': the gap from automated coder to top-expert AI in the AI Futures
  // Project's August 2026 runs, G = 1.1 * (years to automated coder)^0.45,
  // where the automated coder comes at L - G.
  let lo = 0, hi = 0.7 * L;
  for (let i = 0; i < 60; i++) { const g = (lo + hi) / 2; if (g < 1.1 * Math.pow(L - g, 0.45)) lo = g; else hi = g; }
  return (lo + hi) / 2;
}

// How far AI has advanced: 0 today, 1 at top-expert AI, continuing beyond at
// the same exponential. The share `halfPoint` of the progress is made before the
// last phase starts. Progress never slows: where the last phase would take more
// than that share of the time (dates within about two and a half years), progress
// is steady instead. `stopAt` freezes progress from that time on.
export function progress(L, cfg = DEFAULTS, stopAt) {
  const hp = cfg.halfPoint, g = Math.min(lastPhase(L, cfg.roadKind) / L, 1 - hp);
  let a = 0;
  // Solve expm1(a (1 - g)) / expm1(a) = hp for a >= 0.
  if (1 - g - hp > 1e-9) { let lo = 0, hi = 200; for (let i = 0; i < 80; i++) { a = (lo + hi) / 2; if (Math.expm1(a * (1 - g)) / Math.expm1(a) > hp) lo = a; else hi = a; } }
  const c = (u) => u <= 0 ? 0 : a < 1e-9 ? u / L : Math.min(1e6, Math.expm1(a * u / L) / Math.expm1(a));
  return stopAt === undefined ? c : (u) => c(Math.min(u, stopAt));
}

// ---- Attack and defence ----

// Share of a hazard's attack ability that has arrived, as a function of
// progress: an S-curve through a0 at progress 0 and 0.9 at progress `peak`.
export function attack(p) {
  const lg = (x) => Math.log(x / (1 - x)), k = (lg(0.9) - lg(p.a0)) / p.peak, mid = -lg(p.a0) / k;
  return (x) => 1 / (1 + Math.exp(-k * (x - mid)));
}

// Years from top-expert AI to superintelligence.
export const asiGap = (L, cfg = DEFAULTS) => cfg.asiA * Math.pow(L, cfg.asiB);

// Attack ability that has arrived, `o`, and the part of it that defenders have
// not yet responded to, `B`, up to time `uEnd`. Defenders respond to each newly
// arrived ability with half-time `h`: dB/du = do/du - (ln 2 / h) B.
// Note that B counts everything not yet responded to. Of that, the share `res`
// will never be blocked and the share 1 - res will be.
export function simulate(p, L, cfg = DEFAULTS, stopAt, uEnd = 40) {
  const c = progress(L, cfg, stopAt), off = attack(p), k = LN2 / p.h, n = Math.ceil(uEnd / cfg.dt), dt = cfg.dt;
  // What arrived over the last few years and has not yet been responded to.
  const Y = cfg.pastYears;
  let o = off(0), B = Math.min(o, (p.a0 / Y) * (p.h / LN2) * (1 - Math.pow(2, -Y / p.h)));
  const o_ = [o], B_ = [B];
  for (let i = 1; i <= n; i++) { const o2 = off(c(i * dt)); B = B * Math.exp(-k * dt) + (o2 - o) * Math.exp(-k * dt / 2); o = o2; o_.push(o); B_.push(B); }
  const at = (arr) => (u) => { const x = clamp(u / dt, 0, n), i = Math.min(n - 1, Math.floor(x)); return arr[i] + (arr[i + 1] - arr[i]) * (x - i); };
  return { o: at(o_), B: at(B_), o0: o_[0], B0: B_[0], c, uEnd: n * dt };
}

// The shape of AI-driven risk at time u, before scaling:
//   res * o  +  (1 - res) * Bref * (B / Bref)^g
// `res * o` is state risk: the part no defence ever blocks. The rest is
// transition risk. `g` is the power on speed; Bref is the usual size of B in the
// reference case.
const shape = (p, s, Bref) => (u) => p.res * s.o(u) + (1 - p.res) * Bref * Math.pow(Math.max(s.B(u), 0) / Bref, p.g);

// How far defences have come in removing the part of today's risk they can
// remove: 0 today, 1 when all attack ability has arrived and been responded to.
// It follows the ability responded to, o - B, which never falls.
const responded = (o, B, p, s) => Math.max(0, (o - B - (s.o0 - s.B0)) / (1 - (s.o0 - s.B0)));

// Share of any risk still present at time u, given that superintelligence
// removes it: all of it until superintelligence, then half after `removeHalf`.
export function remaining(L, cfg = DEFAULTS) {
  const Ua = L + asiGap(L, cfg);
  return (u) => u <= Ua ? 1 : Math.pow(2, -Math.pow((u - Ua) / cfg.removeHalf, 2));
}

// ---- Sizes ----

// The reference window, in years from 2027.
export function refWindow(cfg = DEFAULTS) {
  const from = Math.max(0, cfg.refLead - cfg.refBefore);
  return [from, cfg.refWindow === 'fiveYears' ? from + 5 : cfg.refLead + asiGap(cfg.refLead, cfg)];
}

// Find the size K of the AI-driven part such that, in the reference case, the
// model's average rate over the reference window equals the transition figure.
// The rate, before superintelligence removes it, is
//   now * (1 - old * R)  +  K * (shape - shape0 + shape0 * old * R)
// where R is how far defences have come (see `responded`). So the average is
// linear in K. Returns { K, Bref, G0, share0, ok, reason, window }: share0 is the
// share of today's rate that the figures imply is already AI-driven. `ok` is
// false, with a reason, when no valid size exists.
export function calibrate(p, rates, cfg = DEFAULTS) {
  const { now, tr } = rates, Lr = cfg.refLead, [from, to] = refWindow(cfg), Ua = Lr + asiGap(Lr, cfg);
  const s = simulate(p, Lr, cfg, undefined, to + 1), rem = remaining(Lr, cfg), n = 4000, du = (to - from) / n;
  // Bref: the average unanswered ability between the research's AGI and superintelligence.
  let sb = 0, mb = 0; for (let i = 0; i < n; i++) { const u = from + (i + 0.5) * du; if (u < Ua) { sb += s.B(u); mb++; } }
  const Bref = mb ? sb / mb : 0, bad = (reason) => ({ K: NaN, Bref, G0: NaN, share0: NaN, ok: false, reason, window: [from, to] });
  if (!(Bref > 1e-9)) return bad('no attack ability arrives in the reference case');
  const G = shape(p, s, Bref), G0 = G(0), old = p.old || 0;
  let a0 = 0, a1 = 0;
  for (let i = 0; i < n; i++) { const u = from + (i + 0.5) * du, R = responded(s.o(u), s.B(u), p, s), k = rem(u); a0 += k * now * (1 - old * R); a1 += k * (G(u) - G0 + G0 * old * R); }
  a0 /= n; a1 /= n;
  if (!(a1 > 1e-9)) return bad('the AI-driven part does not rise in the reference window');
  const K = (tr - a0) / a1, share0 = K * G0 / now, out = { K, Bref, G0, share0, ok: true, reason: '', window: [from, to] };
  if (K < 0) return { ...out, ok: false, reason: 'the transition figure is below what the model gives with no AI-driven risk at all' };
  if (share0 > 1) return { ...out, ok: false, reason: `the figures imply that ${Math.round(share0 * 100)}% of today's rate is already AI-driven` };
  return out;
}

// ---- The rate path ----

// The yearly rate for one hazard and one date of top-expert AI. Returns null
// when the figures cannot reproduce the transition rate (see `calibrate`).
//   total(u):   the rate
//   floorAt(x): the state-risk floor at progress x: the rate if AI reached x
//               arbitrarily slowly, so that defenders had responded to everything
//   preAsi(u):  the rate before superintelligence's removal is applied
export function path(p, rates, L, cfg = DEFAULTS, cal = calibrate(p, rates, cfg), stopAt, uEnd) {
  if (!cal || !cal.ok) return null;
  const { now } = rates, { K, Bref, G0 } = cal, old = p.old || 0;
  const Ua = L + asiGap(L, cfg), end = uEnd || Math.max(40, Ua + 8 * cfg.removeHalf);
  const s = simulate(p, L, cfg, stopAt, end), G = shape(p, s, Bref), rem = remaining(L, cfg), off = attack(p);
  const frozen = stopAt !== undefined && stopAt < Ua;
  const pre = (u) => { const R = responded(s.o(u), s.B(u), p, s); return now * (1 - old * R) + K * (G(u) - G0 + G0 * old * R); };
  const floorAt = (x) => { const o = off(x), R = responded(o, 0, p, s); return now * (1 - old * R) + K * (p.res * o - G0 + G0 * old * R); };
  return { total: (u) => frozen ? pre(u) : pre(u) * rem(u), preAsi: pre, floorAt, progress: s.c, sim: s, cal, asi: Ua, uEnd: s.uEnd };
}

// Check a hazard's figures: a valid size exists, and for every date of top-expert
// AI in `Ls` the rate stays a probability. Returns a list of problems, empty if none.
export function validate(p, rates, cfg = DEFAULTS, Ls = [0.1, 0.25, 0.5, 1, 1.5, 2.5, 4, 6, 9, 13, 20, 30, 50]) {
  const out = [];
  if (!(p.a0 > 0 && p.a0 < 0.9)) out.push('a0 must be between 0 and 0.9');
  if (!(p.peak > 0)) out.push('peak must be positive');
  if (!(p.h > 0)) out.push('h must be positive');
  if (!(p.res >= 0 && p.res <= 1)) out.push('res must be between 0 and 1');
  if (!(p.g >= 1 && p.g <= 2)) out.push('g must be between 1 and 2');
  if (!((p.old || 0) >= 0 && (p.old || 0) <= 1)) out.push('old must be between 0 and 1');
  if (out.length) return out;
  const cal = calibrate(p, rates, cfg);
  if (!cal.ok) return [cal.reason];
  for (const L of Ls) {
    const P = path(p, rates, L, cfg, cal); let hi = 0, lo = 1;
    for (let u = 0; u < P.uEnd; u += 1 / 24) { const r = P.total(u); hi = Math.max(hi, r); lo = Math.min(lo, r); }
    if (hi > 1) out.push(`with top-expert AI ${L} years away the yearly probability reaches ${(hi * 100).toFixed(0)}%`);
    if (lo < -1e-12) out.push(`with top-expert AI ${L} years away the rate goes below zero`);
  }
  return out;
}

// ---- The reader's curve ----

const KQ = 1.2816;
export function Phi(z) { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2), q = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - q : q; }
function invPhi(pq) { let lo = -8, hi = 8; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (Phi(m) < pq) lo = m; else hi = m; } return (lo + hi) / 2; }

// The smooth distribution through three values: its 10%, 50% and 90% points.
export function dist3(a, m, b) {
  need(a < m && m < b, 'the 10%, 50% and 90% dates must be in order and distinct');
  const d1 = m - a, d2 = b - m, r = d2 / d1;
  if (Math.abs(Math.log(r)) < 1e-3) { const sg = d1 / KQ; return { X: (z) => m + sg * z, cdf: (u) => Phi((u - m) / sg) }; }
  if (r > 1) { const sg = Math.log(r) / KQ, e = d1 * r / (r - 1), t0 = m - e; return { X: (z) => t0 + e * Math.exp(sg * z), cdf: (u) => u <= t0 ? 0 : Phi(Math.log((u - t0) / e) / sg) }; }
  const sg = -Math.log(r) / KQ, e = d2 / (1 - r), t1 = m + e;
  return { X: (z) => t1 - e * Math.exp(-sg * z), cdf: (u) => u >= t1 ? 1 : 1 - Phi(Math.log((t1 - u) / e) / sg) };
}

// n equally likely values of L drawn from the reader's curve, given as the
// years from 2027 to its 10%, 50% and 90% points. The part of the curve that
// falls before `minLead` is moved to `minLead`: the model cannot represent
// top-expert AI that has already arrived.
export function leads(q10, q50, q90, cfg = DEFAULTS) {
  need(q10 >= cfg.minLead, `the 10% date must be at least ${cfg.minLead} years after the start of 2027`);
  const d = dist3(q10, q50, q90), out = [];
  for (let i = 0; i < cfg.dates; i++) out.push(Math.max(cfg.minLead, d.X(invPhi((i + 0.5) / cfg.dates))));
  return out;
}

// ---- Existential catastrophe ----

// The event is the one the engine already uses: a catastrophe after which
// nothing a household owns matters. Timing, for one date of top-expert AI: the
// share of the total chance that has fallen by time u. A smooth hump that starts
// at top-expert AI, is highest `peakAfter` years after superintelligence and
// ends `tail` years after it. The chance that fell before 2027 is taken out.
export function existentialCdf(L, cfg = DEFAULTS, { tail = 2.5, peakAfter = 0.5 } = {}) {
  const gap = asiGap(L, cfg), a = L, b = L + gap + tail, mode = (gap + peakAfter) / (gap + tail);
  // A beta density with the given mode: x^(al-1) (1-x)^(be-1), al + be = 7.
  const al = 1 + 5 * mode, be = 6 - 5 * mode, n = 400, cum = [0];
  for (let i = 0; i < n; i++) { const x = (i + 0.5) / n; cum.push(cum[i] + Math.pow(x, al - 1) * Math.pow(1 - x, be - 1)); }
  const C = (u) => { const x = clamp((u - a) / (b - a), 0, 1) * n, i = Math.min(n - 1, Math.floor(x)); return (cum[i] + (cum[i + 1] - cum[i]) * (x - i)) / cum[n]; };
  const c0 = C(0);
  return (u) => c0 >= 1 ? 1 : (C(Math.max(u, 0)) - c0) / (1 - c0);
}

// ---- What reaches the list ----

// Average of f over the first `years` years, month by month.
export function average(f, years = 5) {
  need(years > 0, 'the horizon must be positive');
  const n = Math.max(1, Math.round(years * 12)); let s = 0;
  for (let i = 0; i < n; i++) s += f((i + 0.5) * years / n);
  return s / n;
}

// The household's yearly probability of one hazard at time u, for one date.
//   local:      the household's own probability today (place, country, ticks)
//   survivable: the share of AI-added risk a household could survive (engine data)
//   P:          the model's path for the hazard, or null for a hazard AI does not drive
// AI's addition is the model's rate less today's research rate, times the
// survivable share. Superintelligence then removes the whole rate.
export function householdRate(local, survivable, P, rates, L, cfg = DEFAULTS) {
  const rem = remaining(L, cfg);
  if (!P) return (u) => local * rem(u);
  return (u) => Math.max(0, local + survivable * (P.preAsi(u) - rates.now)) * rem(u);
}

// The weight the list gives a hazard: the average over the reader's dates and
// over the horizon of (chance no existential catastrophe has happened) x
// (household rate). `pX(L)` is the total existential chance for a date, and
// `F(L)` its timing. Returns { weight, survival, rate }: rate = weight / survival.
export function listWeight({ local, survivable = 1, fig, rates, Ls, cfg = DEFAULTS, pX = () => 0, F = (L) => existentialCdf(L, cfg), years = 5 }) {
  need(years > 0, 'the horizon must be positive');
  const cal = fig ? calibrate(fig, rates, cfg) : null;
  if (fig && !cal.ok) throw new Error(cal.reason);
  const n = Math.max(1, Math.round(years * 12)); let w = 0, sv = 0;
  for (const L of Ls) {
    const P = fig ? path(fig, rates, L, cfg, cal, undefined, Math.max(40, years + 1)) : null, r = householdRate(local, survivable, P, rates, L, cfg), Fx = F(L), px = pX(L);
    for (let i = 0; i < n; i++) { const u = (i + 0.5) * years / n, S = 1 - px * Fx(u); w += S * r(u); sv += S; }
  }
  const m = Ls.length * n;
  return { weight: w / m, survival: sv / m, rate: w / sv };
}

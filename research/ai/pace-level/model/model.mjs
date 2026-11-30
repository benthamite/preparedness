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
  // The reference case: the date for which the existing transition figures were
  // estimated, and the window over which the model's average must equal them.
  refLead: 2.5,        // top-expert AI in mid-2029
  refBefore: 1,        // the window opens this many years before top-expert AI...
  refToAsi: true,      // ...and closes when superintelligence arrives
  // Progress towards top-expert AI.
  roadKind: 'runs',    // 'runs' (AI Futures gap), 'fixed' or 'steady'
  halfPoint: 0.5,      // share of progress made before the last phase starts
  // Defence.
  defence: 'reactive', // 'reactive' (counted from when each ability arrives) or 'calendar' (counted from 2027)
  pastYears: 4,        // what has already arrived did so evenly over this many years
  // Superintelligence.
  asiA: 0.45, asiB: 0.8, // years from top-expert AI to superintelligence: asiA * L^asiB
  removeHalf: 1.5,     // years after superintelligence for half of all risk to be gone
  // Numerical.
  dt: 1 / 24, uEnd: 40,
};

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const LN2 = Math.LN2;

// ---- Progress ----

// Length of the last phase before top-expert AI.
export function lastPhase(L, kind) {
  if (kind === 'steady') return L / 2;
  if (kind === 'fixed') return Math.min(2.5, 0.7 * L);
  if (kind === 'tour') return Math.min(1.25 * Math.pow(L, 0.45), 0.7 * L);
  // 'runs': the gap from automated coder to top-expert AI in the AI Futures
  // Project's August 2026 runs, G = 1.1 * (years to automated coder)^0.45,
  // where the automated coder comes at L - G.
  let lo = 0, hi = 0.7 * L;
  for (let i = 0; i < 60; i++) { const g = (lo + hi) / 2; if (g < 1.1 * Math.pow(L - g, 0.45)) lo = g; else hi = g; }
  return (lo + hi) / 2;
}

// How far AI has advanced: 0 today, 1 at top-expert AI, continuing beyond. An
// exponential in time, such that the share `halfPoint` of the progress is made
// before the last phase starts. `stopAt` freezes progress from that time on.
export function progress(L, cfg = DEFAULTS, stopAt) {
  const g = lastPhase(L, cfg.roadKind) / L, hp = cfg.halfPoint;
  let a = 0;
  // Solve expm1(a (1 - g)) / expm1(a) = hp for a; a > 0 means acceleration.
  const f = (x) => Math.abs(x) < 1e-9 ? 1 - g : Math.expm1(x * (1 - g)) / Math.expm1(x);
  if (Math.abs(f(0) - hp) > 1e-6) {
    let lo = f(0) > hp ? 0 : -80, hi = f(0) > hp ? 80 : 0;
    for (let i = 0; i < 70; i++) { a = (lo + hi) / 2; if (f(a) > hp) lo = a; else hi = a; }
  }
  const c = (u) => u <= 0 ? 0 : Math.min(6, Math.abs(a) < 1e-6 ? u / L : Math.expm1(a * u / L) / Math.expm1(a));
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

// Attack ability arrived, `o`, and the part defences will block but have not
// yet, `B`, on a grid of times.
export function simulate(p, L, cfg = DEFAULTS, stopAt) {
  const c = progress(L, cfg, stopAt), off = attack(p), k = LN2 / p.h, n = Math.round(cfg.uEnd / cfg.dt), dt = cfg.dt;
  // What arrived over the last few years and has not yet been responded to.
  const Y = cfg.pastYears;
  let o = off(0), B = Math.min(o, (p.a0 / Y) * (p.h / LN2) * (1 - Math.pow(2, -Y / p.h)));
  const o_ = [o], B_ = [B];
  for (let i = 1; i <= n; i++) { const o2 = off(c(i * dt)); B = B * Math.exp(-k * dt) + (o2 - o) * Math.exp(-k * dt / 2); o = o2; o_.push(o); B_.push(B); }
  const at = (arr) => (u) => { const x = clamp(u / dt, 0, n), i = Math.min(n - 1, Math.floor(x)); return arr[i] + (arr[i + 1] - arr[i]) * (x - i); };
  return { o: at(o_), B: at(B_), o0: o_[0], B0: B_[0], c };
}

// 'calendar' defence (the version in the second tour): the share of arrived
// attack ability that defences block, as a function of years from 2027.
const cover = (p) => { const w = Math.max(p.d50, 1) / 2.5; return (u) => (1 - p.res) / (1 + Math.exp(-(u - p.d50) / w)); };

// The shape of AI-driven risk at time u, before scaling.
//   reactive: res * o  +  (1 - res) * Bref * (B / Bref)^g
//   calendar: (1 - D) * o  +  D * Bref * (B / Bref)^g
// `res * o` is state risk: the part no defence ever blocks. The rest is
// transition risk. `g` is the power on speed; Bref is the usual size of B in the
// reference case, so that g changes nothing at the reference speed.
function shape(p, s, Bref, cfg) {
  const tr = (u) => Bref * Math.pow(Math.max(s.B(u), 0) / Bref, p.g);
  if (cfg.defence === 'calendar') { const D = cover(p); return (u) => (1 - D(u)) * s.o(u) + D(u) * tr(u); }
  return (u) => p.res * s.o(u) + (1 - p.res) * tr(u);
}

// How far defences have come in removing the part of today's risk they can
// remove: 0 today, towards 1. The same AI-era defences do this work, so it
// follows the attack ability that has arrived and been responded to. With AI far
// off, little arrives, little is responded to, and little old risk is removed.
function oldProgress(p, s, cfg) {
  if (cfg.defence === 'calendar') { const D = cover(p), D0 = D(0), top = 1 - p.res - D0; return (u) => top > 1e-6 ? Math.max(0, (D(u) - D0) / top) : 0; }
  const done0 = s.o0 - s.B0;
  // A smooth version of max(0, x), so that the curve has no corner where defences
  // first get ahead of where they are today.
  const pos = (x) => 0.5 * (x + Math.sqrt(x * x + 4e-4));
  return (u) => Math.min(1, pos((s.o(u) - s.B(u) - done0) / (1 - done0)) - pos(0));
}

// ---- Sizes ----

// Scale the shape so that, in the reference case, the average rate over the
// reference window equals the existing transition figure. Returns the scale N,
// the usual unanswered stock Bref, the shape's value today G0, and the share of
// today's rate that the figures imply is already AI-driven (must be <= 1).
export function calibrate(p, rates, cfg = DEFAULTS) {
  const { now, tr } = rates, d = tr - now, Lr = cfg.refLead;
  const from = Math.max(0, Lr - cfg.refBefore), to = cfg.refToAsi ? Lr + asiGap(Lr, cfg) : Lr;
  const s = simulate(p, Lr, cfg), dt = cfg.dt;
  let sb = 0, m = 0; for (let u = from + dt / 2; u < to; u += dt) { sb += s.B(u); m++; }
  const Bref = sb / m; if (!(Bref > 1e-6)) return null;
  const G = shape(p, s, Bref, cfg), G0 = G(0), pr = oldProgress(p, s, cfg);
  let sg = 0, sp = 0; for (let u = from + dt / 2; u < to; u += dt) { sg += G(u); sp += pr(u); }
  const rise = sg / m - G0, P = (p.old || 0) * sp / m;
  // Where the research expects no change during the transition, AI adds nothing.
  if (Math.abs(d) < 1e-12) return { N: 0, Bref, G0, share0: 0, ok: true, window: [from, to] };
  if (!(rise + G0 * P > 1e-3)) return null;
  const N = (d + now * P) / (d * (rise + G0 * P)), share0 = d * N * G0 / now;
  return { N, Bref, G0, share0, ok: share0 <= 1, window: [from, to] };
}

// ---- The rate path ----

// Share of any risk still present at time u, given that superintelligence
// removes it: all of it until superintelligence, then half after `removeHalf`.
export function remaining(L, cfg = DEFAULTS) {
  const Ua = L + asiGap(L, cfg);
  return (u) => u <= Ua ? 1 : Math.pow(2, -Math.pow((u - Ua) / cfg.removeHalf, 2));
}

// The yearly rate for one hazard and one date of top-expert AI.
// Returns { total(u), state(u), floorAt(x), cal } or null if the figures cannot
// reproduce the transition rate.
export function path(p, rates, L, cfg = DEFAULTS, cal = calibrate(p, rates, cfg), stopAt) {
  if (!cal) return null;
  const { now, tr } = rates, d = tr - now, { N, Bref, G0 } = cal;
  const s = simulate(p, L, cfg, stopAt), G = shape(p, s, Bref, cfg), pr = oldProgress(p, s, cfg);
  const nonAi = Math.max(0, now - d * N * G0), less = (u) => nonAi * (p.old || 0) * pr(u);
  const Ua = L + asiGap(L, cfg), rem = remaining(L, cfg);
  const keep = (r, u) => (stopAt !== undefined && stopAt < Ua) ? r : r * rem(u);
  const off = attack(p);
  return {
    total: (u) => keep(Math.max(0, now + d * N * (G(u) - G0) - less(u)), u),
    // Today's rate plus state risk alone, with defences fully in place.
    state: (u) => keep(Math.max(0, now + d * N * (p.res * s.o(u) - G0) - nonAi * (p.old || 0)), u),
    // The floor at each level of progress x: the rate if AI got there arbitrarily slowly.
    floorAt: (x) => Math.max(0, now + d * N * (p.res * off(x) - G0) - nonAi * (p.old || 0)),
    progress: s.c, sim: s, cal, asi: Ua,
  };
}

// ---- The reader's curve ----

const KQ = 1.2816;
export function Phi(z) { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2), q = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - q : q; }
function invPhi(pq) { let lo = -8, hi = 8; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (Phi(m) < pq) lo = m; else hi = m; } return (lo + hi) / 2; }

// The smooth distribution through three values: 10%, 50% and 90%.
export function dist3(a, m, b) {
  const d1 = m - a, d2 = b - m, r = d2 / d1;
  if (Math.abs(Math.log(r)) < 1e-3) { const sg = d1 / KQ; return { X: (z) => m + sg * z, cdf: (u) => Phi((u - m) / sg) }; }
  if (r > 1) { const sg = Math.log(r) / KQ, e = d1 * r / (r - 1), t0 = m - e; return { X: (z) => t0 + e * Math.exp(sg * z), cdf: (u) => u <= t0 ? 0 : Phi(Math.log((u - t0) / e) / sg) }; }
  const sg = -Math.log(r) / KQ, e = d2 / (1 - r), t1 = m + e;
  return { X: (z) => t1 - e * Math.exp(-sg * z), cdf: (u) => u >= t1 ? 1 : 1 - Phi(Math.log((t1 - u) / e) / sg) };
}

// n equally likely values of L drawn from the reader's curve, given as the
// years to its 10%, 50% and 90% points.
export function leads(q10, q50, q90, n = 10, minLead = 0.25) {
  const d = dist3(q10, q50, q90), out = [];
  for (let i = 0; i < n; i++) out.push(Math.max(minLead, d.X(invPhi((i + 0.5) / n))));
  return out;
}

// ---- Existential catastrophe ----

// Timing: the share of the total chance that has fallen by time u. A smooth
// hump from top-expert AI to `tail` years after superintelligence.
export function existentialCdf(L, cfg = DEFAULTS, tail = 2.5) {
  const a = L, b = L + asiGap(L, cfg) + tail;
  const C = (u) => { const x = clamp((u - a) / (b - a), 0, 1), y = 1 - x; return 20 * x ** 3 * y ** 3 + 15 * x ** 4 * y ** 2 + 6 * x ** 5 * y + x ** 6; };
  const c0 = C(0);
  return (u) => c0 >= 1 ? 1 : (C(Math.max(u, 0)) - c0) / (1 - c0);
}

// ---- What reaches the list ----

// Average of f over the first `years` years, month by month.
export const average = (f, years = 5) => { let s = 0; const n = years * 12; for (let i = 0; i < n; i++) s += f((i + 0.5) / 12); return s / n; };

// One hazard, for a reader's curve: the average yearly rate over the horizon in
// worlds without existential catastrophe, with each possible date weighted by its
// own chance of survival. `pX(L)` is the total existential chance for a date.
// Returns { rate, survival } where `rate` is the survival-weighted average rate
// and `survival` the average chance that no catastrophe has happened.
export function horizon(p, rates, Ls, cfg = DEFAULTS, pX = () => 0, years = 5) {
  const cal = calibrate(p, rates, cfg); if (!cal) return null;
  let num = 0, den = 0, plain = 0;
  for (const L of Ls) {
    const P = path(p, rates, L, cfg, cal), F = existentialCdf(L, cfg), px = pX(L);
    const n = years * 12;
    for (let i = 0; i < n; i++) { const u = (i + 0.5) / 12, sv = 1 - px * F(u), r = P.total(u); num += sv * r; den += sv; plain += r; }
  }
  const n = Ls.length * years * 12;
  return { rate: num / den, survival: den / n, plainRate: plain / n };
}

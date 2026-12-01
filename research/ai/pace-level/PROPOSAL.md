# Proposed model: AI-driven risk as pace risk and level risk (draft for review)

Status: proposal, not yet implemented. It revises `research/BRIEF-AI-PACE-LEVEL.md`
after the pilot (`pandemicSevere.json/.md`) and its check (`pandemicSevere.check.md`).

## What the model is for

A household preparedness list ranks items by expected benefit over cost. Several
hazards (pandemics, cyber and infrastructure outages, banking and supply shocks,
AI fraud, great-power and nuclear war, civil unrest) get an AI-driven shift in
their yearly probability, averaged over the reader's planning horizon (default 5
years from 2027). A chance of existential catastrophe scales every value.

## The owner's intent (paraphrased from the conversation)

- The reader gives two inputs: (1) the year of full labour automation; (2) how
  optimistic or pessimistic they are about AI risk. Everyone agrees that earlier
  automation is riskier; they disagree about magnitudes. A general model of how
  risk depends on timing should be shared by all readers; the magnitudes come
  from the two inputs.
- Pace risk is a function of the pace of progress. Below some rate (possibly
  zero, possibly positive) it vanishes.
- Level risk is the risk from having a technology at a given level, all else
  equal, and it depends on the level of other technologies: better defensive
  technology lowers it.
- AI is both the source of the risks and the potential means of eliminating
  them. A slower pace means lower pace risk, but more years spent at each level.
- With slower progress, researchers have more time to develop defensive
  capabilities ahead of the matching offensive ones (differential development,
  for example targeted reinforcement learning). In the limit of slow enough
  progress, with enough wisdom, level risk could be essentially eliminated: for
  every dangerous capability there would have been time to plan and build the
  protection first.
- Uncertain whether total exposure over the whole transition should rise or
  fall with lead time: per-year risk falls, but it lasts longer.

## Inputs

- A = the year entered + 0.5; S = 2027; lead time L = A − S.
- Concern c_r ∈ [0, 1] picks a point between the sceptic (lo), central (mid) and
  concerned (hi) values of each hazard's existing `now`, `transition` and `after`
  yearly probabilities, and of `pExistential` (log-scale interpolation, see
  `atConcern` in `src/model.mjs`). Δ = transition − now at that point.

## Rate path for one hazard, S ≤ t < A

Progress is steady: c(t) = (t − S)/L.

    rate(t) = now + Δ × [ (1 − λ) × P(t) + λ × V(t) ]

**Pace part**

    P(t) = Np × pace(L) × ramp(t)
    pace(L) = ( max(0, 1/max(L, 1) − g0) / (1/L_ref − g0) ) ^ k
    ramp(t) = min(1, (t − S) / min(L, 2))

- g0, the safe pace (share of the road per year below which pace risk vanishes;
  0 = never safe), constrained to g0 ≤ 1/(2 L_ref) to avoid a pole.
- k, steepness, default 1 unless there is evidence.

**Level part**

    V(t) = Nv × off(c(t − lag)) × G(t − S)
    off(c) = 0 below onset, linear from 0 at onset to 1 at peak, 1 above peak
    G(τ)   = F(τ) + (1 − F(τ)) × 2^(−τ / h)          (share of the attack-defence gap still open)
    F(τ)   = f0 × 2^(−τ / h2)                         (the floor, itself eroding)

- off: attack capability as a function of progress (with a lag for diffusion
  and the delay from capability to event).
- h: defence half-time, elapsed years for deployed defence to close half the
  closable gap (technical defences: build and field).
- f0: initial floor, any real number. Negative = mature defence overshoots and
  pushes the rate below today's (as the `after` rate does for pandemics); above
  1 = capabilities spread with calendar time faster than defence closes the gap.
- h2: floor half-time, for rollout to everyone and coordination (labs, open
  weights, rival states). Infinite = a permanent floor. This is how "with
  enough time and wisdom, level risk is eliminated" enters, as an empirical
  figure per hazard rather than an assumption either way.
- Because defence grows with elapsed years while offence grows with progress,
  on a slow road defence is largely in place before a given capability arrives
  (anticipatory, differential development).

**Normalisation.** L_ref = 5 for every hazard. The reference window is AGI to
automation on the reference road: t ∈ [S + 1.5, S + 5] (c from 0.3 to 1).
Np and Nv are set so that P and V each average 1 over that window at L = L_ref,
so the existing `transition` figure is reproduced there.

**Level share λ, by a freeze test.** Suppose capabilities stopped advancing at
some point on the reference road. Pace risk is the excess that would fade within
a few years without any new defence being built (institutions, regulation,
behaviour catching up). Level risk is what would last until a specific defence
is built and deployed.

## After automation (t ≥ A)

    rate(t) = after + (rate(A⁻) − after) × max(0, 1 − (t − A) / settle)

with `settleYears` per hazard. Rates are clamped to [0, 1]. This replaces the
present `afterShare`.

## What reaches the household

The shift in the hazard's yearly probability is the average of rate(t) over the
planning horizon (monthly steps) minus `now`, times the survivable share.

## Existential risk

A separate formula, to be designed by the existential researcher: the total
chance by lead time (the evidence, Lifland and Metaculus, suggests it falls with
lead), on the odds scale, and its timing (it may come after A). It scales every
value by the chance that no such catastrophe has happened over the horizon.

## Figures each hazard researcher supplies (each a lo/mid/hi triple)

λ, g0, k, f0, h, h2, onset, peak, lag, settleYears; and, per figure, which way it
moves with concern (+, −, 0), recorded for a later decision on whether the
slider should move the shape.

## Uncertainty and averaging

- The ranking uses the slider point for the magnitudes.
- Shape figures: the build step averages the whole rate path over many
  independent draws of the shape figures, into a table by lead time, which the
  ranking uses. (Averaging each figure first and then running the nonlinear
  formulas would bias it.)
- "Chance it pays" reruns the model with sampled inputs: each rerun draws the
  shape figures, and jitters the concern point around the slider (90% within
  ±0.25 of the slider's range).

## Tools

A calculator script prints, from a hazard's JSON, the rate path, total excess
exposure over the road at L = 1, 3, 5, 15, 60 relative to L_ref, sums of yearly
rates over fixed 10- and 30-year horizons against no AI, and the implied yearly
multiplier beside the earlier `ai-leadtime` factors. The validator re-runs it and
rejects rates outside [0, 1] at the lo, mid and hi figures.

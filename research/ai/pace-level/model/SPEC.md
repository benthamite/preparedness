# The AI timing model: specification for review

30 November 2026. This describes the model proposed to replace section 9 of
`MODEL.md` ("Advanced AI"). It is not yet in the engine. `model.mjs` in this
folder implements it as a standalone module, `analysis.mjs` tests it, and
`REVIEW.md` reports what the tests found. The interactive explanation for the
owner is `../tour2.html`, which still shows the version before the revisions
marked "revised" below.

## What the model is for

The preparedness list ranks household purchases by harm averted per dollar. For
that it needs, for each hazard, the average yearly probability over the reader's
planning horizon (five years from the start of 2027 by default). Advanced AI
changes some of those probabilities. This model says how, given when the reader
expects advanced AI.

## Inputs

- **The reader's curve.** Three dates: when the reader thinks it 10%, 50% and 90%
  likely that AI is at least as good as top human experts at virtually all
  cognitive tasks ("top-expert AI"). Default: a middle date, with the 10% and
  90% points at 0.4 and 3 times the years remaining.
- **A view**: sceptical, central or concerned. It selects the sizes below.
- **Sizes, from the existing research** (`research/ai/*.json`), per hazard and
  view: today's yearly probability (`now`) and the yearly probability during
  the transition (`tr`). That research defined the transition as the five years
  starting when AI can do nearly all remote cognitive work.
- **Figures per hazard, to be researched** (all placeholders today):
  - `a0`: share of the ability to attack that is already here.
  - `peak`: how far AI must advance for nine tenths of it to be here.
  - `h`: years for defenders to respond to half of a newly arrived ability.
  - `res`: share of the ability that defences never block.
  - `g`: power on speed, between 1 and 2.
  - `old`: share of today's non-AI risk that the same defences remove.

## The model

Time `u` is in years from the start of 2027. `L` is the years to top-expert AI.

**1. Progress.** `c(u)` runs from 0 today to 1 at top-expert AI and continues
beyond. It is an exponential in time: progress speeds up smoothly, and half of
it is made in a last phase of length `G`. `G` follows the AI Futures Project's
model runs for the gap from an automated coder to top-expert AI:
`G = 1.1 × (L − G)^0.45`, capped at 0.7 L.

**2. Attack.** The share of a hazard's attack ability that has arrived is an
S-curve in progress, `o = 1 / (1 + exp(−k (c − m)))`, through `a0` at `c = 0`
and 0.9 at `c = peak`.

**3. Defence (revised).** Defenders respond to each newly arrived ability with a
half-time `h`. The part they will block but have not yet is
`B(u)`, with `dB/du = do/du − (ln 2 / h) B`. A share `res` is never blocked.
What has already arrived did so evenly over the last four years, which fixes
`B(0)`.

**4. The shape of AI-driven risk.**

    shape(u) = res × o(u)  +  (1 − res) × Bref × (B(u) / Bref)^g

- `res × o` is **state risk**: the level below which the risk cannot fall,
  however slowly AI advances.
- The second term is **transition risk**: present because defenders have not
  caught up, and larger the faster AI advances.
- `Bref` is the average of `B` in the reference case, so that `g` changes
  nothing at the reference speed.

**5. Sizes (revised).** The reference case is top-expert AI in mid-2029. The
reference window runs from one year before that date to the arrival of
superintelligence. The scale `N` is set so that the model's average rate over
that window equals `tr`.

    rate(u) = now + (tr − now) × N × (shape(u) − shape(0)) − removed(u)

**6. Defences that also remove today's risk (revised).** The part of today's
rate that is not AI-driven is `now − (tr − now) N shape(0)`. Defences remove a
share `old` of it, in step with the attack ability that has arrived and been
responded to: `removed(u) = nonAI × old × progress of (o − B)`.

**7. Consistency check.** The figures imply the share of today's rate that is
already AI-driven: `(tr − now) N shape(0) / now`. Figures that imply more than
100% are rejected.

**8. Superintelligence.** It arrives `0.45 × L^0.8` years after top-expert AI
(fit to the AI Futures runs: about 0.7 years at L = 2, 2 at L = 6, 3 at L = 12).
From then on every hazard's whole rate is multiplied by `2^(−(t / 1.5)^2)`,
where `t` is the years since superintelligence: half gone after 1.5 years. This
applies to all hazards in the model, including those AI does not drive.

**9. Existential catastrophe (revised).** A total chance per date from the
existing research (lower for later dates), spread over a smooth hump from
top-expert AI to 2.5 years after superintelligence. The reader can replace it
with their own curve.

**10. What reaches the list.** Ten equally likely dates are drawn from the
reader's curve. For each, the model computes the hazard's rate path and the
chance that no existential catastrophe has happened. The list uses the average
rate over the horizon, with each date weighted by its own chance of survival.

## Properties tested (`analysis-output.txt`, section 1)

- The average over the reference window equals `tr` for every hazard and view.
- Rates never go below zero, and never below the state-risk floor before
  superintelligence.
- Curves are smooth: no corners after the first three months.

## Decisions (fixed)

The owner made or approved these. A reviewer should treat them as constraints.

1. Risk is split into state risk and transition risk, after Bostrom and Trammell
   and Aschenbrenner (2026). Reason: it matches the owner's intuition and the
   best available framework.
2. State risk is the level below which risk cannot fall, however slowly AI
   advances. Reason: the owner's definition; it is the paper's.
3. The power on speed is an explicit figure between 1 and 2 for each family of
   hazards. Reason: fixing it at 1 would rule out "faster is worse in total"
   whatever the evidence.
4. Each hazard has an attack curve that follows AI progress and a defence that
   grows with the passing of years. Fraud depends on the country's rules; cyber
   stays as four hazards. Reason: the literature review found the balance
   differs by hazard.
5. Defences can also remove part of today's risk, so AI can leave a hazard safer
   than today before superintelligence. Reason: defenders fix old weaknesses too.
6. The reader's date means top-expert AI, not full labour automation. Reason:
   published forecasts and the risks both follow cognitive milestones.
7. Superintelligence follows after a gap taken from the AI Futures runs. After
   it, in worlds without existential catastrophe, every hazard's risk goes to
   zero, including hazards AI does not drive. Reason: the owner's position.
8. The reader's only timing input is a curve they shape (10%, 50%, 90% dates),
   and they can also shape the existential curve. Reason: the owner asked for
   it; a single year misleads a model this nonlinear.
9. Every curve is smooth: no straight segments or corners. Reason: the owner
   rejected the earlier piecewise-linear curves as unrealistic.
10. Sizes (today's and transition rates) come from the existing research.
    Reason: no ground yet to redo them.
11. AI's help with natural hazards (lower harm, not lower chance) is a separate
    later change. Banking risk if AI stalls and data-centre demand on power
    grids are left out. For pathogens and nuclear weapons the zero-risk rule is
    kept, with a sensitivity for slower removal.
12. The model's start stays at the beginning of 2027; periodic updates will
    re-research the rates.

## Author's choices, not yet approved by the owner

These came out of the revision of 30 November and change or refine something
above. They need the owner's approval.

- **A. Defence counted from when each ability arrives**, not from 2027, and one
  figure `h` in place of two ("year half the defence is in place" and "catch-up
  time"). Reason: defence timescales in the sources run from when a threat
  appears; a defence clock that starts in 2027 lets defenders finish before the
  threat exists.
- **B. The reference case and window in step 5.** Before: the 3.5 years before
  mid-2032. Reason: the research defined its transition figure for the years
  after AI can do remote cognitive work, and the reader's date now means that
  milestone, not full labour automation a year or more later.
- **C. The last phase in step 1 without an added year** for physical build-out.
  Reason: the date no longer includes it.
- **D. Old risk is removed in step with responded-to ability** (step 6), not on
  a clock that starts in 2027. Reason: with AI far off, AI-era defences would
  not already be removing today's risk.
- **E. The existential window scales with the gap to superintelligence**
  (step 9). Before: a fixed four years after the date.
- **F. Where the research expects no change (`tr = now`), AI adds nothing.**
  This occurs for the sceptical view of banking crises.

## Known weak points (see `REVIEW.md`)

- The share of progress made before the last phase (one half) has no source.
- The time for superintelligence to remove risk (1.5 years) has no source.
- The reference window decides the sizes and rests on reading one definition.
- All per-hazard figures are placeholders.

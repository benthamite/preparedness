# The AI timing model: specification

30 November 2026, second version, after an independent review
(`CODEX-REVIEW.md`; what was accepted is in `ADJUDICATION.md`). This describes
the model proposed to replace section 9 of `MODEL.md` ("Advanced AI"). It is not
yet in the engine. `model.mjs` implements it as a standalone module,
`analysis.mjs` tests it (output in `analysis-output.txt`), and `REVIEW.md` says
what the tests found. The interactive explanation for the owner,
`../tour2.html`, still shows an earlier version.

## What the model is for

The preparedness list ranks household purchases by harm averted per dollar. For
that it needs, for each hazard, a weight: the household's average yearly
probability of the hazard over the planning horizon (five years from the start of
2027 by default), counted only in worlds where no existential catastrophe has
happened. Advanced AI changes those weights. This model says how, given when the
reader expects advanced AI.

## Inputs

- **The reader's curve.** Three dates, in order and distinct: when the reader
  thinks it 10%, 50% and 90% likely that AI is at least as good as top human
  experts at virtually all cognitive tasks ("top-expert AI"). The 10% date must
  be at least 0.1 years after the start of 2027. Default: a middle date, with
  the other two at 0.4 and 3 times the years remaining.
- **A view**: sceptical, central or concerned. It selects the sizes below.
- **Sizes, from the existing research** (`research/ai/*.json`), per hazard,
  place and view: today's yearly probability (`now`), the yearly probability
  during the transition (`tr`), and the share of AI-added risk a household could
  survive. That research defined the transition as "the five years starting
  when AGI arrives", AGI being AI that can do nearly all remote cognitive work,
  and said the period "covers any intelligence explosion, the arrival of ASI,
  and the period of greatest geopolitical and economic instability".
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
beyond at the same exponential. Progress speeds up smoothly and never slows.
Half of it is made in a last phase of length `G`, which follows the AI Futures
Project's model runs for the gap from an automated coder to top-expert AI:
`G = 1.1 × (L − G)^0.45`. Where that phase would take more than half the time
left (dates within about two and a half years), progress is steady instead.
The scale beyond 1 has no meaning of its own: superintelligence is placed by
step 8, not by a value of `c`.

**2. Attack.** The share of a hazard's attack ability that has arrived is an
S-curve in progress, `o = 1 / (1 + exp(−k (c − m)))`, through `a0` at `c = 0`
and 0.9 at `c = peak`.

**3. Defence.** Defenders respond to each newly arrived ability with a half-time
`h`. `B(u)` is the ability that has arrived and not yet been responded to:
`dB/du = do/du − (ln 2 / h) B`. Of any ability, a share `res` is never blocked
and a share `1 − res` is blocked once responded to. So `B` counts everything
awaiting a response, and `(1 − res) B` is the part of it that will be blocked.
What has already arrived is taken to have arrived evenly over the last four
years, which fixes `B(0)`.

**4. The shape of AI-driven risk.**

    shape(u) = res × o(u)  +  (1 − res) × Bref × (B(u) / Bref)^g

- `res × o` is **state risk**: the level below which the risk cannot fall,
  however slowly AI advances.
- The second term is **transition risk**: present because defenders have not
  caught up, and larger the faster AI advances.
- `Bref` is the average of `B` in the reference case between the research's AGI
  and superintelligence. It is the point at which `g` leaves the transition
  term unchanged.

**5. Defences that also remove today's risk.** `R(u)` is how far defences have
come: 0 today, 1 when all attack ability has arrived and been responded to,
`R = (o − B − (o₀ − B₀)) / (1 − (o₀ − B₀))`. It never falls. Defences remove the
share `old × R` of the part of today's rate that is not AI-driven.

**6. The rate before superintelligence.** With `K` the size of the AI-driven
part:

    pre(u) = now × (1 − old × R)  +  K × (shape(u) − shape(0) + shape(0) × old × R)

The share of today's rate that is already AI-driven is `K × shape(0) / now`.

**7. Sizes.** `K` is set so that, in a reference case, the model's average rate
over a reference window equals `tr`. The average is linear in `K`, so `K` has a
closed form and needs no division by `tr − now`. Three assumptions define the
reference case, and none comes from a source:

- the figures describe top-expert AI in mid-2029;
- the research's AGI comes one year before top-expert AI;
- the window is the research's own five years from that AGI, and the average is
  taken of the final rate, including its fall after superintelligence.

A size is valid only if `K ≥ 0` and the AI-driven share of today's rate is at
most 100%. Figures with no valid size are rejected with the reason, and so are
figures that give a yearly probability above 100% for any date of top-expert AI.
The module refuses to produce a path from them.

**8. Superintelligence.** It arrives `0.45 × L^0.8` years after top-expert AI
(fit to the AI Futures runs: about 0.7 years at L = 2, 2 at L = 6, 3 at L = 12).
From then on every hazard's whole rate is multiplied by `2^(−(t / 1.5)^2)`,
where `t` is the years since superintelligence: half gone after 1.5 years. This
applies to all hazards in the model, including those AI does not drive.

    rate(u) = pre(u) × remaining(u)

**9. Existential catastrophe.** The event is the engine's: a catastrophe after
which nothing a household owns matters. Each date of top-expert AI has a total
chance, from the existing research (lower for later dates; that table is
indexed on full labour automation, taken as one year after top-expert AI). Its
timing is a smooth hump that starts at top-expert AI, is highest half a year
after superintelligence and ends 2.5 years after it. The reader can replace the
total and the timing with their own curve in calendar time.

**10. The household's rate.** For a household whose own probability of the
hazard today is `local` (it depends on place and may differ from the research's
`now`):

    household(u) = max(0, local + survivable × (pre(u) − now)) × remaining(u)

For a hazard AI does not drive, `household(u) = local × remaining(u)`.

**11. What reaches the list.** Thirty equally likely dates are drawn from the
reader's curve. The weight of a hazard is the average, over those dates and
over the months of the horizon, of

    (chance no existential catastrophe has happened by then, for that date) × household(u)

This is a joint average. Averaging the rate and the survival separately and
multiplying them gives a different, wrong number for near dates.

## Still to specify before the engine is changed

- **The engine's other uses of the date.** The impartial valuation ends the
  value of a member's work at the year of full labour automation. That cutoff
  must keep its own meaning, for example top-expert AI plus a stated number of
  years. It must not silently take the new date.
- **Precedence.** A probability the reader sets by hand for a hazard overrides
  all of this, as now. With no curve given, AI is left out, as now.
- **Places.** The research gives sizes for three places. Fraud under strong
  central rules has no sizes of its own.

## Properties tested (`analysis-output.txt`, section 3)

For all fifteen AI-driven hazards, every place and all three views:

- The reference average equals `tr`, checked by a separate integration.
- Before superintelligence the rate never goes below the state-risk floor, and
  after a long stall in progress it settles on the floor.
- The backlog equation satisfies its integral identity.
- Curves are smooth after the first three months. (The model starts from rest
  at the start of 2027.)
- Progress never slows before top-expert AI, and late abilities still arrive.
- Bad inputs are refused: dates out of order, a date before 2027, a horizon of
  zero, and figures with no valid size.

## Decisions (fixed)

The owner made or approved these. A reviewer should treat them as constraints.

1. Risk is split into state risk and transition risk, after Bostrom and Trammell
   and Aschenbrenner (2026).
2. State risk is the level below which risk cannot fall, however slowly AI
   advances.
3. The power on speed is an explicit figure between 1 and 2 for each family of
   hazards.
4. Each hazard has an attack curve that follows AI progress and a defence that
   grows with the passing of years. Fraud depends on the country's rules; cyber
   stays as four hazards.
5. Defences can also remove part of today's risk, so AI can leave a hazard safer
   than today before superintelligence.
6. The reader's date means top-expert AI, not full labour automation.
7. Superintelligence follows after a gap taken from the AI Futures runs. After
   it, in worlds without existential catastrophe, every hazard's risk goes to
   zero, including hazards AI does not drive.
8. The reader's only timing input is a curve they shape (10%, 50%, 90% dates),
   and they can also shape the existential curve.
9. Every curve is smooth: no straight segments or corners.
10. Sizes (today's and transition rates) come from the existing research.
11. AI's help with natural hazards is a separate later change. Banking risk if
    AI stalls and data-centre demand on power grids are left out. For pathogens
    and nuclear weapons the zero-risk rule is kept, with a sensitivity for
    slower removal.
12. The model's start stays at the beginning of 2027; periodic updates will
    re-research the rates.

## Author's choices awaiting the owner's approval

- **A. Defence counted from when each ability arrives**, not from 2027, with one
  figure `h` in place of two. Reason: defence timescales in the sources run
  from when a threat appears. The reviewer agreed.
- **B. How sizes are matched to the research** (step 7): the three assumptions
  there. The alternative for the third is to match the transition rate only up
  to superintelligence, which gives rates roughly half as high (see
  `REVIEW.md`).
- **C. The last phase without an added year** for physical build-out, and steady
  progress for near dates.
- **D. Old risk is removed in step with the ability responded to** (step 5).
  The reviewer notes that the sources do not establish this link; it is a
  hypothesis.
- **E. The existential timing** in step 9: the event, the peak half a year after
  superintelligence and the 2.5-year tail.
- **F. Thirty dates** from the reader's curve, and dates before 2027 moved to
  the start.

## Known weak points

- The three assumptions in step 7 decide the sizes and have no source.
- The share of progress made before the last phase (one half) has no source.
- The time for superintelligence to remove risk (1.5 years) has no source.
- All per-hazard figures are placeholders, and some placeholder paths contradict
  the direction the literature review found (the blackout falls before
  superintelligence where the review expects it to keep rising).
- The effect on the ranking has not been measured; that needs the engine.

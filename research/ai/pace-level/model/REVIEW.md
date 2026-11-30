# Review of the AI timing model

30 November 2026. I moved the model out of the tour into a standalone module
(`model.mjs`), tested its assumptions one at a time (`analysis.mjs`; full output
in `analysis-output.txt`), and revised it where the tests found defects. This
note says what I found. `SPEC.md` describes the model after the revisions.

"Five-year change" below means the average change in a hazard's yearly
probability over 2027 to 2031, in percentage points. Per-hazard figures are still
placeholders, so the numbers show how the model behaves, not what the list will
say.

## Defects found and fixed

**1. The sizes were tied to the wrong period.** The existing research defines
its transition rate as the yearly rate over "the five years starting when AGI
arrives", where AGI is AI that can do nearly all remote cognitive work. The tour
scaled the curve so that it averaged that rate over the 3.5 years *before* the
reader's date. That convention came from the old engine, whose date meant full
labour automation, some 3.5 years after that milestone. Once the date came to
mean top-expert AI, the window should have moved and did not. The model now
averages the transition rate from one year before top-expert AI to the arrival
of superintelligence, for a reference date of mid-2029.

This is the largest change. For the severe pandemic and a middle date of 2029,
the five-year change falls from 1.26 to 0.78; for great-power war from 4.01 to
1.44.

**2. Defence ran on a clock that started in 2027.** In the tour, "the year by
which half the defence is in place" was counted from 2027 whatever the reader's
date. A reader expecting top-expert AI in 2045 therefore got defences that were
complete years before the attack ability existed. Defence is now counted from
when each ability arrives. This also removes one figure per hazard: the "year
half the defence is in place" and the "catch-up time" were two ways of saying
the same thing.

**3. Today's risk was removed on the same wrong clock.** With a middle date of
2050, the tour's payments curve fell below today's rate inside the next five
years (−0.21), as if AI-era defences were already at work. Removal now follows
the attack ability that has arrived and been responded to. The same case now
gives −0.02.

**4. The last phase was a year too long.** Its length included a year for
physical build-out, which belonged to the old meaning of the date.

**5. The existential window did not move with superintelligence.** It was fixed
at four years after the date, while the gap to superintelligence runs from a few
months to several years. It now ends 2.5 years after superintelligence.

**6. One case had no answer.** For the sceptical view of banking crises the
research gives the same rate for today and for the transition, and the
calibration divided by zero. The model now adds nothing in that case.

## Properties confirmed

For every hazard and all three views, and for dates of top-expert AI from mid-2027
to 2060:

- The curve averages the transition rate over the reference window.
- The rate never goes below zero, and before superintelligence never below the
  state-risk floor.
- The curve has no corners after the first three months. (The model starts from
  rest at the start of 2027, which is a corner by construction.)
- Ten dates drawn from the reader's curve are enough: the result differs from
  200 dates by less than 0.005 points.
- Weighting each date by its own chance of survival, against averaging first,
  changes the result by at most 5%.

## What drives the result, and what does not

**The researched figures barely matter for the list.** Moving `a0`, `h`, `res`,
`g` or `old` across a plausible range changes the five-year change by about 0.02
points for the pandemic, the blackout and war. The reason is the scaling: every
curve is forced through the same transition rate, so a figure that reshapes the
curve gets compensated. Two exceptions: `peak` (how far AI must advance for the
ability to arrive) moves the result by up to a third, and `h` matters for
payments.

**Three choices that are not hazard figures matter more:**

| Choice | Five-year change, severe pandemic, middle date 2029 |
|---|---|
| Base | 0.56 |
| Risk half gone 0.5 years after superintelligence, against 4 years | 0.39 to 0.70 |
| Reference window opens 2 years before the date, against 1 | 0.69 |
| Share of progress made before the last phase 0.3, against 0.7 | 0.50 to 0.64 |

For war the first of these runs from 0.51 to 1.27. None of the three has a
source.

**The power on speed has little effect, and never makes an early arrival worse
in total.** At a power of 2, total added risk for the pandemic is 3.8 points
when top-expert AI comes in 2029 and 10.2 when it comes in 2055. Two things
cause this. The owner's rule that superintelligence ends all risk means an early
arrival simply leaves fewer years of exposure. And the power is anchored at the
reference case, which is a fast one, so a higher power lowers the risk in every
slower case. An early arrival does give a higher peak (1.56% a year against
1.16%).

## Consequences the owner should know

**1. Near dates make every hazard matter less.** With a middle date of 2028, a
hazard AI does not drive, such as an earthquake, keeps 75% of its five-year risk
and 44% of its ten-year risk; superintelligence removes the rest. With 2032 the
figures are 97% and 80%. This follows directly from the zero-risk rule.

**2. The model now says less than today's engine for near dates.** For a middle
date of 2029 and the whole reader curve, the five-year change is 0.56 for the
pandemic against the engine's 1.02, and 0.92 for war against 2.18. Three causes:
the reader's curve spreads the date, the risk now peaks around the date and not
before it, and superintelligence removes it soon after.

**3. The zero-risk rule and the research disagree about total risk.** The
research put its transition rate on five years that include the arrival of
superintelligence and "the period of greatest instability". The model applies
that rate up to superintelligence and then removes all risk, so it carries about
half the total risk the research described. An alternative is to keep the
research's total and concentrate it in the shorter period, which would roughly
double the rates before superintelligence. I have not done that; it is a
judgment about what the research's authors would say given the rule.

**4. The implied share of today's risk that AI already causes** is 27% for the
severe pandemic, 26% for the blackout and 41% for fraud, with the placeholder
figures. These follow from the figures and are a check on them.

## Open points

1. The three unsourced choices in the table above.
2. Whether to keep the research's rate or its total (consequence 3).
3. The research plan asks for six figures per hazard, of which four hardly move
   the list. They matter for comparing timeline scenarios and for horizons
   longer than five years, so I have kept them, but the first research effort
   should go to `peak` and to the three choices above.
4. Fraud under strong central rules has no sizes of its own; the tour borrows
   the United States' figures.
5. The total existential chance still comes from the old engine's table, which
   was indexed on full labour automation. I shift it by a year. It has not been
   re-anchored on published figures.

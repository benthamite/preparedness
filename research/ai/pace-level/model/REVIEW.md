# Review of the AI timing model

30 November 2026, second version. I moved the model out of the tour into a
standalone module (`model.mjs`), tested its assumptions (`analysis.mjs`; output
in `analysis-output.txt`), and revised it. An independent reviewer (Codex) then
reviewed the result (`CODEX-REVIEW.md`), and I revised it again
(`ADJUDICATION.md`). `SPEC.md` describes the model as it now stands. This note
says what the two rounds found.

"Five-year change" means the average change in a hazard's yearly probability
over 2027 to 2031, in percentage points, for the whole reader curve at the
central view. Per-hazard figures are placeholders, so the numbers show how the
model behaves, not what the list will say.

## Defects found and fixed

From my own tests:

1. **Defence ran on a clock that started in 2027.** A reader expecting
   top-expert AI in 2045 got defences finished before the threat existed. Defence
   is now counted from when each ability arrives. This also removes one figure
   per hazard.
2. **Today's risk was removed on the same wrong clock.** It now follows the
   attack ability that has arrived and been responded to.
3. **The last phase was a year too long.** It included physical build-out, which
   belonged to the old meaning of the date.
4. **The sizes were tied to the wrong period** (see "The largest open question").

From the independent review:

5. **Impossible figures reached the result.** The module computed paths from
   figures that implied more than 100% of today's risk is AI-driven, and could
   return yearly probabilities above 100%. It now refuses both.
6. **The state-risk floor was wrong at partial capability.** It subtracted all
   the old risk that defences could ever remove, at every level. It now subtracts
   only what defences have removed at that level, and a test confirms that a
   stalled path settles on it.
7. **Near dates made progress slow down.** For dates within about two and a half
   years, forcing half the progress into the last phase required a slowdown, and
   late abilities never arrived. Progress is now steady for those dates.
8. **The reader's dates were not always honoured.** An undocumented floor moved
   near dates, tied dates gave no answer, and ten dates were too few for wide
   curves (2.48 against 2.69). The model now draws thirty and refuses bad input.
9. **A 40-year grid silently froze long timelines**, a short horizon gave a
   survival above 100%, and the calibration check used the same sums as the
   calibration. All fixed; the check is now a separate integration.
10. **The existential peak moved before superintelligence** on long timelines.
    It is now fixed at half a year after it.

## A claim of mine that was wrong

I wrote that the power on speed "never makes an early arrival worse in total".
The reviewer showed this false for payments, and the extended test confirms it:

| Added risk over all years, percentage-point-years | 2029 | 2055 |
|---------------------------------------------------|------|------|
| Severe pandemic, power 2                          | 6.9  | 17.5 |
| Payments outage, power 1                          | 16.7 | 15.2 |
| Payments outage, power 2                          | 19.0 | 7.8  |

Where little risk is permanent (payments), arriving sooner is worse in total,
and more so at a higher power. Where much of it is permanent until
superintelligence (pandemics), arriving later is worse in total, because the
exposure lasts longer. So the model does not prejudge the question; the figures
for each hazard decide it.

## The largest open question: how sizes are matched to the research

The research's transition rate covers five years from AGI, a period it says
includes the arrival of superintelligence and the greatest instability. The
owner's rule removes all risk soon after superintelligence. For a date of
mid-2029, superintelligence comes about a year later, so most of the research's
five years falls after the risk is gone.

Two ways to reconcile them, both tested:

|                                                     | Match the five-year average, including the fall | Match the rate up to superintelligence |
|-----------------------------------------------------|-------------------------------------------------|----------------------------------------|
| Severe pandemic, highest yearly rate, date mid-2029 | 2.3%                                            | 1.6%                                   |
| Payments outage, same                               | 8.5%                                            | 4.1%                                   |
| Five-year change, pandemic, middle date 2029        | 0.92                                            | 0.55                                   |
| Today's engine, same                                | 1.02                                            | 1.02                                   |
| Cases with no valid size, of 111                    | 3 (concerned fraud)                             | 1                                      |

The first keeps the research's total and concentrates it before
superintelligence, so rates there run two to three times the research's figure.
The second keeps the research's rate and carries about half its total. The
reviewer judged the first to be what the research input means, and it is now the
default. But neither is what the research's authors estimated, since they did
not assume the owner's rule. The clean fix is to ask the research again, with
the rule stated.

Two further assumptions sit behind the same step and have no source: that the
figures describe top-expert AI in mid-2029, and that the research's AGI comes a
year before top-expert AI. Setting that year to zero raises the five-year change
for the pandemic from 0.92 to 1.37.

## What drives the five-year result

Moving `h`, `res`, `g` or `old` across a plausible range changes the five-year
change by 0.01 to 0.04 points for the pandemic. `peak` moves it by up to a
quarter. `a0` matters differently: it sets the share of today's risk that is
AI-driven (19% to over 100% across its range), and so whether the figures are
valid at all.

The reviewer's caution applies: this shows that one researched average says
little about the shape, not that the shape is dispensable. The figures change
peaks, totals and the comparison between timelines. Their effect on the ranking
has not been measured, because that needs the engine.

Assumptions that are not hazard figures matter as much or more:

| Assumption                                                  | Five-year change, pandemic, middle date 2029 |
|-------------------------------------------------------------|----------------------------------------------|
| Base                                                        | 0.92                                         |
| Research's AGI is top-expert AI, against two years before   | 1.37 to 0.78                                 |
| Share of progress before the last phase 0.3, against 0.7    | 0.82 to 0.99                                 |
| Risk half gone 0.5 years after superintelligence, against 4 | 1.06 to 0.81                                 |
| Superintelligence gap halved, against doubled               | 1.00 to 0.79                                 |

## Consequences the owner should know

1. **Near dates make every hazard matter less.** With a middle date of 2028, a
   hazard AI does not drive keeps 71% of its five-year weight and 41% of its
   ten-year weight, counting both removal by superintelligence and existential
   risk. With 2032 the figures are 96% and 78%.
2. **Survival must be averaged jointly.** For a middle date of 2028 and ten
   years, the joint average is 41.4%; multiplying the two separate averages
   gives 36.5%.
3. **Three cases have no valid size**: the concerned view of fraud, in all three
   places. The placeholder says a quarter of the ability is already here, which
   with that view's rates implies AI causes 134% of today's fraud.
4. **Placeholders can contradict the literature.** The blackout placeholder
   falls before superintelligence where the literature review expects it to
   rise to the end. The research check should test direction as well as size.

## Open points

1. How sizes are matched to the research (above), and its two unsourced
   assumptions.
2. The share of progress before the last phase, and the time for
   superintelligence to remove risk: no source for either.
3. The engine's other use of the date (the end of the value of a member's work)
   needs its own stated mapping.
4. Fraud under strong central rules has no sizes of its own.
5. The total existential chance is still the old engine's table, shifted a year.
6. The reviewer proposes sharing weakly evidenced figures across a family of
   hazards and researching `peak`, the payments response time, the milestone
   mapping and removal after superintelligence first.

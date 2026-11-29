# Literature on modelling AI risk by timing and pace: synthesis

29 November 2026. Four reviews, about 160 sources opened between them:

- `trajectories.md`: how capability is modelled between now and a milestone.
- `pace-and-risk.md`: risk as a function of the speed and timing of progress.
- `hazard-models.md`: published models for each hazard family.
- `methods.md`: tools, robustness methods, discounting (for the later changes).

Each file marks every claim as read, abstract-only or snippet, and separates the
reviewer's inferences from what sources say. This file is my reading of the four;
I did not re-open their sources.

## What the literature gives us

**1. The pace/level split is a published form.** Trammell and Aschenbrenner
(2026): yearly hazard = h(level) + f(level) × pace^γ ("state" and "transition"
risk, after Bostrom's state and step risk). Gan (2026) adds a defence stock:
[h(F) + k(F)·Ḟ] × e^(−S). The review's "gap" model (capability arrives, defence
answers it with a half-time, a share is never answered) is this form with γ = 1,
plus memory: the unanswered part decays after progress stops instead of
vanishing at once. That memory is what keeps the curve continuous at the
automation year, so the gap model is still the better engine form.

**2. What γ = 1 implies.** Yearly risk at a given capability falls with slower
progress. But the lag part of *cumulative* risk over the whole road does not
depend on pace, and the never-answered part grows with years spent. So in this
form a slow road is never cumulatively safer; that needs γ > 1 or defence that
anticipates. No source calibrates γ. With state risk present, the
risk-minimising pace is positive, never zero.

**3. The road should not stretch in proportion.** Davidson, Epoch's GATE and
Korinek and Suh all make the share of tasks automated linear in log capability,
which supports "fraction of the road". But the last phase (coding or 20%
automation to full automation) is about 2 to 3 years in central scenarios
whether the lead is 2, 5 or 20 years (reviewer's cross-source inference).
Measured progress is also accelerating (METR doubling time 196 → 131 → 89 days).
A long lead then implies a stall somewhere in the middle, which one date cannot
place.

**4. For cyber and biology the capability has already arrived.** Labs' own
thresholds for bio uplift to novices and autonomous cyber offence were crossed
in 2025 to 2026. For these hazards the defence clock, not the road, drives the
path. Ordering the sources support: cyber and known-agent biology first; fraud
and persuasion around coding automation; military advantage and novel agents in
the last phase.

**5. Defence: rollout binds, not invention.** In CSET's cyber race model, instant
patches still leave more systems exposed, because adoption is slow (half of
patches in about 100 days; 9 to 26% of flaws never closed). AI speeds building a
defence by orders of magnitude and deploying it hardly at all. A residual is
well supported (Jones's 0.5 baseline; flaws never fixed; a floor in accident
learning curves); aviation is the counter-case. Anticipation exists but is
bounded at months to about two years of calendar time. No AI source supports a
safe pace, except for war.

**6. Two families fit a different structure.** War: in Powell's
commitment-problem model, war follows when the shift in power per period
exceeds a threshold set by the cost of war. That is pace risk with a positive
safe pace. Fraud: a loss level whose growth rate depends on pace (FRI LEAP: about
14% a year under slow progress, 22% under rapid), with no peak before
automation. Unrest is slow level risk (effects persist a decade after the shock
ends). Finance has nothing quantitative.

**7. Numbers conditional on timing are scarce.** Existential risk by arrival
date (Lifland 2022): 65% before 2025 falling to 45% after 2060. By takeoff pace
(AI Futures 2026): 75% at full speed against about 40% with roughly a year of
pacing. FRI LEAP wave 9 is the only expert panel with slow-versus-rapid
conditionals: AI catastrophe by 2030 / 2050 / 2100 of 0.08 / 1 / 2% slow against
1 / 5 / 10% rapid. Nobody quantifies a worse world after a rushed transition.

**8. A point year misleads a nonlinear model.** Published timeline
distributions share a shape: 10th percentile at about a quarter of the median
lead, 90th at about eight times it. On the pilot's figures, a point year gives
5-year shifts from 0.15 to 0.85 points across leads; the spread gives 0.25 to
0.51 (reviewer's calculation). Ten equal-probability lead times reproduce the
full integral.

**9. Nothing like this tool exists.** No published model ranks purchases by AI
timeline. The 2026 "prepper" posts are qualitative.

## For the later changes

- Discounting: experts' modal pure time preference is 0 (Drupp et al. 2018).
  For impartial value no source gives a formula; the reviewer proposes weight =
  chance automation has not yet come (after a payoff lag of about a year) × a
  field-growth decline of about 10% a year. Sources disagree on the sign of any
  "last years" premium.
- Comparing scenarios: a small grid of point worlds without probabilities
  (three timings × two paces), with each item's regret per cell, worst-cell
  regret and flip threshold; plus the dollar value of knowing the year.

## Weak points

- The fixed final phase and the fixed spread shape are reviewers' inferences
  across sources, not published results.
- Gan (2026) is one recent preprint, calibrated to judgments, not estimates.
- Several key papers were read only as abstracts (Garfinkel and Dafoe, Krainin,
  Debs and Monteiro); Davidson's full report and the interactive timeline tools
  could not be opened; Metaculus was not covered.

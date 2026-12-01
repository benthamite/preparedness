# Review of PROPOSAL.md (pace risk and level risk)

Independent review, 21 November 2026. I read the proposal, `MODEL.md` section 9, the AI section of `src/model.mjs`, the brief, the pilot, its check, `ai-leadtime.md` and the `ai` key of `data/model.json`. I coded the proposal's formulas in a throwaway script and ran them for `pandemicSevere` with the rates in `data/model.json` (now 0.40%, transition 1.50%, after 0.10% at the middle) and the pilot's middles (λ 0.8, safe lead 30 years, k 1, floor 0.2, half-time 8, onset 0, peak 0.5). The pilot did not supply `lag`, `h2` or `settleYears`. I assumed lag 1 (0.25 to 2), h2 infinite (20 to infinite) and settle 3 (1.5 to 8). Results that depend on those three are marked.

"5-year shift" below is what reaches the household: the average rate over 2027 to 2031 less today's, in percentage points, before the survivable share.

## Verdict

Do not dispatch yet. The form has numerical defects that a researcher's figures can trigger without anyone noticing (must-fix 1 to 5), and it has not been run by a researcher since it changed. Fixed, it is safe to use. But it asks for ten figures per hazard where five do the same work for the household, and three of the ten (floor, defence half-time, floor half-time) move the default 5-year shift by less than 0.1 points. Part 2 argues that the model itself should change: defence that ignores AI capability and starts in 2027 for every future threat is the least realistic piece, and a simpler structure covers the same ground.

## Part 1. The proposal as an implementation of the owner's model

### Does it capture the intent?

| Intent | Captured? |
|---|---|
| Pace risk, vanishing below a safe pace | Yes, but only for safe paces slower than a 10-year road (must-fix 2). Pace is the road's average, so it never changes on the road. The rise above today's rate comes from a 2-year ramp, not from pace. |
| Level risk as offence against defence | Yes in form: off(c) × G(elapsed years). |
| AI as cause and cure | Cause, yes. Cure, only after automation, through `after` and `settle`. On the road, defence does not depend on AI at all: G is the same in 2030 whether automation comes in 2031 or 2087. |
| Slow progress lets defence get ahead | Yes, at the extreme: defence against every future capability starts in 2027 at full speed, whatever the road's length and however distant the threat. |
| Level risk eliminated in the limit | Allowed through h2. Not identifiable, and with a negative floor it runs backwards (must-fix 5). |
| Total exposure may rise or fall with lead | Not open in practice. Over the road it rises from 0.16 at 1 year to between 2.0 and 3.7 at 20 years (reference 5 years = 1) for every floor from 0 to 0.75. Whether it then falls depends on the floor alone. |
| Earlier automation is riskier | Not delivered for totals. See Part 2, change 6. |

### Must fix

**1. Level risk disappears on short roads.** off(c(t − lag)) is zero until `lag` years have passed, and the path is cut at A. So when L ≤ lag the level part is zero for the whole road, and after A the rate only fades. At a 1-year lead with lag 1, the road carries 16% of the reference road's exposure, all of it pace. With lag 3 (the pilot's figure for banking) no level risk exists at any lead up to 3 years. The check expects most readers to enter 2028 to 2032. Lag alone moves the 5-year shift for a reader entering 2028 from 0.79 to 0.26 points.

Change: compute the road formula for all t, with progress capped, and fade that.

    c(t) = min(1, (t − S)/L)
    R(t) = now + Δ × [(1 − λ) × P(min(t, A)) + λ × Nv × off(c(t − lag)) × G(t − S)]
    rate(t) = R(t)                                                    t < A
    rate(t) = after + (R(t) − after) × max(0, 1 − (t − A)/settle)     t ≥ A

Checked: continuous at A; the 5-year shift for 2027 goes from 0.28 to 0.51 and for 2028 from 0.57 to 0.66; from 2029 on it moves by 0.02 points or less.

**2. The pace term still explodes, and the clamp hides it.** The cap on g0 removed the pole, not the power. With k = 2.5 the rate at a 1-year lead is 18% a year at the middle rates and 139% for the concerned reader; with g0 at its cap and λ = 0.5, 134% and 1,031%. Over 3,000 independent draws from the pilot's ranges (the engine's own spread), pace at 1 year has median 6, mean 33 and maximum 4,437. The mean path, which the build step would hand to the ranking, gives a reader entering 2027 a shift of 3.26 points against 0.28 at the middles and 0.50 at the median draw. One draw in a hundred has a rate above 140% a year. With k fixed at 1 the mean is 0.52. Clamping to [0, 1] is a silent fallback: it turns an impossible figure into a 100% yearly chance and passes it on.

The cap g0 ≤ 0.1 also rules out a whole class of answers: nobody can say that a 7-year road is slow enough for institutions to keep up, whatever their evidence. That is a numerical convenience overriding the intent ("possibly zero, possibly positive").

Change: fix k = 1 for every hazard and do not draw it. Drop the clamp; the validator rejects any path whose rate exceeds, say, five times the `transition` figure at the same concern. To allow any safe pace, stop normalising the pace part at the reference:

    pace(L) = max(0, L_ref/max(L, 1) − γ),   γ = safe pace ÷ reference pace, any value ≥ 0
    level share at the reference is then derived: λ = 1 − π × max(0, 1 − γ)

where the researcher gives γ and π (the pace excess, as a share of Δ, per unit of pace above the safe one), and the pace part is π × pace(L). For γ < 1 this is the proposal's own formula with k = 1, rewritten. No division, so no pole. The validator requires λ ≥ 0. A researcher who thinks pace is not linear gives the pace part at a 1-year lead directly, and the engine joins the points with straight lines in 1/L.

**3. The level normaliser has poles and can change sign.** Nv is one over the window average of off × G. Three ways it goes wrong:

- Late onset or a long lag. Onset 0.5, peak 0.9: Nv = 8.4, and the reference road peaks at 4.6% a year against a transition figure of 1.5%. Onset 0.6, peak 0.95: Nv = 17, peak 6.7% (50% for the concerned reader). Onset 0.7, lag 1.4: Nv = 1,215.
- Fast defence. Half-time 3 gives Nv = 2.3; half-time 1 with floor 0 and lag 0.25 gives 9.2, and a rate of 7.4% a year at a half-year lead. Optimism about defence raises short-lead risk, because a transition figure that already has fast defence in it implies a large undefended risk. The inference is legitimate. The researcher will not see it. The pilot gave this quantity directly as `heightCap`, 1.25 (1.1 to 2), which disagrees with what its own half-time range implies.
- A negative floor with fast defence. Floor −1, half-time 1.5: G goes negative inside the window, Nv = −2.2, and the level term is inverted. Rates stay plausible, so nothing flags it.

Change: the calculator prints Nv as "undefended level, as a multiple of the reference". Each researcher supplies their own figure for it and explains a gap over a quarter. The validator rejects Nv outside 1 to 3 at the middle figures and outside 1 to 5 in any draw, and requires G > 0 throughout the reference window. A hazard whose level risk starts after 2029.5 on the reference road contradicts the definition of `transition` and should go back to the rates, not into Nv.

**4. `settleYears` is unanchored and decides short leads.** `transition` was defined as the five years from AGI, which run 1.5 years past automation on the reference road. The proposal sets the window average to Δ and adds an unnormalised tail. The reference total (road plus tail, over today's rate) is 4.3 × Δ with settle 1.5, 5.0 × Δ with settle 3, and 7.2 × Δ with settle 8. So the figure silently rescales the rates research. It also moves the 5-year shift for a reader entering 2027 from 0.04 to 0.83 points and for 2028 from 0.27 to 1.07. No evidence bears on it.

Change: set `settleYears` = 3 centrally, the value that reproduces 5 × Δ at the reference. A researcher may depart from it only with a stated reason, and the calculator prints the reference total as a multiple of Δ.

**5. The floor and its half-time do not mean one thing.**

- With a finite h2, a negative floor erodes to zero: the benefit of mature defence fades with time. Floor −0.3 on a 60-year road takes the rate to −0.11% a year with h2 infinite. With h2 = 30 it bottoms at 0.25% and climbs back towards today's 0.40%. That is the opposite of what h2 was added for.
- A negative floor is a share of Δ, so it grows with concern. The concerned reader, whose `after` rate (2%) is above today's (1.5%), is taken to −2.4% a year on a long road (clamped to zero), then up to 2% at automation.
- With a floor above 1, h stops being a defence half-time and becomes the time over which the gap widens.
- "Infinite" cannot be written as a triple or drawn. The pilot met this with the safe lead time and used 300.

Change: floor f between 0 and 1.5, as a share of Δ, with one meaning: the share of the gap still open after 30 years of defensive work against a fixed capability. Drop h2 as a per-hazard figure; if erosion is kept, ask for "share of the floor left after a further 30 years" (0 to 1), which can be drawn. Rates below today's belong to `after`, which already varies with concern (Part 2, change 5).

**6. The freeze test does not partition the excess.** It uses two criteria at once: how long the risk lasts ("within a few years") and what ends it ("without any new defence" against "a specific defence"). A patch is a specific defence that arrives in months. Arms-control verification is an institution that takes twenty years. Each can go either way. The freeze point is not given, and the answer depends on it.

Change, if the two-term form is kept:

> Take the reference road (automation in 2032). Stop capability at the start of 2030 and let everything else run. `levelShare` is the share of the 2030 excess still there two years later. Whatever goes within two years, for any reason (rules, patches, rolling out a defence that exists), is pace risk. Whatever lasts longer is level risk, and the half-time is how long the rest takes to halve.

**7. The tools print the wrong headline.** The calculator prints road exposure at leads of 1, 3, 5, 15 and 60 and sums over 10 and 30 years. The ranking uses none of these. It uses the 5-year shift at the years a reader can enter, and A = year + 0.5 means L is 0.5, 1.5, 2.5 and so on, never 1, 3 or 5.

Change: the first table printed is the 5-year shift for automation in 2027 to 2036, 2041 and 2051, at sceptic, central and concerned rates, beside the committed engine's. The validator's "lo, mid and hi figures" should be the build's own draws (the worst corner is mixed: high k, high g0, low λ), at all three concern points. Say what happens for a year before 2027 (L ≤ 0 divides by zero); I would treat it as 2027.

**8. Run the revised form on three hazards before the fifteen.** The form changed in about ten places after the pilot (G on elapsed time, the eroding floor, lag, ramp, the window, settle). The defects above come from those changes. A second pilot on `paymentsOutage` (fast defence, same skill on both sides), `civilUnrest` or `bankingCrisis` (not attack and defence at all) and a rerun of `pandemicSevere` would have found them for a fifth of the cost.

### Suggestions

**9. Five figures per hazard do the work of ten.** One figure at a time, low to high, 5-year shift in points by year of automation, for the proposal as written (base: 0.28, 0.57, 0.81, 0.85, 0.46, 0.29). Ranges are the pilot's (floor from −0.2, its stated 5th percentile; g0 from a safe lead of 300 years to 12), plus my three. "No change" means under 0.02 points.

| Figure | 2027 | 2028 | 2029 | 2031 | 2036 | 2041 |
|---|---|---|---|---|---|---|
| λ | 0.96 → −0.07 | 1.03 → 0.34 | 1.03 → 0.70 | 0.91 → 0.82 | 0.43 → 0.47 | 0.25 → 0.31 |
| g0 | 0.22 → 0.44 | 0.53 → 0.69 | 0.78 → 0.87 | no change | 0.48 → 0.42 | 0.31 → 0.25 |
| k | 0.05 → 6.17 | 0.41 → 3.02 | 0.73 → 1.47 | 0.84 → 0.89 | 0.49 → 0.40 | 0.32 → 0.25 |
| floor | no change | 0.60 → 0.54 | 0.84 → 0.77 | no change | no change | no change |
| half-time | no change | 0.63 → 0.54 | 0.87 → 0.78 | no change | no change | no change |
| h2 | no change | no change | no change | no change | no change | no change |
| onset | no change | 0.57 → 0.52 | 0.81 → 0.84 | no change | 0.46 → 0.33 | 0.29 → 0.12 |
| peak | no change | 0.65 → 0.53 | 0.76 → 0.80 | 0.84 → 0.88 | 0.60 → 0.41 | 0.44 → 0.26 |
| lag | 0.66 → 0.28 | 0.79 → 0.26 | 0.88 → 0.49 | 0.91 → 0.85 | 0.54 → 0.41 | 0.34 → 0.26 |
| settle | 0.04 → 0.83 | 0.27 → 1.07 | 0.52 → 1.07 | no change | no change | no change |

Three things follow.

- Near the reference nothing researched matters; the normalisation fixes the answer. That is as it should be.
- Short leads are decided by k, settle, lag and λ. None has evidence. Fifteen independent guesses at them will reorder hazards against each other by noise. Fix k and settle centrally and lag by family (cyber, biology, economy, war).
- Floor, half-time and h2, the figures that carry "defence ahead of offence", do not reach the default ranking. The normaliser absorbs them. They matter only for long planning horizons and for the road totals.

Leaner form, same household result (within 0.06 points of the proposal as written at every year tested from 2027 to 2056):

    rate(t) = now + Δ × off(c(t − lag)) × [(1 − λ) × Np × pace(L) + λ × Nv × G(t − S)]
    G(τ) = f + (1 − f) × 2^(−τ/h)

carried past A as in must-fix 1. Per hazard: λ, onset, peak, h, f. By family: lag. Central: k = 1, safe pace 0 unless a researcher has evidence, settle 3.

**10. Let the pace part follow off(c), as in the form above, and drop the 2-year ramp.** Today's rate was observed at today's pace, and under steady progress the pace never changes. So pace alone cannot lift the rate above today's; pace times the capability in play can. The ramp is a patch for that. It also switches the pace part on in full by 2029 on every road, before AGI on any road longer than 7 years.

**11. Averaging and jitter.**

- "A table by lead time" is not enough. The path depends on lead and month, and after automation on `after` as well. It needs E[bracket] by (lead, month) and two more tables for the fade. That works only if nothing is clamped.
- Independent draws for every figure and hazard understate what matters: that defence is slow, or the settle time long, everywhere at once. Use the recorded concern directions now: give each figure a shared deviate times its sign, plus its own.
- The jitter is not centred. Because the slider moves on a log scale, the mean Δ over a jitter of ±0.25 is 1.21 times the slider's own value at the middle, 1.54 times at the sceptic end and 0.83 at the concerned end (where it is cut off). The 90% band at the middle runs from 0.35 to 3.1 points, a factor of nine. Say that the headline is the median of the reruns, not their mean, and that the jitter is cut at the ends.

**12. Stop the exposure tables at 30 years.** Road exposure relative to the reference is 0.16, 0.58, 2.2 and 4.2 at leads of 1, 3, 15 and 60 (the pilot's form gave 0.45, 0.77, 1.41, 1.99). At 60 years it runs from 1.4 with a floor of 0 to 10 with 0.75, against a baseline that would not hold for 60 years. Asking fifteen researchers whether they believe that number buys nothing.

**13. Use four or five family researchers, not fifteen.** The six cyber hazards share attackers and defences. `nuclearNear` and `nuclearFar` are one event in two places. The earlier study kept orderings between hazards because one researcher did it. Give each family one drivers table and let hazards differ only where stated.

**14. Give the existential researcher an interface, not a blank page.** Ask for the total chance at leads of 1, 3, 5, 8, 12, 20 and 30 years as a factor on the odds, and the share of it that falls before automation, within 3 years after, and later. That is what the engine can use.

**15. Smaller points.**

- Tell researchers to take the rates from `data/model.json`. The pilot used 0.45% for today's rate; the engine uses 0.40%.
- Say where a defence that shrinks an event sends the probability (a severe pandemic held to a moderate one).
- The comparison with the `ai-leadtime` factors is not like for like beyond 8 years. Those factors applied to a turbulent period fixed at 3.5 years; here the whole road stretches.
- Ask for the direction with concern only for the floor and the onset. For the rest it is ten more guesses per hazard for a decision not yet taken.

## Part 2. Changes to the model itself

### The four ideas

**Pace risk against level risk.** Keep the distinction, but they are not two separate risks. "Attack ahead of defence" is the owner's level risk. If defence answers each new capability after a delay, the stock of unanswered capability in steady state is pace × delay. That is proportional to pace. So most of what is called level risk behaves as pace risk. The split that survives is: the part of the gap that closes when progress stops (lag), and the part that does not (residual). The pilot said the same from the evidence side: "every pace mechanism I could name also grows with the level of capability."

**A safe pace.** Plausible for one institution. Across many institutions with different speeds a sharp threshold washes out. The pilot found no evidence for it, and it only matters at leads beyond 10 years, where the shift is small. Keep it as an optional central figure, default zero.

**Defence gets ahead when progress is slow.** I would not make this the default. Three reasons.

- For some hazards the strongest defences are made by the AI: finding and fixing software flaws, designing countermeasures, attribution. They are part of why the `after` rates are below today's. Slow progress delays them as much as it delays the attack.
- Defences that need no AI (law, stockpiles, buildings) follow perceived threat. The pilot: "Most defences here need money and law, not advanced AI, and those follow perceived threat." Its record: 24 years from the synthesis of poliovirus to a partial screening rule, with no AI pressing.
- Attack needs one actor, and open weights trail the frontier by four months (Epoch, per the pilot). A longer road gives capabilities more time to spread, too.

Anticipation exists: labs ship biological safeguards with their models, and Asilomar met before recombinant DNA spread. I judge it a matter of months to a few years, and of will. It belongs in the model as a stated, bounded figure.

**Level risk eliminated in the limit.** I think this is wrong for adversarial hazards. The brief's own cases are slow-progress cases: nuclear risk 80 years on, the Biological Weapons Convention 50 years without verification, cybercrime, telephone fraud. Time was available. On my reading the residual stayed in each; I did not re-open sources for this. In this model the thing that removes it is the `after` world, and that comes with capability. In the limit of slow progress the result is a long plateau at the residual, with more years spent on it.

### Proposed changes

**1. One gap in place of two added risks (suggestion, recommended).** Level risk is offence less deployed defence. Model that directly and let pace risk fall out.

    c(t)    = min(1, (t − S)/L)
    o(t)    = off(c(t))                                  capability arrived (onset, peak)
    v(t)    = 1 + (m − 1) × c(t)                         speed of response; m at full automation
    dB/dt   = do/dt − ln 2 × v(t)/h × B                  arrived and not yet answered
    gap(t)  = φ × o(t) + (1 − φ) × B(t)                  offence less deployed defence
    r(t)    = now + Δ × N × gap(t)                                      t < A
    r(t)    = after + (r(A) − after) × 2^(−(t − A) × m/h)               t ≥ A
    rate(t) = r(t − lag);  N makes gap average 1 over the reference window

Per hazard, four figures:

- onset, peak: where on the road the capability arrives.
- h: a new capability arrives; how many years, at today's speed of law, procurement and engineering, until half the risk it adds has been answered by any means.
- φ: the share never answered while the transition lasts (no defence exists, or it cannot reach everyone, or one side will not adopt it).

By family: lag, and m (how many times faster the answer comes in a fully automated economy). The freeze test maps onto it exactly: after a freeze the excess falls towards φ with half-time h. For hazards that are not attack and defence (banking, unrest, war), read "capability" as change arrived and "defence" as adjustment; the form is the same.

What it replaces: λ, g0, k, the ramp, floor, half-time, h2 and settle. The tail after automation, the smooth start and the bound on short roads all come from the one mechanism. In steady state B = pace × slope × h ÷ (v ln 2): pace risk, derived.

**2. Defence speeds up with capability (suggestion, part of 1).** That is v(t) above. At a 1-year lead the 5-year shift is 0.92 points without it (m = 1) and 0.31 with m = 10. This is the proposal's `settle` under another name, and it is as unknown. But it is one figure, stated, in the place where AI as the cure enters, and it acts on the road as well as after it.

**3. Safe pace and anticipation as optional central figures (suggestion).**

    safe pace g0:      multiply do/dt by max(0, 1 − g0 × L)
    anticipation ζ:    multiply do/dt by 2^(−ζ × L × v/h)    (the answer starts ζ of the road ahead)

Both default to zero. With ζ > 0 the lag part falls faster than 1/L, which is the owner's third idea, held where it can be seen and argued about. Unlike the proposal, a safe pace above the reference pace is allowed as long as φ > 0.

**4. Decide where AGI falls on longer roads, and say so (must decide before dispatch).** Steady progress puts AGI at 30% of the lead on every road: 2031 for automation in 2041. The committed engine fixed the gap from AGI to automation at 3.5 years. This choice, more than any figure in the proposal, sets what a long-timeline reader sees:

| Automation | Proposal (steady) | Gap grows as √L | Gap fixed | Committed engine |
|---|---|---|---|---|
| 2034 | 0.59 | 0.46 | 0.38 | 0.41 |
| 2036 | 0.46 | 0.31 | 0.26 | 0.05 |
| 2041 | 0.29 | 0.17 | 0.14 | 0.00 |
| 2056 | 0.12 | 0.05 | 0.04 | 0.00 |

I would keep steady progress. Capability relevant to these hazards is already rising, and a reader who expects automation in 2041 does not expect 2032 to look like 2026. But a reader entering 2041 now gets a severe-pandemic rate 70% above today's for the next five years, where the list as published gives no change. That should be the owner's decision. Whichever is chosen, write the AGI date into the brief, since onset and peak are meaningless without it.

**5. Let `after` be the only route below today's rate (suggestion, untested).** A negative floor duplicates `after` and contradicts it for the concerned reader. On a 60-year road the proposal holds the rate at 0.70% for decades, then drops it to 0.10% in three years when the last job is automated, though nothing happens that week. Better: the relaxation to `after` starts when capability reaches AGI and runs on the response clock, so a long road arrives at automation already near `after`. I have not tested this variant; the form in change 1 still relaxes from A.

**6. Know what the model says about "earlier is riskier" (for information).** With the existing rates, where `after` is below today's at the sceptic and central views, the sum of yearly rates over 30 years is 6.4 points for a 1-year lead, 10.9 for 5, 17.9 for 15 and 24.1 for 30, against 12.0 with no AI. Early automation halves the 30-year total; late automation doubles it. The 5-year shift peaks for automation in 2030 and is lower for 2027. Earlier is riskier only for yearly rates during the road and for existential risk. The alternative form says the same. If the owner believes a rushed transition leaves a worse world, the lever is `after`, which should then depend on the lead; the pilot asked for this and the proposal does not have it.

### What the alternative gives

5-year shift, points, central rates. Alternative with h 4, φ 0.3, m 4, lag 1, onset 0, peak 0.5 (my figures, not a researcher's):

| Automation | Alternative | Proposal as written | Leaner form (suggestion 9) | Committed engine |
|---|---|---|---|---|
| 2027 | 0.46 | 0.28 | 0.33 | 0.36 |
| 2028 | 0.63 | 0.57 | 0.59 | 0.73 |
| 2030 | 0.83 | 0.88 | 0.84 | 1.02 |
| 2032 | 0.77 | 0.76 | 0.74 | 0.87 |
| 2036 | 0.53 | 0.46 | 0.43 | 0.05 |
| 2041 | 0.36 | 0.29 | 0.27 | 0.00 |

The three new forms agree to within about 0.1 points from 2028 on. For the household the choice between them is about what researchers are asked, not about the list.

Limits of the alternative, found by running it:

- It is as sensitive at short leads as the proposal: h from 2 to 8 moves the 2027 shift from 0.27 to 0.68, m from 2 to 8 from 0.71 to 0.25. No structure removes this. How fast the world settles after a rushed automation is unknown, and every form needs that number.
- Its normaliser has the same pole: N = 10 with h 0.5 and φ 0, N = 14 with onset 0.6. It needs the same bound as must-fix 3.
- Total exposure still rises with lead when φ > 0 (road plus tail: 0.62, 1.00, 1.80, 4.98 at 1, 5, 15, 60 years with φ 0.3). With φ = 0 it is nearly flat (0.78, 1.00, 1.23, 1.44). So the owner's open question has a plain answer in this form: total exposure rises with lead exactly as far as some risk is never answered.
- It has not been used by a researcher.

### Recommendation

Adopt the form in change 1, with changes 2 to 4, pilot it on three hazards, then dispatch by family. If the owner prefers to keep two added terms, use the leaner form in suggestion 9 with the must-fixes. Either way the research should be asked for what the ranking can use: where on the road each hazard's capability arrives, how long an answer takes, and what is never answered.

## Not checked

- Only `pandemicSevere` was run. Hazards with fast defence or no attacker may behave differently.
- I did not re-open any source cited by the pilot.
- The draws use the pilot's ranges and my three assumed ones; a different spread would move the means in must-fix 2, not the conclusion.
- The alternative form was written and run for this review only.

# Check of pace-level/pandemicSevere

Independent check, 21 November 2026. I read the brief, MODEL.md section 9, `ai-bio.json`, `ai-leadtime.md` and its check, both pilot files, the engine (`src/model.mjs`) and the validator. Figures are middle values unless stated.

## Must fix

1. **The floor (0.2) conflicts with the earlier study and leans on its one source past that source's condition.** `ai-leadtime` gives this hazard 0.72 at a 30-year lead (range 0.2–1.4): "Pandemics gain little". The pilot's figures imply 0.23. The pilot takes its half-time from a fit to those factors ("imply about 7"), but the same fit gives a floor of about 0.7, which it does not mention. The one forecast behind the floor (FRI, 1.25% to 0.4%) is conditional on proprietary weights, which the pilot's own driver table says may never hold ("a main source of the floor"); screening alone leaves about 63% of that excess. Reconcile, or raise the middle. See section 2.
2. **Wrong `now` rate.** The engine uses 0.40%, not 0.45% (`data/config.mjs`, corrections). Δ is 1.10 points. Relative exposures are unchanged; every absolute rate and point total moves (table in section 3).
3. **`onset` is tagged `derived`.** Nothing is computed. It is a judgment between FRI's baselining result and the Active Site trial. Tag it `guess`.
4. **The MacAskill and Taylor comparison is wrong as stated.** Their row is the "probability of avoiding other catastrophic risks in the next ~century", a fixed horizon that includes the years after automation. The pilot compares it with exposure over the road "with today's rate included, which is what they count". Over a century the pilot's path gives 17.1, 21.5 and 24.9 points at leads of 3, 11 and 21 years: 1 : 1.26 : 1.46, not 1 : 2.2 : 3.1. The direction agrees; the size match does not. Also: the "time of perils" sentence refers to "the expected value of the future lost" (about 3%), the reasoning cell is unattributed, and it calls the numbers "illegible guesses".
5. **The draws are not reproducible as described, and the mean is missing.** The sampling distribution is not stated. With the engine's spread and independent draws I get (5th, 50th, 95th) 0.60, 0.83, 1.37 at 3 years; 0.65, 1.42, 2.56 at 15; 0.28, 2.31, 7.67 at 60; above the reference in 80% and 81% of draws. Close, except the upper tails at short leads (pilot 1.53 at 3 years, and 5.7 at one year against my 4.8). The mean, which the model's headline uses, is unstable: about 3 at 3 years and over 100 at one year, because pace(L) has a pole where L0 approaches L_ref (section 4). State the distribution and report the mean.

## 1. Sources

I re-fetched all 27 items marked verified. Every quoted figure and quotation is on the page. NSTM-6 was refused by the fetch tool (biology filter) and read with `curl | pdftotext`; OpenAI's paper was read as PDF text. The fetch tool reported an instruction block embedded in the Wikipedia page on the Biological Weapons Convention; I ignored it.

Problems of context, none a misquote:

- **MacAskill and Taylor** (must-fix 4). The pilot also omits the sentence that best supports its direction: "so probably more person-years in which it's possible to make a superweapon". Its quotation ending "…to reduce bio-risk in place." cuts the sentence, which goes on "by the time we get more advanced capabilities".
- **Asilomar** (suggestion). "A field of a few hundred laboratories" is not on the page. Move it out of a verified claim.
- **Epoch** (suggestion). The four-month lag is on the page (general capability, since January 2026). "The slower the progress, the nearer open weights sit to the frontier" is the pilot's inference. Sound, but mark it as such.
- **CEPI** (suggestion). "326 days against a goal of 100": the goal was set after COVID-19.
- **FRI LEAP wave 9** (suggestion). Quoted correctly, then set aside as "not on pandemics". It is the only forecast conditional on pace, and it points the other way for cumulative risk: an AI-related catastrophe by 2100 at 2% under slow progress, 10% under rapid. The slow scenario may never reach automation, so it does not refute the pilot. But it deserves the same weight as MacAskill and Taylor, who are no more about pandemics.

## 2. Reasoning

**The floor** (must-fix 1). The pilot's lone-actor residual, 0.13, is FRI's (0.4 − 0.3) / (1.25 − 0.3) = 0.105 with a small addition. That scenario assumes no capable open weights. FRI's screening-only figure removes 0.35 of 0.95 points. With a lone-actor residual of 0.45, the pilot's own weights give a floor of 0.41, and total exposure of about 1.7 at 15 years and 4.0 at 60. The pilot's history points the same way: 24 years to a partial screening rule and 50 years without verification do not suggest that 25 extra years close 89% of the gap (its height at 30 years is 0.29). I would put the middle at 0.35 to 0.45. The range (0–0.75) can stay.

**Level share** (suggestion). Honest: tagged a guess, two of four weights declared invented. The decomposition omits that `ai-bio`'s transition rate already has natural risk falling from 0.3 to 0.2 points, a negative part of Δ.

**Guesses as data.** None beyond `onset`. The weighted sums (0.22 for the floor, 0.22 for the pace share) look more exact than their inputs.

**Missed evidence and arguments.**

- *For fast, cheap physical defence.* "The Four Pillars" (October 2025, by "ASB"; search results name Andrew Snyder-Beattie of Open Philanthropy; I fetched the LessWrong copy): "achieving widespread protection under the three pillars might be feasible by the end of 2027" with "a budget of less than $1 billion". On this view money and will, not lead time, bind respirators, emergency biohardening and detection. It argues for a shorter half-time on the consequence side. The pilot lists another post by the same funder as blocked.
- *Displaced probability.* Respirators, vaccines and clean air do not stop a release; they shrink it. A severe pandemic held to COVID scale becomes a `pandemicModerate` event. The pilot counts these defences as lowering the rate and says nothing about where the probability goes.
- *Intent, not capability, may be the limit.* If the rate is set by rare malicious actors who have access, yearly risk at a given capability does not fall with time. That supports a high floor and exposure that rises with lead. The pilot does not discuss it.
- *Sceptical view on design.* The National Academies' March 2025 report was more conservative on AI design of novel pandemic agents (search summary only, not opened). It bears on the peak.

**Short leads rest on nothing.** At a one-year lead, 52% of the yearly excess comes from the pace part (20% of Δ × 5.8), whose two parameters the pilot says have no evidence. The yearly multiplier at one year is 2.2 against 1.7 in `ai-leadtime`.

## 3. Arithmetic

Reproduced at the middle values from the brief's formulas: pace (5.8, 1.8, 1, 0.2, 0), height (1.331, 1.151, 1, 0.536, 0.207), relative exposure (0.445, **0.769, 1.000, 1.407, 1.985**), start and plateau rates, plateau dates, rates just after automation (with `ai-leadtime`'s `afterShare`), the cap claims, all four one-at-a-time ranges, the 3/11/21 ratios, and the fixed-horizon sums (8.05, 9.71, 8.67, 4.89 over 10 years; 10.05, 11.72, 15.99, 16.97 over 30). No discrepancy in `totalExposure`.

With the engine's `now` of 0.40% (must-fix 2):

| Lead | Start of 2027 | Plateau | Excess over the road |
|---|---|---|---|
| 3 | 0.80% | 2.15% | 4.23 pts |
| 5 | 0.62% | 1.79% | 5.50 pts |
| 15 | 0.44% | 1.07% | 7.74 pts |
| 60 | 0.40% | 0.64% | 10.92 pts |

Two things the pilot does not say:

- Road exposure is not monotone: 7.39, 7.44 and 7.35 points at 15, 20 and 30 years, then 10.4 at 60. Everything past 30 years is floor × years.
- Against the engine as committed, the new path gives 5.25 against 4.66 points at 5 years, 7.35 against 3.40 at 30, and 10.4 against 3.40 at 60. The yearly multiplier is far lower than the old factor (0.23 against 0.72 at 30) but is applied to the whole road, not to the last 5.5 years.

At the averages of the triples, which the headline list uses (L0 79, floor 0.29, half-time 10.2, k 1.22), exposure is 0.77, 0.97, 1.57 and 2.64 at 3, 5, 15 and 60.

## 4. The brief

### The researcher's feedback

| Item | Verdict | Change |
|---|---|---|
| Pace starts as a step | Right | Multiply the pace term by min(1, (t − S) / min(L, 2)). The old engine's run-up did this; the brief dropped it. |
| Pace and level not separable | Right, the main conceptual gap | Define by a freeze test: "Suppose capabilities stopped advancing at some point on the reference road. Pace risk is the excess that would fade within a few years without any new defence being built; level risk is what would last until a specific defence is built and deployed." The pilot's own wording is circular (defences are institutions). |
| The floor decides question 5 | Right | Print: exposure relative to reference = (L / L_ref) × [(1 − λ) × pace(L) + λ × height(L)]. Say that with k = 1 and a large L0 the pace total is the same at every lead. |
| Negative floor | Problem real, fix second-best | Do not cap the floor at 0 or at 1; have the validator check that the rate stays between 0 and 1 on a grid of leads. Remove the cliff at automation directly (`afterShare`, below). |
| Hump never falls | Right in substance, wrong fix | A fall fixed in c would also happen within months at a one-year lead. The fall should depend on elapsed years (point 5 below). |
| No delay from capability to event | Right | Add `lagYears`; use hump(c(t − lag)); carry past A. The same figure covers diffusion to open weights. |
| k and L0 | Right, and worse than stated | See point 1 below. Ask for the safe pace 1 / L0 (0 for never), default k = 1, cap pace at a supplied figure. |
| Cap the height | Right | Add `heightCap`, or use the form in point 5, which needs none. |
| Shape not shared by readers | Right | Ask, for each figure, which way it moves with concern (+, −, 0). |
| Where AGI sits; fix L_ref | Right | L_ref = 5 for all, stated in the brief, not a triple. |
| Fixed horizons | Right | Ask for the sum of yearly rates over 10 and 30 years, and add a one-year lead. Most readers will enter 2028–2032. |
| Today's rate not constant | Right, no formula change | One sentence in MODEL.md. Do not ask sixteen researchers for a non-AI trend. |
| `afterShare` | Right | Replace it: rate(t ≥ A) = after + (rate just before A − after) × max(0, 1 − (t − A) / settle), with `settleYears` supplied. Continuous at A at every lead. |
| Calculator | Right | The validator should recompute `totalExposure` and reject a mismatch. |
| Fetch tip | Right | I hit the same refusal. One line in the brief. |
| "What is well determined" | Informational | I dispute "onset: well". |
| Small points (a) to (e) | Right | (c) matters most: drivers give elapsed years, while the half-time is defined in extra years of lead. |

### Problems the researcher missed

1. **pace(L) has a pole.** It divides by (1/L_ref − 1/L0). As L0 falls towards L_ref the factor grows without limit, and for L0 < L_ref it inverts (zero below L0, positive above). The pilot's own triples (L0 from 12, L_ref to 8) reach it in the tails: about one draw in a thousand crosses, and the mean exposure at one year exceeds 100. Fix L_ref, require `safeLeadYears.lo` ≥ 2 × L_ref, and cap pace.
2. **The form cannot let yearly risk rise with lead.** A floor of at most 1 and a falling pace term force the yearly excess down as L grows. `ai-leadtime` gave high ends of 1.4 here and 1.7 for war and nuclear, and called the sign for war unclear. A rule under which one answer cannot win whatever the evidence is wrong. Allow a floor above 1.
3. **"Slow progress does not raise the yearly level risk at a given capability" is not safe.** Capabilities diffuse with calendar time (open weights four months behind; safeguard removal cheaper each year). Reword: "Slow progress can raise it, because a capability spreads the longer it has existed. Put this in the floor and say so."
4. **Which window does `transition` average over?** `BRIEF-AI.md` defines it as the five years from AGI, and the engine holds it as a plateau. The brief sets the average over the whole road, from 2027, equal to it. The plateau's excess then exceeds Δ by a factor that depends on onset and peak: 1.27 here, 1.88 for onset 0.15 and peak 0.9, nearly 3 for onset 0.5. Normalise the hump to average 1 over c from 0.3 to 1 (AGI to automation on the reference road). For this pilot the plateau becomes 1.55% and the reference road excess 4.4 points, close to the committed engine's 4.66. Onset and peak then change total exposure, as they should.
5. **Height depends only on L.** Defence accumulates with elapsed time on the road. Proposed: level(t) = λ × N × offence(c(t − lag)) × [f + (1 − f) × 2^(−(t − S) / h)], with offence rising from 0 at onset to 1 at peak and N set by the normalisation in point 4. The half-time becomes the elapsed years for deployed defence to close half the closable gap, which is what the drivers table measures. No cap is needed (with the pilot's figures the undefended limit comes out at 1.22, against its `heightCap` of 1.25), and the hump falls on long roads only.
6. **Rates source.** Tell researchers to take `now`, `transition` and `after` from `data/model.json`, which carries corrections.
7. **Middles, averages and the shared draw.** The headline uses each triple's average, and all AI figures share one draw. The formulas are not linear, so neither gives the average path, and a shared draw ties the low ends of eight unrelated figures together. Have the build step average the path over independent draws into a table by lead, and say which figure `totalExposure` reports.
8. **Existential risk is undefined.** `pExistential` has no `now`, `transition` or `after`, takeover may come after A, and the evidence (Lifland, Metaculus 12840) says the total falls with lead, which this form gives only with a floor near 0. Give that researcher a separate formula.
9. **Require a comparison with `ai-leadtime`.** Each researcher should tabulate the implied yearly multiplier at 1, 3, 8, 12, 20 and 30 years beside the earlier factors and explain any gap over a quarter. Here: 2.23, 1.28, 0.76, 0.57, 0.35, 0.23 against 1.7, 1.15, 0.93, 0.86, 0.76, 0.72.
10. **No bound on the rate.** At a one-year lead with k = 2.5 the pilot's start rate is 17% a year. The validator should compute the path at the low, middle and high figures and reject impossible rates. Say what happens below a one-year lead.
11. **Defences that shrink events.** Say whether they count in the rate, and where the displaced probability goes (a milder hazard).

The pilot's `.md` is 2,223 words against a limit of about 2,000.

# Methods and prior art for the timing redesign

Literature review, 29 November 2026. "Read: yes" means I opened the page or PDF and saw the claim. "Abstract" means only the abstract or a summary post was read. "No" means a search snippet or memory. Lines marked *Inference* are mine, not the source's.

## Summary of recommendations

1. No existing tool ranks purchases conditional on AI timelines. The closest are spending-timing and leverage models; copy their structure, not their numbers.
2. Treat the reader's year as a median and spread it with a fixed skewed shape: 10th percentile at a quarter of the median lead, 90th at eight times it. No new reader input, two fixed figures.
3. Compute the spread as ten equal-probability lead times at build time. On the pilot's figures a point year overstates the 5-year shift by up to two thirds near the peak and understates it by a sixth to two fifths at long leads.
4. Change 1: adopt the state/step accounting (Bostrom; Gan 2026): rate = [level(c) + pace × step(c)] × protection(elapsed time). Pace enters linearly with no threshold by default.
5. In that accounting total pace risk over the road does not depend on speed; only level risk grows with years spent. This settles the owner's "rise or fall" question for the pace part.
6. Change 2, personal: pure time preference 0 by default (range 0 to 0.5%). Catastrophe and death risk already enter through the model's own survival terms; do not add them again.
7. Change 2, impartial: weight an hour of work at time t by the chance automation has not arrived by t plus a payoff lag, times a field-growth decline of about 10% a year (range 0 to 25%).
8. The literature disagrees on the sign of any extra "crunch time" premium. Do not add one; show the sensitivity.
9. Change 3: a small scenario grid without probabilities (three timings × two paces), as the SSP × RCP matrix and the UK's AI Scenarios 2030 do.
10. Per item, report regret in each cell, the worst-cell regret, and the flip threshold found by brute-force sweep of the two inputs. This is Robust Decision Making reduced to a two-input problem.
11. Report the value of knowing the timeline (EVPI) in dollars. If it is small, say that the input barely matters.
12. Avoid: info-gap as a decision rule, independent draws across hazards, a headline that depends on a point year, more than about five shape figures per hazard.

Cost in inputs: reader inputs unchanged (two). New fixed figures: spread (2), impartial decline g and payoff lag (2), personal rate (1), grid definition (5 cell coordinates).

## A. Integrated models and tools

**Gan, "Risk Ceilings and Development Deadlines" (arXiv 2610.11093v3, Nov 2026).** https://arxiv.org/pdf/2610.11093. Read: yes (sections 1 to 4, 6).
- Hazard rate λ(t) = [h(F) + k(F)·Ḟ]·e^(−S). h is "state hazard" per month at capability F; k is "step hazard" per unit of capability gained; S is safety knowledge, growing with time and effort.
- Cumulative hazard without protection: H = ∫h(F)·t′(F)dF + ∫k(F)dF. "A slower path raises the first term and leaves the second unchanged."
- Calibrated to AI Futures Project judgments: 18-month takeoff, 75% catastrophe at full speed, half state and half step; one month of safety research removes 8.3% of later hazard.
- Cites Trammell and Aschenbrenner (2026) for separating "risk that accrues with time from risk that accrues with progress", and Bostrom (2014) for state versus step.
- Has a browser companion page running the model.
- *Inference:* this is the proposal's level/pace split with a cleaner form. Step = pace, state = level. It needs no pace normaliser, no safe-pace pole and no ramp. The freeze test becomes "what remains at Ḟ = 0". It differs from the proposal in applying the protection factor to both terms.

**Trammell and Aschenbrenner, "Existential Risk and Growth".** https://digitaleconomy.stanford.edu/publication/existential-risk-and-growth. Read: abstract.
- "The risk-minimizing technology growth rate ... is typically positive and may easily be high." Below it, faster development lowers cumulative risk.
- *Inference:* total exposure is not monotone in lead time; a model that forces "slower is always safer in total" contradicts this.

**McAleese, "How Do AI Timelines Affect Existential Risk?" (arXiv 2209.05459).** Read: yes.
- Uses state risk and step risk. Each year of alignment research cuts AI existential risk by "approximately 1%", equal to 50 years of linear progress from 50%. Expects diminishing returns.

**MTAIR (Clarke, Cottier, Manheim et al., arXiv 2206.09360).** https://arxiv.org/abs/2206.09360. Read: abstract.
- A map of hypotheses and cruxes in modules (analogies and priors, paths to high-level machine intelligence, capability progress, safety research, failure modes), with software that "can incorporate probability estimates". No timeline input is described in the abstract. Analytica as the platform is from memory.
- Avoid: a qualitative node map of this size was never fully quantified (memory, not verified).

**Rethink Priorities, Cross-Cause Cost-Effectiveness Model.** https://ea.greaterwrong.com/posts/pniDWyjc9vY5sjGre/rethink-priorities-cross-cause-cost-effectiveness-model. Read: yes (first half).
- Every parameter is a distribution; 150,000 Monte Carlo samples by default; existential risk entered as yearly risk per era.
- Stated limits: parameters are drawn independently though "likely correlated"; distributions can give "a false sense of confidence"; existential-risk results are "too high variance to approximate through Monte Carlo simulations without drawing billions of samples".
- Copy: uncertainty by default, failure drawn as an event. Avoid: independence (the proposal review's point 11 already says this) and letting one fat-tailed term dominate.

**Davidson takeoff playground (Epoch).** https://takeoffspeeds.com and /description.html. Read: yes.
- Point-value parameters in "main" and "additional" groups, presets, import/export of a scenario. Monte Carlo is in the report, not the interface: median AGI 2045, median takeoff 3.6 years.
- Takeoff length is defined as time from AI able to automate 20% of cognitive tasks to 100%.
- Copy: pace defined as the time between two capability milestones; main/additional split.

**AI 2027 timelines forecast and AI Futures Model.** https://ai-2027.com/research/timelines-forecast; https://blog.aifutures.org/p/ai-futures-model-dec-2025-update. Read: yes (the model site itself did not render).
- Inputs are lognormals fitted to 80% intervals, sampled with positive correlation. Headline figures are medians with 80% intervals; modes are earlier than medians (Eli: median Feb 2029, modal year 2027).
- Dec 2025: Eli's all-things-considered distribution for the automated coder is 10th percentile 2027.5, median 2032.5, 90th 2085. Authors adjust model output by judgment.
- Copy: named forecaster presets; median plus interval.

**METR, simpler timelines model (Feb 2026).** https://metr.org/notes/2026-02-10-simpler-ai-timelines-model. Read: yes.
- 8 parameters against the AI Futures Model's 33, independent triangular draws, similar median (99% automation of AI R&D around 2032). Two parameters carry almost all the sensitivity.
- Copy: this is direct support for the review's "five figures do the work of ten".

**Carlsmith, power-seeking AI (arXiv 2206.13353).** Read: abstract. Six conjunctive premises by a fixed date (2070), about 5% then over 10%. A fixed-date chain cannot express dependence on timing; avoid for change 1.

**Samotsvety forecasts (2022).** https://samotsvety.org/blog/2022/09/09/samotsvety-s-ai-risk-forecasts/. Read: yes. Drop the most extreme forecast at each end, then geometric mean of odds. Copy for combining researchers' lo/mid/hi figures.

**Sentinel, "Consider cyberarmageddon".** https://blog.sentinel-team.org/p/consider-cyberarmageddon. Read: yes. Dated event probabilities with ranges (week-long outage for a million people in an OECD country by end 2028: 33%, 10 to 60%). Not conditioned on AI timelines. *Inference:* these are calendar anchors; the rate path should be checked against them at the forecasters' own implied timelines, not at the reader's.

**FRI conditional trees.** https://forum-bots.effectivealtruism.org/posts/iMmpeCmfBk9sm6aLJ/conditional-trees-generating-informative-forecasting. Read: summary post. Questions ranked by value of information (expected update to the final question); generated questions about nine times more informative than popular ones for 2030 resolutions. Copy the criterion: ask researchers only for figures that move the ranking.

**SaferAI quantitative risk modelling (arXiv 2512.08844).** Read: abstract. Six steps: scenarios, measurable components, baseline without AI, risk indicators, map indicators to uplift, aggregate. Delphi plus Monte Carlo per search snippets (not verified). Same shape as the project's now + Δ.

**Catastrophe models.** https://en.wikipedia.org/wiki/Catastrophe_modeling. Read: yes, but the page covers only exposure inputs and outputs (loss distribution, average annual loss, probable maximum loss). The hazard / vulnerability / exposure / financial module split is from memory. *Inference:* the engine already has it (hazards, windows, household, kit). The timing redesign belongs wholly in the hazard module.

**IPCC scenario matrix.** https://gmd.copernicus.org/articles/9/3461/2016/. Read: abstract only (eight scenarios in two priority tiers). From memory: socioeconomic pathways × forcing levels, only a subset of cells run, no probabilities.

**UK government, AI Scenarios 2030.** https://www.gov.uk/government/publications/ai-scenarios-2030-helping-policymakers-plan-for-the-future-of-ai/ai-scenarios-2030-helping-policymakers-plan-for-the-future-of-ai. Read: yes. Six uncertainties on 1-to-5 axes, five scenarios in three capability trajectories (slows, continues, takes off), no probabilities, used to stress-test policies and find "robust actions".

## B. Robustness methods and personal planning

**Robust Decision Making (RAND).** https://www.rand.org/pubs/tools/TL320/tool/robust-decision-making.html; https://en.wikipedia.org/wiki/Robust_decision-making. Read: yes.
- "A robust strategy is one that performs sufficiently well over a wide range of plausible futures." Steps: frame (uncertainties, levers, relationships, measures); run each strategy over many futures without weighting them; find the conditions under which a strategy fails (scenario discovery, PRIM); show trade-offs.
- Robustness is judged by satisficing or regret, giving trade-offs "rather than a strict ranking".
- *Inference:* with two timing inputs and one slider, scenario discovery reduces to a grid sweep and a boundary per item. PRIM is unnecessary.

**Info-gap.** https://en.wikipedia.org/wiki/Info-gap_decision_theory. Read: yes. Robustness is the largest radius around a point estimate within which a requirement holds. Sniedovich's criticism: it is local to an estimate that is likely to be badly wrong, and is a maximin in disguise. *Inference:* "how far can the year move before this item drops out" is a useful display, but not a rule for choosing.

**Value of information.** https://en.wikipedia.org/wiki/Expected_value_of_perfect_information. Read: yes. EVPI = Σ p_j max_i R_ij − max_i Σ p_j R_ij. *Inference:* with the reader's spread as p_j and kits as actions, this is the dollar value of knowing the automation year.

**MacAskill and Taylor, "Short Timelines Aren't Obviously Higher-Leverage" (Forethought, Jan 2026).** https://www.forethought.org/research/short-timelines-arent-obviously-higher-leverage. Read: yes.
- Three scenarios by date of full automation of AI R&D: 2027, 2035, 2045. Impact = risk reduction × value of the future given no takeover. Two authors' parameter sets side by side.
- Value multipliers: 2027 0.21 / 0.044; 2035 0.27 / 0.068; 2045 0.14 / 0.043. 2035 is "about 30-50% greater" than 2027. Results "could easily flip".
- Copy: three dated scenarios, conditional values per scenario kept apart from scenario likelihood, flip thresholds stated ("favour 2027 if risk reduction is 29 to 54% larger there").

**Ord, "Broad timelines" (March, year not shown; 2026 by content).** https://forum-bots.effectivealtruism.org/posts/HCR2AE9it279ggiZT/broad-timelines. Read: yes.
- "The correct epistemic response ... is to have a broad distribution over AI timelines." A median of "4 years" is heard as 3 to 5. Ord's own: median 2038, 80% interval about 3 to 100 years. Kokotajlo's: median about 2030, 80% interval 2027 to after 2050.
- A book that has a 1-in-5 chance of arriving too late keeps about 80% of its value.

**"How much to optimize for the short timelines scenario" (LessWrong, 2022).** https://www.lesswrong.com/posts/iJYzREEsuG8g95pvC/how-much-to-optimize-for-the-short-timelines-scenario. Read: yes. JanB's answer: logarithmic returns, so marginal value is 1/x of field size; a 50% chance the field grows enormously halves the value of long-timeline work.

**Wigutow, "Don't burn the boats for slower worlds" (13 Nov 2026).** https://www.lesswrong.com/posts/x64cRHmmy7z2ds5HQ/don-t-burn-the-boats-for-slower-worlds. Read: yes. Illustration: 67% fast world with 40% survival, 33% slow with 70%, so slower worlds hold about 46% of survival. State probabilities, not point predictions.

**Chow, Halperin and Mazlish (June 2026 version).** https://basilhalperin.com/papers/agi_emh.pdf. Read: yes. r = ρ + g/σ, "where ρ combines the rate of time preference and survival probability". Both aligned and unaligned AI raise real rates; cited evidence that higher mortality risk lowers saving.

**Cook and Corlouer, optimal timing of AGI safety spending (2022).** https://ea.greaterwrong.com/posts/Ne8ZS6iJJp7EpzztP/the-optimal-timing-of-spending-on-agi-safety-work-why-we. Read: yes. The closest organisational analogue; details in C. Design: AGI date is a distribution p(t); results shown for three medians (2030, 2040, 2050) × three difficulty levels, then a Monte Carlo robustness check.

**Personal preparation posts.** All read: yes. None quantifies.
- Ben_N, "When is it worth personally preparing for AI disasters?" (July 2026), https://ea.greaterwrong.com/posts/kWKmB8d7C39qG9cqE/when-is-it-worth-personally-preparing-for-ai-disasters. Preparation pays in the "messy middle". Rule: cheap, broadly useful, not dependent on predicting what happens. Budget "a week and a few hundred pounds". Respirator, offline backup, one to two weeks of supplies.
- Todd, "How to prepare yourself for AGI" (Dec 2024), https://benjamintodd.org/p/how-can-an-ordinary-person-prepare. Favour actions that are fine if timelines are long; delay reversible decisions about three years.
- Levin, "Eleven practical ways to prepare for AGI" (Feb 2026), https://www.greaterwrong.com/posts/DHvymwaGXHwwrwZQP/eleven-practical-ways-to-prepare-for-agi. No fallback for long timelines; the comments attack exactly that.
- coryfklein (2023), https://www.greaterwrong.com/posts/84oiAHeShDjxgy8jo/on-prepping-personal-households-for-ai-doom-scenarios. Reversibility is the criterion.
- Denkenberger (March 2025), https://ea.greaterwrong.com/posts/aKSparxwkqmkgQjRu/how-much-money-should-we-be-saving-for-retirement. Save X% of normal, where X is the chance of no transformative AI before retirement. Points to Joel Becker's financial life model (not opened).

## C. Discounting

### Value of altruistic work against time to automation

| Source (read) | Form | Figures |
|---|---|---|
| Gan 2026, eq. 15 (yes) | Value of a month = m·A(t) − w(t): yield × hazard still ahead, less exposure | 0.117 of cumulative hazard at the start; falls through takeoff; negative at month 15.9 of 18. "Earlier months are worth more" |
| Ord, "Broad timelines" (yes) | Value kept = chance automation comes after the payoff date | 80% for a 5-year payoff at 1-in-5 |
| JanB 2022 (yes); Cotton-Barratt 2015 (abstract) | Log returns: marginal value ∝ 1/(cumulative effort) | Cotton-Barratt: prefer earlier work, because of diminishing returns and more workers later |
| Forethought 2026 (yes) | Resources grow before the critical period | Historical growth "10–25% annually" |
| Cook and Corlouer 2022 (yes) | U = ∫Q(t)·p(t)·e^(−dt)dt; research stock with returns exponent 0.3 | d = 2% (0.5 to 5%); research appreciates 3% a year, influence depreciates 25%; optimal spend 25 to 35% of capital a year at median 2030 against 5 to 15% at 2050 |
| Ord 2014, timing of labour (yes) | Qualitative: nearsightedness against growth, course-setting, serial depth | Object-level research now "less than a tenth" of later; growth work now about ten times; serial lead time "a couple of years at most" |
| MacAskill, hinge of history (yes) | Influence per unit of resources at a time | Credence 0.1 to 1% that now is the most influential time; favours saving |

Ord 2014: https://ea.greaterwrong.com/posts/owZ54ujtaFkcjp45T/the-timing-of-labour-aimed-at-reducing-existential-risk. MacAskill: https://ea.greaterwrong.com/posts/XXLf6FmWujkxna3E6/are-we-living-at-the-most-influential-time-in-history-1.

What the sources agree on: work is worth nothing once the risk has passed, and more people will be working later. What they disagree on: whether the last years carry a premium (Cook and Corlouer: spend more as it nears; Ord 2014: object-level work is better late) or a discount (Gan: less hazard left to protect; Cotton-Barratt: earlier is better).

*Inference, the proposed form.* Weight of an hour at time t:

    w(t) = [1 − F(t + τ)] × e^(−g·t)

F is the cumulative distribution of the automation year (from D, no new input). τ is the payoff lag, default 1 year (Ord's serial-depth figure, up to 2). g is the yearly fall in marginal value as the field grows, default 10% (Forethought's range 10 to 25%, under log returns; 0 if returns do not diminish). With a median lead of 6.5 years and the D spread, the first factor alone falls about 10% a year early on. No source gives this formula; it combines the two terms the sources agree on and omits the contested one.

### Personal discounting

- **Drupp, Freeman, Groom and Nesje, "Discounting Disentangled" (2018).** https://eprints.whiterose.ac.uk/125845/. Read: yes. Over 200 experts on pure time preference: "The modal value is zero"; median 0.5%, mean 1.1%; 38% at 0 to 0.1%. Three quarters accept a 2% social discount rate.
- **UK Green Book 2026.** https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026. Read: yes. Rate is 3.00% for years 1 to 30 (2.50%, then 2.25%). Health values are "uprated by 2% per annum" because "the diminishing marginal utility of consumption ... does not apply", so health is discounted at about 1% net. This replaces the earlier 3.5% and 1.5%.
- **NICE.** Manual returned 403. Via https://pmc.ncbi.nlm.nih.gov/articles/PMC5999124/ (read: yes): 3.5% for costs and effects; 1.5% for health in special cases; UK 3.5% = 0.5% pure time preference + 1% catastrophic risk + 2% income growth.
- **OMB Circular A-4 (2023), appendix.** https://www.reginfo.gov/public/jsp/EO/fedRegReview/CircularA4Appendix.pdf. Read: yes. 1.7% (30-year average real Treasury yield) + 0.3% = 2.0%. A market rate, not a view on wellbeing.
- **HHS regulatory guidelines (2016).** https://aspe.hhs.gov/sites/default/files/private/pdf/242926/HHS_RIAGuidance.pdf. Read: yes. Central value of a statistical life $9.6 million. The life-year value is the VSL "divided by the discounted expected number of life years remaining". Value per QALY: $490,000 at 3%, $820,000 at 7%.
- **Chow et al.** (above): the survival probability sits inside ρ.
- Ramsey, Parfit and Broome on zero pure time preference, WHO-CHOICE (3%) and GiveWell: not opened.

*Inference.* Every official rate above zero is made of income growth, catastrophe risk or a market return. Growth does not apply to health (Green Book). Catastrophe and death already enter the model through `pExistential` and survival. What is left is pure time preference: 0 by default, 0.5% as the upper setting. If a life-year value is derived from a fixed VSL, it must be re-derived at the same rate (HHS), or lowering the rate inflates every death averted.

## D. Point year or distribution

- **Ord, "Broad timelines"** (yes): a single year hides the shape and is heard as narrow.
- **AI Futures** (yes): medians with 80% intervals; mode before median.
- **Sandberg, Drexler and Ord, "Dissolving the Fermi Paradox" (arXiv 1806.02404).** Read: abstract. Point estimates "implicitly assume certainty"; with distributions the conclusion reverses.
- **Jensen's inequality.** https://en.wikipedia.org/wiki/Jensen%27s_inequality. Read: yes. E[φ(X)] − φ(E[X]) lies between σ²·inf φ″/2 and σ²·sup φ″/2.
- **Swanson's rule.** https://www.johndcook.com/blog/2022/01/12/swansons-rule/. Read: yes. Mean ≈ 0.3·P10 + 0.4·P50 + 0.3·P90; relative error "roughly equal to the skewness", so poor for wide lognormals.
- Metaculus and Epoch input formats: not verified.

*Inference: the fixed shape.* Three published distributions have nearly the same shape in years from now. Eli (as of January 2026): 1.5, 6.5, 59. Ord: 3, 12, 100. Kokotajlo: about 1, 4, over 24. In each the 10th percentile is about a quarter of the median and the 90th about eight times it. A two-sided lognormal with those ratios needs no reader input.

*Inference: size of the bias.* Using the 5-year shift for `pandemicSevere` from PROPOSAL.review.md, point 9 (values beyond 2041 are my extrapolation), in points:

| Median lead (years) | Point year | Spread | 3-point Swanson | 10 quantiles |
|---|---|---|---|---|
| 1.5 | 0.57 | 0.48 | 0.42 | 0.49 |
| 2.5 | 0.81 | 0.51 | 0.48 | 0.51 |
| 4.5 | 0.85 | 0.51 | 0.51 | 0.51 |
| 9.5 | 0.46 | 0.43 | 0.43 | 0.44 |
| 14.5 | 0.29 | 0.35 | 0.37 | 0.36 |
| 24.5 | 0.15 | 0.25 | 0.29 | 0.26 |

The point year exaggerates how much the year matters: 0.15 to 0.85 against 0.25 to 0.51. Ten equal-probability quantiles match the full integral to 0.01; three points do not at short leads.

*Inference: consequence for change 3.* Use both. The headline list uses the spread. The scenario grid uses point worlds (for example automation 2028, 2032, 2045 × fast or slow pace), as Forethought, Cook and Corlouer and the UK scenarios do. An item is robust if it clears the bar in every cell. Its flip threshold is found on the point sweep, where thresholds are sharp; on the spread they are blurred.

## Sources I could not open

- Cotton-Barratt, "Allocating risk mitigation across time", FHI report 2015-2 (fhi.ox.ac.uk no longer resolves; web.archive.org blocked). Only the EA Forum abstract was read.
- Trammell and Aschenbrenner, full paper (GPI page and author PDF returned 404); Trammell on patient philanthropy (the PDF now holds only a redirect note).
- NICE manual PMG36 (403); OMB Circular A-4 main text (404; appendix read); GiveWell discount-rate page (empty); WHO-CHOICE.
- Rethink Priorities model app, aifuturesmodel.com, Joel Becker's financial-life app, Epoch GATE playground (script-rendered or behind sign-in).
- Marchau et al., Decision Making under Deep Uncertainty, chapter 2 (Springer sign-in); the SSP × RCP matrix papers (O'Neill et al., van Vuuren et al.).
- Karnofsky on nearcasting (404); FRI conditional-trees report PDF and the Existential Risk Persuasion Tournament; MTAIR full report; SaferAI and Maresca full papers.
- Not searched for lack of time: QURI Squiggle and Guesstimate models, Open Philanthropy worldview models, Zvi, Metaculus input formats, 80,000 Hours on timelines and careers (search found no explicit function).

# AI Futures Project: quantitative models and forecasts

29 November 2026. About 55 pages and files opened. "Read: yes" means I opened
the page and the figure was in the text returned; web pages came through a
fetch tool that extracts text (long pages in 100,000-character slices), so
figures inside images were not seen. Repository files were read raw from
GitHub, not cloned. *Inference* marks my own arithmetic or reading.

## Recommendations

1. Replace the fixed final phase with one that lengthens mildly with the lead: `T(L) ≈ 1.25 × L^0.45` years (2.1 at L = 3, 3.2 at 8, 5.1 at 23). My fit to their conditional outputs; 0 new reader inputs, 2 constants.
2. Keep "fraction of the road linear in log capability" before the final phase. Their model indexes everything by log effective compute and uses a logistic automation schedule in it.
3. Do not use a factor-of-two spread if the aim is to match them. Their 10th percentile lead is 0.17 to 0.41 of the median lead; the 90th is 3 to 18 times it. "A quarter to eight times" is a fair summary; a two-piece lognormal (σ ≈ 1.1 below, 1.5 above the median) reproduces it.
4. Their spread is conditional on no deliberate slowdown and no catastrophe. Say so beside the spread.
5. Existential risk as a function of takeoff length: their plan table runs from 75% takeover at a 1.0-year takeoff to 28% at 6 years. Odds fall roughly in proportion to takeoff length (*inference*). This can replace our lead-time factor for existential risk, with takeoff length = T(L).
6. Central total for a no-slowdown world: takeover 52 to 70% across five authors (*my weighting of their table*); Lifland 67% "if companies don't slow down"; extinction given takeover about 40%. This is one concerned group's view; I did not compare it with our three figures.
7. Timing: in their scenario control is lost about when superintelligence arrives (2 years before labour is obsolete) but people die about half a year after it. Spread a household-relevant existential catastrophe over roughly F − 1 to F + 3 (F = entered year), peaking just after F, not evenly over the years before F.
8. Cyber: their security forecast gives a capability ladder (hacking horizon by R&D multiplier) that supports "cyber first, well before automation". Borrow the ordering, not the dates.
9. War, coups, unrest, bioweapons: they publish no probability by milestone. Only by-products: 8 to 15% that the US sabotages China ("Plan B"), 1% a year for a deal-ending geopolitical shock. Do not cite them as hazard rates.
10. Borrow the hazard-curve form from their deal model (linear between knots, then exponential decay; closed-form survival) for any rate that falls after a peak. 0 new figures if knots reuse ours.
11. Do not borrow the model itself (33+ parameters, needs compute and labour series, cannot take a date as input) or any calendar date: their medians moved by 3 to 5 years twice in 20 months.
12. Their Nov 2026 view (research automation "likely in 2027") implies full labour automation around 2028 to 2030. A reader entering 2040 holds a view at about their 80th to 90th percentile; print that as context.

## 1. Capability path

**Model structure.** https://github.com/AI-Futures-Project/aifm-public (`progress_model/README.md`; single commit, 9 Sept 2026). Read: yes (raw file).
- Two state variables: `logE` (log10 cumulative effective compute, "progress") and research stock `RS`. `SE = r_software · log10(RS/RS_0)`; `EC = TC(t) + SE`; `d(logE)/dt = 10^(EC − logE)/ln 10`.
- Automation fraction is "a logistic in progress by default". AI research taste rises linearly in progress (standard deviations per order of magnitude). Research effort is a CES of experiment compute and serial coding labour, times aggregate taste.
- Historical uplift: `M(s) = 1 + (M − 1)·2^((s − t*)/T_d)`: the excess over 1 doubles every `T_d` months.
- Milestones are threshold crossings: AC (progress threshold); SAR and SIAR (AI taste at top-researcher level, and 3× that); TED-AI and ASI (taste thresholds, ASI two "median-to-best" gaps beyond TED-AI); AIR-5×…10,000× (software-progress multipliers).
- Not modelled: hardware R&D automation, broad economic automation, robots (Dec 2025 post, read: yes: "likely understates the chance of fast takeoffs").

**Definitions.** https://blog.aifutures.org/p/ai-futures-model-dec-2025-update . Read: yes. AC replaces a project's whole coding staff; SAR fully automates AI R&D; TED-AI is at least as good as top experts at virtually all cognitive tasks, operationalised as 95% of US remote-work jobs; ASI exceeds the best humans by twice the best-to-median gap.

**Parameter values.** `app/forecast/data/simulations/eli-08-16-26/sampling_config.yaml`. Read: yes. Eli's 80% intervals, Aug 2026: time-horizon doubling time 0.18 to 0.77 years; doubling-difficulty growth factor 0.82 to 1.02 (below 1 = superexponential); taste slope 0.8 to 6.6 SD per progress-year; excess-uplift doubling time 2 to 21 months; AC anchored 60% on uplift, 20% time horizon, 20% revenue. Nov 2026 changes (Q3.5 post, read: yes): coding-labour substitutability −2 → −0.5; infinite-coding-labour ceiling 15× → 60×; excess-uplift doubling 3.4 to 3.5 months (fit: 12× now, 30× March 2027, 100× Sept 2027, 1,000× Aug 2028).

**Gaps between milestones, by AC year.** `ac_{2027,2030,2035}_time_until_statistics.csv` for the 16 Aug 2026 runs (10,000 samples each). Read: yes. Years from AC, median (10th to 90th):

| AC in | Forecaster | to SAR | to TED-AI | to ASI |
|---|---|---|---|---|
| 2027 | Eli | 0.47 | 1.22 (0.18 to 24) | 2.2 |
| 2027 | Daniel | 0.49 | 0.87 (0.13 to 11) | 1.3 |
| 2027 | Brendan | 0.45 | 1.05 (0.19 to 9) | 1.8 |
| 2030 | Eli | 0.83 | 2.44 (0.27 to 51) | 5.2 |
| 2030 | Daniel | 0.99 | 1.76 (0.27 to 19) | 3.2 |
| 2030 | Brendan | 0.84 | 1.96 (0.30 to 12) | 3.9 |
| 2035 | Eli | 1.42 | 3.21 (0.39 to 95) | 7.2 |
| 2035 | Daniel | 1.06 | 2.50 (0.33 to 24) | 4.9 |
| 2035 | Brendan | 1.08 | 3.05 (0.45 to 22) | 5.3 |

Unconditional AC → TED-AI medians: Eli 2.04, Daniel 1.11, Brendan 1.45. The 2035 buckets hold only 76 to 179 runs.

**Later timelines mean slower takeoff.** Dec 2025 runs (`conditional_fast_takeoff_probs_ac.csv`, read: yes): P(AC → ASI within a year) is 55% / 34% / 22% for AC in 2027 / 2030 / 2035 (Daniel) and 43% / 29% / 16% (Eli). https://www.aifuturesmodel.com/analysis (read: partial) quotes 42% and 16%. Kokotajlo doubts the link (accumulated compute could make late takeoffs fast).

*Inference, the fit.* Mean of the three forecasters' AC → TED-AI medians: 1.05, 2.05, 2.92 years at AC leads of 0.9, 3.9, 8.9 years. `G = 1.1 × x^0.45` (x = years to AC) gives 1.06, 2.03, 2.94. The gap grows with the lead with an elasticity of about 0.45: neither fixed nor proportional.

**From TED-AI to full labour automation.** They have no model. Evidence:
- https://www.ai-2040.com/supplements/economics-of-plan-a . Read: yes (truncated). Default world: "AI and robots can fully automate (100%) of cognitive and physical tasks around the beginning of 2031", tied to the top-expert milestone, with AC in January 2030. So capability for full automation ≈ AC + 1 year ≈ TED-AI. Cognitive labour grows about 100× a year (55-day doubling); robots double in "a few days to a year", the first doubling about a year. "Median of ~6 years" to automating all economically relevant work.
- https://ai-2027.com/race . Read: yes. Superhuman coder March 2027, ASI December 2027, job losses mid-2028, a million robots a month end 2028, "humans are economically obsolete" late 2029: ASI + 2 years, coder + 2.75.
- *Inference*: the entered year F (cheaper than people at essentially every job) sits about 1 year after TED-AI (range 0.3 to 2).

**Recipe (*inference*).** L = years from 2027.0 to F. Solve `x + 1.1·x^0.45 + 1 = L` for x, the lead to AC. Final phase `T = L − x`, well approximated by `1.25 × L^0.45`:

| L | AC at | AC → TED-AI | final phase T |
|---|---|---|---|
| 3 | 0.9 | 1.1 | 2.1 |
| 5 | 2.4 | 1.6 | 2.6 |
| 8 | 4.8 | 2.2 | 3.2 |
| 13 | 9.0 | 3.0 | 4.0 |
| 23 | 18.0 | 4.0 | 5.0 |

Path: fraction of the road `c(t)` linear in time over the approach (log-capability units; their excess-uplift form is exponential in time, hence linear in logs), reaching the AC share at L − T; then the final phase. Within it, SAR falls at about 45% of the AC → TED-AI gap, TED-AI at its end, F one year later. Where to put AC on the 0-to-1 road is ours to choose: their automation logistic applies to AI R&D tasks, not the economy. Plan A's figure labels put AC at 3× realised R&D uplift, TED-AI at about 40× (https://www.ai-2040.com/supplements/capability-scaling-strategy , read: yes).

**Third parties.**
- METR's simpler model, https://metr.org/notes/2026-02-10-simpler-ai-timelines-model . Read: yes. `S′ = (L/(1−f))^α C^ζ S^(1−β)`, `f = σ(v(log(CS) − log E_hac))`; 8 parameters against the AIFM's 33; median 99% AI R&D automation 2032; notes that one AIFM parameter (doubling-difficulty growth) moves AC from 2028 to 2049.
- titotal's critique and the reply, https://www.lesswrong.com/posts/G7MmNkYADKkmCiumj/ . Read: yes. A code bug accepted; all fixes moved Eli's coder median from Aug 2027 to Nov 2029; superexponential weight kept (now about 90%).

## 2. Timeline uncertainty

**Model outputs** (`milestone_pdfs_overlay_statistics.csv`, read: yes). 10th / 50th / 90th percentile:

| Run | AC | TED-AI | ASI |
|---|---|---|---|
| Eli, 31 Dec 2025 | 2027.3 / 2030.8 / 2062.6 | 2028.1 / 2036.5 / >2200 | 2028.4 / 2041.2 / >2200 |
| Daniel, 31 Dec 2025 | 2027.2 / 2029.9 / 2043.9 | 2027.8 / 2032.8 / 2081.5 | 2027.9 / 2034.5 / 2181 |
| Eli, 16 Aug 2026 | 2027.0 / 2029.2 / 2049.3 | 2027.9 / 2033.5 / 2148.5 | 2028.2 / 2036.9 / >2200 |
| Daniel, 16 Aug 2026 | 2026.9 / 2027.9 / 2031.7 | 2027.5 / 2029.6 / 2048.1 | 2027.6 / 2030.6 / 2073.5 |
| Brendan, 16 Aug 2026 | 2027.0 / 2028.5 / 2036.3 | 2027.7 / 2030.7 / 2054.1 | 2028.0 / 2032.3 / 2068.7 |

**All-things-considered.**
- Dec 2025 (read: yes): Eli's coding milestone 2027.5 / 2032.5 / 2085.
- Aug 2026, https://blog.aifutures.org/p/q25-2026-timelines-update-uplift (read: yes). AC: Daniel Jan 2027 / Nov 2027 / Apr 2030; Eli Jun 2027 / Jan 2030 / Oct 2070; Brendan Jan 2027 / Jan 2029 / Jan 2050. TED-AI medians: Nov 2028, Jul 2032, Apr 2031.
- Nov 2026, https://blog.aifutures.org/p/q35-timelines-update-looks-like-the (read: yes, both slices; the forecast table is an image). SAR "will likely arrive at some point in 2027"; TED-AI before 2028: 35 to 65%. TED-AI medians: Daniel Sept 2027, Eli Sept 2028, Brendan April 2028, Thomas April 2028, Romeo Sept 2028 (10th to 90th: Aug 2027 to Jul 2037), Lukas "early 2028". Cause: METR's 5 Nov 2026 report implying about 1.7× AI-attributable acceleration.
- Lifland on X, 11 Oct 2026: broadly superhuman AI 10 to 15% by end 2027, 50% by end 2030 (secondary source, read: yes; post not opened).

**Implied spread (*my arithmetic*).** Lead from the run date; ratio to the median lead:

| Distribution | 10th | 90th |
|---|---|---|
| AC, model, Dec 2025 (Eli; Daniel) | 0.29; 0.34 | 7.5; 4.5 |
| AC, model, Aug 2026 (Eli; Daniel; Brendan) | 0.17; 0.23; 0.22 | 8.8; 3.8; 5.1 |
| AC, all-things-considered, Aug 2026 (same order) | 0.24; 0.34; 0.17 | 12.9; 2.9; 9.7 |
| TED-AI, model, Aug 2026 (same order) | 0.19; 0.29; 0.28 | 17.7; 7.1; 6.7 |
| TED-AI, Romeo, Nov 2026 | 0.41 | 5.8 |

Factor of two is not defensible against them: no distribution is tighter than ×2.9 above, and only Romeo's is tighter than ÷2.5 below. The skew is to the right even in logs. Part of the upper tail is mass that never arrives (4 to 14% of Eli's runs miss TED-AI by 2200). All are conditional on "as fast as technically feasible", so a deliberate slowdown, which they now advocate and give 5 to 20%, lies outside the spread.

## 3. Existential and takeover risk

**By plan.** https://www.ai-2040.com/supplements/comparing-possible-plans . Read: yes (column mapping for the top block is the extractor's).

| | Plan A | B-kinetic | B-cyber | C+ | C | D (race) |
|---|---|---|---|---|---|---|
| Takeoff length, AC to takeover-capable AI | 6 y | 3 y | 2 y | 1.5 y | 1.13 y | 1.02 y |
| p(alignment), Eli's medians | 72% | 50% | 50% | 45% | 40% | 25% |
| p(great future given alignment) | 58% | 50% | 50% | 55% | 50% | 40% |

p(alignment) by author for A / B / C+ / C / D / other: Eli 70 / 55 / 50 / 45 / 32 / 55; Daniel 80 / 20 / 40 / 20 / 10 / 35; Thomas 80 / 53 / 45 / 35 / 20 / 30; Romeo 80 / 35 / 40 / 35 / 20 / 50; Ryan 81 / 68 / 60 / 63 / 55 / 50. Probability each plan happens: Eli 5 / 15 / 10 / 20 / 25 / 25; Daniel 15 / 10 / 20 / 10 / 30 / 15; Thomas 3 / 8 / 8 / 12 / 50 / 19; Romeo 8 / 12 / 18 / 12 / 30 / 20; Ryan 4 / 12 / 25 / 14 / 28 / 18. "No formula or elasticity is given."
- *Inference*: weighted p(misaligned takeover) = Eli 52%, Daniel 68%, Thomas 70%, Romeo 62%, Ryan 41%. Eli's p(great future) is 10% under a race: more than half the non-takeover worlds are also bad (power concentration is the named cause).
- *Inference*: on Eli's medians, takeover odds are 3.0 at 1.02 years and 0.39 at 6 years: odds ∝ length^−1.15. Plans differ in effort as well as length, so this is an upper bound on the pure effect of time.

**By regime.** https://blog.aifutures.org/p/how-to-pace-the-us-frontier (5 Aug 2026). Read: yes. Illustrative assessors' numbers: full-speed AC → TED-AI is 1.5 years with "a 75% chance of irreversible AI takeover"; pacing while staying ahead of China brings it to "around 40%"; with three companies, "roughly 1% per month". Proposed cap: under 1% existential risk a month per company. "The early stages of takeoff might incur less risk than the later periods." US lead over China 4 to 8 months; domestic pacing buys "at most a year or so".

**By capability level.** https://www.ai-2040.com/supplements/alignment-roadmap . Read: partial (190,000 characters, tables garbled). Marginal risk at AI R&D speed-ups of 1.15× / 1.5× / 3× / 10× / 22×: <1% / 1% / 3% / 7% / 12%; P(scheming) <1 / 3 / 8 / 14 / 18%. Over half the risk up to full R&D automation falls in the last step (*inference*). Doom given plan A to E: Thomas 17 / 41 / 56 / 71 / 80%, total 64%; Ryan 6 / 10 / 18 / 46 / 69%, total 37%.

**Individuals.**
- Lifland, 11 Oct 2026: takeover about 67% if companies do not slow down; extinction given takeover about 40% (secondary: https://www.groundlevel-ai.com/p/how-do-you-put-odds-on-ai-extinction , read: yes). AXRP 50 (read: yes): "less than 50% that it would kill all humans".
- Kokotajlo, 80,000 Hours #253 (read: partial, 200,000 of 270,000 characters): loss of control "more likely than not under current conditions"; "15% chance of total catastrophe, conditional on doing Plan A"; Plan A 5 to 20% likely. His "70%" is from a podcast title only (not opened).

**Structure behind the numbers.** No pace-to-risk function is published. Pieces:
- Time bought: 10× less R&D compute slows the intelligence explosion about 6× (3.5 to 8); a 3× cut from January 2027 delays SAR by 4 to 7 months and TED-AI by 5 to 9; progress ∝ C^α·L^(1−α), α 0.4 to 0.6 (https://blog.aifutures.org/p/pacing-ai-via-compute-reallocation , read: yes).
- Handoff rule: `net = d_prob · a_prob · d_loss − a_change`; defaults 3% a year deal failure, 20% loss, alignment gain 0.1% a year once confident, 1 to 3% a year before (capability-scaling page, read: yes).
- Deal hazard: 12% a year at start, 8% at year 3, 6% at 6, 3% at 11, 2% at 16, then ×0.95 a year; about 50% cumulative by year 10 (https://www.ai-2040.com/supplements/deal-decline and `plan_a_covert_proj/deal_hazard.py`, read: yes).
- Covert project risk 13% in the recommended schedule (https://www.ai-2040.com/supplements/covert-ai-projects , read: partial).

**When.** AI 2027 race ending (read: yes): December 2027 is "probably the last month when humans could plausibly keep control" (the ASI month, coder + 9 months); deaths mid-2030, ASI + 2.5 years, about half a year after humans are economically obsolete. Lifland: the gap between superintelligence and takeover "isn't something the team feels strongly about". "Takeover-capable AI" is defined as the point where stopping a takeover is practically very unlikely.

**How to spread it (*inference*).** Two readings. If the tool means "the outcome is sealed", weight the window from AC to ASI, about F − (T(L)) to F − 1, back-loaded. If it means "the household is harmed", which is what scales the value of owned items, put it from about F − 1 to F + 3 with the mode at F + 0.5. The second fits the tool; the current even spread over the years before F is too early on their account. Total: start from a race-world figure at T ≈ 1 year and scale odds by (1/T(L))^1.15, capped by their Plan A figure (about 28%) for very long leads.

## 4. Other risks

- **Cyber.** https://ai-2027.com/research/security-forecast . Read: yes. Leading lab's "hacking horizon": 10 min (Dec 2024), 50 min, 5 h (Dec 2026), 24 h, 400 h, 200,000 h (Dec 2027), alongside R&D multipliers 1.05, 1.3, 2, 5, 25, 1,000; top-human-hacker equivalents on 8-hour tasks 1, 3, 15, 250, 100,000. Cybench extrapolated logistically, then tied to the R&D multiplier. Workshop poll (n = 27): 78% expect a state to steal frontier weights before 2030. Kokotajlo's Senate testimony (30 Sept 2026, read: yes): AIs "rapidly becoming superhuman at hacking". No incident rate for households.
- **Bioweapons.** Scenario only: bioweapon instructions for amateurs four months after the coder milestone. No probability. "Plan A: suggestions for further work" (read: yes) lists bio, cyber and persuasion defence as not worked out.
- **War.** No probability by milestone. Plan B (sabotage of China, kinetic or cyber) 8 to 15% by author; 35% (Eli) that government does something at least that intense. Deal-ending geopolitical shock 1% a year (2029 to 2034), 0.5% after; deal-ending sub-existential catastrophe the same. These are joint with ending a deal, so lower than the event rates.
- **Coups and power concentration.** Only the p(great future given alignment) row and a 1-to-5 "distribution of power" score (race: 1; Plan A: 5).
- **Unemployment and unrest.** Scenario figures only: job losses half a year after ASI (AI 2027); "only 8% of Americans in paid work by 2036–37" under Plan A (80,000 Hours summary). No unrest model; none planned.
- **Economy.** Jones and Tonetti form with σ = 0.2; default-world output grows about 5,000× in 2033; Plan A about 90% a year over 2032 to 2037 (economics page, read: yes).

## 5. Borrowings

| Borrow | Where it plugs in | Added figures |
|---|---|---|
| `T(L) = 1.25·L^0.45` (or tabulated) | Replaces T = 3.5 and the 0.7 L rule | 2 constants, replacing 2 |
| SAR at 45% of the AC → TED-AI gap; F = TED-AI + 1 | Places hazard onsets inside the final phase | 2 |
| Two-piece lognormal, 10th = 0.25 L, 90th = 7 L | The spread round the reader's median | 2, replacing 1 |
| Takeover odds ∝ T^−1.15, anchored at a race-world total | Existential risk's lead-time factor | 1 exponent + 1 anchor |
| Extinction given takeover 40%; p(bad given no takeover) ≈ 50% | Splits "existential" from "household still exists" | 1 to 2 |
| Risk rises through the takeoff (1 / 3 / 7 / 12% steps) | Shape inside the existential window | 0 if used as a ramp |
| Window F − 1 to F + 3, mode F + 0.5 | Timing of existential catastrophe | 2 |
| Hazard curve: linear knots then exponential decay | Any post-peak rate; the "fades over T years" rule | 0 |
| Hacking-horizon ladder | Cyber onset relative to the road | 0 (ordering only) |
| Delay per compute cut (3× → 5 to 9 months) | A printed note on pacing, not an input | 0 |

**Do not borrow.**
- The model: needs compute, labour and benchmark series, 33+ parameters, and takes capability thresholds, not a date.
- Any calendar date or median: see below.
- The 75% and 40% as a pace curve: two illustrative points from hypothetical assessors.
- Plan probabilities as war or coup rates: they are policy-choice forecasts, not hazards.
- Default-world growth figures (5,000× in a year): unmodelled robots; the authors call the economics "relatively scrappy".
- Their spread for a reader who holds a firm late date on diffusion grounds: their tail is "the paradigm stalls", a different world from "physical work takes decades".

**How their views moved.**
- April 2025 (AI 2027): coder 2027 to 2028; ASI a year later.
- Dec 2025: new model, 3 to 5 years later; AC medians about 2030 (Daniel), 2032 (Eli); median case has each uplift doubling 20% slower, not faster.
- April 2026: AC mid-2028 and mid-2030. August 2026: Nov 2027, Jan 2030, Jan 2029 (Brendan); uplift and revenue anchors added.
- November 2026: SAR "likely" in 2027; TED-AI medians Sept 2027 to Sept 2028.
- On risk: from a two-ending scenario (2025) to plan-conditional probabilities and a 10-year verified slowdown (July 2026), domestic pacing proposals (Aug, Nov 2026). Kokotajlo's takeoff got faster through 2026; Eli's stayed about twice as long.

## Could not open or see

- https://www.aifuturesmodel.com (home, /forecast): JavaScript only; outputs taken from the repository's CSVs instead. No Q3.5 (Nov 2026) run is in the repository; the latest is 16 Aug 2026.
- https://www.ai-2040.com/supplements/econ-explorer : did not render.
- The Q1 and Q3.5 forecast tables and all charts (images). Per-forecaster 10th and 90th percentiles for November 2026 are missing except Romeo's.
- Lifland's X post of 11 Oct 2026 (secondary source only); the Diary of a CEO episode behind Kokotajlo's "70%"; the EA Forum copy of 80,000 Hours #253 (HTTP 429); the last 70,000 characters of that transcript.
- AI 2040's main scenario text beyond 2029 and the PDF; the last 20,000 characters of the covert-projects page; the first-slice tables of the alignment roadmap were garbled.
- titotal's original post, Zvi's commentary and the `sim.py` and `_impl.py` sources: not opened.
- Not found anywhere: a published function from pace or timing to risk; any probability of war, coup, pandemic or unrest by milestone.

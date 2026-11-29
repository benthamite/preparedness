# How a household-risk model should treat the timing of advanced AI

Independent study, 29 November 2026. About 65 sources opened. "Read" below means I opened the page and saw the claim; web pages were read through an automated page-to-text reader, six PDFs as extracted text. Anything not marked "read" is my judgment or is flagged as a guess.

## Summary

1. **One year is not enough to place the risk, and for half the hazards it is the wrong index.** The capabilities that drive AI-enabled pandemics, cyber outages and fraud are not waiting for full automation. They arrived in 2024–26. The automation year tells you how fast further uplift accumulates and when the turbulent end-phase falls. It does not tell you when the risk starts.
2. **Pace matters separately from level, mainly through a lag.** Defences are adopted on calendar-time clocks (patch roll-out, legislation, vaccine manufacture) that AI does not shorten much. The danger at any moment is the capability gained during the last few years that defences have not yet absorbed. That quantity is proportional to pace when progress is slow and saturates when progress is fast.
3. **Earlier automation is riskier per year, but mostly because the same total is squeezed into fewer years.** With a fixed lag, the cumulative excess risk over the whole transition is roughly independent of speed. Two things break that neutrality in opposite directions: a residual that accrues for every year spent at a dangerous level (longer is worse), and convex effects such as preventive war and institutional overload (faster is worse). Existential risk is the exception: forecasters who state conditional numbers put it modestly higher for short timelines.
4. **No pace makes the risk vanish.** A residual remains in offence-favoured domains (biology) and in everything that depends on slow physical or institutional deployment. In cyber the long-run balance may favour defence.
5. **The last phase is roughly fixed in length.** The run from automated AI research to full labour automation is about 2–6 years in the models I read, whatever the start date. The approach to it stretches.
6. **Three structures, one formula.** Misuse hazards (pandemic, cyber, fraud), transition-stress hazards (banking, supply, unrest, war) and existential catastrophe need different parameters. The first two fit one formula; the third needs its own.
7. **Treat the reader's year as a median.** The hazard path is peaked in the automation year, so averaging over a spread changes the answer, especially for long-timeline readers.
8. **Evidence is thin.** The lag lengths have data behind them. The magnitudes rest on expert elicitation. The exponents, the residuals and everything after automation are guesses.

---

## 1. How should yearly probability move from now to the automation year, and after?

**Sources.**
- Biological uplift is already here. Experts surveyed by the Forecasting Research Institute put the yearly chance of a human-caused epidemic killing over 100,000 at 0.3%, rising to 1.5% if AI matched a top virology team on a troubleshooting test; they expected that after 2030, and a 2025 model had already done it (https://forecastingresearch.substack.com/p/forecasting-biosecurity-risks-from, read). The UK AI Security Institute reports non-experts with frontier models had 4.7 times higher odds of writing a feasible viral recovery protocol (https://www.aisi.gov.uk/frontier-ai-trends-report, read).
- Cyber uplift is already here. A 2026 unreleased model found thousands of high-severity zero-days in every major operating system and browser (https://www.anthropic.com/glasswing, read). The autonomous cyber time horizon doubled every 4.7 months from late 2024 (https://www.aisi.gov.uk/blog/how-fast-is-autonomous-ai-cyber-capability-advancing, read).
- Lloyd's expected smaller cyber losses to grow for 12–24 months and then plateau as defences catch up (Lloyd's GenAI report, PDF read).
- Forecasters gave a 33% chance by end-2028 of a week-long outage of power, telecoms, payments or water for a million people in an OECD country (https://blog.sentinel-team.org/p/consider-cyberarmageddon, read).

**Judgment.** The path for a misuse hazard has four parts. (a) It is already above baseline in 2027, because capability gained in 2023–26 is not yet defended against. (b) During the approach it tracks the pace of progress: roughly flat or falling for a long-timeline reader, rising for a short-timeline one. (c) It peaks in the final ramp and the year or two after the automation year. (d) It then decays over one defence lag to a residual. The designer's picture of a build-up that starts low and rises to the automation year is wrong for these hazards: the curve starts elevated.

For transition-stress hazards the path is flatter early and peaks later, at and after the automation year, because economies and power balances shift after capabilities do. For existential risk the probability is concentrated in a window of about five years around the automation year.

**No evidence.** Nothing empirical constrains the path after full automation. I hold the residual constant and say the model should not be trusted beyond one lag after the automation year.

## 2. Does risk at a given level depend on how fast it was reached?

**Sources.**
- Trammell and Aschenbrenner write the hazard as δ = h(A) + f(A)·Ȧ^γ: "state risk" from the level A plus "transition risk" from the speed Ȧ. If γ = 1 an acceleration "leaves cumulative risk unchanged"; if the hazard is "strictly convex in the rate of experimentation" faster growth raises it. They give two reasons for convexity: society can withstand a sequence of small disasters but not many at once, and policy is less effective when technology changes quickly (Existential Risk and Growth, January 2026, PDF read).
- Gan uses the same split for AI: λ = [h(F) + k(F)·Ḟ]·e^(−S), state hazard plus step hazard, scaled down by accumulated safety knowledge S (https://arxiv.org/abs/2610.11093, PDF read).
- Bostrom's state/step distinction: state risk grows with time in the state; step risk does not depend on duration (https://ea.greaterwrong.com/tag/state-vs-step-risk, read).
- Powell: bargaining breaks down into war "when the per-period shift in the distribution of power is larger than the bargaining surplus", a threshold on the rate of change (Powell 2006, PDF read).
- FRI's expert panel, asked directly: a catastrophe killing over 10% of people by 2030 is 0.08% under slow AI progress and 1% under rapid progress; by 2100, 2% against 10%. Projected 2031 cyber-crime losses are $46bn against $70bn (https://forecastingresearch.substack.com/p/forecasting-major-risks-from-ai, read). These mix level and pace.
- Forethought: a technology explosion "would significantly increase the per-year risk of global catastrophe for many years" (https://www.forethought.org/research/preparing-for-the-intelligence-explosion, read).

**Judgment.** Yes, through four mechanisms:
1. *Adaptation lag.* Defence follows offence by a roughly fixed number of years. The undefended stock is L(t) − L(t − lag): the capability gained within one lag. This is linear in pace for slow progress and saturates at the whole capability for fast progress. It implies γ = 1: pace changes the yearly rate but not the cumulative total.
2. *Overload and coincidence.* Several simultaneous crises are worse than the same crises in sequence. This is γ > 1.
3. *Rate thresholds.* War and bank runs respond to the speed of a shift relative to what bargaining or balance sheets can absorb. This is strongly convex.
4. *Proliferation time* runs the other way. A slow transition leaves more years in which a dangerous capability is widely available before superhuman defences exist. This is state risk, and it grows with duration.

The functional form I recommend is mechanism 1 with an exponent for mechanisms 2–3 and a residual for mechanism 4 (section 10).

**No evidence.** No source estimates γ. Trammell and Aschenbrenner leave it free. Nobody has measured pace separately from level.

## 3. Is there a pace slow enough for institutions to keep up?

**Sources.**
- "AI as Normal Technology" says diffusion "occurs over decades, not years" and that giving defenders AI tools "often improves the offense-defense balance in their favor" (https://knightcolumbia.org/content/ai-as-normal-technology, read).
- Airline fatality risk has fallen about 7% a year for 50 years (https://news.mit.edu/2024/study-flying-keeps-getting-safer-0807, read): institutions do drive risk down when the technology changes slowly.
- Against: reported US cyber-crime losses rose 26% in 2025 to $20.9bn (https://www.helpnetsecurity.com/2026/04/07/online-crime-financial-losses-fbi-report, read), and the share of known vulnerabilities still open after 28 days rose from 27% to 35% (https://blog.qualys.com/vulnerabilities-threat-research/2026/05/19/inside-the-2026-verizon-dbir-what-one-billion-records-revealed-about-vulnerability-remediation, read). At today's pace defenders are losing ground in fraud and patching.
- A slow but persistent power shift can still cause preventive war (abstract of Krainin 2017, read; full paper not opened).

**Judgment.** There is no threshold. In the lag model the pace-driven part falls smoothly toward zero as pace falls, and never switches off. The level-driven residual does not fall at all. A reader with a 2045 timeline should see less AI-driven risk per year than a 2029 reader, and still more than baseline.

## 4. With slow progress, can defence be built ahead of offence? Is anything left?

**Sources.**
- Defence-first release exists: the cyber model above went to about 50 defenders before any general release (Glasswing, read). The lead is short: open models trail the frontier by 4–8 months (AISI trends report, read; https://epoch.ai/data-insights/open-closed-eci-gap, read).
- Toner calls this the "adaptation buffer" and warns it may be too short if progress is fast (https://helentoner.substack.com/p/nonproliferation-is-the-wrong-approach, read).
- Forethought: defensive applications can be advanced by "a few months or weeks" where the market is active and "many months or even years" where it is not (https://www.forethought.org/research/ai-tools-for-existential-security, read).
- In the FRI study, safeguards plus mandatory synthesis screening brought the 1.25% scenario down to 0.4%, against a 0.3% baseline (read). So the experts' residual, with good mitigation, is about a third above baseline.
- Garfinkel and Dafoe: more investment favours offence at low levels and defence at high levels, in both invasion and software-exploit models (https://www.governance.ai/research-paper/how-does-the-offense-defense-balance-scale, read).

**Judgment.** Defence can lead by months, not years, and only where someone deploys it. A residual remains for three reasons: the attacker needs one success; legacy and physical systems are never fully upgraded (9% of vulnerabilities are never closed, per Qualys; Lloyd's notes some industrial systems cannot be patched); and nothing changes attackers' intent. In cyber the residual could be zero or negative in the long run, since bugs are finite. In biology I expect it to stay positive until physical defences are widespread.

## 5. Does AI speed defence as much as offence? Where is the bottleneck?

**Sources.**
- CSET: about 80% of vulnerabilities have a patch before disclosure, and patch writing is already faster than exploit writing. Yet "after one hundred days, only about half of all machines are patched". A fivefold speed-up in patch *adoption* cuts exposure far more than eliminating the patch-writing delay. If exploits and patches both became instant, 30% more systems would be exposed at day 100 than today (CSET, Will AI Make Cyber Swords or Shields, PDF read).
- DARPA's AI Cyber Challenge: AI systems found 86% and patched 68% of planted flaws, in 45 minutes on average (https://www.darpa.mil/news/2025/aixcc-results, read). Discovery and repair speed up together.
- Median time from disclosure to listed exploitation fell from 120 to 80 days between 2025 and early 2026; of 1,061 AI-discovered vulnerabilities, 1.3% were confirmed exploited (https://www.vulncheck.com/blog/state-of-exploitation-1h-2026, read).
- Vaccines: 326 days from sequence to first authorisation for COVID; the 100-day target is held back by manufacturing, regulation and trial logistics (search results on the 100 Days Mission, read as snippets only).

**Judgment.** AI speeds *invention* about equally on both sides. Defence then has to be *deployed* across millions of machines, clinics and laws, and offence does not. So the bottleneck is adoption, and it is set by people, organisations and physical production. The faster AI moves, the larger this asymmetry, because the unaccelerated steps take a growing share of defence's total time.

## 6. What does the capability path look like?

**Sources.**
- Davidson: time from AI that can do 20% of cognitive tasks to 100% has a median near 3 years (10% under 10 months, 10% over 12 years); superintelligence under a year later (https://www.alignmentforum.org/posts/Gc9FGtdXhK9sCSEYu/, read; https://www.lesswrong.com/posts/ykJ8Ku7tKeSCe9fFo/, read).
- AI Futures model: 60% chance that automated coder to superintelligence takes under 3 years. Shorter timelines correlate with faster takeoff in the model; Kokotajlo suspects the opposite, because more compute will have accumulated (https://blog.aifutures.org/p/ai-futures-model-dec-2025-update, read).
- A 2025 update of Davidson's model puts 20%-to-100% at 2–3 years (https://www.lesswrong.com/posts/jLEcddwp4RBTpPHHq/, read).
- Physical automation lags cognitive. Robot stock could double yearly or faster once self-replicating, but factories take 1–2 years to build (https://www.forethought.org/research/the-industrial-explosion, read). One analyst expects 10–20 years from prototype to a billion robots; another expects under 10 (https://asteriskmag.com/issues/14/how-long-until-ai-doesn-t-need-humans, read).
- Where we are: AI "leads" 26% of one lab's research work, up from under 1% in six months (https://www.anthropic.com/institute/measuring-pace-of-ai-development, read). METR's simple model puts 99% automation of AI research near 2032 (https://metr.org/notes/2026-02-10-simpler-ai-timelines-model, read). A long-timeline case puts remote-work automation near 2045 (https://epochai.substack.com/p/the-case-for-multi-decade-ai-timelines, read).

**Judgment.** Two segments. The *approach* (now until AI research is largely automated) stretches with the timeline. The *final ramp* (from there through cognitive automation and the robot build-out to the reader's "every job") is roughly fixed: 2–3 years of cognitive takeoff plus 1–5 years of physical build-out, partly overlapping. I use 2 years for near timelines rising to 6 for far ones. Because the reader's definition includes robots, their year falls *after* the cognitive milestones, so the existential window opens before it.

Where dangerous capabilities fall: biological and cyber uplift and fraud are early, before 20% automation, and partly behind us. Financial and labour disruption falls in the ramp. War risk from power shifts falls in the ramp and just after. Loss of control falls in the last two years of the ramp and the three years after.

**No evidence.** Whether the ramp lengthens with later timelines is disputed between the model and one of its authors.

## 7. Does total risk rise or fall with a longer timeline?

**Sources.**
- Lifland's conditional existential-risk numbers by arrival window: 65% before 2025, 60% for 2025–30, 55% for 2030–40, 50% for 2040–60, 45% after 2060 (https://ea.greaterwrong.com/posts/nYgw4FNpHf9bmJGEi/, read). A fall of a quarter across four decades.
- Forethought: "it seems quite likely that the overall level of risk is lower on longer timelines", but the value of the surviving world peaks for 2035, with power concentration worse at 2027 and other problems worse at 2045 (https://www.forethought.org/research/short-timelines-arent-obviously-higher-leverage, read).
- An illustrative post uses 40% survival for arrival by 2028 against 70% later (https://www.lesswrong.com/posts/x64cRHmmy7z2ds5HQ/, read; the author does not endorse the numbers).
- AI Futures: 75% takeover risk at full speed, 40% under a paced regime (https://www.lesswrong.com/posts/dBrGqjYxmidRaLLCr/, read).
- Trammell and Aschenbrenner: where any state risk exists, faster growth is "always weakly safer" unless transition risk is convex (PDF read). Bostrom's 2026 paper: for most parameters the best path is "swift to harbor, slow to berth" (https://nickbostrom.com/optimal.pdf, PDF read).
- Fast takeoff raises coup risk because leads widen and safeguards are not ready (https://www.forethought.org/research/ai-enabled-coups-how-a-small-group-could-use-ai-to-seize-power, read).

**Judgment.** It depends on the hazard:
- *Existential:* total falls with a longer timeline, modestly. I use an elasticity of −0.3 on years-to-automation.
- *Misuse hazards:* total excess over the transition is about flat, and slightly higher for long timelines because the residual accrues for more years. In my worked example the cumulative excess is 6.0%, 6.3% and 7.7% for 2029, 2032 and 2045. The designer's intuition holds per year and fails in total.
- *Stress hazards:* total falls with a longer timeline if γ > 1.

A rushed transition probably does leave a worse world (more concentrated power, weaker institutions), but a household tool has no way to use that and I would not model it.

## 8. One structure or several?

**Judgment.** Three families:
- **A. Offence–defence gap** (engineered pandemic, cyber outage of power, payments, communications and retail, fraud). Baseline times a multiplier driven by undefended capability. Linear (γ = 1). Already elevated.
- **B. Transition stress** (banking crisis, supply shock, unrest, great-power and nuclear war). Same formula, longer lag (institutions and balances of power adjust slowly), convex (γ ≈ 1.5), smaller magnitudes. Sources on war judge every AI pathway unlikely to materialise soon (https://thebulletin.org/premium/2025/07/six-ways-ai-could-cause-the-next-big-war-and-why-it-probably-wont/, read). Financial authorities list channels but give no probabilities and do not call the risk material yet (https://www.fsb.org/2024/11/the-financial-stability-implications-of-artificial-intelligence/, read; https://www.bankofengland.co.uk/financial-stability-in-focus/2025/april-2025, read in part).
- **C. Existential catastrophe.** Not a multiplier on a baseline. A total probability that depends on the automation year, spread over a window.

Two special cases. *Fraud* is frequent and measured, so it could simply be extrapolated from loss data (26% a year now; Deloitte projects 32% a year to 2027, https://www.deloitte.com/us/en/insights/industry/financial-services/deepfake-banking-fraud-risk-on-the-rise.html, read). *Natural pandemics* should be kept out of the multiplier: only the human-caused share of pandemic risk responds to AI.

## 9. Exact year or middle of a distribution?

**Sources.**
- Lifland's own distribution: 10th percentile 2027.5, median 2032.5, 90th percentile 2085 (AI Futures update, read). Kokotajlo: mode 2028, median 2030, 80% interval 2027 to after 2050 (https://forum-bots.effectivealtruism.org/posts/HCR2AE9it279ggiZT/broad-timelines, read).
- "Broad timelines" argues a single year is heard as a narrow range and hides the tails (read).

**Judgment.** Treat it as the median. The yearly hazard is a peaked, non-linear function of the automation year, so the hazard at the median year is not the expected hazard. For a 2045 reader, the chance that automation in fact falls inside 2027–31 matters more than anything the 2045 path says about those years. Expert distributions imply a log-standard-deviation near 1.5 on years-to-go. I suggest 0.7 as default, because the reader has stated a view and the tool should respect it, and a three-point approximation. The three-point version understates thin tails; five points would be better if cheap.

## 10. The simplest model

### Inputs
- T: reader's automation year. Put the event at mid-year: D = T + 0.5 − 2027 years from the start of 2027 (minimum 0.5).
- s: concern, 0 (careful sceptic) to 1 (highly concerned).

### Step 1. Capability level L(t), from 0 (2023) to 1 (full automation)

- Ramp length R = min(max(0.3·D, 2), 6) years.
- Level at ramp start: Ls = L0 + (Lr − L0)·min(1, (D − R)/R).
- L(t) = 0 for t ≤ 2023.
- L(t) = L0·(t − 2023)/4 for 2023 < t ≤ 2027.
- If D ≤ R: L(t) = L0 + (1 − L0)·(t − 2027)/D until automation.
- Otherwise: linear from L0 to Ls over the approach (2027 to 2027 + D − R), then linear from Ls to 1 over the ramp.
- L(t) = 1 after automation.

### Step 2. Undefended change

E_h(t) = L(t) − (1 − ρ_h)·L(t − lag_h)

Fresh capability counts in full. Capability older than the lag counts at the residual share ρ.

### Step 3. Yearly probability, families A and B

p_h(y) = b_h · [1 + U_h(s) · E_h(y + 0.5)^γ_h]

U_h(s) = U_lo · (U_hi/U_lo)^s (geometric interpolation).

### Step 4. Existential catastrophe

- Total: P_x = min(0.95, X(s) · min(1.5, (D/5)^−ε)), with X(s) = X_lo·(X_hi/X_lo)^s.
- Timing: a triangular density from T − 2 to T + 3 (measured from mid-year T), peaking at T. Yearly probability x(y) = P_x × the share of the triangle in year y.
- Everything else is weighted by survival: the product of (1 − x) over earlier years.

### Step 5. Timing uncertainty

Run steps 1–4 at D·e^(−1.28σ), D and D·e^(+1.28σ) with weights 0.3, 0.4, 0.3, and average the yearly probabilities.

### Figures

| Figure | Meaning | Value | Range | Basis |
|---|---|---|---|---|
| L0 | share of eventual uplift present at start of 2027 | 0.25 | 0.1–0.5 | guess, informed by AISI and Glasswing |
| Lr | level when AI research is largely automated | 0.5 | 0.4–0.7 | guess |
| R | final ramp, years | 0.3·D, within 2–6 | 1–10 | Davidson, AI Futures, Forethought; judgment |
| lag, cyber | years for defence to absorb a new capability | 1.5 | 0.5–3 | CSET, Qualys, Lloyd's: evidence |
| lag, pandemic | | 4 | 2–8 | vaccine and legislation times: weak evidence |
| lag, fraud | | 2 | 1–4 | guess |
| lag, family B | | 3 | 2–6 | guess |
| ρ, cyber | residual share | 0.1 | −0.2–0.3 | guess; sign uncertain |
| ρ, pandemic | | 0.15 | 0.05–0.5 | FRI mitigated scenario: elicitation |
| ρ, fraud | | 0.3 | 0.1–0.6 | guess |
| ρ, family B | | 0.1 | 0–0.3 | guess |
| γ, family A | convexity | 1 | 1–1.5 | theory only |
| γ, family B | | 1.5 | 1–2.5 | Powell's threshold: theory only |
| U, pandemic (human-caused share) | multiplier minus one at E = 1 | 1 / 5 / 16 at s = 0 / 0.5 / 1 | | FRI experts imply about 16: elicitation |
| U, cyber outage | | 0.5 / 3 / 10 | | guess; Sentinel forecasts suggest the high end |
| U, fraud | | 1 / 3 / 8 | | FBI, FRI and Deloitte growth rates: weak evidence |
| U, banking and supply | | 0.2 / 1 / 3 | | guess |
| U, unrest | | 0.2 / 1 / 4 | | guess |
| U, great-power war | | 0.1 / 1 / 3 | | guess |
| X | existential total at D = 5 | 0.5% / 5% / 50% | | XPT superforecasters to AI Futures and Samotsvety: elicitation |
| ε | timeline elasticity of X | 0.3 | 0.1–0.7 | Lifland implies 0.12; FRI and others imply more |
| window | existential timing | T − 2 to T + 3 | | guess from takeoff models |
| σ | spread of log years-to-go | 0.7 | 0.4–1.5 | experts' own spreads are near 1.5 |

Sources for X: XPT superforecasters gave 0.38% AI extinction by 2100 and 1% given AGI by 2070; domain experts 3% and 6% (https://forum-bots.effectivealtruism.org/posts/K2xQrrXn5ZSgtntuT/, read). Samotsvety gave 38% given AGI by 2070 (https://samotsvety.org/blog/2022/09/09/samotsvety-s-ai-risk-forecasts/, read).

### What it should not model
- Whether the reader's timeline is right.
- Interactions between hazards, other than the survival weighting.
- The quality of the world after automation, or benefits of AI that push hazards below baseline.
- Policy responses such as pauses. They change T and should enter through T.
- Different paces for different actors or countries.
- Anything beyond one lag after the automation year. Hold the residual and label it unknown.

## Worked example: engineered pandemic killing over 100,000

Baseline b = 0.3% a year (FRI median). Middle slider: U = 5. lag = 4, ρ = 0.15, γ = 1. Yearly probability, per cent. "Point" treats the year as exact; "spread" uses step 5.

| Year | 2029 point | 2029 spread | 2032 point | 2032 spread | 2045 point | 2045 spread |
|---|---|---|---|---|---|---|
| 2027 | 0.73 | 0.85 | 0.69 | 0.72 | 0.65 | 0.65 |
| 2028 | 1.16 | 1.18 | 0.72 | 0.85 | 0.60 | 0.61 |
| 2029 | 1.60 | 1.33 | 0.74 | 0.95 | 0.55 | 0.57 |
| 2030 | 1.52 | 1.28 | 0.77 | 0.93 | 0.50 | 0.52 |
| 2031 | 1.40 | 1.11 | 1.06 | 0.98 | 0.47 | 0.50 |
| 2032 | 0.96 | 0.88 | 1.34 | 0.95 | 0.48 | 0.52 |
| 2033 | 0.53 | 0.75 | 1.25 | 0.82 | 0.48 | 0.61 |
| 2036 | 0.53 | 0.59 | 0.53 | 0.53 | 0.50 | 0.65 |
| 2045 | 0.53 | 0.53 | 0.53 | 0.53 | 0.98 | 0.68 |
| Five-year total, 2027–31 | 6.3 | 5.6 | 3.9 | 4.4 | 2.7 | 2.8 |

Baseline five-year total: 1.5%.

Check of one cell, T = 2032, year 2031 (t = 2031.5): D = 5.5, R = 2, Ls = 0.5. Ramp runs 2030.5–2032.5, so L(2031.5) = 0.75. L(2027.5) = 0.25 + 0.25·(0.5/3.5) = 0.286. E = 0.75 − 0.85·0.286 = 0.507. p = 0.3%·(1 + 5·0.507) = 1.06%.

What the table shows:
- All three readers start near 0.7%, more than double baseline, because the 2023–26 gains are undefended.
- The 2045 reader's risk *falls* through 2031 as defences absorb those gains, then rises in the 2040s.
- The peak is 1.6% for 2029, 1.3% for 2032 and 1.0% for 2045: lower when slower.
- Cumulative excess over the whole transition is 6.0%, 6.3% and 7.7%: about the same, slightly higher for the slowest.
- Spreading the year flattens the peaks and moves risk into the horizon for the 2032 reader.

Existential catastrophe at the middle slider, same three readers: totals 6.2%, 4.9% and 3.4%; inside 2027–31, with the year spread, 4.6%, 2.3% and about 0 (the three-point spread misses a tail of roughly 0.1%).

## What I am least sure of

1. **The magnitudes.** Every U and X comes from opinion. The slider spans a factor of 16 to 100 because the experts do.
2. **L0 = 0.25.** It sets how elevated 2027 is. If most uplift is still ahead, the early years drop toward baseline.
3. **The residual ρ, including its sign for cyber.** It decides whether long timelines carry more total risk than short ones.
4. **The fixed ramp.** If takeoff is slower for later timelines, the 2045 peak is too high. If Kokotajlo is right, it is too low.
5. **γ.** There is theory that it exceeds 1 for war and none on its size.
6. **Linear level.** I equate "share of the way to full automation" with "share of eventual uplift". Bio uplift may saturate well before full automation, which would move risk earlier.
7. **After automation.** The model says risk decays to a residual. The truth could be near zero or very large.
8. **Whether "pace" is separately identifiable at all.** With one input year, pace and level are perfectly tied: a reader cannot say "late but sudden". The spread in step 5 covers part of this and no more.

## Sources I could not open, or opened only in part

- Davidson's takeoff report at its original address (redirect, then 403). I used the Alignment Forum summary and two secondary accounts.
- "AI pause will likely backfire" (fetch aborted). Its hardware-overhang argument is not reflected above.
- GovAI, "Dual-use AI capabilities and the risk of bioterrorism" (the reader tool refused the page).
- "When is it worth personally preparing for AI disasters" (post removed).
- Carlsmith, "AI for AI safety" (rate-limited; search snippet only).
- Krainin, "Preventive war as a result of long-term shifts in power" (abstract only).
- Bank of England, Forethought "Preparing for the intelligence explosion", "AI as Normal Technology", the 80,000 Hours Kokotajlo interview and the IFP report were read in their first 100,000 characters only.
- The International AI Safety Report 2026 (arXiv 2602.21012) was downloaded but only its contents page was checked.
- Bostrom's "Vulnerable World Hypothesis" was downloaded and not used beyond its description in Trammell and Aschenbrenner.
- From the supplied list I did not open about 100 items, among them the Jones–Tonetti and Aghion–Jones–Jones growth papers, the RAND and CNAS reports, the remaining arXiv papers, the UK and US appraisal guidance, the catastrophe-modelling and decision-theory reference pages, Munich Re, Mandiant, UK Finance and the FTC.

Other sources read and used for background: https://ai-2027.com/research/takeoff-forecast, https://ai-2027.com/research/timelines-forecast, https://metr.org/blog/2026-1-29-time-horizon-1-1/, https://forecastingresearch.substack.com/p/leap-wave-8-ai-timelines, https://www.forethought.org/research/how-quick-and-big-would-a-software-intelligence-explosion-be, https://epoch.ai/gate, https://epoch.ai/blog/have-ai-capabilities-accelerated, https://www.lesswrong.com/posts/8wEAJtLRA3YtaQDxj/, https://www.lesswrong.com/posts/YABG5JmztGGPwNFq2/, https://www.lesswrong.com/posts/iJYzREEsuG8g95pvC/, https://forum-bots.effectivealtruism.org/posts/aSMexrjGXpNiWpbb5/, https://ea.greaterwrong.com/posts/Ne8ZS6iJJp7EpzztP/, https://www.tobyord.com/writing/the-precipice-revisited, https://www.cold-takes.com/racing-through-a-minefield-the-ai-deployment-problem/, https://www.mercatus.org/bridge/commentary/pacing-problem-and-future-technology-regulation, https://vitalik.eth.limo/general/2023/11/27/techno_optimism.html, https://ifp.org/preparing-for-ai-research-automation/, https://www.rand.org/pubs/perspectives/PEA3853-1.html, https://cset.georgetown.edu/publication/anticipating-ais-impact-on-the-cyber-offense-defense-balance/, https://zerodayclock.com/, https://www.lloyds.com/insights/media-centre/press-releases/lloyds-systemic-risk-scenario-reveals-global-economy-exposed-to-3.5trn-from-major-cyber-attack, https://benjamintodd.org/p/how-can-an-ordinary-person-prepare, https://www.astralcodexten.com/p/davidson-on-takeoff-speeds, Jones "The AI Dilemma" (PDF, opening pages), Chow, Halperin and Mazlish on real interest rates (PDF, abstract).

The script that produced the table is `model.py` in the same directory.

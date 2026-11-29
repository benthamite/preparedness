# How the literature models risk as a function of the speed and timing of AI progress

Literature review, 29 November 2026. "Read: yes" means I opened the page or PDF and saw the claim. Passages marked **Inference** are mine, not the source's.

## Summary of recommendations

1. Copy the hazard form of Trammell and Aschenbrenner (2026): yearly hazard = state term h(level) + transition term f(level) × pace^γ, both scaled down by a defence stock. The review's "gap" model is this form with γ = 1. It has a direct published precedent in Gan (2026): λ = [h(F) + k(F)·Ḟ]·e^(−S).
2. Know what γ = 1 implies: the transition (lag) part of cumulative risk does not depend on pace; only the never-answered share makes slow roads costlier, and nothing makes them cheaper. "Slower is cumulatively safer" needs γ > 1 or anticipation. No source calibrates γ; Trammell and Aschenbrenner illustrate with γ = 2.
3. Keep a never-answered share φ. Precedents: Jones (2025) baseline 0.5 with range 0 to 1; 18 to 26% of software flaws never fully remediated; a minimum error rate in accident learning curves. Central 0.2 to 0.5 for adversarial hazards.
4. Response half-time h by family. Published anchors run from 1 to 3 months (patching), about 8 months (safety research in a takeoff, fitted to AI Futures judgments), 7 years (alignment, illustrative) to 10 years (aviation safety).
5. Model the response as two-speed plus residual, which φ + (1 − φ)·2^(−t/h) already is. Bostrom (2026) and Lohn (2022) both find a fast part and a slow tail.
6. Cap the AI speed-up of defence, m, with a serial floor. Deployment and human decisions, not invention, are the bottleneck (Lohn; Greenblatt and Shlegeris; MacAskill and Moorhouse).
7. Safe pace: default zero. A threshold exists in borrowed models (evolutionary tracking of a moving optimum) but no AI source supports or calibrates one, and forecasters give positive AI risk under slow progress.
8. Anticipation: enter it as a fixed lead in calendar years (0 to 2), not as a share of the road. The sources put the buffer between frontier capability and wide availability at months to a couple of years, shrinking when progress is fast.
9. Existential risk: the published conditional figures fall with later arrival, gently by arrival year (Lifland 2022: 65% to 45%) and steeply for a year of deliberate pacing inside takeoff (AI Futures 2026: 75% to 40%). Use the odds scale, with separate terms for arrival year and takeoff pace.
10. A worse post-transition world after a rushed transition is asserted widely and quantified almost nowhere. The one number found is LEAP's on authoritarian drift. Let `after` depend on lead through one central factor with a wide range.

## Answers to the five questions

### 1. Published hazard models

| Source | Hazard form | Depends on | Calibration |
|---|---|---|---|
| Trammell and Aschenbrenner 2026 | δ = h(A) + f(A)·Ȧ^γ | level, pace | none; illustration h ∝ A^α, f ∝ A^ζ, γ = 2 |
| same, policy frictions | δ = h(A)·ln(1/B) + f(A)·Ȧ^γ, from B_eff = B·e^(−m(A)Ȧ^γ) | level, pace, safety share B | none |
| Gan 2026 | λ = [h(F) + k(F)·Ḟ]·e^(−S); S grows with safety research | level, pace, defence stock | fitted to AI Futures judgments (below) |
| Jones 2025 | δ(x) = (1 − φ)δ0 + φ·δ0·e^(−αNx) | defensive spending, residual | δ0 1% per decade, φ 0.5, ξ 0.5 |
| Jones 2024 | constant δ per year while AI runs | time at risk | examples 1%, 2% a year |
| Binder 2021 | P(win) = α(t)·S(t); transition risk ε falls at rate κ; state risk r | calendar time, state risk | r 0.001, κ 0.1 a year (illustrative) |
| Bostrom 2026 | launch risk falls with safety progress at phase-specific rates | calendar time, phase | scenario tables |
| Lohn and Jackson 2022 | share patched = 1 − e^(−βt) | time since capability | β = 1/144 per day |
| Duffey and Saull 2008 | E* = e^(−3N*), towards a minimum rate | accumulated experience | fitted constant 3 |
| Thorstad 2022 | risk r for N centuries, then r_l | period | r 20%, r_l 0.01 to 1% |

### 2. Numbers on risk against timelines and pace

| Source, date | Quantity | Condition | Figure |
|---|---|---|---|
| Lifland, Sept 2022 | P(AI existential catastrophe) | AGI before 2025 | 65% |
| | | 2025 to 2030 | 60% |
| | | 2030 to 2040 | 55% |
| | | 2040 to 2060 | 50% |
| | | after 2060 | 45% |
| AI Futures Project, Aug 2026 | P(irreversible AI takeover) | full-speed takeoff, 1.5 years | 75% |
| | | safety-case regime, about a year slower | about 40% |
| FRI LEAP wave 9, June 2026, median expert | AI catastrophe (>10% die) by 2030 | slow / rapid progress | 0.08% / 1% |
| | by 2050 | slow / rapid | 1% / 5% |
| | by 2100 | slow / rapid | 2% / 10% |
| | cybercrime losses 2031 | slow / rapid | $46bn / $70bn |
| | top-10 economies turning authoritarian by 2040 | rapid | 25% chance of 4 or more (2 today) |
| XPT postmortem, 2023 | AI extinction by 2100, superforecasters | unconditional / AGI by 2070 | 0.225% / 1% |
| | same, experts | unconditional / AGI by 2070 | 2% / 6% |
| | by 2200 given AGI by 2070 | supers / experts | 3% / 7% |
| XPT main, 2023 | AI catastrophe by 2030 / 2050 / 2100 | supers | 0.01% / 0.73% / 2.13% |
| | | experts | 0.35% / 5% / 12% |
| Samotsvety, Sept 2022 | AI existential catastrophe | AGI by 2070 | 38% (range 4 to 98%) |
| McAleese 2022 | fall in AI risk per year of delay | from 50% | about 1 point (author's guess) |
| | rise in other state risk per year | | about 0.003% |
| Gan 2026 (AI Futures inputs) | 12-month pause at start of takeoff | | −4.7 points; a pause starting after month 12.8 raises risk |

**Inference.** On the odds scale Lifland's figures fall by a factor of 2.3 across some 40 years of arrival date. The AI Futures figures fall by a factor of 4.5 for one year of pacing. They measure different things: when AGI arrives, and how fast the last stretch is crossed. LEAP's cumulative figures imply yearly rates under rapid progress of about 0.2% to 2050 and 0.1% after, four to five times the slow scenario in every period. The ratio does not close by 2100, so these experts do not treat fast-progress risk as a spike that gets answered. That favours a sizeable φ. Caveat: LEAP's slow scenario may never reach high capability.

### 3. Safe pace, residual, anticipation, defence sped up by AI

- **Safe pace.** No AI source gives one. Trammell and Aschenbrenner find the opposite with any state risk: a risk-minimising pace that is positive, never zero. Koh and Sanguanmoo (2026) derive adaptive speed limits as policy, not a hazard threshold. Outside AI, the moving-optimum model has a critical rate of change above which a population cannot keep up.
- **Residual.** Supported: Jones's (1 − φ)δ0; Tenable's 26% of flaws never driven to zero; Lohn's 8.5% of systems still exploitable after a year; Duffey and Saull's minimum error rate; Thorstad's doubt that post-peril risk falls to 0.01% a century. Aviation is the counter-case: risk has halved each decade for fifty years with no floor yet.
- **Anticipation.** Supported but bounded: Toner's adaptation buffer ("months or years", possibly very short if progress is fast); Vaintrob and Cotton-Barratt (weeks to months for well-incentivised defences, many months to years for neglected ones); Sandbrink et al. (sometimes feasible); Anthropic's policy of gating capability on safeguards. Christiano's point cuts the other way: the response follows visible capability.
- **Defence sped up by AI.** Supported with a ceiling. Bostrom expects a burst of safety progress once the real systems exist, then diminishing returns. Greenblatt and Shlegeris: a three-month serial set-up delay does not shrink when AI is 3,000 times faster. Lohn: faster patch writing barely helps, faster patch adoption helps most. MacAskill and Moorhouse: human decisions and institutional schedules do not speed up.

### 4. Does a rushed transition leave a worse world?

Qualitatively yes in MacAskill and Moorhouse (lock-in, "early choices might be unreflective but hard to reverse"), Davidson et al. (speed and a single leading project raise coup risk) and AI 2027. MacAskill and Moorhouse decline to say that faster progress is worse overall. The opposite risk appears in Bostrom (2026) and Belrose (2023): enforcing a slowdown can itself entrench control (Belrose: 30 to 40% chance of tyranny given a global pause, in a comment). The only quantification found is LEAP wave 9's 25% chance that four or more of the ten largest economies are authoritarian by 2040 under rapid progress.

### 5. What a small model should copy

**Inference throughout.** The gap model has precedents for every part:

- Capability arrival as a function of progress: Gan's hazard per unit of capability rising as e^(κF).
- Response half-time: Lohn's exponential patch adoption; Gan's safety stock halving the hazard every fixed period; Binder's κ; Duffey and Saull's learning curve.
- Never-answered share: Jones's φ (his φ is the share that can be removed, so the model's φ = 1 − Jones's).
- Pace risk as pace × delay: Trammell and Aschenbrenner's transition term with γ = 1, and their policy-friction derivation, in which fast change makes safety effort less effective and produces a term proportional to pace^γ that spending cannot remove.

Suggested parameters, four to six per family:

| Figure | Suggestion | Basis |
|---|---|---|
| onset, peak | per hazard | no literature values |
| h | cyber 0.1 to 0.5 years; safety research in takeoff 0.3 to 1; institutional and engineering 5 to 10 | Qualys, Lohn, Gan, Binder, Barnett |
| φ | 0.2 to 0.5 adversarial; lower where one fix reaches everyone | Jones, Tenable, Lohn |
| m | 2 to 4 where people or law sit in the loop; up to 10 for purely technical fixes; add a serial floor of about 3 months | Greenblatt and Shlegeris, Lohn |
| anticipation | fixed lead of 0 to 2 years, default 0.3 (the open-weight lag) | Toner, Epoch, Forethought |
| γ | central, default 1; test 1.5 and 2 | Trammell and Aschenbrenner |

Two things to tell the owner. First, with γ = 1 the model cannot make a slow road cumulatively safer for household hazards, whatever the figures; that is a property of the form, and the owner's rule about categories that cannot win applies. Second, Gan's fitted split at full speed (half state, half step) is an assumption, and Trammell and Aschenbrenner say the split has not been estimated by anyone.

## Findings per source

**Trammell and Aschenbrenner, "Existential Risk and Growth", 5 January 2026.** https://philiptrammell.com/static/Existential_Risk_and_Growth.pdf. Read: yes. State risk only: δ = δ(A); cumulative risk X = ∫δ(A)/ȧ dA, so "acceleration is always risk-minimizing" (Prop. 1). Transition risk: δ = f(A)·Ȧ^γ; acceleration lowers, leaves or raises cumulative risk as γ <, =, > 1. Both: risk-minimising pace ȧ* = (h(A)/((γ − 1)f(A)))^(1/γ), positive whenever state risk is; at γ = 2 it equates the two hazards. Policy frictions reproduce the same form. Conclusion: "Slower growth may well be safer", but only if frictions or transition risk are severe enough. Cites Snyder-Beattie et al. for natural risk below 1 in 870,000 a year.

**Gan, "Risk Ceilings and Development Deadlines", arXiv 2610.11093v3, November 2026.** https://arxiv.org/abs/2610.11093. Read: yes (abstract page and PDF text). λ(t) = [h(F) + k(F)·Ḟ]·e^(−S); cumulative H = ∫h(F)t′(F)dF + ∫k(F)dF, so slowing "raises the first term and leaves the second unchanged". Calibration to AI Futures judgments, "not estimates": 18-month takeoff, 75% catastrophe; hazard per unit capability ∝ e^(κF), κ = 2 ln 3; state and step equal at full speed; a month of safety research at the usual share removes 8.3% of later hazard (half-life about 8 months, my arithmetic), 2.9 months with all compute; half of knowledge growth needs no dedicated compute. Appendix variants let hazard continue after completion.

**AI Futures Project (Lifland et al.), "How to pace the US frontier", 7 August 2026.** https://www.lesswrong.com/posts/dBrGqjYxmidRaLLCr/how-to-pace-the-us-frontier. Read: yes. 75% takeover at full speed, about 40% under a safety-case regime; example cap of 1% existential risk per company per month; US lead 4 to 8 months, about a year for a rival to catch up; pacing matters more in fast takeoffs; unused compute under an agreement could produce a very fast takeoff later.

**Lifland, forecasting thread, 14 September 2022.** https://ea.greaterwrong.com/posts/nYgw4FNpHf9bmJGEi/forecasting-thread-how-does-ai-risk-level-vary-based-on. Read: yes. Table above. No other commenter gave numbers.

**FRI, "Forecasting Major Risks from AI" (LEAP wave 9), 30 June 2026.** https://forecastingresearch.substack.com/p/forecasting-major-risks-from-ai. Read: yes. Table above. Share of catastrophic risk attributed to AI: 67% rapid, about 30% slow.

**FRI, "What do XPT forecasts tell us about AI risk?", 2023.** https://forum-bots.effectivealtruism.org/posts/K2xQrrXn5ZSgtntuT/what-do-xpt-forecasts-tell-us-about-ai-risk-1. Read: yes. Table above.

**Samotsvety AI risk forecasts, 9 September 2022.** https://ea.greaterwrong.com/posts/EG9xDM8YRz4JN4wMN/samotsvety-s-ai-risk-forecasts. Read: yes. 25% misaligned takeover by 2100; 38% given AGI by 2070.

**Jones, "How Much Should We Spend to Reduce A.I.'s Existential Risk?", 2025.** https://web.stanford.edu/~chadj/reduce_xrisk.pdf. Read: yes. Form and calibration above; a year's GDP of spending cuts risk from 1% to 0.75% at baseline; "time of perils" length 10 years (5 to 20).

**Jones, "The AI Dilemma", AER: Insights 2024.** https://web.stanford.edu/~chadj/existentialrisk.pdf. Read: yes. Constant yearly risk while AI is used; example 1% a year for 40 years. Trammell and Aschenbrenner classify it as γ = 1.

**Bostrom, "Optimal Timing for Superintelligence", 2026.** https://nickbostrom.com/optimal.pdf. Read: yes. Launch risk falls with safety progress; optimal delay usually "a single-digit number of years"; both very fast and very slow safety progress favour early launch. Phases: moderate progress before AGI; then weeks to months of very rapid progress, about a year of fast progress, several years at the earlier rate, then a slow tail. Lists overhang and a "more totalitarian direction" as ways a pause backfires. Table values are images; not extracted.

**Binder, "A simple model of AGI deployment risk", 9 July 2021.** https://forum-bots.effectivealtruism.org/posts/aSMexrjGXpNiWpbb5/a-simple-model-of-agi-deployment-risk. Read: yes. Deploy when α′/α = r; with exponential decay, acceptable transition risk is r/(r + κ): 1% for r 0.001, κ 0.1.

**McAleese, "How Do AI Timelines Affect Existential Risk?", arXiv 2209.05459, 2022.** https://arxiv.org/abs/2209.05459. Read: yes (PDF text). Figures in table; all are the author's rough guesses.

**EA Forum wiki, "State vs. step risk".** https://ea.greaterwrong.com/tag/state-vs-step-risk. Read: yes (secondary). State risk grows with time in the state; step risk is "not generally a function" of the transition's duration, so there is no presumption for or against prolonging it. Attributes the distinction to Superintelligence ch. 14, which I did not open.

**Thorstad, "Existential risk pessimism and the time of perils", 2022.** https://ea.greaterwrong.com/posts/N6hcw8CxK7D3FCD5v/existential-risk-pessimism-and-the-time-of-perils. Read: yes. V = Σv(1 − r)^i for N centuries, then r_l. The perilous period must be short and r_l about 0.01% a century. Rejects the Kuznets argument because it ties risk to consumption, not technology.

**Cotton-Barratt, Daniel and Sandberg, "Defence in Depth", 2020.** https://pmc.ncbi.nlm.nih.gov/articles/PMC7228299. Read: yes. p = c·g·e (prevention, response, resilience). Whether a risk is "fast" depends on response capability. No numbers of its own.

**Christiano, "Takeoff speeds", 2018.** https://sideways-view.com/2018/02/24/takeoff-speeds/. Read: yes. Slow takeoff = a 4-year doubling of output before a 1-year doubling. Slow gives warning and time to experiment; fast gives "less time at the last minute to iterate". About 30% on fast.

**MacAskill and Moorhouse, "Preparing for the Intelligence Explosion", 2025.** https://www.forethought.org/research/preparing-for-the-intelligence-explosion. Read: yes. A century of progress in a decade; decisions "bottlenecked by the speed of human brains and pace of institutional schedules"; "we simply won't have time for extended deliberation and slow trial and error". Stretching the explosion makes peak rates "more manageable".

**Davidson, Finnveden and Hadshar, "AI-enabled coups", 2025.** https://www.forethought.org/research/ai-enabled-coups-how-a-small-group-could-use-ai-to-seize-power. Read: yes (first part). "A delay of months could represent an enormous capabilities gap"; mitigations must be in place before the capability. No probabilities.

**Vaintrob and Cotton-Barratt, "AI Tools for Existential Security", 14 March 2025.** https://www.forethought.org/research/ai-tools-for-existential-security. Read: yes. Lead-time figures above.

**Greenblatt and Shlegeris, "The case for ensuring that powerful AIs are controlled", 2024.** https://www.greaterwrong.com/posts/kcKrE9mzEHrdqtDpE/the-case-for-ensuring-that-powerful-ais-are-controlled. Read: yes (first part). Gap from controllable to uncontrollable AI at full speed 6 to 12 months; default lead over other actors 1 to 3 years; serial delay argument above.

**Belrose, "AI Pause Will Likely Backfire", 16 September 2023.** https://ea.greaterwrong.com/posts/JYEAL8g7ArqGoTaX6/ai-pause-will-likely-backfire. Read: yes. A pause breaks the feedback that alignment work needs and builds hardware overhang (16 times faster chips after 10 years).

**AI 2027, slowdown ending.** https://ai-2027.com/slowdown. Read: yes (second part). The slowdown spends a two-month lead; research multipliers of 150 to 200 by early 2028; both endings concentrate power.

**Anthropic, Responsible Scaling Policy announcement, 2023.** https://www.anthropic.com/news/anthropics-responsible-scaling-policy. Read: yes. Scaling paused "if our AI scaling outstrips our ability to comply with the necessary safety procedures".

**Garfinkel and Dafoe, "How Does the Offense-Defense Balance Scale?", 2019.** https://www.governance.ai/research-paper/how-does-the-offense-defense-balance-scale. Read: summary page only. More investment favours offence first, then defence. **Inference:** supports a rise then fall for hazards that scale an existing capability.

**Lohn and Jackson, "Will AI Make Cyber Swords or Shields", arXiv 2207.13825, 2022.** https://arxiv.org/abs/2207.13825. Read: yes (PDF text). Half of patches adopted in about 100 days; exploitable share peaks at 41% after 55 days and is 8.5% after a year; some systems "may never be able to implement the patch"; a fivefold faster adoption beats instant patch writing.

**Qualys, "Laws of Vulnerabilities 2.0", 2009.** https://cdn2.qualys.com/docs/mktg/laws-of-vulnerabilities-2.0.pdf. Read: yes. Half-life 29.5 days for critical flaws, unchanged since 2004; persistence "virtually unlimited".

**Tenable, "What Is the Lifespan of a Vulnerability?", 8 June 2020.** https://www.tenable.com/blog/what-is-the-lifespan-of-a-vulnerability. Read: yes. Median 40 days when fixed; 32% open after a year; about 26% never driven to zero (18% of exploitable ones).

**Epoch AI, open against closed models, 29 May 2026.** https://epoch.ai/data-insights/open-closed-eci-gap. Read: yes. Open weights lag by about four months since January 2026. (Six to seven months for cyber: search snippet only.)

**Toner, "Nonproliferation is the wrong approach to AI misuse", 5 April 2025.** https://helentoner.substack.com/p/nonproliferation-is-the-wrong-approach. Read: yes. Adaptation buffer defined; no duration claimed.

**Bernardi, Mukobi et al., "Societal Adaptation to Advanced AI", 2024.** https://arxiv.org/html/2405.10295. Read: yes. Avoid, defend, remedy; a three-step adaptation cycle; staged release gives "society more time to implement adaptations"; smoking took decades. No lag estimate.

**Kapoor, Bommasani et al., marginal risk framework, 2024.** https://arxiv.org/html/2403.07918. Read: yes. Six steps including existing defences and ease of defence; "the nature of this risk will evolve as model capabilities and societal defenses evolve". Risk as offence over existing defence, the gap model's premise.

**Narayanan and Kapoor, "AI as Normal Technology", 2025.** https://knightcolumbia.org/content/ai-as-normal-technology. Read: yes (first part). Diffusion "lags decades behind innovation"; electricity took nearly 40 years to show in productivity; defenders with AI tools often improve the balance.

**Sandbrink et al., "Differential technology development", 2022.** https://ea.greaterwrong.com/posts/J6QCmkQmuRaP7skje/differential-technology-development-preprint-on-the-concept. Read: summary post only. Affect the relative timing of technologies; feasible sometimes.

**Koh and Sanguanmoo, "Technology Speed Limits", arXiv 2606.01424, 2026.** https://arxiv.org/html/2606.01424. Read: yes. A cap on scale-up per unit of time, adapting to information, gives the best worst-case guarantee. In an extension a bad state turns good at a rate that falls with scale, so waiting buys mitigation.

**Duffey and Saull, learning hypothesis, 2008.** https://proceedings.cns-snc.ca/index.php/pcns/article/view/6042. Read: yes (PDF text, partly garbled). E* = e^(−3N*), towards a minimum rate.

**Barnett and Reig Torra, airline safety, 2024 (MIT News).** https://news.mit.edu/2024/study-flying-keeps-getting-safer-0807. Read: press summary only. Death risk per boarding from 1 in 350,000 (1968 to 1977) to 1 in 13.7 million (2018 to 2022); about 7% a year.

**Kopp and Matuszewski, "Rapid evolution of quantitative traits", 2014.** https://pmc.ncbi.nlm.nih.gov/articles/PMC3894905/. Read: yes (equations did not render). A population tracks a steadily moving optimum at a constant lag; above a critical rate of change it declines; rule of thumb 0.1 phenotypic standard deviations a generation. **Inference:** the cleanest borrowed case for a safe pace. The threshold arises because loss rises faster than linearly in the lag, which is γ > 1 again.

**Thierer, "The Pacing Problem", Mercatus, 2018.** https://www.mercatus.org/bridge/commentary/pacing-problem-and-future-technology-regulation. Read: yes. "Technology changes exponentially, but social, economic, and legal systems change incrementally" (Downes). No lag model.

**IFP, "How Should the US Prepare for Increasingly Automated AI R&D?", 6 August 2026.** https://ifp.org/preparing-for-ai-research-automation/. Read: yes (first part). Open and Chinese models about 8 months behind; says the risks of speed "are hard to evaluate with existing evidence".

**Opened, nothing quantitative on pace.** Bostrom, "Existential Risk Prevention as Global Priority" (https://existential-risk.com/concept; no state/step distinction by name); Ord, "The Precipice Revisited" (https://www.tobyord.com/writing/the-precipice-revisited; AI estimate of 1 in 10 a century not revised); Karnofsky, "Racing through a minefield" (https://www.cold-takes.com/racing-through-a-minefield-the-ai-deployment-problem/); Buterin, "My techno-optimism" (https://vitalik.eth.limo/general/2023/11/27/techno_optimism.html); Carlsmith, abstract only (https://arxiv.org/abs/2206.13353; about 5% by 2070, later above 10%). Read: yes for the first four.

## Sources I could not open

- Bostrom, Superintelligence ch. 14, and Ord, The Precipice ch. 7 (books).
- Bostrom, "The Vulnerable World Hypothesis" (https://nickbostrom.com/papers/vulnerable.pdf): PDF fetched, text not examined.
- Aschenbrenner (2020), original "Existential Risk and Growth" (GPI page 404); known only through the 2026 paper.
- Garfinkel and Dafoe, full paper (FHI host gone).
- Snyder-Beattie et al. (2019) (redirect to login); figure taken from Trammell and Aschenbrenner.
- Michaelis and Wirths (2020), DICE with rate-related damages (connection refused; search snippet only).
- Acemoglu and Lensman, "Regulating Transformative Technologies" (snippet only: optimal adoption is gradual).
- Marchant's pacing-problem book; Collingridge; Ogburn (not found online).
- FRI adversarial collaboration report and conditional-trees PDF (429 and 404).
- XPT main report PDF; LEAP wave 9 full report with scenario definitions.
- Metaculus: no question conditional on AGI date was found. Sentinel: not searched.
- Carlsmith's full report; Bostrom (2026) tables 3, 8 and 9 (images).
- No published figure from Kokotajlo or Greenblatt for risk by arrival year was found.

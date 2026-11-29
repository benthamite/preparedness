# Hazard-specific quantitative models of AI-driven risk

Literature review for the pace/level redesign, 29 November 2026. "read: yes" means I opened the page or PDF and saw the claim; "abstract" means only the abstract or landing page; "snippet" means a search result only. The fetch tool summarises pages, so quotations should be rechecked before print. Six PDFs (Powell, CSET, Lloyd's, the International AI Safety Report, the UBS brief on Caprettini and Voth, Trammell and Aschenbrenner) were read as extracted text. Lines marked *Inference* are mine, not the source's.

## Summary of recommendations

1. No published model has the four-figure shape (onset, peak, response half-time, never-answered share). Each family has a structure worth imitating, and they differ enough that one form for all hazards is not supported.
2. General form: Trammell and Aschenbrenner's hazard `δ = h(A) + f(A)·Ȧ^γ` is the proposal's level-plus-pace split, already analysed. Total risk over the road rises with speed only if γ > 1. Use it to discipline the steepness `k` and the "does total exposure rise or fall with lead time" question.
3. Biology: use a risk chain (capable actors × intent × technical success × operational success × spread), as in Righetti (GovAI) and FRI. Onset is already behind us. Never-answered share about 0.1 of the gap for the two mitigations FRI tested, more once out-of-scope actors are counted.
4. Cyber: use CSET's race model (exposure = exploit exists × patch not deployed). The binding figure is deployment time, not patch-writing time. AI speeds the build of defence by orders of magnitude and the rollout hardly at all, so split the half-time into build and rollout and apply the automation speed-up only to build.
5. Cyber shape: Garfinkel and Dafoe's "offensive-then-defensive scaling" is a published argument for a hump (onset, peak, decline). Lloyd's puts the catch-up for ordinary losses at 12 to 24 months.
6. Fraud needs a different structure: a loss level growing at a rate that depends on pace (FRI LEAP: about 14% a year under slow progress, 22% under rapid), with no visible peak. It is not an event probability with a defence half-time.
7. War needs a different structure: Powell's condition is a threshold on the shift in power per period, so pace risk with a positive safe pace. Replace the power-law `pace(L)` by the probability that the per-period shift exceeds an uncertain threshold. That is bounded, which also removes the explosion the review found.
8. Unrest: the one causal estimate (Caprettini and Voth) gives roughly a doubling of riot probability where labour-saving machines arrived, damped by outside jobs and poor relief. Labour adjustment is slow (China shock: effects still present a decade after the shock stopped). Treat as level risk with a half-time of ten years or more, not as pace risk.
9. Finance: central-bank sources are qualitative. Nothing calibrates onset, peak or half-time. Keep the existing rates and carry the shape from cyber (operational channel) and labour (credit channel).
10. Nobody publishes AI-conditional yearly probabilities by hazard and year. FRI LEAP's slow-versus-rapid pairs are the only explicit pace conditionals found; insurers' catastrophe models carry no AI trend term.

## Cross-cutting

**Trammell and Aschenbrenner, "Existential Risk and Growth" (version of 5 January 2026).** https://philiptrammell.com/static/Existential_Risk_and_Growth.pdf — read: yes (PDF text).
- "State risk": hazard depends on the technology level, `δ(A)`. "Transition risk": hazard depends also on the rate of change. Combined (their eq. 8): `δ(A, Ȧ) = h(A) + f(A)·Ȧ^γ`.
- With state risk only, "faster growth is always weakly safer": less time is spent at each level. Stagnation at a risky level makes cumulative risk certain.
- If γ ≤ 1, acceleration always lowers cumulative risk. If γ > 1 the risk-minimising speed is `Ȧ* = (h(A) / ((γ − 1)·f(A)))^(1/γ)`; at γ = 2 it sets state and transition hazards equal. Their cyclist analogy: stopping is not safe; slowing helps only if the hazard more than doubles when speed doubles.
- A policy-friction variant makes safety spending less effective when change is faster (`B_eff` falls in `Ȧ`), which is the nearest published analogue of a defence lag.
- *Inference.* The proposal's `k` is their γ. The paper has no defence that accumulates with calendar time; that is the proposal's addition, and it is what can make slow roads safer in total even at k ≤ 1. The risk per unit of progress is `h/Ȧ + f·Ȧ^(γ−1)`: the calculator should print this for each hazard so the level/pace trade is visible.

**FRI, LEAP wave 9, "Forecasting Major Risks from AI" (2026).** https://forecastingresearch.substack.com/p/forecasting-major-risks-from-ai — read: yes.
- Catastrophe (over 10% of people die within five years), median expert: slow progress 0.08% by 2030, 1% by 2050, 2% by 2100; rapid progress 1%, 5%, 10%.
- Cybercrime losses reported to the FBI (2025 base about $21bn): slow $25bn (2026), $35bn (2028), $46bn (2031); rapid $31bn, $50bn, $70bn.
- Major AI harm event (50 deaths or $100bn) by 2050: experts 62%. Most likely sources: AI errors in critical infrastructure and cyberattacks, then military systems.
- No "moderate" scenario; no yearly probabilities for bio, outage or war. (`ai-leadtime.md` already uses the 2100 and 2031 figures.)

**International AI Safety Report 2026.** https://arxiv.org/pdf/2602.21012 — read: yes (PDF text, sections 2.1 and 3).
- Offence-defence in cyber: "uncertainty about whether AI benefits attackers or defenders more". The lack of quality-assurance methods "makes it difficult for defenders to adopt them in critical sectors where reliability is essential, while attackers face no such constraints".
- "The best open-weight models lag approximately one year behind closed models" (Epoch index).
- No probabilities.

**UK AI Security Institute, Frontier AI Trends Report (December 2025).** https://www.aisi.gov.uk/frontier-ai-trends-report — read: yes.
- Cyber task length at 50% success doubles about every eight months; first expert-level cyber task completed in 2025.
- Biology: first model beat human experts at protocol troubleshooting in mid-2024; novices with frontier models had 4.7 times the odds of a feasible viral recovery protocol (CI 2.8 to 7.9).
- Safeguards: time to a universal jailbreak rose from 10 minutes to over 7 hours between two systems six months apart, but one was found for every system tested. Open-closed gap: four to eight months.
- *Inference.* The lag from frontier capability to unguarded availability is 0.3 to 1 year. Safeguard-based defence buys that long and no more. Sentinel's archive lists "An open model reaches 'Mythos' hacking level" on 5 October 2026, six months after Mythos (April 2026); title only, post not opened.

**Insurers.** Lloyd's systemic cyber scenario (2023), https://www.lloyds.com/insights/media-centre/press-releases/lloyds-systemic-risk-scenario-reveals-global-economy-exposed-to-3.5trn-from-major-cyber-attack — read: yes. Attack on a major payments system; five-year probabilities 3.32% (major), 0.50% (severe), 0.12% (extreme); losses $2.2trn to $16trn; no AI term. Munich Re, "Cyber insurance: risks and trends 2026", https://www.munichre.com/en/insights/cyber/cyber-insurance-risks-and-trends-2026.html — read: yes: agentic AI will "affect the frequency of attacks more than their severity in the near term"; no figures. CyberCube ("risk multiplier", April 2026) and Swiss Re — snippet only. *Inference.* Insurers treat AI as a frequency multiplier on existing scenarios; none publishes a trend term we could borrow.

**Sentinel.** https://blog.sentinel-team.org/archive — read: yes (titles). No follow-up to "Consider Cyberarmageddon" (19 November 2026) and no post with explicit probabilities since.

## Biology

**Righetti (GovAI, 2025), "Dual-Use AI Capabilities and the Risk of Bioterrorism".** https://www.governance.ai/research-paper/dual-use-ai-capabilities-and-the-risk-of-bioterrorism-converting-capability-evaluations-to-risk-assessments — read: yes (landing page; the PDF exceeds the fetch limit).
- Scenario: AI raises by 10 percentage points the share of STEM graduates able to synthesise an influenza-class pathogen and gives operational uplift. Yearly probability of a lone-actor epidemic rises from about 0.15% to 1.0%; about 12,000 extra expected deaths a year. "Risk can also be significantly lowered if mitigations are put in place."
- Structure (snippet, not read): six parameters, from the number of actors with resources and intent through technical and operational success to an attack. The executive-summary figures quoted in search results differ (0.1% to 0.6%), so versions vary.
- *Inference.* This is the model to imitate: yearly probability = N(capable) × P(intent) × P(technical) × P(operational) × P(spread). Capability moves N and P(technical); defences act on later links. A sevenfold multiplier at one capability step is close to FRI's fivefold.

**FRI, "Forecasting biosecurity risks from LLMs" (2025).** https://forecastingresearch.substack.com/p/forecasting-biosecurity-risks-from — read: yes. Already used in `ai-bio.md`; restated for the figures it informs. Baseline 0.3% a year (2028, median expert); 1.5% if AI matches top virologists on the test; 1.25% if AI lets half of non-experts synthesise influenza; 0.4% with anti-jailbreak measures and mandatory synthesis screening. Experts expected the capabilities between 2030 and 2040; one had already been met.
- *Inference.* Never-answered share for those two mitigations = (0.4 − 0.3)/(1.25 − 0.3) ≈ 0.11. Experts' timing error argues for onset at or before today. No later FRI biology wave found.

**Walsh (2024), "Towards risk analysis of the impact of AI on the deliberate biological threat landscape".** https://arxiv.org/html/2401.12755v3 — read: yes. Chain of five steps (ideation, acquisition, production, weaponisation, delivery); risk = P(all steps) × consequence. Notional run: P = 0.005 without AI, 0.017 with (from OpenAI's uplift-study distributions), consequence held at 100,000 deaths. Illustrative only.

**Sandbrink (2023).** https://arxiv.org/abs/2306.13952 — abstract. Language models widen the pool of capable actors; biological design tools raise the ceiling of harm. No numbers. *Inference.* Two onsets, not one: moderate pandemics follow the actor-count onset (early), severe ones the ceiling onset (later).

**RAND, Brent and McKelvey (December 2025).** https://www.rand.org/pubs/perspectives/PEA3853-1.html — read: yes (summary page). Three 2024 models "are already capable of guiding motivated users"; tacit knowledge is a weaker barrier than assumed. (Cited in `ai-bio.md`.)

**Anthropic, ASL-3 activation (22 May 2025).** https://www.anthropic.com/news/activating-asl3-protections — read: yes. Precautionary: could not rule out the threshold. Out of scope: nation-states (except non-novel attack chains), sophisticated insiders. Safeguards reduce but "do not eliminate" jailbreaks. *Inference.* An example of anticipation (defence fielded before the capability is confirmed) and of a stated residual.

**Snyder-Beattie, "The four pillars".** https://www.lesswrong.com/posts/WH8iz3uLCkzsrFmFR/the-four-pillars-a-hypothesis-for-countering-catastrophic — read: yes. Respirators for critical workers (30 million in the US, under $500m), building retrofits (guide by end-2027, $5–10m a year), early detection at 0.1% prevalence (under $100m a year): "in place by the end of 2027 for under $1 billion". Medical countermeasures left open. Existing shelters cover 0.2% of the world.
- *Inference.* A response time of about two years is the proponents' target, not an observed figure, and covers critical workers in one country. It supports a short build time and a long rollout.

No biology page was refused by the fetch tool; the only failures were size and DNS (CLTR).

## Cyber and critical infrastructure

**Lohn and Jackson (CSET, 2022), "Will AI Make Cyber Swords or Shields?"** https://cset.georgetown.edu/wp-content/uploads/CSET-Will-AI-Make-Cyber-Swords-or-Shields.pdf — read: yes (PDF text).
- Race model: probability a machine is exposed = exploit exists × patch not yet deployed, from fitted delay curves. Half of vulnerabilities have an exploit within 50 days. About 80% have a patch at disclosure; of the rest, 80% within two months. "After one hundred days, only about half of all machines are patched against half of all vulnerabilities."
- Fivefold faster patch adoption cuts peak exposure by about 25%. Removing the patch-writing delay cuts it by about 13%.
- Instant exploits with unchanged patching: exposure still 60% higher at day 100. Instant exploits and instant patches: 30% more systems exposed at day 100 than today, "because deploying the patches is still slow".
- Discovery follows a power law; if AI only speeds discovery it helps defence, if it sustains discovery (exponent below 1) it helps attack.
- *Inference.* The structure to imitate. It gives the answer to "does AI speed defence as much as offence": equal speed-up of the build stage leaves a net loss of about 30%, because rollout is not sped up.

**Garfinkel and Dafoe, "How does the offense-defense balance scale?"** https://www.governance.ai/research-paper/how-does-the-offense-defense-balance-scale — abstract. Contest-success models of invasion and of vulnerability exploitation: more investment favours the attacker when investment is low and the defender when it is high ("OD-scaling"). *Inference.* A published basis for a hump over the road, with the peak before full automation.

**SaferAI, Barrett et al. (December 2025).** https://arxiv.org/html/2512.08864 — read: yes (main text and part of appendix).
- Nine models. Expected yearly damage from actors × attempts per actor × P(success) × damage; P(success) = ∏ P(step | previous step, benchmark score), steps from MITRE ATT&CK; uplift elicited as a function of Cybench and BountyBench scores (Delphi, nine experts).
- State-of-the-art AI raises risk in seven of nine scenarios; saturated benchmarks raise it further. Defences were left out because "attackers are likely to be faster adopters than defenders". The authors advise against using their numbers for decisions.
- *Inference.* The only published mapping from capability level to hazard: the template for `off(c)`. It has no defence side, so it informs onset and peak only.

**Time to exploit and to patch.**
- Mandiant M-Trends 2026, https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026 and https://www.helpnetsecurity.com/2026/03/24/mandiant-m-trends-2026/ — read: yes. Mean time to exploit: 63 days (2018), −1 day (2024), about −7 days (2025). Exploits were 32% of initial access. Mandiant does not count 2025 as a year in which AI directly caused breaches. Intermediate years (44, 32, 5 days) — snippet.
- VulnCheck, first half of 2026, https://www.vulncheck.com/blog/state-of-exploitation-1h-2026 — read: yes. Share of exploited vulnerabilities exploited on or before publication: 28.93% (2025), 23.43% (H1 2026). Median publication-to-listing 80 days (120 in 2025). Of 1,061 AI-discovered vulnerabilities, 14 (1.3%) confirmed exploited. Glasswing: 23,019 findings, 1,611 on the disclosure ledger, 126 published.
- Verizon DBIR 2026 via Qualys, https://blog.qualys.com/vulnerabilities-threat-research/2026/05/19/inside-the-2026-verizon-dbir-what-one-billion-records-revealed-about-vulnerability-remediation — read: yes. Known-exploited vulnerabilities still open at day 28: 35% (27% in 2024); long tail never closed: 9%. Median full remediation 43 days, 26% fully remediated — snippet.
- Zero Day Clock, https://zerodayclock.com/ — read: yes. Counts only; "nothing fitted and nothing predicted".
- *Inference.* Lag from capability to event is zero or negative. Rollout half-time for ordinary IT is 1 to 3 months and is not improving. The 9% tail is a floor on the never-answered share for patchable systems. Early exploitation is not rising with the flood of AI-found bugs so far; the disclosure pipeline, not discovery, is the bottleneck (about 7% of Glasswing findings on the ledger).

**DARPA AIxCC final (August 2025).** https://www.darpa.mil/news/2025/aixcc-results — read: yes. 54 of 63 planted vulnerabilities found (86%; 37% a year earlier), 43 patched (68%; 25%), 18 real ones found, 45 minutes and $152 per task. *Inference.* Build-stage speed-up of two to three orders of magnitude against the CSET two-month figure; the improvement over one year suggests the build stage is near solved well before full automation.

**Lloyd's, "Generative AI: Transforming the cyber landscape" (2024).** https://assets.lloyds.com/media/439566f8-e042-4f98-83e5-b430d358f297/Lloyds_Futureset_GenAI_Transforming_the_cyber_landscape.pdf — read: yes (PDF text). Smaller losses "will grow over the next 12-24 months, followed by a plateauing as security and defensive technologies catch up". Catastrophes: frequency "will moderately increase", "more likely be gradual"; state-backed attacks: "the trend is clearly upwards".

**Anthropic, AI-orchestrated espionage (13 November 2025).** https://www.anthropic.com/news/disrupting-AI-espionage — read: yes. About thirty targets, a few successes, 80–90% of the work done by the model, four to six human decisions per campaign. *Inference.* Onset for cyber is before 2027.

**CNAS, "Tipping the Scales" (September 2025).** https://www.cnas.org/publications/reports/tipping-the-scales — read: yes (summary). AI has so far helped defenders; three things could reverse it: inference cost across a whole attack surface, full kill-chain automation, and attackers' tolerance of unreliability. No dates. **CSET, Lohn (2025)**, https://cset.georgetown.edu/publication/anticipating-ais-impact-on-the-cyber-offense-defense-balance/ — read: yes (summary): "no single answer". **Potter et al. (2025)**, https://arxiv.org/abs/2504.05408 — abstract: expert survey expects AI to "continue to benefit attackers over defenders, though the gap is expected to narrow over time". **Google DeepMind framework**, https://arxiv.org/abs/2503.11917 — abstract: over 12,000 real cases, seven attack-chain archetypes, bottleneck analysis; no figures in the abstract.

## Fraud

- **FBI IC3 2025**, via https://www.helpnetsecurity.com/2026/04/07/online-crime-financial-losses-fbi-report — read: yes. $20.877bn, up 26%; AI-related: over 22,000 complaints, $893m (4.3% of losses).
- **FTC**, https://www.ftc.gov/news-events/news/press-releases/2026/03/ftc-testifies-joint-economic-committee-agencys-efforts-combat-fraud — read: yes. $15.9bn in 2025 against over $12bn in 2024; no mention of AI.
- **UK Finance 2026**, https://www.ukfinance.org.uk/news-and-insight/press-release/fraud-report-2026-press-release — read: yes. £1.28bn (+4%); authorised push payment £576.4m (+19%); unauthorised £703.4m (−5%); £1.68bn of unauthorised fraud prevented; 61% of push-payment losses reimbursed.
- **Deloitte (2024)**, https://www.deloitte.com/us/en/insights/industry/financial-services/deepfake-banking-fraud-risk-on-the-rise.html — read: yes. $12.3bn (2023) to $40bn (2027), 32% a year; method: a gen-AI risk score per IC3 fraud type times a growth rate under three adoption scenarios. Exponential, not an S-curve.
- **FRI LEAP** (above): the only pace conditional.
- *Inference.* No S-curve model exists. LEAP implies growth of 14% a year under slow progress and 22% under rapid from the 2025 base ((46/21)^(1/6), (70/21)^(1/6)); the recent actual is 26%. UK banks stop about 70% of attempted unauthorised fraud (1.68/(1.68 + 0.70)), and fraud moved to the authorised channel where controls are weaker: defence displaces fraud rather than removing it. A residual of 0.3 or more is reasonable; a peak before automation is not supported.

## Finance, labour and unrest

- **Bank of England, Financial Stability in Focus (April 2025).** https://www.bankofengland.co.uk/financial-stability-in-focus/2025/april-2025 — read: yes (first third). Five channels: common model weaknesses in credit decisions, correlated trading, provider concentration, cyber, borrowers' business models. No probabilities; economy-wide change "over the coming decades".
- **FSB (November 2024).** https://www.fsb.org/2024/11/the-financial-stability-implications-of-artificial-intelligence/ — read: yes. Same vulnerabilities plus fraud and disinformation; "rapid adoption" with "limited data on AI usage". No numbers.
- **Danielsson and Uthemann.** https://arxiv.org/abs/2407.17048 — abstract. Game-theoretic: crises "become faster and more severe"; whether one happens depends on how well authorities engage with AI. *Inference.* A pace statement about the crisis, not about AI progress; no calibration.
- **Autor, Dorn and Hanson (2021).** https://www.nber.org/papers/w29401 — abstract. Import shock plateaued in 2010; adverse effects on employment and income persist "out to 2019"; "exit from work is a primary means of adjustment". *Inference.* Half-time for labour adjustment exceeds ten years; a freeze test would leave the damage in place, so this is level risk with slow response.
- **Caprettini and Voth, "Rage against the machines"** (UBS Center brief). https://www.ubscenter.uzh.ch/static/3a05605801a1845999fefdf3990876dd/UBSC_PB1802_RageAgainstTheMachines.pdf — read: yes (PDF text). Swing riots 1830–32, 3,000 riots. Riot probability 14% in parishes without threshing-machine advertisements, 26% with; machine-breaking 3% against 6.4%. Instruments: soil suitability for wheat, water power. Machines "did not spell trouble" near thriving urban labour markets; generous poor relief helped. (The VoxEU column gives 13% and 20% — snippet; CEPR returned 403.)
- **Anelli, Colantone and Stanig (PNAS 2021)** — snippet: 3.5-point gap in radical-right vote between the 25th and 75th percentiles of robot exposure.
- *Inference.* Unrest is a function of displacement level and the capacity to absorb it (outside jobs, transfers). A multiplier near 2 on the yearly unrest rate for exposed places is the only causal figure. The answer to the hazard is social insurance, whose response time is political; the adoption-to-riot lag was years (machines spread after 1815, riots 1830), so `lag` for unrest should be long.

## War and nuclear

**Powell (2006), "War as a Commitment Problem".** https://pages.ucsd.edu/~bslantchev/courses/pdf/powell-io2006.pdf — read: yes (PDF text).
- Condition (1): `δ·M1(t+1) − M1(t) > B − [M1(t) + M2(t)]`, with `M_j(t)` what side j can lock in by fighting at t, `B = 1/(1 − δ)` the value of the whole flow, δ the discount factor. "The inability to commit leads to inefficient outcomes when the per-period shift in the distribution of power is larger than the bargaining surplus."
- Preventive-war case: win probability rises from p to p + Δ; with d the share destroyed by fighting, war if `Δ(1 − d) > d` as δ → 1. The left side measures "the rate at which the distribution of power is shifting".
- *Inference.* A threshold in the shift per period: Δ > d/(1 − d). On a road of length L with total shift D, the per-year shift is D/L, so war pressure exists only when L < D(1 − d)/d: a safe pace that is positive and set by the cost of war. Nuclear arsenals make d large, hence the threshold high. "Period" is the time a declining power needs to verify and respond, not a calendar year.

**Qualifications.**
- Krainin (2017), https://www.cambridge.org/core/journals/political-science-research-and-methods/article/preventive-war-as-a-result-of-longterm-shifts-in-power/E197F5A29F0BE37F94F45DAB03C265D2 — abstract. War "can be caused by relatively slow, but persistent shifts", and "may do so only after some delay". *Inference.* The safe pace is not safe if the total shift is large; and the lag from capability to war can be long.
- Debs and Monteiro (2014), https://www.cambridge.org/core/journals/international-organization/article/known-unknowns-power-shifts-uncertainty-and-war/93860929449484112FDDC5F213C8BE16 — abstract. With transparent investment "peace prevails"; war comes when investment may be hidden and the rival may "strike preventively even without conclusive evidence". *Inference.* Verification is the defence; the never-answered share is the chance that AI capability stays unverifiable.
- Bell and Johnson (2015) — snippet: a rise in a state's expected future win probability raises the chance a rival attacks it. Effect size not seen.

**Burdette and Demelash (RAND), in the Bulletin (July 2025).** https://thebulletin.org/premium/2025/07/six-ways-ai-could-cause-the-next-big-war-and-why-it-probably-wont/ — read: yes. Six pathways. Preventive war needs an expected transformative shift, a lead hard to catch, and strikes that would slow the rival: "unlikely in combination". Risk rises when innovation is fast and leaders see a closing window, but fast diffusion makes a lasting lead less likely. Main worries: power shifts and distorted judgement. No probabilities. (The RAND page PEA4347-1 is a different paper, "AGI Rideout" — abstract only.)

**Davidson and Hadshar (Forethought), "The industrial explosion".** https://www.forethought.org/research/the-industrial-explosion — read: yes. Robot stock last doubled in 6 years; first doublings with AI-run industry "on the order of a few years", later about a year or less. *Inference.* Gives the size of the yearly shift D/L for Powell's condition: a leader's physical capacity could double yearly against a rival's slower growth.

**Geist and Lohn (RAND, 2018).** https://www.rand.org/pubs/perspectives/PE296.html — abstract. AI could undermine nuclear stability by 2040 through tracking and targeting and as a trusted adviser, even with modest progress; adversary perception matters. No numbers.

## Which source for which figure

| Figure | Biology | Cyber and outages | Fraud | Labour, unrest, finance | War |
|---|---|---|---|---|---|
| Onset | AISI (mid-2024), RAND 2025: before 2027 | Anthropic 2025, Mandiant: before 2027 | Now | No source; tie to displacement | Powell with Forethought: when yearly shift passes d/(1 − d) |
| Peak | FRI "half of non-experts" capability; Sandbrink for a later, second peak | SaferAI saturation; CNAS full kill-chain; Garfinkel–Dafoe hump | None before automation | None | None: threshold, not hump |
| Response half-time | Four pillars: about 2 years as a target | CSET and DBIR: 1–3 months rollout for IT; Lloyd's 1–2 years overall | UK Finance: displacement, not closure | Autor et al.: over 10 years | Not applicable |
| Never-answered share | FRI ≈ 0.11; ASL-3 exclusions push it up | DBIR 9% tail; CSET +30% with instant patches | UK Finance ≥ 0.3 | Unknown | Debs–Monteiro: unverifiable programmes |
| Capability-to-event lag | AISI open-weight gap 0.3–1 year | Mandiant: zero or negative | Zero | Caprettini–Voth: years | Krainin: delayed |
| Defence speed-up under automation | No evidence | AIxCC: build ×100 or more; rollout ×1 | No evidence | No evidence | Not applicable |
| Anticipation | ASL-3 precaution | Withheld releases; open-weight gap | None | None | Verification regimes |

*Inference on structure.* (1) Split the response time into build and rollout everywhere; only build shrinks with AI. (2) Make `pace(L)` a bounded probability of crossing a threshold. (3) Give fraud a growth rate, and war a threshold; keep the hump for biology and cyber. (4) The level/pace share λ is high for biology, cyber, fraud and labour (damage persists under a freeze), low for war (Powell's pressure ends when the shift ends).

## Sources I could not open or only partly read

- Righetti (GovAI) PDF: over the fetch size limit; landing page read. Parameter values not seen.
- CEPR/VoxEU (Caprettini and Voth column): 403. GPI page for Trammell and Aschenbrenner: 404 (author's PDF read instead). IMF pages: 429. CLTR "near-term impact of AI on biological misuse": DNS failure. PNAS via PubMed Central: browser check.
- Abstract only: Krainin; Debs and Monteiro; Garfinkel and Dafoe; Danielsson and Uthemann; Autor, Dorn and Hanson; Sandbrink; Potter et al.; DeepMind framework; Geist and Lohn; RAND PEA4347-1.
- Snippet only: Bell and Johnson; Burdette and Demelash's RAND report itself; CyberCube; Swiss Re; Verizon DBIR primary figures; Mandiant intermediate years; Anelli et al.; Bas and Coe.
- Not attempted: Metaculus (earlier files report 403), Good Judgment, Esvelt's "Delay, Detect, Defend", Frontier Model Forum, OpenAI Preparedness thresholds, SIPRI, the IMF Global Financial Stability Report chapters.
- A shell download of several PDFs was refused by the session's permission classifier; I did not retry it another way.

# Capability trajectories between now and a milestone: literature review

Compiled 29 November 2026. "Read: yes" means I opened the page or PDF and saw the claim. "Read: partial" means I opened the page but the claim came through a summary of a truncated or long page. "Read: no" means search snippet only. Lines marked *Inference* are mine, not the source's.

## Summary of recommendations

1. Keep "linear fraction of the road", where the road is log capability. Davidson, GATE and Korinek & Suh all use exactly this: tasks automated rise linearly in log effective compute, and log compute rises roughly linearly in time.
2. Korinek & Suh is the direct precedent for our interface: one date T, whole path. Copy their form with one curvature figure: `c(t) = 1 − (1 − τ)^β`, `τ = (t − S)/L`. β = 1 is the present proposal; β < 1 back-loads.
3. Do not stretch the whole path with lead time. Published central scenarios put the final phase (coding or 20% automation to full automation) at about 2 to 3 years whether the lead is 2, 5 or 20 years. Within a model, shorter timelines go with a somewhat shorter final phase, but far less than proportionally.
4. So: two segments. A final phase of G ≈ 3 years (range 1 to 10; the model's existing T = 3.5 fits), compressed only when L is shorter than about 4 years; the part before it stretches with L. Cost: no new parameter if G reuses T.
5. Let hazard onsets sit before the start of the road. Bio uplift to novices and autonomous cyber offence crossed the labs' own "High" thresholds in 2025 to 2026, before 2027 and years before any forecast of coding automation.
6. Order of thresholds the sources support: bio (known agents) and cyber first; persuasion and fraud around coding automation; strategic military advantage and novel bio agents near or after superintelligence, inside the final phase.
7. Progress since 2024 is accelerating in doublings per year (METR 196 → 131 → 89 days per doubling; UK AISI cyber 8 → 4.7 months). Linear c(t) is the middle case, not the conservative one.
8. A long lead contradicts today's measured pace unless the road is long or progress slows. Print this as a check; do not add a parameter.
9. Do not copy the machinery of Davidson, GATE or the AI Futures model (16 to 50+ parameters), nor the Aghion-Jones-Jones form (never reaches 100%).
10. The dissent is real: diffusion-based sources put physical automation decades after cognitive automation. A reader who believes that will enter a late date; the fixed final phase then matters little.

## 1. Functional forms

### Davidson, compute-centric takeoff (2023)
- URLs: https://www.alignmentforum.org/posts/Gc9FGtdXhK9sCSEYu/what-a-compute-centric-framework-says-about-ai-takeoff ; mirror https://ea.greaterwrong.com/posts/3vDarp6adLPBTux5g/ ; https://www.astralcodexten.com/p/davidson-on-takeoff-speeds
- Read: yes (summary post and Alexander's review; the Open Philanthropy report itself returned 403).
- "20%-AI" and "100%-AI" are AI that could readily automate that share of cognitive tasks. The effective FLOP gap between them: best guess 10,000× (4 orders of magnitude), range 1 to 8 or 9. Requirements for x% between 20 and 100 are interpolated between the two; AGI needs about 1e36 FLOP at 2020 algorithms.
- Time from 20%-AI to 100%-AI: ~10% under 3 months, ~25% under 1 year, ~50% under 3 years, ~80% under 10 years. With easier AGI (1e31): ~40% under 1 year, ~70% under 3, ~90% under 10. Section heading: "The easier AGI is to develop, the faster takeoff will be."
- 100% cognitive automation to superintelligence: "less than a year".
- The video summary of the model (https://www.lesswrong.com/posts/ykJ8Ku7tKeSCe9fFo/, read: yes) gives 20%-AI about 2040 and 100%-AI 2043.
- *Inference*: with compute growing at a constant number of orders of magnitude per year, share automated is linear in time across the gap. This is our c(t), from 20% rather than from 0. The gap in years is the FLOP gap divided by the growth rate, and the growth rate rises near the end as AI speeds up its own R&D.

### "Takeoff speeds update: crunch time" (johncrox, Feb 2025)
- URL: https://www.lesswrong.com/posts/jLEcddwp4RBTpPHHq/takeoff-speeds-update-crunch-time-1 . Read: yes.
- Davidson's model re-run with Epoch's input trends: full economic automation central 2028, mean 2030 (original 2040). The 20%-to-100% phase lasts 2 to 3 years against 4 in the original. Effective compute grows ~12× a year against ~2.5× assumed originally.
- *Inference*: the lead fell from about 17 years to about 5; the final phase fell from 4 years to 2.5. Close to a fixed final phase.

### Epoch GATE (2025)
- URLs: https://epoch.ai/gate ; https://arxiv.org/html/2503.04941v2 ; https://epoch.ai/gradient-updates/ai-and-explosive-growth-redux . Read: yes.
- Equation 13: share of tasks automated is piecewise log-linear in effective compute: flat at the initial share (about 10%) below `T/10^ΔFLOP`, rising linearly in log compute to 1 at T, then 1. Defaults: T = 1e36.5 (range 1e33 to 1e41, from Cotra 2020); FLOP gap fraction 0.55 (0.4 to 0.8), justified by "a decade involves 5 OOMs compute scaling".
- Growth exceeds 20% a year at about 30% of tasks automated. The authors call the default 2027 growth figure "extremely unlikely". No robotics or diffusion in the model.

### Korinek & Suh, "Scenarios for the Transition to AGI" (2024)
- URL: https://arxiv.org/abs/2403.12107 . Read: yes (PDF, section 3.1).
- The automation index grows exponentially: `I = I0 e^(gt)`. Three task-complexity distributions:
  - Unbounded (business as usual): Pareto, `Φ(i) = 1 − e^(−λ log i)`. The unautomated share declines at rate λg and never reaches zero.
  - Bounded (AGI): `Φ(i) = 1 − (1 − log i / log I_max)^β`, β = 1, with `I_max = I0 e^(gT)` so that all tasks are automated after T years. T = 20 (baseline), T = 5 (aggressive).
  - Mixed: weight ω on bounded, 1 − ω on Pareto: a burst of automation leaving a permanent tail.
- With β = 1 the automated share is linear in time and hits 1 at T: the proposal's c(t), from an entered date. β is the single shape figure. The mixed form is the cheapest way to express "the last tasks take much longer".

### Aghion, Jones & Jones (2019); Jones & Tonetti (Nov 2026)
- URLs: https://web.stanford.edu/~chadj/AJJ-AIandGrowth.pdf ; https://web.stanford.edu/~chadj/JonesTonetti_Automation.pdf . Read: yes (PDFs).
- AJJ: `β̇ = θ(1 − β)`: "a constant fraction … of the tasks that have not yet been automated become automated each period." Exponential approach; 100% is never reached.
- Jones & Tonetti: the measured US automation rate is about 2% of labour costs a year (1.84% private business). Growth accelerates but "the explosion is slow due to weak links": infinite income around 2150 on historical patterns, around 2050 under "Moore's Law everywhere". "The explosion unfolds fully only when the last weak links are automated away."

### Time horizons: METR, AI 2027, AI Futures model
- METR (https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/ ; https://metr.org/blog/2026-1-29-time-horizon-1-1/ ; https://metr.org/time-horizons/). Read: yes. Form: `H(t) = H0 × 2^((t − t0)/D)`. D = 196 days over 2019 to 2025; 131 days [107, 161] for post-2023 models; 89 days for post-2024 (suite 1.1). Opus 4.5: 320 minutes. Page last updated September 2026: "we haven't seen any evidence of the exponential growth in time horizon slowing down"; measurements above 16 hours are unreliable on the current suite.
- AI 2027 timelines forecast (https://ai-2027.com/research/timelines-forecast). Read: yes. Starting doubling time 4.5 months [2.5, 9]. Three shapes: exponential (probability 0.45 to 0.5), superexponential, "each successive doubling takes 10% less time" (0.4 to 0.45), subexponential, 10% more (0.1). Horizon required for a superhuman coder: 1.5 months (Nikola) to 10 years (Eli) of work.
- AI Futures model, Dec 2025 (https://blog.aifutures.org/p/ai-futures-model-dec-2025-update ; https://www.lesswrong.com/posts/YABG5JmztGGPwNFq2/). Read: yes for the post; the interactive site did not render. Three stages: coding automated (AC), research taste automated (SAR), intelligence explosion (to TED-AI and ASI). Model median for the coding milestone moved from 2027 to December 2031; Lifland's all-things-considered median is mid-2032 (10th to 90th percentile: 2027.5 to 2085).
- *Inference*: "a fixed number of doublings spread over L" is the exponential case with D = L/N. The 10%-shrink form in closed form: n doublings take `D0 (1 − q^n)/(1 − q)`, so `c(t) = ln(1 − τ(1 − q^N)) / (N ln q)`, q = 0.9. It needs N and q: two figures where Korinek & Suh's β needs one.
- *Inference, consistency check*: at today's D ≈ 0.25 to 0.36 years and N ≈ 10 to 17 doublings to coding automation, the trend arrives in roughly 3 to 6 years. A linear road with L = 20 implies a pace four or five times slower than measured today. A late date therefore means a slowdown or a longer road, and the single date cannot tell which.

### Forethought: software intelligence explosion
- URLs: https://www.forethought.org/research/how-quick-and-big-would-a-software-intelligence-explosion-be ; https://www.forethought.org/research/will-ai-r-and-d-automation-cause-a-software-intelligence-explosion ; https://www.forethought.org/research/three-types-of-intelligence-explosion ; https://www.forethought.org/research/preparing-for-the-intelligence-explosion . Read: yes (long pages, first 100,000 characters).
- After AI R&D is fully automated: ~60% chance of compressing more than 3 years of AI progress into 1 year, ~20% for more than 10 years. Each software doubling takes `2^(p(1/r − 1))` times the previous one; r median 1.2 (0.4 to 3.6), p 0.3, initial speed-up 8× (2 to 32).
- Before that point: "AI progress will likely speed up as we approach ASARA."
- Three loops in order of lag: software (months), chip technology, chip production (years).
- "A century's worth of technological progress in a decade seems likely."
- Bearing on shape: back-loaded. The pace over the last stretch is several times the pace before it.

### Other
- Cotra's biological anchors (https://www.cold-takes.com/forecasting-transformative-ai-the-biological-anchors-method-in-a-nutshell/). Read: yes. A milestone date only (~50% by 2055 in the original); no intermediate capability path. Davidson and GATE are its path extensions.
- Epoch Direct Approach (https://epoch.ai/blog/direct-approach-interactive-model). Read: yes. Median 2029; milestone only.
- Erdil & Besiroglu (https://arxiv.org/abs/2309.11690). Read: yes (PDF). No path form. Constraints would still permit explosive growth "if the transition to full automation took 20 years or less"; "delays on the order of 30-40 years seem like the slowest that takeoff could end up being."
- Trammell & Korinek survey (https://philiptrammell.com/static/economic_growth_under_transformative_ai.pdf). Read: yes (PDF, searched). No functional form for the automation path.
- Epoch, "Challenges in predicting AI automation" (https://epoch.ai/publications/challenges-in-predicting-ai-automation). Read: yes. Task-exposure measures barely agree (one explains 8% of another's variance); no method yet says when a given task is automated.

## 2. Stretch the whole path, or a fixed final phase?

What the sources say:
- Davidson: easier AGI means both earlier AGI and faster takeoff (above). Positive link, weak: 5 orders of magnitude easier moves "under 3 years" from ~50% to ~70%.
- AI Futures model post: "Faster takeoffs are also correlated in our model with shorter timelines." Kokotajlo questions it there: longer timelines accumulate compute, which could make takeoff faster.
- Lifland (AXRP 50, Aug 2026, https://axrp.net/episode/2026/08/03/episode-50-eli-lifland-ai-2027.html, read: partial): takeoff speed is "quite correlated in our view with the time between now and full coding automation", because both depend on how much capability each unit of input buys.

Sizes of the gap:
- AI 2027 takeoff forecast (https://ai-2027.com/research/takeoff-forecast, read: yes): superhuman coder to superintelligence about 1 year (SC March 2027; SAR +0.3 years; SIAR +0.3; ASI April 2028). R&D multipliers 5×, 25×, 250×, 2,000×.
- AI 2027 scenario (https://ai-2027.com/race, read: yes): a million robots a month by end of 2028; "Humans realize that they are obsolete" in 2029. About 2 years from superhuman coder to physical automation.
- Lifland, Dec 2025: coding automation to superintelligence in under 1 year, 30%; under 3 years, 60%.
- SAR to TED-AI: 4 to 13 months across the project's forecasters (https://www.lesswrong.com/posts/8wEAJtLRA3YtaQDxj/, read: yes).
- Kokotajlo (https://80000hours.org/podcast/episodes/daniel-kokotajlo-ai-2027-updates-china-robot-economy/, read: partial): industrial conversion "maybe like five times faster" than wartime mobilisation; "it takes a whole year in AI 2027".
- Forethought, industrial explosion (https://www.forethought.org/research/the-industrial-explosion, read: yes): starts after the intelligence explosion and is slower at first; first robot doubling time about a year; once humanoid robots are perfected "it will take years before we produce millions."
- Cotra against Lee (Asterisk, April 2026, https://asteriskmag.com/issues/14/how-long-until-ai-doesn-t-need-humans, read: yes): self-sufficient AI "more likely than not within 10 years" (Cotra); median 50 years, under 10% within 20 (Lee).
- AI Impacts 2023 survey (https://wiki.aiimpacts.org/ai_timelines/predictions_of_human-level_ai_timelines/ai_timeline_surveys/2023_expert_survey_on_progress_in_ai, read: yes): 50% for human-level machine intelligence by 2047, for full automation of labour by 2116. A 69-year gap (my subtraction), partly a framing effect.
- Anthropic, "What work can robots do" (Sept 2026, https://www.anthropic.com/research/what-work-can-robots-do, read: yes): robots are cost-competitive for 0.3% of job tasks; at the historical 3% yearly price decline, half of physical work is not reached until 2085; in the fast scenario, 2050.
- Forecasting Research Institute panel, wave 8 (June 2026, https://forecastingresearch.substack.com/p/leap-wave-8-ai-timelines, read: yes): 8-hour METR tasks by 2030; AGI (non-physical only) conditional median 2050.
- Erdil (https://epochai.substack.com/p/the-case-for-multi-decade-ai-timelines, read: yes): ~20 years to full automation of remote work. Narayanan & Kapoor (https://knightcolumbia.org/content/ai-as-normal-technology, read: partial): "Diffusion occurs over decades, not years."

*Inference*:
- Across the compute-and-feedback sources the final phase is 1 to 3 years centrally, at leads of 2 years (AI 2027), 5 (crunch-time update) and 17 to 20 (Davidson 2023). The lead varies tenfold, the final phase by less than twofold. Proportional stretching is not supported. A fixed final phase with a mild link to lead is.
- Those sources mostly stop at cognitive automation or assume superintelligence directs the physical build-out. Physical automation adds about a year (AI 2027) to "years" (Forethought), governed by calendar-time manufacturing.
- The diffusion school puts the gap at decades whatever the capability path. A reader holding that view enters a late date, so the choice of G matters mainly for near dates, where the fast-takeoff sources apply.
- For the model: G ≈ 3 years (1 to 10) from broad cognitive automation to the entered date; when L < about 4, G = 0.7 L.

## 3. Where hazard-relevant capabilities fall

- OpenAI Preparedness Framework v2 (https://cdn.openai.com/pdf/18a02b5d-6b67-4cec-ab64-68cdfbddebcd/preparedness-framework-v2.pdf, read: yes). Bio High: meaningful help to novices creating known threats; Critical: an expert enabled to develop a novel agent, or the full synthesis cycle without human intervention. Cyber High: automating end-to-end operations against reasonably hardened targets, or automating discovery and exploitation of operationally relevant vulnerabilities; Critical: functional zero-days of all severities in many hardened critical systems without human intervention. Self-improvement Critical: fully automated AI R&D.
- Cyber, observed:
  - Anthropic Mythos Preview, 7 April 2026 (https://www.anthropic.com/glasswing, read: yes): thousands of high-severity vulnerabilities in every major operating system and browser, many exploited "entirely autonomously". "The work of defending the world's cyber infrastructure might take years."
  - OpenAI, 7 August 2026 (https://openai.com/index/responding-next-frontier-critical-cyber-capabilities, read: yes): for its Astra model it "cannot rule out critical cyber capabilities"; earlier models were assessed at High.
  - UK AISI (https://www.aisi.gov.uk/frontier-ai-trends-report ; https://www.aisi.gov.uk/blog/how-fast-is-autonomous-ai-cyber-capability-advancing, 13 May 2026; read: yes): cyber task-length doubling 8 months (Nov 2025 estimate), 4.7 months (Feb 2026), exceeded since. Mythos solved a 32-step corporate network attack in 6 of 10 attempts. Ranges are small and undefended. Open-weight models trail by 4 to 8 months.
- Bio, observed:
  - Anthropic turned on ASL-3 protections on 22 May 2025 as a precaution, unable to rule out the CBRN threshold (https://www.anthropic.com/news/activating-asl3-protections, read: yes).
  - AISI: models beat PhD experts on lab troubleshooting from mid-2024; novices with models had 4.7× the odds of writing a feasible viral recovery protocol.
  - Not opened: reports that OpenAI's mid-2026 models were rated High for bio, and that a virology test was matched in April 2025 where experts had expected 2030.
- AI 2027's ordering (https://ai-2027.com/, read: yes), relative to its superhuman coder (SC, March 2027): "a little worse than the best human hackers" at SC − 1 month; bioweapon instructions for amateurs at SC + 4 months; persuasion flagged at SC + 7 months; decisive military advantage discussed from SC + 5 months and realised after superintelligence (2028). In reality cyber and bio arrived 1 to 2 years ahead of that ordering, while the project's own coding milestone slipped to about 2031.
- Jaggedness:
  - METR across domains (https://metr.org/blog/2025-07-14-how-does-time-horizon-vary-across-domains/, read: yes): visual computer use horizons are 40 to 100× shorter, "~2 years behind"; self-driving doubles every ~20 months against 2 to 6 months for software and maths.
  - Epoch (https://epoch.ai/blog/have-ai-capabilities-accelerated, read: yes): acceleration since 2024 on three of four metrics, concentrated in coding and maths.
  - Anthropic (https://www.anthropic.com/institute/measuring-pace-of-ai-development, read: yes): Claude "leads" 26% of Anthropic's R&D tasks in August 2026, from under 1% in February.
- Pace elasticity (Forecasting Research Institute, June 2026, https://forecastingresearch.substack.com/p/forecasting-major-risks-from-ai, read: yes): median expert, AI catastrophe by 2030: 0.08% under slow progress, 1% under rapid. Reported cybercrime losses in 2031: $46bn against $70bn.

*Inference*, on a road from 2027 (c = 0) to full automation (c = 1), final phase starting near c ≈ 0.5 to 0.7:
- Cyber offence: onset below 0 (crossed 2026); peak early, c ≈ 0.1 to 0.3 (defended targets at scale, diffusion to open weights within a year).
- Bio, known agents: onset below 0; peak limited by wet-lab execution, not model knowledge. Novel agents: around the start of the final phase.
- Persuasion and fraud: onset near 0, peak around coding automation.
- Strategic military advantage: inside the final phase, c ≈ 0.7 to 1 and after.
- The hazards we model are almost all ahead of general automation. The level part is therefore mostly "already arrived, defence catching up", which makes the defence clock, not the road, the main driver for cyber and bio.

## 4. What to copy, and the cost

| Change                                                                                     | Source                                                         | New figures               |
|--------------------------------------------------------------------------------------------|----------------------------------------------------------------|---------------------------|
| Keep c linear in log capability; cite Korinek & Suh's T-year form as precedent             | Korinek & Suh; Davidson; GATE                                  | 0                         |
| Shape `c = 1 − (1 − τ)^β`, β = 1 central, range 0.6 to 1.2, one draw shared by all hazards | Korinek & Suh's β; Forethought and AI Futures for back-loading | 1 global                  |
| Final phase G ≈ 3 years fixed, compressed for short leads; the earlier part stretches      | Davidson, crunch-time update, AI 2027                          | 0 if G = T                |
| Allow negative onsets, or start the road in 2024                                           | Labs' threshold decisions, AISI                                | 0                         |
| Printed check: implied pace against METR's measured pace                                   | METR                                                           | 0                         |
| Optional permanent tail ω (mixed form) for "the last tasks take decades"                   | Korinek & Suh; Jones & Tonetti                                 | 1 global; skip by default |

Not worth copying: Davidson's full model, GATE and the AI Futures model need a milestone in compute or time-horizon units, not a date, and 16 to 50+ parameters. Aghion-Jones-Jones's exponential approach has no date of full automation.

Open tension: recommendation 3 (fixed final phase) makes long roads back-loaded, while the consistency check says the measured pace today is already fast. Both hold only if long-lead worlds contain a stall in the middle. The single date cannot place the stall. The two-segment form puts it before the final phase, which is the reading most sources with long timelines give (compute growth slowing around 2029 to 2030, a long tail of harder tasks).

## Sources I could not open

- Davidson's full report: https://www.openphilanthropy.org/research/what-a-compute-centric-framework-says-about-takeoff-speeds/ (redirects to coefficientgiving.org, 403). Claims taken from the author's summary post.
- https://takeoffspeeds.com/ and https://www.aifuturesmodel.com/ : interactive pages; no outputs rendered. No median durations between the AI Futures milestones were verified.
- GATE's year-by-year default path (playground only).
- NBER page for Korinek & Suh showed the abstract only; the arXiv PDF was read instead.
- DeepMind Frontier Safety Framework: blog page opened, no threshold definitions on it; the technical report was not opened.
- Anthropic RSP PDF (v3.4) and the Mythos Preview system card: not opened; only the policy's changelog page and the Glasswing page.
- OpenAI system cards for GPT-5.3-Codex, GPT-5.4 and GPT-5.6 (cyber and bio "High" ratings): search snippets only.
- Forecasting Research Institute's virology result (matched April 2025; experts expected 2030): snippet only.
- Epoch Capabilities Index breakpoint (April 2024, about 8 to 15 points a year): snippet only; the related "Have AI capabilities accelerated?" post was read.
- "METR time horizons: now 10×/year" (https://www.lesswrong.com/posts/EYb2K9acKfyG2bome/) was read (2024 to 2025 models double every ~3.5 months; the author expects a slowdown in 2026 to 2027), but it is commentary, not METR.
- Nordhaus, "Are we approaching an economic singularity?": not opened.
- AXRP 50 and the 80,000 Hours Kokotajlo episode: first 100,000 characters only.

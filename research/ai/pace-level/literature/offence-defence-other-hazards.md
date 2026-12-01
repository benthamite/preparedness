# AI's effect on hazards that are not attacker-versus-defender contests

Literature review for the pace/level redesign, 29 November 2026. About 36 pages opened and 45 searches run. It extends `hazard-models.md`, `ai-economy.md` and `ai-war.md` and does not repeat their sources.

Reading status on every source: **yes** (page or PDF opened and the claim seen), **partial** (part of the document), **abstract** (abstract or landing page only), **no** (search-result snippet only; not verified). The fetch tool summarises pages, so quotations need rechecking before print. Lines marked *Inference* are mine.

## Summary table

Sizes are multipliers at the point of top-expert AI on a central road, before superintelligence, given as low / middle / high. "Raise" and "help" are the two curves the model needs. P = acts on the yearly probability of the event; H = acts on the harm given the event. Tags: **data** (a published measurement), **derived** (my arithmetic on published figures), **guess**.

| Hazard                     | Net direction                         | Acts on                                          | Timing on the road                                                                           | Transition or lasting                                                                     | Raise                           | Help                        |
|----------------------------|---------------------------------------|--------------------------------------------------|----------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------|---------------------------------|-----------------------------|
| bankingCrisis              | raises                                | P                                                | boom-and-bust now; agent-driven runs with agent rollout; credit losses with broad automation | about 70% transition                                                                      | ×1.2 / 2 / 5 guess              | ×0.95 / 0.85 / 0.7 guess    |
| supplyShock (non-cyber)    | mixed, small                          | P                                                | forecasting now; common-mode risk with AI-run logistics; physical gains late                 | raise half transition (strikes, trade conflict), half lasting (common mode); help lasting | ×1.0 / 1.15 / 1.5 guess         | ×1.0 / 0.9 / 0.75 guess     |
| civilUnrest                | raises                                | P                                                | broad cognitive automation, then a lag of years                                              | transition with a long half-time (10 years or more)                                       | ×1.0 / 1.7 / 3 derived          | ×1.0 / 0.95 / 0.8 guess     |
| greatPowerWar              | mixed early, raises in the last phase | P                                                | drone defence now; power shift in the last phase                                             | about 80% transition                                                                      | ×1.0 / 2 / 5 guess              | ×1.0 / 0.85 / 0.6 guess     |
| nuclearNear, nuclearFar    | raises                                | P                                                | accident and automation-bias risk now; counterforce fear needs physical build-out, late      | accident part transition; counterforce part lasting if it arrives                         | ×1.0 / 1.8 / 5 guess            | ×1.0 / 0.9 / 0.7 guess      |
| hurricane                  | lowers                                | H                                                | already present                                                                              | lasting                                                                                   | none                            | ×0.95 / 0.88 / 0.75 derived |
| severeStorm                | lowers                                | H                                                | already present, demonstration stage                                                         | lasting                                                                                   | none                            | ×0.97 / 0.92 / 0.85 guess   |
| winterStorm                | mixed                                 | raise on P (utility failure); help on H          | load growth now to 2030; forecasting now                                                     | raise is transition (pace of load growth); help lasting                                   | ×1.0 / 1.2 / 2 guess            | ×0.98 / 0.95 / 0.85 guess   |
| heatWave                   | mixed                                 | raise on H (grid failure during heat); help on H | now                                                                                          | raise transition; help lasting                                                            | ×1.0 / 1.05 / 1.3 guess         | ×0.99 / 0.95 / 0.85 derived |
| flood                      | lowers                                | H                                                | already present; rich countries gain less                                                    | lasting                                                                                   | none                            | ×0.97 / 0.88 / 0.7 derived  |
| wildfire                   | lowers                                | P (fire reaches the area) and H                  | cameras now; satellites 2026 to 2030; suppression needs robots, late                         | lasting                                                                                   | none                            | P ×0.97 / 0.9 / 0.7 guess   |
| earthquake                 | lowers slightly                       | H only                                           | alerts now; retrofits need physical build-out                                                | lasting                                                                                   | none                            | ×1.0 / 0.95 / 0.85 guess    |
| localOutage                | raises now, lowers late               | P                                                | data-centre load now to about 2030; maintenance gains mid; line work needs robots            | raise is transition; help lasting                                                         | ×1.0 / 1.15 / 1.6 derived, weak | ×1.0 / 0.9 / 0.75 guess     |
| gridLong (non-cyber)       | about neutral                         | P and H                                          | late                                                                                         | —                                                                                         | ×1.0 / 1.05 / 1.2 guess         | ×1.0 / 0.95 / 0.8 guess     |
| waterSystemFailure         | about neutral                         | P                                                | now, local                                                                                   | raise transition, help lasting                                                            | ×1.0 / 1.05 / 1.2 guess         | ×1.0 / 0.95 / 0.85 guess    |
| pandemicModerate (natural) | lowers                                | H mainly; P slightly                             | design now; trials and manufacturing bind until broad automation and build-out               | lasting                                                                                   | none found                      | H ×0.9 / 0.7 / 0.4 derived  |
| seasonalIllness            | lowers slightly                       | P                                                | now to mid                                                                                   | lasting                                                                                   | none                            | ×1.0 / 0.95 / 0.8 guess     |
| houseFire                  | about neutral                         | H                                                | —                                                                                            | —                                                                                         | none                            | ×1.0 / 0.97 / 0.9 guess     |
| coIncident                 | no evidence                           | —                                                | —                                                                                            | —                                                                                         | none                            | ×1.0 / 1.0 / 0.95 guess     |
| homeMedicalEmergency       | lowers                                | H                                                | now; larger with broad automation; adoption binds                                            | lasting                                                                                   | none                            | ×1.0 / 0.93 / 0.8 guess     |
| violentCrime               | about neutral                         | P                                                | —                                                                                            | —                                                                                         | ×1.0 / 1.0 / 1.1 guess          | ×1.0 / 0.97 / 0.9 guess     |

## Four findings that cut across the hazards

1. **For natural hazards AI changes the harm, not the chance.** Nothing found suggests AI alters how often storms, earthquakes or floods happen before superintelligence. The help curve belongs on harm for hurricanes, storms, heat, floods and earthquakes, and on probability only for wildfire, outages, water, seasonal illness and crime. Applying one help curve to probability for all hazards would be wrong for the first group.
2. **The help is real but small, and the last mile binds.** Where an AI tool was tested on outcomes, the gain was much smaller than the gain in the tool's skill: a dispatcher trial with a better-than-human model found no significant improvement; the first Bihar flood-alert pilot found no effect until volunteers carried the alerts; US heat alerts show no mortality effect. *Inference.* This is the same result the synthesis found for cyber defence ("rollout binds, not invention"). Help curves should lag capability by years and are lasting, not transition.
3. **The only risk-raising channel for natural hazards is the build-out itself.** Data-centre load is the one way found in which AI raises the chance of outages, and through them the harm of heat waves and cold waves. It scales with the pace of build-out, so it is transition risk in the model's sense.
4. **One channel fails the freeze test in reverse.** The AI investment boom is financed with debt. If progress stalls, the repricing comes. This risk rises when the road stops, so it is neither state nor transition risk as defined. *Inference.* It needs its own term, or a note that the banking curve does not fall under a freeze.

## A. Economic and social hazards

### Banking crisis

**Raises.**
- Barr (Federal Reserve), "Some Potential Financial Stability Implications of Artificial Intelligence", 16 November 2026. https://www.federalreserve.gov/newsevents/speech/barr20261116a.htm — read: yes. On-balance-sheet debt of the seven largest AI firms "expected to exceed $800 billion before year's end"; off-balance-sheet obligations above $3 trillion before discounting. On deposits: "AI agents could instantaneously detect yield differentials or stability signals", "accelerating runs that unfold in minutes". Shared model flaws and herding in trading. Banks' capital a "bulwark against spillovers". All conditional ("may", "could"); no such run has happened.
- Koont, Santos and Zingales, "Destabilizing Digital 'Bank Walks'", NBER 32601 (revised August 2025). https://www.nber.org/papers/w32601 — read: abstract. Deposit outflows and rate pass-through are larger at banks with mobile apps when rates rise; digitalisation undermines stability. An earlier version's figure of 18% larger county-level outflows — read: no.
- Cookson et al., "Social Media as a Bank Run Catalyst". https://papers.ssrn.com/abstract=4422754 — read: no (403; snippet). Banks with high Twitter exposure lost 4.3 percentage points more market value in the SVB run.
- ECB Working Paper 3225, "Ex Machina" (Anand, Kazinnik, Leonello, Panetti). https://www.ecb.europa.eu/pub/pdf/scpwps/ecb.wp3225~52d8adae99.en.pdf — read: partial (abstract, summary, introduction). In a fund-redemption game, reinforcement-learning agents "redeem excessively because of a learning bias" even with strong fundamentals; LLM agents "fail to coordinate because they hold different beliefs". Both produce fragility. Authors say the result carries to bank runs and currency attacks.
- IMF, GFSR October 2024, chapter 3 summary. https://www.imf.org/-/media/files/publications/gfsr/2024/october/english/ch3sum.pdf.md — read: yes (summary only). Markets could move faster and be more volatile under stress if models react alike or shut down together; activity shifts to non-banks; reliance on a few providers.
- FSB, October 2025 monitoring report — read: no. Use of generative AI for critical functions "apparently limited" so far.

**Lowers.**
- Hansen and Lee (Federal Reserve FEDS, September 2025), "Taming the Animal Spirits". https://www.federalreserve.gov/econres/feds/financial-stability-implications-of-generative-ai-taming-the-animal-spirits.htm — read: abstract. LLM agents "make more rational decisions than humans, relying predominantly on private information over market trends"; AI advice "could therefore potentially lead to fewer asset price bubbles".
- IMF chapter 3 (above): AI may lower risk through better risk management, deeper liquidity and better monitoring.
- Supervision: ECB "Cassandra" claims 85% accuracy in predicting bank distress two months ahead from news — read: no (a slide). No independent evaluation of any supervisory AI was found.

**Answers.** (1) Raises, on probability. (2) The boom-and-bust channel is present now; agent-driven runs arrive as agents get account access, which Barr says banks already see; credit losses from displacement come with broad automation. (3) Mostly transition: unadapted liquidity rules, a credit boom, and borrowers whose business models break. The faster run is lasting until rules change. (4) No number exists. `ai-economy.md` used ×1.5 now and ×5 in transition; I keep that range as the high end and put the middle at ×2. Guess. (5) Against: the one experiment with LLM agents found less herding than in people; SVB lost a quarter of its deposits in a day with no AI, and insured depositors lost nothing; the IMF's AI-correction stress leaves banks "adequately capitalized" (from `ai-economy.md`). For a deposit freeze to reach a household in an advanced economy, deposit insurance must fail as well. In Buenos Aires the macro cycle swamps any AI effect.

### Supply shocks

- Evidence is vendor material. Stock-out reductions of 30% (Turing), 31% (TrueCommerce), and McKinsey's "20% to 50%" lower forecast error — read: no. None independently verified.
- A McKinsey survey reported that the share of firms relying on bigger inventories fell from 60% in 2022 to 34% — read: no. *Inference.* If AI forecasting lets firms run leaner, routine stock-outs fall and the buffer against a common shock shrinks.
- No paper was found that tests whether AI adoption lowers inventories or raises correlated failure.
- Automation was a central issue in the 2024 US East Coast port strike (recalled, not opened).

**Answers.** (1) Mixed: fewer ordinary stock-outs, a fatter tail from shared software and from strikes or trade conflict. On probability. (2) Forecasting is present; AI-run logistics come with agent rollout; warehouses and transport need robots, late. (3) Strikes and trade conflict are transition; common-mode failure is lasting. (4) Guess only: net within ±15%. (5) Against the "mixed" reading: after 2020 firms rebuilt buffers and regulators now watch concentration, so the tail may not fatten.

### Civil unrest

- IMF, Barrett and Chen, "The economics of social unrest" (2021). https://www.imf.org/external/pubs/ft/fandd/2021/08/economics-of-social-unrest-imf-barrett-chen.htm — read: yes. Chance of an unrest event in a country-month: 1% on average; it "quadruples" after an event in the previous six months and doubles if a neighbour had one. Past unrest is "about 10 times as informative as the most revealing economic or social factors". Food and fuel prices matter most among economic factors. Unemployment is not discussed.
- 2026 labour data: Fairlie and Wu (NBER 35796) find no significant rise in recent-graduate unemployment in summer 2026; Vanguard and EPI attribute young workers' trouble to other causes — read: no. This adds to the mixed picture in `ai-economy.md`.
- 2026 opinion: 70% (Quinnipiac) and 71% (Pew) expect AI to cut jobs; 65% would oppose a local data centre (UMass), 72% (ABC/Post/Ipsos); over 530 counties and towns have restricted data centres (Heatmap, via TechRadar) — read: no.
- Policy response: GovAI, "How Congress Is Approaching AI's Labor Market Impacts". https://www.governance.ai/research-paper/how-congress-is-approaching-ais-labor-market-impacts — read: yes. Six bills between March 2025 and March 2026, on data, training and employer credits; none on transfers; "first steps". Later bills (52 weeks of benefits at 8.5% unemployment; an AI tax rising with unemployment; a trust fund) — read: no. None reported passed.

**Answers.** (1) Raises, on probability. (2) Follows displacement, with a lag: opposition so far is local and legal, not violent. (3) *Inference.* The earlier review called it level risk because damage persists. I would call it transition risk with a long half-time: it is caused by a change in status, and transfers end it. Opinion and bills moving before displacement shows up in the data is some evidence of anticipation, which the gap model allows. (4) Caprettini and Voth's doubling in exposed places is still the only causal figure; middle ×1.7. Derived. (5) Against: the IMF finds unrest hard to predict from economic variables at all, and two years of AI-exposed layoffs have produced no riot.

## B. War

### Great-power war

**Bargaining theory.**
- Debs and Monteiro (2014) — read: no (snippets of the abstract and the authors' summary). When investment in power is observable, "large and rapid power shifts are deterred through the threat of a preventive war" and peace holds; war needs uncertainty about a hidden programme.
- Krainin (2017) — read: no. Slow, persistent shifts can cause war, after a delay.
- *Inference.* Together with Powell (in `hazard-models.md`): the risk depends on the size of the shift per period and on whether it can be seen. AI-enabled intelligence makes rivals' programmes more visible, which lowers risk on Debs and Monteiro's logic and raises it on Powell's if what is seen is a large shift. Data centres are visible; algorithmic progress is not.
- djbinder, "Freeing Thucydides". https://www.lesswrong.com/posts/NDoAHbduZfqdbgNzA/freeing-thucydides — read: yes. AI could supply the trusted enforcer that rival powers have lacked, and verify by joint custody or inspection of weights. Limits: trust takes time to build; "faster change makes commitment harder". *Inference.* This help needs AI trusted to hold hard power. It arrives at or after top-expert AI, too late to offset the last-phase shift.

**Defence dominance.**
- Meduza, "Panic in the rear", 19 May 2026. https://meduza.io/en/brief/2026/05/19/panic-in-the-rear — read: yes. Mechanised assault is "nearly impossible"; both sides have withdrawn heavy equipment 20 to 50 km; Ukrainian gains of about 10 km and Russia's 15 km at Pokrovsk both stalled; manoeuvre is out of reach for both.
- CNAS authors in War on the Rocks, "Hellscape Taiwan", March 2026. https://warontherocks.com/2026/03/hellscape-taiwan-a-porcupine-defense-in-the-drone-age/ — read: yes. Cheap drones favour the defender across a 170 km strait. But Taiwan makes about 10,000 drones a year against a 2028 target of 180,000; Ukraine about 200,000 a month. The piece does not test Chinese counter-measures.
- *Inference.* Cheap autonomous weapons make taking territory harder now. That is help present today, on probability, and lasting. It does not stop blockade, strikes on data centres, or coercion, which are the routes the AI-war literature fears.

**Forecasts conditional on AI.**
- Metaculus, "Five years after AGI" series (2024): "will there have been a World War III?" 8 to 10% (about 36 forecasters); "will nuclear deterrence no longer hold?" 30% (34 forecasters) — read: no (403; search snippets). *Inference.* About 2% a year for a world war after AGI, against roughly 1.6% a year for any great-power war in `ai-war.md`. The definitions differ and the panel is small; it suggests a multiplier nearer 2 than 5.
- IST and Metaculus, "Forecasting the AI and Nuclear Landscape" (September 2022). https://securityandtechnology.org/wp-content/uploads/2024/10/Forecasting-the-AI-and-Nuclear-Landscape-1-1.pdf — read: yes (pages 1 to 10). 20% that the US and 15% that China puts a neural network into nuclear command and control before 2028 and it becomes public; 19% for a US-China military casualty from an air or sea incident before 2028. Not conditional on AI progress.
- No FRI, Samotsvety or Good Judgment forecast conditional on AI progress was found.

**Answers.** (1) Mixed until the last phase, then raises; on probability. (2) Drone defence is present; the power shift belongs to the last phase and to the gap before superintelligence. (3) About 80% transition: Powell's pressure ends when the shift ends. The defence effect is lasting. (4) Raise ×2 in the middle, down from ×2.5 to ×3 in `ai-war.md`, because of the Metaculus figures and the defence evidence. Guess. (5) Against: every published forecast is unconditional or tiny; Burdette and Demelash (in `ai-war.md`) think the conditions for preventive war "unlikely in combination". Against lowering: defence dominance on land says little about a contest over chips and data centres.

### Nuclear war

**Raises.**
- SIPRI Insights 2025/06, "Impact of military artificial intelligence on nuclear escalation risk". https://www.sipri.org/publications/2025/sipri-insights-peace-and-security/impact-military-artificial-intelligence-nuclear-escalation-risk — read: yes (landing-page summary). Compressed decision time, automation bias, AI's weakness at reading intent, autonomous counterforce systems, entanglement of conventional and nuclear assets. Large arsenals "likely to stay relatively secure in the near term"; smaller ones more exposed; launch-on-warning states most exposed.
- "Can AI Enable Nuclear Counterforce Strike?" https://pimpale.substack.com/p/can-ai-enable-nuclear-counterforce — read: partial (first third). A disarming strike could become feasible in the mid-2030s through AI-accelerated R&D: submarine location in 2 to 4 years after a sufficient lead, about 100,000 space-based interceptors, 2 to 5 years of breakout. The biggest uncertainty is manufacturing. *Inference.* This is a physical build-out; it comes late on the road or after it.
- Rivera et al. (2024): language models in wargames show arms-race dynamics and rare nuclear use; Lamparth et al.: models more aggressive than expert humans — read: no.
- New START expired in February 2026 with no successor (Uppsala) — read: no.

**Lowers, or says the rise is overstated.**
- Geist, *Deterrence under Uncertainty* (2023), reviewed by Lin, Arms Control Today, January 2025. https://www.armscontrol.org/act/2025-01/book-reviews/deterrence-under-uncertainty-artificial-intelligence-and-nuclear-war — read: yes (the review). More sensor data will not make survivable forces findable: inputs can be falsified and the inference problem is intractable in the worst case; the defender knows its own systems and can test counter-measures. AI may help the hider more. Lin's caveat: the intractability is worst-case; average cases may be solvable.
- Horowitz, "Artificial Intelligence and the Future of Strategic Stability", TNSR 9(2), 2026. https://tnsr.org/roundtable/artificial-intelligence-and-the-future-of-strategic-stability/ — read: yes. Three periods: automation bias (trust exceeds performance; overtrust risk highest), trust gap (performance exceeds trust), calibrated. "Militaries want their systems to work." The key variable is confidence in the second strike.
- *Inference.* Horowitz gives a published hump for accident risk that peaks early, at first adoption, and fades with experience. That is transition risk and it is present now. Counterforce fear is a separate, later term, and Geist is the best argument that it stays small.

**Answers.** (1) Raises, on probability. (2) Two terms: accident and misjudgement now; counterforce in the last phase and the gap. (3) The first is transition; the second, if it arrives, is lasting until superintelligence. (4) ×1.8 in the middle, against ×2 to ×2.5 in `ai-war.md`. Guess. (5) Against: Geist; Winter-Levy and Lalwani (in `ai-war.md`); AI warning systems may buy decision time. Against lowering: 30% on Metaculus that deterrence fails within five years of AGI.

## C. Natural and everyday hazards

### Weather: hurricanes, storms, heat, cold, floods

**Forecast skill.**
- GenCast, https://arxiv.org/abs/2312.15796 — read: abstract. Better than ECMWF's ensemble on 97.4% of 1,320 targets.
- ECMWF, "Forecast performance 2025", Newsletter 187. https://www.ecmwf.int/en/newsletter/187/news/forecast-performance-2025 — read: yes. AIFS operational February 2025, its ensemble July 2025. Medium-range errors "typically of the order of 5–15%" lower; precipitation about 10% better, worth 0.5 to 1 day of lead time. Cyclone position errors smaller; intensity errors larger (weak bias). A small decline in AIFS skill over the last 12 months.
- NHC 2025 verification: Google DeepMind's model "slightly outperformed" official Atlantic track forecasts at 12 to 72 hours; East Pacific official track errors 15 to 30% below the five-year mean; intensity no better — read: no (403). DeepMind's claim of a 1.5-day gain in 5-day track — read: no.
- Nearing et al., https://arxiv.org/abs/2307.16104 — read: abstract. Five-day flood forecasts in ungauged basins as reliable as the previous system's same-day estimates. Google: 2 billion people in 150 countries for major river floods; urban flash floods up to 24 hours ahead, no accuracy figures. https://blog.google/innovation-and-ai/technology/research/gemini-help-communities-predict-crisis/ — read: yes.
- Zhang et al., "Numerical models outperform AI weather forecasts of record-breaking extremes". https://arxiv.org/abs/2508.15724 — read: abstract. GraphCast, Pangu and Fuxi underpredict record heat, cold and wind; the physics model wins at almost all lead times. Older deterministic models only.

**Value of better forecasts.**
- Molina and Rudik, NBER 32548. https://www.nber.org/papers/w32548 — read: abstract. Hurricane forecast improvements since 2007 "reduced total costs by 23%", about $2 billion a hurricane.
- Shrader, Bakkensen and Lemoine, NBER 31361. https://www.nber.org/papers/w31361 — read: abstract. "Making forecasts 50% more accurate would save 2,200 lives per year" in the US.
- Jagnani and Pande, "Forecasting Fate" (April 2024). https://campuspress.yale.edu/rpande/files/2024/04/Google_Floods-bcdf49042e23059a.pdf — read: partial (pages 1 to 3). 319 communities in Bihar. Google alerts plus trained volunteers: a 0.18 standard-deviation gain in adaptation and health in badly flooded areas and "a 30% decrease in medical expenditures". The 2019 pilot without volunteers: "no treatment impacts"; under half of households got any alert.
- WMO, "Triple dividends". https://wmo.int/media/magazine-article/triple-dividends-of-early-warning-systems-and-climate-services — read: yes. 24 hours' notice cuts damage 30% (Global Commission on Adaptation 2019; thinly sourced). Disaster mortality 4.05 against 0.71 per 100,000 between low and high warning coverage: a cross-country gap, not a causal estimate.
- Heat: a 20-city US study found alerts changed mortality by −0.5% (−2.8 to 1.9); a 14-country European study credits heat plans with 25.2% fewer heat deaths — read: no (PubMed and PMC blocked).

*Inference on size.* Fifteen years of ordinary improvement cut hurricane costs 23%. AI's gain so far is the same order as several years of that trend, so 5 to 15% of costs. For heat and cold: a 10% accuracy gain is a fifth of Shrader's 50%, so about 400 lives a year if linear. For floods the Bihar figure applies where warnings were missing; a household in the US or Europe already has them.

**Answers.** (1) Lowers, on harm only. (2) Present now. More capability helps little until observation and response improve. (3) Lasting. (4) As tabled. (5) Against: AI models are worst on records, which are the events that matter; and alerts without follow-through show no effect.

### Wildfire

- Route Fifty, July 2026. https://www.route-fifty.com/public-safety/2026/07/what-california-has-learned-ai-enabled-early-wildfire-detection-system/414566/ — read: yes. 1,263 cameras; about 3,600 incidents in 2025; in "more than half" the system flagged the fire before a 911 call. All from the programme's director; no burned-area evaluation.
- CAL FIRE for 2024: 1,668 fires identified, 636 before a dispatch record (38%) — read: no.
- Scientific American. https://www.scientificamerican.com/article/ai-could-spot-wildfires-faster-than-humans/ — read: yes. Up to 10 minutes ahead of 911 in Sonoma; 40 minutes cut to under 5 in a Brazilian system; false alarms from steam and fog.
- FireSat: three operational satellites since July 2026, two looks a day; 50 or more for 20-minute revisit by 2030 — read: no. Little advantage in wind-driven fires — read: no.

**Answers.** (1) Lowers the chance that an ignition becomes a fire threatening homes; no measured size. (2) Cameras now; satellites to 2030; suppression needs machines, late. (3) Lasting. (4) Guess, ×0.9. (5) Against: the fires that destroy towns are wind-driven and outrun any response; minutes of detection do not help.

### Earthquake

- Google, Android Earthquake Alerts. https://www.research.google/blog/android-earthquake-alerts-a-global-system-for-early-warning/ — read: yes. Warning access up from 250 million people to 2.5 billion; 790 million alerts; a few seconds to a minute; first magnitude error halved from 0.50 to 0.25. No figure for actions taken or injuries avoided.
- Strauss and Allen (2017): early warning could cut injuries by more than 50% — read: no. A potential, not a measurement.
- Aftershock forecasting: neural point processes "not yet suitable for practical earthquake forecasting" (EarthquakeNPP, 2024) — read: no.

**Answers.** (1) No effect on probability; a small cut in injuries. (2) Present. (3) Lasting. (4) Guess, ×0.95. (5) Against even that: deaths come from building collapse, which seconds of warning do not prevent.

### Power outages and long grid failure

**Raises.**
- NERC 2025 Long-Term Reliability Assessment (January 2026), via Utility Dive. https://www.utilitydive.com/news/nerc-10-year-peak-demand-forecast-jumps-24-on-new-data-center-loads/810955/ — read: yes (press). Summer peak +224 GW in ten years, 24% above 2025; winter +246 GW; data centres most of it. MISO, PJM, ERCOT and the Pacific Northwest at high risk within five years. Thirteen of 23 areas elevated or high — read: no.
- DOE, July 2025, via Utility Dive. https://www.utilitydive.com/news/load-growth-plant-retirements-blackouts-doe/752408/ — read: yes (press). Loss-of-load hours from 8.1 a year to 817.7 by 2030 in the worst case; over 30-fold in some regions with no retirements; 50 of 100 GW of new peak from data centres.
- NERC, "Incident Review: Considering Simultaneous Voltage-Sensitive Load Reductions" (January 2025). https://nerc.com/pa/rrm/ea/Documents/Incident_Review_Large_Load_Loss.pdf — read: partial (pages 1 to 4). On 10 July 2024 a line fault made data centres drop about 1,500 MW at once. Frequency reached 60.047 Hz; voltage 1.07 per unit; no customer lost power. "As the potential for this type of load loss increases, the risk for frequency and voltage issues also increases." A second event of 1,800 MW in February 2025 — read: no.

**Against the size.**
- Grid Strategies, via Utility Dive. https://www.utilitydive.com/news/nerc-overstates-reliability-risks-in-long-term-assessment-grid-strategies/814292/ — read: yes (press). NERC stacks conservative assumptions; counting likely queue projects "resolves the majority" of shortfalls; data-centre load may be double-counted. Commissioned by environmental groups.
- EIA, Electric Power Annual table 11.3. https://www.eia.gov/electricity/Annual/table.php?t=epa_11_03.html — read: yes. US average interruption per customer: 262.6 minutes in 2025 and 611.3 in 2024 with major events; 120.8 and 126.0 without. *Inference.* Household outage time is set by weather on the distribution network. No adequacy shortfall from data centres shows in 2025. The DOE worst case would add hundreds of hours; nothing like it has occurred.
- Duke (2025): 76 to 126 GW of new load fits if it accepts curtailment 0.25 to 1% of the time — read: no (blocked).

**Lowers.** No audited outage reduction from AI maintenance was found; claims are from vendors (one unverified 72% cut in ignitions).

**Answers.** (1) Raises the chance of supply shortfalls during extremes, mainly 2027 to 2030; lowers ordinary faults later. (2) Now, tied to build-out; maintenance gains mid-road; line work needs robots. (3) The raise is transition risk in the plainest sense: demand growing faster than supply. (4) ×1.15 in the middle, derived loosely: shortfalls are rare against about two hours a year of ordinary interruption. (5) Against: no data-centre-caused customer outage is on record; high prices ration load before blackouts do.

For gridLong without cyber, nothing was found. *Inference.* Data-centre demand competes for transformers, which could lengthen recovery; guess.

### Water systems

- Data centres consumed 17.4 billion gallons directly in 2023 (LBNL); many public systems lack peak capacity for large sites; one vendor case cut losses from 10% to 8% — read: no.
- **Answers.** About neutral; local; guess.

### Natural pandemics and seasonal illness

- Barnsley et al., Lancet Global Health 2024, via Imperial College. https://www.imperial.ac.uk/news/256938/imperial-modelling-shows-100-days-mission/ — read: yes (press). A vaccine in 100 days would have averted "more than 8 million" COVID-19 deaths (8.33 million in the paper — read: no). Over 6 million deaths would have remained — read: no. *Inference.* About 58% of deaths averted.
- AI in countermeasure design: antibodies designed from scratch (Baker lab, Nature 2025); discovery cut "from weeks to hours" (Scripps); a 2026 review warns that computational speed "does not automatically translate" into public-health effect — read: no.
- Detection: HealthMap flagged Wuhan in December 2019 but rated it 3 of 5 and analysts took days — read: no.
- VaxSeer (MIT, Nature Medicine 2025). https://news.mit.edu/2025/vaxseer-ai-tool-to-improve-flu-vaccine-strain-selection-0828 — read: yes. Beat the WHO strain choice in 9 of 10 seasons for H3N2 and matched or beat it in 6 of 10 for H1N1, on a retrospective proxy for effectiveness.
- CDC FluSight 2024–25. https://www.cdc.gov/flu-forecasting/evaluation/2024-2025-report.html — read: yes. The ensemble beat all 36 models and still missed the late-December surge: 6% coverage for two-week forecasts on 4 January 2025.

**Answers.** (1) Lowers harm; slightly lowers the chance that an outbreak spreads. (2) Design speed is present; trials, manufacturing and delivery bind until broad automation and physical build-out. (3) Lasting. (4) Harm ×0.4 if AI delivers the 100-day vaccine (derived), ×0.7 in the middle (guess). (5) Against: the vaccine for COVID-19 was designed in days in 2020 without AI; design was never the bottleneck.

### Everyday hazards

- **Medical emergencies.** Blomberg et al., JAMA Network Open 2021: a model that recognised cardiac arrest better than dispatchers did not significantly improve their recognition when it alerted them (93.1% against 90.5%, P = .15) — read: no (blocked). Stroke triage software cut door-to-treatment time from 127 to 86 minutes in a before-and-after study; wearable arrest detection 92% in 59 induced events, 67% sensitivity in a Google watch study; no survival evidence; a Nature Medicine evaluation found a consumer LLM misjudging urgency — read: no.
- **Violent crime.** Predictive patrols: 7.4% less crime in the developers' own trial; in Philadelphia only marked cars cut property crime, with no city-level effect; gunshot detection did not reduce shootings in Chicago or Kansas City — read: no.
- **House fire and carbon monoxide.** Working smoke alarms cut the risk of dying in a home fire by about 60% (NFPA) — read: no. That is existing technology. Nothing found on AI.
- **Answers.** Small help on harm for medical emergencies, limited by adoption; about nothing for crime, fire and carbon monoxide. All guesses.

## What I could not open

- 403 or blocked: Metaculus question pages; the NHC verification preview; SSRN (Cookson); PubMed and PMC (heat alerts, heat plans, Blomberg); Duke Nicholas Institute; Nature (GenCast, Nearing) and Science, so preprint abstracts only.
- 404: Horowitz's TNSR PDF (roundtable page read instead); St. Louis Fed on run speed; one NIJ page.
- 429: the EA Forum post "AI and ISR".
- Not found in open form: Krainin; Debs and Monteiro; Lieber and Press (2017); Winter-Levy and Lalwani in Foreign Affairs; Geist's book (review only).
- Read as press coverage, not the report: NERC's 2025 assessment; DOE's 2025 report; Grid Strategies; the Lancet 100-days paper.
- Not attempted: Good Judgment, Samotsvety, Bank of England and BIS 2026 publications, the full IMF chapter, the full FSB 2025 report, the CNAS "Hellscape" report, the second two-thirds of the counterforce essay.
- Nothing found: forecasts of war or nuclear use conditional on AI progress other than the two Metaculus questions; any outcome evaluation of AI in grid maintenance, water systems, fire or carbon-monoxide detection; any empirical test of AI adoption against supply-chain fragility.

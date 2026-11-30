# The offence–defence balance and how advanced AI shifts it

Literature review, 29 November 2026. About 50 sources opened. Read labels: **full** = I read the paper's text myself; **passages** = I read extracted sections of the text myself; **fetch** = a summarising fetch tool read the page for me (quotations need rechecking before print); **abstract**; **snippet** = search result only. Passages marked **Inference** are mine.

## Recommendations (12 lines)

1. Two curves are a published form, not an invention. Garfinkel and Dafoe's vulnerability model is literally attack coverage × (1 − defence coverage): E[S] = min(N, A) × (N − min(N, D))/N. Cite it.
2. In that model, with both sides scaling together, the attacker's haul is x(1 − x): it peaks when defence covers half the surface and reaches zero at full coverage. So define the defence parameter as **d50: the share of the road at which deployed defence covers half of what has arrived**. The hump peaks near d50.
3. The hump (offence first, defence later) needs four conditions: a complete fix exists at each point; the surface is finite and can be saturated; before saturation the attacker finds gaps; one gap is enough to hurt. Where saturation is infeasible (their missile case) offence scales forever. Use these as the first test for each hazard.
4. Replace the six factors with eight questions (list in "Criteria" below). Additions: does a complete fix exist; does harm spread faster than the response; who pays for defence; can the attacker check success cheaply; what non-cognitive bottleneck limits the attacker; can deterrence stand in for defence.
5. Give the defence curve two parts: when the defence is built (moves with the road) and how fast it is rolled out (calendar time, hardly sped up by AI). On short timelines the rollout lag pushes d50 later in road share, so the hump is larger.
6. Add one shape parameter for "one success is enough": lasting risk = offence × (1 − coverage)^κ, κ < 1 for one-shot catastrophic hazards, κ = 1 for volume crime. (Inference; no source calibrates κ.)
7. Default orderings (Inference, from the sources below): central digital systems, defence about level with offence or ahead (d50 − o50 ≈ −0.05 to +0.15 of the road); scattered or legacy digital, +0.2 to +0.4; social vulnerabilities (fraud, impersonation, persuasion), d50 at 0.6 to 0.8 with displacement, not closure; engineered pandemics, d50 at 0.8 to 0.95 and κ < 1; missiles, drones, nuclear, no denial defence before superintelligence.
8. Hazards with no attacker need no offence curve: risk = today's rate × (1 − help(x)), with help limited by physical roll-out. The owner's revised view (AI may simply help) is well supported for these.
9. The one expert elicitation over time (Potter et al., cyber) supports offence first, then parity: 34, 44, 50 on a 0–100 scale (50 = parity) at 2, 5 and 10 years. No panel says defence wins outright before very advanced AI.
10. Full coverage at superintelligence is defensible for finite digital surfaces. The literature does not support it as denial for self-replicating biology, missiles, drones or nuclear weapons; there the stabilisers proposed are prevention, surveillance and deterrence. Keep the owner's rule, but read "coverage" as including those, and run one sensitivity with a rollout lag after superintelligence.
11. Never use a single balance. Every source that tried (Lohn; C.K.; Corsi et al.; IAISR 2026) concludes the balance is per domain, per target class and per pair of actors. Split "cyber" at least into leading-edge and trailing-edge targets.
12. Calibration is thin. Outside patching statistics and one survey there are no numbers for d50; treat the defaults in line 7 as priors to be varied.

## Answers to the five questions

### 1. Definitions and functional forms

| Source | Definition or form |
|---|---|
| Jervis 1978 | Two tests: must a state spend more or less than one dollar on defence to offset each dollar the other side spends on attack; and, with given forces, is it better to attack or defend. Technology and geography are "the two main factors". |
| Lynn-Jones 1995 (via G&D) | The offence/defence investment ratio the attacker needs for victory (e.g. 3:1). |
| Glaser and Kaufmann 1998 (via G&D) | "The ratio of the cost of the forces the attacker requires to take territory to the cost of the forces the defender has deployed." A function of the defender's level, not a constant. |
| Van Evera 1998 (via G&D) | "The probability that a determined aggressor could conquer and subjugate a target state with comparable resources." |
| Garfinkel and Dafoe 2019 | Contest success function E[S] = F(A, D). Ratio-for-success R(D) = D / min{A : F(A, D) = S*}. Success-from-a-ratio F_R(D) = F(D/R, D). "Scaling" = how either changes as D grows. |
| G&D invasion | E[S] = Σᵢ max(0, aᵢ − B·min(M, D/N)), aᵢ = attacker's concentration at point i (up to M); N points, B = local ratio needed to break through. |
| G&D vulnerabilities | E[S] = min(N, A) × (N − min(N, D))/N. |
| G&D missiles (Washburn and Kress) | E[S] = Q·A·(1 − P)^(D/A); at a fixed ratio, linear in scale: pure offensive scaling. |
| RAND 2025, biology | Cost ratio example: about $100,000 to synthesise horsepox against $170 million of vaccine production, "roughly 1,700 times". |
| C.K. 2025 | Cost of attack / cost of defence; above 1 favours defence; separate balances for each direction and a systemic one. |

### 2. Criteria and the three patterns

**Offence first, defence later** is supported where the four G&D conditions hold: software flaws (G&D; Schneier; Lohn; the National Academies; Potter et al.'s experts; Lloyd's, from the earlier review). **Persistent offence** is supported for biology (RAND: four of five asymmetries; Hendrycks; Amodei), missiles and nuclear (G&D; the Strategic Defense Initiative), drones today (MacAskill and Moorhouse), trailing-edge organisations (Murphy and Stone), and social vulnerabilities (Shevlane and Dafoe). **Defence ahead** is argued for well-resourced cyber defenders (Withers: AI has so far helped defenders; Maschmeyer; Narayanan and Kapoor). Tabarrok adds a base rate: large swings are historically rare.

**Criteria: eight questions to give researchers** (Inference; each is drawn from the sources named).

1. Is there an attacker? If not, only a help curve. (Owner's 6.)
2. What limits attackers today: skill and labour, or materials, access and intent? AI relieves only the first. (Murphy and Stone; FRI pilot: grid risk barely moved because attacks need physical reconnaissance.) Sets how early the offence curve rises.
3. Does AI widen the pool or only scale existing actors? (Owner's 4; Shevlane and Dafoe's "Goldilocks zone"; FRI: mid-tier actors gain most.) Add the access lag: open weights trail by 4 to 7 months in cyber.
4. Does a complete fix exist at each point? A patch fully removes a flaw; there is no vaccine for some viruses and no shield against warheads. (G&D "local defence superiority"; Shevlane and Dafoe factor 4.) New.
5. Is the surface finite and can defence saturate it? (Owner's 2; G&D.) Check whether it regrows: new code, new variants, new staff.
6. How is the fix propagated: one central change, or millions of owners; digital, physical or social? (Owner's 5; Shevlane and Dafoe factor 5.) Sets the rollout half-time.
7. Does harm outrun the response, and is one success enough? (Owner's 3; RAND "kinetic" and "consequences of failure"; G&D "aggregative success".) Sets κ.
8. Same tools on both sides, and who pays? (Owner's 1.) Same-skill symmetry helps only if defenders adopt as fast; they face a higher reliability bar (IAISR), cannot check success cheaply (Futurum), must pay to cover the whole surface (Withers) and often provide a public good (IAISR; Bernardi). Where denial is impossible, ask whether attribution and deterrence substitute (nuclear).

### 3. Are two S-curves a defensible reduction?

Yes, with five caveats. (a) The curves are not independent: the same capability drives both, which the model already has by indexing both to the road. (b) Coverage must mean deployed coverage; invention is early and cheap, rollout is the binding step (earlier reviews; Glasswing: finding moved faster than fixing; IFP: 491 days on average to apply critical updates to hospital equipment). (c) The surface is not fixed; AI-written code and AI components add to it (Lohn). (d) Attackers adapt, so coverage of the old attack displaces rather than removes (UK fraud, earlier review; spam is still about half of all email). (e) The reduction is per hazard and per target class.

Relative timing. Offence leads in most sources: Bernardi ("with very few exceptions, risk-increasing technology arrives first"); Potter et al. (experts expect autonomous attacks sooner than autonomous defence, p = 0.017); the National Academies (near term to attackers, longer term to defenders "provided that sustained investment and coordination occur"). What limits coverage before superintelligence: rollout and legacy systems; physical manufacture and administration (RAND: develop one to several years; the US took 15 months to offer a COVID vaccine to adults, and a third of the world was unvaccinated 2.5 years after that); incentives (trailing-edge firms invest "only after" damage); defenders' reliability bar; inference cost; and the short head start (FRI pilot: a four-month defender-only window was judged weak "due to short remediation windows and the massive defense surface").

### 4. Full coverage at superintelligence?

For: finite surfaces can be saturated (G&D); provably secure software "might require superhuman levels of AI" and would tilt back to defenders (Lohn); IFP ("we will asymptotically approach cyberdefense dominance"); Amodei (future technology "could shift this balance in favor of defense"); Christiano (a majority can stop a minority). Against: saturation is infeasible in some physics (G&D missiles; SDI); Bostrom's Type-1 vulnerability is stabilised by preventive policing and governance, not by defensive technology; Nielsen's "dominant" recipes for ruin, defensible only "by pre-empting development"; Christiano's "human fragility" exception (an engineered plague); mirror bacteria and atomically precise manufacturing (MacAskill and Moorhouse); Buterin (what needs a supercomputer at T runs on a laptop at T + 5 years, so controls are "temporary stopgaps"); Barten and Martin (offence winning in one sufficient domain "breaks defense in its entirety").

**Inference.** Conditional on no existential catastrophe, the assumption partly selects for worlds that found some stabiliser, which makes it more reasonable than it looks. But for biology, drones and nuclear weapons the literature's stabilisers are prevention and deterrence, and physical rollout still takes calendar time after superintelligence. This is a note on the owner's decision, not a proposal to change it.

### 5. Model recommendations

- Lasting risk at road share x: today's rate × [1 + H × O(x) × (1 − C(x))^κ], O and C logistic, C forced to 1 at superintelligence.
- Per hazard: o50 and width; d50 and width; rollout half-time in years (not sped up by AI); κ; H.
- C(x) = share built by x, delayed by the rollout half-time in calendar years. On a 3-year road a 1-year half-time is a third of the road; on a 15-year road it is negligible.
- Report d50 − o50 per hazard; a negative value is the "AI simply helps" case with an attacker.
- Default classes as in recommendation 7. All numbers there are my priors.

## Findings by source

**Garfinkel and Dafoe, "How does the offense-defense balance scale?", J. Strategic Studies 42(6), 2019.** https://ora.ox.ac.uk/objects/uuid:b537fa1a-f1df-4659-9405-979bc46dc67b/files/sff3655292. Read: full (main text; the appendix is not in this file). Forms as in the table. Mechanism: "gap exploitation" at low investment, "defensive saturation" at high. Four jointly sufficient conditions: local defence superiority, defensive saturation, gap exploitation, aggregative success. Robustness, stated without proof here: correlated discoveries favour the defender; if tools find "significant majorities" of flaws, "outpacing the rate at which new vulnerabilities are introduced", the picture "decisively" favours defence. Missiles: saturation implausible, "purely offensive scaling". Drone swarms: "plausible but far from certain". Three pathways for technology: new form of conflict, changed function, changed investment level; AI is mainly the third. Limits they state: single round; dyadic. **Inference.** With A = D = x the vulnerability haul is x(1 − x/N): maximum at x = N/2, zero at N. With a fixed ratio R = D/A of at least 1/2 the peak stays at D = N/2 (below 1/2 the attacker finds everything first and the peak comes earlier, at D = R·N). So the crossover is governed mainly by defence's share of the surface. In the invasion model breakthroughs stop once D ≥ N·M/B.

**Shevlane and Dafoe, "The Offense-Defense Balance of Scientific Knowledge", 2020.** https://arxiv.org/abs/2001.00463. Read: full to section 6.2; end of section 6 and appendices not read. Attacker side: counterfactual possession; capacity to absorb; the "Goldilocks zone" (able to apply, unable to discover). Defender side: counterfactual possession; resources for solution-finding; "availability of effective solutions" (is the weakness "baked into the fundamentals", is detection enough, does the attack overwhelm); "difficulty/cost of propagating solution" (centralisation; adoption). Software is defence-biased because patches "fully resolve" the flaw and propagate automatically. Counter-cases: viruses with no vaccine; drones against infrastructure (large surface, many trajectories); master-key locks (no fix short of replacement); nuclear ("cannot be adequately protected against"). Core claim: "Digital systems are in general the easiest to patch at scale, whereas physical and social systems are often much more costly to change"; AI misuse mostly attacks social systems (voice as proof of identity), so it is harder to answer than software flaws. Detectors can be trained against.

**Jervis, "Cooperation under the Security Dilemma", 1978.** https://www.sfu.ca/~kawasaki/Jervis%20Cooperation.pdf. Read: passages (scan text garbled). Definitions as in the table; the four-worlds table.

**Glaser and Kaufmann 1998; Lynn-Jones 1995; Van Evera 1998.** Read: definitions only, as quoted in G&D; Belfer abstract for Glaser and Kaufmann (https://www.belfercenter.org/publication/what-offense-defense-balance-and-how-can-we-measure-it). Van Evera's causes (technology and doctrine, geography, social structure, diplomacy): snippet.

**Lieber, "Grasping the Technological Peace", 2000.** https://www.belfercenter.org/publication/grasping-technological-peace-offense-defense-balance-and-international-security. Read: abstract. Four technologies since 1850; "perceptions of a technological balance have little effect on the likelihood of war". **Biddle** (force employment decides, not technology) and **Slayton 2017** (Stuxnet "very likely cost the offense much more than the defense"; costs set by organisational skill): snippets.

**Potter, Guo et al., "Frontier AI's Impact on the Cybersecurity Landscape", arXiv 2504.05408v4, November 2025.** https://arxiv.org/abs/2504.05408. Read: passages (survey section). Balance on 0–100 (50 = parity): 2 years 34.2 (sd 25.3), 5 years 43.6 (21.2), 10 years 49.8 (26.0); the abstract's wording is attackers favoured "by 31.7%… 12.8%… 0.46%". About 29% expect defenders ahead even at two years. Reasons for offence: one exploit is enough; defenders' lower tolerance for failure; direct profit. Reasons for narrowing: more data, sustained enterprise spending, early access. Snowball sample; sample size not found in the passages read.

**Lohn, "The Impact of AI on the Cyber Offense-Defense Balance", arXiv 2504.13371, 2025.** https://arxiv.org/abs/2504.13371. Read: passages. "Too multifaceted for a single answer"; 44 effects. The discovery rate "is consistent with an infinite supply" of flaws. Expert-level AI could let every organisation harden like the best; "the best attackers will breach any target"; superhuman AI "may tilt the scales back to defenders" through provably secure software. CSET summary (https://cset.georgetown.edu/publication/anticipating-ais-impact-on-the-cyber-offense-defense-balance/, fetch): defenders win if AI is reliable, they keep pace with discovery, and they use "delays and frictions".

**Withers, "Tipping the Scales", CNAS, September 2025.** https://www.cnas.org/publications/reports/tipping-the-scales. Read: fetch. AI has so far helped defenders. Three reversers: inference cost across "their whole attack surface"; full kill-chain automation; unreliability that "asymmetrically advantage[s] attackers".

**Murphy and Stone, "Uplifted Attackers, Human Defenders", arXiv 2508.15808, 2025.** https://arxiv.org/abs/2508.15808. Read: passages (abstract and section 1). Trailing-edge organisations were protected by attackers' labour limits; AI removes that. Investment will come "likely only after these organizations are subject to substantial damages". The balance question matters for firms that do invest; elsewhere G&D's premise fails.

**National Academies, "Implications of AI for Cybersecurity", June 2026.** https://www.nationalacademies.org/read/29493/chapter/3. Read: fetch (one chapter). Near term "likely to advantage attackers by compressing key stages of the attack lifecycle"; longer term may favour defenders with investment and coordination.

**Maschmeyer, Lawfare, 8 April 2026.** https://www.lawfaremedia.org/article/the-ai-revolution-in-cyber-conflict. Read: fetch. "AI models excel at detection but struggle with deception"; cybercrime against small targets still grows. Conditions: both sides adopt; fast patching; the current model paradigm.

**Futurum, "Why AI Learned to Attack Before It Learned to Defend", August 2026.** https://futurumgroup.com/insights/why-ai-learned-to-attack-before-it-learned-to-defend/. Read: fetch; one analyst, several vendor figures. "A landed exploit is decidable proof, while confirming a defense holds has no equally cheap test"; the gap "is not a maturity lag". Reports Glasswing: over 10,000 serious flaws in a month; 75 of 530 reported issues patched by then; open weights 4 to 7 months behind in cyber (6 to 10 a year earlier).

**Anthropic, Project Glasswing, April 2026.** https://www.anthropic.com/glasswing. Read: fetch. Restricted release to defenders; "it will not be long before such capabilities proliferate"; defensive work "might take years". 6 to 12 months until others match: snippet. **OpenAI Daybreak** (https://openai.com/daybreak/): snippet.

**FRI, AI cyber risk pilot, 2026 (secondary summary).** https://www.aigl.blog/forecasting-ai-cyber-risks-and-capabilities-pilot-study/. Read: fetch of a summary. 13 superforecasters, 8 experts. A $10bn worm in 2026: 8% (experts), 5%; with open-weight exploit uplift 41% and 15%. Grid blackout 1%, to 1.5–2% with uplift. API-only release more than halved worm risk; a four-month defender window was judged less effective.

**International AI Safety Report 2026.** https://arxiv.org/abs/2602.21012. Read: passages. "Uncertainty about whether AI benefits attackers or defenders more"; no quality assurance for AI tools slows defenders "while attackers face no such constraints"; "in biosecurity, one study suggests that offence is currently favoured, and AI may tilt this balance further"; resilience benefits "are diffuse", so underinvestment.

**Aveggio, Patel, Nevo and Webster, "Exploring the Offense-Defense Balance of Biology", RAND PE-A4102-1, August 2025.** https://www.rand.org/pubs/perspectives/PEA4102-1.html. Read: passages. Kinetic, financial burden, threat surface and consequences of failure favour offence; access to knowledge and materials favours defence and is eroding. Omicron doubling time 1.6 days. Pathogen-agnostic measures (protective equipment, air disinfection) "could shift each asymmetry". Qualitative by its own account.

**Hendrycks, Schmidt and Wang, "Superintelligence Strategy", 2025.** https://arxiv.org/abs/2503.05628. Read: passages (section 3.2.3). "AI is often offense dominant" in biology and critical infrastructure; patch lag of "years or decades"; rule: proliferate defence-dominant technology, restrict catastrophic offence-dominant technology.

**Corsi, Kilian and Mallah, "Considerations Influencing Offense-Defense Dynamics from AI", arXiv 2412.04029.** https://arxiv.org/abs/2412.04029. Read: passages (sections 1–3.3). Six elements: raw capability; accessibility and control; adaptability; proliferation; safeguards; sociotechnical context. These describe a model's release, not a hazard, so they inform the offence curve only.

**Bostrom, "The Vulnerable World Hypothesis", 2019.** https://nickbostrom.com/papers/vulnerable.pdf. Read: passages. Type-1 ("easy nukes"), 2a ("safe first strike"), 2b, 0. Stabilisers: restrict development, preference modification, preventive policing, global governance. "Protective technologies should come before the destructive technologies against which they protect; or… the gap be minimized."

**Buterin, "d/acc: one year later", 5 January 2025.** https://vitalik.eth.limo/general/2025/01/05/dacc2.html. Read: passages. Offence-favouring worlds carry "constant ongoing risk"; "three year timelines until AGI, and another three years until superintelligence"; liability and a hardware pause (cut compute 90–99% for 1–2 years) are stopgaps.

**Bernardi, "A Policy Agenda for Defensive Acceleration", 10 October 2024.** https://airesilience.substack.com/p/a-policy-agenda-for-defensive-acceleration. Read: fetch. "Defence alone rarely reduces risk to zero"; RSA as a defence that came early.

**Barten and Martin, "AI Offense Defense Balance in a Multipolar World", July 2025.** https://www.lesswrong.com/posts/BHWYkoB7JshqpNSnh/ai-offense-defense-balance-in-a-multipolar-world. Read: fetch. Biology "strongly offense dominant", cyber "moderately"; defenders bound by law, attackers not.

**C.K., "You Don't Understand the Offense-Defense Balance, Pt. 1", 2025.** https://forum-bots.effectivealtruism.org/posts/RCGySniPA6WxXQn6H/you-don-t-understand-the-offense-defense-balance-pt-1. Read: fetch. No single balance; "technologies lack necessary intrinsic balances".

**Tabarrok, "The Offense-Defense Balance Rarely Changes", 2023, and Cullen O'Keefe's reply.** https://www.lesswrong.com/posts/doBDpwEx48L54izSo/thoughts-on-the-offense-defense-balance-rarely-changes. Read: fetch of the reply; original 429. Stability because attackers must become defenders. Reply: war deaths are a poor proxy; a temporary window can be enough.

**Others, fetch unless noted.** Schneier 2018 (https://www.schneier.com/blog/archives/2018/03/artificial_inte.html): attacks pit machine strengths against human weaknesses; AI evens this in the long run. Narayanan and Kapoor (https://www.normaltech.ai/p/ai-as-normal-technology): "advances in automated vulnerability detection tend to favor defenders". Amodei, "The Adolescence of Technology", 2026 (https://www.darioamodei.com/essay/the-adolescence-of-technology): asymmetry in biology; "some hope that defense could keep up" in cyber. Carlsmith, "AI for AI safety" (https://joecarlsmith.com/2025/03/14/ai-for-ai-safety): safety uses may arrive unevenly and late. Christiano, strategy-stealing (https://www.alignmentforum.org/posts/nRAMpjnb6Z4Qv3imF/the-strategy-stealing-assumption). Nielsen (https://michaelnotebook.com/optimism/index.html). MacAskill and Moorhouse (passages): drones cheaper than their defence; star systems "appear to be defence-dominant". IFP, "Operation Patchlight" (https://ifp.org/operation-patchlight/): $2.4bn over three years. Brundage et al. 2018 (https://arxiv.org/abs/1802.07228, passages): the same properties that scale attacks "also allow for more scalable defenses".

**Historical swings.** Hijacking (https://en.wikipedia.org/wiki/Aircraft_hijacking, fetch): 326 attempts worldwide in 1968–72; universal screening from 5 January 1973; about 41 a year over 1968–77, 26 over 1978–88, 15 in all over 2010–19; after 2001, hardened cockpit doors by April 2003. Spam (https://en.wikipedia.org/wiki/History_of_email_spam, fetch): Bayesian filters from 2002; still 51.8% of email in 2025. Antibiotics (https://en.wikipedia.org/wiki/Antimicrobial_resistance, fetch): no new class approved for 25 years; 1.27 million deaths in 2019. Nuclear: no denial defence in 80 years (Hendrycks; Shevlane and Dafoe). **Inference.** A central fix on a finite surface took about five years and then left a decades-long tail; filters contain harm without stopping the attack; coverage can fall as well as rise; some balances never swing.

## Could not open or verify

- G&D appendix (robustness proofs). Glaser and Kaufmann, Van Evera, Lynn-Jones, Biddle, Slayton, Lieber: full texts (paywalled or scans); Fearon's 1997 draft (download failed).
- Tabarrok's original post (429). Christiano's original page (403; mirror used).
- Buterin's 2023 offence/defence section (earlier review covered it); IAPS "Asymmetry by Design" full report (landing page only); Esvelt, "Delay, Detect, Defend" (summary page only).
- FRI pilot study itself (third-party summary only). LEAP items on the balance: none found. Metaculus: no question on the balance found.
- The Glasswing remediation figures and the open-weight cyber lag are secondary (Futurum). The second half of Nielsen's and Amodei's essays and of "AI as Normal Technology" was not read.
- Antibiotic introduction-to-resistance intervals; spam reaching inboxes by year; public-key cryptography as a defence swing: no figures found.
- Not attempted: Karnofsky; Toner beyond the earlier review; DeepMind statements; Sandbrink's full paper.

# pandemicSevere: AI excess as pace risk and level risk

Pilot for `research/BRIEF-AI-PACE-LEVEL.md`. Sources read on 21 November 2026. The existing rates are taken as given (`ai-bio`, middle values): now 0.45% a year, transition 1.5%, after 0.1%. The excess Δ is 1.05 points.

| Figure | Middle | Range | Tag |
|---|---|---|---|
| `referenceLeadYears` | 5 | 3.5–8 | guess |
| `levelShare` λ | 0.8 | 0.5–0.95 | guess |
| `safeLeadYears` L0 | 30 | 12–300 | guess |
| `steepness` k | 1 | 0.6–2.5 | guess |
| `floor` f | 0.2 | 0–0.75 | guess |
| `defenceHalfTime` h | 8 | 3–25 | guess |
| `onset` | 0 | 0–0.15 | derived |
| `peak` | 0.5 | 0.25–0.9 | guess |

"Verified" means I read the claim on a page I fetched. The fetch tool summarises, so check quotations before print. NSTM-6, the Frontiers review and OpenAI's paper I read as raw text.

## 1. Method

I split Δ by actor, from `ai-bio`'s arithmetic: lone actors and small groups about 57%, state programmes 17%, accidents in accelerated research 15%, release by a misaligned AI 11%. Only the accident figure is in `ai-bio`; the state and takeover shares are mine. For each part I asked which defence counters it, how long it takes to develop and to reach everyone, and what stays with decades of warning. Level share, floor and half-time are weighted sums over the parts.

**Forecasts conditional on timelines.** None for pandemics. One for all catastrophes other than takeover: MacAskill and Taylor (Forethought, January 2026) put the chance of avoiding them at 98.5%, 97% and 95.5% (MacAskill) and 97%, 96%, 95% (Taylor) if AI research is automated by 2027, 2035 and 2045: "The number gets higher in longer timelines because there's a longer 'time of perils'." On biology they see both directions: measures are more likely to be in place, "But on longer timelines we get more diffusion of bio capabilities." FRI's biorisk study conditions on capabilities and mitigations, not on timing.

## 2. Drivers and defences

| Actor | Defence | Develop (years) | Deploy to everyone (years) |
|---|---|---|---|
| Lone actors, small groups | Model safeguards; verified synthesis screening | 1.5 (0.5–4) | 7 (2–25) |
| The same, with open weights and design tools | Limits on open release; managed access | 3 (1–8) | 10 (3–40) |
| Any release | Metagenomic early detection | 2 (0.5–5) | 5 (2–15) |
| Any release | Respirators, stockpiled | 1 (0–3) | 3 (0.5–12) |
| Any release | Clean indoor air | 4 (2–10) | 15 (6–40) |
| Repeated releases | Vaccines in 100 days, surge manufacture | 5 (2–12) | 6 (2–20) |
| State programmes | Attribution, deterrence, BWC verification | 6 (2–20) | 20 (6–100) |
| Laboratories (accidents) | Biosafety rules for AI-run research | 2 (1–6) | 8 (3–30) |

What the times rest on:

- **Screening.** Poliovirus was rebuilt from commercial oligonucleotides in 2002. Voluntary federal guidance came in 2010, a funding condition under Executive Order 14110, its reversal in mid-2025 (Epstein and others, August 2026). NSTM-6 of 5 November 2026 binds recipients of federal life-science funding within 250 days, benchtop equipment within 340; it only "encourages" wider use. That is 24 years to a verifiable but partial rule.
- **Open weights.** Open models trail the frontier by four months (Epoch, May 2026). Of 375 biological AI tools, 3% carry any safeguard.
- **Physical defences.** "An AI-assisted actor might design a novel pathogen in weeks, deploying respirators to a country's critical workers takes months, air filtration infrastructure takes years" (Frontier Biodefense Fellowship). Far-UVC lacks "formal exposure limits or unified product standards". The first COVID-19 vaccine took 326 days against a goal of 100. "Biology is physical" (OpenAI, June 2026).
- **States.** The BWC has had no verification since 1975; talks collapsed in 2001; the Soviet programme grew to 65,000 people after signing. State actors "might be immune to access controls" (RAND, August 2026).

## 3. The figures

**Reference lead: 5.** `ai-bio`'s transition rate is "per year over the five years from AGI" and rests on FRI's forecasts for 2028. AGI at about 2028.5 plus 3.5 years is 2032.

**Level share: 0.8.** Lone-actor risk is all level: capability against deployed defence. I count the other three parts half pace, half level: 0.5 × 0.43 = 0.22 pace. No source bears on the split.

**Floor: 0.2.** Residuals with decades of lead: lone actors 0.13, states 0.4, accidents 0.25, takeover 0.4; weighted, 0.22. The first rests on FRI's experts: safeguards plus mandatory screening take 1.25% to 0.4% against a 0.3% baseline, so a tenth of that excess stays. Two things are left out, with opposite signs. Mature defence also cuts natural pandemics: the after rate is below today's, which read literally puts the floor near −0.3. And biotechnology advances without AI. The schema forbids a negative floor; my 5th percentile is about −0.2.

**Half-time: 8.** Safeguards, federal screening, respirators and detection come in one to four years; universal screening law, clean air, countermeasure capacity and anything binding states take five to twenty or more. `ai-leadtime`'s factors imply about 7.

**Safe lead time: 30. Steepness: 1.** No evidence for either. Thirty years is about the pace of biotechnology before AI. Steepness could be above 1 (evaluations overwhelmed) or below (a programme or an accident takes months whatever the pace).

**Onset: 0. Peak: 0.5.** The capability is already measured: o3 matched the top virologist team, which FRI's experts thought most likely in 2030. Offence stops gaining once a model can get a pandemic agent built. Design is cognitive work, reached near AGI (c ≈ 0.3). Wet-lab work is the open part: an agent-run lab in November 2026 "can't yet handle more delicate experiments involving living cells or animals".

**Cap.** Below the reference lead the height should be capped at about 1.25, the level with no new defence. At the middle values it binds only below two years.

**After automation** should depend on the lead: see `afterDependsOnLead`.

## 4. Results

Total exposure relative to the reference is (L / L_ref) × [(1 − λ) × pace(L) + λ × height(L)]. The hump drops out.

| Lead | pace | height | Rate at start of 2027 | Plateau (from) | Just after automation | Excess over the road | Relative |
|---|---|---|---|---|---|---|---|
| 1 | 5.8 | 1.33 | 1.67% | 3.16% (2027.5) | 1.36% | 2.3 pts | 0.45 |
| 3 | 1.8 | 1.15 | 0.83% | 2.12% (2028.5) | 1.22% | 4.0 pts | **0.77** |
| 5 | 1 | 1 | 0.66% | 1.78% (2029.5) | 1.08% | 5.25 pts | **1.00** |
| 15 | 0.2 | 0.54 | 0.49% | 1.09% (2034.5) | 0.30% | 7.4 pts | **1.41** |
| 60 | 0 | 0.21 | 0.45% | 0.68% (2057) | 0.10% | 10.4 pts | **1.99** |

Over 40,000 draws from the ranges (5th, 50th, 95th): 0.59, 0.83, 1.53 at 3 years; 0.68, 1.46, 2.59 at 15; 0.35, 2.39, 7.6 at 60. Exposure exceeds the reference in 82% of draws at 15 years and 83% at 60.

**Do I believe it?** The direction, moderately. Yearly risk falls with lead and total exposure rises, as MacAskill and Taylor say. Their totals rise 1 : 2 : 3 and 1 : 1.3 : 1.7 across their timelines. At leads of 3, 11 and 21 years (my mapping) mine rise 1 : 1.7 : 1.8 for the excess, and 1 : 2.2 : 3.1 with today's rate included, which is what they count. The size at 60 years, no. It is the floor times twelve: 0.08 with a floor of 0, 7.2 with 0.75. And the excess is measured against a rate that would not stay at 0.45% for sixty years.

**Fixed horizons** matter more to a household. Sum of yearly rates from 2027, with the after rate and the present `afterShare`: over 10 years 8.0, 9.7, 8.7 and 4.9 points at leads of 3, 5, 15 and 60, against 4.5 at today's rate; over 30 years 10.0, 11.7, 16.0 and 17.0, against 13.5. Over 30 years short leads come out safer than no AI, because the after rate is below today's.

## 5. Questions 3, 4 and 6

**Targeted training.** Defence has the clear signals (binding and neutralisation assays, sequence classifiers) and the pull of drug discovery. Offence cannot test transmissibility in people. But design was never the defender's limit: trials, manufacture, approval and buildings are. AI speeds the part of defence that was already fast. **Spiky progress** has already happened: knowledge ran ahead (hence onset 0), and the peak waits on wet-lab skill, the reason for its wide range.

**History.**

- *Recombinant DNA.* Asilomar met in February 1975 with about 140 people, before the capability spread. It transfers poorly: a few hundred laboratories then, anyone with a model now.
- *BWC.* Fifty years without verification. States are the floor. Automated defence helps attribution, not compliance.
- *Screening.* 24 years to a partial rule. Automation helps the screening, not the law.
- *Aum Shinrikyo* failed with anthrax in 1993 and killed 14 with sarin in 1995. Skill was the barrier AI now lowers.
- *1977 influenza.* Probably a laboratory or vaccine-trial escape.
- *COVID-19 vaccines.* 326 days to first roll-out; most countries a year or two later (from memory).

**Steady progress** matters. Most defences here need money and law, not advanced AI, and those follow perceived threat. If capability came late and fast, the quiet years would buy little (the screening record of 2002–2026) and the surge would act like a short lead. I would double the half-time and move the hump later.

## 6. Least sure

1. The floor: it sets every result beyond 15 years, and its sign is open.
2. Steepness: at a one-year lead, total exposure runs from 0.33 (k 0.6) to 3.45 (k 2.5).
3. The state and takeover shares.
4. The peak.
5. The after rate (0.1%): fixed-horizon results depend on it more than on anything here.

## 7. Feedback on the brief

**Fits.** Height, floor and half-time suit this hazard: named defences, documented times, one forecast of the removable share. Onset 0 joins today's rate without a step.

**Fails or lacks.**

1. **The pace part starts as a step.** On 1 January 2027 the rate jumps from 0.45% to 0.66% at the reference and to 1.67% at a one-year lead (about 17% with k = 2.5). Today's rate was observed at today's pace. For slow-fuse hazards the pace part should ramp over min(L, about 2 years), or follow the hump.
2. **Pace and level are not separable here.** Every pace mechanism for pandemics also grows with capability. In the formulas the parts differ only in shape (flat or hump) and long-lead limit (zero or floor). Define the level share operationally, or sixteen researchers will split it sixteen ways.
3. **The floor answers question 5.** Print the exposure formula. With k = 1 and a large L0 the pace total is the same at every lead; the level total rises whenever f > L_ref / L (0.08 at 60 years).
4. **Negative floor** is not allowed, yet the after rate is below today's. The model holds the rate above today's all the way, then drops it at automation: 0.68% to 0.10% at 60 years, 1.09% to 0.30% at 15.
5. **The hump never falls.** Offence saturates and defence keeps gaining. Add the hump's value at c = 1 relative to its peak.
6. **No delay from capability to event.** Add one (about 1 year here, near 0 for cyber), carried past automation.
7. **k and L0 have no evidence and large leverage.** Fix k = 1 unless there is evidence, or ask for the pace factor at 1 and 3 years. Ask for 1 / L0: a high end of 1000 swamps an average.
8. **Cap the height** below L_ref with a figure for "no new defence".
9. **Shape is not shared by all readers.** Sceptics put onset and peak later and the floor lower; the concerned put the floor high. Ask which figures move with the slider.
10. **Say where AGI sits on the road** (c ≈ 0.3 at the reference); consider fixing L_ref centrally.
11. **Ask for fixed-horizon exposure**, and re-estimate `afterShare`, which was fitted to a flat period.
12. **Today's rate is not constant** over decades without AI.

**Well determined:** onset; fairly, the reference lead; moderately, the half-time. **Weakly:** floor, level share, peak. **Not at all:** safe lead time, steepness.

**For the next researchers.** Ship a script that prints pace, height, the rate path and exposure from the JSON, and let the validator check `totalExposure`. Warn pandemic researchers that the fetch tool refuses many biosecurity pages; a one-line `curl` piped to `pdftotext` works. Say how to combine per-defence times into one half-time (I weighted by the share of the excess each removes). Write "JSON null" for `afterDependsOnLead`.

## 8. Not opened

RAND's screening history on rand.org (refused; read at Frontiers). NTI's "Risky Business" (403). The Scientist and GEN on screening law (refused), so "no statute enacted" rests on a search summary. Coefficient Giving's scale-up post (403). Blueprint Biosecurity's far-UVC report and RAND RR-A4999-1 in full. Full list in the JSON.

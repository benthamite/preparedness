# How the timing of AI should affect a household preparedness model

*Independent study, 29 November 2026. The default planning period is 1 January 2027 through 31 December 2031.*

## Summary

Use the reader’s automation year to place a transition in time. Start each hazard at its current local rate. As a capability spreads, distinguish the extra risk that persists while people have access to it from the extra risk that lasts only while defences, infrastructure or institutions are catching up. Once adoption levels off, the second component subsides. This gives fraud, a banking disruption and a pandemic different paths, even for readers who enter the same year.

**Earlier automation plausibly raises near-term exposure. It does not follow that a slower transition is safer in total.** In a 2026 forecasting panel, the median expert put the chance of a principally AI-caused catastrophe by 2050 at 1% under slow progress and 5% under rapid progress. Those worlds also have different capabilities by 2030. The forecasts cannot tell us how much more dangerous the *same* capability is when reached quickly. The endpoint was more than 10% of the world’s population dying in five years. [Read — LEAP Wave 9](https://leap.forecastingresearch.org/reports/wave9)

My proposed default gives a rushed transition a higher temporary peak and no permanent penalty for having been rushed. It gives the reader’s year a modest spread, with the same possible date used for every hazard in a given future. Software risks can rise well before cost-effective robotics. A separate survival calculation accounts for catastrophes in which the purchases have no value. The timing curves and their uncertainty ranges are design judgments. Today’s local incident rates are the part one can often estimate empirically.

The worked example illustrates the size of the decision at stake. For a one-adult household using an England and Wales fraud baseline, the model gives about **47%, 45% and 39%** chances of at least one fraud over five years in surviving worlds if the reader enters **2029, 2032 and 2045**, respectively. Only the starting prevalence comes from a survey. Show readers when changing a speculative assumption reverses a purchase ranking. A stable ranking can be informative even when the calculated probabilities have little claim to precision.

## 1. What path should each annual probability follow?

**Evidence.** US financial institutions reported suspected deepfake fraud before full automation. Conversely, a study of a hypothetical US grid disruption causing $100 billion in damage puts its scale about four orders of magnitude above recorded grid cyber incidents. It would be a mistake to start both curves at automation, or to infer a multi-day household outage from success on a software benchmark. [Read — FinCEN](https://www.fincen.gov/system/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf) · [Read — van der Merwe](https://www.governance.ai/research-paper/could-ai-enable-catastrophic-cyberattacks-on-the-us-power-grid)

**Judgment.** Forecast the onset of a specified household experience. A card payment failing once, losing all ordinary means of payment for a day, and being unable to withdraw savings for a week justify different purchases. Include effects of technology already available in the starting rate. Add only the change implied by future progress. Existing capabilities can also diffuse further while the frontier stands still.

For fraud and digital services, allow early rises followed by partial recovery. For pandemics, allow risk before automation and a lasting change in both occurrence and severity. For economic disruption and unrest, weight the period of adjustment more heavily. For conflict, allow political anticipation to precede economic deployment. Give terminal risk a finite transition component and a separate continuing rate. Section 10 supplies annual curves for each case.

**Unknown.** A year identifies neither today’s local rate nor the risk after automation. The same date could describe years of difficult robotics development after rapid software progress, or a broad acceleration shortly before the endpoint. A defensible numerical answer must disclose which history it assumes.

## 2. Does speed matter at the same capability level?

**Evidence.** Experts in LEAP often cited less time to adapt in rapid-progress worlds. A minority saw safety advantages from gaining stronger tools sooner. Trammell and Aschenbrenner distinguish risk incurred while society occupies a technological state from risk incurred through moving between states. Both mechanisms can operate together. The first source elicits beliefs and the second develops a formal model. [Read — LEAP](https://leap.forecastingresearch.org/reports/wave9) · [Read — *Existential Risk and Growth*](https://philiptrammell.com/static/Existential_Risk_and_Growth.pdf)

**Judgment.** Represent speed through what has actually had time to adjust. If protective coverage closes a constant fraction of its outstanding gap each year, a sector facing rapid change has a larger gap than one at the same level after a gradual approach. A slowdown then has a benefit even before retirement of any dangerous capability. For a bank, examples include rolling out verification and enrolling customers. For economic shocks, the analogous process is finding new employment or alternative suppliers. No extra multiplier for an early calendar year is needed.

The distinction matters when interpreting forecasts. Compare two worlds with identical capability, access, coverage and political conditions today. If speed acts entirely through those variables, their immediate risks are equal. A direct speed term on top of them would count adaptation twice. A race that permanently weakens oversight could create an additional channel, but requires its own evidence.

**Unknown.** I found no matched-capability estimate of a pace coefficient for these household outcomes. Timelines correlate with policy, investment and international competition. Conditioning on rapid progress does not establish the effect of deliberately accelerating it. [Read — FRI on conditional forecasts](https://forecastingresearch.org/research/ai-conditional-trees)

## 3. Is there a safe pace?

**Evidence.** NIST identifies operational costs, testing requirements and service availability as constraints on enterprise patching. That establishes real implementation work. It supplies no progress speed below which all organisations finish on time. A different counterexample comes from bargaining theory. Even a *slow*, persistent shift in relative power can produce conflict in Krainin’s model. [Read — NIST](https://csrc.nist.gov/pubs/sp/1800/31/final) · [Read — Krainin](https://doi.org/10.1017/psrm.2015.35)

**Judgment.** A particular system can keep up. If a protective reserve covers the next two years of changes, or each change waits for verified deployment before release, its mismatch risk can be zero over that interval. Under ordinary reactive adjustment with response time τ and a long steady capability ramp of slope v, the gap approaches τv. It becomes arbitrarily small as v falls. It remains positive for positive v. The time needed to complete one installation also differs from whether the overall queue of installations is growing.

**Unknown.** There is no established common threshold for software, vaccine access, labour markets and diplomacy. I would publish results for immediate adaptation as a sensitivity test and leave a universal safe speed out of the formula.

## 4. Can defence arrive first, and what remains?

**Evidence.** The G7’s 100 Days Mission credits vaccine research predating COVID-19 with accelerating the response. In a separate forecasting study, experts’ median estimate of a human-caused release in 2028 causing at least 100,000 excess deaths or $1 trillion in damage within three years was 0.3% at baseline and reached 1.5% under some capability assumptions. In a mitigation comparison, the forecast fell close to baseline, to 0.4%. These are global conditional judgments. The study did not observe five times as many epidemics or estimate the probability of illness in a particular home. [Read — G7 implementation report](https://www.gov.uk/government/publications/100-days-mission-first-implementation-report/100-days-mission-first-implementation-report-html) · [Read — Williams et al.](https://forecastingresearch.org/research/llm-enabled-biorisk)

**Judgment.** Yes. For example, independent account verification or improved indoor air can be in place before a new threat reaches users. These investments can address existing losses as well. Separate three possible outcomes of slow progress. The temporary gap may disappear. Mature technology may still make harmful activity cheaper or more widespread. And defences may reduce the *all-cause* rate below today’s level. The last possibility matters for a respirator just as much as an increase in disease risk does.

**Unknown.** There is no defensible universal positive floor for the AI increment. Conversely, extra calendar years do not ensure that institutions fund broadly available protection. The default retains part of the increase for several hazards. The sensitivity cases include zero lasting increase and net protection.

## 5. Does AI speed defence as much as offence?

**Evidence.** In DARPA’s AI Cyber Challenge, contestants’ systems found 54 distinct seeded vulnerabilities and generated patches for 43. US Treasury reported recovering over $375 million through an AI-enhanced fraud-detection process. Both are evidence of defensive capability. For a physical counterpoint, WHO reports that financing constraints and export restrictions delayed large-volume COVAX vaccine deliveries until the third quarter of 2021. [Read — DARPA](https://www.darpa.mil/news/2025/aixcc-results) · [Read — US Treasury](https://home.treasury.gov/news/press-releases/jy2620) · [Read — WHO](https://www.who.int/news/item/19-12-2023-covid-19-vaccinations-shift-to-regular-immunization-as-covax-draws-to-a-close)

**Judgment.** Ask what limits protection at the household. One improvement in a central payment service can protect millions of accounts quickly. In a utility, a technically sound fix still needs testing and an opportunity to install it. In public health, discovery, production, delivery and uptake are distinct. An AI improvement at the first stage has little effect on the last mile when that is where the delay lies. Conversely, an offender also needs access and opportunity. Technical sophistication on either side is an unreliable measure of net harm.

**Unknown.** There is no measured ratio of offensive to defensive speed across these systems. Even formal models of contests can change which side benefits most as resources grow. The model therefore uses a lag and a signed net-effect sensitivity, without estimating two unobservable productivity curves. [Read — Garfinkel and Dafoe](https://www.governance.ai/research-paper/how-does-the-offense-defense-balance-scale)

## 6. Which parts of the capability path stretch?

**Evidence.** In Grace et al.’s survey of 2,778 AI researchers, the aggregate median was 2047 under an “every task” framing and 2116 under an “all occupations” framing. Davidson’s compute model gives a median of about three years to go from automating 20% of cognitive tasks to almost all of them. It excludes much physical work. A 2026 study of US jobs estimated that robots could already perform many component tasks in limited settings, yet were cost-competitive for only 0.3% of job tasks. Each source measures something different. [Read — Grace et al.](https://arxiv.org/abs/2401.02843) · [Read — Davidson](https://coefficientgiving.org/research/what-a-compute-centric-framework-says-about-takeoff-speeds/) · [Read — Legate-Yang and Massenkoff](https://www.anthropic.com/research/what-work-can-robots-do)

**Judgment.** Treat the interval to full labour automation as an index of progress, not a measured fraction of jobs already automated. Put widely available digital tools early. Distinguish them from reliable deployment across infrastructure, widespread economic reorganisation and changes in the balance of power. None requires the very last physical occupation to become economical. Local disruption can also follow it. Leave defence deployment in calendar years so a two-year institutional process does not become ten times longer simply because someone enters a distant date.

**Unknown.** Neither a fixed-length final sprint nor a proportional stretch is established. As a structural check, hold the digital ramp at three years even when automation is distant. Separately, put most progress into the last three years. The first checks for a long robotics tail, the second for a long wait followed by rapid improvement. These alternatives have distinct implications for a purchase that expires in 2031.

## 7. Does a longer transition reduce total risk or its aftermath?

**Evidence.** Trammell and Aschenbrenner show how faster growth may bring safety technology forward and shorten exposure to existing dangerous states. Informal forecasts need not agree about size. In a 2022 elicitation thread, Eli Lifland put eventual AI existential risk at 60% conditional on AGI arriving in 2025–30 and 45% conditional on arrival after 2060. Those numbers express one person’s beliefs under a different milestone definition. [Read — Trammell and Aschenbrenner](https://philiptrammell.com/static/Existential_Risk_and_Growth.pdf) · [Read — Lifland](https://forum.effectivealtruism.org/posts/nYgw4FNpHf9bmJGEi/forecasting-thread-how-does-ai-risk-level-vary-based-on)

**Judgment.** Always name the endpoint of the comparison. Over five calendar years, later progress usually leaves fewer years of advanced exposure. Over the *whole transition*, a state-dependent hazard can accumulate more exposure when the transition is longer. Formally, let x denote capability and v its rate of change. If annual intensity is f(x)v^γ, crossing a fixed interval incurs cumulative intensity ∫f(x)v^(γ−1)dx. At constant speed, doubling speed doubles cumulative intensity for γ=2, leaves it unchanged for γ=1 and halves it for γ=0. Annual and cumulative effects can point in opposite directions.

There is a useful check on the default below. Over a complete rise and subsequent catch-up, the integrated gap equals τ for a unit rise at *any* pace. A rush gives a higher peak. It need not give more total gap-years. Losses that rise disproportionately at the peak, for instance because backup capacity is exhausted, would change this result. A rushed transition also leaves greater mismatch immediately afterwards. Permanent deterioration through conflict, institutional breakdown or lock-in is possible. I would test it separately from temporary catch-up.

**Unknown.** Neither the sign of the total effect nor an enduring penalty is identified. A comparison integrating a positive continuing hazard forever gives eventual occurrence probability one in every world. Compare through an explicit horizon or a fixed number of years after automation instead.

## 8. Which hazards need distinct treatment?

**Evidence.** The Financial Stability Board identifies common providers and correlated market behaviour as financial vulnerabilities. Research on the 2011 Japanese earthquake traced disruption to indirect suppliers and customers. In nineteenth-century England, Caprettini and Voth linked labour-displacing technology to unrest, with less unrest where alternative jobs were accessible. SIPRI identifies pathways to inadvertent escalation as well as roles for AI in arms-control verification. These results support attention to adoption, transmission and institutions. They provide no annual AI-driven household rates. [Read — FSB](https://www.fsb.org/2024/11/the-financial-stability-implications-of-artificial-intelligence/) · [Read — Carvalho et al.](https://bepp.wharton.upenn.edu/wp-content/uploads/2017/02/AE-S17-Tahbaz-Salehi.pdf) · [Read — Caprettini and Voth](https://brunocaprettini.com/wp-content/uploads/2021/01/swing.pdf) · [Read — SIPRI](https://www.sipri.org/sites/default/files/2020-06/artificial_intelligence_strategic_stability_and_nuclear_risk.pdf)

**Judgment.** Share the arithmetic for recurring household events. Vary what drives the curve and what counts as an event.

| Hazard                                                      | What determines the shape and the household loss                                                                                                                                         |
|-------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Moderate and severe pandemics                               | Changes in incidence and severity can differ. Use exclusive severity bands per pandemic and require local exposure. Better control can shift cases from severe to moderate.              |
| Cyber outages of power, payments, communications and retail | Use four local endpoints. A common service provider can affect several at once. Long outages depend on recovery capacity as well as the initiating incident.                             |
| Fraud                                                       | Current prevalence matters immediately. Faster verification may lower victimisation. Reimbursement changes loss per victim even if incidence stays constant.                             |
| Banking crises and supply shocks                            | Actual financial and supplier interdependence matters. Reorganisation creates transition exposure. Shared providers can leave persistent concentration risk.                             |
| Civil unrest                                                | Base the increment on disruption outrunning adjustment. Redistribution, alternative jobs and local political institutions can outweigh the technical pace.                               |
| Great-power and nuclear war                                 | Expectations of *relative* power can change before deployment. Escalation is conditional on political decisions. A geographically remote conflict can still affect access to essentials. |
| Existential catastrophe                                     | An absorbing event ends the value assigned to preparation. Separate transition risk from continuing risk, and remove terminal outcomes from ordinary purchase benefits.                  |

**Unknown.** Marginal probabilities do not determine joint losses. Cash helping with groceries during one payment-and-retail outage earns one grocery benefit. Stored water and a generator can substitute for each other in the same event. Estimate marginal benefits given the supplies already owned. Where joint frequencies are unavailable, test complete overlap and disjoint exposure for the shared loss, and flag rankings that depend on the choice.

## 9. Is the reader’s year exact?

**Evidence.** The expert survey’s aggregate distribution for full occupational automation puts 10% by 2037 and 50% by 2116. The framing difference is itself substantial. Near-term performance in the Existential Risk Persuasion Tournament did not significantly correlate with long-term risk estimates. Neither result calibrates an individual reader’s uncertainty. [Read — Grace et al.](https://arxiv.org/abs/2401.02843) · [Read — XPT accuracy follow-up](https://forecastingresearch.org/research/near-term-xpt-accuracy)

**Judgment.** Ask for “the year by the end of which you give full labour automation a 50% chance, assuming no catastrophe interrupts development.” This is a potential date. Conditioning on automation *actually happening* in 2045 would rule out extinction before then by definition. Use one date draw for all years and hazards. Calculate each path’s probabilities and benefits first, then average. Resampling every year creates histories that change their automation date midstream. Inserting the mean date into a nonlinear curve also gives different answers.

**Unknown.** One median says nothing about spread, asymmetry or a chance automation never arrives. Use the explicit three-date convention below, show the exact-date result alongside it, and stress-test stalled progress. Revisit the prior when new observations arrive.

## 10. A model that a household tool can implement

**Evidence and limits.** Disaster loss models distinguish hazard, exposure and vulnerability. For example, US electricity customers averaged 11 interruption-hours in 2024, with major events accounting for 80%. Those hours cannot be read as the probability of a day-long cyber outage. RAND’s robust decision-making approach tests choices across plausible futures. I would apply that principle to the ranking. The following coefficients are my proposed scenarios, not estimates endorsed by those sources. [Read — UNDRR](https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology) · [Read — EIA](https://www.eia.gov/todayinenergy/detail.php?id=66744) · [Read — RAND](https://www.rand.org/pubs/tools/TL320/tool/robust-decision-making.html)

**Clock and inputs.** Full labour automation means that systems, including robots where needed, could do essentially every job more cheaply than people. It does not require that employers have replaced their workers. Time t=0 is the start of 2027. Year n runs from t=n−1 to n. The horizon H defaults to 5 and can be any positive whole number of years. For a reader’s integer year T≥2027 set D=T−2026, so the central path reaches automation at the end of T. Use branch durations d=D/s, D, sD with weights ¼, ½, ¼. Preserve fractional years. Use s=2, testing 1–4. The middle branch preserves the elicited median. The discrete weights approximate a spread and should not be published as literal chances of particular years. Vary each symmetrically from zero to ⅓ with the balance on the centre. The concern slider c runs from 0 to 1, default ½. It alters magnitudes alone.

**Household event rates.** For each row h in the table, let p₀ be its current annual probability and b=−ln(1−p₀) its baseline intensity per year. In production, both p₀ and the AI increment must refer to the household’s locality, service dependencies and event definition, supplied by the tool’s data. If starting from a regional event intensity, multiply it by the fraction of exposed households meeting the threshold conditional on that event. With multiple event types sum these local intensities. A recent baseline can already contain AI-enabled events. The model estimates the *increment from here*, not the fraction of all fraud or outages attributable to AI today.

For a branch with duration d, let Z describe the rise in the hazard-relevant capability or deployment. Let B be the fraction of that rise to which institutions have adjusted. Both start at zero relative to today. Use

$$
 Z(t)=\min\{t/(fd),1\}^{k},\qquad B'(t)=(Z(t)-B(t))/\tau,\qquad G(t)=Z(t)-B(t).
$$

The positive gap G is the temporary exposure. Use τ=2 calendar years for all rows as a parsimonious default, testing 0–10, with B=Z for instant adjustment at τ=0. The parameter f is the fraction of the transition duration at which the row reaches full exposure. It can exceed one for adoption after automation. The exponent k places more change late when k>1. Both are interpolation choices. With scale A per year and lasting share r, set

$$
 \lambda_h(t)=b+cA\,[rZ(t)+(1-r)G(t)],\qquad
 p_{hn}(d)=1-\exp[-\int_{n-1}^{n}\lambda_h(t)\,dt].
$$

At c=0 ordinary hazards retain their starting rates. At c=1, A is the largest extra annual intensity if full exposure arrives before any adjustment. After catch-up the increase is cAr. For implementation, ∫G dt=τΔB on any interval. This also gives an independent check on numerical integration. The implied within-branch event process has deterministic intensity and independent increments. It counts repeated episodes, so long events should be charged once at onset with their subsequent losses included.

**Suggested settings.** These numbers make the model executable for an *illustrative* household with ordinary access to banking, utilities and shops. They are not a geographic average. The fraud baseline is an empirical person-level proxy for a one-adult household. Every other baseline below is a placeholder. The ranges are stress tests. Where a local estimate is missing, label the resulting rank as illustrative. A is shown in percentage points of *intensity* per year, so 16 means 0.16/year. For each A test zero to twice the listed figure, independently of c. For each f test half to twice its value, k from ½ to 3, and r from 0 to 1. These are editor settings, not additional reader inputs.

| Event hitting the household                     | p₀ % (range %) |  A |   f | k |   r |
|-------------------------------------------------|---------------:|---:|----:|--:|----:|
| Moderate pandemic                               |      1 (0.1–5) |  2 | .75 | 1 |  .5 |
| Severe pandemic                                 |     .3 (.02–2) |  1 |   1 | 2 |  .5 |
| Cyber-caused power outage                       |    .1 (.005–1) | .5 |   1 | 2 |  .5 |
| Cyber-caused payment outage                     |     .5 (.02–3) |  2 |  .5 | 1 |  .5 |
| Cyber-caused communications outage              |     .5 (.02–3) |  2 | .75 | 1 |  .5 |
| Cyber-caused retail outage                      |     .3 (.01–2) |  1 | .75 | 1 |  .5 |
| Fraud victimisation                             |     7.8 (3–12) | 16 |  .5 | 1 |  .5 |
| Banking crisis interrupts access to funds       |     .2 (.01–3) |  1 | .75 | 2 | .25 |
| Supply shock interrupts access to staples       |      1 (.1–10) |  3 |   1 | 1 | .25 |
| Civil unrest disrupts local activity            |    .5 (.01–10) |  2 |   1 | 2 |   0 |
| Conventional great-power war disrupts household |    .1 (.001–3) | .5 | .75 | 1 | .25 |
| Nuclear war disrupts household, surviving world |  .02 (.0001–1) | .1 | .75 | 1 | .25 |

For this example define outages as ≥24 hours without the ordinarily used service. Count cyber retail disruption when ordinary shops cannot complete sales. Count banking or supply disruptions when normal access fails for ≥3 days, unrest when normal local activity is interrupted for ≥1 day, and war when it causes displacement, injury or ≥3 days’ disruption. For pandemic episodes, use worldwide two-year excess mortality of .01% to below .1% for moderate and ≥.1% for severe, plus household illness or disruption lasting ≥3 days. These thresholds define the illustration. Replace them with the purchase catalogue’s actual loss bands and re-estimate p₀ and A together. Count a nuclear episode in the nuclear row. Partition wartime losses from resulting shortages before summing benefits. All-cause outages also need a separate non-cyber baseline.

**Terminal risk and aggregation.** On each branch use Zₓ=min(t/(.75d),1)². Give the transition a total terminal probability q=.001×300ᶜ in the absence of other terminal hazards. The slider endpoints are 0.1% and 30%, and its midpoint is 1.73%. These are judgments about crossing the transition, not estimates per year. For sensitivity, test sceptical endpoints of 0–1% and concerned endpoints of 5–60%. Use geometric interpolation for positive endpoints and linear interpolation when the low endpoint is zero. The default assumes a fixed risk per unit of transition progress, allowing high risk well before economical robotics. Add a continuing annual intensity .001c Zₓ and a background terminal intensity bₓ=.00005/year. Stress their coefficients over 0–.01/year and 0–.0005/year respectively, and vary the timing parameters as for the other rows. Survival to t on branch d is

$$
 S_d(t)=\exp[-b_x t+\ln(1-q)Z_x(t)-.001c\int_0^t Z_x(u)\,du].
$$

The ongoing rate allows further danger after transition. Holding it indefinitely is a long-horizon scenario assumption. Annual terminal probability among worlds still surviving at the start of year n is 1−ΣwS_d(n)/ΣwS_d(n−1). At fixed d, ordinary event probabilities refer to nonterminal outcomes and assume conditional independence from the terminal process. In a mixed forecast, the ordinary probability in year n conditional on surviving that year is ΣwS_d(n)pₕₙ(d)/ΣwS_d(n). Shared causes of terminal and nonterminal events belong in mutually exclusive outcome branches if that approximation materially affects a purchase.

Use the brief’s convention that a terminal event by H forfeits all preparation benefits. If Vᵢ(d) is the expected harm averted by item i in a surviving branch over its useful life within H, its score is ΣwS_d(H)Vᵢ(d) divided by its cost. For an item earning one incremental benefit Lᵢₕₙ per affected year, Vᵢ=ΣpₕₙLᵢₕₙ, using nonoverlapping losses. For a one-use item, weight by first-event probabilities instead. Costs, conditional losses, useful lives and existing coverage come from the purchase catalogue. A common survival factor applied after averaging cannot change the order of purchases. Keeping survival inside the average matters when a purchase pays off mainly in short-timeline worlds with lower survival. If value already realised before catastrophe should count, weight the benefit at delivery by survival to delivery instead.

**Worked example.** The Crime Survey for England and Wales estimated that 7.8% of people experienced fraud in the year ending March 2026. Use this as a proxy for one adult living alone. Fraud includes cases with reimbursement, so apply net harm per incident when valuing protection. In the preceding year’s survey, victims were fully reimbursed in 70% of incidents that involved financial loss. [Read — ONS prevalence](https://www.ons.gov.uk/peoplepopulationandcommunity/crimeandjustice/bulletins/crimeinenglandandwales/yearendingmarch2026) · [Read — ONS losses](https://www.ons.gov.uk/peoplepopulationandcommunity/crimeandjustice/articles/natureoffraudandcomputermisuseinenglandandwales/yearendingmarch2025)

Set c=.5, giving b=.08121/year and cA=.08/year. For T=2032 the central d=6, so fraud exposure rises over three years. During 2027, ∫Z=1/6 year and ∫G=.14204 year. The annual probability is 1−exp[−.08121−.04(1/6+.14204)]=8.93%. From the 2027 column through the first five-year total, the table holds the date exact. The last averages the three dates, weighting by horizon survival, and uses 1−exp(−∫₀⁵λ) on each branch.

| Entered year |   2027 |   2028 |   2029 |   2030 |   2031 | Year after automation | Any in five years | Any in five years, date uncertain |
|--------------|-------:|-------:|-------:|-------:|-------:|----------------------:|------------------:|----------------------------------:|
| 2029         | 10.05% | 13.30% | 12.93% | 12.34% | 11.98% |                12.34% |            47.60% |                            47.35% |
| 2032         |  8.93% | 10.88% | 12.50% | 12.85% | 12.29% |                11.74% |            45.71% |                            45.05% |
| 2045         |  8.16% |  8.78% |  9.31% |  9.78% | 10.21% |                11.42% |            38.45% |                            38.99% |

With no increment, the five-year probability is 33.37%. All three default paths eventually approach 11.42% per year. The two decimal places allow arithmetic checks. Their precision is not predictive. To see the decision consequence, suppose a one-use safeguard would avert $100 on the first fraud and cost $42 today. Joint probabilities of survival and fraud are 46.44%, 44.35% and 38.84%. Under these illustrative payoffs, the first two dates clear break-even and the third does not. The ONS figures alone cannot justify that purchase.

**Which rankings should be trusted?** Recompute each ranking under the parameter ranges and a short list of structural alternatives. For a long robotics tail set fd=min(fd,3 years) for fraud and digital services. For a late sprint replace t/(fd) with the fraction completed in the last min(3,fd) years of that ramp, zero beforehand. Test no further progress by moving 10% of prior mass proportionally to a branch with every Z=0. Also test continuing diffusion of existing digital tools on that branch using their three-year ramp. For a durable defensive advantage replace the lasting term cArZ with −.5bZ while retaining the transient term. For lasting institutional damage, hold the gap at its peak after the ramp as an adverse bound. Apply these switches separately and in combinations capable of reversing a ranking. They are unweighted scenarios. Show the assumption at the first reversal and the dollar cost of choosing the wrong item. Across an unstable pair, report both items and the crossover instead of a definitive ordering.

## What I am least sure of

The weakest link is the conversion from a global development to the change in a specific household’s event rate. The proposed amplitudes and the post-transition terminal rate have much less support than the existence of defensive deployment delays. A new local dataset on outage durations or net fraud losses could change a purchase ranking more than a better estimate of the automation date. I would spend the next measurement effort on whichever missing local quantity changes the first purchase. I would not use this tool to forecast international strategy, model attack pathways, or infer the probability of extinction from a fraud or software benchmark.

## Sources I could not open

The [GreaterWrong forecasting-thread mirror](https://ea.greaterwrong.com/posts/nYgw4FNpHf9bmJGEi/forecasting-thread-how-does-ai-risk-level-vary-based-on) was unavailable. The original thread was read. One route to the [XPT full report](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf/) also exceeded the retrieval size limit. The [Cambridge supply-chain paper deposit](https://doi.org/10.17863/cam.7827) failed, and the authors’ Wharton copy was read. The [NBER landing page for working paper 35276](https://www.nber.org/papers/w35276) and two FDIC pages on the 2023 bank failures returned access errors. No claim relies on those inaccessible pages. [FDIC testimony](https://www.fdic.gov/news/speeches/2023/spmar2923.html) · [FDIC release](https://www.fdic.gov/news/press-releases/2023/pr23017.html)

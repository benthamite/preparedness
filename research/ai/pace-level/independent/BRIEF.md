# Independent study: how should a household-risk model treat the timing of advanced AI?

Today is 29 November 2026. You are asked for an independent answer. Other people have already proposed designs for this problem; you are deliberately not shown them, so that your answer is not anchored on theirs. Do not look for them: do not open any directory named `preparedness` on this machine or any GitHub repository of that name, and do not read files outside your working directory. Work only from the public literature, your own search, and your own reasoning.

## The problem

A tool ranks household emergency-preparedness purchases (stored water and food, respirators, cash, a generator, backups and so on) by expected harm averted per dollar. For that it needs, for each hazard, the yearly probability that the hazard strikes the household over the reader's planning horizon (five years from the start of 2027 by default; the reader can lengthen it).

Advanced AI is expected to change some of these probabilities: severe and moderate pandemics; cyber-caused outages of power, payments, communications and retail; AI-enabled fraud; banking crises and supply shocks; civil unrest; great-power and nuclear war. Separately, an existential catastrophe would make all preparation worthless, so its probability over the horizon scales everything.

The reader supplies only two things:
1. One year: their estimate of when full labour automation arrives (AI systems, with robots where needed, able to do essentially every job more cheaply than people).
2. How concerned they are about AI risk, on a slider from a careful sceptic to a highly concerned view. This sets magnitudes. The way risk depends on timing should be a model all readers share.

The tool must turn that one year into a path of yearly probability for each hazard, from 2027 to the automation year and after it. The designer's starting intuitions, which you should test and not assume: earlier automation is riskier; the further away automation is, the more gradually risk should build; and how fast capabilities advance may matter separately from how far they have got.

## Questions

1. Given only a year of full labour automation, how should the yearly probability of each AI-driven hazard move from now to that year, and afterwards?
2. Does the risk at a given capability level depend on how fast that level was reached? Through what mechanisms, and in what functional form?
3. Is there a pace of progress slow enough for institutions and defences to keep up, so that this part of the risk vanishes?
4. With slow progress, can defence be built ahead of the matching offence? In the limit, is the risk eliminated, or does a residual remain?
5. Does AI speed up defence as much as offence, and where is the bottleneck?
6. What does the capability path look like between now and full automation? Does it stretch with the timeline, or are some phases fixed in length? Where on it do the dangerous capabilities for each hazard fall?
7. Over the whole transition, does total risk rise or fall with a longer timeline? Does a rushed transition leave a worse world afterwards?
8. Do the hazards (pandemics, cyber outages, fraud, banking crises, unrest, war, existential catastrophe) share one structure, or do some need their own?
9. Should the reader's year be treated as exact or as the middle of a distribution?
10. What is the simplest model a household tool should use? Which of its figures have evidence, which are guesses, and what should it not try to model?

## How to work

- Search the academic and informal literature yourself (economics of existential risk and growth, AI timelines and takeoff models, offence-defence and adaptation literature, hazard-specific risk models, conditional forecasts, decision-making under deep uncertainty). `sources.txt` in your working directory is a bare list of URLs others found relevant, without commentary; use it as a starting point, not a boundary, and do not assume the list favours any answer.
- For every answer separate (a) what sources say, with URL, marked "read" only if you opened the page and saw the claim, (b) your own judgment, and (c) where there is no evidence. Never present a guess as a finding.
- Disagree with the designer's intuitions wherever the evidence or the logic does.
- For question 10 write the model down completely: formulas, every figure it needs, a suggested value and range for each, and a worked example for one hazard at automation years 2029, 2032 and 2045.
- Do not put personal or project-identifying details in web requests. Do not clone repositories. Do not run git commands.

## Deliverable

Write one file, `answer.md`, in your working directory (about 4,000 words): a half-page summary, then the ten answers, the model, the worked example, what you are least sure of, and sources you could not open. Your final message: a 20-line summary.

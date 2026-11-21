# Research brief: AI-driven risk as pace risk and level risk

This brief replaces `research/BRIEF-AI-LEADTIME.md`. Read `MODEL.md` (section 9,
"Advanced AI"), `research/BRIEF.md`, `research/BRIEF-AI.md`, the AI research
file for your hazard (`research/ai/ai-*.json`) and the earlier lead-time study
(`research/ai/ai-leadtime.json` and `.md`, with its check
`ai-leadtime.check.md`) first. The rules for numbers apply unchanged: every
quantity is a `{lo, mid, hi, tag, basis}` triple, `lo` and `hi` the 5th and
95th percentiles, tagged `data`, `derived` or `guess`, with its sources in
`basis`; never a guess presented as data. Most of what is asked here has no
direct source. Say so, reason from what exists, tag it `guess`, and give wide
ranges.

You study **one hazard**: `HAZARD` (named in your task). Other researchers
study the others with this same brief.

## The reader's inputs

The reader gives two things:

1. **The year of full labour automation**, A: the year by which AI systems
   (with robots where needed) can do essentially every job more cheaply than
   people. Let S = 2027 (the model's start) and L = A − S, the lead time.
2. **How concerned they are**, a slider from a careful sceptic to a highly
   concerned view. It picks a point between the `lo`, `mid` and `hi` of the
   existing rates (`now`, `transition`, `after`) and of `pExistential`. You do
   not touch that spread: your figures are about the *shape* of the risk over
   time, which all readers share, and their `lo`/`hi` are your own 5th and
   95th percentiles about that shape.

## The model

AI raises a hazard's yearly probability above its `now` rate in two ways.

**Pace risk** comes from capabilities changing faster than institutions,
defences and people can adjust: patching, regulation, procurement, labour
markets, arms-control arrangements. It depends on how fast capabilities move,
not on how far they have got. Below some pace it is zero, because adjustment
keeps up.

**Level risk** comes from what attackers can do with capabilities at a given
level, against the defences actually in use at that time. AI builds both. If
progress is slow, defenders have time to develop and deploy the matching
defence before (or soon after) the offensive capability appears, including by
deliberately advancing defensive capabilities first (differential
development). So level risk falls with lead time. It need not fall to zero:
defence must reach everyone (every utility, hospital, bank, border), while
attack needs one actor; and differential development needs labs, open-weight
releases and rival states all to favour defence. What remains with very slow
progress is the hazard's **floor**.

Slow progress does not raise the yearly level risk at a given capability; it
means more years spent at each level. Whether total exposure over the whole
transition rises or falls with L is therefore a result of your figures, not an
assumption.

### Formulas

Capabilities progress steadily from today to automation: the fraction of the
road covered at time t is c(t) = (t − S)/L, and the pace is 1/L per year.
`L_ref` is the lead time the existing `transition` figures assume (5 years in
the earlier study; confirm or revise it for your hazard). Δ = `transition` −
`now`, the existing excess at the reference lead time.

For S ≤ t < A:

    rate(t) = now + Δ × [ (1 − λ) × pace(L) + λ × height(L) × hump(c(t)) ]

- λ, the **level share**: the fraction of Δ that is level risk at L_ref.
- pace(L) = max(0, (1/L − 1/L0) / (1/L_ref − 1/L0)) ^ k, equal to 1 at L_ref.
  - L0, the **safe lead time**: the lead time at which progress is slow enough
    for pace risk to vanish. Give a very large number (say 1000) if it never
    does.
  - k, the **steepness**: k = 1 means pace risk proportional to the excess
    pace; k > 1 means crises come from systems being overwhelmed, so doubling
    the pace more than doubles the risk.
- height(L) = f + (1 − f) × 2 ^ (−(L − L_ref)/h), the level hump's height
  relative to L_ref.
  - f, the **floor**: the share of the reference height left with very slow
    progress.
  - h, the **defence half-time**: the extra years of lead time that close half
    the remaining gap between the reference height and the floor. For L <
    L_ref the height exceeds 1; say if it should be capped.
- hump(c): the shape of level risk over the road to automation, normalised so
  that its average over c from 0 to 1 is 1. Give it as `onset` (the value of c
  where level risk starts; 0 if it is already present) and `peak` (where it
  reaches its maximum); it rises linearly from onset to peak and stays flat to
  c = 1.

After A, the existing `after` rate applies, with the turbulent excess fading
out as now (MODEL.md section 9). Say if your hazard's post-automation rate
should depend on L.

### What you supply, each as a triple

`referenceLeadYears`, `levelShare` (λ), `safeLeadYears` (L0), `steepness` (k),
`floor` (f), `defenceHalfTime` (h), `onset`, `peak`.

For existential risk, the same eight figures apply to `pExistential`, spread
as a yearly hazard over the road to automation.

## Questions to answer for your hazard

1. Which actors and capabilities drive the AI excess, and which defences
   counter them? How long does each defence take to develop, and separately to
   deploy to everyone who needs it?
2. How much of the excess is pace (adjustment lag) and how much level (attack
   ahead of defence)? What does the existing `after` rate, at full capability
   after the transition, imply about the floor?
3. Does the attack or the defence side gain more from targeted training (clear
   success signals, the same skill used on both sides, as in finding
   vulnerabilities)? Does uneven ("spiky") progress change your figures, and
   how?
4. What historical cases show how fast defence caught up with a new offensive
   capability, and whether a residual risk persisted (cybercrime after the
   internet, fraud after the telephone, nuclear risk after 1945, biosafety
   after recombinant DNA)? Say how far each transfers to a case where defence
   is itself automated.
5. Over the whole road to automation, does the total excess exposure rise or
   fall with L under your figures? Give it for L = 3, 5, 15 and 60, and say
   whether you believe the result.
6. Does the steady-progress assumption matter for your hazard? If most
   capability gains came in the last few years before A, how would your figures
   change?

Forecasts conditional on AI timelines, where any exist, are the most direct
evidence; say if you find none.

## Deliverables

Write two files into `research/ai/pace-level/`: `HAZARD.json` and `HAZARD.md`.

```json
{
  "kind": "aiPaceLevel",
  "group": "ai-pace-level",
  "hazard": "HAZARD",
  "method": "a paragraph: how you went from the evidence to the figures",
  "referenceLeadYears": Q, "levelShare": Q, "safeLeadYears": Q, "steepness": Q,
  "floor": Q, "defenceHalfTime": Q, "onset": Q, "peak": Q,
  "afterDependsOnLead": "null, or a description of how and why",
  "totalExposure": [{"leadYears": 3, "relativeToReference": 0.0}, "... 5, 15, 60"],
  "drivers": [{"actor": "…", "capability": "…", "defence": "…", "developYears": Q, "deployYears": Q}],
  "evidence": [{"claim": "…", "source": "URL or citation", "verified": true}],
  "blockedSources": ["URL: what it would have told us"],
  "openQuestions": ["…"],
  "briefFeedback": ["what in this brief was unclear, wrong, missing or unworkable"]
}
```

`verified` is true only for a claim you read on the fetched page or document
yourself. The `.md` file (at most about 2,000 words) gives the method, the
drivers, the figures with their reasoning, the total-exposure results, the
figures you are least sure of, and a section **Feedback on the brief**: what
the model's form gets wrong for your hazard, parameters it lacks or does not
need, and what the next researchers should be told.

Validate with `node tools/validate-research.mjs research/ai/pace-level/HAZARD.json`
and fix every error. Write files with the Write tool, not shell redirection
or heredocs, and run only single-line commands. Write nothing else to disk. Do not run git
commands that change anything.

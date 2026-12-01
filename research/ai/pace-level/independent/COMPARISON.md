# Two independent answers compared

29 November 2026. `BRIEF.md` (ten questions, no mention of any existing design)
and `sources.txt` (167 bare URLs) were given to a fresh Claude agent
(`answer-claude.md`, script `answer-claude-model.py`) and to Codex
(`answer-codex.md`). Each worked in a folder outside this repository and was
told not to open it. Limits on the independence: both started from the same
source list, which includes the papers our own reviews leaned on; each is a
single run; the magnitudes in both are their own placeholders.

## Where both agree

| Question                       | Both say                                                                                                                                                                                                        |
|--------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Form                           | Risk = a lasting share of the capability that has arrived + the part defences have not yet caught up with. Claude: `E = L(t) − (1 − ρ)·L(t − lag)`. Codex: `B′ = (Z − B)/τ`, `λ = b + cA[rZ + (1 − r)(Z − B)]`. |
| Pace                           | It matters only through that catch-up gap. No separate pace term: Codex says one would count adaptation twice.                                                                                                  |
| Total over the transition      | The catch-up part is the same at any pace. A rush gives a higher peak, not more in total. The lasting part grows with years spent. So "earlier is riskier" holds per year and not in total.                     |
| Safe pace                      | None. The gap shrinks smoothly as pace falls and never reaches zero.                                                                                                                                            |
| Defence                        | Runs on calendar time. AI speeds invention on both sides; deployment is the bottleneck.                                                                                                                         |
| Defence ahead of offence       | Possible, by months, where someone deploys it. Not a parameter in either model.                                                                                                                                 |
| Start                          | Digital and biological risks rise well before full automation; some of the rise is already in today's rates.                                                                                                    |
| Rushed transition, worse world | Possible; neither builds it in.                                                                                                                                                                                 |
| The year                       | Treat it as a median. One date draw shared by all hazards. Spread of about half to double the lead (Codex: ÷2, ×2 with weights ¼, ½, ¼; Claude: lognormal, σ = 0.7).                                            |
| Existential risk               | Its own calculation, not a multiplier; some of it falls after the automation year.                                                                                                                              |

## Where they differ

| Topic                        | Claude                                                                                                       | Codex                                                                                                                     |
|------------------------------|--------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| Road shape                   | Two segments: an approach that stretches and a final ramp of 0.3 × lead, within 2 to 6 years.                | Proportional by default. "Neither a fixed-length final sprint nor a proportional stretch is established"; test both.      |
| 2027 level                   | 25% of eventual uplift already arrived and undefended, so a late-year reader's risk *falls* until the 2040s. | Today's rate already contains it; model only the increment from here.                                                     |
| Banking, supply, unrest, war | Same form, longer lag, risk rising faster than pace (exponent about 1.5, theory only).                       | Same form, later and steeper ramp; cites a model in which slow shifts also cause war.                                     |
| Lasting share                | Per family: 0.1 cyber (sign uncertain), 0.15 pandemic, 0.3 fraud.                                            | 0.5 for most, 0 for unrest; test from net protection to 1.                                                                |
| Survival                     | Product of yearly survival, applied after averaging.                                                         | Weight each date branch by its own survival before averaging: items that pay off in short-timeline worlds are worth less. |
| Robustness                   | Not covered.                                                                                                 | Report the assumption at which a ranking first reverses and its dollar cost.                                              |

## Against the 19 decisions of this session

- **Confirmed:** the gap form (1); proportional to pace (2); thresholds before
  2027 (4); a constant lasting share (6); fraud and unrest in the common form
  (9); no built-in penalty for a rush (11); the year as a median (13).
- **Simpler than we had it:** neither uses a figure for defence starting ahead
  (5), two half-times with an AI speed-up (7), or a safe pace for war (8).
  Each uses one calendar catch-up time.
- **Narrower:** both spread the year by about a factor of two, against the
  quarter-to-eight-times shape taken from published forecasters (13).
- **Unsettled:** the fixed final phase (3). One for, one says test both.
- **New:** unanswered capability already present in 2027; existential risk
  continuing after automation; survival computed inside each date branch.

# What was done with the independent review

30 November 2026. The review is `CODEX-REVIEW.md` (Codex, gpt-6.2-astra, xhigh
effort; one pass on `SPEC.md` at commit 055e29b). I checked each finding against
the code and the tests. "Accepted" means the model or the specification was
changed. Findings that would change one of the owner's fixed decisions are put
to the owner, not folded in.

| # | Finding | Checked | Outcome |
|---|---|---|---|
| 1 | Sizes are matched to a period the research did not define | True: `BRIEF-AI.md` lines 33–35 give five years from AGI, including ASI | Accepted in part. The research's five years, with the fall after superintelligence, is now the default, and the earlier window is kept as an option. Which to use is for the owner: both strain the research, which did not assume the zero-risk rule. The two unsourced assumptions (mid-2029; AGI one year before) are now stated as such. |
| 2 | Invalid sizes and probabilities above 100% reach the result | True: reproduced | Accepted. `calibrate` solves the size without dividing by `tr − now` and returns a reason when none is valid; `path` and `listWeight` refuse; `validate` checks probabilities across dates. |
| 3 | The quantity the list ranks is not defined: local baseline, survivable share, joint survival, the work-value cutoff | True | Accepted. `householdRate` and `listWeight` define it, with a test of the joint average. The work-value cutoff is listed in the specification as still to be decided by the owner. |
| 4 | "Faster is never worse in total" is false for payments | True: reproduced (19.0 against 7.8 at power 2) | Accepted. The claim is withdrawn in `REVIEW.md`; the test now includes payments, fraud and the concerned view, uses signed totals, and checks the backlog identity. The anchor for the power is unchanged, as the reviewer advised. |
| 5 | The reported floor cannot be reached at partial capability | True | Accepted. The floor now removes only the old risk that defences have removed at that level; a test checks that a stalled path settles on it. The smoothing that capped progress at 0.99 is gone. |
| 6 | Progress slows for near dates and stalls after the milestone | True | Accepted. Progress is steady where the last phase would exceed half the time; the cap is removed. The share of progress before the last phase remains unsourced. |
| 7 | Reader's dates not honoured; ten dates too few | True: 2.48 against 2.69 for a wide curve | Accepted. Thirty dates; inputs validated; the floor documented. |
| 8 | Tests cover seven hazards, one place, and no direction check | True | Accepted in part. All fifteen hazards, three places and three views are tested for validity. A direction check against the literature is recorded as a requirement for the research validator, not built. Strong-rules fraud has no sizes to test. |
| 9 | The existential forecast and reader override are underspecified | True | Accepted in part. The event, the peak relative to superintelligence and the tail are specified; the table shows the chance averaged over the curve. Which event ends household value, and the one-year shift of the old table, remain the owner's to confirm. |
| 10 | The "no change" case worked by coincidence | True | Accepted, through the general solution in 2. |
| 11 | Grid, integration and input defects | True: reproduced | Accepted. The grid extends to the horizon; the reference check is a separate integration; inputs are validated. The delivered curve is still a fine piecewise-linear interpolation; the smoothness test now runs on it. |
| 12 | The sensitivity study does not show which figures matter for purchases | True | Accepted as a limit. `REVIEW.md` now says so. Measuring the effect on the ranking is deferred until the model is in the engine. The reviewer's research priorities are recorded. |
| — | Keep choice A; treat choice D as a separate hypothesis | Agreed | Recorded in the specification. |

Nothing in the review required changing a fixed decision. The reviewer flagged
one tension between two of them (7, the zero-risk rule, and 10, sizes from the
existing research), which is finding 1.

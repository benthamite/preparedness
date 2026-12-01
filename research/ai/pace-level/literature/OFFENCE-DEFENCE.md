# Offence and defence under advanced AI: synthesis

29 November 2026. From three reviews, about 130 sources opened between them:

- `offence-defence-theory.md`: how the balance is defined and modelled; general criteria.
- `offence-defence-adversarial.md`: cyber (payments, retail, communications, grid), biology, fraud.
- `offence-defence-other-hazards.md`: banking, supply, unrest, war, and natural and everyday hazards.

Each file marks what was read and separates the reviewer's inferences. Many pages
were read through a summarising fetch tool, so quotations need rechecking before
print. I did not re-open the sources. Almost every timing and size figure in the
three files is the reviewer's judgment, tagged as such.

## The question

The owner had assumed that AI raises every risk until superintelligence. Is that
right, hazard by hazard? And is "two curves per hazard, offence and defence" a
sound way to model it?

## Findings

**1. Two curves are a published form.** Garfinkel and Dafoe's software model
(read in full) is attack coverage × (1 − defence coverage). With both sides
growing together, harm is a hump that peaks when defence covers half the surface
and falls to zero at full coverage.

**2. The hump is not general.** It needs four things: a complete fix exists for
each weakness; the attack surface is finite and can be covered; until it is, the
attacker finds gaps; one gap is enough to hurt. Where the surface cannot be
covered (their missile model), offence wins at any scale. The literature's
consensus is persistent offence for biology, missiles, drones and nuclear
weapons.

**3. The assumption holds for some hazards and fails for others.**

| Hazard                             | AI's lasting effect before superintelligence                     | Why                                                                         |
|------------------------------------|------------------------------------------------------------------|-----------------------------------------------------------------------------|
| Payments outage                    | Rises, then falls below today's rate on roads over about 4 years | Few operators, regulators, same skill both sides                            |
| Retail and ordinary firms' systems | Rises, then settles above today's                                | Long tail of firms that patch late                                          |
| Communications outage              | Rises                                                            | Old network equipment, weak regulation                                      |
| Cyber blackout                     | Rises to the end, from a low base                                | Thousands of utilities; a quarter of flaws have no patch                    |
| Pandemic, deliberate               | Rises to the end                                                 | Design is cheap, defence is physical                                        |
| Fraud, strong central rules        | Flat or falling                                                  | Singapore's losses fell about 18% in 2025; UK impersonation losses fell 12% |
| Fraud, scattered rules             | Rises, no peak                                                   | US losses rose 25%                                                          |
| Banking crisis                     | Rises                                                            | Debt-financed AI boom, faster runs                                          |
| Civil unrest                       | Rises, years after displacement                                  | Slow adjustment                                                             |
| Great-power war                    | Mixed early, rises in the last phase                             | Cheap drones favour defence now; power shifts late                          |
| Nuclear war                        | Rises                                                            | Accident risk now; fear for arsenals' survival late                         |
| Storms, floods, heat, earthquakes  | Lowers the harm, not the chance                                  | Better forecasts and warnings                                               |
| Wildfire, seasonal illness         | Lowers the chance slightly                                       | Detection                                                                   |
| Ordinary power cuts                | Rises now, falls late                                            | Data-centre load now; better maintenance later                              |

**4. What separates the cases.** In the data, the deciding factor is whether
defenders are few and central or many and scattered: Singapore against the
United States in fraud, payments against the grid in cyber. "Same skill on both
sides" explains why cyber can turn at all and biology cannot. A finite attack
surface matters less than expected, because the binding step is deploying fixes.

**5. Attackers are ahead in cyber today.** Verizon's 2026 report: exploitation
is the top way in; the share of known-exploited flaws fully patched fell from
38% to 26%. Of 530 serious flaws disclosed by one AI discovery programme, 75
were patched by May 2026. The one expert panel over time (cyber) puts the
balance at 34, 44 and 50 out of 100 at 2, 5 and 10 years, where 50 is parity:
offence first, then parity, not defence ahead.

**6. Defence runs on calendar time.** Every source that gives a defence
timescale gives it in years, not in capability: patch windows, procurement,
regulation, stockpiles. Offence follows capability. So a short timeline leaves
defence behind automatically.

**7. For natural hazards AI changes the harm, not the chance.** Nothing suggests
AI alters how often storms or earthquakes happen. The gains measured so far are
small, and the last step binds: one flood-alert pilot had no effect until
volunteers carried the alerts door to door.

**8. Two channels do not fit state-or-transition.** If AI progress stalls, the
debt-financed AI investment boom reprices: banking risk goes up when progress
stops. And data-centre demand raises outage risk through the pace of building,
not through capability.

**9. Full coverage at superintelligence.** The sources support it for finite
digital surfaces. For biology and nuclear weapons they expect safety from
prevention, surveillance and deterrence, not from a defence that blocks every
attack. This bears on how the owner's rule (all risk to zero after
superintelligence) is read, not on whether it holds.

## What this means for the model

- Give each hazard an offence curve on the road and a defence curve in calendar
  years (when deployed defence covers half of what has arrived), plus the share
  still uncovered when superintelligence arrives.
- Hazards with no attacker get a help curve only.
- Help for natural hazards acts on harm, which the engine holds separately from
  the chance of the event.
- Fraud depends on the country's rules, and the engine already has figures by
  country.
- The existing split of cyber into four hazards (blackout, payments,
  communications, retail) is the right grain.

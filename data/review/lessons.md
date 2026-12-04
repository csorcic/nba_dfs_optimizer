# Lessons across 21 slate(s)

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 12.1% of players beat their ceiling (target 10%); 84.3% landed inside floor–ceiling (target 80%).
- Smash rate is 14.1% overall; highest for minutes bump 4 min+ (20.0%, 45 players).
- Ownership estimate misses real %Drafted by 3.97 points on average (bias +0.0) over 3 slate(s).

## Recommended changes

### Consider a 3-player game stack in GPPs

100.0% of winning lineups had 3+ players from one game (3 lineups). Your GPP default doesn't require a stack.

- Before: stack_min_players 0
- After: stack_min_players 3
- Setting: `optimizer.stack_min_players`

## Ceiling calibration by salary

| Salary | Players | Over ceiling | Inside range |
|---|---|---|---|
| under $4K | 866 | 16.5% | 80.4% |
| $4-6K | 905 | 10.5% | 85.5% |
| $6-8K | 458 | 8.7% | 87.8% |
| $8K+ | 199 | 8.5% | 87.9% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 2605 | 13.4% | 0.95x |
| 1-4 min | 470 | 17.2% | 1.22x |
| 4 min+ | 45 | 20.0% | 1.42x |

Average smash rate 14.1%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 1037 | 12.2% | 0.86x |
| 110-116 | 1241 | 14.9% | 1.06x |
| 116-122 | 759 | 15.3% | 1.09x |
| 122+ | 83 | 14.5% | 1.03x |

Average smash rate 14.1%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 1475 | 8.3% | 0.59x |
| $4-6K | 953 | 19.4% | 1.38x |
| $6-8K | 475 | 19.8% | 1.41x |
| $8K+ | 217 | 17.5% | 1.24x |

Average smash rate 14.1%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 586 | 12.5% | 0.89x |
| PF | 529 | 14.0% | 0.99x |
| PG | 855 | 14.2% | 1.01x |
| SF | 598 | 12.2% | 0.87x |
| SG | 552 | 17.8% | 1.26x |

Average smash rate 14.1%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 21 | 0.81 | 1.81 | 66.7% | 30.0% |
| Contest winners | 3 | 1.0 | 1.33 | 100.0% | 0.0% |

Your GPP stack default: off.

## Ownership estimate vs real

| Salary | Players | Avg miss | Bias |
|---|---|---|---|
| under $4K | 216 | 1.39 | -0.41 |
| $4-6K | 170 | 4.66 | -2.08 |
| $6-8K | 81 | 5.49 | +0.32 |
| $8K+ | 38 | 12.3 | +10.93 |

Bias + means we guessed too high.

_Recommendations only. Nothing in config/settings.yaml is changed until Chris approves it._

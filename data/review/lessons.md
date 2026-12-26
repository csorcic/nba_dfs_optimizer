# Lessons across 31 slate(s)

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 11.4% of players beat their ceiling (target 10%); 85.2% landed inside floor–ceiling (target 80%).
- Smash rate is 13.8% overall; highest for minutes bump 4 min+ (20.0%, 45 players).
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
| under $4K | 1269 | 15.3% | 82.0% |
| $4-6K | 1214 | 9.7% | 86.0% |
| $6-8K | 651 | 8.1% | 88.5% |
| $8K+ | 284 | 8.5% | 88.7% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 3710 | 13.4% | 0.97x |
| 1-4 min | 666 | 15.8% | 1.14x |
| 4 min+ | 45 | 20.0% | 1.45x |

Average smash rate 13.8%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 1576 | 12.4% | 0.9x |
| 110-116 | 1751 | 14.3% | 1.03x |
| 116-122 | 995 | 15.4% | 1.11x |
| 122+ | 99 | 12.1% | 0.88x |

Average smash rate 13.8%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 2165 | 7.9% | 0.57x |
| $4-6K | 1276 | 19.5% | 1.41x |
| $6-8K | 677 | 19.8% | 1.43x |
| $8K+ | 303 | 18.5% | 1.34x |

Average smash rate 13.8%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 838 | 12.4% | 0.9x |
| PF | 737 | 14.8% | 1.07x |
| PG | 1213 | 14.3% | 1.03x |
| SF | 846 | 11.7% | 0.85x |
| SG | 787 | 16.0% | 1.16x |

Average smash rate 13.8%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 31 | 0.94 | 1.87 | 71.0% | 23.3% |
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

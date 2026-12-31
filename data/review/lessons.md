# Lessons across 35 slate(s)

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 11.3% of players beat their ceiling (target 10%); 85.2% landed inside floor–ceiling (target 80%).
- Smash rate is 13.7% overall; highest for salary $4-6K (19.6%, 1436 players).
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
| under $4K | 1475 | 15.6% | 81.6% |
| $4-6K | 1369 | 9.1% | 86.5% |
| $6-8K | 745 | 7.8% | 88.5% |
| $8K+ | 314 | 8.6% | 88.9% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 4199 | 13.4% | 0.98x |
| 1-4 min | 772 | 15.2% | 1.1x |
| 4 min+ | 64 | 18.8% | 1.36x |

Average smash rate 13.7%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 1818 | 12.3% | 0.89x |
| 110-116 | 2003 | 14.3% | 1.04x |
| 116-122 | 1115 | 15.2% | 1.11x |
| 122+ | 99 | 12.1% | 0.88x |

Average smash rate 13.7%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 2494 | 7.9% | 0.58x |
| $4-6K | 1436 | 19.6% | 1.43x |
| $6-8K | 772 | 19.6% | 1.42x |
| $8K+ | 333 | 18.3% | 1.33x |

Average smash rate 13.7%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 969 | 12.3% | 0.89x |
| PF | 822 | 15.0% | 1.09x |
| PG | 1381 | 14.3% | 1.04x |
| SF | 959 | 11.4% | 0.83x |
| SG | 904 | 15.8% | 1.15x |

Average smash rate 13.7%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 35 | 0.89 | 1.89 | 74.3% | 20.6% |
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

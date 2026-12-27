# Lessons across 32 slate(s)

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 11.3% of players beat their ceiling (target 10%); 85.3% landed inside floor–ceiling (target 80%).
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
| under $4K | 1297 | 15.3% | 81.9% |
| $4-6K | 1248 | 9.5% | 86.1% |
| $6-8K | 669 | 7.9% | 88.8% |
| $8K+ | 287 | 8.7% | 88.5% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 3781 | 13.4% | 0.97x |
| 1-4 min | 703 | 15.4% | 1.12x |
| 4 min+ | 45 | 20.0% | 1.45x |

Average smash rate 13.8%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 1615 | 12.3% | 0.89x |
| 110-116 | 1820 | 14.3% | 1.04x |
| 116-122 | 995 | 15.4% | 1.12x |
| 122+ | 99 | 12.1% | 0.88x |

Average smash rate 13.8%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 2217 | 7.8% | 0.57x |
| $4-6K | 1311 | 19.5% | 1.41x |
| $6-8K | 695 | 19.9% | 1.44x |
| $8K+ | 306 | 18.6% | 1.35x |

Average smash rate 13.8%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 858 | 12.4% | 0.9x |
| PF | 757 | 14.7% | 1.06x |
| PG | 1243 | 14.2% | 1.03x |
| SF | 860 | 11.6% | 0.84x |
| SG | 811 | 16.2% | 1.17x |

Average smash rate 13.8%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 32 | 0.94 | 1.88 | 71.9% | 22.6% |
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

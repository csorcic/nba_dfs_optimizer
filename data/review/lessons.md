# Lessons across 29 slate(s)

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 11.6% of players beat their ceiling (target 10%); 84.9% landed inside floor–ceiling (target 80%).
- Smash rate is 13.7% overall; highest for minutes bump 4 min+ (20.0%, 45 players).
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
| under $4K | 1111 | 15.6% | 81.3% |
| $4-6K | 1116 | 10.0% | 85.9% |
| $6-8K | 583 | 8.4% | 88.3% |
| $8K+ | 257 | 8.9% | 88.3% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 3396 | 13.2% | 0.96x |
| 1-4 min | 542 | 16.6% | 1.21x |
| 4 min+ | 45 | 20.0% | 1.46x |

Average smash rate 13.7%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 1390 | 12.3% | 0.9x |
| 110-116 | 1585 | 14.3% | 1.04x |
| 116-122 | 925 | 14.9% | 1.09x |
| 122+ | 83 | 14.5% | 1.05x |

Average smash rate 13.7%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 1926 | 7.8% | 0.57x |
| $4-6K | 1173 | 19.4% | 1.42x |
| $6-8K | 608 | 19.2% | 1.4x |
| $8K+ | 276 | 18.5% | 1.35x |

Average smash rate 13.7%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 755 | 12.3% | 0.9x |
| PF | 675 | 14.4% | 1.05x |
| PG | 1091 | 14.0% | 1.02x |
| SF | 758 | 11.5% | 0.84x |
| SG | 704 | 16.6% | 1.21x |

Average smash rate 13.7%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 29 | 0.9 | 1.83 | 72.4% | 21.4% |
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

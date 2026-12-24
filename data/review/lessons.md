# Lessons across 30 slate(s)

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 11.6% of players beat their ceiling (target 10%); 85.0% landed inside floor–ceiling (target 80%).
- Smash rate is 13.9% overall; highest for salary $6-8K (20.1%, 658 players).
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
| under $4K | 1217 | 15.4% | 81.7% |
| $4-6K | 1185 | 9.9% | 85.9% |
| $6-8K | 633 | 8.4% | 88.3% |
| $8K+ | 272 | 8.8% | 88.2% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 3606 | 13.3% | 0.96x |
| 1-4 min | 628 | 16.4% | 1.18x |
| 4 min+ | 45 | 20.0% | 1.44x |

Average smash rate 13.9%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 1521 | 12.6% | 0.91x |
| 110-116 | 1694 | 14.5% | 1.04x |
| 116-122 | 965 | 15.0% | 1.08x |
| 122+ | 99 | 12.1% | 0.87x |

Average smash rate 13.9%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 2085 | 8.1% | 0.58x |
| $4-6K | 1245 | 19.4% | 1.4x |
| $6-8K | 658 | 20.1% | 1.45x |
| $8K+ | 291 | 17.9% | 1.29x |

Average smash rate 13.9%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 813 | 12.5% | 0.91x |
| PF | 718 | 14.6% | 1.06x |
| PG | 1175 | 14.2% | 1.03x |
| SF | 816 | 11.9% | 0.86x |
| SG | 757 | 16.1% | 1.16x |

Average smash rate 13.9%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 30 | 0.9 | 1.8 | 70.0% | 20.7% |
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

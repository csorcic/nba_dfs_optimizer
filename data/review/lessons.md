# Lessons across 22 slate(s)

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 12.0% of players beat their ceiling (target 10%); 84.3% landed inside floor–ceiling (target 80%).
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
| under $4K | 876 | 16.3% | 80.5% |
| $4-6K | 920 | 10.5% | 85.2% |
| $6-8K | 465 | 8.6% | 88.0% |
| $8K+ | 205 | 8.3% | 88.3% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 2661 | 13.4% | 0.95x |
| 1-4 min | 470 | 17.2% | 1.22x |
| 4 min+ | 45 | 20.0% | 1.42x |

Average smash rate 14.1%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 1052 | 12.4% | 0.88x |
| 110-116 | 1267 | 14.8% | 1.05x |
| 116-122 | 774 | 15.1% | 1.07x |
| 122+ | 83 | 14.5% | 1.03x |

Average smash rate 14.1%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 1502 | 8.2% | 0.58x |
| $4-6K | 969 | 19.6% | 1.39x |
| $6-8K | 482 | 19.5% | 1.39x |
| $8K+ | 223 | 17.9% | 1.27x |

Average smash rate 14.1%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 596 | 12.6% | 0.89x |
| PF | 542 | 14.0% | 1.0x |
| PG | 873 | 14.3% | 1.02x |
| SF | 604 | 12.1% | 0.86x |
| SG | 561 | 17.5% | 1.24x |

Average smash rate 14.1%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 22 | 0.82 | 1.82 | 68.2% | 28.6% |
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

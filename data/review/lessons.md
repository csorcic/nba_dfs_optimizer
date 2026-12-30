# Lessons across 34 slate(s)

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 11.3% of players beat their ceiling (target 10%); 85.1% landed inside floor–ceiling (target 80%).
- Smash rate is 13.8% overall; highest for minutes bump 4 min+ (19.6%, 56 players).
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
| under $4K | 1427 | 15.5% | 81.6% |
| $4-6K | 1333 | 9.3% | 86.2% |
| $6-8K | 728 | 7.7% | 88.6% |
| $8K+ | 306 | 8.5% | 88.9% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 4086 | 13.4% | 0.97x |
| 1-4 min | 750 | 15.2% | 1.1x |
| 4 min+ | 56 | 19.6% | 1.43x |

Average smash rate 13.8%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 1746 | 12.3% | 0.9x |
| 110-116 | 1948 | 14.2% | 1.03x |
| 116-122 | 1099 | 15.4% | 1.12x |
| 122+ | 99 | 12.1% | 0.88x |

Average smash rate 13.8%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 2414 | 8.0% | 0.58x |
| $4-6K | 1398 | 19.7% | 1.43x |
| $6-8K | 755 | 19.5% | 1.42x |
| $8K+ | 325 | 18.2% | 1.32x |

Average smash rate 13.8%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 934 | 12.4% | 0.9x |
| PF | 804 | 14.8% | 1.08x |
| PG | 1344 | 14.3% | 1.04x |
| SF | 936 | 11.6% | 0.85x |
| SG | 874 | 15.7% | 1.14x |

Average smash rate 13.8%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 34 | 0.91 | 1.91 | 73.5% | 21.2% |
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

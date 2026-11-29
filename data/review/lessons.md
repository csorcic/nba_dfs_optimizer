# Lessons across 16 slate(s)

**Too early to act on:** 16 of 20 slates so far. Numbers are shown for interest only.

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 11.6% of players beat their ceiling (target 10%); 84.4% landed inside floor–ceiling (target 80%).
- Smash rate is 14.1% overall; highest for salary $6-8K (20.3%, 359 players).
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
| under $4K | 667 | 15.1% | 81.4% |
| $4-6K | 697 | 10.5% | 85.4% |
| $6-8K | 345 | 9.0% | 86.7% |
| $8K+ | 148 | 7.4% | 88.5% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 1906 | 13.2% | 0.94x |
| 1-4 min | 396 | 17.4% | 1.24x |
| 4 min+ | 45 | 20.0% | 1.42x |

Average smash rate 14.1%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 730 | 11.0% | 0.78x |
| 110-116 | 937 | 15.6% | 1.11x |
| 116-122 | 597 | 15.4% | 1.1x |
| 122+ | 83 | 14.5% | 1.03x |

Average smash rate 14.1%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 1099 | 7.5% | 0.53x |
| $4-6K | 730 | 20.1% | 1.43x |
| $6-8K | 359 | 20.3% | 1.45x |
| $8K+ | 159 | 17.6% | 1.25x |

Average smash rate 14.1%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 448 | 13.8% | 0.98x |
| PF | 400 | 12.8% | 0.91x |
| PG | 636 | 14.8% | 1.05x |
| SF | 449 | 11.4% | 0.81x |
| SG | 414 | 17.4% | 1.24x |

Average smash rate 14.1%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 16 | 0.75 | 1.81 | 68.8% | 20.0% |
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

# Lessons across 17 slate(s)

**Too early to act on:** 17 of 20 slates so far. Numbers are shown for interest only.

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 11.8% of players beat their ceiling (target 10%); 84.3% landed inside floor–ceiling (target 80%).
- Smash rate is 14.1% overall; highest for salary $4-6K (20.2%, 758 players).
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
| under $4K | 697 | 15.6% | 80.9% |
| $4-6K | 724 | 10.5% | 85.5% |
| $6-8K | 362 | 8.8% | 87.0% |
| $8K+ | 156 | 7.7% | 87.8% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 1988 | 13.3% | 0.95x |
| 1-4 min | 422 | 17.1% | 1.21x |
| 4 min+ | 45 | 20.0% | 1.42x |

Average smash rate 14.1%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 783 | 11.6% | 0.82x |
| 110-116 | 980 | 15.1% | 1.07x |
| 116-122 | 609 | 15.6% | 1.11x |
| 122+ | 83 | 14.5% | 1.03x |

Average smash rate 14.1%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 1153 | 7.6% | 0.54x |
| $4-6K | 758 | 20.2% | 1.43x |
| $6-8K | 377 | 19.9% | 1.41x |
| $8K+ | 167 | 18.0% | 1.27x |

Average smash rate 14.1%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 466 | 13.7% | 0.97x |
| PF | 423 | 12.8% | 0.91x |
| PG | 665 | 14.7% | 1.05x |
| SF | 466 | 11.4% | 0.81x |
| SG | 435 | 17.7% | 1.26x |

Average smash rate 14.1%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 17 | 0.76 | 1.82 | 70.6% | 25.0% |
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

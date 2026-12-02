# Lessons across 19 slate(s)

**Too early to act on:** 19 of 20 slates so far. Numbers are shown for interest only.

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 12.2% of players beat their ceiling (target 10%); 84.1% landed inside floor–ceiling (target 80%).
- Smash rate is 14.0% overall; highest for minutes bump 4 min+ (20.0%, 45 players).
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
| under $4K | 782 | 16.5% | 80.2% |
| $4-6K | 813 | 10.7% | 85.2% |
| $6-8K | 408 | 8.8% | 87.5% |
| $8K+ | 181 | 7.7% | 88.4% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 2271 | 13.2% | 0.94x |
| 1-4 min | 469 | 17.3% | 1.23x |
| 4 min+ | 45 | 20.0% | 1.43x |

Average smash rate 14.0%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 926 | 12.0% | 0.86x |
| 110-116 | 1101 | 14.8% | 1.06x |
| 116-122 | 675 | 15.4% | 1.1x |
| 122+ | 83 | 14.5% | 1.03x |

Average smash rate 14.0%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 1313 | 8.0% | 0.57x |
| $4-6K | 855 | 19.5% | 1.39x |
| $6-8K | 424 | 20.0% | 1.43x |
| $8K+ | 193 | 17.1% | 1.22x |

Average smash rate 14.0%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 525 | 13.0% | 0.92x |
| PF | 470 | 13.8% | 0.99x |
| PG | 759 | 13.8% | 0.99x |
| SF | 536 | 11.4% | 0.81x |
| SG | 495 | 18.4% | 1.31x |

Average smash rate 14.0%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 19 | 0.79 | 1.79 | 68.4% | 27.8% |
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

# Lessons across 15 slate(s)

**Too early to act on:** 15 of 20 slates so far. Numbers are shown for interest only.

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 11.5% of players beat their ceiling (target 10%); 84.7% landed inside floor–ceiling (target 80%).
- Smash rate is 13.9% overall; highest for salary $6-8K (20.8%, 336 players).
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
| under $4K | 620 | 14.8% | 81.8% |
| $4-6K | 666 | 10.2% | 85.7% |
| $6-8K | 324 | 9.3% | 86.7% |
| $8K+ | 142 | 7.7% | 88.0% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 1800 | 13.1% | 0.95x |
| 1-4 min | 391 | 17.1% | 1.24x |
| 4 min+ | 25 | 16.0% | 1.15x * |

Average smash rate 13.9%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 665 | 10.4% | 0.75x |
| 110-116 | 910 | 15.3% | 1.1x |
| 116-122 | 558 | 15.6% | 1.13x |
| 122+ | 83 | 14.5% | 1.04x |

Average smash rate 13.9%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 1030 | 7.1% | 0.51x |
| $4-6K | 697 | 19.5% | 1.41x |
| $6-8K | 336 | 20.8% | 1.5x |
| $8K+ | 153 | 18.3% | 1.32x |

Average smash rate 13.9%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 424 | 13.2% | 0.95x |
| PF | 384 | 12.8% | 0.92x |
| PG | 595 | 14.6% | 1.06x |
| SF | 420 | 11.2% | 0.81x |
| SG | 393 | 17.3% | 1.25x |

Average smash rate 13.9%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 15 | 0.8 | 1.87 | 66.7% | 21.4% |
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

# Lessons across 26 slate(s)

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 12.0% of players beat their ceiling (target 10%); 84.3% landed inside floor–ceiling (target 80%).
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
| under $4K | 1003 | 16.0% | 80.8% |
| $4-6K | 1014 | 10.7% | 85.1% |
| $6-8K | 525 | 8.6% | 88.0% |
| $8K+ | 230 | 8.7% | 88.3% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 3024 | 13.4% | 0.96x |
| 1-4 min | 512 | 16.8% | 1.2x |
| 4 min+ | 45 | 20.0% | 1.43x |

Average smash rate 14.0%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 1277 | 12.5% | 0.9x |
| 110-116 | 1384 | 14.5% | 1.04x |
| 116-122 | 837 | 15.2% | 1.09x |
| 122+ | 83 | 14.5% | 1.04x |

Average smash rate 14.0%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 1719 | 8.1% | 0.58x |
| $4-6K | 1068 | 19.7% | 1.41x |
| $6-8K | 546 | 19.4% | 1.39x |
| $8K+ | 248 | 18.1% | 1.3x |

Average smash rate 14.0%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 681 | 12.6% | 0.9x |
| PF | 606 | 14.4% | 1.03x |
| PG | 981 | 14.3% | 1.02x |
| SF | 678 | 11.4% | 0.81x |
| SG | 635 | 17.3% | 1.24x |

Average smash rate 14.0%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 26 | 0.88 | 1.77 | 73.1% | 24.0% |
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

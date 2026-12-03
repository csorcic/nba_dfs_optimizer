# Lessons across 20 slate(s)

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 12.3% of players beat their ceiling (target 10%); 84.2% landed inside floor–ceiling (target 80%).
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
| under $4K | 845 | 16.7% | 80.1% |
| $4-6K | 883 | 10.6% | 85.4% |
| $6-8K | 445 | 8.8% | 87.9% |
| $8K+ | 193 | 8.8% | 87.6% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 2524 | 13.3% | 0.95x |
| 1-4 min | 470 | 17.2% | 1.23x |
| 4 min+ | 45 | 20.0% | 1.43x |

Average smash rate 14.0%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 1023 | 12.1% | 0.87x |
| 110-116 | 1213 | 14.9% | 1.07x |
| 116-122 | 720 | 15.0% | 1.07x |
| 122+ | 83 | 14.5% | 1.03x |

Average smash rate 14.0%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 1437 | 8.2% | 0.59x |
| $4-6K | 929 | 19.4% | 1.39x |
| $6-8K | 462 | 19.5% | 1.39x |
| $8K+ | 211 | 17.5% | 1.25x |

Average smash rate 14.0%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 568 | 12.3% | 0.88x |
| PF | 514 | 14.0% | 1.0x |
| PG | 834 | 13.9% | 0.99x |
| SF | 585 | 12.1% | 0.87x |
| SG | 538 | 17.8% | 1.28x |

Average smash rate 14.0%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 20 | 0.85 | 1.85 | 65.0% | 31.6% |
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

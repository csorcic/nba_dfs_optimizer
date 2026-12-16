# Lessons across 27 slate(s)

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 11.9% of players beat their ceiling (target 10%); 84.4% landed inside floor–ceiling (target 80%).
- Smash rate is 13.9% overall; highest for minutes bump 4 min+ (20.0%, 45 players).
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
| under $4K | 1021 | 16.0% | 80.8% |
| $4-6K | 1028 | 10.5% | 85.2% |
| $6-8K | 529 | 8.5% | 88.1% |
| $8K+ | 236 | 8.5% | 88.6% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 3083 | 13.4% | 0.96x |
| 1-4 min | 512 | 16.8% | 1.21x |
| 4 min+ | 45 | 20.0% | 1.44x |

Average smash rate 13.9%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 1277 | 12.5% | 0.9x |
| 110-116 | 1413 | 14.5% | 1.04x |
| 116-122 | 867 | 15.0% | 1.08x |
| 122+ | 83 | 14.5% | 1.04x |

Average smash rate 13.9%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 1752 | 8.0% | 0.58x |
| $4-6K | 1082 | 19.6% | 1.41x |
| $6-8K | 552 | 19.6% | 1.4x |
| $8K+ | 254 | 18.1% | 1.3x |

Average smash rate 13.9%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 694 | 12.7% | 0.91x |
| PF | 616 | 14.3% | 1.03x |
| PG | 995 | 14.3% | 1.02x |
| SF | 691 | 11.1% | 0.8x |
| SG | 644 | 17.4% | 1.25x |

Average smash rate 13.9%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 27 | 0.85 | 1.78 | 74.1% | 23.1% |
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

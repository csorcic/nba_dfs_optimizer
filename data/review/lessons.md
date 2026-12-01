# Lessons across 18 slate(s)

**Too early to act on:** 18 of 20 slates so far. Numbers are shown for interest only.

- 3 slate(s) skipped because their projections were rebuilt after the fact (2026-11-07, 2026-11-09, 2026-11-10); lessons use pre-lock projections only.
- Ceilings: 12.2% of players beat their ceiling (target 10%); 84.0% landed inside floor–ceiling (target 80%).
- Smash rate is 14.2% overall; highest for minutes bump 4 min+ (20.0%, 45 players).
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
| under $4K | 748 | 16.4% | 80.1% |
| $4-6K | 763 | 10.7% | 85.3% |
| $6-8K | 388 | 9.0% | 87.1% |
| $8K+ | 166 | 7.2% | 88.6% |

Targets: about 10% over ceiling, 80% inside floor–ceiling.

## Smash rate by minutes bump

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 1 min | 2134 | 13.4% | 0.94x |
| 1-4 min | 443 | 17.6% | 1.24x |
| 4 min+ | 45 | 20.0% | 1.41x |

Average smash rate 14.2%. * = small sample.

## Smash rate by team implied total

|  | Players | Smash | vs avg |
|---|---|---|---|
| under 110 | 884 | 12.1% | 0.85x |
| 110-116 | 1022 | 15.2% | 1.07x |
| 116-122 | 633 | 15.6% | 1.1x |
| 122+ | 83 | 14.5% | 1.02x |

Average smash rate 14.2%. * = small sample.

## Smash rate by salary

|  | Players | Smash | vs avg |
|---|---|---|---|
| under $4K | 1237 | 8.1% | 0.57x |
| $4-6K | 804 | 20.0% | 1.41x |
| $6-8K | 403 | 20.1% | 1.41x |
| $8K+ | 178 | 17.4% | 1.22x |

Average smash rate 14.2%. * = small sample.

## Smash rate by position

|  | Players | Smash | vs avg |
|---|---|---|---|
| C | 500 | 13.4% | 0.94x |
| PF | 444 | 13.5% | 0.95x |
| PG | 712 | 14.5% | 1.02x |
| SF | 500 | 11.4% | 0.8x |
| SG | 466 | 18.5% | 1.3x |

Average smash rate 14.2%. * = small sample.

## Lineup make-up

|  | Lineups | Stars | Values | 3+ one game | From top total |
|---|---|---|---|---|---|
| Best possible | 18 | 0.78 | 1.78 | 72.2% | 29.4% |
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

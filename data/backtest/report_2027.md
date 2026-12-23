# Backtest 2026-27

60 days, 2026-10-21 to 2026-12-22. Error = projection minus actual DK points (positive bias = we projected too high).

| Group | Players | MAE | Bias | Baseline MAE | Minutes MAE | Inside floor-ceiling | Over ceiling |
|---|---|---|---|---|---|---|---|
| **All** | 9464 | 7.36 | +0.27 | 7.59 | 4.64 | 86% | 8% |
| Salary under $4K | 1330 | 6.18 | -0.92 | 6.24 | 5.30 | 84% | 11% |
| Salary $4K-$6K | 1240 | 7.54 | +0.39 | 7.71 | 4.55 | 88% | 7% |
| Salary $6K-$8K | 628 | 7.98 | +1.34 | 8.03 | 3.66 | 92% | 4% |
| Salary $8K+ | 284 | 9.69 | +0.36 | 9.44 | 3.45 | 90% | 5% |
| Projected under 15 pts | 3061 | 6.03 | -1.83 | 6.16 | 5.46 | 81% | 15% |
| Projected 15-25 pts | 2940 | 7.29 | +1.10 | 7.49 | 4.68 | 87% | 6% |
| Projected 25-35 pts | 2011 | 8.04 | +1.07 | 8.51 | 4.11 | 90% | 5% |
| Projected 35+ pts | 1452 | 9.38 | +1.92 | 9.51 | 3.56 | 89% | 4% |
| Games with a Vegas line | 9464 | 7.36 | +0.27 | 7.59 | 4.64 | 86% | 8% |

Baseline = player's season average DK points to date (what a naive projection would say).
Inside floor-ceiling should be about 80% and over ceiling about 10% if the spread is right.

# Backtest 2026-27

41 days, 2026-10-21 to 2026-12-02. Error = projection minus actual DK points (positive bias = we projected too high).

| Group | Players | MAE | Bias | Baseline MAE | Minutes MAE | Inside floor-ceiling | Over ceiling |
|---|---|---|---|---|---|---|---|
| **All** | 6963 | 7.43 | +0.27 | 7.67 | 4.69 | 86% | 9% |
| Salary under $4K | 1031 | 6.33 | -0.81 | 6.27 | 5.32 | 84% | 11% |
| Salary $4K-$6K | 958 | 7.52 | +0.44 | 7.66 | 4.59 | 88% | 7% |
| Salary $6K-$8K | 466 | 8.01 | +0.98 | 8.16 | 3.71 | 91% | 5% |
| Salary $8K+ | 216 | 10.25 | -0.08 | 9.75 | 3.72 | 88% | 6% |
| Projected under 15 pts | 2163 | 6.07 | -1.70 | 6.17 | 5.46 | 80% | 15% |
| Projected 15-25 pts | 2317 | 7.39 | +1.37 | 7.55 | 4.75 | 87% | 6% |
| Projected 25-35 pts | 1469 | 8.11 | +0.87 | 8.70 | 4.13 | 89% | 6% |
| Projected 35+ pts | 1014 | 9.44 | +1.10 | 9.68 | 3.73 | 88% | 5% |
| Games with a Vegas line | 6963 | 7.43 | +0.27 | 7.67 | 4.69 | 86% | 9% |

Baseline = player's season average DK points to date (what a naive projection would say).
Inside floor-ceiling should be about 80% and over ceiling about 10% if the spread is right.

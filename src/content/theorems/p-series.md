---
title: p-Series
short: The series of 1/nᵖ converges when p > 1.
unit: series
order: 6
status: draft
source: Lecture 5 · Ch 24

statement: >-
  If [[p-gt-one]], then [[conclusion]].
conclusion: $\sum_{n=1}^\infty \dfrac{1}{n^p}$ converges

hypotheses:
  - id: p-gt-one
    label: $p > 1$
    meaning: The exponent is strictly greater than $1$.

proof:
  steps:
    - text: |
        The terms are positive, so by Thm 24.1 — a series of non-negative terms converges
        exactly when its partial sums are bounded — it is enough to show that the partial sums
        $S_n$ are bounded. They increase, so every $S_n$ is at most some $S_{2k+1}$; it is
        enough to bound those.
    - text: |
        Group the terms after the first in pairs:
        $S_{2k+1} = 1 + \displaystyle\sum_{j=1}^{k} \left(\frac{1}{(2j)^p} + \frac{1}{(2j+1)^p}\right)
        \le 1 + \sum_{j=1}^{k} \frac{2}{(2j)^p}$, because $(2j+1)^p \ge (2j)^p$.
      uses: [p-gt-one]
    - text: |
        Since $\dfrac{2}{(2j)^p} = \dfrac{2^{1-p}}{j^p}$, this says
        $S_{2k+1} \le 1 + 2^{1-p} \displaystyle\sum_{j=1}^{k} \frac{1}{j^p} = 1 + 2^{1-p} S_k
        \le 1 + 2^{1-p} S_{2k+1}$, using $S_k \le S_{2k+1}$.
    - text: |
        Rearranging, $S_{2k+1}\left(1 - 2^{1-p}\right) \le 1$. Because $p > 1$, the number
        $2^{1-p}$ is less than $1$, so $1 - 2^{1-p} > 0$ and we may divide:
        $S_{2k+1} \le \dfrac{1}{1 - 2^{1-p}}$.
      uses: [p-gt-one]
    - text: |
        That bound does not depend on $k$, so the partial sums are bounded and the series
        converges.
      uses: [p-gt-one]
---

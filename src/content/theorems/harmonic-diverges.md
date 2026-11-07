---
title: The Harmonic Series Diverges
short: 1 + 1/2 + 1/3 + ⋯ grows without bound, even though its terms tend to zero.
unit: series
order: 5
status: draft
source: Lecture 5 · Ch 24

statement: >-
  The harmonic series $\sum_{n=1}^\infty \dfrac1n$ [[conclusion]].
conclusion: diverges

hypotheses: []

proof:
  steps:
    - text: |
        Let $S_n = 1 + \tfrac12 + \cdots + \tfrac1n$. Then $S_1 = 1$ and $S_2 = \tfrac32$.
    - text: |
        $S_4 = S_2 + \tfrac13 + \tfrac14 \ge S_2 + \tfrac14 + \tfrac14 = S_2 + \tfrac12$, and
        $S_8 = S_4 + \tfrac15 + \tfrac16 + \tfrac17 + \tfrac18 \ge S_4 + 4 \cdot \tfrac18 = S_4 + \tfrac12$.
    - text: |
        In general, the $2^{k-1}$ terms from $\tfrac{1}{2^{k-1} + 1}$ up to $\tfrac{1}{2^k}$ are each
        at least $\tfrac1{2^k}$, so together they add at least $\tfrac12$. By induction,
        $S_{2^k} \ge \tfrac{k + 2}{2}$ for every $k$.
    - text: |
        So the partial sums are not bounded. The terms are positive, so by Thm 24.1 — a series
        of non-negative terms converges exactly when its partial sums are bounded — the
        series diverges.
---

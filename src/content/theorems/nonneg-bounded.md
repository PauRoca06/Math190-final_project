---
title: Non-negative Series Converge Exactly When Bounded
short: A series of non-negative terms converges exactly when its partial sums stay bounded.
unit: series
order: 4
status: draft
source: Lecture 5 · Thm 24.1

statement: >-
  Let $\sum a_n$ be a series with [[nonneg]]. Then [[conclusion]].
conclusion: $\sum a_n$ converges if and only if its sequence of partial sums $\{S_n\}$ is bounded

hypotheses:
  - id: nonneg
    label: $a_n \ge 0$ for every $n$
    meaning: No term is negative.

proof:
  steps:
    - text: |
        Because no term is negative, each partial sum is at least the one before it:
        $S_{n+1} = S_n + a_{n+1} \ge S_n$. So $\{S_n\}$ is increasing.
      uses: [nonneg]
    - text: |
        By the Monotone Convergence Theorem (Thm 16.2 — a monotone sequence converges if and
        only if it is bounded), $\{S_n\}$ converges exactly when it is bounded. And the series
        converges exactly when $\{S_n\}$ does.
      uses: [nonneg]
---

---
title: Non-negative Series Converge Exactly When Bounded
short: A series of non-negative terms converges exactly when its partial sums stay bounded.
unit: series
order: 4
status: ready
source: Lecture 5 · Thm 24.1

statement: >-
  Let $\sum_{n=1}^\infty a_n$ be an infinite series with [[nonneg]], and let $s_n = a_1 +
  \cdots + a_n$ be its $n$th partial sum. Then [[conclusion]].
conclusion: >-
  $\sum_{n=1}^\infty a_n$ converges if and only if the sequence $\{s_n\}$ is bounded

hypotheses:
  - id: nonneg
    label: $a_n \ge 0$ for every $n$
    meaning: No term is negative.
    counterexample:
      text: |
        Take $a_n = (-1)^n$.
      why: |
        The partial sums $s_n$ alternate between $-1$ and $0$ forever. Therefore, the sequence of
        partial sums is bounded, but it does not converge, so $\sum_{n=1}^\infty a_n$ does not
        converge.

proof:
  steps:
    - text: |
        Because no term is negative, each partial sum is at least the one before it:
        $s_{n+1} = s_n + a_{n+1} \ge s_n$. So $\{s_n\}$ is increasing.
      uses: [nonneg]
    - text: |
        By the Monotone Convergence Theorem (Thm 16.2 — a monotone sequence converges if and
        only if it is bounded), $\{s_n\}$ converges exactly when it is bounded. And the series
        converges exactly when $\{s_n\}$ does.
      uses: [nonneg]
---

---
title: Root Test
short: If the nth roots of the terms settle below 1, the series converges absolutely.
unit: series
order: 12
status: draft
source: Lecture 6 · Thm 26.7

statement: >-
  Let $\{a_n\}$ be a sequence of real numbers and $L = \limsup_{n \to \infty} |a_n|^{1/n}$.
  If [[less-than-one]], then [[conclusion]]. If $L > 1$, the series diverges.
conclusion: >-
  $\sum_{n=1}^\infty a_n$ converges absolutely

hypotheses:
  - id: less-than-one
    label: $L < 1$
    meaning: The lim sup of the $n$th roots of the sizes is strictly below $1$.

proof:
  steps:
    - text: |
        Choose $M$ with $L < M < 1$. Since $L \ge 0$, this $M$ is positive.
      uses: [less-than-one]
    - text: |
        By Thm 20.3 — if the lim sup of a sequence is below $M$, then from some index on every
        term is below $M$ — there is $N$ with $|a_n|^{1/n} < M$ for every $n > N$. Raising to the
        $n$th power, $|a_n| < M^n$ for those $n$.
      uses: [less-than-one]
    - text: |
        The geometric series $\sum M^n$ converges, because $0 < M < 1$ (Thm 22.4). By the
        Comparison Test (Thm 26.3 — a series dominated by an absolutely convergent one
        converges absolutely) applied to the terms beyond $N$, $\sum |a_n|$ converges.
      uses: [less-than-one]
    - text: |
        If instead $L > 1$ (including $L = \infty$), then $|a_n|^{1/n} > 1$ for infinitely many
        $n$: the suprema $\sup_{k \ge n} |a_k|^{1/k}$ decrease to $L$, so each is above $1$, and
        so every tail of the sequence contains a term above $1$. Hence $|a_n| > 1$ for infinitely
        many $n$, and the terms do not tend to $0$. By the Term Test (Thm 22.3 — the terms of a
        convergent series tend to $0$) the series diverges.
---

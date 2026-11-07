---
title: Geometric Series
short: The series 1 + r + r² + ⋯ converges to 1/(1 − r) exactly when |r| < 1.
unit: series
order: 2
status: draft
source: Lecture 5 · Thm 22.4

statement: >-
  Let $r \in \mathbb{R}$. If [[small]], then [[conclusion]]. If $|r| \ge 1$, the series
  diverges.
conclusion: $\sum_{n=0}^\infty r^n$ converges, and its sum is $\dfrac{1}{1 - r}$

hypotheses:
  - id: small
    label: $|r| < 1$
    meaning: The ratio lies strictly between $-1$ and $1$.

proof:
  note: >-
    Two corrections to the lecture's statement, both forced by its own proof. The sum is
    stated there as $\tfrac{r}{1-r}$, but the proof computes $\tfrac1{1-r}$, which is the
    correct value for a series starting at $n = 0$. And divergence is stated only for
    $|r| > 1$, but the same argument covers $|r| = 1$.
  steps:
    - text: |
        Let $S_n = 1 + r + \cdots + r^{n-1}$ be the sum of the first $n$ terms. Then
        $S_n(1 - r) = (1 + r + \cdots + r^{n-1}) - (r + r^2 + \cdots + r^n) = 1 - r^n$: each of
        $r, r^2, \dots, r^{n-1}$ appears once with each sign, leaving only $1$ and $-r^n$.
    - text: |
        When $|r| < 1$ we have $r \ne 1$, so we may divide: $S_n = \dfrac{1 - r^n}{1 - r}$.
      uses: [small]
    - text: |
        By Thm 16.3 — powers of a number of size less than $1$ tend to $0$ — we have
        $r^n \to 0$, so by the algebra of limits $S_n \to \dfrac{1}{1 - r}$.
      uses: [small]
    - text: |
        If instead $|r| \ge 1$, then $|r^n| = |r|^n \ge 1$ for every $n$, so the terms do not
        tend to $0$. By the Term Test (Thm 22.3 — the terms of a convergent series tend to
        $0$) the series diverges.
---

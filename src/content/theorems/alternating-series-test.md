---
title: Alternating Series Test
short: Terms that shrink steadily to zero can be summed if you alternate their signs.
unit: series
order: 3
status: draft

statement: >-
  If the sizes of the terms [[decreasing]] all the way [[to-zero]], then flipping their
  signs one by one makes [[conclusion]].
conclusion: the series converge

formal: |
  Let $\{a_n\}$ be a decreasing sequence with $\lim_{n \to \infty} a_n = 0$. Then
  $\sum_{n=1}^\infty (-1)^n a_n$ converges.
source: Lecture 5 · Thm 25.1

hypotheses:
  - id: decreasing
    label: shrink steadily
    meaning: >-
      **Decreasing.** $a_n \ge a_{n+1}$ for every $n$. Together with $a_n \to 0$ this forces every $a_n$ to be non-negative.
  - id: to-zero
    label: down to zero
    meaning: >-
      **Null.** $\lim_{n \to \infty} a_n = 0$.
---

## Why it matters

This is the only general test in the course that detects convergence without absolute
convergence: $\sum \frac{(-1)^n}{n}$ converges, while $\sum \frac 1n$ does not. Both
hypotheses are doing real work, and neither can simply be dropped.

> **Proof.** Not given in lecture — Thm 25.1 is stated and then used. Worth filling in:
> the even partial sums increase, the odd ones decrease, and the gap between the two is
> exactly $a_n$, which tends to zero.

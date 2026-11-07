---
title: Alternating Series Test
short: If the terms decrease to zero, the alternating series converges.
unit: series
order: 3
status: draft

statement: >-
  If $\{a_n\}$ is [[decreasing]] and [[to-zero]], then [[conclusion]].
conclusion: $\sum_{n=1}^\infty (-1)^n a_n$ converges

formal: |
  Let $\{a_n\}$ be a decreasing sequence with $\lim_{n \to \infty} a_n = 0$. Then
  $\sum_{n=1}^\infty (-1)^n a_n$ converges.
source: Lecture 5 · Thm 25.1

hypotheses:
  - id: decreasing
    label: decreasing
    meaning: $a_n \ge a_{n+1}$ for every $n$. (Note this forces $a_n \ge 0$, given that $a_n \to 0$.)
  - id: to-zero
    label: $a_n \to 0$
    meaning: $\lim_{n \to \infty} a_n = 0$.
---

## Why it matters

This is the course's only general test that detects convergence without absolute
convergence: $\sum \frac{(-1)^n}{n}$ converges while $\sum \frac 1n$ does not. Both
hypotheses are doing real work, and neither can simply be dropped.

> **Proof.** Not given in lecture — Thm 25.1 is stated and used. Worth filling in: the even
> partial sums increase, the odd ones decrease, and the two are squeezed together by $a_n \to 0$.

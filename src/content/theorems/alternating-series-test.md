---
title: Alternating Series Test
short: If the terms decrease to zero, the alternating series converges.
unit: series
order: 3
status: draft
source: Lecture 5 · Thm 25.1

statement: >-
  Let $\{a_n\}$ be a [[decreasing]] sequence with [[to-zero]]. Then [[conclusion]].
conclusion: $\sum_{n=1}^\infty (-1)^n a_n$ converges

hypotheses:
  - id: decreasing
    label: decreasing
    meaning: >-
      $a_n \ge a_{n+1}$ for every $n$. Together with $a_n \to 0$ this forces every $a_n$ to
      be non-negative.
  - id: to-zero
    label: $\lim_{n \to \infty} a_n = 0$
    meaning: The terms shrink all the way down to zero.
---

<!--
  Proof: not given in lecture — Thm 25.1 is stated and then used. Worth filling in:
  the even partial sums increase, the odd ones decrease, and the gap between the two
  is exactly a_n, which tends to zero.
-->

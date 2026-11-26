---
title: Term Test
short: The terms of a convergent series must shrink to zero.
unit: series
order: 1
status: draft
source: Lecture 5 · Thm 22.3

statement: >-
  If $\sum_{n=1}^\infty a_n$ [[converges]] to $L$, then [[conclusion]].
conclusion: $\lim_{n \to \infty} a_n = 0$

hypotheses:
  - id: converges
    fixed: true
    label: converges
    meaning: The partial sums $S_n = a_1 + \cdots + a_n$ tend to a real number $L$.

proof:
  steps:
    - text: |
        Each term is the difference of two consecutive partial sums:
        $a_{n+1} = S_{n+1} - S_n$.
    - text: |
        The partial sums tend to $L$, and so does the shifted sequence $\{S_{n+1}\}$, which is
        a subsequence of them (Thm 11.2 — subsequences inherit the limit).
      uses: [converges]
    - text: |
        By the algebra of limits the difference tends to $L - L = 0$. So $a_{n+1} \to 0$, which
        is the same as $a_n \to 0$.
      uses: [converges]
---

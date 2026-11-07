---
title: Ratio Test
short: If consecutive terms shrink by a fixed factor, the series converges.
unit: series
order: 2
status: draft

statement: >-
  Let $L = \lim_{n \to \infty} \left|\dfrac{a_{n+1}}{a_n}\right|$. If this limit
  [[exists]] and [[less-than-one]], then [[conclusion]].
conclusion: $\sum a_n$ converges absolutely

formal: |
  Let $\sum a_n$ be an infinite series with $a_n \ne 0$ and set
  $L = \lim_{n \to \infty} \left|\frac{a_{n+1}}{a_n}\right|$. If $L < 1$ then $\sum a_n$
  converges absolutely; if $L > 1$ then $\sum a_n$ diverges.
source: Lecture 6 · Thm 26.6

hypotheses:
  - id: exists
    label: exists
    meaning: The sequence of ratios $\left|a_{n+1}/a_n\right|$ actually converges.
  - id: less-than-one
    label: $L < 1$
    meaning: The limiting ratio is strictly below $1$.

proof:
  idea: |
    Once the ratios settle below some $M < 1$, the tail of the series is dominated term
    by term by a geometric series with ratio $M$.
  steps:
    - text: |
        Choose $M$ with $L < M < 1$. Since the ratios converge to $L$, there is $N$ such that
        $\left|\dfrac{a_{n+1}}{a_n}\right| < M$ for all $n \ge N$.
      uses: [exists, less-than-one]
    - text: |
        Then $|a_{N+1}| < M|a_N|$, and $|a_{N+2}| < M|a_{N+1}| < M^2|a_N|$. By induction
        $|a_{N+n}| < M^n |a_N|$ for every $n \in \mathbb{N}$.
      uses: [exists]
    - text: |
        The geometric series $\sum_{n=1}^\infty M^n |a_N| = |a_N| \sum_{n=1}^\infty M^n$ converges
        because $M < 1$.
      uses: [less-than-one]
    - text: |
        By the Comparison Test $\sum_{n=1}^\infty |a_{N+n}|$ converges, and adding the finitely
        many earlier terms gives that $\sum |a_n|$ converges.
      uses: [exists, less-than-one]
    - text: |
        If instead $L > 1$, there is $N$ with $\left|\dfrac{a_{n+1}}{a_n}\right| > 1$ for $n > N$, so
        $|a_n|$ is increasing past $N$ and cannot tend to $0$. By the Term Test $\sum a_n$ diverges.
---

## Why it matters

The ratio test is the one most often reached for, and the one most often misapplied: it
says nothing at all when $L = 1$, and it needs the ratios to converge. The Root Test
(Thm 26.7) replaces $\lim$ with $\limsup$, which always exists — so it is strictly
stronger, at the cost of a harder limit to compute.

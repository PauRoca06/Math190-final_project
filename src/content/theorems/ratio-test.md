---
title: Ratio Test
short: If each term is a fixed fraction of the one before, the series converges.
unit: series
order: 2
status: draft

statement: >-
  If each term of a series is a [[exists]] fraction of the one before it, and that
  fraction [[less-than-one]], then [[conclusion]].
conclusion: the series converges, signs ignored and all

formal: |
  Let $\sum a_n$ be an infinite series with $a_n \ne 0$ for all $n$, and set
  $L = \lim_{n \to \infty} \left|\dfrac{a_{n+1}}{a_n}\right|$.

  (i) If $L < 1$, then $\sum a_n$ converges absolutely.

  (ii) If $L > 1$, then $\sum a_n$ diverges.
source: Lecture 6 · Thm 26.6

hypotheses:
  - id: exists
    label: settled
    meaning: >-
      **The limit exists.** The ratios $\left|a_{n+1}/a_n\right|$ actually converge, rather than oscillating forever.
  - id: less-than-one
    label: is smaller than 1
    meaning: >-
      **$L < 1$.** The limiting ratio is strictly below $1$.

proof:
  idea: |
    Once the ratios have settled below some number $M$ smaller than $1$, the tail of the
    series is dominated term by term by a geometric series of ratio $M$ — and geometric
    series we can sum.
  steps:
    - text: |
        Pick any number $M$ strictly between $L$ and $1$. Since the ratios converge to $L$,
        they are eventually below $M$: there is an index $N$ with
        $\left|\dfrac{a_{n+1}}{a_n}\right| < M$ for every $n \ge N$.
      uses: [exists, less-than-one]
    - text: |
        From $N$ onwards each term is smaller than $M$ times the one before it. So
        $|a_{N+1}| < M|a_N|$, then $|a_{N+2}| < M|a_{N+1}| < M^2|a_N|$, and repeating gives
        $|a_{N+n}| < M^n |a_N|$ for every $n$.
      uses: [exists]
    - text: |
        The series $\sum_{n=1}^\infty M^n |a_N| = |a_N| \sum_{n=1}^\infty M^n$ is geometric with
        ratio $M < 1$, so it converges.
      uses: [less-than-one]
    - text: |
        By the Comparison Test the tail $\sum_{n=1}^\infty |a_{N+n}|$ therefore converges, and
        putting back the finitely many terms before $N$ changes nothing. So $\sum a_n$
        converges absolutely.
      uses: [exists, less-than-one]
    - text: |
        If instead $L > 1$, the ratios are eventually above $1$, so the sizes $|a_n|$ increase
        from some point on and cannot approach $0$. By the Term Test the series diverges.
---

## Why it matters

The Ratio Test is the one most often reached for and the one most often misapplied: it
says nothing at all when $L = 1$, and it needs the ratios to settle down in the first
place. The Root Test (Thm 26.7) replaces the limit with a $\limsup$, which always
exists, so it is strictly stronger — at the price of a harder quantity to compute.

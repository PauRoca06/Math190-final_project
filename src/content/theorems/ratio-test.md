---
title: Ratio Test
short: If the ratio of consecutive terms settles below 1, the series converges absolutely.
unit: series
order: 11
status: ready
source: Lecture 6 · Thm 26.6

statement: >-
  Let $\sum_{n=1}^\infty a_n$ be an infinite series with $a_n \ne 0$ for every $n$, and
  suppose the limit [[exists]]. If $L \le 1$ [[less-than-one]], then [[conclusion]]. If
  instead $L > 1$, the series diverges.
conclusion: >-
  $\sum_{n=1}^\infty a_n$ converges absolutely

hypotheses:
  - id: exists
    fixed: true
    label: $L = \lim_{n \to \infty}\left|\frac{a_{n+1}}{a_n}\right|$ exists
    meaning: The ratios of consecutive terms actually converge, rather than oscillating forever.
  - id: less-than-one
    label: with $L \ne 1$
    meaning: The limiting ratio is strictly below $1$.
    counterexample:
      text: |
        Suppose $L = 1$. Then we can take $a_n = \frac{1}{n}$, which is never $0$, and we obtain
        $\lim_{n \to \infty}\left|\frac{a_{n+1}}{a_n}\right| = \lim_{n \to \infty} \frac{n}{n+1} =
        1$, so $L = 1$.
      why: |
        However, we know that the harmonic series $\sum_{n=1}^\infty \frac{1}{n}$ diverges, so it
        does not converge absolutely.

proof:
  note: >-
    The lecture writes $L < 1$. That is written here as "$L \le 1$ with $L \ne 1$", so
    that dropping it leaves exactly $L = 1$, the one case the test does not decide.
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
        The series $\sum_{n=1}^\infty M^n |a_N| = |a_N| \sum_{n=1}^\infty M^n$ is geometric
        with ratio $M < 1$, and a geometric series with ratio of size below $1$ converges
        (Thm 22.4).
      uses: [less-than-one]
    - text: |
        By the Comparison Test — a series dominated term by term by an absolutely convergent
        one converges absolutely — the tail $\sum_{n=1}^\infty |a_{N+n}|$ converges. Putting back
        the finitely many terms before $N$ changes nothing, so $\sum a_n$ converges absolutely.
      uses: [exists, less-than-one]
    - text: |
        If instead $L > 1$, the ratios are eventually above $1$, so the sizes $|a_n|$ increase
        from some point on and cannot approach $0$. By the Term Test — the terms of a
        convergent series must tend to $0$ (Thm 22.3) — the series diverges.
      uses: [exists]
---

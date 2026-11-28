---
title: Alternating Series Test
short: If the terms decrease to zero, the alternating series converges.
unit: series
order: 7
status: ready
source: Lecture 5 · Thm 25.1

statement: >-
  Let $\{a_n\}$ be a [[decreasing]] sequence of real numbers with [[to-zero]]. Then
  [[conclusion]].
conclusion: $\sum_{n=1}^\infty (-1)^n a_n$ converges

hypotheses:
  - id: decreasing
    label: decreasing
    meaning: >-
      $a_n \ge a_{n+1}$ for every $n$. Together with $a_n \to 0$ this forces every $a_n$ to
      be non-negative.
    counterexample:
      text: |
        Take $a_n = \frac{(-1)^n}{n}$, which is not decreasing, since its terms alternate in sign.
      why: |
        We still have $\lim_{n\to\infty} a_n = 0$, but $(-1)^n a_n = (-1)^n \cdot (-1)^n \cdot
        \frac{1}{n} = \frac{1}{n}$, and we know that $\sum_{n=1}^\infty \frac{1}{n}$, the harmonic
        series, diverges.
  - id: to-zero
    fixed: true
    label: $\lim_{n \to \infty} a_n = 0$
    meaning: The terms shrink all the way down to zero.

proof:
  note: >-
    Thm 25.1 is stated in lecture without proof. The argument below is the standard one.
  steps:
    - text: |
        Let $S_n = \sum_{k=1}^{n} (-1)^k a_k = -a_1 + a_2 - a_3 + \cdots$. First, every $a_n$ is
        non-negative: the sequence decreases to $0$, so no term can be below its limit.
      uses: [decreasing, to-zero]
    - text: |
        **The even partial sums decrease.** $S_{2m+2} = S_{2m} - a_{2m+1} + a_{2m+2} \le S_{2m}$,
        because $a_{2m+2} \le a_{2m+1}$.
      uses: [decreasing]
    - text: |
        **The odd partial sums increase.** $S_{2m+1} = S_{2m-1} + a_{2m} - a_{2m+1} \ge S_{2m-1}$,
        because $a_{2m+1} \le a_{2m}$.
      uses: [decreasing]
    - text: |
        **Both are bounded.** Each even partial sum sits above the odd one before it,
        $S_{2m} = S_{2m-1} + a_{2m} \ge S_{2m-1}$. So
        $S_1 \le S_{2m-1} \le S_{2m} \le S_2$ for every $m$.
      uses: [decreasing, to-zero]
    - text: |
        By the Monotone Convergence Theorem — a monotone bounded sequence converges — the even
        partial sums tend to some $E$ and the odd ones to some $O$.
      uses: [decreasing]
    - text: |
        Their difference is $S_{2m} - S_{2m-1} = a_{2m} \to 0$, so $E = O$. Call this number $S$.
      uses: [to-zero]
    - text: |
        Now let $\varepsilon > 0$. Past some index every even partial sum is within
        $\varepsilon$ of $S$, and past some index every odd one is. Beyond both, *every* partial
        sum is within $\varepsilon$ of $S$. So $S_n \to S$ and the series converges.
---

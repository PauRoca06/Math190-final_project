---
title: Cauchy Criterion
short: In ℝ, a sequence converges exactly when it is Cauchy.
unit: sequences
order: 14
status: draft
source: Lecture 4 · Thm 19.1 and Thm 19.3

statement: >-
  A sequence $\{a_n\}$ of [[real]] numbers is convergent if and only if it is
  [[cauchy]]. In particular, if $\{a_n\}$ is Cauchy then [[conclusion]].
conclusion: there is a real number $L$ with $\lim_{n \to \infty} a_n = L$

hypotheses:
  - id: real
    fixed: true
    label: real
    meaning: The terms lie in $\mathbb{R}$, so Bolzano–Weierstrass applies.
  - id: cauchy
    fixed: true
    label: Cauchy
    meaning: >-
      For every $\varepsilon > 0$ there is $N \in \mathbb{N}$ such that
      $|a_n - a_m| < \varepsilon$ for all $n, m \ge N$. Notice that no limit is named.

proof:
  steps:
    - text: |
        **A convergent sequence is Cauchy (Thm 19.1).** Suppose the terms converge to $L$ and
        let $\varepsilon > 0$. Past some index $N$ every term lies within
        $\tfrac{\varepsilon}{2}$ of $L$, so any two such terms are within $\varepsilon$ of
        each other: $|a_n - a_m| \le |a_n - L| + |L - a_m| < \varepsilon$.
    - text: |
        **A Cauchy sequence is bounded.** Apply the Cauchy condition with $\varepsilon = 1$:
        there is an index $N$ with $|a_n - a_N| < 1$ for every $n \ge N$. So from $N$ onwards
        every term stays within $1$ of the single number $a_N$, and the finitely many earlier
        terms are bounded by themselves. Altogether
        $|a_n| \le \max\{1 + |a_N|, |a_1|, \dots, |a_{N-1}|\}$.
      uses: [cauchy]
    - text: |
        Being bounded, the sequence has a convergent subsequence by Bolzano–Weierstrass —
        every bounded sequence of real numbers has one. Call the limit of that subsequence $L$.
      uses: [real]
    - text: |
        Now let $\varepsilon > 0$. Choose $N$ so that any two terms from index $N$ onwards
        differ by less than $\tfrac{\varepsilon}{2}$, and then choose one member $a_{n_k}$ of the subsequence
        whose index satisfies $n_k \ge N$ and which lies within $\tfrac{\varepsilon}{2}$ of $L$.
      uses: [cauchy]
    - text: |
        Take any $n > N$. The term $a_n$ is within $\tfrac{\varepsilon}{2}$ of $a_{n_k}$, and
        $a_{n_k}$ is within $\tfrac{\varepsilon}{2}$ of $L$, so $a_n$ is within $\varepsilon$
        of $L$. Since $\varepsilon$ was arbitrary, the whole sequence converges to $L$.
      uses: [cauchy]
---

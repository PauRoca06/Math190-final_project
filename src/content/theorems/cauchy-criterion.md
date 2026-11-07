---
title: Cauchy Criterion
short: If the terms of a real sequence close in on each other, they close in on a number.
unit: sequences
order: 3
status: draft

statement: >-
  If the terms of a sequence of [[real]] numbers [[cauchy]], then [[conclusion]].
conclusion: there is a single number they are all closing in on

formal: |
  A sequence $\{a_n\}$ of real numbers is convergent if and only if it satisfies the Cauchy
  condition: for every $\varepsilon > 0$ there is $N \in \mathbb{N}$ such that
  $|a_n - a_m| < \varepsilon$ for all $n, m \ge N$.
source: Lecture 4 · Thm 19.1 and Thm 19.3

hypotheses:
  - id: real
    label: real
    meaning: >-
      **Real.** The terms lie in $\mathbb{R}$, so Bolzano–Weierstrass applies.
  - id: cauchy
    label: eventually get and stay arbitrarily close to each other
    meaning: >-
      **Cauchy.** For every $\varepsilon > 0$ there is an index $N$ beyond which any two terms differ by less than $\varepsilon$. Notice that no limit is mentioned.

proof:
  idea: |
    Terms that bunch together cannot run away, so the sequence is bounded and some
    subsequence converges. Once one subsequence has found a destination, the bunching
    condition drags everything else there too.
  steps:
    - text: |
        **A convergent sequence is Cauchy.** Suppose the terms converge to $L$, and let
        $\varepsilon > 0$. Past some index $N$ every term lies within $\tfrac{\varepsilon}{2}$
        of $L$, so any two such terms are within $\varepsilon$ of each other:
        $|a_n - a_m| \le |a_n - L| + |L - a_m| < \varepsilon$. This is Thm 19.1.
    - text: |
        **A Cauchy sequence is bounded.** Apply the Cauchy condition with $\varepsilon = 1$:
        there is an index $N$ with $|a_n - a_N| < 1$ for every $n \ge N$. So from $N$ onwards
        every term stays within $1$ of the single number $a_N$, and the finitely many earlier
        terms are bounded by themselves. Altogether
        $|a_n| \le \max\{1 + |a_N|, |a_1|, \dots, |a_{N-1}|\}$.
      uses: [cauchy]
    - text: |
        Being bounded, the sequence has a convergent subsequence by Bolzano–Weierstrass.
        Call the limit of that subsequence $L$.
      uses: [real]
    - text: |
        Now let $\varepsilon > 0$. Choose $N$ so that any two terms past $N$ differ by less
        than $\tfrac{\varepsilon}{2}$, and then choose one member $a_{n_k}$ of the subsequence
        whose index satisfies $n_k \ge N$ and which lies within $\tfrac{\varepsilon}{2}$ of $L$.
      uses: [cauchy]
    - text: |
        Take any $n > N$. The term $a_n$ is within $\tfrac{\varepsilon}{2}$ of $a_{n_k}$, and
        $a_{n_k}$ is within $\tfrac{\varepsilon}{2}$ of $L$, so $a_n$ is within $\varepsilon$
        of $L$. Since $\varepsilon$ was arbitrary, the whole sequence converges to $L$.
      uses: [cauchy]
---

## Why it matters

The Cauchy Criterion is the only test for convergence that never mentions the limit,
which makes it the right tool whenever the limit has no name. It is also the property
taken as the *definition* of completeness in a general metric space, where there is no
order and no supremum to appeal to.

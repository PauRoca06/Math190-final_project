---
title: Subsequences Inherit the Limit
short: If a sequence converges, every subsequence converges to the same limit.
unit: sequences
order: 3
status: draft
source: Lecture 3 · Thm 11.2

statement: >-
  Suppose $\lim_{n \to \infty} a_n = L$, and let $f : \mathbb{N} \to \mathbb{N}$ be
  [[strictly-increasing]]. Then [[conclusion]].
conclusion: >-
  the subsequence $\{a_{f(k)}\}$ also has limit $L$

hypotheses:
  - id: strictly-increasing
    label: strictly increasing
    meaning: >-
      $f(1) < f(2) < f(3) < \cdots$, so the subsequence takes terms in order and never
      repeats or goes back.

proof:
  steps:
    - text: |
        First, $f(k) \ge k$ for every $k$. Indeed $f(1) \ge 1$, and if $f(k) \ge k$ then
        $f(k+1) > f(k) \ge k$, so $f(k+1) \ge k + 1$; by induction it holds for all $k$.
      uses: [strictly-increasing]
    - text: |
        Now let $\varepsilon > 0$. Since $a_n \to L$, there is $N \in \mathbb{N}$ with
        $|a_n - L| < \varepsilon$ for every $n > N$.
    - text: |
        For $k > N$ we have $f(k) \ge k > N$, so the index $f(k)$ is also beyond $N$, and
        therefore $|a_{f(k)} - L| < \varepsilon$. So $a_{f(k)} \to L$.
      uses: [strictly-increasing]
---

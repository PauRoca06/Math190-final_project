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
conclusion: the subsequence $\{a_{f(n)}\}$ also has limit $L$

hypotheses:
  - id: strictly-increasing
    label: strictly increasing
    meaning: >-
      $f(1) < f(2) < f(3) < \cdots$, so the subsequence takes terms in order and never
      repeats or goes back.

proof:
  steps:
    - text: |
        First, $f(n) \ge n$ for every $n$. Indeed $f(1) \ge 1$, and if $f(n) \ge n$ then
        $f(n+1) > f(n) \ge n$, so $f(n+1) \ge n + 1$; by induction it holds for all $n$.
      uses: [strictly-increasing]
    - text: |
        Now let $\varepsilon > 0$. Since $a_n \to L$, there is $N \in \mathbb{N}$ with
        $|a_n - L| < \varepsilon$ for every $n > N$.
    - text: |
        For $n > N$ we have $f(n) \ge n > N$, so the index $f(n)$ is also beyond $N$, and
        therefore $|a_{f(n)} - L| < \varepsilon$. So $a_{f(n)} \to L$.
      uses: [strictly-increasing]
---

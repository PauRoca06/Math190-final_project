---
title: Comparison Test
short: A series dominated by an absolutely convergent series converges absolutely.
unit: series
order: 1
status: draft
source: Lecture 6 · Thm 26.3

statement: >-
  Let $\sum a_n$ and $\sum b_n$ be infinite series with [[all-n]]. If $\sum b_n$
  [[absolute]], then [[conclusion]]. Equivalently, if $\sum a_n$ diverges then
  $\sum b_n$ diverges.
conclusion: >-
  $\sum a_n$ converges absolutely, and $\sum_{k=1}^\infty |a_k| \le \sum_{n=1}^\infty |b_n|$

hypotheses:
  - id: all-n
    label: $|a_n| \le |b_n|$ for all $n \in \mathbb{N}$
    meaning: The domination holds at every index, not merely from some point onwards.
  - id: absolute
    label: converges absolutely
    meaning: $\sum |b_n|$ converges.

proof:
  steps:
    - text: |
        Write $\tilde s_n = |a_1| + \cdots + |a_n|$ for the running total of the sizes of the
        first series.
    - text: |
        Each running total is at most the matching total for the second series, which in
        turn is at most the full sum $L = \sum_{n=1}^\infty |b_n|$. So no running total ever
        exceeds $L$.
      uses: [all-n, absolute]
    - text: |
        The sizes $|a_n|$ are never negative, so these running totals only ever increase. By
        Thm 24.1 — a series of non-negative terms converges exactly when its partial sums are
        bounded — the series $\sum |a_n|$ converges. That says precisely that $\sum a_n$
        converges absolutely.
      uses: [all-n]
    - text: |
        Letting $n$ grow in the inequality of step 2 gives the stated bound
        $\sum_{k=1}^\infty |a_k| \le \sum_{n=1}^\infty |b_n|$.
      uses: [all-n, absolute]
    - text: |
        The second form of the statement is the same fact read backwards: if the smaller
        series diverges, the larger one cannot have converged absolutely.
---

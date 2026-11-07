---
title: Comparison Test
short: A series dominated by an absolutely convergent series converges absolutely.
unit: series
order: 1
status: draft

statement: >-
  If $|a_n| \le |b_n|$ for [[all-n]] and $\sum b_n$ [[absolute]], then [[conclusion]].
conclusion: $\sum a_n$ converges absolutely

formal: |
  Let $\sum a_n$ and $\sum b_n$ be infinite series with $|a_n| \le |b_n|$ for all
  $n \in \mathbb{N}$. If $\sum b_n$ converges absolutely then $\sum a_n$ converges
  absolutely, and $\sum_{k=1}^\infty |a_k| \le \sum_{n=1}^\infty |b_n|$. Equivalently, if
  $\sum a_n$ diverges then $\sum b_n$ diverges.
source: Lecture 6 · Thm 26.3

hypotheses:
  - id: all-n
    label: every $n$
    meaning: The domination $|a_n| \le |b_n|$ holds at every index, not just eventually.
  - id: absolute
    label: converges absolutely
    meaning: $\sum |b_n|$ converges.

proof:
  idea: |
    With non-negative terms a series converges exactly when its partial sums are
    bounded. Domination hands you that bound for free.
  steps:
    - text: |
        Write $\tilde s_n = |a_1| + \cdots + |a_n|$ for the partial sums of $\sum |a_n|$.
    - text: |
        Then $\tilde s_n \le |b_1| + \cdots + |b_n| \le \sum_{n=1}^\infty |b_n| = L$ for some
        $L \in \mathbb{R}$.
      uses: [all-n, absolute]
    - text: |
        So $\{\tilde s_n\}$ is bounded, and by Thm 24.1 the non-negative series $\sum |a_n|$
        converges. Hence $\sum a_n$ converges absolutely.
      uses: [all-n]
    - text: |
        Passing to the limit in the inequality gives
        $\sum_{k=1}^\infty |a_k| = \lim_{n \to \infty} \tilde s_n \le \sum_{n=1}^\infty |b_n|$.
      uses: [all-n, absolute]
    - text: |
        The second form is the contrapositive: if $\sum a_n$ diverges, $\sum b_n$ cannot
        converge absolutely.
---

## Why it matters

Almost every convergence test in the course ends by comparing with a geometric series:
the ratio test and the root test are both the Comparison Test with a particular choice
of $b_n$. The test is also where the restriction to *absolute* convergence first bites,
since comparing sizes throws away all the sign information.

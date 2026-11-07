---
title: Comparison Test
short: A series whose terms are dominated by a convergent one converges too.
unit: series
order: 1
status: draft

statement: >-
  If [[all-n]] of one series is no bigger in size than the matching term of a second
  series, and the second series [[absolute]], then [[conclusion]].
conclusion: the first series converges too, signs ignored and all

formal: |
  Let $\sum a_n$ and $\sum b_n$ be infinite series with $|a_n| \le |b_n|$ for all
  $n \in \mathbb{N}$.

  (i) If $\sum b_n$ converges absolutely, then so does $\sum a_n$, and
  $\sum_{k=1}^\infty |a_k| \le \sum_{n=1}^\infty |b_n|$.

  (ii) If $\sum a_n$ diverges, then $\sum b_n$ diverges.
source: Lecture 6 · Thm 26.3

hypotheses:
  - id: all-n
    label: every single term
    meaning: >-
      **At every index.** The domination $|a_n| \le |b_n|$ holds for all $n$, not merely from some point onwards.
  - id: absolute
    label: converges even with all signs ignored
    meaning: >-
      **Converges absolutely.** $\sum |b_n|$ converges.

proof:
  idea: |
    A series of non-negative terms converges exactly when its running totals stay below
    some fixed ceiling. Domination hands you that ceiling for nothing.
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
        The sizes $|a_n|$ are never negative, so these running totals only ever increase. An
        increasing sequence that stays below $L$ converges, by Thm 24.1. Hence
        $\sum |a_n|$ converges, which says exactly that $\sum a_n$ converges absolutely.
      uses: [all-n]
    - text: |
        Letting $n$ grow in the inequality of step 2 gives the stated bound
        $\sum_{k=1}^\infty |a_k| \le \sum_{n=1}^\infty |b_n|$.
      uses: [all-n, absolute]
    - text: |
        Part (ii) is the same fact read backwards: if the smaller series diverges, the
        larger one cannot have converged absolutely.
---

## Why it matters

Nearly every convergence test in the course ends by comparing with a geometric series —
the Ratio Test and the Root Test are both this theorem with a particular choice of
$b_n$. It is also where the restriction to *absolute* convergence first bites, because
comparing sizes throws away every piece of sign information.

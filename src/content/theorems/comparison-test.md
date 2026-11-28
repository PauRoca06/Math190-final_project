---
title: Comparison Test
short: A series dominated by an absolutely convergent series converges absolutely.
unit: series
order: 9
status: ready
source: Lecture 6 · Thm 26.3

statement: >-
  Let $\sum_{n=1}^\infty a_n$ and $\sum_{n=1}^\infty b_n$ be infinite series with [[all-n]].
  If $\sum_{n=1}^\infty b_n$ converges [[absolute]], then [[conclusion]].
conclusion: >-
  $\sum_{n=1}^\infty a_n$ converges absolutely, and $\sum_{n=1}^\infty |a_n| \le
  \sum_{n=1}^\infty |b_n|$
hypotheses:
  - id: all-n
    fixed: true
    label: $|a_n| \le |b_n|$ for every $n$
    meaning: The domination holds at every index, not merely from some point onwards.
  - id: absolute
    label: absolutely
    meaning: $\sum |b_n|$ converges.
    counterexample:
      text: |
        Take $a_n = \frac{(-1)^n}{n}$ and $b_n = \frac{2(-1)^n}{n}$.
      why: |
        Both series converge by the Alternating Series Test, and $|a_n| = \frac{1}{n} \le
        \frac{2}{n} = |b_n|$ for every $n$. However, the series of absolute values,
        $\sum_{n=1}^\infty |a_n| = \sum_{n=1}^\infty \frac{1}{n}$ and $\sum_{n=1}^\infty |b_n| =
        \sum_{n=1}^\infty \frac{2}{n} = 2\sum_{n=1}^\infty \frac{1}{n}$, diverge, as they are
        proportional to the harmonic series. So $\sum_{n=1}^\infty a_n$ does not converge
        absolutely.

proof:
  note: >-
    **Corrected statement.** The lecture's part (ii) reads "if $\sum a_n$ diverges then
    $\sum b_n$ diverges", which is false: $a_n = \tfrac1n$ and $b_n = \tfrac{(-1)^n}{n}$
    satisfy $|a_n| \le |b_n|$, and $\sum a_n$ diverges while $\sum b_n$ converges. The
    lecture's own proof ("not B implies not A") proves only the version about absolute
    convergence, given in step 5: if $\sum a_n$ does not converge absolutely, then neither does
    $\sum b_n$.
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
    - text: |
        Letting $n$ grow in the inequality of step 2 gives the stated bound
        $\sum_{n=1}^\infty |a_n| \le \sum_{n=1}^\infty |b_n|$.
      uses: [all-n, absolute]
    - text: |
        **The lecture's second part.** If $\sum a_n$ does not converge absolutely, then neither
        does $\sum b_n$. This is the contrapositive of what was just proved: if $\sum b_n$ did
        converge absolutely, so would $\sum a_n$. It is a statement about absolute convergence
        only — it says nothing about whether $\sum b_n$ converges.
---

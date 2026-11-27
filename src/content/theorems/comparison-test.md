---
title: Comparison Test
short: A series dominated by an absolutely convergent series converges absolutely.
unit: series
order: 9
status: draft
source: Lecture 6 · Thm 26.3

statement: >-
  Let $\sum a_n$ and $\sum b_n$ be infinite series, and suppose there is an index $N$ with
  $|a_n| \le |b_n|$ for every $n \ge N$, where [[all-n]]. If $\sum b_n$ [[absolute]], then
  [[conclusion]]. Read the other way: if $\sum a_n$ does not converge absolutely, then neither
  does $\sum b_n$.
conclusion: >-
  $\sum a_n$ converges absolutely, and $\sum_{k=1}^\infty |a_k| \le \sum_{n=1}^\infty |b_n|$

hypotheses:
  - id: all-n
    label: $N = 1$
    meaning: The domination holds at every index, not merely from some point onwards.
  - id: absolute
    fixed: true
    label: converges absolutely
    meaning: $\sum |b_n|$ converges.

proof:
  note: >-
    **Corrected statement.** The lecture's part (ii) reads "if $\sum a_n$ diverges then
    $\sum b_n$ diverges", which is false: $a_n = \tfrac1n$ and $b_n = \tfrac{(-1)^n}{n}$
    satisfy $|a_n| \le |b_n|$, and $\sum a_n$ diverges while $\sum b_n$ converges. The
    lecture's own proof ("not B implies not A") proves only the version given here, about
    absolute convergence.

    The lecture asks for $|a_n| \le |b_n|$ for all $n \in \mathbb{N}$. That is written
    here as "for every $n \ge N$, where $N = 1$", which says the same, so that the
    starting index can be dropped on its own.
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
        $\sum_{k=1}^\infty |a_k| \le \sum_{n=1}^\infty |b_n|$.
      uses: [all-n, absolute]
    - text: |
        The second form is the contrapositive of what was just proved: if $\sum b_n$ did
        converge absolutely, so would $\sum a_n$. It is a statement about absolute convergence
        only — it says nothing about whether $\sum b_n$ converges.
---

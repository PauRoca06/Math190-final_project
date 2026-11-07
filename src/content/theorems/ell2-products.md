---
title: Products of ℓ² Sequences are Summable
short: If two sequences have convergent sums of squares, their product sequence is absolutely summable.
unit: metric
order: 4
status: draft
source: Lecture 9 · Lemma, Ch 71

statement: >-
  If the real sequences $\{a_n\}$ and $\{b_n\}$ both [[in-l2]], then [[conclusion]].
conclusion: $\sum_{n=1}^\infty a_n b_n$ converges absolutely

hypotheses:
  - id: in-l2
    label: lie in $\ell^2$
    meaning: Both $\sum |a_n|^2$ and $\sum |b_n|^2$ converge.

proof:
  steps:
    - text: |
        Fix $K$. Cauchy–Schwarz (Thm 71.4 — $\langle x, y \rangle \le \|x\|\,\|y\|$) in
        $\mathbb{R}^K$ with the dot product, applied to the
        vectors $(|a_1|, \dots, |a_K|)$ and $(|b_1|, \dots, |b_K|)$, gives
        $\displaystyle\sum_{n=1}^{K} |a_n|\,|b_n| \le \Big(\sum_{n=1}^{K} |a_n|^2\Big)^{1/2}\Big(\sum_{n=1}^{K} |b_n|^2\Big)^{1/2}$.
    - text: |
        A partial sum of a series of non-negative terms is at most its full sum, so the right
        side is at most $C = \big(\sum_{n=1}^\infty |a_n|^2\big)^{1/2}\big(\sum_{n=1}^\infty |b_n|^2\big)^{1/2}$,
        a finite number.
      uses: [in-l2]
    - text: |
        So every partial sum of $\sum |a_n b_n|$ is at most $C$, whatever $K$ is. By Thm 24.1 — a
        series of non-negative terms converges exactly when its partial sums are bounded —
        $\sum |a_n b_n|$ converges.
      uses: [in-l2]
---

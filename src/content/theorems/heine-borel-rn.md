---
title: Heine–Borel in ℝⁿ
short: In ℝⁿ, a set is compact exactly when it is closed and bounded.
unit: compactness
order: 6
status: draft
source: Lecture 13 · Thm 43.9, with Thm 43.7

statement: >-
  Let $X$ be a subset of a metric space $M$, where [[euclidean]]. If $X$ is [[closed]] in $M$
  and [[bounded]], then [[conclusion]]. Conversely, every compact subset of a metric space is
  closed and bounded (Thm 43.7).
conclusion: $X$ is compact

hypotheses:
  - id: euclidean
    label: $M$ is $\mathbb{R}^n$ with the Euclidean distance
    meaning: >-
      The surrounding space is $\mathbb{R}^n$ with the Euclidean distance, where
      Bolzano–Weierstrass can be applied one coordinate at a time.
  - id: closed
    fixed: true
    label: closed
    meaning: $X$ contains the limit of every convergent sequence built from its own points.
  - id: bounded
    fixed: true
    label: bounded
    meaning: $X$ sits inside some ball $B_R(0)$.

proof:
  note: >-
    The statement names the surrounding space $M$, so that taking away "$\mathbb{R}^n$"
    does not leave "closed in $\mathbb{R}^n$" asserting it anyway.
  steps:
    - text: |
        By Thm 43.5 — in a metric space, compactness and sequential compactness are the same
        thing — it is enough to show that every sequence in $X$ has a subsequence converging
        to a point of $X$. So take a sequence $\{a^{(k)}\}$ in $X$.
      uses: [euclidean]
    - text: |
        Look only at the first coordinates. They form a bounded sequence of real numbers, so
        by Bolzano–Weierstrass — every bounded real sequence has a convergent subsequence —
        some subsequence of them converges.
      uses: [bounded, euclidean]
    - text: |
        Stay inside that subsequence and look at the second coordinates. They are bounded
        too, so pass to a further subsequence on which they also converge. After $n$ such
        passes we are left with one subsequence along which **every** coordinate converges.
      uses: [bounded, euclidean]
    - text: |
        By Thm 37.2 — a sequence in $\mathbb{R}^n$ converges exactly when it converges in
        each coordinate separately — this subsequence converges to some point $a$ of
        $\mathbb{R}^n$.
      uses: [euclidean]
    - text: |
        Every term of the subsequence lies in $X$, and $X$ is closed, so the limit $a$ lies in
        $X$ as well. Hence $X$ is sequentially compact, and therefore compact.
      uses: [closed]
    - text: |
        The converse direction, Thm 43.7, holds in any metric space whatsoever: a compact set
        is bounded because finitely many balls cover it, and closed because the limit of a
        convergent sequence inside it is reached by a subsequence and so stays inside.
---

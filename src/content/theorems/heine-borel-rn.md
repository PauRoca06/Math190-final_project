---
title: Heine–Borel in ℝⁿ
short: In ℝⁿ, a set is compact exactly when it is closed and bounded.
unit: compactness
order: 6
status: draft
source: Lecture 13 · Thm 43.9, with Thm 43.7

statement: >-
  Let $X$ be a subset of [[euclidean]]. If $X$ is [[closed]] and [[bounded]], then
  [[conclusion]]. Conversely, every compact subset of a metric space is closed and bounded
  (Thm 43.7).
conclusion: $X$ is compact

hypotheses:
  - id: euclidean
    fixed: true
    label: $\mathbb{R}^n$
    meaning: >-
      The surrounding space is $\mathbb{R}^n$ with the Euclidean distance, where
      Bolzano–Weierstrass can be applied one coordinate at a time.
  - id: closed
    label: closed
    meaning: $X$ contains the limit of every convergent sequence built from its own points.
    counterexample:
      text: |
        Take the open cube $X = (0,1)^n$ in $\mathbb{R}^n$, which is bounded but not closed. Let
        $p = (1, \dots, 1)$ and consider the open cover of $X$ by the balls $B_k$ of radius
        $\sqrt{n} - \frac{1}{k}$ around $p$, for $k \in \mathbb{N}$. They cover $X$, since every
        $x \in X$ has $d(x, p) = \sqrt{\sum_{i=1}^n (1 - x_i)^2} < \sqrt{n}$, so $x \in B_k$ for
        $k$ large enough. Then we have that we cannot keep only finitely many of them, since we
        must cover the points of $X$ close to $0$: the balls grow with $k$, so finitely many of
        them amount to the largest one, $B_K$, and it misses the point $x = (t, \dots, t)$ of
        $X$ with $t = \frac{1}{K\sqrt{n}}$, where $d(x, p) = (1 - t)\sqrt{n} = \sqrt{n} - \frac{1}{K}$.
        So $X$ is not compact.
  - id: bounded
    label: bounded
    meaning: $X$ sits inside some ball $B_R(0)$.

proof:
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

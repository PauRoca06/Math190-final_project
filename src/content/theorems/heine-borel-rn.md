---
title: Heine–Borel in ℝⁿ
short: In ℝⁿ, and only there, compactness is the same as being closed and bounded.
unit: compactness
order: 2
status: draft

statement: >-
  In [[euclidean]], a set is compact exactly when it [[closed]] and [[bounded]] — and
  then [[conclusion]].
conclusion: no sequence inside it can escape

formal: |
  A subset $X \subset \mathbb{R}^n$ is compact if and only if $X$ is closed in
  $\mathbb{R}^n$ and bounded.
source: Lecture 13 · Thm 43.9, with Thm 43.7

hypotheses:
  - id: euclidean
    label: ordinary $n$-dimensional space
    meaning: >-
      **$\mathbb{R}^n$.** The surrounding space is $\mathbb{R}^n$ with the Euclidean distance, where Bolzano–Weierstrass can be applied one coordinate at a time.
  - id: closed
    label: includes all its own boundary points
    meaning: >-
      **Closed.** $X$ contains the limit of every convergent sequence built from its own points.
  - id: bounded
    label: fits inside some ball
    meaning: >-
      **Bounded.** $X$ sits inside some ball $B_R(0)$.

proof:
  idea: |
    One direction is true in every metric space. The other is where $\mathbb{R}^n$ is
    special: boundedness feeds Bolzano–Weierstrass in each coordinate separately, and
    closedness catches the resulting limit before it can escape.
  steps:
    - text: |
        **Compact sets are closed and bounded.** This is Thm 43.7, and it holds in any metric
        space whatsoever — nothing about $\mathbb{R}^n$ is used.
    - text: |
        **Closed and bounded sets are compact.** By Thm 43.5 it is enough to show that every
        sequence in $X$ has a subsequence converging to a point of $X$. So take a sequence
        $\{a^{(k)}\}$ in $X$.
      uses: [euclidean]
    - text: |
        Look only at the first coordinates. They form a bounded sequence of real numbers, so
        by Bolzano–Weierstrass some subsequence of them converges.
      uses: [bounded, euclidean]
    - text: |
        Stay inside that subsequence and look at the second coordinates. They are bounded
        too, so pass to a further subsequence on which they also converge. After $n$ such
        passes we are left with one subsequence along which **every** coordinate converges.
      uses: [bounded, euclidean]
    - text: |
        By Thm 37.2, converging in each coordinate is the same as converging in
        $\mathbb{R}^n$, so this subsequence converges to some point $a$ of $\mathbb{R}^n$.
      uses: [euclidean]
    - text: |
        Every term of the subsequence lies in $X$, and $X$ is closed, so the limit $a$ lies in
        $X$ as well. Hence $X$ is sequentially compact, and therefore compact.
      uses: [closed]
---

## Why it matters

Thm 43.7 says compactness implies closed and bounded in **every** metric space. Only
here does the converse hold too. Finding where the converse fails is the quickest way to
see that compactness is genuinely stronger than closed-and-bounded, and that the step
quoting Bolzano–Weierstrass is not a convenience but the heart of the matter.

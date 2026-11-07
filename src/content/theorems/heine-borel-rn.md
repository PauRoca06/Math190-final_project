---
title: Heine–Borel in ℝⁿ
short: In ℝⁿ, and only there, compactness is the same as closed and bounded.
unit: compactness
order: 2
status: draft

statement: >-
  A subset of [[euclidean]] $\mathbb{R}^n$ is compact if and only if it is [[closed]]
  and [[bounded]], and then [[conclusion]].
conclusion: every sequence in it has a subsequence converging inside it

formal: |
  A subset $X \subset \mathbb{R}^n$ is compact if and only if $X$ is closed in
  $\mathbb{R}^n$ and bounded.
source: Lecture 13 · Thm 43.9 (with Thm 43.7)

hypotheses:
  - id: euclidean
    label: $\mathbb{R}^n$
    meaning: >-
      The ambient space is $\mathbb{R}^n$ with the Euclidean metric, where
      Bolzano–Weierstrass applies coordinatewise.
  - id: closed
    label: closed
    meaning: $X$ contains every limit of a convergent sequence of its own points.
  - id: bounded
    label: bounded
    meaning: $X$ is contained in some ball $B_R(0)$.

proof:
  idea: |
    One direction holds in every metric space. The other is where $\mathbb{R}^n$ is
    special: boundedness feeds Bolzano–Weierstrass in each coordinate, and closedness
    catches the resulting limit.
  steps:
    - text: |
        **($\Rightarrow$)** By Thm 43.7 every compact subset of a metric space is closed and
        bounded. This direction uses nothing about $\mathbb{R}^n$.
    - text: |
        **($\Leftarrow$)** By Thm 43.5 it is enough to show $X$ is sequentially compact. Let
        $\{a^{(k)}\}$ be a sequence in $X$.
      uses: [euclidean]
    - text: |
        The first coordinates $\{a_1^{(k)}\}$ form a bounded real sequence, so by
        Bolzano–Weierstrass some subsequence of them converges.
      uses: [bounded, euclidean]
    - text: |
        Within that subsequence, the second coordinates are again bounded, so pass to a further
        subsequence on which they converge too. After $n$ steps we have one subsequence
        $\{b^{(k)}\}$ along which every coordinate converges.
      uses: [bounded, euclidean]
    - text: |
        By Thm 37.2 convergence in $\mathbb{R}^n$ is coordinatewise, so $\{b^{(k)}\}$ converges to
        some $a \in \mathbb{R}^n$.
      uses: [euclidean]
    - text: |
        Since $X$ is closed and every $b^{(k)} \in X$, the limit satisfies $a \in X$. Hence $X$ is
        sequentially compact, and therefore compact.
      uses: [closed]
---

## Why it matters

Thm 43.7 says compact $\Rightarrow$ closed and bounded in **every** metric space. Only
here does the converse hold. Finding where the converse fails is the quickest way to see
that compactness is genuinely stronger than closed-and-bounded, and that the step
quoting Bolzano–Weierstrass is not a convenience but the heart of the matter.

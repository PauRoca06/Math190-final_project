---
title: Continuous Image of a Compact Space
short: Continuous maps carry compact sets to compact sets.
unit: compactness
order: 7
status: draft
source: Lecture 13 · Thm 44.1

statement: >-
  Let $(M_1, d_1)$ and $(M_2, d_2)$ be metric spaces, let $f : M_1 \to M_2$ be
  [[continuous]], and let $M_1$ be [[compact]]. Then [[conclusion]].
conclusion: $f(M_1)$ is a compact subset of $M_2$

hypotheses:
  - id: continuous
    fixed: true
    label: continuous
    meaning: $f$ is continuous at every point of $M_1$.
  - id: compact
    fixed: true
    label: compact
    meaning: Every open cover of $M_1$ has a finite subcover.

proof:
  steps:
    - text: |
        Take any sequence of values in the image and write its terms as $f(x_n)$ for points
        $x_n$ in $M_1$. By Thm 43.5 — compactness and sequential compactness agree in a
        metric space — it is enough to find a subsequence of these values converging to a
        point of the image.
    - text: |
        Since $M_1$ is compact it is sequentially compact, so the inputs have a subsequence
        $\{x_{n_k}\}$ converging to some point $a$ of $M_1$.
      uses: [compact]
    - text: |
        By Thm 40.2 — a function is continuous at a point exactly when it sends sequences
        converging there to sequences converging to its value — the values $f(x_{n_k})$
        converge to $f(a)$.
      uses: [continuous]
    - text: |
        And $f(a)$ is itself a value of the function, so the limit lies in the image. Hence
        the image is sequentially compact, and therefore compact.
      uses: [continuous, compact]
---

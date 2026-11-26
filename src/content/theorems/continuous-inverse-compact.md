---
title: Continuous Inverse on a Compact Space
short: A continuous bijection out of a compact space has a continuous inverse.
unit: compactness
order: 8
status: draft
source: Lecture 13 · Thm 44.3

statement: >-
  Let $f : M_1 \to M_2$ be a [[continuous]], [[bijective]] map between metric spaces,
  with $M_1$ [[compact]]. Then [[conclusion]].
conclusion: >-
  $f^{-1} : M_2 \to M_1$ is continuous

hypotheses:
  - id: continuous
    fixed: true
    label: continuous
    meaning: $f$ is continuous at every point of $M_1$.
  - id: bijective
    fixed: true
    label: bijective
    meaning: >-
      $f$ is injective and surjective, so the inverse $f^{-1}$ exists as a function in the
      first place.
  - id: compact
    label: compact
    meaning: Every open cover of $M_1$ has a finite subcover.

proof:
  steps:
    - text: |
        By Thm 40.5 — a map is continuous exactly when the preimage of every closed set is
        closed — the inverse is continuous provided the preimage of each closed
        $C \subset M_1$ under $f^{-1}$ is closed. That preimage is simply the image $f(C)$,
        so we must show $f(C)$ is closed in $M_2$ whenever $C$ is closed in $M_1$.
      uses: [bijective]
    - text: |
        So let $C$ be a closed subset of $M_1$. By Thm 43.8 — a closed subset of a compact
        space is compact — the set $C$ is compact.
      uses: [compact]
    - text: |
        The restriction of $f$ to $C$ is still continuous, and $C$ is compact, so by Thm 44.1 —
        the continuous image of a compact space is compact — the set $f(C)$ is compact.
      uses: [continuous, compact]
    - text: |
        By Thm 43.7 — every compact subset of a metric space is closed and bounded — the set
        $f(C)$ is closed in $M_2$.
      uses: [continuous, compact]
    - text: |
        That is exactly the condition from the first step, so $f^{-1}$ is continuous.
      uses: [bijective, continuous, compact]
---

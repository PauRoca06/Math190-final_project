---
title: Continuous Inverse on a Compact Space
short: A continuous bijection out of a compact space can be run backwards safely.
unit: compactness
order: 4
status: draft

statement: >-
  If a function with [[continuous]] matches up a [[compact]] space with another one
  [[bijective]], then [[conclusion]].
conclusion: running it backwards is continuous too

formal: |
  Let $f : M_1 \to M_2$ be a continuous bijection between metric spaces, with $M_1$
  compact. Then $f^{-1} : M_2 \to M_1$ is continuous, so $f$ is a homeomorphism.
source: Lecture 13 · Thm 44.3

hypotheses:
  - id: continuous
    label: no jumps or breaks
    meaning: >-
      **Continuous.** $f$ is continuous at every point of $M_1$.
  - id: compact
    label: compact
    meaning: >-
      **Compact.** Every open cover of $M_1$ has a finite subcover.
  - id: bijective
    label: point for point
    meaning: >-
      **Bijective.** $f$ is injective and surjective, so the inverse exists as a function in the first place.

proof:
  idea: |
    By the topological description of continuity, the inverse is continuous exactly when
    the original function sends closed sets to closed sets. On a compact space, closed
    pieces are compact — and compactness is the property that survives being pushed
    forwards.
  steps:
    - text: |
        By Thm 40.5, the inverse is continuous exactly when the preimage of each closed set
        under it is closed. The preimage of $C$ under $f^{-1}$ is simply the image $f(C)$, so
        we must show that $f(C)$ is closed in $M_2$ whenever $C$ is closed in $M_1$.
      uses: [bijective]
    - text: |
        So let $C$ be a closed subset of $M_1$. A closed subset of a compact space is itself
        compact, by Thm 43.8, so $C$ is compact.
      uses: [compact]
    - text: |
        The continuous image of a compact space is compact, by Thm 44.1, so $f(C)$ is compact.
      uses: [continuous]
    - text: |
        Every compact subset of a metric space is closed, by Thm 43.7. Hence $f(C)$ is closed
        in $M_2$.
      uses: [continuous, compact]
    - text: |
        That is exactly the condition from the first step, so $f^{-1}$ is continuous.
      uses: [bijective, continuous, compact]
---

## Why it matters

Being a continuous bijection is not the same as being an isomorphism of metric spaces —
the inverse can tear things apart. Compactness is precisely what rules that out, which
is why "continuous bijection from a compact space" is a phrase worth remembering.

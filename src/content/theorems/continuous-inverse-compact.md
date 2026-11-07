---
title: Continuous Inverse on a Compact Space
short: A continuous bijection out of a compact space has a continuous inverse.
unit: compactness
order: 4
status: draft

statement: >-
  If $f : M_1 \to M_2$ is [[continuous]] and [[bijective]] and $M_1$ is [[compact]], then
  [[conclusion]].
conclusion: $f^{-1}$ is continuous

formal: |
  Let $f : M_1 \to M_2$ be a continuous bijection between metric spaces with $M_1$
  compact. Then $f^{-1} : M_2 \to M_1$ is continuous, so $f$ is a homeomorphism.
source: Lecture 13 · Thm 44.3

hypotheses:
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at every point of $M_1$.
  - id: bijective
    label: bijective
    meaning: $f$ is injective and surjective, so $f^{-1}$ exists as a function.
  - id: compact
    label: compact
    meaning: Every open cover of $M_1$ has a finite subcover.

proof:
  idea: |
    By the topological characterisation of continuity, $f^{-1}$ is continuous exactly
    when $f$ maps closed sets to closed sets. On a compact space, closed sets are compact
    — and compactness is what survives being pushed forward.
  steps:
    - text: |
        By Thm 40.5 it is enough to show that $(f^{-1})^{-1}(C) = f(C)$ is closed in $M_2$ for
        every closed $C \subset M_1$.
      uses: [bijective]
    - text: |
        Let $C \subset M_1$ be closed. By Thm 43.8, a closed subset of a compact space is
        compact, so $C$ is compact.
      uses: [compact]
    - text: |
        By Thm 44.1 the continuous image $f(C)$ is compact.
      uses: [continuous]
    - text: |
        By Thm 43.7 every compact subset of a metric space is closed, so $f(C)$ is closed in $M_2$.
      uses: [continuous, compact]
    - text: |
        Hence $f^{-1}$ is continuous.
      uses: [bijective, continuous, compact]
---

## Why it matters

Being a continuous bijection is not the same as being an isomorphism of metric spaces:
the inverse can tear things apart. Compactness is exactly what rules that out, and this
theorem is the reason "continuous bijection from a compact space" is a phrase worth
remembering.

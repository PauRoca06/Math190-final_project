---
title: Closed Subsets of Compact Spaces
short: A closed piece of a compact space is compact.
unit: compactness
order: 5
status: draft
source: Lecture 13 · Thm 43.8

statement: >-
  Let $C$ be a [[closed]] subset of a [[compact]] metric space $M$. Then [[conclusion]].
conclusion: $C$ is compact

hypotheses:
  - id: closed
    label: closed
    meaning: $C$ contains the limit of every convergent sequence of its own points.
  - id: compact
    label: compact
    meaning: The surrounding space $M$ is compact.

proof:
  steps:
    - text: |
        By Thm 43.5 — compactness and sequential compactness agree in a metric space — it is
        enough to show that every sequence in $C$ has a subsequence converging to a point of
        $C$. So take a sequence $\{x_n\}$ in $C$.
    - text: |
        Since $M$ is compact, it is sequentially compact, so some subsequence $\{x_{n_k}\}$
        converges to a point $x$ of $M$.
      uses: [compact]
    - text: |
        That limit is the limit of a sequence of points of $C$, so it is a limit point of $C$.
        Because $C$ is closed, $x \in C$. So $C$ is sequentially compact, and therefore compact.
      uses: [closed]
---

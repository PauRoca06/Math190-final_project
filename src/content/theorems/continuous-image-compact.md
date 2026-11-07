---
title: Continuous Image of a Compact Space
short: Continuous maps carry compact sets to compact sets.
unit: compactness
order: 3
status: draft

statement: >-
  If $f : M_1 \to M_2$ is [[continuous]] and $M_1$ is [[compact]], then [[conclusion]].
conclusion: $f(M_1)$ is compact

formal: |
  Let $(M_1,d_1)$ and $(M_2,d_2)$ be metric spaces, $f : M_1 \to M_2$ continuous and $M_1$
  compact. Then $f(M_1)$ is a compact subset of $M_2$.
source: Lecture 13 · Thm 44.1

hypotheses:
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at every point of $M_1$.
  - id: compact
    label: compact
    meaning: Every sequence in $M_1$ has a subsequence converging in $M_1$ (Thm 43.5).

proof:
  idea: |
    Take a sequence in the image, pull it back to the domain, use compactness there, and
    push the convergent subsequence forward with continuity.
  steps:
    - text: |
        Let $\{f(x_n)\}$ be a sequence in $f(M_1)$, where $\{x_n\} \subset M_1$. By Thm 43.5 it
        suffices to find a subsequence converging inside $f(M_1)$.
    - text: |
        Since $M_1$ is compact, it is sequentially compact, so there is a subsequence
        $\{x_{n_k}\}$ with $x_{n_k} \to a$ for some $a \in M_1$.
      uses: [compact]
    - text: |
        By sequential continuity (Thm 40.2), $\lim_{k \to \infty} f(x_{n_k}) = f(a)$.
      uses: [continuous]
    - text: |
        And $f(a) \in f(M_1)$, so the limit lies in the image. Hence $f(M_1)$ is sequentially
        compact, and therefore compact.
      uses: [continuous, compact]
---

## Why it matters

This single theorem absorbs the Extreme Value Theorem: a continuous real-valued function
on a compact space has compact image, a compact subset of $\mathbb{R}$ is closed and
bounded, and a closed bounded set contains its own supremum. Note what is *not* claimed:
images of **open** sets need not be open, and images of closed sets need not be closed.

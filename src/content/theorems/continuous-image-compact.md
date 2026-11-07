---
title: Continuous Image of a Compact Space
short: Continuous functions carry compact sets to compact sets.
unit: compactness
order: 3
status: draft

statement: >-
  A function with [[continuous]] cannot destroy compactness: if the space it starts from
  is [[compact]], then [[conclusion]].
conclusion: the set of values it produces is compact too

formal: |
  Let $(M_1, d_1)$ and $(M_2, d_2)$ be metric spaces, let $f : M_1 \to M_2$ be continuous,
  and let $M_1$ be compact. Then $f(M_1)$ is a compact subset of $M_2$.
source: Lecture 13 · Thm 44.1

hypotheses:
  - id: continuous
    label: no jumps or breaks
    meaning: >-
      **Continuous.** $f$ is continuous at every point of $M_1$.
  - id: compact
    label: compact
    meaning: >-
      **Compact.** Every sequence in $M_1$ has a subsequence converging inside $M_1$ — the sequential form of compactness, by Thm 43.5.

proof:
  idea: |
    Take a sequence of output values, pull it back to the inputs that produced it, use
    compactness there to find a subsequence that settles, and push that back through the
    function using continuity.
  steps:
    - text: |
        Take any sequence of values in the image; write its terms as $f(x_n)$ for points
        $x_n$ in $M_1$. By Thm 43.5 it is enough to find a subsequence of these values that
        converges to a point of the image.
    - text: |
        Since $M_1$ is compact it is sequentially compact, so the inputs have a subsequence
        $\{x_{n_k}\}$ converging to some point $a$ of $M_1$.
      uses: [compact]
    - text: |
        Continuity means exactly that convergence survives being pushed through the
        function (Thm 40.2), so the values $f(x_{n_k})$ converge to $f(a)$.
      uses: [continuous]
    - text: |
        And $f(a)$ is itself a value of the function, so the limit lies in the image. Hence
        the image is sequentially compact, and therefore compact.
      uses: [continuous, compact]
---

## Why it matters

This one theorem absorbs the Extreme Value Theorem: a continuous real-valued function on
a compact space has compact image, a compact subset of $\mathbb{R}$ is closed and
bounded, and a closed bounded set of reals contains its own supremum. Note carefully
what is *not* claimed — images of **open** sets need not be open, and images of closed
sets need not be closed.

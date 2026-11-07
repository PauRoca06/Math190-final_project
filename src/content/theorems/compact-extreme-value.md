---
title: Extreme Values on a Compact Space
short: A continuous real function on a compact space is bounded and attains a maximum and a minimum.
unit: compactness
order: 2
status: draft
source: Lecture 12 · Thm 42.6

statement: >-
  Let $(M,d)$ be a non-empty [[compact]] metric space and let $f : M \to \mathbb{R}$ be
  [[continuous]]. Then [[conclusion]].
conclusion: $f$ is bounded, and it attains a maximum and a minimum on $M$

hypotheses:
  - id: compact
    label: compact
    meaning: Every open cover of $M$ has a finite subcover.
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at every point of $M$.

proof:
  note: >-
    **Corrected statement.** The lecture's statement leaves out that $f$ is continuous,
    though the proof uses it throughout; it is restored. It also needs $M$ to be non-empty,
    or there is no value to be a maximum. The lecture gives the proof as a sketch; the steps
    below fill it in, following the same two ideas.
  steps:
    - text: |
        **$f$ is bounded.** For each $x \in M$, continuity at $x$ with $\varepsilon = 1$ gives
        $\delta_x > 0$ with $|f(y) - f(x)| < 1$, and so $|f(y)| < |f(x)| + 1$, for every
        $y \in B_{\delta_x}(x)$.
      uses: [continuous]
    - text: |
        These balls cover $M$, so by compactness finitely many of them do:
        $M = B_{\delta_{x_1}}(x_1) \cup \cdots \cup B_{\delta_{x_n}}(x_n)$.
      uses: [compact]
    - text: |
        Every $y \in M$ lies in one of these balls, so
        $|f(y)| < \max\{|f(x_1)|, \dots, |f(x_n)|\} + 1$. So $f$ is bounded.
      uses: [continuous, compact]
    - text: |
        **$f$ attains a maximum.** The values of $f$ form a non-empty bounded set, so by the
        Completeness Axiom they have a least upper bound $S$. Suppose no point has $f(x) = S$,
        so that $f(x) < S$ everywhere.
    - text: |
        Then $g(x) = \dfrac{1}{S - f(x)}$ is defined on all of $M$, and it is continuous by
        Thm 40.4 (combinations of continuous real functions, including quotients with a
        denominator that is never zero, are continuous).
      uses: [continuous]
    - text: |
        By the first part, applied to $g$, there is $N$ with $g(x) < N$ for every $x$. That
        rearranges to $f(x) < S - \tfrac1N$ for every $x$, so $S - \tfrac1N$ is an upper bound
        smaller than $S$ — contradicting that $S$ is the *least* upper bound.
      uses: [compact]
    - text: |
        So the maximum is attained. The function $-f$ is continuous too (Thm 40.4 — a constant
        multiple of a continuous real function is continuous), so applying the same argument to
        $-f$ shows the minimum is attained.
      uses: [continuous, compact]
---

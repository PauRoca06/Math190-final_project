---
title: Continuous Inverse on a Compact Space
short: A continuous bijection out of a compact space has a continuous inverse.
unit: compactness
order: 8
status: ready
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
    counterexample:
      text: |
        Suppose $M_1$ need not be compact. Take $M_1 = [0,1) \cup \{2\}$ and let $f(x) = x$ on
        $[0,1)$, $f(2) = 1$. Then $M_2 = [0,1]$.
      why: |
        $f$ is strictly increasing, so it is injective, and it hits every point of $[0,1]$, so it is
        a bijection. It is continuous: on $[0,1)$ it is $f(x) = x$, and $2$ is isolated in $M_1$,
        since the only point of $M_1$ within $\frac{1}{2}$ of $2$ is $2$ itself. $M_1$ is not
        compact since it is not closed in $\mathbb{R}$ (Thm 43.7), since there are sequences in
        $M_1$ with a limit outside $M_1$: consider $a_n = 1 - \frac{1}{n}$, which has all terms in
        $M_1$ but converges to $1 \notin M_1$. Finally, $f^{-1}$ is not continuous at $1$ since
        $f^{-1}(1) = 2$ but $\lim_{y \to 1} f^{-1}(y) = 1$, because $f^{-1}(y) = y$ for every $y <
        1$.
      figure:
        scene:
          type: function
          view: { x: [-0.15, 2.4], y: [-0.15, 1.3] }
          pieces:
            - { f: 'x', from: 0, to: 1, open: [false, true] }
            - { f: '1', from: 2, to: 2 }
          marks:
            - { kind: interval, from: 0, to: 1, open: [false, true], label: '$[0,1)$', tone: muted }
            - { kind: interval, from: 2, to: 2, label: '$\{2\}$', tone: muted }
            - { kind: segment, from: [1, 1], to: [2, 1], label: '$f(2) = 1$ fills the hole', place: above, tone: fail }
        caption: >-
          Read the graph sideways to get $f^{-1}$: values just below $1$ come from points just below
          $1$, but $1$ itself comes from $2$, so $f^{-1}$ jumps there.

example:
  scene:
    type: function
    view: { x: [-0.15, 1.25], y: [-0.15, 1.2] }
    pieces:
      - { f: 'x**2', from: 0, to: 1 }
    marks:
      - { kind: interval, from: 0, to: 1, label: '$M_1 = [0,1]$', tone: muted }
  caption: >-
    $M_1 = [0,1]$ is compact, and $f(x) = x^2$ is a continuous bijection onto $[0,1]$. Read the
    graph sideways and you get $f^{-1}(y) = \sqrt{y}$, with no jumps.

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

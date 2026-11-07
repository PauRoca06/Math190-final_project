---
# A DRAFT page: statement and one counterexample written, the rest still to do.
# Shows how the site looks while a theorem is in progress.
title: Intermediate Value Theorem
short: A continuous function on an interval takes every value between any two of its values.
unit: continuity
order: 1
status: draft
buildsOn: []

statement: >-
  If $f$ is [[continuous]] on an [[interval]] $I$, $a, b \in I$, and $y$ lies between
  $f(a)$ and $f(b)$, then [[conclusion]].
conclusion: $f(c) = y$ for some $c$ between $a$ and $b$

hypotheses:
  - id: continuous
    label: continuous
    meaning: No jumps, no holes.
    counterexample:
      title: A step function
      hint: Jump over the value instead of passing through it.
      construction: |
        On $I = [0, 2]$ let $f(x) = 0$ for $x < 1$ and $f(x) = 1$ for $x \ge 1$.
        Take $a = 0$, $b = 2$ and $y = \tfrac12$.
      fails: |
        $f$ only takes the values $0$ and $1$, so **nothing maps to $\tfrac12$**.
      figure:
        scene:
          type: function
          view: { x: [-0.3, 2.4], y: [-0.4, 1.4] }
          pieces:
            - { f: "0", from: 0, to: 1, open: [false, true] }
            - { f: "1", from: 1, to: 2 }
          marks:
            - { kind: hline, y: 0.5, tone: fail, label: "$y = \\tfrac12$ is skipped" }

  - id: interval
    label: interval
    meaning: >-
      $I$ has no gaps: if $s < t$ are in $I$, so is everything between them.

example:
  scene:
    type: function
    view: { x: [-0.3, 3.3], y: [-1.6, 1.6] }
    pieces:
      - { f: "sin(2*x) * 1.2", from: 0, to: 3 }
    marks:
      - { kind: hline, y: 0.6, label: "$y$" }
  caption: Every horizontal line between $f(a)$ and $f(b)$ must cross the graph.
---

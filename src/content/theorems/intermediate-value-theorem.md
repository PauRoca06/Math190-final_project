---
title: Intermediate Value Theorem
short: A continuous function on an interval takes every value between two of its values.
unit: compactness
order: 13
status: ready
source: Lecture 14 · Thm 45.6

statement: >-
  Let $D$ be [[interval]], let $f : D \to \mathbb{R}$ be [[continuous]], and let $a < b$ be
  points of $D$ with $f(a) < f(b)$. Then for every $y$ with $f(a) < y < f(b)$, [[conclusion]].
conclusion: there is $x \in D$ with $a \le x \le b$ and $f(x) = y$

hypotheses:
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at every point of $D$.
    counterexample:
      text: |
        Suppose $f$ need not be continuous. Take $D = [0,1]$, which is an interval, and let $f(x) =
        0$ for $x \in [0,1)$ and $f(1) = 1$, which is not continuous at $1$.
      why: |
        With $a = 0$ and $b = 1$ we have $f(a) = 0 < 1 = f(b)$, but for $y = \frac{1}{2}$ there is
        no $x \in [0,1]$ with $f(x) = \frac{1}{2}$, since $f$ only takes the values $0$ and $1$. So
        the conclusion fails.
      figure:
        scene:
          type: function
          view: { x: [-0.25, 1.3], y: [-0.25, 1.3] }
          pieces:
            - { f: '0', from: 0, to: 1, open: [false, true] }
            - { f: '1', from: 1, to: 1 }
          marks:
            - { kind: hline, y: 0.5, label: '$y = \tfrac12$', tone: fail }
            - { kind: note, x: 1, y: 1, text: '$f(1) = 1$', place: above-left, tone: muted }
            - { kind: note, x: 0.5, y: 0, text: '$f = 0$ on $[0,1)$', place: above, tone: muted }
        caption: >-
          $f$ jumps from $0$ straight to $1$ at $x = 1$, so the line $y = \tfrac12$ passes through
          the jump without ever meeting the graph.
  - id: interval
    label: an interval
    meaning: >-
      The domain is a whole interval, with no gaps — so, by Thm 45.4, it is connected.
    counterexample:
      text: |
        Suppose we allow $D$ to not be an interval. Take $D = \{0, 1\}$; then we could define the
        function $f(0) = 0$ and $f(1) = 1$.
      why: |
        It is continuous, since each point of $D$ is isolated: the only point of $D$ within
        $\frac{1}{2}$ of $0$ is $0$ itself, and likewise for $1$. With $a = 0$ and $b = 1$ we have
        $f(a) = 0 < 1 = f(b)$, but for $y = \frac{1}{2}$ there are no values in the domain such that
        $f(x) = \frac{1}{2}$, since the only points of $D$ are $0$ and $1$. So the conclusion fails.
      figure:
        scene:
          type: function
          view: { x: [-0.25, 1.3], y: [-0.25, 1.3] }
          pieces:
            - { f: '0', from: 0, to: 0 }
            - { f: '1', from: 1, to: 1 }
          marks:
            - { kind: hline, y: 0.5, label: '$y = \tfrac12$', tone: fail }
            - { kind: note, x: 0, y: 0, text: '$f(0) = 0$', place: above-right, tone: muted }
            - { kind: note, x: 1, y: 1, text: '$f(1) = 1$', place: above-left, tone: muted }
            - { kind: note, x: 0.5, y: 0, text: 'no points of $D$ here', place: above, tone: accent }
        caption: >-
          $D = \{0,1\}$ is just two points, so the graph is just two dots, and the line
          $y = \tfrac12$ runs between them.

example:
  scene:
    type: function
    view: { x: [-0.25, 1.3], y: [-0.25, 1.3] }
    pieces:
      - { f: 'x**2', from: 0, to: 1 }
    marks:
      - { kind: hline, y: 0.5, label: '$y = \tfrac12$', tone: muted }
      - { kind: point, x: 0, label: '$f(a)$', tone: muted }
      - { kind: point, x: 1, label: '$f(b)$', tone: muted }
      - { kind: point, x: 0.70710678, label: '$f(x) = y$', tone: ok }
  caption: >-
    Continuous on an interval: to get from $f(a)$ up to $f(b)$ the graph has to cross the
    line $y$ somewhere in between.

proof:
  note: >-
    The lecture's last sentence says $y$ "belongs to $(f(a), f(b))$", which is how $y$ was
    chosen. What is needed, and what is shown in step 3, is that $y$ belongs to $f([a,b])$.

    The lecture takes the domain to be $[a,b]$. Here it is an interval $D$ containing
    $a$ and $b$, so that taking away "an interval" does not leave the brackets asserting
    it anyway; the proof works on $[a,b] \subset D$.
  steps:
    - text: |
        $D$ is an interval containing $a$ and $b$, so it contains every number between them:
        $[a,b] \subset D$. By Thm 45.4 (the connected subsets of $\mathbb{R}$ are exactly the
        points and the intervals), $[a,b]$ is connected.
      uses: [interval]
    - text: |
        $f$ is continuous on $D$, so in particular on $[a,b]$. By Thm 45.5 (a continuous image
        of a connected space is connected), the set of values $f([a,b])$ is connected. It is a subset of $\mathbb{R}$, so by Thm 45.4 again it is a
        point or an interval.
      uses: [continuous]
    - text: |
        It contains the two different numbers $f(a)$ and $f(b)$, so it is not a single point:
        it is an interval. An interval contains every number between any two of its points,
        so it contains $y$. That is, $y = f(x)$ for some $x \in [a,b]$.
---

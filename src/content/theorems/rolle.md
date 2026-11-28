---
title: Rolle’s Theorem
short: A smooth function that starts and ends at the same height is flat somewhere in between.
unit: differentiation
order: 5
status: ready
source: Lecture 15 · Thm 49.7

statement: >-
  Let $f : [a,b] \to \mathbb{R}$ be [[continuous]] on $[a,b]$ and [[differentiable]] on
  $(a,b)$, with [[equal-ends]]. Then [[conclusion]].
conclusion: there is $c \in (a,b)$ with $f'(c) = 0$

hypotheses:
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at every point of $[a,b]$, including the endpoints.
    counterexample:
      text: |
        Suppose we do not require $f$ to be continuous on $[a,b]$. Consider the function $f : [0,1]
        \to \mathbb{R}$ defined by $f(x) = x$ for $x \in [0,1)$ and $f(1) = 0$, which is not
        continuous at $1$ but is differentiable on $(0,1)$.
      why: |
        Then $f'(x) = 1$ on all of $(0,1)$, so the derivative never vanishes even though $f(0) = 0 =
        f(1)$.
      figure:
        scene:
          type: function
          view: { x: [-0.15, 1.2], y: [-0.25, 1.25] }
          pieces:
            - { f: 'x', from: 0, to: 1, open: [false, true] }
            - { f: '0', from: 1, to: 1 }
          marks:
            - { kind: note, x: 0, y: 0, text: '$f(0) = 0$', place: above-left, tone: muted }
            - { kind: note, x: 1, y: 0, text: '$f(1) = 0$', place: above-right, tone: muted }
            - { kind: note, x: 0.5, y: 0.5, text: 'slope $1$ everywhere', place: above-left, tone: fail }
            - { kind: segment, from: [1, 1], to: [1, 0], label: 'jump', place: right, tone: fail }
        caption: >-
          The ends are level, $f(0) = 0 = f(1)$, but the graph never turns around: it climbs with
          slope $1$ and then jumps back down at $1$, so its tangent is never flat.
  - id: differentiable
    fixed: true
    label: differentiable
    meaning: $f$ has a derivative at every point strictly between $a$ and $b$.
  - id: equal-ends
    fixed: true
    label: $f(a) = f(b)$
    meaning: The function takes the same value at both endpoints.

example:
  scene:
    type: function
    view: { x: [-0.15, 1.2], y: [-0.25, 1.25] }
    pieces:
      - { f: 'sin(PI*x)', from: 0, to: 1 }
    marks:
      - { kind: segment, from: [0.25, 1], to: [0.75, 1], dashed: false, tone: ok }
      - { kind: point, x: 0.5, label: '$f''(c) = 0$', tone: ok }
      - { kind: note, x: 0, y: 0, text: '$f(a)$', place: above-left, tone: muted }
      - { kind: note, x: 1, y: 0, text: '$f(b)$', place: above-right, tone: muted }
  caption: >-
    Continuous, with level ends: the graph has to turn around somewhere, and where it turns
    the tangent is flat.

proof:
  note: >-
    The lecture says the maximum is attained "at some $c \in (a,b)$". Step 2 gives the
    reason: $f(a) = f(b)$, so a value above $f(a)$ is not taken at either endpoint. Step 2 also
    notes that a maximum over all of $[a,b]$ is in particular a local maximum, which is what
    Thm 49.3 asks for.
  steps:
    - text: |
        By the Extreme Value Theorem (Thm 34.4: a continuous function on a closed bounded
        interval attains a maximum and a minimum), $f$ attains a largest value $\max f$ and a
        smallest value $\min f$ on $[a,b]$.
      uses: [continuous]
    - text: |
        If $\max f > f(a)$, the maximum is not attained at $a$, nor at $b$, since
        $f(b) = f(a)$. So it is attained at some $c$ strictly between $a$ and $b$. A largest
        value on all of $[a,b]$ is in particular a local maximum.
      uses: [equal-ends]
    - text: |
        By Thm 49.3 (at a local maximum or minimum inside the interval where $f$ is
        differentiable, the derivative is zero), $f'(c) = 0$.
      uses: [differentiable]
    - text: |
        If $\min f < f(a)$, the same argument applied to the minimum gives a point
        $c \in (a,b)$ with $f'(c) = 0$.
      uses: [equal-ends, differentiable]
    - text: |
        In the only remaining case, $\max f = \min f = f(a)$: $f$ is constant, and
        $f'(c) = 0$ for every $c \in (a,b)$.
---

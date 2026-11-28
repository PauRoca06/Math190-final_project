---
title: Extreme Value Theorem
short: A continuous function on a closed bounded interval attains a maximum and a minimum.
unit: continuity
order: 10
status: ready
source: Lecture 8 · Thm 34.4

statement: >-
  Let $I$ be a [[closed]], [[bounded]] interval, and let $f : I \to \mathbb{R}$ be
  [[continuous]] on $I$. Then [[conclusion]].
conclusion: >-
  there exist $c, d \in I$ with $f(c) \le f(x) \le f(d)$ for every $x \in I$ — that is,
  $f$ attains a minimum at $c$ and a maximum at $d$

hypotheses:
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at every point of $I$.
    counterexample:
      text: |
        Suppose $f$ can have discontinuities. Take $I = [0,1]$ and define $f(x) = \frac{1}{x}$ for
        $0 < x \le 1$ and $f(0) = 0$, so that $f$ is continuous at every point of $I$ except $0$.
      why: |
        Since $f(x) = \frac{1}{x}$ grows without bound as $x$ approaches $0$, $f$ does not attain a
        maximum: for every $x \in (0,1]$ we have $\frac{x}{2} \in (0,1]$ and
        $f\left(\frac{x}{2}\right) = \frac{2}{x} > f(x)$, while $f(0) = 0 < f(1)$. Thus there does
        not exist such a point $d$ in $I$.
      figure:
        scene:
          type: function
          view: { x: [-0.15, 1.2], y: [-0.6, 8] }
          pieces:
            - { f: '1/x', from: 0, to: 1, open: [true, false], samples: 900 }
            - { f: '0', from: 0, to: 0 }
          marks:
            - { kind: interval, from: 0, to: 1, label: '$I = [0,1]$', tone: muted }
            - { kind: note, x: 0, y: 0, text: '$f(0) = 0$', place: right, tone: muted }
            - { kind: point, x: 0.5, label: '$f(x)$', tone: muted }
            - { kind: point, x: 0.25, label: '$f\left(\frac{x}{2}\right)$', tone: fail }
            - { kind: note, x: 0.13, y: 7.6, text: 'no highest point', place: right, tone: fail }
        caption: >-
          As $x$ approaches $0$ the graph of $\frac{1}{x}$ runs off the top of the picture: halving
          $x$ always doubles the value, so no point $d$ is the highest.
  - id: closed
    label: closed
    meaning: The interval $I$ contains its endpoints.
    counterexample:
      text: |
        Suppose we allow $I$ to be an interval that is not closed. Consider the function $f(x) = x$
        on the open interval $I = (0,1)$, which is bounded, and $f$ is continuous.
      why: |
        Since $f$ is strictly increasing on $I$ and $1$ is not in $I$, it does not attain a maximum:
        for every $x \in (0,1)$, the point $\frac{x+1}{2}$, closer to $1$, is also in $(0,1)$ and
        $f\left(\frac{x+1}{2}\right) = \frac{x+1}{2} > x = f(x)$. Thus there does not exist such a
        point $d$ in $I$.
      figure:
        scene:
          type: function
          view: { x: [-0.15, 1.2], y: [-0.15, 1.2] }
          pieces:
            - { f: 'x', from: 0, to: 1, open: [true, true] }
          marks:
            - { kind: interval, from: 0, to: 1, open: [true, true], label: '$I = (0,1)$', tone: muted }
            - { kind: hline, y: 1, label: '$1$ is never reached', tone: fail }
            - { kind: point, x: 0.6, label: '$f(x)$', tone: muted }
            - { kind: point, x: 0.8, label: '$f\left(\frac{x+1}{2}\right)$', tone: fail }
        caption: >-
          The values climb towards $1$, but $1$ is not in $I$: whatever point you pick, the point
          $\frac{x+1}{2}$, halfway to $1$, is higher.
  - id: bounded
    label: bounded
    meaning: $I$ has finite length, so neither end of it runs off to $\pm\infty$.
    counterexample:
      text: |
        Suppose we allow $I$ to be an unbounded interval. Consider the function $f(x) = x$ on the
        closed interval $I = [0,\infty)$, which contains its endpoint $0$, and $f$ is continuous.
      why: |
        Since $f(x) = x$ grows without bound as $x \to \infty$, it does not attain a maximum at any
        point of $I$: for every $x \in I$ we have $x + 1 \in I$ and $f(x + 1) = x + 1 > f(x)$. Thus
        there does not exist such a point $d$ in $I$.
      figure:
        scene:
          type: function
          view: { x: [-0.4, 6], y: [-0.4, 6] }
          pieces:
            - { f: 'x', from: 0, to: 7 }
          marks:
            - { kind: interval, from: 0, to: 7, label: '$I = [0,\infty)$', tone: muted }
            - { kind: point, x: 2.5, label: '$f(x)$', tone: muted }
            - { kind: point, x: 3.5, label: '$f(x+1)$', tone: fail }
            - { kind: note, x: 5.9, y: 5.9, text: 'and on, forever', place: left, tone: fail }
        caption: >-
          Every point is beaten by the one a step to the right, and the interval never ends, so
          there is always another step.

example:
  scene:
    type: function
    view: { x: [-0.15, 1.2], y: [-0.15, 1.1] }
    pieces:
      - { f: '0.5 + 0.4*sin(6*x)', from: 0, to: 1 }
    marks:
      - { kind: interval, from: 0, to: 1, label: '$I = [0,1]$', tone: muted }
      - { kind: point, x: 0.26179939, label: 'maximum at $d$', tone: ok }
      - { kind: point, x: 0.78539816, label: 'minimum at $c$', tone: ok }
  caption: >-
    Continuous on a closed, bounded interval: the graph has a highest point and a lowest
    point.

proof:
  note: >-
    Two additions to the lecture's proof. It cites Thm 33.2 for the continuity of
    $1/(M - f)$, but Thm 33.2 as stated in lecture does not cover quotients; the version on
    this site does, with the extension explained there. And the lecture proves only that the
    maximum is attained; the minimum (step 6) is supplied.

    The statement calls the interval $I$ rather than $[a,b]$, so that taking away
    "closed" or "bounded" does not leave the brackets asserting it anyway. In the proof
    $I = [a,b]$.
  steps:
    - text: |
        By the Boundedness Theorem — a continuous function on a closed bounded interval is
        bounded (Thm 34.3) — the values of $f$ form a bounded set, so by the Completeness
        Axiom that set has a least upper bound. Call it $M$.
      uses: [continuous, closed, bounded]
    - text: |
        We must produce a point $d$ in $[a,b]$ where the value is exactly $M$. Suppose no such
        point exists, so that $f(x) < M$ for every $x$ in $[a,b]$.
    - text: |
        Then $M - f(x)$ is never zero, so $g(x) = \dfrac{1}{M - f(x)}$ is defined at every
        point of $[a,b]$. Constant functions are continuous straight from the definition, so
        $M - f$ is continuous, and then $g$ is continuous by Thm 33.2 — combinations of
        continuous functions are continuous, including a quotient whose denominator is never
        zero.
      uses: [continuous]
    - text: |
        Applying the Boundedness Theorem again, this time to the continuous function $g$, gives
        a number $N$ with $g(x) < N$ for every $x$ in $[a,b]$.
      uses: [continuous, closed, bounded]
    - text: |
        Both $M - f(x)$ and $N$ are positive ($N > g(x) > 0$), so $\dfrac{1}{M - f(x)} < N$
        rearranges to $f(x) < M - \dfrac{1}{N}$ for every $x$. So
        $M - \tfrac1N$ is an upper bound for the values and it is smaller than $M$ — which
        contradicts $M$ being the *least* upper bound.
      uses: [continuous, closed, bounded]
    - text: |
        So some point $d$ does satisfy $f(d) = M$. The function $-f = (-1) \cdot f$ is continuous
        too, as a product with a constant (Thm 33.2), so running the whole argument on $-f$
        produces a point $c$ where $-f$ is largest — that is, where $f$ attains its smallest
        value.
      uses: [continuous, closed, bounded]
---

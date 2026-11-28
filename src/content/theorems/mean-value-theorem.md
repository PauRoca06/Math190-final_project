---
title: Mean Value Theorem
short: Somewhere inside the interval, the slope of the graph equals the slope of the chord.
unit: differentiation
order: 6
status: ready
source: Lecture 16 · Thm 49.6

statement: >-
  Let $f : [a,b] \to \mathbb{R}$ be [[continuous]] on $[a,b]$ and [[differentiable]] on
  $(a,b)$. Then [[conclusion]].
conclusion: >-
  there is $c \in (a,b)$ with $f'(c) = \dfrac{f(b) - f(a)}{b - a}$

hypotheses:
  - id: continuous
    fixed: true
    label: continuous
    meaning: $f$ is continuous at every point of $[a,b]$, including the endpoints.
  - id: differentiable
    label: differentiable
    meaning: $f$ has a derivative at every point strictly between $a$ and $b$.
    counterexample:
      text: |
        Suppose $f$ need not be differentiable at every $c \in (a,b)$. Consider the function $f(x) =
        |x|$ on the interval $[-1, 1]$, which is continuous.
      why: |
        Then we have that $\dfrac{f(1) - f(-1)}{1 - (-1)} = \dfrac{1 - 1}{2} = 0$, but the
        derivative of $f$ does not vanish at any point in $(-1,1)$. For $x < 0$, the derivative is
        $f'(x) = -1$, and for $x > 0$, it is $f'(x) = 1$. At $x = 0$ the difference quotient
        $\frac{|y| - 0}{y - 0}$ is $-1$ for $y < 0$ and $1$ for $y > 0$, so the derivative at $x =
        0$ is not defined.
      figure:
        scene:
          type: function
          view: { x: [-1.3, 1.3], y: [-0.3, 1.35] }
          pieces:
            - { f: 'abs(x)', from: -1, to: 1 }
          marks:
            - { kind: segment, from: [-1, 1], to: [1, 1], label: 'chord, slope $0$', tone: fail }
            - { kind: note, x: -0.62, y: 0.62, text: 'slope $-1$', place: left, tone: muted }
            - { kind: note, x: 0.62, y: 0.62, text: 'slope $1$', place: right, tone: muted }
            - { kind: point, x: 0, label: 'no $f''(0)$', tone: fail }
        caption: >-
          The chord from $(-1,1)$ to $(1,1)$ is flat, but the graph only has slopes $-1$ and $1$, and
          at the corner $x = 0$ no slope at all.

example:
  scene:
    type: function
    view: { x: [-0.15, 1.2], y: [-0.15, 1.2] }
    pieces:
      - { f: 'x**2', from: 0, to: 1 }
    marks:
      - { kind: segment, from: [0, 0], to: [1, 1], label: 'chord, slope $1$', place: above-left, tone: muted }
      - { kind: segment, from: [0.1, -0.15], to: [0.9, 0.65], dashed: false, label: 'tangent at $c$, slope $1$', place: right, tone: ok }
      - { kind: point, x: 0.5, tone: ok }
  caption: >-
    Continuous and differentiable: somewhere in between, the tangent is parallel to the chord.

proof:
  note: >-
    The lecture writes the auxiliary function as $F(x) = (f(b) - f(a))x - (b - a)F(x)$; the
    second $F$ is a slip for $f$, corrected in step 1. Steps 2 and 3 say why $F$ is
    continuous and differentiable, which the lecture takes for granted.
  steps:
    - text: |
        Set $F(x) = (f(b) - f(a))\,x - (b - a)\,f(x)$ for $x \in [a,b]$.
    - text: |
        $F$ is continuous on $[a,b]$: the functions $x$ and $f$ are, and by Thm 33.2 —
        sums and constant multiples of continuous functions are continuous — so is $F$.
      uses: [continuous]
    - text: |
        $F$ is differentiable on $(a,b)$, with $F'(x) = (f(b) - f(a)) - (b - a)\,f'(x)$, by
        Thm 48.5: sums and constant multiples of differentiable functions are
        differentiable, with the expected derivative.
      uses: [differentiable]
    - text: |
        Its values at the endpoints agree:
        $$\begin{aligned} &F(b) - F(a) \\ &= (f(b) - f(a))(b - a) \\ &\quad - (b - a)(f(b) - f(a)) \\ &= 0. \end{aligned}$$
    - text: |
        So $F$ satisfies Rolle's Theorem (Thm 49.7: a function continuous on $[a,b]$,
        differentiable on $(a,b)$ and equal at the two endpoints has derivative zero
        somewhere inside). That gives $c \in (a,b)$ with
        $0 = F'(c) = (f(b) - f(a)) - (b - a)\,f'(c)$.
    - text: |
        Dividing by $b - a > 0$ gives $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.
---

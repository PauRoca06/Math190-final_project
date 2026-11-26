---
title: Mean Value Theorem
short: Somewhere inside the interval, the slope of the graph equals the slope of the chord.
unit: differentiation
order: 6
status: draft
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

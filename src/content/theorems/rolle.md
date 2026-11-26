---
title: Rolle’s Theorem
short: A smooth function that starts and ends at the same height is flat somewhere in between.
unit: differentiation
order: 5
status: draft
source: Lecture 15 · Thm 49.7

statement: >-
  Let $f : [a,b] \to \mathbb{R}$ be [[continuous]] on $[a,b]$ and [[differentiable]] on
  $(a,b)$, with [[equal-ends]]. Then [[conclusion]].
conclusion: there is $c \in (a,b)$ with $f'(c) = 0$

hypotheses:
  - id: continuous
    fixed: true
    label: continuous
    meaning: $f$ is continuous at every point of $[a,b]$, including the endpoints.
  - id: differentiable
    fixed: true
    label: differentiable
    meaning: $f$ has a derivative at every point strictly between $a$ and $b$.
  - id: equal-ends
    label: $f(a) = f(b)$
    meaning: The function takes the same value at both endpoints.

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

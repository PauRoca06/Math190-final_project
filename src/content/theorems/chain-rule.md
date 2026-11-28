---
title: Chain Rule
short: The derivative of a composition is the product of the derivatives.
unit: differentiation
order: 3
status: draft
source: Lecture 15 · Thm 48.6

statement: >-
  Let $f : (a,b) \to \mathbb{R}$ and $g : (c,d) \to \mathbb{R}$, and let $x \in (a,b)$ with
  $f(x) \in (c,d)$. If $f$ is [[f-diff]] and $g$ is [[g-diff]], then [[conclusion]].
conclusion: >-
  $g \circ f$ is differentiable at $x$ and $(g \circ f)'(x) = g'(f(x))\,f'(x)$

hypotheses:
  - id: f-diff
    fixed: true
    label: differentiable at $x$
    meaning: $f$ has a derivative $f'(x)$ at the point $x$.
  - id: g-diff
    label: differentiable at $f(x)$
    meaning: $g$ has a derivative at the point $f(x)$ — not merely somewhere near it.

proof:
  note: >-
    The lecture's second case ends by computing the limit along terms of a sequence. Step 6
    states the conclusion it reaches: every sequence gives the limit $0$, which by the
    sequential criterion (Thm 31.2) is what $(g \circ f)'(x) = 0$ means.
  steps:
    - text: |
        By Thm 48.4 (a function differentiable at a point is continuous there), $f$ is
        continuous at $x$, so $f(y) \to f(x)$ as $y \to x$.
      uses: [f-diff]
    - text: |
        **Case 1: $f(y) \ne f(x)$ for every $y \ne x$ close enough to $x$.** For such $y$ we may
        divide by $f(y) - f(x)$:
        $\dfrac{g(f(y)) - g(f(x))}{y - x} = \dfrac{g(f(y)) - g(f(x))}{f(y) - f(x)} \cdot \dfrac{f(y) - f(x)}{y - x}$.
    - text: |
        As $y \to x$, $f(y)$ tends to $f(x)$ without ever equalling it (step 1), so the first
        factor tends to $g'(f(x))$; the second tends to $f'(x)$. Their product tends to
        $g'(f(x))\,f'(x)$.
      uses: [f-diff, g-diff]
    - text: |
        **Case 2: otherwise.** Then for each $n$ there is $a_n$ with $0 < |a_n - x| < 1/n$ and
        $f(a_n) = f(x)$. Along this sequence the difference quotients of $f$ are all $0$, so
        $f'(x) = 0$, and the claim becomes $(g \circ f)'(x) = 0$.
      uses: [f-diff]
    - text: |
        Take any sequence $c_n \to x$ with $c_n \ne x$. For the terms with $f(c_n) = f(x)$, the
        quotient $\dfrac{g(f(c_n)) - g(f(x))}{c_n - x}$ is exactly $0$. If infinitely many terms
        have $f(c_n) \ne f(x)$, then along those terms the quotient factors as in step 2, and
        tends to $g'(f(x))\,f'(x) = g'(f(x)) \cdot 0 = 0$.
      uses: [f-diff, g-diff]
    - text: |
        So along every such sequence the quotient tends to $0$. By Thm 31.2 (a function has
        limit $L$ at $x$ exactly when it tends to $L$ along every sequence approaching $x$ but
        never equal to $x$), $(g \circ f)'(x) = 0 = g'(f(x))\,f'(x)$.
---

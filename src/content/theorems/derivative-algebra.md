---
title: Algebra of Derivatives
short: Sums, multiples, products and quotients of differentiable functions are differentiable.
unit: differentiation
order: 2
status: draft
source: Lecture 15 · Thm 48.5

statement: >-
  Let $f, g : (a,b) \to \mathbb{R}$ be [[differentiable]] at $c \in (a,b)$, and let
  $k \in \mathbb{R}$. Then [[conclusion]], and $f/g$ is differentiable at $c$ when
  [[nonzero]], with
  $\left(\dfrac{f}{g}\right)'(c) = \dfrac{g(c)f'(c) - g'(c)f(c)}{g(c)^2}$.
conclusion: >-
  $kf$, $f + g$ and $fg$ are differentiable at $c$, with $(kf)'(c) = kf'(c)$,
  $(f+g)'(c) = f'(c) + g'(c)$ and $(fg)'(c) = f(c)g'(c) + f'(c)g(c)$

hypotheses:
  - id: differentiable
    label: differentiable
    meaning: Both $f$ and $g$ have a derivative at $c$.
  - id: nonzero
    label: $g(c) \ne 0$
    meaning: The denominator is not zero at $c$, so $f/g$ is defined near $c$.

proof:
  note: >-
    The lecture proves only the product rule (steps 2–3). Steps 1 and 4 supply the other
    parts; the quotient rule is proved through the rule for $1/g$.
  steps:
    - text: |
        **Multiples and sums.** The difference quotient of $kf$ is $k$ times that of $f$, and
        the difference quotient of $f + g$ is the sum of those of $f$ and $g$. By Thm 31.3
        (limits of functions respect sums and constant multiples), they tend to $kf'(c)$ and
        $f'(c) + g'(c)$.
      uses: [differentiable]
    - text: |
        **Products.** Adding and subtracting $f(y)g(c)$ in the numerator,
        $\dfrac{f(y)g(y) - f(c)g(c)}{y - c} = f(y)\,\dfrac{g(y) - g(c)}{y - c} + g(c)\,\dfrac{f(y) - f(c)}{y - c}$.
    - text: |
        As $y \to c$: $f(y) \to f(c)$ by Thm 48.4 (a function differentiable at a point is
        continuous there), and the two quotients tend to $g'(c)$ and $f'(c)$. By Thm 31.3 the
        whole expression tends to $f(c)g'(c) + g(c)f'(c)$.
      uses: [differentiable]
    - text: |
        **Quotients.** Since $g$ is continuous at $c$ (Thm 48.4) and $g(c) \ne 0$, $g(y) \ne 0$
        for $y$ near $c$. There
        $\dfrac{1/g(y) - 1/g(c)}{y - c} = -\dfrac{1}{g(y)g(c)} \cdot \dfrac{g(y) - g(c)}{y - c}$,
        which tends to $-g'(c)/g(c)^2$. So $1/g$ is differentiable at $c$, and the product rule
        applied to $f \cdot (1/g)$ gives the formula for $(f/g)'(c)$.
      uses: [differentiable, nonzero]
---

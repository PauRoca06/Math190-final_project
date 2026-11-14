---
title: Differentiable Functions are Continuous
short: A function with a derivative at a point is continuous there; the converse fails.
unit: differentiation
order: 1
status: draft
source: Lecture 15 · Thm 48.4

statement: >-
  Let $f : (a,b) \to \mathbb{R}$ be [[differentiable]] at $c \in (a,b)$. Then
  [[conclusion]].
conclusion: $f$ is continuous at $c$

hypotheses:
  - id: differentiable
    label: differentiable
    meaning: >-
      The difference quotient $\dfrac{f(y) - f(c)}{y - c}$ has a limit $f'(c)$ as $y \to c$.

proof:
  note: >-
    The converse fails: $|x|$ is continuous at $0$ but not differentiable there.
  steps:
    - text: |
        We must show $\lim_{y \to c} \big(f(y) - f(c)\big) = 0$. For $y \ne c$, write the
        difference as a quotient times a factor:
        $f(y) - f(c) = \dfrac{f(y) - f(c)}{y - c} \cdot (y - c)$.
    - text: |
        As $y \to c$ the first factor tends to $f'(c)$ and the second to $0$. By Thm 31.3 (the
        limit of a product is the product of the limits, when both exist), the product tends
        to $f'(c) \cdot 0 = 0$. So $f(y) \to f(c)$: $f$ is continuous at $c$.
      uses: [differentiable]
---

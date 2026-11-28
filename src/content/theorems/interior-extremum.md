---
title: Interior Extremum Theorem
short: At a maximum or minimum inside the interval, the derivative is zero.
unit: differentiation
order: 4
status: ready
source: Lecture 15 · Thm 49.3

statement: >-
  Let $f : [a,b] \to \mathbb{R}$ have a [[extremum]] at a point $c$ in the
  [[interior]], and suppose $f$ is [[differentiable]]. Then [[conclusion]].
conclusion: $f'(c) = 0$

hypotheses:
  - id: extremum
    fixed: true
    label: local maximum or minimum
    meaning: >-
      There is $\delta > 0$ with $f(y) \le f(c)$ for all $y \in [a,b]$ within $\delta$ of
      $c$ (a maximum), or $f(y) \ge f(c)$ for all of them (a minimum).
  - id: interior
    label: open interval $(a,b)$
    meaning: $c$ is not an endpoint, so $f$ is defined on both sides of $c$.
    counterexample:
      text: |
        Suppose we allow the maximum or minimum to be attained at an endpoint of the closed interval
        $[0,1]$. Consider the function $f(x) = x$ defined on $[0,1]$.
      why: |
        Since $f$ is strictly increasing it attains its minimum at $c_1 = 0$ and its maximum at $c_2
        = 1$. However, $f'(x) = 1$ on all of its domain, since $\frac{f(y) - f(c)}{y - c} = 1$ for
        every $y \ne c$, and at the endpoints the limit is simply taken over $y \in [0,1]$. So
        $f'(c_1) = f'(c_2) = 1 \ne 0$.
  - id: differentiable
    fixed: true
    label: differentiable at $c$, meaning that $f'(c) = \lim_{y \to c} \frac{f(y) - f(c)}{y - c}$ exists, the limit taken over $y \in [a,b]$
    meaning: The difference quotient of $f$ at $c$ has a limit $f'(c)$.

proof:
  note: >-
    The lecture treats a local minimum; a local maximum is the same argument with every
    inequality reversed (or apply it to $-f$). The converse fails: $x^3$ has derivative $0$ at
    $0$ but no maximum or minimum there.

    The lecture defines $f'(c)$ only at points inside the interval. The statement spells
    out the limit, taken over the points of $[a,b]$, so that it still means something at
    an endpoint when "open interval" is dropped; inside the interval it is the usual
    derivative.
  steps:
    - text: |
        Suppose $c$ is a local minimum, so $f(y) \ge f(c)$ for every $y$ in $[a,b]$ within some
        distance $\delta$ of $c$.
      uses: [extremum]
    - text: |
        Because $c$ is not $b$, there are points of $[a,b]$ to its right: take a sequence
        $x_n \to c$ with $x_n > c$. Once $x_n$ is within $\delta$ of $c$, the quotient
        $\dfrac{f(x_n) - f(c)}{x_n - c}$ has a numerator $\ge 0$ and a denominator $> 0$, so it
        is $\ge 0$.
      uses: [extremum, interior]
    - text: |
        By Thm 31.2 (limits of functions can be computed along sequences), these quotients tend
        to $f'(c)$, and by Thm 14.2 (limits preserve non-strict inequalities) $f'(c) \ge 0$.
      uses: [differentiable]
    - text: |
        Because $c$ is not $a$, there are points to its left too: take $y_n \to c$ with
        $y_n < c$. Now the numerator is $\ge 0$ and the denominator $< 0$, so each quotient is
        $\le 0$, and in the same way $f'(c) \le 0$.
      uses: [extremum, interior, differentiable]
    - text: |
        So $0 \le f'(c) \le 0$, that is, $f'(c) = 0$.
---

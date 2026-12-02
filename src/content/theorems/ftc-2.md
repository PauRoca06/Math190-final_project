---
title: Fundamental Theorem of Calculus, Part 2
short: The integral up to x has the integrand as its derivative, wherever the integrand is continuous.
unit: integration
order: 11
status: ready
source: Lecture 18 · Thm 56.1

statement: >-
  Let $f$ be [[integrable]] on $[a,b]$ and define $F(x) = \int_a^x f(t)\,dt$. Then $F$ is
  continuous on $[a,b]$, and at any $x \in (a,b)$ at which $f$ is [[continuous]],
  [[conclusion]].
conclusion: >-
  $F$ is differentiable, with $F'(x) = f(x)$

hypotheses:
  - id: integrable
    fixed: true
    label: integrable
    meaning: $f$ is Riemann integrable on $[a,b]$, so $F$ is defined and $f$ is bounded.
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at the point $x$.
    counterexample:
      text: |
        Consider the interval $[0,2]$ and the function $f : [0,2] \to \mathbb{R}$ with
        $f(x) = 0$ for $x \ne 1$ and $f(1) = 1$. Then $f$ is not continuous, since it has a
        discontinuity at $x = 1$.
      why: |
        However, $F$ is equal to $0$, so $F'$ exists and is equal to $0$ everywhere, but
        $f(1) = 1 \ne F'(1)$.
      figure:
        scene:
          type: function
          view: { x: [-0.2, 2.3], y: [-0.4, 1.4] }
          pieces:
            - { f: '0', from: 0, to: 1, open: [false, true] }
            - { f: '0', from: 1, to: 2, open: [true, false] }
          marks:
            - { kind: point, x: 1, y: 1, label: '$f(1) = 1$', tone: fail }
            - { kind: note, x: 1.5, y: 0, text: '$F = 0$, so $F''(1) = 0$', place: above, tone: muted }
        caption: >-
          The graph of $f$ is the line $y = 0$ with one point lifted to height $1$. The area
          under it is $0$ up to every $x$, so $F$ does not notice the lifted point.

proof:
  steps:
    - text: |
        $f$ is integrable, hence bounded: there is $M > 0$ with $|f(t)| \le M$ for all
        $t \in [a,b]$.
      uses: [integrable]
    - text: |
        **$F$ is continuous.** Let $\varepsilon > 0$ and $\delta = \frac{\varepsilon}{M}$. If
        $a \le x \le y \le b$ and $y - x < \delta$, then by Thm 51.30,
        $$\begin{aligned} |F(y) - F(x)| &= \left| \int_x^y f(t)\,dt \right| \\ &\le \int_x^y |f(t)|\,dt \\ &\le M(y - x) < \varepsilon. \end{aligned}$$
      uses: [integrable]
    - text: |
        **$F$ is differentiable where $f$ is continuous.** Let $x \in (a,b)$ be a point at
        which $f$ is continuous, and let $\varepsilon > 0$. There is $\delta > 0$ with
        $|f(t) - f(x)| < \varepsilon$ whenever $|t - x| < \delta$.
      uses: [continuous]
    - text: |
        Take $y$ with $0 < y - x < \delta$. On $[x, y]$ we have
        $f(x) - \varepsilon \le f(t) \le f(x) + \varepsilon$, so integrating (Thm 51.30),
        $$\begin{aligned} (f(x) - \varepsilon)(y - x) &\le F(y) - F(x) \\ &\le (f(x) + \varepsilon)(y - x). \end{aligned}$$
      uses: [continuous]
    - text: |
        Dividing by $y - x$,
        $$\left| \frac{F(y) - F(x)}{y - x} - f(x) \right| \le \varepsilon.$$
        The same argument on $[y, x]$ gives this for $0 < x - y < \delta$. So
        $\lim_{y \to x} \frac{F(y) - F(x)}{y - x} = f(x)$: $F$ is differentiable at $x$ and
        $F'(x) = f(x)$.
      uses: [continuous]
---

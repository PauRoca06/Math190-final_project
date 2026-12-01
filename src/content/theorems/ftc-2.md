---
title: Fundamental Theorem of Calculus, Part 2
short: The integral up to x has the integrand as its derivative, wherever the integrand is continuous.
unit: integration
order: 11
status: draft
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
    # counterexample: to be written by Pau.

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

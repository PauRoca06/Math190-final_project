---
title: Fundamental Theorem of Calculus, Part 1
short: Integrating a derivative gives back the change in the function.
unit: integration
order: 10
status: draft
source: Lecture 18 · Thm 56.1

statement: >-
  Let $f : (c,d) \to \mathbb{R}$ be [[differentiable]], let $[a,b] \subset (c,d)$, and
  suppose $f'$ is [[integrable]] on $[a,b]$. Then [[conclusion]].
conclusion: >-
  $\displaystyle\int_a^b f'(x)\,dx = f(b) - f(a)$

hypotheses:
  - id: differentiable
    fixed: true
    label: differentiable
    meaning: $f'(x)$ exists at every $x \in (c,d)$, so $f'$ is defined on $[a,b]$.
  - id: integrable
    label: integrable
    meaning: $f'$ is Riemann integrable on $[a,b]$; in particular it is bounded there.
    # counterexample: to be written by Pau.

proof:
  steps:
    - text: |
        Let $P = \{x_0, \dots, x_n\}$ be a partition of $[a,b]$. For each
        $i \in \{1, \dots, n\}$, $f$ is differentiable on $(x_{i-1}, x_i)$, and continuous
        on $[x_{i-1}, x_i]$ since differentiable functions are continuous (Thm 48.4). By the
        Mean Value Theorem (Thm 49.6) there is $c_i \in (x_{i-1}, x_i)$ with
        $$f(x_i) - f(x_{i-1}) = f'(c_i)(x_i - x_{i-1}).$$
      uses: [differentiable]
    - text: |
        $f'$ is bounded on $[a,b]$, as an integrable function is, so its supremum and
        infimum on each $[x_{i-1}, x_i]$ are finite, and
        $$\begin{aligned} &\inf_{x \in [x_{i-1}, x_i]} f'(x)\,\Delta x_i \\ &\le f(x_i) - f(x_{i-1}) \\ &\le \sup_{x \in [x_{i-1}, x_i]} f'(x)\,\Delta x_i. \end{aligned}$$
      uses: [integrable]
    - text: |
        Summing over $i$, the middle terms telescope to $f(b) - f(a)$:
        $$L(f', P) \le f(b) - f(a) \le U(f', P).$$
    - text: |
        This holds for every partition $P$, so $f(b) - f(a)$ lies between the lower integral
        and the upper integral of $f'$. Since $f'$ is integrable, both equal
        $\int_a^b f'(x)\,dx$, and therefore $\int_a^b f'(x)\,dx = f(b) - f(a)$.
      uses: [integrable]
---

---
title: Taylor’s Theorem
short: A smooth function is its Taylor polynomial plus an error that looks like the next term.
unit: differentiation
order: 7
status: ready
source: Lecture 17 · Thm 50.3

statement: >-
  Let $k \ge 0$ be an integer, let $f : (a,b) \to \mathbb{R}$ be [[differentiable]] on
  $(a,b)$, [[continuous-top]], let $c \in (a,b)$, and let $P_k(x) = \sum_{j=0}^{k}
  \tfrac{f^{(j)}(c)}{j!}(x - c)^j$ be its $k$-th Taylor polynomial at $c$. Then
  [[conclusion]].
conclusion: >-
  for every $d \in (a,b)$ there is $\xi$ between $c$ and $d$ with
  $f(d) = P_k(d) + \tfrac{f^{(k+1)}(\xi)}{(k+1)!}(d - c)^{k+1}$

hypotheses:
  - id: differentiable
    fixed: true
    label: $k+1$ times differentiable
    meaning: >-
      The derivatives $f', f'', \dots, f^{(k+1)}$ all exist at every point of $(a,b)$.
  - id: continuous-top
    label: with $f^{(k+1)}$ continuous
    meaning: >-
      The last derivative is itself continuous. Together with the first hypothesis this says
      $f$ is of class $C^{k+1}$, which is how the lecture states the theorem.
    stillHolds: |
      Check the proof again and you will notice that the hypothesis that $f^{(k+1)}$ is
      continuous is not used at any step. The intuition is that we apply the Mean Value Theorem
      $k+1$ times, to $g, g', \dots, g^{(k)}$, so its last application is to $g^{(k)}$, and
      for that we only need $g^{(k+1)}$ to exist, not to be continuous. After that,
      $f^{(k+1)}$ is only evaluated at the single point $\xi$.

proof:
  note: >-
    The lecture assumes $c < d$ and does not mention $d = c$; step 1 deals with both. It
    cites the Mean Value Theorem at each stage, where Rolle's Theorem would do as well,
    since the two values compared are both $0$.
  steps:
    - text: |
        If $d = c$, both sides equal $f(c)$, with $\xi = c$. So suppose $d \ne c$. We write
        out the case $c < d$; for $d < c$ the same argument runs on $[d, c]$.
    - text: |
        Since $(d - c)^{k+1} \ne 0$, there is a number $M$ with
        $f(d) = P_k(d) + M(d - c)^{k+1}$. Set $g(x) = f(x) - P_k(x) - M(x - c)^{k+1}$, so
        that $g(d) = 0$. We must show $M = \tfrac{f^{(k+1)}(\xi)}{(k+1)!}$ for some $\xi$.
    - text: |
        $g$ is $k + 1$ times differentiable, because $f$ is and the other two terms are
        polynomials. $P_k$ has degree $k$, so its $(k+1)$-th derivative is $0$; the
        $(k+1)$-th derivative of $M(x - c)^{k+1}$ is the constant $M(k+1)!$. So
        $g^{(k+1)}(x) = f^{(k+1)}(x) - M(k+1)!$.
      uses: [differentiable]
    - text: |
        By the lemma of Lecture 16 — the Taylor polynomial matches $f$ to order $k$ at $c$,
        $P_k^{(j)}(c) = f^{(j)}(c)$ for $j = 0, \dots, k$ — and because every derivative of
        $(x - c)^{k+1}$ of order at most $k$ vanishes at $c$, we get $g^{(j)}(c) = 0$ for
        $j = 0, 1, \dots, k$.
    - text: |
        Now $g(c) = g(d) = 0$. $g$ is differentiable, hence continuous (Thm 48.4), so the
        Mean Value Theorem (Thm 49.6: a function continuous on a closed interval and
        differentiable inside has, somewhere inside, derivative equal to the slope of its
        chord) gives $t_1 \in (c, d)$ with $g'(t_1) = \tfrac{g(d) - g(c)}{d - c} = 0$.
      uses: [differentiable]
    - text: |
        Next $g'(c) = g'(t_1) = 0$, and $g'$ is again differentiable, so the Mean Value
        Theorem on $[c, t_1]$ gives $t_2 \in (c, t_1)$ with $g''(t_2) = 0$. Repeating, we
        find $c < t_{k+1} < t_k < \dots < t_1 < d$ with $g^{(j)}(t_j) = 0$ for each $j$.
      uses: [differentiable]
    - text: |
        Put $\xi = t_{k+1}$, which lies between $c$ and $d$. By step 3,
        $0 = g^{(k+1)}(\xi) = f^{(k+1)}(\xi) - M(k+1)!$, so
        $M = \tfrac{f^{(k+1)}(\xi)}{(k+1)!}$. Putting this into the equation that defined $M$
        gives the formula.
---

---
title: Topological Characterisation of Continuity
short: A map is continuous exactly when preimages of open sets are open.
unit: metric
order: 13
status: draft
source: Lecture 11 · Thm 40.5

statement: >-
  For a map $f : M_1 \to M_2$ between metric spaces, the following are equivalent: (i) $f$
  is continuous on $M_1$; (ii) $f^{-1}(C)$ is closed for every closed $C \subset M_2$; and
  (iii) [[conclusion]].
conclusion: $f^{-1}(U)$ is open for every open $U \subset M_2$

hypotheses: []

proof:
  note: >-
    In the last part the lecture writes $B_\varepsilon(x)$ where it means
    $B_\varepsilon(f(x))$, the ball around the image point; this is corrected below.
  steps:
    - text: |
        **(i) gives (ii).** Let $C \subset M_2$ be closed, and let $x$ be a limit point of
        $f^{-1}(C)$: there are $x_n \in f^{-1}(C)$ with $x_n \to x$. By Thm 40.2 — a continuous
        map sends convergent sequences to convergent sequences, limit to limit —
        $f(x_n) \to f(x)$.
    - text: |
        Each $f(x_n)$ lies in $C$, and $C$ is closed, so the limit $f(x)$ lies in $C$ too. That
        is, $x \in f^{-1}(C)$. So $f^{-1}(C)$ contains its limit points and is closed.
    - text: |
        **(ii) gives (iii).** Let $U \subset M_2$ be open. Its complement $U'$ is closed (Thm 39.5),
        so $f^{-1}(U')$ is closed. A point is sent outside $U$ exactly when it is not sent
        into $U$, so $f^{-1}(U') = \big(f^{-1}(U)\big)'$. A set whose complement is closed is open
        (Thm 39.5), so $f^{-1}(U)$ is open.
    - text: |
        **(iii) gives (i).** Let $x \in M_1$ and $\varepsilon > 0$. The ball $B_\varepsilon(f(x))$ is
        open (Thm 39.4), so its preimage is open; and it contains $x$. So some ball
        $B_\delta(x)$ lies inside $f^{-1}\big(B_\varepsilon(f(x))\big)$.
    - text: |
        That says: whenever $d_1(x, y) < \delta$, the point $f(y)$ lies in $B_\varepsilon(f(x))$,
        that is $d_2(f(y), f(x)) < \varepsilon$. This is continuity at $x$.
---

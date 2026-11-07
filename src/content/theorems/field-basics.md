---
title: First Consequences of the Axioms
short: The axioms already force 0 to be unique and x · 0 to be 0.
unit: reals
order: 2
status: draft
source: Lecture 1 · Thm 3.3

statement: >-
  In $\mathbb{R}$, [[conclusion]].
conclusion: the additive identity $0$ is unique, and $x \cdot 0 = 0$ for every $x$

hypotheses: []

proof:
  note: >-
    Uniqueness of $0$ is Thm 3.3; the fact $x \cdot 0 = 0$ is the unnumbered theorem that
    follows it in the lecture. Both proofs are the lecture's, with each axiom named.
  steps:
    - text: |
        **$0$ is unique.** Suppose $0'$ is also an additive identity. Then $0 = 0 + 0'$, because
        $0'$ is an identity, and $0 + 0' = 0'$, because $0$ is one (using that addition is
        commutative, A3). So $0 = 0'$.
    - text: |
        **$x \cdot 0 = 0$.** Since $0 = 0 + 0$ (A4), the distributive law (A11) gives
        $x \cdot 0 = x \cdot (0 + 0) = x \cdot 0 + x \cdot 0$.
    - text: |
        Add the additive inverse $-(x \cdot 0)$, which exists by A5, to both sides. The left side
        becomes $0$. On the right, associativity (A2) lets us regroup as
        $x \cdot 0 + \big(x \cdot 0 + (-(x \cdot 0))\big) = x \cdot 0 + 0 = x \cdot 0$. So $0 = x \cdot 0$.
---

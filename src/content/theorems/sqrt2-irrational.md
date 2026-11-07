---
title: √2 is Irrational
short: No fraction squares to 2.
unit: reals
order: 9
status: draft
source: Lecture 2 · Thm 7.4

statement: >-
  If $r$ is a [[rational]] number, then [[conclusion]].
conclusion: $r^2 \ne 2$

hypotheses:
  - id: rational
    label: rational
    meaning: $r = p/q$ for some integers $p$ and $q$ with $q \ne 0$.

proof:
  steps:
    - text: |
        Suppose some rational $r$ has $r^2 = 2$. Write $r = \tfrac pq$ with $p, q \in \mathbb{Z}$,
        $q \ne 0$, in lowest terms — in particular, $p$ and $q$ are not both even.
      uses: [rational]
    - text: |
        Then $\tfrac{p^2}{q^2} = 2$, so $p^2 = 2q^2$, and $p^2$ is even.
    - text: |
        If $p$ were odd, $p^2$ would be odd too, since a product of odd numbers is odd. So $p$
        is even: $p = 2n$ for some integer $n$.
    - text: |
        Substituting gives $4n^2 = 2q^2$, so $q^2 = 2n^2$ is even, and by the same reasoning
        $q$ is even.
    - text: |
        Now $p$ and $q$ are both even, contradicting the choice of lowest terms. So no
        rational number squares to $2$.
      uses: [rational]
---

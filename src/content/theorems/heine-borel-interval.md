---
title: Heine–Borel Theorem
short: Any cover of a closed bounded interval by open intervals has a finite subcover.
unit: continuity
order: 1
status: draft
source: Lecture 8 · Thm 34.2

statement: >-
  Let $\mathcal{I}$ be a collection of [[open]] intervals covering the [[closed]],
  [[bounded]] interval $[a,b]$, so that $[a,b] \subset \bigcup_{I \in \mathcal{I}} I$.
  Then [[conclusion]].
conclusion: >-
  there are finitely many $I_1, \dots, I_n \in \mathcal{I}$ with
  $[a,b] \subset \bigcup_{i=1}^{n} I_i$

hypotheses:
  - id: open
    label: open
    meaning: >-
      Every member of $\mathcal{I}$ is an open interval $(s,t)$, so a point inside one
      always has room to spare on both sides.
  - id: closed
    label: closed
    meaning: The interval $[a,b]$ contains both of its endpoints.
  - id: bounded
    label: bounded
    meaning: $a$ and $b$ are real numbers, so the interval has finite length.

proof:
  steps:
    - text: |
        Let $X$ be the set of points $x$ in $(a,b]$ for which the piece $[a,x]$ can be covered
        by finitely many members of $\mathcal{I}$. The whole proof is to show that $b$
        belongs to $X$.
    - text: |
        **$X$ is not empty.** Some $I_0 = (s_0, t_0)$ in $\mathcal{I}$ contains $a$. Any point
        $x_0$ with $a < x_0 < t_0$ then has all of $[a, x_0]$ inside that one interval, so
        $x_0$ belongs to $X$.
      uses: [open]
    - text: |
        **$X$ has a furthest point, and it belongs to $X$.** The set $X$ is not empty and is
        bounded above by $b$, so by the Completeness Axiom — every non-empty set of reals
        bounded above has a least upper bound — it has one. Call it $c$; it lies in $(a,b]$.
      uses: [bounded]
    - text: |
        Choose $I = (s_1, t_1)$ in $\mathcal{I}$ containing $c$. Since $s_1 < c$, the number
        $s_1$ is too small to be an upper bound for $X$, so there is a point $x$ in $X$ with
        $s_1 \le x \le c$. Finitely many intervals cover $[a,x]$, and throwing in $I$ covers
        everything from $x$ up to $c$ as well. So $[a,c]$ is covered by finitely many, which
        means $c$ belongs to $X$.
      uses: [open]
    - text: |
        **That furthest point is $b$.** Suppose instead that $c < b$. Choose $d$ with
        $c < d < b$ and also $d < t_1$. Then $[a,d]$ splits into $[a,c]$ together with
        $[c,d]$, and the same finite collection plus $I$ covers both pieces. So $d$ belongs
        to $X$ even though $d > c$ — contradicting that $c$ was the least upper bound.
      uses: [open, closed]
    - text: |
        Therefore $c = b$, and $b$ belongs to $X$: finitely many members of $\mathcal{I}$
        cover all of $[a,b]$.
      uses: [closed, bounded]
---

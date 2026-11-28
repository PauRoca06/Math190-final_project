---
title: Heine–Borel Theorem
short: Any cover of a closed bounded interval by open intervals has a finite subcover.
unit: continuity
order: 8
status: ready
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
    counterexample:
      text: |
        Suppose $\mathcal{I}$ need not be a collection of open intervals, and let $a < b$. Take
        $\mathcal{I} = \{[x, x] : x \in [a,b]\}$, the collection of all singletons in $[a,b]$.
      why: |
        Singletons are closed intervals, and together they cover $[a,b]$. But each point $x$ is
        covered only by its own singleton $[x, x]$, so if we drop a single one the interval is not
        fully covered. Hence finitely many $I_1, \dots, I_n \in \mathcal{I}$ cover only $n$ points,
        while $[a,b]$ has infinitely many since $a < b$, so there are not finitely many $I_1, \dots,
        I_n \in \mathcal{I}$ with $[a,b] \subset \bigcup_{i=1}^{n} I_i$.
  - id: closed
    fixed: true
    label: closed
    meaning: The interval $[a,b]$ contains both of its endpoints.
  - id: bounded
    fixed: true
    label: bounded
    meaning: $a$ and $b$ are real numbers, so the interval has finite length.

proof:
  note: >-
    One repair to the lecture's proof: it picks "any $x_0$ with $a < x_0 < t_0$", which may
    lie beyond $b$ and so outside $X$. Step 2 chooses $x_0$ no larger than $b$.
  steps:
    - text: |
        Let $X$ be the set of points $x$ in $(a,b]$ for which the piece $[a,x]$ can be covered
        by finitely many members of $\mathcal{I}$. The whole proof is to show that $b$
        belongs to $X$.
    - text: |
        **$X$ is not empty.** We may assume $a < b$, since a single point is covered by one
        interval. Some $I_0 = (s_0, t_0)$ in $\mathcal{I}$ contains $a$, because $a$ belongs to
        the closed interval. Take $x_0 = \min\{b, \tfrac{a + t_0}{2}\}$: then $a < x_0 < t_0$ and
        $x_0 \le b$, so all of $[a, x_0]$ lies inside that one interval, and $x_0$ belongs to $X$.
      uses: [open, closed]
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
        means $c$ belongs to $X$. (This needs a patch containing $c$, which exists because $c$
        lies in the closed interval $[a,b]$ — possibly $c = b$.)
      uses: [open, closed]
    - text: |
        **That furthest point is $b$.** Suppose instead that $c < b$. Choose $d$ with
        $c < d < b$ and also $d < t_1$. Then $[a,d]$ splits into $[a,c]$ together with
        $[c,d]$, and the same finite collection plus $I$ covers both pieces. So $d$ belongs
        to $X$ even though $d > c$ — contradicting that $c$ was the least upper bound.
      uses: [open]
    - text: |
        Therefore $c = b$, and $b$ belongs to $X$: finitely many members of $\mathcal{I}$
        cover all of $[a,b]$.
---

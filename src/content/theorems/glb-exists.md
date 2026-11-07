---
title: Infima Exist
short: Every non-empty set of reals that is bounded below has a greatest lower bound.
unit: reals
order: 6
status: draft
source: Lecture 1 · Thm 5.4

statement: >-
  Let $S$ be a [[non-empty]] subset of [[real]] that is [[bounded-below]]. Then
  [[conclusion]].
conclusion: $S$ has a greatest lower bound $\inf S$ in $\mathbb{R}$

hypotheses:
  - id: non-empty
    label: non-empty
    meaning: $S$ contains at least one number.
  - id: real
    label: $\mathbb{R}$
    meaning: $S$ sits inside $\mathbb{R}$, where the Completeness Axiom holds.
  - id: bounded-below
    label: bounded below
    meaning: There is a number $m$ with $m \le s$ for every $s \in S$.

proof:
  note: >-
    Thm 5.4 is stated in lecture without proof. The argument below is the standard one:
    reflect the set, so that lower bounds become upper bounds.
  steps:
    - text: |
        Let $-S = \{-s : s \in S\}$ be the reflection of $S$. It is not empty, because $S$ is not.
      uses: [non-empty]
    - text: |
        If $m$ is a lower bound for $S$, then $m \le s$ for every $s$, and multiplying by $-1$
        reverses the inequality (Thm 4.2): $-s \le -m$. So $-m$ is an upper bound for $-S$,
        and $-S$ is bounded above.
      uses: [bounded-below]
    - text: |
        By the Completeness Axiom — every non-empty subset of $\mathbb{R}$ that is bounded
        above has a least upper bound — the set $-S$ has a least upper bound. Call it $u$.
      uses: [real]
    - text: |
        **$-u$ is a lower bound for $S$.** For each $s \in S$ we have $-s \le u$, and
        multiplying by $-1$ reverses the inequality (Thm 4.2), so $s \ge -u$.
    - text: |
        **It is the greatest one.** If $m$ is any lower bound for $S$, then $-m$ is an upper
        bound for $-S$ (step 2), so $u \le -m$ because $u$ is the *least* upper bound. That is,
        $m \le -u$. Hence $-u$ is the greatest lower bound of $S$.
---

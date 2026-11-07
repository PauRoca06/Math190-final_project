---
title: De Morgan's Laws
short: Taking complements turns unions into intersections, and intersections into unions.
unit: reals
order: 1
status: draft
source: Lecture 1 · Thm 1.6

statement: >-
  Let $A$ and $B$ be subsets of a universe $U$, and write $X' = U \setminus X$ for the
  complement of a set $X$. Then [[conclusion]].
conclusion: $(A \cup B)' = A' \cap B'$ and $(A \cap B)' = A' \cup B'$

hypotheses: []

proof:
  note: >-
    Thm 1.6 is stated in lecture without proof. The argument below is the standard one.
  steps:
    - text: |
        Two sets are equal when they have exactly the same elements, so for each law it is
        enough to show that a point of $U$ lies in the left-hand side exactly when it lies in
        the right-hand side.
    - text: |
        **First law.** A point of $U$ lies outside $A \cup B$ exactly when it lies in neither
        set: it is outside $A$ *and* outside $B$. That is, it lies in $A'$ and in $B'$, which
        is to say in $A' \cap B'$.
    - text: |
        **Second law.** A point of $U$ lies outside $A \cap B$ exactly when it fails to lie in
        both: it is outside $A$ *or* outside $B$ (or both). That is, it lies in $A'$ or in
        $B'$, which is to say in $A' \cup B'$.
---

---
title: Characterisations of Connectedness
short: A space fails to be connected exactly when it splits into two open pieces, or two closed ones.
unit: compactness
order: 10
status: draft
source: Lecture 13 · Thm 45.2

statement: >-
  For a metric space $(M,d)$, [[conclusion]].
conclusion: >-
  the following are equivalent: (1) $M$ is not connected; (2) $M = U \cup V$ for some
  non-empty, disjoint, open sets $U$ and $V$; (3) $M = C \cup D$ for some non-empty,
  disjoint, closed sets $C$ and $D$

hypotheses: []

proof:
  steps:
    - text: |
        **(1) gives (2).** If $M$ is not connected, some set $S$, neither $\varnothing$ nor $M$, is
        both open and closed. Let $U = S$ and $V = S'$. Both are non-empty, they are disjoint,
        and together they make up $M$. $U$ is open, and $V$ is open because its complement $S$
        is closed (Thm 39.5 — a set is open exactly when its complement is closed).
    - text: |
        **(2) gives (3).** Let $C = U'$ and $D = V'$. Since $U$ and $V$ are disjoint and together
        make up $M$, we have $U' = V$ and $V' = U$. So $C$ and $D$ are non-empty, disjoint and
        together make up $M$, and each is closed, being the complement of an open set
        (Thm 39.5 again).
    - text: |
        **(3) gives (1).** $C$ is not empty, and $C \ne M$ because $D$ is non-empty and disjoint
        from $C$. Since $C$ and $D$ together make up $M$, $D$ is exactly the complement of $C$;
        $D$ is closed, so $C$ is open (by Thm 39.5 once more). So $C$ is both open and closed, and is neither
        $\varnothing$ nor $M$: $M$ is not connected.
---

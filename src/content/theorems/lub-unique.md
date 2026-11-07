---
title: The Supremum is Unique
short: A set has at most one least upper bound, so "sup X" names a single number.
unit: reals
order: 5
status: draft
source: Lecture 1 · Thm 5.3

statement: >-
  If $a$ and $b$ are both [[least]] upper bounds for a set $X \subset \mathbb{R}$, then
  [[conclusion]].
conclusion: $a = b$

hypotheses:
  - id: least
    label: least
    meaning: >-
      Each of $a$ and $b$ is an upper bound for $X$ that is $\le$ every other upper bound
      for $X$ — not merely an upper bound.

proof:
  steps:
    - text: |
        Since $a$ is a least upper bound and $b$ is an upper bound, $a$ is at most $b$:
        $a \le b$.
      uses: [least]
    - text: |
        Since $b$ is a least upper bound and $a$ is an upper bound, $b$ is at most $a$:
        $b \le a$.
      uses: [least]
    - text: |
        Both inequalities together give $a = b$. This is what entitles us to speak of *the*
        least upper bound and write it as $\sup X$.
---

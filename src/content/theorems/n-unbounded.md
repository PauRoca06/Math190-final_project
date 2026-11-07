---
title: ℕ is Unbounded Above
short: No real number is bigger than every positive integer.
unit: reals
order: 7
status: draft
source: Lecture 2 · Thm 6.11

statement: >-
  In [[real]], [[conclusion]].
conclusion: the set $\mathbb{N}$ of positive integers is not bounded above

hypotheses:
  - id: real
    label: $\mathbb{R}$
    meaning: >-
      We are working in $\mathbb{R}$, an ordered field satisfying the Completeness Axiom,
      with $\mathbb{N}$ the intersection of all its successor sets.

proof:
  note: >-
    The lecture writes "$n > a - 1 \Rightarrow a > n + 1$"; the inequality is reversed, and
    the correct consequence $n + 1 > a$ is used in step 2.
  steps:
    - text: |
        Suppose, to reach a contradiction, that $\mathbb{N}$ is bounded above. It is not
        empty, since $1 \in \mathbb{N}$, so by the Completeness Axiom — every non-empty set
        of reals that is bounded above has a least upper bound — it has one. Call it $a$.
      uses: [real]
    - text: |
        The number $a - 1$ is smaller than $a$, so it is not an upper bound for
        $\mathbb{N}$: some $n \in \mathbb{N}$ satisfies $n > a - 1$, that is, $n + 1 > a$.
      uses: [real]
    - text: |
        But $\mathbb{N}$ is a successor set — it contains $n + 1$ whenever it contains $n$, by
        the lemma that an intersection of successor sets is again a successor set —
        so $n + 1$ is a positive integer larger than the upper bound $a$. That is a
        contradiction, so $\mathbb{N}$ is not bounded above.
---

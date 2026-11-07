---
title: Algebra of Series
short: Convergent series can be added, subtracted and scaled term by term.
unit: series
order: 3
status: draft
source: Lecture 5 · Thm 23.1

statement: >-
  Let $\sum a_n$ and $\sum b_n$ be series that [[converge]], to $L$ and $M$ respectively,
  and let $c \in \mathbb{R}$. Then [[conclusion]].
conclusion: >-
  $\sum (a_n + b_n) = L + M$, $\sum (a_n - b_n) = L - M$ and $\sum c\,a_n = cL$

hypotheses:
  - id: converge
    label: both converge
    meaning: The partial sums of each series tend to a real number.

proof:
  note: >-
    The lecture proves the first statement. The other two are supplied here by the same
    method.
  steps:
    - text: |
        Write $S_n = a_1 + \cdots + a_n$ and $T_n = b_1 + \cdots + b_n$, so that $S_n \to L$ and
        $T_n \to M$.
      uses: [converge]
    - text: |
        **Sums.** The $n$th partial sum of $\sum (a_n + b_n)$ is
        $(a_1 + b_1) + \cdots + (a_n + b_n) = S_n + T_n$, just by regrouping finitely many
        terms. By the algebra of limits it tends to $L + M$.
      uses: [converge]
    - text: |
        **Multiples.** The $n$th partial sum of $\sum c\,a_n$ is $c\,a_1 + \cdots + c\,a_n = c\,S_n$,
        which tends to $cL$.
      uses: [converge]
    - text: |
        **Differences.** Combining the two: $\sum (a_n - b_n)$ has partial sums
        $S_n + (-1)\,T_n$, which tend to $L - M$.
      uses: [converge]
---

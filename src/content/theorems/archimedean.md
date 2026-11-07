---
title: Archimedean Property
short: However small a positive number is, some 1/n is smaller still.
unit: reals
order: 8
status: draft
source: Lecture 2 · Corollary to Thm 6.11

statement: >-
  For every real number $\varepsilon$ that is [[positive]], [[conclusion]].
conclusion: there is $n \in \mathbb{N}$ with $\tfrac1n < \varepsilon$

hypotheses:
  - id: positive
    label: positive
    meaning: $\varepsilon > 0$.

proof:
  note: >-
    The lecture negates "$\tfrac1n < \varepsilon$" as "$\tfrac1n > \varepsilon$"; the correct
    negation is "$\tfrac1n \ge \varepsilon$", which is used here. The lecture also works
    directly with the set $P$ of positive numbers; this version quotes the order
    properties of Thm 4.2 instead. The argument is otherwise the lecture's.
  steps:
    - text: |
        Suppose the statement fails: there is some $\varepsilon > 0$ with
        $\tfrac1n \ge \varepsilon$ for every $n \in \mathbb{N}$.
      uses: [positive]
    - text: |
        Because $\varepsilon > 0$ and $n > 0$, the number $\tfrac{n}{\varepsilon}$ is positive,
        and multiplying both sides of an inequality by a positive number preserves it
        (Thm 4.2). Multiplying $\tfrac1n \ge \varepsilon$ by $\tfrac{n}{\varepsilon}$ gives
        $\tfrac1\varepsilon \ge n$.
      uses: [positive]
    - text: |
        This holds for every $n \in \mathbb{N}$, so $\tfrac1\varepsilon$ is an upper bound for
        $\mathbb{N}$. That contradicts Thm 6.11, which says $\mathbb{N}$ is not bounded above
        in $\mathbb{R}$.
---

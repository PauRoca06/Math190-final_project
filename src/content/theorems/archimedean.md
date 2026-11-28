---
title: Archimedean Property
short: However small a positive number is, some 1/n is smaller still.
unit: reals
order: 8
status: ready
source: Lecture 2 · Corollary to Thm 6.11

statement: >-
  For every real number $\varepsilon$ that is [[positive]], [[conclusion]].
conclusion: there is $n \in \mathbb{N}$ with $\tfrac1n < \varepsilon$

hypotheses:
  - id: positive
    label: positive
    meaning: $\varepsilon > 0$.
    counterexample:
      text: |
        Take $\varepsilon = 0$.
      why: |
        Since $\tfrac1n > 0$ for every $n \in \mathbb{N}$, and $\varepsilon = 0$, we have $\tfrac1n
        > \varepsilon$ for every $n$. So there is no $n$ with $\tfrac1n < \varepsilon$.

proof:
  idea: |
    Once a positive $\varepsilon$ is fixed, take a natural number larger than the reciprocal
    of $\varepsilon$ — one exists because $\mathbb{N}$ is not bounded above (Thm 6.11) — and
    take its reciprocal. The proof below runs this backwards: it assumes no such $n$ exists
    and contradicts Thm 6.11.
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

<!-- Kept from the old "Why it matters" section, which the site no longer
shows. Nothing below renders.

To prove convergence we often want to pick a number $n$ strategically, to show that an
expression is bounded by $\tfrac1n$ and so by $\varepsilon$.
-->

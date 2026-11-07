---
title: Density of ℚ
short: Between any two different real numbers there is a rational number.
unit: reals
order: 11
status: draft
source: Lecture 2 · Thm 7.8

statement: >-
  If $a, b \in \mathbb{R}$ with [[strict]], then [[conclusion]].
conclusion: there is $r \in \mathbb{Q}$ with $a < r < b$

hypotheses:
  - id: strict
    label: $a < b$
    meaning: The two numbers are different, and $a$ is the smaller one.

proof:
  note: >-
    Thm 7.8 is stated in lecture without proof. The argument below is the standard one.
    Besides the Archimedean Property it uses the fact that a non-empty set of integers
    which is bounded below has a smallest element.
  steps:
    - text: |
        Since $b - a > 0$, the Archimedean Property — for every $\varepsilon > 0$ some
        $\tfrac1n$ is smaller — gives $n \in \mathbb{N}$ with $\tfrac1n < b - a$. Multiplying
        by $n$, this says $nb - na > 1$.
      uses: [strict]
    - text: |
        The integers larger than $na$ form a non-empty set (by Thm 6.11, $\mathbb{N}$ is not
        bounded above, so some integer exceeds $na$), and the set is bounded below by $na$.
        So it has a smallest element. Call it $m$.
    - text: |
        Because $m$ is the smallest integer above $na$, the integer $m - 1$ is not above it:
        $m - 1 \le na < m$. Hence $na < m \le na + 1 < nb$, using $nb - na > 1$.
      uses: [strict]
    - text: |
        Dividing $na < m < nb$ by the positive number $n$ gives $a < \tfrac mn < b$. So
        $r = \tfrac mn$ is the rational number we wanted.
---

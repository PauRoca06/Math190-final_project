---
title: Triangle Inequality
short: The size of a sum is at most the sum of the sizes.
unit: reals
order: 4
status: draft
source: Lecture 1 · Thm 4.5

statement: >-
  For all $x, y \in \mathbb{R}$, [[conclusion]].
conclusion: $|x + y| \le |x| + |y|$

hypotheses: []

proof:
  note: >-
    Thm 4.5 is stated in lecture without proof. The argument below uses only the
    definition of $|x|$ and the order properties of Thm 4.2.
  steps:
    - text: |
        By definition $|x|$ is $x$ when $x \ge 0$ and $-x$ when $x < 0$. In either case
        $-|x| \le x \le |x|$, and likewise $-|y| \le y \le |y|$.
    - text: |
        Add the two chains. By Thm 4.2(iii), adding the same number to both sides of an
        inequality preserves it, so $x + y \le |x| + y \le |x| + |y|$; and by Thm 4.2(ii) —
        inequalities can be chained — this gives $x + y \le |x| + |y|$. The same reasoning
        on the left gives $-(|x| + |y|) \le x + y$.
    - text: |
        Now use a general fact: if $c \ge 0$ and $-c \le t \le c$, then $|t| \le c$. Indeed, if
        $t \ge 0$ then $|t| = t \le c$, and if $t < 0$ then $|t| = -t \le c$.
    - text: |
        Applying this with $t = x + y$ and $c = |x| + |y|$ gives $|x + y| \le |x| + |y|$.
---

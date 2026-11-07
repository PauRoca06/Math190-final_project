---
title: Connected Subsets of ℝ
short: The connected subsets of the real line are exactly the points and intervals.
unit: compactness
order: 6
status: draft

statement: >-
  A non-empty subset of [[real-line]] $\mathbb{R}$ is connected if and only if it is
  [[conclusion]].
conclusion: a single point or an interval

formal: |
  A non-empty set $X \subset \mathbb{R}$ is connected if and only if $X$ is a single point
  or an interval. In particular $\mathbb{R}$ itself is connected.
source: Lecture 13 · Thm 45.4

hypotheses:
  - id: real-line
    label: $\mathbb{R}$
    meaning: >-
      $X$ carries the relative metric from $\mathbb{R}$, where completeness makes suprema
      available.

proof:
  idea: |
    A set with a gap splits in two. Conversely, a split of an interval would produce two
    relatively closed pieces whose boundary point has nowhere to live.
  steps:
    - text: |
        **($\Rightarrow$)** Let $a = \inf X$ and $b = \sup X$ (allowing $\pm\infty$). If $a = b$
        then $X = \{a\}$.
      uses: [real-line]
    - text: |
        Otherwise $a < b$; let $Y$ be the interval from $a$ to $b$, including each endpoint
        exactly when $X$ does. Suppose $X \ne Y$, so some $c$ with $a < c < b$ has $c \notin X$.
      uses: [real-line]
    - text: |
        Then $S = X \cap (-\infty, c) = X \cap (-\infty, c]$ is both relatively open and
        relatively closed in $X$. By connectedness $S = \varnothing$ or $S = X$.
    - text: |
        If $S = \varnothing$ then $x > c$ for all $x \in X$, so $\inf X \ge c > a$; if $S = X$ then
        $x < c$ for all $x$, so $\sup X \le c < b$. Both contradict the definitions of $a$ and $b$.
      uses: [real-line]
    - text: |
        **($\Leftarrow$)** Points are trivially connected. Let $X$ be an interval and suppose
        $X = C_1 \cup C_2$ with $C_1, C_2$ non-empty, disjoint and relatively closed.
    - text: |
        Pick $y_2 \in C_2$ and set $y_1 = \sup\{y \in C_1 : y < y_2\}$. Since $C_1$ is relatively
        closed, $y_1 \in C_1$, and $y_1 < y_2$.
      uses: [real-line]
    - text: |
        Because $X$ is an interval, $(y_1, y_2) \subset X$, and by the choice of $y_1$ no point of
        $(y_1,y_2)$ lies in $C_1$, so $(y_1, y_2) \subset C_2$. As $C_2$ is relatively closed,
        $y_1 \in C_2$ — contradicting $C_1 \cap C_2 = \varnothing$.
      uses: [real-line]
---

## Why it matters

This is the result that makes connectedness useful rather than abstract: combined with
"the continuous image of a connected set is connected", it delivers the Intermediate
Value Theorem in one line. It is also the second place in the course where "interval"
turns out to be shorthand for a topological property.

---
title: Heine–Borel Theorem
short: Any cover of a closed bounded interval by open intervals has a finite subcover.
unit: continuity
order: 1
status: draft

statement: >-
  If a collection $\mathcal{I}$ of [[open]] intervals covers the [[closed]] and
  [[bounded]] interval $[a,b]$, then [[conclusion]].
conclusion: finitely many of them already cover $[a,b]$

formal: |
  Let $\mathcal{I}$ be a collection of open intervals such that
  $[a,b] \subset \bigcup_{I \in \mathcal{I}} I$. Then there exist
  $I_1, \dots, I_n \in \mathcal{I}$ with $[a,b] \subset \bigcup_{i=1}^n I_i$.
source: Lecture 8 · Thm 34.2

hypotheses:
  - id: open
    label: open
    meaning: Every member of $\mathcal{I}$ is an open interval $(s,t)$.
  - id: closed
    label: closed
    meaning: The interval $[a,b]$ contains both of its endpoints.
  - id: bounded
    label: bounded
    meaning: $a$ and $b$ are real numbers, so the interval has finite length.

proof:
  idea: |
    Walk from $a$ towards $b$, keeping track of how far you can get with finitely many
    intervals. Completeness says that walk has a furthest point; openness says you could
    always step a little past it, so the furthest point must be $b$ itself.
  steps:
    - text: |
        Let $X = \left\{x \in (a,b] : [a,x] \subset \bigcup_{i=1}^n I_i \text{ for some } I_1, \dots, I_n \in \mathcal{I}\right\}$.
    - text: |
        **$X \ne \varnothing$.** Some $I_0 = (s_0, t_0) \in \mathcal{I}$ contains $a$. Any
        $x_0 \in (a, t_0)$ then has $[a, x_0] \subset I_0$, so $x_0 \in X$.
      uses: [open]
    - text: |
        **$\sup X \in X$.** By the Completeness Axiom $c = \sup X$ exists, and $c \in (a,b]$.
      uses: [bounded]
    - text: |
        Pick $I = (s_1, t_1) \in \mathcal{I}$ with $c \in I$. Since $s_1 < c$, $s_1$ is not an upper
        bound for $X$, so there is $x \in X$ with $s_1 \le x \le c$. Finitely many intervals cover
        $[a,x]$, and adding $I$ covers $[a,c]$. Hence $c \in X$.
      uses: [open]
    - text: |
        **$c = b$.** Suppose $c < b$. Choose $d$ with $c < d < b$ and $d < t_1$. Then
        $[a,d] = [a,c] \cup [c,d]$ is covered by the same finitely many intervals together with $I$,
        so $d \in X$ — contradicting $c = \sup X$.
      uses: [open, closed]
    - text: |
        Therefore $b = c \in X$, which is exactly the claim.
      uses: [closed, bounded]
---

## Why it matters

This is the first theorem in the course where a property of *every point* ("each $x$ lies
in some interval") is upgraded to a statement about *finitely many* objects. That upgrade
is the whole content of compactness, and Lecture 12 turns this theorem into the
definition: $[a,b]$ is compact (Thm 42.3).

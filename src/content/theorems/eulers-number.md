---
title: The Number e
short: The sequence (1 + 1/n)ⁿ increases and stays bounded, so it converges, and its limit is e.
unit: sequences
order: 12
status: draft
source: Lecture 4 · Thm 16.6

statement: >-
  The sequence $\left\{\left(1 + \tfrac1n\right)^n\right\}$ is increasing and bounded, and
  so [[conclusion]].
conclusion: it converges; its limit is denoted $e$

hypotheses: []

proof:
  note: >-
    Thm 16.6 is stated in lecture, and marked as examinable, but not proved. The proof
    below is the standard one. It uses the binomial theorem, which was not covered in
    lecture.
  steps:
    - text: |
        Write $a_n = \left(1 + \tfrac1n\right)^n$. By the binomial theorem,
        $a_n = \displaystyle\sum_{k=0}^{n} \binom{n}{k} \frac{1}{n^k}$.
    - text: |
        Each term can be rewritten as
        $\dbinom{n}{k}\dfrac{1}{n^k} = \dfrac{1}{k!}\cdot\dfrac{n(n-1)\cdots(n-k+1)}{n^k}
        = \dfrac{1}{k!}\left(1 - \tfrac1n\right)\left(1 - \tfrac2n\right)\cdots\left(1 - \tfrac{k-1}{n}\right)$.
    - text: |
        **The sequence increases.** Passing from $n$ to $n + 1$, every factor
        $1 - \tfrac jn$ grows to $1 - \tfrac{j}{n+1}$. All the factors are positive, so no term
        decreases (the terms with $k = 0$ and $k = 1$ are always exactly $1$); and $a_{n+1}$ also
        has one extra positive term, the one with $k = n + 1$. Hence $a_{n+1} > a_n$.
    - text: |
        **The sequence is bounded.** Every factor $1 - \tfrac jn$ is at most $1$, so
        $a_n \le \displaystyle\sum_{k=0}^{n} \frac1{k!}$. For $k \ge 1$ we have
        $k! = 1 \cdot 2 \cdot 3 \cdots k \ge 2^{k-1}$, so
        $a_n \le 1 + \displaystyle\sum_{k=1}^{n} \frac{1}{2^{k-1}} < 1 + 2 = 3$, using the
        geometric sum $\sum_{k \ge 1} 2^{-(k-1)} = 2$.
    - text: |
        An increasing sequence that is bounded converges, by the Monotone Convergence
        Theorem. Its limit lies between $a_1 = 2$ and $3$, because limits preserve
        inequalities (Thm 14.2), and it is the number $e$.
---

---
title: Algebra of Continuous Functions
short: Absolute values, sums, differences, products and quotients of continuous functions are continuous.
unit: continuity
order: 4
status: draft
source: Lecture 7 · Thm 33.2

statement: >-
  If $f$ and $g$ are [[continuous]] at $a$, then [[conclusion]]. If moreover $g(a) \ne 0$,
  then $f/g$ is continuous at $a$.
conclusion: $|f|$, $f + g$, $f - g$ and $f \cdot g$ are continuous at $a$

hypotheses:
  - id: continuous
    label: both continuous
    meaning: Each of $f$ and $g$ is continuous at the point $a$.

proof:
  note: >-
    The lecture says only that this "follows from Thm 31.3". That covers $|f|$, $f + g$
    and $f - g$; the product needs the sequential criterion, as in step 4. The quotient is
    **not** in the lecture's list, but the lecture's proof of the Extreme Value Theorem
    relies on it, so it is added here and proved the same way.
  steps:
    - text: |
        If $a$ is not an accumulation point of the domain, every function is continuous at
        $a$ by definition, and there is nothing to prove. So suppose $a$ is an accumulation
        point; then continuity at $a$ means $\lim_{x \to a} f(x) = f(a)$, and likewise for $g$.
      uses: [continuous]
    - text: |
        **$|f|$, $f + g$, $f - g$.** By Thm 31.3 — limits of functions respect absolute values,
        multiples and sums — $\lim_{x \to a} |f(x)| = |f(a)|$ and
        $\lim_{x \to a} (f + g)(x) = f(a) + g(a)$. Writing $f - g = f + (-1)g$ handles the
        difference.
      uses: [continuous]
    - text: |
        **$f \cdot g$.** Thm 31.3 says nothing about products, so use sequences. Take any
        $\{a_n\}$ in the domain with $a_n \to a$ and $a_n \ne a$. By Thm 31.2 — a limit at $a$ can
        be tested on such sequences — $f(a_n) \to f(a)$ and $g(a_n) \to g(a)$.
      uses: [continuous]
    - text: |
        By the algebra of limits for sequences (Thm 12.2–12.9), $f(a_n)\,g(a_n) \to f(a)\,g(a)$.
        This holds for every such sequence, so by Thm 31.2 the product is continuous at $a$.
      uses: [continuous]
    - text: |
        **$f / g$ when $g(a) \ne 0$.** The quotient is defined only where $g \ne 0$. Because $g$
        is continuous at $a$ with $g(a) \ne 0$, it stays non-zero near $a$ (take
        $\varepsilon = \tfrac{|g(a)|}{2}$), so the sequences above can be taken inside that set.
        The algebra-of-limits rule for reciprocals (the limit of $1/b_n$ is $1/M$ when
        $M \ne 0$) then gives $f(a_n)/g(a_n) \to f(a)/g(a)$.
      uses: [continuous]
---

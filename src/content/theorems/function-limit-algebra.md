---
title: Algebra of Function Limits
short: Limits of functions respect absolute values, multiples and sums.
unit: continuity
order: 2
status: draft
source: Lecture 7 · Thm 31.3

statement: >-
  Let $f, g : X \to \mathbb{R}$, let $a$ be an accumulation point of $X$, and suppose
  [[both]]. Then [[conclusion]].
conclusion: >-
  (i) $\lim_{x \to a} |f(x)| = |L|$, (ii) $\lim_{x \to a} c\,f(x) = cL$ for every
  $c \in \mathbb{R}$, and (iii) $\lim_{x \to a} (f + g)(x) = L + M$

hypotheses:
  - id: both
    label: $\lim_{x \to a} f(x) = L$ and $\lim_{x \to a} g(x) = M$
    meaning: Both limits exist, as real numbers.

proof:
  note: >-
    The lecture proves (iii). Parts (i) and (ii) are supplied here by the same method.
  steps:
    - text: |
        Take any sequence $\{a_n\} \subset X$ with $a_n \to a$ and $a_n \ne a$. By Thm 31.2 — a
        function has limit $L$ at $a$ exactly when it sends every such sequence to one
        tending to $L$ — we have $f(a_n) \to L$ and $g(a_n) \to M$.
      uses: [both]
    - text: |
        **(iii)** By the algebra of limits for sequences (Thm 12.2),
        $(f + g)(a_n) = f(a_n) + g(a_n) \to L + M$. This holds for every such sequence, so by
        Thm 31.2 again, $\lim_{x \to a} (f + g)(x) = L + M$.
      uses: [both]
    - text: |
        **(ii)** In the same way, $c\,f(a_n) \to cL$ for every such sequence, so
        $\lim_{x \to a} c\,f(x) = cL$.
      uses: [both]
    - text: |
        **(i)** By the triangle inequality, $\big||f(a_n)| - |L|\big| \le |f(a_n) - L|$, which tends
        to $0$. So $|f(a_n)| \to |L|$ for every such sequence, and
        $\lim_{x \to a} |f(x)| = |L|$.
      uses: [both]
---

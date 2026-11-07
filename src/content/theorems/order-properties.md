---
title: Properties of the Order
short: The familiar rules for manipulating inequalities, derived from the positive numbers.
unit: reals
order: 3
status: draft
source: Lecture 1 · Thm 4.2

statement: >-
  For all $x, y, z \in \mathbb{R}$: (i) $1 > 0$; (ii) if $x > y$ and $y > z$, then $x > z$;
  (iii) if $x > y$, then $x + z > y + z$; (iv) if $x > y$ and [[z-positive]], then
  [[conclusion]]; (v) if $x > y$ and $z < 0$, then $xz < yz$.
conclusion: $xz > yz$

hypotheses:
  - id: z-positive
    label: $z > 0$
    meaning: The multiplier is positive, that is, $z \in P$.

proof:
  note: >-
    The lecture proves (ii) only. The others are supplied here, directly from the
    definition: $x > y$ means $x - y \in P$, the set of positive numbers in axiom A12.
    **A gap in the axioms:** (i) cannot be proved from A1–A13 as listed in lecture, because
    they never state that $1 \ne 0$ — the one-element set $\{0\}$ satisfies them all with
    $P = \varnothing$. The usual axiom $1 \ne 0$ is assumed in step 1.
  steps:
    - text: |
        **(i)** By A12, exactly one of $1 \in P$, $1 = 0$, $-1 \in P$ holds, and $1 \ne 0$. Suppose
        $-1 \in P$. Then $(-1)(-1) \in P$, since $P$ is closed under multiplication. But
        $(-1)(-1) = 1$: first $x \cdot 0 = 0$, since $x \cdot 0 = x(0 + 0) = x \cdot 0 + x \cdot 0$
        and subtracting $x \cdot 0$ leaves $0$; so
        $0 = (-1)\big(1 + (-1)\big) = -1 + (-1)(-1)$. So $1 \in P$ as well, contradicting "exactly
        one". Hence $1 \in P$, that is, $1 > 0$.
    - text: |
        **(ii)** If $x > y$ and $y > z$, then $x - y \in P$ and $y - z \in P$. Since $P$ is closed
        under addition, $(x - y) + (y - z) = x - z \in P$, so $x > z$.
    - text: |
        **(iii)** If $x > y$, then $(x + z) - (y + z) = x - y \in P$, so $x + z > y + z$.
    - text: |
        **(iv)** If $x > y$ and $z > 0$, then $x - y \in P$ and $z \in P$. Since $P$ is closed under
        multiplication, $(x - y)z = xz - yz \in P$ (by the distributive law), so $xz > yz$.
      uses: [z-positive]
    - text: |
        **(v)** If $x > y$ and $z < 0$, then $x - y \in P$ and $-z \in P$, so
        $(x - y)(-z) = yz - xz \in P$, that is, $yz > xz$. (The identity $(x - y)(-z) = yz - xz$
        uses $a(-b) = -(ab)$, which follows from $x \cdot 0 = 0$ as in step 1.)
---

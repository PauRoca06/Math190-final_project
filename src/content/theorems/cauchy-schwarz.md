---
title: Cauchy–Schwarz Inequality
short: An inner product of two vectors is at most the product of their lengths.
unit: metric
order: 2
status: ready
source: Lecture 9 · Thm 71.4

statement: >-
  Let $V$ be a real vector space with a symmetric, bilinear form $\langle \cdot, \cdot
  \rangle$ satisfying $\langle u, u \rangle \ge 0$ for every $u \in V$, [[positive]], and
  write $\|v\| = \langle v, v \rangle^{1/2}$. Then [[conclusion]].
conclusion: >-
  $\langle v, w \rangle \le \|v\|\,\|w\|$ for all $v, w \in V$, with equality exactly when
  one of $v, w$ is a non-negative multiple of the other

hypotheses:
  - id: positive
    label: with equality only for $u = 0$
    meaning: >-
      (P1) $\langle u, u \rangle \ge 0$ for every $u$, with equality only for $u = 0$.
    counterexample:
      text: |
        Suppose there exists some $u \ne 0$ such that $\langle u, u \rangle = 0$. For example, on $V
        = \mathbb{R}^2$ take $\langle x, y \rangle = x_1 y_1$, which is symmetric and bilinear with
        $\langle x, x \rangle = x_1^2 \ge 0$, but $\langle u, u \rangle = 0$ for $u = (0,1)$. Take
        $v = (1,0)$: neither of $u$ and $v$ is a multiple of the other.
      why: |
        Then we have that $\langle u, v \rangle = 0 \cdot 1 = 0$ and $\|u\|\,\|v\| = 0 \cdot 1 = 0$,
        so the inequality still holds, but with equality of $\langle u, v \rangle$ and
        $\|u\|\,\|v\|$ even though $u$ and $v$ are not multiples of each other.

proof:
  note: >-
    **Corrected statement.** The lecture says equality holds if and only if $v$ and $w$ are
    linearly dependent. That is right for the version with an absolute value,
    $|\langle v, w \rangle| \le \|v\|\,\|w\|$ (step 6), but not for the inequality as stated:
    taking $w = -v \ne 0$ gives $\langle v, w \rangle = -\|v\|\,\|w\|$, which is not equality.
    The condition is corrected to "one is a non-negative multiple of the other". The
    lecture's proof also switches to calling the vectors $x, y$ partway through; here they
    are $v, w$ throughout.

    The lecture's (P1) is split in two here: $\langle u, u \rangle \ge 0$, which stays,
    and "with equality only for $u = 0$", which can be dropped. Without the second half
    the form need not be an inner product, but $\|v\|$ is still defined.
  steps:
    - text: |
        If $v = 0$ or $w = 0$, both sides are $0$ (bilinearity gives $\langle 0, w \rangle = 0$),
        and $0$ is a non-negative multiple of anything. So suppose both are non-zero; then
        $\|v\| > 0$ and $\|w\| > 0$ by (P1).
      uses: [positive]
    - text: |
        Consider $u = \dfrac{v}{\|v\|} - \dfrac{w}{\|w\|}$, the difference of the two unit vectors.
        By (P1), $0 \le \langle u, u \rangle$.
      uses: [positive]
    - text: |
        Expanding with bilinearity and symmetry,
        $\langle u, u \rangle = \dfrac{\langle v, v \rangle}{\|v\|^2} + \dfrac{\langle w, w \rangle}{\|w\|^2}
        - \dfrac{2\langle v, w \rangle}{\|v\|\,\|w\|} = 2 - \dfrac{2\langle v, w \rangle}{\|v\|\,\|w\|}$.
    - text: |
        So $0 \le 2 - \dfrac{2\langle v, w \rangle}{\|v\|\,\|w\|}$, which rearranges to
        $\langle v, w \rangle \le \|v\|\,\|w\|$.
      uses: [positive]
    - text: |
        **Equality.** Equality holds exactly when $\langle u, u \rangle = 0$, which by (P1) means
        $u = 0$, that is $\dfrac{v}{\|v\|} = \dfrac{w}{\|w\|}$, or $v = \dfrac{\|v\|}{\|w\|}\,w$ — a positive
        multiple. Conversely, if $w = \lambda v$ with $\lambda \ge 0$, then
        $\langle \lambda v, \lambda v \rangle = \lambda^2 \langle v, v \rangle$ by bilinearity, so
        $\|w\| = \lambda \|v\|$, and $\langle v, w \rangle = \lambda \|v\|^2 = \|v\|\,\|w\|$. The case
        $v = \lambda w$ is the same with the roles exchanged.
      uses: [positive]
    - text: |
        **A remark: the version with an absolute value.** Applying the inequality to $-v$ in place
        of $v$ gives
        $-\langle v, w \rangle \le \|v\|\,\|w\|$ as well, so $|\langle v, w \rangle| \le \|v\|\,\|w\|$.
---

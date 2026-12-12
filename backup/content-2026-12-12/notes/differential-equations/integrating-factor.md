---
title: "Integrating factor method"
course: "differential-equations"
topic: "First-order equations"
updated: 2026-12-12
summary: "Solving a first-order linear equation with an integrating factor, with a worked example."
---

## Definition

A first-order linear equation has the form $y' + p(t)\,y = q(t)$. The integrating factor $\mu(t) = e^{\int p(t)\,dt}$ makes the left side, after multiplying by $\mu$, equal to $(\mu y)'$.

## Key formula

$$
y(t) = \frac{1}{\mu(t)}\left(\int \mu(t)\,q(t)\,dt + C\right)
$$

## Worked example

Solve $y' + 2y = e^{-t}$. Here $p(t) = 2$, so $\mu(t) = e^{2t}$. Then

$$
\left(e^{2t} y\right)' = e^{2t} e^{-t} = e^{t} \;\Longrightarrow\; e^{2t} y = e^{t} + C \;\Longrightarrow\; y = e^{-t} + C e^{-2t}
$$

*Starter note. Krisna will expand it.*

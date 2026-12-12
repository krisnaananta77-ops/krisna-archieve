---
title: "Maximum likelihood estimation"
course: "mathematical-statistics"
topic: "Maximum likelihood"
updated: 2026-12-12
summary: "The maximum likelihood estimate of an exponential mean, with a three-observation example."
---

## Definition

The maximum likelihood estimator $\hat{\theta}$ is the value of the parameter that maximises the likelihood $L(\theta) = \prod_{i=1}^{n} f(x_i;\theta)$. It is usually found by maximising the log-likelihood $\ell(\theta) = \ln L(\theta)$.

## Key formula

$$
\frac{\partial \ell(\theta)}{\partial \theta}\bigg|_{\theta=\hat{\theta}} = 0
$$

## Worked example

Let $X_1, \dots, X_n$ be exponential with mean $\theta$, so $f(x;\theta) = \frac{1}{\theta} e^{-x/\theta}$. Then

$$
\ell(\theta) = -n \ln \theta - \frac{1}{\theta}\sum_{i=1}^{n} x_i, \qquad \frac{\partial \ell}{\partial \theta} = -\frac{n}{\theta} + \frac{1}{\theta^{2}}\sum_{i=1}^{n} x_i = 0
$$

so $\hat{\theta} = \bar{x}$. For the data $2, 3, 7$, $\hat{\theta} = 12/3 = 4$.

*Starter note. Krisna will expand it.*

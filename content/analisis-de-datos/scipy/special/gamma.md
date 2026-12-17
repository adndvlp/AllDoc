---
titulo: Gamma y log-gamma
orden: 30
busqueda:
  - gamma
  - gammaln
  - factorial
plantilla: curso
---

## Explicación

Gamma extiende el factorial: gamma(n)=(n-1)! para enteros positivos. gammaln calcula log del valor absoluto de gamma.

## Ejemplo [1] · Calcular gamma de cinco

```python probar
from scipy.special import gamma, gammaln
print(gamma(5), round(gammaln(5), 4))
```

Gamma de cinco equivale a 4 factorial.

### Resultado

```text
24.0 3.1781
```

## Para recordar

Usa gammaln para evitar desbordamientos en cálculos logarítmicos.

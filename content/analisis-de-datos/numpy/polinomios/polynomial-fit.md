---
titulo: Polynomial.fit
orden: 30
busqueda:
  - Polynomial.fit
  - ajustar una tendencia lineal de ventas.
plantilla: curso
---

## Explicación

Ajusta un polinomio de grado indicado por mínimos cuadrados; convert recupera coeficientes en la base estándar.

## Ejemplo [1] · Ajustar una tendencia lineal de ventas

```python probar
from numpy.polynomial import Polynomial
p = Polynomial.fit([1, 2, 3], [100, 200, 300], deg=1)
print(p(4).round(2))
print(p.convert().coef.round(2))
```

A mayor grado puede haber sobreajuste; no extrapoles sin validar.

### Resultado · Ver resultado en NumPy 2.3.5

```text
400.0
[  0. 100.]
```

## Para recordar

A mayor grado puede haber sobreajuste; no extrapoles sin validar.

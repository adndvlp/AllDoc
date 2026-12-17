---
titulo: Operaciones y derivadas
orden: 40
busqueda:
  - Operaciones y derivadas
  - obtener costo marginal de una función cuadrática.
plantilla: curso
---

## Explicación

Los objetos Polynomial admiten suma, producto, deriv y integ.

## Ejemplo [1] · Obtener costo marginal de una función cuadrática

```python probar
from numpy.polynomial import Polynomial
p = Polynomial([100, 20, 2])
print(p.deriv().coef)
print(p.deriv()(3))
```

deriv devuelve otro polinomio que representa el cambio instantáneo.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[20.  4.]
32.0
```

## Para recordar

deriv devuelve otro polinomio que representa el cambio instantáneo.

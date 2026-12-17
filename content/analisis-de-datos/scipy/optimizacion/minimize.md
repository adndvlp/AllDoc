---
titulo: minimize
orden: 20
busqueda:
  - minimize
  - bounds
  - x0
  - success
  - fun
plantilla: curso
---

## Explicación

Minimiza una función escalar de una o más variables, con límites o restricciones según el método.

## Ejemplo [1] · Optimizar nivel de inventario entre 0 y 3

```python probar
from scipy.optimize import minimize
r = minimize(lambda x: (x[0]-4)**2, x0=[0], bounds=[(0,3)])
print(r.success, np.round(r.x, 3))
```

El límite superior impide llegar a cuatro.

### Resultado

```text
True [3.]
```

## Para recordar

Un óptimo local no garantiza el global.

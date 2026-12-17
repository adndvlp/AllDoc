---
titulo: least_squares
orden: 60
busqueda:
  - least_squares
  - residuals
  - robust
  - loss
plantilla: curso
---

## Explicación

Minimiza suma de cuadrados de residuos; permite límites y pérdidas robustas.

## Ejemplo [1] · Ajustar recta con residuos explícitos

```python probar
from scipy.optimize import least_squares
r = least_squares(lambda p: p[0]*publicidad+p[1]-ingresos, x0=[0,0])
print(r.success, np.round(r.x, 3))
```

Los dos parámetros corresponden a pendiente e intercepto.

### Resultado

```text
True [2.1 0.7]
```

## Para recordar

La función objetivo debe devolver residuos, no su suma cuadrada.

---
titulo: CubicSpline
orden: 20
busqueda:
  - CubicSpline
  - spline
  - cubico
plantilla: curso
---

## Explicación

Construye polinomios cúbicos por tramos con continuidad de derivadas hasta orden dos.

## Ejemplo [1] · Interpolar una trayectoria cuadrática

```python probar
from scipy.interpolate import CubicSpline
f = CubicSpline([0,1,2,3], [0,1,4,9])
print(round(float(f(1.5)), 3))
```

Se consulta entre dos puntos conocidos.

### Resultado

```text
2.25
```

## Para recordar

Una curva suave puede sobrepasar los datos.

---
titulo: Interpolación
orden: 10
busqueda:
  - interpolate
  - CubicSpline
  - PchipInterpolator
plantilla: curso
---

## Explicación

Estima valores entre puntos conocidos usando una función construida a partir de ellos. No equivale a pronosticar fuera del dominio.

## Ejemplo [1] · Interpolar un precio entre dos fechas

```python probar
from scipy.interpolate import PchipInterpolator
f = PchipInterpolator([1,3,5], [10,20,30], extrapolate=False)
print(float(f(2)))
```

El día 2 queda entre observaciones de los días 1 y 3.

### Resultado

```text
15.0
```

## Para recordar

Interpolar dentro del rango; extrapolar exige supuestos adicionales.

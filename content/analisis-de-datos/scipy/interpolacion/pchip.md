---
titulo: PchipInterpolator
orden: 30
busqueda:
  - PchipInterpolator
  - monotona
plantilla: curso
---

## Explicación

Interpola por tramos preservando la forma monótona de los datos cuando corresponde.

## Ejemplo [1] · Estimar valor intermedio de una tarifa

```python probar
from scipy.interpolate import PchipInterpolator
f = PchipInterpolator([0,1,2], [0,10,20])
print(float(f(0.5)))
```

Los datos son lineales en este ejemplo.

### Resultado

```text
5.0
```

## Para recordar

Evita oscilaciones innecesarias de otros splines.

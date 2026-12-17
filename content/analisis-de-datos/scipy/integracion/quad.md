---
titulo: quad
orden: 20
busqueda:
  - quad
  - integral
  - error
plantilla: curso
---

## Explicación

Integra una función escalar entre límites y estima el error numérico.

## Ejemplo [1] · Integrar demanda instantánea

```python probar
from scipy.integrate import quad
r, err = quad(lambda x: x**2, 0, 3)
print(round(r, 3))
```

La integral definida vale nueve.

### Resultado

```text
9.0
```

## Para recordar

La segunda salida es estimación del error de integración.

---
titulo: curve_fit
orden: 50
busqueda:
  - curve_fit
  - parámetros
  - modelo
  - pcov
plantilla: curso
---

## Explicación

Ajusta parámetros de una función a datos mediante mínimos cuadrados no lineales.

## Ejemplo [1] · Ajustar modelo de respuesta cuadrática

```python probar
from scipy.optimize import curve_fit
def modelo(x, a, b):
    return a*x**2+b
p, cov = curve_fit(modelo, publicidad, [3,9,19,33,51])
print(np.round(p, 3))
```

Se estima a y b de una curva definida previamente.

### Resultado

```text
[2. 1.]
```

## Para recordar

Devuelve parámetros y covarianza estimada.

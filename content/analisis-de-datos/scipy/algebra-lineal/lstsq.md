---
titulo: lstsq
orden: 60
busqueda:
  - lstsq
  - regresion
  - minimos
  - cuadrados
plantilla: curso
---

## Explicación

Resuelve mínimos cuadrados para sistemas posiblemente sobredeterminados.

## Ejemplo [1] · Ajustar una recta a datos

```python probar
from scipy.linalg import lstsq
A = np.column_stack([publicidad, np.ones(5)])
coef, residuos, rango, s = lstsq(A, ingresos)
print(np.round(coef, 3))
```

La primera columna de A multiplica pendiente y la segunda intercepto.

### Resultado

```text
[2.1 0.7]
```

## Para recordar

Minimiza la norma de Ax-b.

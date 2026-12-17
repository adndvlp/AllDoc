---
titulo: Álgebra lineal
orden: 10
busqueda:
  - linalg
  - solve
  - inv
  - det
  - eig
  - svd
  - lstsq
plantilla: curso
---

## Explicación

Opera con matrices y vectores para resolver sistemas, descomponer matrices y estimar parámetros.

## Ejemplo [1] · Resolver un sistema de costos

```python probar
from scipy.linalg import solve
print(solve([[2,1],[1,1]], [8,5]))
```

Se buscan dos cantidades que satisfacen ambas ecuaciones.

### Resultado

```text
[3. 2.]
```

## Para recordar

Para resolver Ax=b, usa solve antes que calcular la inversa.

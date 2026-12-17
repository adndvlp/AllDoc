---
titulo: solve
orden: 20
busqueda:
  - solve
  - Ax
  - b
  - sistema
  - lineal
plantilla: curso
---

## Explicación

Resuelve Ax=b para una matriz cuadrada no singular.

## Ejemplo [1] · Resolver y comprobar

```python probar
from scipy.linalg import solve
A = np.array([[2,1],[1,1]])
b = np.array([8,5])
x = solve(A,b)
print(x, A@x)
```

El producto reconstruye b.

### Resultado

```text
[3. 2.] [8. 5.]
```

## Para recordar

La solución debe verificar A@x=b.

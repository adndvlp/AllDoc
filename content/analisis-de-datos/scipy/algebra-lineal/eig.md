---
titulo: eig
orden: 40
busqueda:
  - eig
  - eigenvalue
  - eigenvector
plantilla: curso
---

## Explicación

Obtiene autovalores y autovectores de una matriz cuadrada.

## Ejemplo [1] · Calcular autovalores

```python probar
from scipy.linalg import eig
w, v = eig([[2,0],[0,4]])
print(w.real)
```

Los autovalores son factores de escala en las direcciones propias.

### Resultado

```text
[2. 4.]
```

## Para recordar

A@v = lambda*v.

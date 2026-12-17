---
titulo: SVD
orden: 50
busqueda:
  - svd
  - singular
  - values
  - reducción
  - dimensión
plantilla: curso
---

## Explicación

Descompone una matriz como U @ diag(s) @ Vh.

## Ejemplo [1] · Obtener valores singulares

```python probar
from scipy.linalg import svd
u, s, vh = svd([[3,0],[0,1]], full_matrices=False)
print(s)
```

Los valores se devuelven de mayor a menor.

### Resultado

```text
[3. 1.]
```

## Para recordar

Los valores singulares indican magnitud por componente.

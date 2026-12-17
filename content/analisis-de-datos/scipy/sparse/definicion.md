---
titulo: Matrices dispersas
orden: 10
busqueda:
  - sparse
  - csr
  - csc
  - coo
  - sparse
  - array
plantilla: curso
---

## Explicación

Almacenan únicamente elementos no nulos y metadatos de posición, útiles cuando casi todos los valores son cero.

## Ejemplo [1] · Crear una matriz dispersa de interacciones

```python probar
from scipy.sparse import csr_array
x = csr_array([[0,1,0],[2,0,0]])
print(x.shape, x.nnz)
```

Hay dos valores almacenados en una matriz 2x3.

### Resultado

```text
(2, 3) 2
```

## Para recordar

Evita convertir a denso si la matriz es grande.

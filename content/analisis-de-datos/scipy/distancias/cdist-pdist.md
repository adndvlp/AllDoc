---
titulo: cdist y pdist
orden: 40
busqueda:
  - cdist
  - pdist
  - squareform
plantilla: curso
---

## Explicación

cdist calcula distancias entre dos conjuntos; pdist calcula pares dentro de un conjunto.

## Ejemplo [1] · Calcular distancias entre perfiles

```python probar
from scipy.spatial.distance import cdist, pdist
x = [[0,0],[3,4],[0,4]]
print(cdist(x, [[0,0]]).ravel())
print(pdist(x))
```

La segunda salida representa pares (0,1), (0,2), (1,2).

### Resultado

```text
[0. 5. 4.]
[5. 4. 3.]
```

## Para recordar

pdist devuelve un vector condensado.

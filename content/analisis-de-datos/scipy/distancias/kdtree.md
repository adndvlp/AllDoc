---
titulo: KDTree
orden: 50
busqueda:
  - KDTree
  - query
  - nearest
  - neighbor
plantilla: curso
---

## Explicación

Organiza puntos para buscar vecinos cercanos de forma eficiente.

## Ejemplo [1] · Buscar tienda más cercana

```python probar
from scipy.spatial import KDTree
tree = KDTree([[0,0],[3,4],[10,10]])
d, i = tree.query([2,3])
print(round(d, 3), i)
```

El índice identifica la segunda tienda.

### Resultado

```text
1.414 1
```

## Para recordar

query devuelve distancia e índice.

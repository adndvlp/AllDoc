---
titulo: Distancias y búsqueda espacial
orden: 10
busqueda:
  - spatial
  - distance
  - euclidean
  - cityblock
  - cosine
  - KDTree
plantilla: curso
---

## Explicación

Las distancias cuantifican diferencia entre vectores; una métrica adecuada depende de escala, unidades y objetivo.

## Ejemplo [1] · Medir diferencia euclidiana entre dos perfiles

```python probar
from scipy.spatial.distance import euclidean
print(euclidean([0,0],[3,4]))
```

La distancia es la raíz de la suma de diferencias cuadradas.

### Resultado

```text
5.0
```

## Para recordar

Escala variables si una unidad domina la distancia.

---
titulo: fcluster
orden: 40
busqueda:
  - fcluster
  - maxclust
  - distance
plantilla: curso
---

## Explicación

Corta una jerarquía en grupos planos según un criterio de distancia o número máximo de grupos.

## Ejemplo [1] · Cortar por distancia

```python probar
from scipy.cluster.hierarchy import linkage, fcluster
z = linkage([[0,0],[0,1],[10,10],[10,11]], method='ward')
print(fcluster(z, t=2, criterion='distance'))
```

Se separan las dos zonas de puntos.

### Resultado

```text
[1 1 2 2]
```

## Para recordar

Las etiquetas no tienen orden de calidad.

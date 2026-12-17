---
titulo: Clustering
orden: 10
busqueda:
  - cluster
  - linkage
  - dendrogram
  - fcluster
  - kmeans
plantilla: curso
---

## Explicación

Agrupa observaciones según similitud sin etiquetas previas. El resultado depende de las variables, escala, distancia y método.

## Ejemplo [1] · Formar grupos jerárquicos de clientes

```python probar
from scipy.cluster.hierarchy import linkage, fcluster
x = [[0,0],[0,1],[10,10],[10,11]]
z = linkage(x, method="ward")
print(fcluster(z, t=2, criterion="maxclust"))
```

Los clientes cercanos se agrupan; los identificadores son arbitrarios.

### Resultado

```text
[1 1 2 2]
```

## Para recordar

Valida que los grupos sean útiles, no solo que existan.

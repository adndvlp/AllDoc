---
titulo: Dendrograma
orden: 30
busqueda:
  - dendrogram
  - cluster
  - jerarquico
plantilla: curso
---

## Explicación

Representa la jerarquía de fusiones y sus alturas.

## Ejemplo [1] · Obtener orden de hojas sin dibujar

```python probar
from scipy.cluster.hierarchy import linkage, dendrogram
z = linkage([[0,0],[0,1],[10,10],[10,11]], method='ward')
r = dendrogram(z, no_plot=True)
print(r['leaves'])
```

Para graficar usa dendrogram(z) con Matplotlib instalado.

### Resultado

```text
[0, 1, 2, 3]
```

## Para recordar

La altura ayuda a elegir un corte, no garantiza grupos reales.

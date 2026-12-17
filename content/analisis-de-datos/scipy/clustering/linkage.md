---
titulo: linkage
orden: 20
busqueda:
  - linkage
  - ward
  - single
  - complete
plantilla: curso
---

## Explicación

Construye una jerarquía de fusiones de grupos.

## Ejemplo [1] · Observar alturas de fusiones

```python probar
from scipy.cluster.hierarchy import linkage
z = linkage([[0,0],[0,1],[10,10],[10,11]], method='ward')
print(np.round(z[:,2], 3))
```

Las últimas fusiones unen grupos más distantes.

### Resultado

```text
[ 1.  1. 20.]
```

## Para recordar

Ward utiliza distancia euclidiana y minimiza aumento de dispersión interna.

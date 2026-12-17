---
titulo: Euclidiana y Manhattan
orden: 20
busqueda:
  - euclidean
  - cityblock
  - manhattan
plantilla: curso
---

## Explicación

Euclidiana mide distancia recta; Manhattan suma diferencias absolutas por dimensión.

## Ejemplo [1] · Comparar dos métricas

```python probar
from scipy.spatial.distance import euclidean, cityblock
print(euclidean([0,0],[3,4]), cityblock([0,0],[3,4]))
```

La primera mide línea recta y la segunda suma desplazamientos.

### Resultado

```text
5.0 7
```

## Para recordar

Elige según significado de las dimensiones.

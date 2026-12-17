---
titulo: label
orden: 30
busqueda:
  - label
  - componentes
  - conectados
plantilla: curso
---

## Explicación

Etiqueta componentes conectados de elementos no nulos.

## Ejemplo [1] · Contar zonas de actividad

```python probar
from scipy.ndimage import label
r, n = label([[1,0,1],[1,0,0]])
print(r)
print(n)
```

Hay dos componentes separadas.

### Resultado

```text
[[1 0 2]
 [1 0 0]]
2
```

## Para recordar

La conectividad define qué píxeles son vecinos.

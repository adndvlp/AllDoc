---
titulo: COO
orden: 40
busqueda:
  - coo_array
  - coordenadas
plantilla: curso
---

## Explicación

Representa valores mediante coordenadas fila-columna y facilita construir matrices a partir de eventos.

## Ejemplo [1] · Construir matriz de interacciones

```python probar
from scipy.sparse import coo_array
x = coo_array(([2,3],([0,1],[1,0])), shape=(2,3))
print(x.tocsr().toarray())
```

Los dos valores se ubican en sus coordenadas.

### Resultado

```text
[[0 2 0]
 [3 0 0]]
```

## Para recordar

Al convertir a CSR se suman coordenadas duplicadas.

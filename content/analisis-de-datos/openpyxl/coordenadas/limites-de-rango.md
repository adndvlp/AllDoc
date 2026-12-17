---
titulo: range_boundaries()
orden: 40
busqueda:
  - min_col min_row max_col max_row
plantilla: curso
---

## Explicación

Devuelve los límites numéricos de un rango.

## Ejemplo [1] · Obtener los cuatro límites de B2:D6

```python probar
from openpyxl.utils.cell import range_boundaries
print(range_boundaries('B2:D6'))
```

### Resultado

(2, 2, 4, 6).

## Para recordar

El orden es columna, fila, columna, fila.

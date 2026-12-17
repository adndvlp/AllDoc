---
titulo: rows_from_range() y cols_from_range()
orden: 50
busqueda:
  - generar coordenadas
  - iterar direcciones
plantilla: curso
---

## Explicación

Generan direcciones agrupadas por filas o columnas sin acceder a los valores.

## Ejemplo [1] · Enumerar las direcciones de A1:B2

```python probar
from openpyxl.utils.cell import rows_from_range, cols_from_range
print(list(rows_from_range('A1:B2')))
print(list(cols_from_range('A1:B2')))
```

### Resultado

[('A1', 'B1'), ('A2', 'B2')]; [('A1', 'A2'), ('B1', 'B2')].

## Para recordar

Devuelven direcciones de texto, no objetos Cell.

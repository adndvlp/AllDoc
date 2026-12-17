---
titulo: get_column_letter() y column_index_from_string()
orden: 20
busqueda:
  - letras de excel
  - número de columna
plantilla: curso
---

## Explicación

Convierten entre números de columna y letras.

## Ejemplo [1] · Convertir AA y AB entre letras e índices

```python probar
from openpyxl.utils import get_column_letter, column_index_from_string
print(get_column_letter(27), column_index_from_string('AB'))
```

### Resultado

AA 28.

## Para recordar

A corresponde a 1; Z a 26.

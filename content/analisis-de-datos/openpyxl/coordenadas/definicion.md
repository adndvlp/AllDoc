---
titulo: Utilidades de coordenadas
orden: 10
busqueda:
  - utilidades
  - referencias dinámicas
plantilla: curso
---

## Explicación

openpyxl.utils ofrece conversiones entre índices numéricos y referencias de Excel.

## Ejemplo [1] · Convertir un índice de columna

```python probar
from openpyxl.utils import get_column_letter
print(get_column_letter(28))
```

### Resultado

AB.

## Para recordar

Estas funciones no necesitan leer un libro.

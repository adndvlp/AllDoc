---
titulo: Eliminar un nombre
orden: 40
busqueda:
  - borrar named range
  - del defined_names
plantilla: curso
---

## Explicación

Los contenedores de nombres permiten eliminar un identificador por su clave.

## Ejemplo [1] · Eliminar el nombre Meta

```python probar
from openpyxl.workbook.defined_name import DefinedName
wb.defined_names.add(DefinedName('Meta',attr_text="'Resumen'!$B$2"))
del wb.defined_names['Meta']
print('Meta' in wb.defined_names)
```

### Resultado

False.

## Para recordar

Eliminarlo no repara las fórmulas que lo utilizan.

---
titulo: Crear y usar nombres
orden: 20
busqueda:
  - crear rango nombrado
  - fórmula con nombre
plantilla: curso
---

## Explicación

Un nombre global puede utilizarse desde las fórmulas de distintas hojas.

## Ejemplo [1] · Referenciar la meta mediante un nombre

```python probar
from openpyxl.workbook.defined_name import DefinedName
wb.defined_names.add(DefinedName('Meta',attr_text="'Resumen'!$B$2"))
ws['H2'] = '=D2*E2/Meta'
print(ws['H2'].value)
```

### Resultado

=D2*E2/Meta; resultado calculado esperado 0.8.

## Para recordar

Usa referencias absolutas y el título de hoja correcto.

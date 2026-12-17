---
titulo: Rangos con nombre
orden: 10
busqueda:
  - named range
  - DefinedName
  - rango con nombre
plantilla: curso
---

## Explicación

Los nombres definidos asignan un identificador a una referencia, fórmula o constante del libro.

## Ejemplo [1] · Nombrar la meta de ventas

```python probar
from openpyxl.workbook.defined_name import DefinedName
wb.defined_names.add(DefinedName('Meta',attr_text="'Resumen'!$B$2"))
print(list(wb.defined_names['Meta'].destinations))
```

### Resultado

[('Resumen', '$B$2')].

## Para recordar

En openpyxl 3.1 se usa defined_names.add().

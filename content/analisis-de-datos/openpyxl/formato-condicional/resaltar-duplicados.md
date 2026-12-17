---
titulo: Duplicados
orden: 40
busqueda:
  - duplicados excel
  - DifferentialStyle
plantilla: curso
---

## Explicación

Una regla duplicateValues marca celdas con valores repetidos.

## Ejemplo [1] · Marcar productos repetidos

```python probar
from openpyxl.formatting.rule import Rule
from openpyxl.styles import PatternFill
from openpyxl.styles.differential import DifferentialStyle
regla = Rule(type='duplicateValues',dxf=DifferentialStyle(fill=PatternFill('solid',fgColor='FFFFD966')))
ws.conditional_formatting.add('B2:B6',regla)
```

### Resultado

Laptop y Mouse se resaltarían; Teclado no.

## Para recordar

Resaltar no elimina datos.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

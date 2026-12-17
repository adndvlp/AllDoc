---
titulo: ArrayFormula y DataTableFormula
orden: 90
busqueda:
  - ArrayFormula
  - DataTableFormula
  - fórmula matriz
plantilla: curso
---

## Explicación

Representan fórmulas matriciales y tablas de hipótesis de Excel.

## Ejemplo [1] · Representar fórmulas especiales

```python probar
from openpyxl.worksheet.formula import ArrayFormula, DataTableFormula
ws['H2'] = ArrayFormula('H2:H6','=D2:D6*E2:E6')
print(ws.array_formulae)
print(DataTableFormula(ref='J2:K4',r1='B2').ref)
```

### Resultado

{'H2': 'H2:H6'}; J2:K4. La tabla de hipótesis solo se ha construido como objeto, no como modelo funcional.

## Para recordar

Son formatos especiales; no son tablas de Excel ni DataFrames, y no se calculan con openpyxl.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

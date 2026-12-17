---
titulo: Referencias entre hojas
orden: 40
busqueda:
  - referencia otra pestaña
  - quote_sheetname
plantilla: curso
---

## Explicación

Una fórmula puede referirse a una celda de otra hoja usando Hoja!Celda.

## Ejemplo [1] · Referenciar una hoja con espacios

```python probar
from openpyxl.utils.cell import quote_sheetname
resumen.title = 'Resumen mensual'
ws['H2'] = f'={quote_sheetname(resumen.title)}!B2'
print(ws['H2'].value)
```

### Resultado

='Resumen mensual'!B2; Excel calcularía 2000.

## Para recordar

Los nombres de hoja con espacios necesitan comillas simples.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

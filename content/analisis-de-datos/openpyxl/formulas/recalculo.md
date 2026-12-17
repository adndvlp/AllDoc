---
titulo: CalcProperties
orden: 80
busqueda:
  - calcMode
  - fullCalcOnLoad
  - forceFullCalc
plantilla: curso
---

## Explicación

Las propiedades de cálculo solicitan cómo debe recalcular el libro una aplicación compatible.

## Ejemplo [1] · Solicitar recálculo al abrir

```python probar
from openpyxl.workbook.properties import CalcProperties
wb.calculation = CalcProperties(calcMode='auto',fullCalcOnLoad=True,forceFullCalc=True)
print(wb.calculation.calcMode, wb.calculation.fullCalcOnLoad)
```

### Resultado

auto True; Excel recibe la solicitud de recálculo.

## Para recordar

Solicitar recálculo no crea una caché desde Python.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

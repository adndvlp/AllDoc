---
titulo: Enteros y decimales
orden: 30
busqueda:
  - validar unidades
  - precio
  - between
plantilla: curso
---

## Explicación

whole y decimal restringen números a rangos o comparaciones.

## Ejemplo [1] · Limitar unidades y precios

```python probar
from openpyxl.worksheet.datavalidation import DataValidation
for tipo,rango in [('whole','D2:D100'),('decimal','E2:E100')]:
    dv = DataValidation(type=tipo,operator='between',formula1=1,formula2=10000,showErrorMessage=True)
    ws.add_data_validation(dv)
    dv.add(rango)
```

### Resultado

Unidades enteras y precios decimales entre 1 y 10000.

## Para recordar

Usa showErrorMessage para presentar el error de validación en Excel.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

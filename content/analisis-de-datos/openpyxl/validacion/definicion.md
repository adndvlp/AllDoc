---
titulo: Validación de datos
orden: 10
busqueda:
  - validación
  - restringir celdas
  - DataValidation
plantilla: curso
---

## Explicación

DataValidation define restricciones para valores introducidos por usuarios en Excel.

## Ejemplo [1] · Restringir unidades a enteros positivos

```python probar
from openpyxl.worksheet.datavalidation import DataValidation
dv = DataValidation(type='whole',operator='greaterThan',formula1=0)
ws.add_data_validation(dv)
dv.add('D2:D100')
print(str(dv.sqref))
```

### Resultado

D2:D100; queda registrada la restricción.

## Para recordar

openpyxl no valida automáticamente los valores escritos por Python.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

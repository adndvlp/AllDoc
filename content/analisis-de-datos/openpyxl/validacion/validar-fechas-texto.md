---
titulo: Fechas y longitud de texto
orden: 40
busqueda:
  - fecha válida
  - longitud máxima
plantilla: curso
---

## Explicación

date y textLength permiten limitar fechas o la cantidad de caracteres.

## Ejemplo [1] · Restringir fechas y longitud del producto

```python probar
from openpyxl.worksheet.datavalidation import DataValidation
dv = DataValidation(type='date',operator='between',formula1='DATE(2026,1,1)',formula2='DATE(2026,12,31)')
ws.add_data_validation(dv)
dv.add('F2:F100')
t = DataValidation(type='textLength',operator='lessThanOrEqual',formula1=30)
ws.add_data_validation(t)
t.add('B2:B100')
```

### Resultado

Fecha dentro de 2026 y producto de hasta 30 caracteres; reglas guardadas.

## Para recordar

Las fechas de una fórmula pueden expresarse mediante DATE().

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

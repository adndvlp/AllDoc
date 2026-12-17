---
titulo: Validación personalizada
orden: 50
busqueda:
  - validar identificador único
  - custom
  - COUNTIF
plantilla: curso
---

## Explicación

type='custom' utiliza una fórmula que debe evaluarse como verdadera.

## Ejemplo [1] · Exigir identificadores únicos

```python probar
from openpyxl.worksheet.datavalidation import DataValidation
dv = DataValidation(type='custom',formula1='COUNTIF($A$2:$A$100,A2)=1',showErrorMessage=True)
ws.add_data_validation(dv)
dv.add('A2:A100')
```

### Resultado

Excel comprobaría que cada ID introducido aparece una sola vez.

## Para recordar

La referencia relativa se interpreta a partir de la primera celda del rango.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

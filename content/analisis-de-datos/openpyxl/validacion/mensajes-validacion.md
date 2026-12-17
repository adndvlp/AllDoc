---
titulo: Mensajes de entrada y error
orden: 60
busqueda:
  - error
  - errorTitle
  - prompt
  - stop
plantilla: curso
---

## Explicación

prompt, error, promptTitle y errorTitle personalizan el mensaje mostrado al usuario.

## Ejemplo [1] · Mostrar mensajes de ayuda y error

```python probar
from openpyxl.worksheet.datavalidation import DataValidation
dv = DataValidation(type='whole',operator='greaterThan',formula1=0,showErrorMessage=True,showInputMessage=True,errorStyle='stop')
dv.errorTitle = 'Unidades invalidas'
dv.error = 'Introduce un entero positivo.'
dv.promptTitle = 'Unidades'
dv.prompt = 'Mayor que cero'
ws.add_data_validation(dv)
dv.add('D2:D100')
```

### Resultado

Excel mostraría una ayuda al seleccionar y un error de tipo stop ante entradas inválidas.

## Para recordar

Una regla sin rango asignado no se conserva al guardar.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

---
titulo: Lista desplegable
orden: 20
busqueda:
  - dropdown
  - lista
  - opciones
plantilla: curso
---

## Explicación

type='list' limita la entrada a una lista literal o a un rango.

## Ejemplo [1] · Crear opciones de estado

```python probar
from openpyxl.worksheet.datavalidation import DataValidation
dv = DataValidation(type='list',formula1='"Completado,Pendiente,Cancelado"',allow_blank=False)
dv.showErrorMessage = True
ws.add_data_validation(dv)
dv.add('G2:G100')
```

### Resultado

Excel mostraría las tres opciones y podría rechazar otras entradas.

## Para recordar

Para mostrar la flecha no establezcas showDropDown=True, pues Excel lo interpreta como ocultarla.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

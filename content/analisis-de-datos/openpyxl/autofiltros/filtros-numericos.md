---
titulo: Filtros numéricos personalizados
orden: 40
busqueda:
  - CustomFilter
  - NumberFilter
  - greaterThan
plantilla: curso
---

## Explicación

CustomFilter y NumberFilter expresan comparaciones como mayor que o menor que.

## Ejemplo [1] · Seleccionar precios superiores a 100

```python probar
from openpyxl.worksheet.filters import FilterColumn, CustomFilters, NumberFilter
ws.auto_filter.ref = 'A1:G6'
f = NumberFilter(operator='greaterThan',val=100)
ws.auto_filter.filterColumn.append(FilterColumn(colId=4,customFilters=CustomFilters(customFilter=[f])))
print(ws.auto_filter.filterColumn[0].customFilters.customFilter[0].operator)
```

### Resultado

greaterThan; se configura Precio > 100.

## Para recordar

Los filtros avanzados se colocan dentro de FilterColumn.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

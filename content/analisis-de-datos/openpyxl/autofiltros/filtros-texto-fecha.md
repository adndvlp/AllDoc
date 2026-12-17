---
titulo: Filtros de texto y fechas
orden: 50
busqueda:
  - StringFilter
  - DateGroupItem
  - filtro mes
plantilla: curso
---

## Explicación

StringFilter permite patrones de texto y DateGroupItem permite agrupar fechas por componentes.

## Ejemplo [1] · Configurar filtros de producto y mes

```python probar
from openpyxl.worksheet.filters import FilterColumn, CustomFilters, StringFilter, Filters, DateGroupItem
ws.auto_filter.ref = 'A1:G6'
f = StringFilter(operator='contains',val='Mouse')
ws.auto_filter.filterColumn.append(FilterColumn(colId=1,customFilters=CustomFilters(customFilter=[f])))
d = DateGroupItem(year=2026,month=8,dateTimeGrouping='month')
ws.auto_filter.filterColumn.append(FilterColumn(colId=5,filters=Filters(dateGroupItem=[d])))
print([f.colId for f in ws.auto_filter.filterColumn])
```

### Resultado

[1, 5]; criterios sobre Producto y Fecha.

## Para recordar

Los índices son relativos al rango; los filtros de texto pueden usar comodines.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

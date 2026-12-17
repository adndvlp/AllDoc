---
titulo: Redimensionar una tabla
orden: 40
busqueda:
  - ampliar tabla
  - ref
  - actualizar rango
plantilla: curso
---

## Explicación

ref define el área de una tabla; al añadir registros, actualízala y sincroniza su autofiltro si existe.

## Ejemplo [1] · Ampliar la tabla a una nueva venta

```python probar
from openpyxl.worksheet.table import Table
ws.add_table(Table(displayName='TablaVentas',ref='A1:G6'))
wb.save('tabla.xlsx')
libro = load_workbook('tabla.xlsx')
hoja = libro['Ventas']
hoja.append([106,'Monitor','Norte',1,300,date(2026,8,6),'Pendiente'])
t = hoja.tables['TablaVentas']
t.ref = 'A1:G7'
t.autoFilter.ref = t.ref
print(t.ref,t.autoFilter.ref)
```

### Resultado

A1:G7 A1:G7.

## Para recordar

Si cambian columnas, cabeceras o totales, también revisa sus metadatos.

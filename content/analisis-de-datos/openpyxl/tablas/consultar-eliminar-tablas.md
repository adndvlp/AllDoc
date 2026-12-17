---
titulo: Consultar y eliminar tablas
orden: 30
busqueda:
  - listar tablas
  - borrar tabla
plantilla: curso
---

## Explicación

ws.tables permite buscar tablas por nombre y eliminarlas sin borrar sus celdas.

## Ejemplo [1] · Quitar la tabla sin perder datos

```python probar
from openpyxl.worksheet.table import Table
ws.add_table(Table(displayName='TablaVentas',ref='A1:G6'))
print(ws.tables['TablaVentas'].ref)
del ws.tables['TablaVentas']
print(ws['A2'].value)
```

### Resultado

A1:G6; 101.

## Para recordar

Quitar una tabla no borra los datos de su rango.

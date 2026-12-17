---
titulo: Tablas de Excel
orden: 10
busqueda:
  - tabla excel
  - Table
  - add_table
plantilla: curso
---

## Explicación

Una Table convierte un rango rectangular con cabeceras de texto en una tabla estructurada de Excel.

## Ejemplo [1] · Convertir las ventas en una tabla

```python probar
from openpyxl.worksheet.table import Table
ws.add_table(Table(displayName='TablaVentas',ref='A1:G6'))
print(list(ws.tables))
```

### Resultado

['TablaVentas'].

## Para recordar

El nombre debe ser único en el libro; no confundir con una tabla dinámica.

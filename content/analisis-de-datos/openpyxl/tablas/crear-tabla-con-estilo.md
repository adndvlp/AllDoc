---
titulo: Table y TableStyleInfo
orden: 20
busqueda:
  - TableStyleInfo
  - estilo tabla
  - bandas
plantilla: curso
---

## Explicación

TableStyleInfo permite elegir un estilo de tabla y activar bandas de filas o columnas.

## Ejemplo [1] · Crear una tabla con filas alternadas

```python probar
from openpyxl.worksheet.table import Table, TableStyleInfo
t = Table(displayName='TablaVentas',ref='A1:G6')
t.tableStyleInfo = TableStyleInfo(name='TableStyleMedium2',showRowStripes=True)
ws.add_table(t)
print(t.ref,t.tableStyleInfo.showRowStripes)
```

### Resultado

A1:G6 True; Excel muestra filas alternadas.

## Para recordar

La cabecera del rango debe contener texto.

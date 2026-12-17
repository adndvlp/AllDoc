---
titulo: Conversión entre estructuras
orden: 60
busqueda:
  - lista a tabla
  - registros a tabla
plantilla: curso
---

## Explicación

`Table.FromRecords`, `Table.FromList` y `Table.ToRecords` permiten cambiar la forma del dato.

## Ejemplo [1] · Convertir registros en tabla

```powerquery
Table.FromRecords({[id=1, importe=100], [id=2, importe=200]})
```

Cada registro se transforma en una fila.

### Resultado

2 filas, columnas id e importe.

## Para recordar

Una lista de registros con campos comunes puede convertirse en tabla.

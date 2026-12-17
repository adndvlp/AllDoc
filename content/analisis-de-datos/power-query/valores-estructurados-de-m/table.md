---
titulo: Table
orden: 40
busqueda:
  - "#table"
  - Table.FromRecords
  - tabla literal
plantilla: curso
---

## Explicación

Una tabla contiene filas con columnas nombradas y puede tener tipos definidos.

## Ejemplo [1] · Construir dos pedidos

```powerquery
#table({"id","importe"}, {{1,100},{2,200}})
```

Cada lista interna representa una fila.

### Resultado

Columnas id e importe; (1,100), (2,200).

## Para recordar

`#table` recibe nombres o tipo de tabla y una lista de filas.

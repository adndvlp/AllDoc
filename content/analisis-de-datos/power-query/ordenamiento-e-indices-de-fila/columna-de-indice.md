---
titulo: Columna de índice
orden: 30
busqueda:
  - Index Column
  - numerar filas
plantilla: curso
---

## Explicación

`Table.AddIndexColumn` añade una secuencia con inicio e incremento configurables.

## Ejemplo [1] · Numerar pedidos desde 1

```powerquery
Table.AddIndexColumn(Table.Sort(Pedidos, {{"id", Order.Ascending}}), "indice", 1, 1, Int64.Type)
```

Agregar columna > Columna de índice > Desde 1.

### Resultado

id 101 tiene índice 1; id 107 tiene 7.

## Para recordar

Un índice representa el orden de este resultado, no una clave estable del negocio.

---
titulo: Primeras y últimas filas
orden: 20
busqueda:
  - top n
  - bottom n
  - limitar
plantilla: curso
---

## Explicación

`Table.FirstN` y `Table.LastN` toman filas desde los extremos.

## Ejemplo [1] · Conservar los dos últimos por id

```powerquery
Table.LastN(Table.Sort(Pedidos, {{"id", Order.Ascending}}), 2)
```

El orden ascendente determina el final de la tabla.

### Resultado

Ids 106 y 107.

## Para recordar

Elige un orden antes de tomar extremos.

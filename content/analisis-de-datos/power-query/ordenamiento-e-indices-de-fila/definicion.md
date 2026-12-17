---
titulo: Ordenamiento e índices de fila
orden: 10
busqueda:
  - Sort
  - ASC DESC
  - ordenar
plantilla: curso
---

## Explicación

`Table.Sort` ordena una tabla por una o más columnas; un índice numera filas en un orden elegido.

## Ejemplo [1] · Ordenar por importe descendente

```powerquery
Table.Sort(Pedidos, {{"importe", Order.Descending}, {"id", Order.Ascending}})
```

La segunda columna desempata.

### Resultado

Ids 107,102,104,105,101,103,106 en ese orden.

## Para recordar

Ordena explícitamente antes de depender de la posición.

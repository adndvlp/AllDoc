---
titulo: Varios criterios
orden: 20
busqueda:
  - orden por fecha e id
  - multi sort
plantilla: curso
---

## Explicación

Los criterios se aplican en el orden indicado; el siguiente resuelve empates del anterior.

## Ejemplo [1] · Ordenar por fecha y luego id

```powerquery
Table.Sort(Pedidos, {{"fecha", Order.Ascending}, {"id", Order.Descending}})
```

Los pedidos del mismo día quedan por id descendente.

### Resultado

Ids 101,103,102,105,104,106,107.

## Para recordar

El primer criterio manda; los siguientes desempatan.

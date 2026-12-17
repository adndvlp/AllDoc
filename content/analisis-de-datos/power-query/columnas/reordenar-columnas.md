---
titulo: Reordenar columnas
orden: 50
busqueda:
  - Move
  - reorder
  - ordenar columnas
plantilla: curso
---

## Explicación

`Table.ReorderColumns` modifica la posición visible de las columnas.

## Ejemplo [1] · Poner importe primero

```powerquery
Table.ReorderColumns(Pedidos, {"importe", "id", "cliente", "fecha", "estado", "canal"})
```

Se indica el orden de las seis columnas.

### Resultado

7 filas; importe es la primera columna.

## Para recordar

No cambia el orden de las filas.

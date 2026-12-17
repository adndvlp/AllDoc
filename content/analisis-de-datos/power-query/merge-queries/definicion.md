---
titulo: Merge Queries
orden: 10
busqueda:
  - Merge
  - combinar consultas
  - JOIN
plantilla: curso
---

## Explicación

Merge combina tablas mediante claves y un tipo de unión. `Table.NestedJoin` devuelve una columna de tablas con las coincidencias.

## Ejemplo [1] · Relacionar pedidos con clientes

```powerquery
Table.NestedJoin(Pedidos, {"cliente"}, Clientes, {"cliente"}, "datos_cliente", JoinKind.LeftOuter)
```

Inicio > Combinar consultas; selecciona cliente en ambas tablas.

### Resultado

7 filas de pedidos; cada tabla datos_cliente contiene un registro.

## Para recordar

Une por claves compatibles y revisa cuántas coincidencias tiene cada fila.

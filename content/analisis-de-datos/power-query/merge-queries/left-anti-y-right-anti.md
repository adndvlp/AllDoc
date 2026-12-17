---
titulo: Left Anti y Right Anti
orden: 60
busqueda:
  - anti join
  - sin match
  - registros faltantes
plantilla: curso
---

## Explicación

Una unión anti devuelve filas de un lado que no tienen coincidencia en el otro.

## Ejemplo [1] · Buscar clientes sin pedidos

```powerquery
Table.Join(Clientes, {"cliente"}, Table.RenameColumns(Pedidos, {{"cliente","cliente_pedido"}}), {"cliente_pedido"}, JoinKind.LeftAnti)
```

Right Anti con las tablas invertidas encuentra las mismas claves.

### Resultado

Una fila de Clientes: Diego, id 4, país null, alta 2026-02-01.

## Para recordar

Left Anti conserva las filas sin pareja de la izquierda.

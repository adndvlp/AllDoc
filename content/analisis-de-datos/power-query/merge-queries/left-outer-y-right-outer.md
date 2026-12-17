---
titulo: Left Outer y Right Outer
orden: 40
busqueda:
  - left join
  - right join
  - outer join
plantilla: curso
---

## Explicación

Left Outer conserva todas las filas izquierdas y Right Outer las derechas, con coincidencias cuando existan.

## Ejemplo [1] · Conservar todos los clientes

```powerquery
let J = Table.NestedJoin(Clientes, {"cliente"}, Pedidos, {"cliente"}, "p", JoinKind.LeftOuter) in Table.ExpandTableColumn(J,"p",{"id"},{"pedido"})
```

Right Outer con las tablas invertidas conserva la misma entidad.

### Resultado

8 filas: 7 pedidos y Diego con pedido=null.

## Para recordar

Elige qué entidad debe aparecer aunque falten coincidencias.

---
titulo: Inner Join
orden: 30
busqueda:
  - inner join
  - coincidencias
  - intersección
plantilla: curso
---

## Explicación

`JoinKind.Inner` conserva solamente las coincidencias entre ambas tablas.

## Ejemplo [1] · Listar clientes con pedidos

```powerquery
let J = Table.NestedJoin(Clientes, {"cliente"}, Pedidos, {"cliente"}, "p", JoinKind.Inner) in Table.ExpandTableColumn(J,"p",{"id"},{"pedido"})
```

La expansión genera una fila por coincidencia.

### Resultado

7 filas; Diego no aparece.

## Para recordar

Los registros sin coincidencia no aparecen.

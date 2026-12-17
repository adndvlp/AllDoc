---
titulo: Claves múltiples
orden: 70
busqueda:
  - merge varias columnas
  - clave compuesta
plantilla: curso
---

## Explicación

Merge permite seleccionar varias columnas como clave compuesta; su orden debe corresponder entre las tablas.

## Ejemplo [1] · Relacionar por cliente y estado

```powerquery
let F = #table({"cliente","estado","objetivo"}, {{1,"completado",500},{2,"cancelado",0}}), J = Table.NestedJoin(Pedidos,{"cliente","estado"},F,{"cliente","estado"},"objetivos",JoinKind.Inner) in Table.ExpandTableColumn(J,"objetivos",{"objetivo"})
```

En el editor selecciona ambas claves en el mismo orden.

### Resultado

4 filas: ids 101,102,107 con objetivo 500; 103 con objetivo 0.

## Para recordar

Comprueba tipos, orden y significado de ambas claves.

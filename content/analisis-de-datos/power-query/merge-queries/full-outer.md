---
titulo: Full Outer
orden: 50
busqueda:
  - full outer join
  - todas las filas
plantilla: curso
---

## Explicación

Full Outer conserva las coincidencias y las filas sin pareja de ambos lados.

## Ejemplo [1] · Conciliar catálogos de dos sistemas

```powerquery
let A = #table({"id","a"},{{1,"A"},{2,"B"}}), B = #table({"id","b"},{{2,"B"},{3,"C"}}), J = Table.NestedJoin(A,{"id"},B,{"id"},"derecha",JoinKind.FullOuter) in Table.ExpandTableColumn(J,"derecha",{"id","b"},{"id_derecha","b"})
```

Se conserva el identificador de cada lado para inspeccionar faltantes.

### Resultado

(id,a,id_derecha,b): (1,A,null,null),(2,B,2,B),(null,null,3,C).

## Para recordar

Las filas sin pareja tienen campos ausentes del otro lado.

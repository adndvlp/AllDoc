---
titulo: Expandir coincidencias
orden: 20
busqueda:
  - expandir
  - doble flecha
  - ExpandTableColumn
plantilla: curso
---

## Explicación

`Table.ExpandTableColumn` extrae columnas de las tablas anidadas que devuelve Merge.

## Ejemplo [1] · Añadir nombre y país a pedidos

```powerquery
let J = Table.NestedJoin(Pedidos, {"cliente"}, Clientes, {"cliente"}, "datos", JoinKind.LeftOuter) in Table.ExpandTableColumn(J, "datos", {"nombre","pais"}, {"nombre_cliente","pais_cliente"})
```

En el icono de expansión selecciona solo los campos necesarios.

### Resultado

7 filas; 101,102,107 tienen Ana/México; 103,104 Luis/México; 105,106 Marta/España.

## Para recordar

Expandir varias coincidencias puede aumentar el número de filas.

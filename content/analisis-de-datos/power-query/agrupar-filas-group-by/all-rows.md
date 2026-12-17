---
titulo: All Rows
orden: 50
busqueda:
  - All Rows
  - tablas anidadas
  - detalle
plantilla: curso
---

## Explicación

La opción Todas las filas guarda la tabla de registros de cada grupo dentro de una columna.

## Ejemplo [1] · Conservar el detalle por cliente

```powerquery
Table.Group(Pedidos, {"cliente"}, {{"detalle", each _, type table}})
```

En Agrupar por, operación Todas las filas.

### Resultado

3 filas, con tablas anidadas de 3,2,2 registros para clientes 1,2,3.

## Para recordar

Agrupa sin perder el acceso a los registros originales.

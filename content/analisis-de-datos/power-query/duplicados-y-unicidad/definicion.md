---
titulo: Duplicados y unicidad
orden: 10
busqueda:
  - duplicados
  - DISTINCT
  - unique
plantilla: curso
---

## Explicación

Un duplicado es una repetición según las columnas que definen la identidad de un dato.

## Ejemplo [1] · Obtener clientes que aparecen en pedidos

```powerquery
Table.Distinct(Table.SelectColumns(Pedidos, {"cliente"}))
```

Primero limita la tabla a la clave que te interesa.

### Resultado

3 filas: clientes 1,2,3, sin orden garantizado.

## Para recordar

Define primero qué columnas hacen único un registro.

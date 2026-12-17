---
titulo: Agregaciones y listas
orden: 10
busqueda:
  - agregaciones
  - SUM AVG COUNT
plantilla: curso
---

## Explicación

Las funciones `List.*` resumen los valores de una lista; `Table.RowCount` cuenta filas de una tabla.

## Ejemplo [1] · Sumar todos los importes

```powerquery
List.Sum(Pedidos[importe])
```

Se obtiene la lista de importes de Pedidos.

### Resultado

1030\.

## Para recordar

Extraer una columna produce una lista que puedes agregar.

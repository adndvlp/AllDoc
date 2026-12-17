---
titulo: Invertir filas
orden: 40
busqueda:
  - Reverse Rows
  - invertir orden
plantilla: curso
---

## Explicación

`Table.ReverseRows` invierte la secuencia actual.

## Ejemplo [1] · Invertir los pedidos por id

```powerquery
Table.ReverseRows(Table.Sort(Pedidos, {{"id", Order.Ascending}}))
```

Se invierte una secuencia explícita.

### Resultado

Ids 107 a 101.

## Para recordar

Invertir no equivale a ordenar si no había un orden definido.

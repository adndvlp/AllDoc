---
titulo: data.table
orden: 20
busqueda:
  - data.table
  - DT
  - by
  - :=
plantilla: curso
---

## Explicación

data.table ofrece manipulación tabular mediante `DT[i, j, by]`, donde i filtra, j calcula y by agrupa.

## Ejemplo [1] · Sumar por cliente

```r
dt <- data.table::as.data.table(pedidos)
dt[, .(total = sum(monto)), by = cliente_id]
```

by agrupa antes de calcular j. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Filas `(1,300)`, `(2,400)`, `(3,200)`.

## Para recordar

`:=` modifica por referencia; usa `copy()` si necesitas preservar el original.

## Nota

Requiere data.table.

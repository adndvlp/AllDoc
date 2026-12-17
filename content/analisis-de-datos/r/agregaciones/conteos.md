---
titulo: Conteos
orden: 20
busqueda:
  - COUNT
  - COUNT DISTINCT
  - n_distinct
plantilla: curso
---

## Explicación

`nrow()` cuenta filas, `length()` elementos, `sum(!is.na(x))` valores presentes y `n_distinct()` valores diferentes.

## Ejemplo [1] · Contar pedidos y clientes

```r probar
c(pedidos = nrow(pedidos), clientes = n_distinct(pedidos$cliente_id))
```

Los clientes repetidos cuentan una vez.

### Resultado

`c(pedidos = 6, clientes = 3)`.

## Para recordar

`n_distinct()` incluye NA por defecto; usa `na.rm = TRUE` para excluirlo.

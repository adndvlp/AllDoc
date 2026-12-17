---
titulo: slice y head
orden: 20
busqueda:
  - LIMIT
  - head
  - tail
  - slice
plantilla: curso
---

## Explicación

`slice()` selecciona posiciones; `slice_head()` y `slice_tail()` conservan extremos.

## Ejemplo [1] · Tomar dos pedidos más caros

```r probar
pedidos |> arrange(desc(monto), id) |> slice_head(n = 2) |> pull(id)
```

Se limita después de ordenar.

### Resultado

`c(103, 102)`.

## Para recordar

Ordena antes de tomar las primeras filas si importa el criterio.

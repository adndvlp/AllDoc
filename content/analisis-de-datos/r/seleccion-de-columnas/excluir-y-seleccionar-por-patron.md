---
titulo: Excluir y seleccionar por patrón
orden: 20
busqueda:
  - tidyselect
  - starts_with
  - where
plantilla: curso
---

## Explicación

`-`, `starts_with()`, `ends_with()`, `contains()` y `where()` seleccionan por exclusión, nombre o tipo.

## Ejemplo [1] · Mostrar columnas numéricas

```r probar
pedidos |> select(where(is.numeric)) |> names()
```

Date no es una columna numérica según is.numeric.

### Resultado

`c("id", "cliente_id", "monto")`.

## Para recordar

`where(is.numeric)` selecciona columnas numéricas, no filas.

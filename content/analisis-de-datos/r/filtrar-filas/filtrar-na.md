---
titulo: Filtrar NA
orden: 40
busqueda:
  - IS NULL
  - IS NOT NULL
  - NA
plantilla: curso
---

## Explicación

`is.na()` y `!is.na()` seleccionan faltantes y valores presentes.

## Ejemplo [1] · Encontrar pedidos con cupón

```r probar
pedidos |> filter(!is.na(cupon)) |> pull(id)
```

Solo se exige cupón informado.

### Resultado

`c(102, 105, 106)`.

## Para recordar

`filter()` descarta condiciones NA, no toda fila que contenga NA.

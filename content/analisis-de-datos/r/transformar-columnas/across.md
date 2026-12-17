---
titulo: across
orden: 30
busqueda:
  - across
  - varias columnas
plantilla: curso
---

## Explicación

`across()` aplica funciones a varias columnas dentro de mutate o summarise.

## Ejemplo [1] · Redondear dos columnas

```r probar
detalle |> mutate(across(c(cantidad, precio_unitario), round)) |> select(cantidad, precio_unitario)
```

round se aplica a ambas columnas.

### Resultado

7 filas con los valores originales, ya enteros.

## Para recordar

Selecciona columnas y función por separado.

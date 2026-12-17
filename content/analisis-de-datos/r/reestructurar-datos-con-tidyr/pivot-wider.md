---
titulo: pivot_wider
orden: 20
busqueda:
  - pivot_wider
  - formato ancho
  - pivot table
plantilla: curso
---

## Explicación

`pivot_wider()` convierte valores de una columna en encabezados y otra columna en celdas.

## Ejemplo [1] · Crear columnas por mes

```r probar
tibble::tibble(pais = c("MX", "MX"), mes = c("marzo", "abril"), ventas = c(300, 100)) |>
  pivot_wider(names_from = mes, values_from = ventas)
```

Cada mes se vuelve una columna.

### Resultado

Una fila MX, marzo=300, abril=100.

## Para recordar

Si varias filas apuntan a la misma celda, define una agregación con `values_fn`.

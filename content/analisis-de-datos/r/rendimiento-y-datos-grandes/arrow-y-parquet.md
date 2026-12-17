---
titulo: Arrow y Parquet
orden: 40
busqueda:
  - Arrow
  - Parquet
  - open_dataset
plantilla: curso
---

## Explicación

Arrow facilita leer datos columnares; Parquet conserva tipos y permite lectura eficiente.

## Ejemplo [1] · Guardar y leer una tabla pequeña

```r
ruta <- tempfile(fileext = ".parquet")
arrow::write_parquet(pedidos, ruta)
nrow(arrow::read_parquet(ruta))
```

Se conserva el número de registros. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

`6`.

## Para recordar

Selecciona y filtra antes de materializar grandes datasets.

## Nota

Requiere arrow.

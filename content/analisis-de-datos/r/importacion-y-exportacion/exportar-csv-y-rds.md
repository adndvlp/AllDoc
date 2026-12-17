---
titulo: Exportar CSV y RDS
orden: 50
busqueda:
  - write.csv
  - write_csv
  - RDS
  - guardar
plantilla: curso
---

## Explicación

`write_csv()` exporta tablas; `saveRDS()` y `readRDS()` guardan y recuperan un objeto con su clase.

## Ejemplo [1] · Guardar y recuperar un resumen

```r probar
ruta <- tempfile(fileext = ".rds")
saveRDS(pedidos, ruta)
identical(readRDS(ruta), pedidos)
```

La ida y vuelta conserva el objeto.

### Resultado

`TRUE`.

## Para recordar

CSV es interoperable; RDS conserva atributos de R.

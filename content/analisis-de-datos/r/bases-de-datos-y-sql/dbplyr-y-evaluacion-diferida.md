---
titulo: dbplyr y evaluación diferida
orden: 30
busqueda:
  - dbplyr
  - lazy
  - collect
  - show_query
plantilla: curso
---

## Explicación

`tbl()` sobre una conexión representa una tabla remota; dbplyr traduce verbos a SQL y ejecuta al solicitar resultados.

## Ejemplo [1] · Consultar una tabla remota

```r probar
library(dbplyr)
con <- DBI::dbConnect(RSQLite::SQLite(), ":memory:")
DBI::dbWriteTable(con, "pedidos", as.data.frame(pedidos |> select(id, monto)))
q <- tbl(con, "pedidos") |> filter(monto >= 200)
q |> collect()
DBI::dbDisconnect(con)
```

collect recupera los resultados locales.

### Resultado

Dos filas id 102 y 103 con montos 200 y 300 (sin orden garantizado).

## Para recordar

Filtra y agrega en el servidor antes de traer grandes volúmenes.

## Nota

Requiere dbplyr, DBI y RSQLite; no todos los verbos se traducen igual en todos los motores.

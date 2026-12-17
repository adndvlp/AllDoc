---
titulo: Consultas parametrizadas
orden: 20
busqueda:
  - SQL injection
  - params
  - dbGetQuery
plantilla: curso
---

## Explicación

Los parámetros de DBI separan los valores de la sentencia SQL y evitan concatenar texto de entrada directamente.

## Ejemplo [1] · Filtrar por importe con SQLite

```r probar
con <- DBI::dbConnect(RSQLite::SQLite(), ":memory:")
DBI::dbWriteTable(con, "pedidos", as.data.frame(pedidos |> select(id, monto)))
DBI::dbGetQuery(con, "SELECT id FROM pedidos WHERE monto > ? ORDER BY id", params = list(200))
DBI::dbDisconnect(con)
```

El marcador `?` recibe 200 como dato.

### Resultado

Una fila id=103.

## Para recordar

La sintaxis de marcadores depende del controlador.

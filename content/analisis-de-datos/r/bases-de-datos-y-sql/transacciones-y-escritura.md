---
titulo: Transacciones y escritura
orden: 40
busqueda:
  - INSERT
  - UPDATE
  - COMMIT
  - ROLLBACK
plantilla: curso
---

## Explicación

`dbExecute()` ejecuta sentencias de modificación; `dbWithTransaction()` confirma si se completa el bloque y revierte si falla.

## Ejemplo [1] · Insertar en una base temporal

```r probar
con <- DBI::dbConnect(RSQLite::SQLite(), ":memory:")
DBI::dbExecute(con, "CREATE TABLE ventas (monto INTEGER)")
DBI::dbWithTransaction(con, { DBI::dbExecute(con, "INSERT INTO ventas VALUES (100)") })
DBI::dbGetQuery(con, "SELECT monto FROM ventas")
DBI::dbDisconnect(con)
```

La transacción confirma la inserción exitosa.

### Resultado

Una fila con monto 100.

## Para recordar

No pruebes modificaciones en una base de producción sin autorización.

---
titulo: Bases de datos y SQL
orden: 10
busqueda:
  - DBI
  - SQL
  - conexión
  - dbConnect
plantilla: curso
---

## Explicación

DBI proporciona una interfaz para conexiones y consultas; un controlador como RSQLite, RMariaDB o RPostgres implementa el acceso al motor.

## Ejemplo [1] · Consultar SQLite en memoria

```r probar
con <- DBI::dbConnect(RSQLite::SQLite(), ":memory:")
DBI::dbWriteTable(con, "pedidos", as.data.frame(pedidos |> select(id, monto)))
DBI::dbGetQuery(con, "SELECT SUM(monto) AS total FROM pedidos")
DBI::dbDisconnect(con)
```

La base temporal desaparece al desconectar.

### Resultado

Tabla de una fila con total 900; conexión cerrada.

## Para recordar

Cierra la conexión cuando termines y no guardes credenciales en scripts.

## Nota

Requiere DBI y RSQLite.

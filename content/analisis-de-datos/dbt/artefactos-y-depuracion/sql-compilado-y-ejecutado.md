---
titulo: SQL compilado y ejecutado
orden: 50
busqueda:
  - SQL compilado y ejecutado
  - Leer SQL de fct_orders
plantilla: curso
---

## Explicación

target/compiled contiene SQL renderizado; target/run suele incluir SQL de construcción emitido por materializaciones.

## Ejemplo [1] · Leer SQL de fct_orders

```bash
dbt compile --select fct_orders
cat target/compiled/tienda_dbt/models/marts/fct_orders.sql
```

El contenido no es necesariamente idéntico al SELECT escrito por el autor.

### Resultado

SELECT con la referencia física resuelta en lugar de ref().

## Para recordar

El contenido no es necesariamente idéntico al SELECT escrito por el autor.

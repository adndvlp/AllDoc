---
titulo: Conectividad PostgreSQL y autenticación
orden: 30
busqueda:
  - psycopg
  - psql
  - postgres driver
  - connection string
plantilla: curso
---

## Explicación

Lakebase admite clientes PostgreSQL compatibles y autenticación según configuración. El endpoint PostgreSQL es diferente del HTTP path de un SQL Warehouse.

## Ejemplo [1] · Comprobar una sesión PostgreSQL

```sql
SELECT current_database(),current_user;
```

### Resultado

Una fila con base e identidad activas.

## Para recordar

Usa TLS y credenciales de corta duración cuando corresponda.

## Nota

Ejecuta desde un cliente PostgreSQL conectado a Lakebase, no desde Databricks SQL.

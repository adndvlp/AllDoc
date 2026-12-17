---
titulo: JDBC
orden: 60
busqueda:
  - JDBC
  - leer una tabla postgresql
  - lectura de datos
plantilla: curso
---

## Explicación

JDBC lee tablas de bases relacionales mediante un driver Java; se pueden configurar particiones y predicados.

## Ejemplo [1] · Leer una tabla PostgreSQL

```python
df = spark.read.format("jdbc").options(url=jdbc_url, dbtable="public.orders", user=jdbc_user, password=jdbc_password, driver="org.postgresql.Driver").load()
df.printSchema()
```

### Resultado

El esquema de la tabla remota, si la conexión y permisos son válidos.

## Para recordar

No incrustes credenciales ni aumentes conexiones sin considerar la base.

## Nota

Ejemplo externo: define jdbc_url, jdbc_user y jdbc_password desde variables de entorno y añade el JAR JDBC compatible al iniciar Spark.

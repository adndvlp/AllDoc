---
titulo: CREATE TABLE, CTAS, ALTER y DROP
orden: 240
busqueda:
  - create table
  - CTAS
  - alter table
  - drop table
plantilla: curso
---

## Explicación

DDL crea o modifica estructuras. CTAS crea una tabla a partir de una consulta; ALTER modifica sus columnas; DROP elimina el objeto.

## Ejemplo [1] · Crear una copia pequeña

```sql
CREATE OR REPLACE TABLE lab_ddl USING DELTA AS SELECT order_id, amount FROM orders;
ALTER TABLE lab_ddl ADD COLUMNS (nota STRING);
DESCRIBE lab_ddl;
```

### Resultado

Columnas order_id, amount y nota; la nueva columna tiene NULL en las 8 filas.

## Para recordar

Usa tablas de laboratorio para practicar cambios destructivos.

## Nota

Solo afecta `lab_ddl`; `DROP TABLE IF EXISTS lab_ddl` elimina la copia.

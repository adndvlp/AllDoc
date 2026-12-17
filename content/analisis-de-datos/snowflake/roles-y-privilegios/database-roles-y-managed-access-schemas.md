---
titulo: Database Roles y Managed Access Schemas
orden: 50
busqueda:
  - Database Roles y Managed Access Schemas
  - diseñar rol de lectura limitado
plantilla: curso
---

## Explicación

Un database role agrupa privilegios dentro de una base; un managed access schema centraliza decisiones de concesión en el propietario del esquema o rol autorizado.

## Ejemplo [1] · Diseñar rol de lectura limitado

```sql
CREATE DATABASE ROLE IF NOT EXISTS ALLDOC_LAB.DEMO_DB_READER;
GRANT USAGE ON DATABASE ALLDOC_LAB TO DATABASE ROLE ALLDOC_LAB.DEMO_DB_READER;
GRANT USAGE ON SCHEMA ALLDOC_LAB.PRACTICE TO DATABASE ROLE ALLDOC_LAB.DEMO_DB_READER;
GRANT SELECT ON TABLE ALLDOC_LAB.PRACTICE.ORDERS TO DATABASE ROLE ALLDOC_LAB.DEMO_DB_READER;
```

### Resultado

Database role con permisos de datos; para usarlo concédelo a un rol de cuenta autorizado.

## Para recordar

Un database role se concede a roles de cuenta para su uso, no se activa como rol de cuenta.

## Nota

Requiere permisos de creación y concesión.

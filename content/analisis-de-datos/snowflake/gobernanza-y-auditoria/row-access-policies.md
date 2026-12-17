---
titulo: Row Access Policies
orden: 30
busqueda:
  - Row Access Policies
  - restringir filas por país
plantilla: curso
---

## Explicación

Una row access policy decide qué filas son visibles mediante una expresión booleana evaluada al consultar.

## Ejemplo [1] · Restringir filas por país

```sql
CREATE OR REPLACE TABLE DEMO_ROWS CLONE CUSTOMERS;
CREATE OR REPLACE ROW ACCESS POLICY DEMO_COUNTRY_POLICY AS (c VARCHAR) RETURNS BOOLEAN -> c='Mexico';
ALTER TABLE DEMO_ROWS ADD ROW ACCESS POLICY DEMO_COUNTRY_POLICY ON (COUNTRY);
SELECT COUNT(*) FROM DEMO_ROWS;
```

### Resultado

3 filas visibles con país Mexico.

## Para recordar

La política no reemplaza GRANT SELECT; puede usar tablas de mapeo de acceso.

## Nota

Requiere edición y permisos compatibles.

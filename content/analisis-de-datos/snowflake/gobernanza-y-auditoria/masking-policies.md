---
titulo: Masking Policies
orden: 20
busqueda:
  - Masking Policies
  - enmascarar correo en tabla de prueba
plantilla: curso
---

## Explicación

Una masking policy transforma valores de una columna según el contexto de acceso.

## Ejemplo [1] · Enmascarar correo en tabla de prueba

```sql
CREATE OR REPLACE TABLE DEMO_MASK CLONE LEADS;
CREATE OR REPLACE MASKING POLICY DEMO_EMAIL_MASK AS (v VARCHAR) RETURNS VARCHAR -> CASE WHEN CURRENT_ROLE()='ALLDOC_READER' THEN v ELSE '***' END;
ALTER TABLE DEMO_MASK MODIFY COLUMN EMAIL SET MASKING POLICY DEMO_EMAIL_MASK;
SELECT EMAIL FROM DEMO_MASK WHERE LEAD_ID=1;
```

### Resultado

ana@example.com si rol activo es ALLDOC_READER; *** para otros roles con acceso.

## Para recordar

No modifica el dato almacenado; requiere edición y privilegios compatibles.

## Nota

Ejemplo didáctico de roles, no una política de producción. Requiere permisos de creación y aplicación.

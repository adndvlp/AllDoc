---
titulo: GRANT, REVOKE y jerarquía
orden: 30
busqueda:
  - GRANT, REVOKE y jerarquía
  - conceder acceso de lectura al laboratorio
plantilla: curso
---

## Explicación

GRANT concede privilegios o roles; REVOKE los retira. Un rol superior hereda privilegios de roles concedidos a él.

## Ejemplo [1] · Conceder acceso de lectura al laboratorio

```sql
CREATE ROLE IF NOT EXISTS ALLDOC_READER;
GRANT USAGE ON WAREHOUSE ALLDOC_WH TO ROLE ALLDOC_READER;
GRANT USAGE ON DATABASE ALLDOC_LAB TO ROLE ALLDOC_READER;
GRANT USAGE ON SCHEMA ALLDOC_LAB.PRACTICE TO ROLE ALLDOC_READER;
GRANT SELECT ON TABLE ALLDOC_LAB.PRACTICE.ORDERS TO ROLE ALLDOC_READER;
SHOW GRANTS TO ROLE ALLDOC_READER;
```

### Resultado

Concesiones indicadas visibles; asignar el rol al usuario autorizado es un paso aparte.

## Para recordar

SELECT sobre tabla no basta: hacen falta USAGE sobre base, esquema y warehouse para la consulta habitual.

## Nota

Ejecuta solo con un administrador autorizado. Para retirar acceso: REVOKE SELECT ON TABLE ALLDOC_LAB.PRACTICE.ORDERS FROM ROLE ALLDOC_READER.

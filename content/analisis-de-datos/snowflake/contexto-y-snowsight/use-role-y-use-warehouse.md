---
titulo: USE ROLE y USE WAREHOUSE
orden: 30
busqueda:
  - USE ROLE y USE WAREHOUSE
  - seleccionar recursos
plantilla: curso
---

## Explicación

USE cambia el rol o warehouse activo y también permite seleccionar base y esquema.

## Ejemplo [1] · Seleccionar recursos

```sql
USE WAREHOUSE ALLDOC_WH;
USE DATABASE ALLDOC_LAB;
USE SCHEMA PRACTICE;
```

### Resultado

Las consultas posteriores utilizan ese contexto. Para cambiar rol, usa USE ROLE seguido de un rol que te hayan asignado.

## Para recordar

Cambiar de rol no concede permisos nuevos.

---
titulo: Roles del sistema
orden: 20
busqueda:
  - Roles del sistema
  - inspeccionar jerarquía
plantilla: curso
---

## Explicación

ACCOUNTADMIN concentra administración superior; SYSADMIN administra objetos/warehouses; SECURITYADMIN gestiona concesiones; USERADMIN administra usuarios/roles; PUBLIC se concede a todos.

## Ejemplo [1] · Inspeccionar jerarquía

```sql
SHOW ROLES;
```

### Resultado

Roles visibles para el rol activo; no se presupone acceso a todos.

## Para recordar

No uses ACCOUNTADMIN para consultas de trabajo diario.

---
titulo: Roles y privilegios
orden: 10
busqueda:
  - Roles y privilegios
  - Definición
  - comprobar rol activo
plantilla: curso
---

## Explicación

El control de acceso de Snowflake combina roles y propiedad de objetos; los privilegios se conceden según una jerarquía.

## Ejemplo [1] · Comprobar rol activo

```sql
SELECT CURRENT_ROLE();
SHOW GRANTS TO ROLE PUBLIC;
```

### Resultado

Rol de sesión y concesiones visibles a PUBLIC.

## Para recordar

Usa mínimo privilegio: acceso a datos, contenedores y cómputo son permisos distintos.

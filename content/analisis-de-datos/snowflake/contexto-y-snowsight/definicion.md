---
titulo: Contexto y Snowsight
orden: 10
busqueda:
  - Contexto y Snowsight
  - Definición
  - ver el contexto
plantilla: curso
---

## Explicación

Una sesión conserva el rol, warehouse, base y esquema que se usan al resolver nombres y ejecutar operaciones.

## Ejemplo [1] · Ver el contexto

```sql
SELECT CURRENT_ROLE(), CURRENT_WAREHOUSE(), CURRENT_DATABASE(), CURRENT_SCHEMA();
```

### Resultado

Rol autorizado, ALLDOC_WH, ALLDOC_LAB, PRACTICE.

## Para recordar

Comprueba el contexto antes de ejecutar SQL.

---
titulo: AUTOCOMMIT y aislamiento
orden: 50
busqueda:
  - AUTOCOMMIT y aislamiento
  - consultar configuración
plantilla: curso
---

## Explicación

AUTOCOMMIT confirma sentencias fuera de una transacción explícita por defecto; Snowflake emplea READ COMMITTED en tablas estándar.

## Ejemplo [1] · Consultar configuración

```sql
SHOW PARAMETERS LIKE 'AUTOCOMMIT' IN SESSION;
```

### Resultado

Valor de sesión (TRUE por defecto).

## Para recordar

Una transacción no confirma cambios de otra sesión sin COMMIT; distintas sentencias pueden ver cambios confirmados entretanto.

## Nota

Evita cambiar parámetros de transacción en medio de una transacción activa.

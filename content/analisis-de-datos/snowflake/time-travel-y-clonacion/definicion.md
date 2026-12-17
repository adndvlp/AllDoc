---
titulo: Time Travel y clonación
orden: 10
busqueda:
  - Time Travel y clonación
  - Definición
  - consultar retención
plantilla: curso
---

## Explicación

Time Travel permite consultar estados históricos y restaurar objetos dentro de su retención configurada.

## Ejemplo [1] · Consultar retención

```sql
SHOW PARAMETERS LIKE 'DATA_RETENTION_TIME_IN_DAYS' IN TABLE ORDERS;
```

### Resultado

Valor de retención efectivo para ORDERS.

## Para recordar

No es un historial ilimitado; comprueba tipo de tabla y edición.

---
titulo: ACCOUNT_USAGE e INFORMATION_SCHEMA
orden: 40
busqueda:
  - ACCOUNT_USAGE e INFORMATION_SCHEMA
  - consultar esquema actual
plantilla: curso
---

## Explicación

ACCOUNT_USAGE ofrece historial y metadatos a escala de cuenta con latencia; INFORMATION_SCHEMA describe objetos de una base y funciones de historial de alcance específico.

## Ejemplo [1] · Consultar esquema actual

```sql
SELECT TABLE_NAME FROM ALLDOC_LAB.INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA='PRACTICE' AND TABLE_NAME IN ('CUSTOMERS','ORDERS') ORDER BY 1;
```

### Resultado

CUSTOMERS y ORDERS.

## Para recordar

Elige fuente según frescura, retención y permisos.

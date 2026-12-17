---
titulo: Compartición y recuperación ante desastres
orden: 10
busqueda:
  - Compartición y recuperación ante desastres
  - Definición
  - inspeccionar shares visibles
plantilla: curso
---

## Explicación

Snowflake puede compartir objetos autorizados sin exportar copias tradicionales y replicar recursos compatibles entre cuentas.

## Ejemplo [1] · Inspeccionar shares visibles

```sql
SHOW SHARES;
```

### Resultado

Listado de shares visibles o vacío según la cuenta.

## Para recordar

Compartición y replicación resuelven problemas distintos: acceso frente a continuidad.

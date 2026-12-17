---
titulo: BEGIN, COMMIT y ROLLBACK
orden: 40
busqueda:
  - BEGIN, COMMIT y ROLLBACK
  - deshacer una cancelación de prueba
plantilla: curso
---

## Explicación

BEGIN inicia una transacción explícita; COMMIT confirma sus cambios y ROLLBACK los deshace.

## Ejemplo [1] · Deshacer una cancelación de prueba

```sql
CREATE OR REPLACE TABLE DEMO_TX CLONE ORDERS;
BEGIN;
UPDATE DEMO_TX SET STATUS='cancelled' WHERE ORDER_ID=101;
ROLLBACK;
SELECT STATUS FROM DEMO_TX WHERE ORDER_ID=101;
```

### Resultado

completed.

## Para recordar

Prepara las tablas antes de BEGIN; DDL puede confirmar implícitamente.

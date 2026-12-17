---
titulo: INSERT, UPDATE y DELETE
orden: 20
busqueda:
  - INSERT, UPDATE y DELETE
  - corregir y borrar un registro de prueba
plantilla: curso
---

## Explicación

INSERT agrega filas; UPDATE y DELETE actúan sobre las filas que cumplen WHERE.

## Ejemplo [1] · Corregir y borrar un registro de prueba

```sql
CREATE OR REPLACE TABLE DEMO_DML CLONE ORDERS;
INSERT INTO DEMO_DML VALUES(999,1,10,'2026-03-05','pending',NULL);
UPDATE DEMO_DML SET STATUS='completed' WHERE ORDER_ID=999;
DELETE FROM DEMO_DML WHERE ORDER_ID=999;
SELECT COUNT(*) FROM DEMO_DML;
```

### Resultado

8 filas al final, el pedido 999 ya no existe.

## Para recordar

Sin WHERE, UPDATE o DELETE puede afectar toda la tabla.

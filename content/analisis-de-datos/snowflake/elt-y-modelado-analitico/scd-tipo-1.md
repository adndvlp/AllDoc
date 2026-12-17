---
titulo: SCD tipo 1
orden: 40
busqueda:
  - SCD tipo 1
  - actualizar país de un cliente
plantilla: curso
---

## Explicación

Una Slowly Changing Dimension tipo 1 sobrescribe atributos y conserva solo el estado actual.

## Ejemplo [1] · Actualizar país de un cliente

```sql
CREATE OR REPLACE TABLE DEMO_DIM1 CLONE CUSTOMERS;
UPDATE DEMO_DIM1 SET COUNTRY='Canada' WHERE CUSTOMER_ID=1;
SELECT COUNTRY FROM DEMO_DIM1 WHERE CUSTOMER_ID=1;
```

### Resultado

Canada; el país anterior no queda como fila de dimensión.

## Para recordar

Úsala si no necesitas el valor histórico de la dimensión.

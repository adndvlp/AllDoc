---
titulo: UDTF
orden: 30
busqueda:
  - UDTF
  - encapsular pedidos de un cliente
plantilla: curso
---

## Explicación

Una función de tabla devuelve un conjunto de filas y se consulta mediante TABLE; puede implementarse en SQL o lenguajes soportados como Python.

## Ejemplo [1] · Encapsular pedidos de un cliente

```sql
CREATE OR REPLACE FUNCTION DEMO_ORDERS_FOR(cid NUMBER) RETURNS TABLE(ORDER_ID NUMBER,AMOUNT NUMBER(12,2)) AS $$ SELECT o.ORDER_ID,o.AMOUNT FROM ORDERS o WHERE o.CUSTOMER_ID=cid $$;
SELECT * FROM TABLE(DEMO_ORDERS_FOR(1)) ORDER BY ORDER_ID;
```

### Resultado

101:100,102:200,108:50.

## Para recordar

Define columnas de salida y cuántas filas genera por entrada.

---
titulo: LAG, LEAD y FIRST_VALUE
orden: 40
busqueda:
  - LAG, LEAD y FIRST_VALUE
  - comparar pedidos de ana
plantilla: curso
---

## Explicación

LAG/LEAD leen filas anteriores/siguientes; FIRST_VALUE obtiene el primer valor del marco.

## Ejemplo [1] · Comparar pedidos de Ana

```sql
SELECT ORDER_ID,LAG(AMOUNT) OVER(ORDER BY ORDER_DATE,ORDER_ID) AS PREV,LEAD(AMOUNT) OVER(ORDER BY ORDER_DATE,ORDER_ID) AS NEXT_AMOUNT FROM ORDERS WHERE CUSTOMER_ID=1 ORDER BY ORDER_DATE,ORDER_ID;
```

### Resultado

101:NULL,200;102:100,50;108:200,NULL.

## Para recordar

Define el orden y el marco cuando sea relevante.

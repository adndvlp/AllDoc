---
titulo: ROLLUP, CUBE y GROUPING SETS
orden: 70
busqueda:
  - ROLLUP, CUBE y GROUPING SETS
  - ventas por cliente y total general
plantilla: curso
---

## Explicación

Generan subtotales por distintas combinaciones de dimensiones; GROUPING identifica columnas agregadas a un nivel superior.

## Ejemplo [1] · Ventas por cliente y total general

```sql
SELECT CUSTOMER_ID,SUM(AMOUNT),GROUPING(CUSTOMER_ID) AS IS_TOTAL FROM ORDERS WHERE STATUS='completed' GROUP BY ROLLUP(CUSTOMER_ID) ORDER BY IS_TOTAL,CUSTOMER_ID;
```

### Resultado

1:300,2:300,3:300,4:400 y NULL:1300 con IS_TOTAL=1.

## Para recordar

ROLLUP es jerárquico; CUBE incluye todas las combinaciones; GROUPING SETS elige combinaciones concretas.

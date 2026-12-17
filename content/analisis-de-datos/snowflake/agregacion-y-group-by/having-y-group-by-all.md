---
titulo: HAVING y GROUP BY ALL
orden: 60
busqueda:
  - HAVING y GROUP BY ALL
  - clientes con más de una compra completada
plantilla: curso
---

## Explicación

HAVING filtra grupos; GROUP BY ALL agrupa por las expresiones no agregadas del SELECT.

## Ejemplo [1] · Clientes con más de una compra completada

```sql
SELECT CUSTOMER_ID,COUNT(*) AS N FROM ORDERS WHERE STATUS='completed' GROUP BY ALL HAVING COUNT(*)>1 ORDER BY CUSTOMER_ID;
```

### Resultado

1:2, 3:2.

## Para recordar

WHERE filtra antes de calcular grupos.

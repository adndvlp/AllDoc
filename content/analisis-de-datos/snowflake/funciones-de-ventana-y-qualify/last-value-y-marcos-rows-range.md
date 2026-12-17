---
titulo: LAST_VALUE y marcos ROWS/RANGE
orden: 50
busqueda:
  - LAST_VALUE y marcos ROWS/RANGE
  - acumulado por pedido
plantilla: curso
---

## Explicación

ROWS cuenta filas físicas de la ventana; RANGE agrupa por valores del orden; LAST_VALUE lee el último valor del marco.

## Ejemplo [1] · Acumulado por pedido

```sql
SELECT ORDER_ID,SUM(AMOUNT) OVER(ORDER BY ORDER_DATE,ORDER_ID ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS RUNNING FROM ORDERS WHERE STATUS='completed' ORDER BY ORDER_DATE,ORDER_ID;
```

### Resultado

101:100,102:300,103:600,105:800,106:900,107:1300.

## Para recordar

Declara el marco explícito, especialmente con empates y LAST_VALUE.

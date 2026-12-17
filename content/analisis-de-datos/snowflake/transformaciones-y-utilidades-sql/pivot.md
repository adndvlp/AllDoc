---
titulo: PIVOT
orden: 20
busqueda:
  - PIVOT
  - ventas por estado en columnas
plantilla: curso
---

## Explicación

PIVOT convierte valores de una dimensión en columnas mediante una agregación.

## Ejemplo [1] · Ventas por estado en columnas

```sql
SELECT * FROM (SELECT CUSTOMER_ID,STATUS,AMOUNT FROM ORDERS) PIVOT(SUM(AMOUNT) FOR STATUS IN ('completed' AS DONE,'cancelled' AS CANCELLED,'pending' AS PENDING)) ORDER BY CUSTOMER_ID;
```

### Resultado

Cuatro filas: cliente 1 DONE=300 PENDING=50; 2 DONE=300 CANCELLED=100; 3 DONE=300; 4 DONE=400; celdas ausentes NULL.

## Para recordar

Define categorías conocidas o revisa la variación de columnas de un pivot dinámico.

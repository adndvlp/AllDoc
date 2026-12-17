---
titulo: Promedio móvil
orden: 60
busqueda:
  - Promedio móvil
  - promedio de hasta dos compras consecutivas
plantilla: curso
---

## Explicación

Un marco acotado aplica una agregación a las últimas filas o a un intervalo.

## Ejemplo [1] · Promedio de hasta dos compras consecutivas

```sql
SELECT ORDER_ID,AVG(AMOUNT) OVER(ORDER BY ORDER_DATE,ORDER_ID ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) AS MOV FROM ORDERS WHERE CUSTOMER_ID=1 ORDER BY ORDER_DATE,ORDER_ID;
```

### Resultado

101:100,102:150,108:125.

## Para recordar

Dos filas precedentes no significan dos días si faltan fechas.

---
titulo: JOIN múltiple y granularidad
orden: 70
busqueda:
  - JOIN múltiple y granularidad
  - ingresos por categoría
plantilla: curso
---

## Explicación

Cada join puede cambiar la granularidad: pedido, línea o cliente.

## Ejemplo [1] · Ingresos por categoría

```sql
SELECT p.CATEGORY,SUM(i.QUANTITY*i.UNIT_PRICE) AS SALES FROM ORDER_ITEMS i JOIN ORDERS o ON o.ORDER_ID=i.ORDER_ID JOIN PRODUCTS p ON p.PRODUCT_ID=i.PRODUCT_ID WHERE o.STATUS='completed' GROUP BY 1 ORDER BY 1;
```

### Resultado

Electronics:400, Furniture:900.

## Para recordar

Al sumar ventas por producto usa cantidad por precio de línea, no el total del pedido repetido.
